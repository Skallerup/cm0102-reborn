// Seeded tilfældighed. Spillets globale RNG-tilstand gemmes i GameState.rng,
// så et save altid fortsætter deterministisk.

export class Rng {
  // (ydelse) feltet starter som et tal: en klassefelt-erklæring uden værdi gav først `undefined`, så V8 holdt feltet som "tagged", og hvert
  // træk lagde et nyt HeapNumber på hoben (~600.000 pr. kamp i gittermotoren). Samme tal som før.
  state = 0;
  constructor(seed: number) {
    this.state = seed >>> 0 || 0x9e3779b9;
  }
  /** mulberry32 */
  next(): number {
    let t = (this.state = (this.state + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  int(min: number, max: number): number {
    return min + Math.floor(this.next() * (max - min + 1));
  }
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
  /** originalens rand(n) 0x90cfc0 (rand90cfc0 nedenfor) af ét træk – i stedet for int(0, n − 1) i porte af 0x90cfc0-kald */
  rand90(n: number): number {
    return rand90cfc0(() => (this.next() * 4294967296) >>> 0)(n);
  }
  chance(p: number): boolean {
    return this.next() < p;
  }
  /** Normalfordelt (Box–Muller) */
  normal(mean = 0, sd = 1): number {
    const u = Math.max(1e-9, this.next());
    const v = this.next();
    return mean + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
  weighted<T>(items: readonly T[], weight: (t: T) => number): T | undefined {
    let total = 0;
    for (const it of items) total += Math.max(0, weight(it));
    if (total <= 0) return items[0];
    let r = this.next() * total;
    for (const it of items) {
      r -= Math.max(0, weight(it));
      if (r <= 0) return it;
    }
    return items[items.length - 1];
  }
  shuffle<T>(arr: T[]): T[] {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}

/** Stabil hash til deterministiske værdier pr. spiller (fx attribut-støj, scout-intervaller) */
export function hash(...nums: number[]): number {
  let h = 2166136261 >>> 0;
  for (const n of nums) {
    h ^= n & 0xffff;
    h = Math.imul(h, 16777619);
    h ^= n >>> 16;
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 13;
  h = Math.imul(h, 0x5bd1e995);
  h ^= h >>> 15;
  return h >>> 0;
}

export function hash01(...nums: number[]): number {
  return hash(...nums) / 4294967296;
}

export const rng = new Rng(1);

/** Originalens rand(n) sub_90cfc0 (0x90cfc0–0x90d09c) af ét 32-bit-træk pr. kald. Originalen giver x = forskydning + puljeord
 *  (forskydningen [0xde1f5c] = CRT rand() & 0xffff, 0..32767, trukket igen ved puljens ende; puljeordet af 0xaa2454's 51.000 dwords,
 *  0..65334) og rand(n) = x idiv n – x ligger i et vindue på 65.535 værdier, så resterne er IKKE ligefordelte for store n (rand(50000) < 2500
 *  kun ~0,78 × så ofte). Puljens indhold er exe'ens data (kopieres ikke): hvert træk u (0..2³²−1) deles i forskydning 0..32767 og ord
 *  0..65534 (ligefordelt; samme marginale fordeling som originalen). Ét træk pr. kald for |n| ≤ 0xffff – som de ligefordelte porte før;
 *  |n| > 0xffff: 0x90d02d–0x90d09c med originalens indre kald rand(trunc(10n/65535)) (to træk). n = 0 → 0 uden at trække; n < 0 → n+1..0. */
export function rand90cfc0(draw32: () => number): (n: number) => number {
  const x = (): number => { const v = (draw32() >>> 0) % 2147450880; return ((v / 65535) | 0) + (v % 65535); };   // 65535·32768
  const r = (n: number): number => {
    const k = Math.trunc(n);
    if (k === 0) return 0;
    if (k > 0xffff || k < -0xffff) {
      const w = x() % 0xffff;
      let v = Math.trunc(w * (k * (1 / 65535)));
      v += Math.trunc((r(Math.trunc((10 * k) / 65535)) + 5) / 10);
      return v > k - 1 ? k - 1 : v;
    }
    return k > 0 ? x() % k : 0 - (x() % -k);
  };
  return r;
}
/** rand90cfc0 af en 0..1-generator (mulberry32's next = u/2³², så u kommer tilbage uændret) */
export const rand90cfc0Of = (next01: () => number) => rand90cfc0(() => Math.floor(next01() * 4294967296));
