// Computerens holdudtagelse før kampen MATCH_MAN::pick_team 0x6dbc50(modstander, 2) (cm0102.exe 3.9.68) og den fulde fordeling
// 0x6e2000 (med bænkpladserne – grenen a5 > 0 og n < k, som subs.ts' assignPlayers ikke har). Afkodet 11/11-2026; noten
// ~/cm0102-engine/notes/6dbc50-pick-team.md har adresserne. Kontrolleret mod den instrumenterede originals pick-spor (scripts/pick-trace-eval.ts).
//
//   0x6dc9f1–0x6dcd7a  kandidaterne: truppen i klubbens rækkefølge uden skadede (0x62c400 = 2), udelukkede (0x55d270), på landsholdet (0x7757d0),
//                      ikke spilleberettigede (0x8cf5e0), udlejede (0x4cf6d0/0x4cf5a0) og under 16 år i turneringer med +0x69 > 10 – kalderen filtrerer
//   0x6dcd90–0x6dceb1  flagene og de tilfældige tal (pickFlags)
//   0x6dced9           anføreren 0x6e1940 over kandidaterne (roleScore.ts chooseCaptain) → hold +0x3b
//   0x6dcf5f–0x6dd035  dødboldsskytterne (flag 0x80000): de tre med højest verdens- + nuværende omdømme → hold +6/+0xa/+0xe
//   0x6dd057           taktikken 0x6e0230 (aiTacticChoice.ts) med kandidaterne
//   0x6dd07f–0x6dd2c3  pladserne: de 11 fra taktikken; bænkpladserne (11 .. 10 + turneringens +0x4d & 0xf) får rand(10) → D/M/F (0–2 D, 3–5 M,
//                      6–9 F), plads 12 målmand, når bænken har mindst 4, ellers når rand(10) = 0
//   0x6dd37e           0x6e2000(kandidater, n, pladser, 11, bænk, …) → ud[0..10] = de 11, ud[11..] = bænken i pladsrækkefølge
//   0x6dd44e           holdarkets grænse 0x8cf880 → 0x6e8910 (quotaFix, højst to gange)
//   0x6dd6bf           anføreren igen over de 11 → 0x897760
//   0x6dbdc4–0x6dc59f  rotationen før en vigtigere kamp (rotationMode; spillets inddata gameInputs.ts rotationSideOf) → hold +0x1a/+0x16,
//   0x6dc5b4–0x6dc9ca  og de 14/7/2 bedste til den næste kamp holdes tilbage (aiTeam.ts keepBack, ROT_MASKS). Holdarkets grænse 0x8cf880/0x6e8910 (udlændinge/ikke-EU – England 3 ikke-EU i alle turneringer): quotaFix.

import { assignPhase12, memoScore, type ScoreFn } from './subs';

export type Rand = (n: number) => number;

// ---------------------------------------------------------------- flagene (0x6dcd90)

export interface PickFlagInput {
  /** 0x53b900(klub): landshold */
  national: boolean;
  /** hold+0x19: menneskets hold med assistent */
  assisted?: boolean;
  /** turneringens type (fixture+0x37 → +0x3a); 1 og 9 trækker rand(2000) + rand(−4000) først */
  compType: number;
  ownRep: number; oppRep: number;
  /** hold+0x1a (3 = ingen rotation) */
  b1a?: number;
  /** turneringens id ≤ −1, eller 0x48f150(turnering, klub) ≠ 0 – klubben hører til turneringen (ligakamp) */
  leagueMember: boolean;
  /** hold+0x16 (rotationen) */
  b16?: boolean;
}
/** 0x6dcd90–0x6dceb1: grundflag 0xca0ca (landshold 0x208a09c) og de tilfældige tal (sikker) */
export function pickFlags(rand: Rand, f: PickFlagInput): number {
  let F = f.national ? 0x208a09c : 0xca0ca;
  const diff = f.ownRep - f.oppRep;
  done: {
    if (f.assisted) { F |= 0x20100; F ^= 0x80000; break done; }
    if (f.compType === 1 || f.compType === 9) {
      const r = rand(2000) + rand(-4000);
      if (diff > r) { F |= 0x100; break done; }
    }
    const r = rand(3000) + 3000;
    if (diff > r) { F |= 0x100; if (!f.national) F |= 0x10000; break done; }
    if ((f.b1a ?? 3) === 3 && f.leagueMember) { if (!f.national) F |= 0x10000; break done; }
    F |= 0x100; F ^= 0x80000;
  }
  if (f.b16) F |= 0x800000;
  return F;
}

