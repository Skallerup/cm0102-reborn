// Champions League's gruppelodtrækninger instruktion for instruktion (exact-cl 14/12) – rene funktioner uden spiltilstand
// (skygges mod den oversatte kode i scripts/vt14-shadow.ts).
import { msvcQsort } from './engine/grid/subs';

/** et hold til draw_phase1_groups 0x585290: klubben, club +0x1df (indgangskoden), +0x80 (omdømmet) og +0x53 (landet) */
export interface CmPhase1Entry { club: number; code: number; rep: number; nation: number }

/** draw_phase1_groups 0x585290 (exact-cl 14/12, instruktion for instruktion): de 32 hold (de 16 direkte [CL+0x14] og Q3-vinderne fra
 *  [CL+0xa7] med +5 = 1, under 32 → fejlboks og ingen grupper, null) sorteres med qsort 0x586f60 (kode stigende, så omdømme faldende).
 *  Landspar 0x58544f: hvert hold uden makker får det første senere hold uden makker fra samme land (tv-dagene). Seedningslag p = 8p..8p+7:
 *  tællerne (dag 2 / dag 1) = 4 − lagets forudsatte dage; 8 træk à rand(8) (igen, til en ikke-trukket plads), et hold uden dag får
 *  rand(t2 + t1) < t2 → dag 2 (grupperne E–H), ellers dag 1 (A–D), og en makker, der endnu ikke er trukket, den anden dag (i samme lag kun,
 *  når der er plads, og så tælles den med). Holdet i den første gruppe i sin halvdel, hvis plads p er ledig (ellers ingen plads – træk brugt).
 *  Til sidst 0x5856d6: for hver halvdel, plads og gruppe – deler holdet land med et andet i gruppen, byttes det med samme plads i den første
 *  anden gruppe i halvdelen, hvor intet hold har dets land. Svar: 8 grupper × 4 pladser (plads = seedningslag; −1 = tom). */
export function cmDrawPhase1Groups(list: CmPhase1Entry[], rand: (n: number) => number): number[][] | null {
  if (list.length < 32) return null;
  const A = list.slice(0, 32).map((e) => ({ e: e as CmPhase1Entry | null, o: e, pair: null as CmPhase1Entry | null, side: 0 }));
  const s8 = (x: number) => (x << 24) >> 24, s16 = (x: number) => (x << 16) >> 16;
  msvcQsort(A, (x, y) => s8(x.o.code) - s8(y.o.code) || s16(y.o.rep) - s16(x.o.rep));
  for (let i = 0; i < 31; i++) {
    if (A[i].pair) continue;
    for (let j = i + 1; j < 32; j++) if (!A[j].pair && A[j].o.nation === A[i].o.nation) { A[i].pair = A[j].o; A[j].pair = A[i].o; break; }
  }
  const R = (n: number) => (n === 0 ? 0 : rand(n));   // 0x90cfc0: rand(0) = 0 uden træk
  const B: (CmPhase1Entry | null)[][] = Array.from({ length: 8 }, () => [null, null, null, null]);
  for (let p = 0; p < 4; p++) {
    const base = p * 8;
    let t2 = 4, t1 = 4;
    for (let k = base; k < base + 8; k++) { if (A[k].side === 2) t2--; else if (A[k].side === 1) t1--; }
    for (let it = 0; it < 8; it++) {
      let i = base + R(8);
      while (!A[i].e) i = base + R(8);
      const x = A[i];
      if (x.side === 0) {
        if (R(t2 + t1) < t2) { x.side = 2; t2--; } else { x.side = 1; t1--; }
        const ci = x.pair ? A.findIndex((y) => y.e === x.pair) : -1;
        if (ci >= 0) {
          let ok = true;
          if (ci >> 3 === i >> 3) {
            if ((x.side === 2 && t1 === 0) || (x.side === 1 && t2 === 0)) ok = false;
            else if (x.side === 2) t1--; else t2--;
          }
          if (ok) A[ci].side = x.side === 2 ? 1 : 2;
        }
      }
      const g0 = x.side === 1 ? 0 : 4;
      for (let gg = g0; gg < g0 + 4; gg++) if (!B[gg][p]) { B[gg][p] = x.e; x.e = null; break; }
    }
  }
  const nat = (e: CmPhase1Entry | null) => e?.nation;
  for (let h = 0; h < 2; h++) {
    for (let p = 0; p < 4; p++) {
      for (let gr = h * 4; gr < h * 4 + 4; gr++) {
        if (![0, 1, 2, 3].some((q) => q !== p && nat(B[gr][p]) === nat(B[gr][q]))) continue;
        for (let g2 = h * 4; g2 < h * 4 + 4; g2++) {
          if (g2 === gr || [0, 1, 2, 3].some((q) => nat(B[gr][p]) === nat(B[g2][q]))) continue;
          const t = B[gr][p]; B[gr][p] = B[g2][p]; B[g2][p] = t;
          break;
        }
      }
    }
  }
  return B.map((grp) => grp.map((e) => e?.club ?? -1));
}

