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