// ---------------------------------------------------------------- rotationen (0x6dbe8c–0x6dc597)

/** rotationens inddata for kampen (I1) og den næste kamp inden for 7 dage (I2, 0x5acbe0 fra i morgen til i dag + 7, den første) */
export interface RotationInput {
  /** fixture +0x14 → +0x69 (Intertoto [0x9cf6f8] → UEFA Cup'ens [0x9cf6f0]) og modstanderens club +0x80 */
  compRep: number; oppRep: number;
  /** 0x4b02e0(modstander, klub) / modstanderen er en af club +0xb3/+0xb7/+0xbb */
  clash: boolean; rival: boolean;
  /** hold +0x16 før 0x48f150: fixture +0x3a = 8 og (hold +0x18 = 1 eller fixture +0x30 i 0x78–0x7c/0x82–0x87/0x96–0x9b) – CL-grenen
   *  (fixture +0x42 ≠ 0xff) er altid falsk før kampen (resultatet er uspillet 0xff) */
  b16: boolean;
  /** 0x48f150(kampens turnering, klub) */
  contention: boolean;
  /** hold +0x1b → staff +0x5c (Sportsmanship, s8); null = ingen manager */
  mgrSport: number | null;
  /** 0x53c590(klub, 0, 1) som byte */
  squad: number;
  next: {
    compRep: number; oppRep: number; clash: boolean; rival: boolean;
    /** fixture +0x18 ≠ klubbens stadion (club +0x69); i så fald `sameNation` = modstanderens club +0x53 = klubbens */
    awayGround: boolean; sameNation: boolean;
    /** 0x48f150(næste turnering, klub) */
    contention: boolean;
    /** (kun når contention) kampen er i en kørende liga (0x4b0700(fixture-id)) og den næste europæisk (+0x3a 7/8): Comp_Stats +0x72 for
     *  klubben (0x4a4850 – den forudsagte plads), 0 = ingen række/plads; null = grenen gælder ikke */
    euroPredicted: number | null;
    /** dage til den næste kamp (1..7) */
    days: number;
  };
}
const ROT_DAY = [0, 1.36, 1.24, 1.12, 1, 0.88, 0.76, 0.64];
/** 0x6dbfa3–0x6dc597: hold +0x1a (0/1/2 = 14/7/2 holdes tilbage, 3 = ingen rotation) og +0x16. `crowd` = engine+0x1ad+side (s8). */
export function rotationMode(o: RotationInput, crowd: number): { mode: number; b16: boolean } {
  let b16 = o.b16;
  let f = crowd * 0.06666666666666667 + 1.0;                                                // 0x96d438, 0x967890
  if (!(f <= 1.4)) f = 1.4;                                                                  // 0x968dc0
  let i1 = Math.trunc((333 * o.compRep + Math.trunc(o.oppRep / 3)) * f);
  if (o.clash) { i1 = Math.trunc(i1 * 1.75); b16 = true; }                                   // 0x968f98
  else if (o.rival) i1 = Math.trunc(i1 * 1.5);                                               // 0x968940
  if (!o.contention) {
    b16 = false;
    i1 = o.mgrSport !== null ? Math.trunc(o.mgrSport * 0.04 * i1) : Math.trunc(i1 / 2);       // 0x968a90 (fimul)
  }
  const n = o.next;
  let i2 = 333 * n.compRep + Math.trunc(n.oppRep / 3);
  if (n.clash) i2 = Math.trunc(i2 * 1.5);                                                    // 0x968940
  else if (n.rival) i2 = Math.trunc(i2 * 1.35);                                              // 0x969588
  if (n.awayGround) i2 = Math.trunc(i2 * (n.sameNation ? 1.1 : 1.2));                        // 0x9689c0 / 0x968978
  if (!n.contention) i2 = Math.trunc(i2 / 3);
  else if (n.euroPredicted !== null) {
    const cl = n.euroPredicted & 0xff;
    if (!cl) i2 = Math.trunc(i2 / 2);
    else if (cl > 6) i2 = Math.trunc((6 * i2) / cl);
  }
  if (n.days !== 4 && n.days >= 1 && n.days <= 7) i2 = Math.trunc(i2 * ROT_DAY[n.days]);     // 0x96d4c0 … 0x96d498
  const sq = (o.squad << 24) >> 24;
  let mode = 3;
  if (i2 > 2 * i1 && sq > 40 && i1 < 7000) mode = 0;
  else if (i2 > i1 * 1.4 && sq > 35 && i1 < 8500) mode = 1;
  else if (i2 > i1 * 1.1 && i1 < 10000) mode = 2;
  return { mode, b16 };
}
/** 0x6dc5e4–0x6dc6a9: pladserne for de spillere, der holdes tilbage til den næste kamp (hold +0x1a 0/1/2: 14/7/2 – listens sidste ord bruges ikke) */
export const ROT_MASKS: readonly (readonly number[])[] = [
  [1, 0x804, 0x84, 0x204, 0x204, 0x204, 0x810, 0x90, 0x210, 0x210, 0x210, 0x40, 0x40, 0x40],
  [4, 4, 0x204, 0x10, 0x10, 0x210, 0x40],
  [4, 0x10],
];