/** et hold til draw_phase2_groups 0x585ab0: klubben, 1. gruppespils gruppe (0–7) og plads (0 vinder, 1 toer), landet (+0x53) og landets
 *  omdømme (nation +0x8e) */
export interface CmPhase2Entry { club: number; group: number; place: number; nation: number; nationRep: number }

/** draw_phase2_groups 0x585ab0 (exact-cl3 14/12, instruktion for instruktion). L[16] à 7 byte {klub, n, gruppe, plads}: for gruppe 0..7
 *  vinderen (0x6826d0(0)) og toeren (0x6826d0(1)) – `list` i den rækkefølge; n = antal i L (også holdet selv) fra samme land. qsort 0x945333 med
 *  0x5871e0: n faldende, så landets omdømme faldende, så plads stigende. W[16]: for i 0..15 med L[i] ikke brugt: L[i] til W[b] (vinder) / W[b+1]
 *  (toer), dets gruppemakker (første andet indeks med samme gruppe) til den anden af de to (W[b] optaget → W[b+1]); b += 2. a = [0,1,2,3].
 *  For hvert W[j]: 5 × (a[rand(4)] ↔ a[rand(4)]); s = plads ? 2 : 0; for k 0..3 gruppe a[k]: cnt = optagne pladser, konflikt = et af dem fra
 *  samme gruppe eller land (tællingen stopper); (X[s] eller X[s+1] ledig), ingen konflikt og cnt < bedst (start 4) → bedst. Holdet i X[bg][s],
 *  ellers X[bg][s+1]. Et uplaceret hold: forsøg < 20 → forfra (0x585ab0(forsøg + 1), nye træk); ellers første ledige plads (gruppe·4 + plads).
 *  Svar: 4 grupper × 4 klubber (−1 = tom). */
export function cmDrawPhase2Groups(list: CmPhase2Entry[], rand: (n: number) => number, attempt = 0): number[][] {
  const L = list.slice(0, 16).map((e) => ({ e: e as CmPhase2Entry | null, o: e, n: 0 }));
  for (const x of L) for (const y of L) if (y.o.nation === x.o.nation) x.n++;
  const s8 = (v: number) => (v << 24) >> 24, s16 = (v: number) => (v << 16) >> 16;
  msvcQsort(L, (x, y) => s8(y.n) - s8(x.n) || s16(y.o.nationRep) - s16(x.o.nationRep) || s8(x.o.place) - s8(y.o.place));
  const W: (CmPhase2Entry | null)[] = Array(16).fill(null);
  let b = 0;
  for (let i = 0; i < L.length; i++) {
    const x = L[i];
    if (!x.e) continue;
    W[x.o.place ? b + 1 : b] = x.o; x.e = null;
    for (let k = 0; k < L.length; k++) {
      if (k === i || L[k].o.group !== x.o.group) continue;
      if (W[b]) W[b + 1] = L[k].o; else W[b] = L[k].o;
      L[k].e = null; b += 2;
      break;
    }
  }
  const a = [0, 1, 2, 3];
  const X: (CmPhase2Entry | null)[][] = Array.from({ length: 4 }, () => [null, null, null, null]);
  for (let j = 0; j < 16; j++) {
    const w = W[j];
    const s = w?.place ? 2 : 0;
    let best = 4, bg = -1;
    for (let t = 0; t < 5; t++) { const r1 = rand(4), r2 = rand(4); const tmp = a[r1]; a[r1] = a[r2]; a[r2] = tmp; }
    for (let k = 0; k < 4; k++) {
      const gk = a[k];
      let cnt = 0, conflict = false;
      for (let d = 0; d < 4; d++) {
        const y = X[gk][d];
        if (!y) continue;
        cnt++;
        if (w && (y.group === w.group || y.nation === w.nation)) { conflict = true; break; }
      }
      if ((!X[gk][s] || !X[gk][s + 1]) && !conflict && cnt < best) { best = cnt; bg = gk; }
    }
    if (bg !== -1 && w) { if (!X[bg][s]) X[bg][s] = w; else X[bg][s + 1] = w; W[j] = null; }
  }
  for (let i = 0; i < 16; i++) {
    if (!W[i]) continue;
    if (attempt < 20) return cmDrawPhase2Groups(list, rand, attempt + 1);
    for (let q = 0; q < 16; q++) if (!X[q >> 2][q & 3]) { X[q >> 2][q & 3] = W[i]; break; }
  }
  return X.map((grp) => grp.map((e) => e?.club ?? -1));
}

