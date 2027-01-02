// Originalens navnevalg for nye personer: 0x539c60 (fornavn) og 0x53a1b0 (efternavn) med C-bibliotekets rand (0x946a04, frøet [0xad6c30]).
//   r(n) = rand()·n / 0x8000. Landets liste [0xae2338] + 0x24·land: +0/+4 start, +0x18/+0x1c antal (first/second_names.dat i filens rækkefølge).
//   Over 100 navne: 20 forsøg idx = start + r(antal), behold den med størst +0x3b (signed; strengt større, start −1 – negative vælges aldrig);
//   fornavne på ét tegn eller med '.' springes over (0x539d0e/0x539d23). Intet valgt → tabellens post 0.
//   Højst 100 navne (0x539daa/0x53a28a): sproget s = land +0x77. s = 0 → r(min(tabellens antal, 0x7fff)) i hele tabellen (fornavnet slås op i
//   EFTERNAVNE-tabellen [0xae23f4] – exe'ens fejl, porteret). Ellers springtabel 0x53a060/0x53a528 (s = 1..32) → et fast land (17: r(2) ≠ 0 ?
//   Sydkorea : Nordkorea); har det mindst r(20) + 15 navne, bruges det, ellers op til 40 × et tilfældigt land r(antal lande) med samme sprog og
//   over 5 FORnavne (+0x18 – også for efternavnet); landet med mindst 5 navne: start + r(antal), ellers r(…) i hele tabellen som ved s = 0.
//   Spilstarten: 0x90d0a0 (spillets talrække) kalder srand(frø) og trækker to rand() (0x90d0d0/0x90d0ea); oraklet (frø 1) viser, at 0x527240's
//   genererede stab er de næste CRT-træk (daysnap s1-3.9.60-e1 14/7-01).
// Springtabellens lande er exe'ens nations-dwords [0x9cf…] (sat ved indlæsningen efter navn); [0x9cf270] (sprog 26, Myanmar) findes ikke i
// 3.9.60 (−1 → posten før tabellen, ukendt hukommelse) – her: r(20) trækkes, og landet regnes for at have 0 navne.

/** MSVC rand/srand (0x9469fa/0x946a04) */
export class Crt {
  s: number;
  constructor(seed: number) { this.s = seed >>> 0; }
  rand(): number { this.s = (Math.imul(this.s, 214013) + 2531011) >>> 0; return (this.s >>> 16) & 0x7fff; }
  r(n: number): number { return Math.floor((this.rand() * n) / 0x8000); }
}

/** CRT-tilstanden efter 0x90d0a0(frø): srand(frø) + 2 træk */
export function crtAfterRngInit(seed: number): Crt { const c = new Crt(seed); c.rand(); c.rand(); return c; }

/** world-filens cmRaw.names539.first/second: [navne '|'-adskilt, +0x3b, pr. nationsindeks start/antal fladt] */
export type NameTab = [string, number[], number[]];
export interface NameCtx { first: NameTab; second: NameTab; /** sproget +0x77 pr. nationsindeks */ lang: number[]; /** nationsindeks pr. navn */ natByName: Map<string, number> }

/** springtabellen 0x53a060 = 0x53a528 (sprog 1..32 → nations-dword; 17 = r(2) mellem [0x9cf484] og [0x9cf404]) med 3.9.60's lande */
const JT: (string | null)[] = ['Albania', 'Saudi Arabia', 'Russia', 'China PR', 'Croatia', 'Czech Republic', 'Holland', 'England', 'Finland', 'France',
  'Germany', 'Greece', 'Israel', 'Hungary', 'Italy', 'Japan', 'KOREA', 'Poland', 'Portugal', 'Romania', 'Russia', 'Norway', 'Croatia', 'Spain',
  'Turkey', null, 'Malaysia', 'Peru', 'Slovakia', 'Sweden', 'Iceland', 'Denmark'];

const names = new WeakMap<NameTab, string[]>();
/** Stab og dommere bruger samme navnetabeller. Opdel hver tabel én gang pr. database. */
export function nameList(t: NameTab): readonly string[] {
  let n = names.get(t);
  if (!n) {
    n = t[0] ? t[0].split('|') : [];
    names.set(t, n);
  }
  return n;
}
const valid = (s: string) => s.length !== 1 && !s.includes('.');

/** fælles for 0x539c60 (k = 0) og 0x53a1b0 (k = 1) */
function pickName(crt: Crt, ctx: NameCtx, nat: number, k: 0 | 1): string {
  const T = k ? ctx.second : ctx.first, all = nameList(T), cnt = T[1], per = T[2];
  const start = per[2 * nat] ?? 0, n = per[2 * nat + 1] ?? 0;
  if (n > 100) {
    let best = -1, at = 0;
    for (let t = 0; t < 20; t++) {
      const i = start + crt.r(n);
      const c = cnt[i];
      if (c > best && (k || valid(all[i]))) { best = c; at = i; }
    }
    return all[at] ?? '';
  }
  // hele tabellen (0x539d6b-stien): fornavnet fra efternavnetabellen
  const whole = (): string => { const i = crt.r(Math.min(all.length, 0x7fff)); return nameList(ctx.second)[i] ?? ''; };
  const wholeOwn = (): string => all[crt.r(Math.min(all.length, 0x7fff))] ?? '';
  const s = ctx.lang[nat] ?? 0;
  if (s === 0) return k ? wholeOwn() : whole();
  const fcnt = (x: number) => ctx.first[2][2 * x + 1] ?? 0, ncnt = (x: number) => per[2 * x + 1] ?? 0;
  let land: number | null = null;   // null = intet land (esi = 0)
  let garbage = false;
  if (s >= 1 && s <= 32) {
    let nm = JT[s - 1];
    if (nm === 'KOREA') nm = crt.r(2) !== 0 ? 'South Korea' : 'North Korea';
    const x = nm ? ctx.natByName.get(nm) : undefined;
    if (x !== undefined) land = x; else garbage = true;
  }
  let viaLoop = true;
  if (land !== null || garbage) {
    const thr = crt.r(20) + 15;
    if (land !== null && ncnt(land) >= thr) viaLoop = false;
  }
  if (viaLoop) {
    const nn = ctx.lang.length;
    let x = 0;
    for (let t = 0; t < 40; t++) { x = crt.r(nn); if ((ctx.lang[x] ?? 0) === s && fcnt(x) > 5) break; }
    land = x;
  }
  const m = ncnt(land!);
  if (m < 5) return wholeOwn();
  return all[(per[2 * land!] ?? 0) + crt.r(m)] ?? '';
}

/** 0x539c60(land) – fornavnet */
export const firstName0x539c60 = (crt: Crt, ctx: NameCtx, nat: number): string => pickName(crt, ctx, nat, 0);
/** 0x53a1b0(land) – efternavnet */
export const secondName0x53a1b0 = (crt: Crt, ctx: NameCtx, nat: number): string => pickName(crt, ctx, nat, 1);