// ---------------------------------------------------------------- bænkpladserne (0x6dd214–0x6dd2bc)

/** Bænkpladsernes positionsflag: rand(10) pr. plads (0–2 D 4, 3–5 M 0x10, 6–9 F 0x40); plads 12 = målmand (1), når der er over 14 pladser,
 *  ellers når et ekstra rand(10) giver 0 (kun ét målmandsforsøg). Angrebsflag/instruktioner/taktikbyte 0. */
export function benchSlots(rand: Rand, benchSize: number): number[] {
  const total = 11 + benchSize, out: number[] = [];
  let gk = false;
  for (let s = 11; s < total; s++) { const f = benchSlot(rand, s, total, gk); if (f === 1) gk = true; out.push(f); }
  return out;
}

/** Én bænkplads (0x6dd214–0x6dd2bc, pickTeam pr. plads s ≥ 11 af total): rand(10) → D/M/F; plads 12 uden målmand endnu bliver målmand (1),
 *  når total > 14 eller et ekstra rand(10) giver 0. Udskilt af benchSlots (exact-phase-blokporten), samme rand-rækkefølge. */
export function benchSlot(rand: Rand, s: number, total: number, gkDone: boolean): number {
  const r = rand(10);
  if (s === 12 && !gkDone && (total > 14 || rand(10) === 0)) return 1;
  return r < 3 ? 4 : r < 6 ? 0x10 : 0x40;
}

// ---------------------------------------------------------------- 0x6e2000 med bænken

/** 0x6e2000(liste, n, pladser, k, ekstra, ud, flag, …): fordelingen af n kandidater på k pladser og derefter `extra` bænkpladser.
 *  `score(j, i)` = 0x6e2f20 for kandidat i på plads j (0 ≤ j < k + extra, kaldets flag; pladsens egne felter). `benchScore(j', i)` = kaldet i
 *  rekursionen for bænkplads j' (flag | 0x200 – intet sideled; NB originalen giver instruktioner/taktikbyte fra plads j' – ikke k + j' – med, sic).
 *  `gkOf(i)` = kandidatens målmandsevne (+0xf), `slotIsGk(j)` = pladsens flag & 1 (oprydningen når n < k). Returnerer kandidatindekset pr. plads. */