/** draw_quarter_finals 0x586330 (exact-cl3 14/12): a = rand(4); b = rand(4) til b ≠ a; c = rand(4) til c ∉ {a, b}; d = rand(4) (mindst ét træk)
 *  til d ∉ {a, b, c}. `table[g]` = 2. gruppespils gruppe g i rækkefølge (0x6826d0). Svar: listen til Cup_Stage 0x522e00 – [a.1, b.2, a.2, b.1,
 *  c.1, d.2, c.2, d.1]; kampene (0,1), (2,3), (4,5), (6,7) med listens første hjemme i 1. kamp (0x51c410: 0x200 → ingen blanding, 0x51e870
 *  bytter ikke – kun stadiondelingen 0x522610). */
export function cmDrawQuarterFinals(table: number[][], rand: (n: number) => number): number[] {
  const A = rand(4);
  let B = rand(4); while (B === A) B = rand(4);
  let C = rand(4); while (C === A || C === B) C = rand(4);
  let D = A; while (D === A || D === B || D === C) D = rand(4);
  const p = (g: number, k: number) => table[g]?.[k] ?? -1;
  return [p(A, 0), p(B, 1), p(A, 1), p(B, 0), p(C, 0), p(D, 1), p(C, 1), p(D, 0)];
}

/** En kamps plads i næste runde (kamptræets +0x06 kamp, +0x08 side, +0x12 runde) */
export interface CmTreeLink { round: number; tie: number; a: boolean }

/** Cup_Stage-kamptræet 0x5241e0 (exact-cltree 14/12; kaldt af Cup_Stage 0x522e00, når arg 11 ≠ 0 – ellers map_fixture_tree 0x518790): for
 *  runde r = 0 … n − 2 og hver kamp t: start = næste rundes +0x0d & 0x200 ? t / 2 : rand(næste rundes kampe +0x1a); fra start fremad (rundt) den
 *  første kamp med ledig side a (+0x0a = t, +0x08 = 1) eller ellers side b (+0x0c, +0x08 = 0); er alle fulde, runden efter (rand(dens kampe),
 *  +0x12 = r + 2). Vinderen sættes på side a (+0x00) / b (+0x02) af næste kamp (0x51b097). `ties[r]` = rundens kampe, `fixed[r]` = rundens
 *  +0x0d & 0x200. Champions League (0x586330: kvartfinale, semifinale, finale): rand(2) × 4, rand(1) × 2. */