export function assignSquad(n: number, k: number, extra: number, score0: ScoreFn, benchScore: ScoreFn,
  gkOf: (i: number) => number, slotIsGk: (j: number) => boolean): (number | null)[] {
  const out: (number | null)[] = new Array(k + extra).fill(null);
  if (n < 1 || (k === 0 && extra === 0)) return out;
  const score = memoScore(n, k + extra, score0);                                             // (ydelse) deterministisk – husket i en tabel
  const used = new Array(n).fill(0);
  if (n >= k) assignPhase12(n, k, score, out, used);
  else {
    // 0x6e22ea: hver ubrugt kandidat på den første plads, hvor han slår den, der står der (eller den er tom); den fortrængte bliver ubrugt
    let placed = 0, iter = 0;
    while (placed < n && iter < 10000) {
      iter++;
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        let bj = -1, bv = 0;
        for (let j = 0; j < k; j++) {
          const v = score(j, i);
          if (bj !== -1 && !(v > bv)) continue;
          const o = out[j];
          if (o !== null && score(j, o) >= v) continue;
          bj = j; bv = v;
        }
        if (bj > -1) {
          const o = out[bj];
          if (o !== null) { used[o] = 0; placed--; }
          out[bj] = i; used[i] = 1; placed++;
        }
      }
    }
    // 0x6e255b: ingen markspiller (GK < 10) i målet, ingen målmand (GK 20) på banen
    for (let j = 0; j < k; j++) {
      const o = out[j]; if (o === null) continue;
      if (slotIsGk(j) ? gkOf(o) < 10 : gkOf(o) === 20) { used[o] = 0; out[j] = null; }
    }
  }
  // 0x6e2a87: bænken af de ubrugte (i listens rækkefølge)
  if (extra > 0) {
    const rest: number[] = [];
    for (let i = 0; i < n; i++) if (!used[i]) rest.push(i);
    const sub = assignSquad(rest.length, extra, 0, (j, i) => benchScore(j, rest[i]), () => 0, (i) => gkOf(rest[i]), (j) => slotIsGk(k + j));
    sub.forEach((x, j) => { out[k + j] = x === null ? null : rest[x]; });
  }
  // 0x6e2b58: ombytninger – for j < k med alle senere pladser (også bænken: byt, når bænkspilleren er bedre på j), højst 100 gennemløb
  for (let pass = 0; pass < 100; pass++) {
    let swapped = false;
    for (let j = 0; j < k && !swapped; j++) {
      const a = out[j]; if (a === null) continue;
      const va = score(j, a);
      for (let j2 = j + 1; j2 < k + extra && !swapped; j2++) {
        const b = out[j2]; if (b === null) continue;
        const vjb = score(j, b);
        if (j2 < k ? vjb + score(j2, a) > va + score(j2, b) : vjb > va) { out[j] = b; out[j2] = a; swapped = true; }
      }
    }
    if (!swapped) break;
  }
  return out;
}

// ---------------------------------------------------------------- holdarkets grænse 0x6e8910

/** 0x6dd488–0x6dd5db + MATCH_MAN 0x6e8910 (cdecl: klub, manager, reglen, flag, 11, bænk, ekstra, de 11, bænken, ekstra, ud, pladsernes masker,
 *  angrebsflag, instruktioner, taktikbyte, MATCH_MAN = 0): ret udtagelsen `out` (kandidatindeks pr. plads, 11 + nb), så højst `limit` af de
 *  talte (counted) er med. pick_team giver bænken (B, kopi af ud[11..]) og de ubrugte kandidater i listens rækkefølge (E – kun når der er flere
 *  kandidater end pladser). `xi(i, s)`/`bn(i, j)` = 0x6e2f20 for kandidat i på plads s / bænkplads j (6e8910's argumenter: +0x584 = 0).
 *   A 0x6e897b  de talte fjernes fra E (den sidste flyttes ind på pladsen, sic)
 *   B 0x6e8a96  (kun når de 11 har flere end grænsen) de 11's talte pladser fyldes af 0x6e2000 med bænkens ikke-talte + E; så længe der er for
 *               mange: pladsen med mindst tab (spillerens værdi − afløserens, ingen afløser −1000000) får afløseren, som fjernes fra E og
 *               bænken; kom han fra bænken, fordeles bænken igen (0x6e8f9b: 0x6e2000 af bænkens resterende + E på bænkpladserne)
 *   C 0x6e9083  bænkens talte pladser fyldes af 0x6e2000 med E's spillere, der ikke er på bænken; samme tab-regel for resten */
export function quotaFix(out: (number | null)[], nb: number, n: number, counted: readonly boolean[], limit: number, c11: number, cb: number,
  xi: (i: number, s: number) => number, bn: (i: number, j: number) => number, gkOf: (i: number) => number,
  xiIsGk: (s: number) => boolean, bIsGk: (j: number) => boolean): void {
  const NONE = -1000000;
  const total = c11 + cb;
  if (!total || total <= limit) return;
  const B: (number | null)[] = out.slice(11, 11 + nb);
  const inOut = new Set(out.filter((i): i is number => i !== null));
  const E: number[] = [];
  if (n > 11 + nb) for (let i = 0; i < n; i++) if (!inOut.has(i)) E.push(i);
  const dropE = (x: number | null) => {
    const a = x === null ? -1 : E.indexOf(x);
    if (a < 0) return;
    if (a < E.length - 1) E[a] = E[E.length - 1];
    E.pop();
  };
  // A: E uden de talte (den sidste flyttes ind på pladsen og prøves igen)
  for (let i = 0; i < E.length; i++) if (counted[E[i]]) { if (i < E.length - 1) { E[i] = E[E.length - 1]; E.pop(); i--; } else E.pop(); }
  let benchLeft: number;
  if (c11 <= limit) benchLeft = total - limit;
  else {
    let left = c11 - limit;
    benchLeft = cb;
    const R: number[] = [];
    for (let s = 0; s < 11; s++) { const i = out[s]; if (i !== null && i !== undefined && counted[i]) R.push(s); }
    const pool = [...B.filter((i): i is number => i !== null && !counted[i]), ...E];
    let benchChanged = false;
    if (pool.length) {
      const rep = assignSquad(pool.length, R.length, 0, (j, i) => xi(pool[i], R[j]), () => 0, (i) => gkOf(pool[i]), (j) => xiIsGk(R[j]));
      const used = new Array(R.length).fill(false);
      while (left > 0 && R.length) {
        let best = -1, bestLoss = 0;
        for (let j = 0; j < R.length; j++) {
          if (used[j]) continue;
          const cur = out[R[j]];
          if (cur === null) continue;
          const r = rep[j];
          const loss = xi(cur, R[j]) - (r === null ? NONE : xi(pool[r], R[j]));
          if (best === -1 || loss < bestLoss) { best = j; bestLoss = loss; }
        }
        if (best < 0) break;
        const r = rep[best] === null ? null : pool[rep[best]!];
        out[R[best]] = r;
        dropE(r);
        if (r !== null) for (let j = 0; j < nb; j++) if (B[j] === r) { B[j] = null; benchChanged = true; }
        used[best] = true;
        left--;
      }
      // 0x6e8f9b: bænken igen – de tilbageværende på bænken og E på bænkpladserne
      if (benchChanged) {
        const p2 = [...B.filter((i): i is number => i !== null), ...E];
        if (p2.length) {
          const r2 = assignSquad(p2.length, nb, 0, (j, i) => bn(p2[i], j), () => 0, (i) => gkOf(p2[i]), bIsGk);
          for (let j = 0; j < nb; j++) out[11 + j] = r2[j] === null ? null : p2[r2[j]!];
        }
      }
    }
  }
  // C: bænken
  if (benchLeft <= 0) return;
  const R2: number[] = [];
  for (let j = 0; j < nb; j++) { const i = out[11 + j]; if (i !== null && i !== undefined && counted[i]) R2.push(j); }
  const onBench = new Set(out.slice(11, 11 + nb));
  const pool3 = E.filter((i) => !onBench.has(i));
  if (!pool3.length) return;
  const rep3 = assignSquad(pool3.length, R2.length, 0, (j, i) => bn(pool3[i], R2[j]), () => 0, (i) => gkOf(pool3[i]), (j) => bIsGk(R2[j]));
  const used = new Array(R2.length).fill(false);
  while (benchLeft > 0 && R2.length) {
    let best = -1, bestLoss = 0;
    for (let j = 0; j < R2.length; j++) {
      if (used[j]) continue;
      const cur = out[11 + R2[j]];
      if (cur === null) continue;
      const r = rep3[j];
      const loss = bn(cur, R2[j]) - (r === null ? NONE : bn(pool3[r], R2[j]));
      if (best === -1 || loss < bestLoss) { best = j; bestLoss = loss; }
    }
    if (best < 0) return;
    const r = rep3[best] === null ? null : pool3[rep3[best]!];
    out[11 + R2[best]] = r;
    dropE(r);
    used[best] = true;
    benchLeft--;
  }
}

/** 0x6dcf6b–0x6dd035: dødboldsskytterne (kun med flag 0x80000) – tre gange den første med højest (verdens- + nuværende omdømme, word)
 *  over −10000 blandt rigtige spillere, uden de allerede valgte. */
export function setPieceTakers(cands: readonly { worldRep: number; curRep: number; real: boolean }[]): number[] {
  const picked: number[] = [];
  for (let k = 0; k < 3; k++) {
    let best = -1, bv = -10000;
    cands.forEach((c, i) => {
      if (!c.real || picked.includes(i)) return;
      const v = ((c.worldRep + c.curRep) << 16) >> 16;
      if (v > bv) { best = i; bv = v; }
    });
    if (best > -1) picked.push(best);
  }
  return picked;
}