export function cmCupTree(ties: readonly number[], fixed: readonly boolean[], rand: (n: number) => number): CmTreeLink[][] {
  const n = ties.length;
  const A = ties.map((k) => new Array<number>(k).fill(-1)), B = ties.map((k) => new Array<number>(k).fill(-1));
  const out: CmTreeLink[][] = ties.map(() => []);
  const place = (r: number, t: number, nr: number, start: number): boolean => {
    let k = start;
    for (;;) {
      if (A[nr][k] === -1) { A[nr][k] = t; out[r][t] = { round: nr, tie: k, a: true }; return true; }
      if (B[nr][k] === -1) { B[nr][k] = t; out[r][t] = { round: nr, tie: k, a: false }; return true; }
      k = k < ties[nr] - 1 ? k + 1 : 0;
      if (k === start) return false;
    }
  };
  for (let r = 0; r < n - 1; r++) {
    for (let t = 0; t < ties[r]; t++) {
      const start = fixed[r + 1] ? Math.trunc(t / 2) : rand(ties[r + 1]);
      if (place(r, t, r + 1, start)) continue;
      // 0x524772: næste runde fuld → runden efter (findes den ikke: fejlmeddelelse 0x294 og afslutning)
      if (r >= n - 2 || !place(r, t, r + 2, rand(ties[r + 2]))) throw new Error('cmCupTree: ingen plads');
    }
  }
  return out;
}

/** Cup_Stage's kamptræ uden arg 11 – map_fixture_tree 0x518790 (0x518b8c–0x5190f6; Copa América 0x5e18a0 og Afrikamesterskabet 0x402090 kalder
 *  Cup_Stage 0x522e00 med arg 11 = 0): rundetallet n uden en sidste bronzekamp (+0x07 = 0x8c, 0x518b9f); for runde r = 0 … n − 2: rækkefølgen
 *  p = 0 … kampe − 1, og har næste runde færre end halvt så mange kampe, for hver kamp to rand(kampe) og byt (0x518d54); så for hver kamp t = p[i]:
 *  start = næste rundes +0x0d & 0x200 ? t / 2 : rand(næste rundes kampe) (+0x0d & 0x400: fra start den første kamp uden hold på nogen side,
 *  0x518e5e); fra start: rand(2) ≠ 0 → side a (+0x0a = t, +0x0e = r, +0x08 = 1) ellers b (+0x0c, +0x10, +0x08 = 0), 0 → først b, så a; begge
 *  optaget → næste kamp (rundt) med en ny rand(2) (0x518ec5); hele runden fuld → runden efter (0x518fb1 – ingen af de porterede tabeller når
 *  dertil). `ties[r]` = rundens kampe, `flags[r]` = rundens +0x0d. */
export function cmMapFixtureTree(ties: readonly number[], flags: readonly number[], rand: (n: number) => number): CmTreeLink[][] {
  const n = ties.length;
  const A = ties.map((k) => new Array<number>(k).fill(-1)), B = ties.map((k) => new Array<number>(k).fill(-1));
  const out: CmTreeLink[][] = ties.map(() => []);
  for (let r = 0; r < n - 1; r++) {
    const nt = ties[r + 1], f = flags[r + 1];
    const p = Array.from({ length: ties[r] }, (_, i) => i);
    if (nt < Math.trunc(ties[r] / 2)) for (let i = 0; i < ties[r]; i++) { const x = rand(ties[r]), y = rand(ties[r]); [p[x], p[y]] = [p[y], p[x]]; }
    for (let i = 0; i < ties[r]; i++) {
      const t = p[i];
      let start: number;
      if (f & 0x200) start = Math.trunc(t / 2);
      else {
        start = rand(nt);
        if (f & 0x400) for (let j = start; ;) {
          if (A[r + 1][j] === -1 && B[r + 1][j] === -1) { start = j; break; }
          j = j + 1 < nt ? j + 1 : 0;
          if (j === start) break;
        }
      }
      for (let j = start; ;) {
        const aFirst = rand(2) !== 0;
        const side = aFirst ? (A[r + 1][j] === -1 ? 0 : B[r + 1][j] === -1 ? 1 : -1) : (B[r + 1][j] === -1 ? 1 : A[r + 1][j] === -1 ? 0 : -1);
        if (side >= 0) { (side ? B : A)[r + 1][j] = t; out[r][t] = { round: r + 1, tie: j, a: side === 0 }; break; }
        j = j < nt - 1 ? j + 1 : 0;
        if (j === start) throw new Error('cmMapFixtureTree: ingen plads');
      }
    }
  }
  return out;
}
