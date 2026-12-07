// Klubbens gennemsnitlige tilskuertal (club +0x73) ved sæsonskiftet – 0x5d6280, kaldt af sæsonopdateringen 0x5d5ae0 (0x5d5cfb) for hver
// kørende ligaturnering i landet på dets opdateringsdag (Europa 20/6; cmSeason.ts) – før tabellen nulstilles. Den eneste løbende skriver af
// +0x73 (ud over stadionskiftet 0x59b9c0 og opsætningen 0x828110/0x92e940); oraklet frø 1: Barnsley 13000 → 14256, Arsenal 48050 → 52250,
// Watford 15000 → 15400 mellem billederne 20/6 og 21/6-02, uændret hele sæsonen før.
//
// For hver række i ligaens tabel (0x4a4b20(1) – sorteret efter placeringen; +0x72 forudsagt, +0x73 placeringen, +5 hjemmekampe, +6 tilskuere
// i alt på hjemmebane, play-off'en medregnet) med klubben c, R = ligaens omdømme (comp +0x69), w = landets vægt (0x5d62cf: Wales/Irland/
// N-Irland/[0x9cf224] 0.1, [0x9cf2c0]/[0x9cf2fc]/[0x9cf408]/[0x9cf4a8]/[0x9cf4f8] 0.25, Skotland 0.5, ellers 1), b = club +0x6d:
//   1) 1.-pladsen uden automatisk oprykning (vt+0x98 – den øverste række): +ftol((R + d)·(b ? 200 : 100)·w), d = max(0, +0x72 − +0x73 + 1)
//   2) ellers uden oprykning og plads < 3: +ftol((R + d)·(b ? 125 : 65)·w)
//   3) oprykning og plads ≤ +0xbe (rækken over findes): v = max(100, ftol(omdømme·max(1, Rover − R)·w·0.1)), +rand(v) + v (b) / +v;
//      gulvet af Rover: < 5 → ftol(250·Rover·w), ellers ftol(750·(Rover − 4)·w + 1000) (sammenlignet med ftol(…) + 1000); højst-tallet følger op
//   4) play-off (+0xbf ≠ 0, plads ≤ +0xbf): d = +0x72 − +0x73; d > 0: +rand(ftol(75Rd·w)) + ftol(75Rd·w) (b) / +rand(ftol(25Rd·w)) + ftol(10Rd·w);
//      ellers +rand(ftol((b ? 50 : 25)·R·w)); så hjemmekampene: ftol((+6 / +5 + 4·snit)·w·0.2)
//   5) nedrykning (vt+0x9c, plads > hold − +0xc1, rækken under findes): v = min(−100, ftol(omdømme·min(−1, Runder − R)·w·0.2)); har rækken
//      under ingen række under sig (+0x20 = −1): v = 2v − 250 − rand(750); +rand(v) + v; loftet ftol((Runder > 7 ? 3000 : 2000)·Runder·w),
//      mindst-tallet følger ned
//   6) ellers: d = +0x72 − +0x73 + 1; +rand(ftol(R·d·(d ≤ 0 og omdømme ≤ 500R ? 5 : b ? 10 : 5)·w)); hjemmekampene ftol((+6 / +5 + 4·snit)·0.2)
//      (uden w); gulvet som 3) af R; loftet R > 12: 5000R, > 7: 3000R, ellers 2000R (uden w) – mindst-tallet følger ned
// Til sidst mindst 500 og inden for [+0x77, +0x7b]. Tallene: cmCrowd [0] = +0x73, [1] = +0x77, [2] = +0x7b. rand = 0x90cfc0 (rng.ts – negative
// n giver n+1..0). Kun spil startet med modulet (g.cmCrowdSeason – databaseuafhængig kontakt).
import type { GameState } from './types';
import { cmRand, clubRepMem } from './cmPlayerData';
import { cmLeagueInfo } from './cmBoardGame';
import { leagueC1, leagueOf } from './cmContractInit';
import { keyNation } from './cmKeyNation';
import { sorted, x72 as compStatsX72 } from './engine/grid/gameTable';

const ftol = (x: number) => Math.trunc(x);
const s16 = (v: number) => (v << 16) >> 16;
const W01 = [0x9cf510, 0x9cf2dc, 0x9cf3e4, 0x9cf224], W025 = [0x9cf2c0, 0x9cf2fc, 0x9cf408, 0x9cf4a8, 0x9cf4f8], W05 = 0x9cf45c;

/** 0x5d62c1–0x5d6376: landets vægt */
export function crowdWeight(nationName: string | undefined): number {
  if (!nationName) return 1;
  if (W01.some((a) => keyNation(a) === nationName)) return 0.1;
  if (W025.some((a) => keyNation(a) === nationName)) return 0.25;
  if (keyNation(W05) === nationName) return 0.5;
  return 1;
}

export interface CrowdRow {
  avg: number; min: number; max: number;
  /** club +0x80 (s16), +0x6d */
  rep: number; b6d: boolean;
  /** tabelrækkens +0x72, +0x73, +5, +6 */
  x72: number; pos: number; home: number; att: number;
}
export interface CrowdLeague {
  /** comp +0x69 (ligaen, rækken over/under – null: ingen) */
  R: number; up: number | null; down: number | null;
  /** rækken under har selv en række under sig (+0x20 ≠ −1) */
  downHasDown: boolean;
  w: number; autoPromo: boolean; relegation: boolean; be: number; bf: number; c1: number; teams: number;
}

/** 0x5d63a3–0x5d6a70 for én række: [snit, mindst, højst] bagefter */
export function crowdRowUpdate(L: CrowdLeague, r: CrowdRow, rand: (n: number) => number): [number, number, number] {
  let a = r.avg, mn = r.min, mx = r.max;
  const { R, w } = L, pos = r.pos & 0xff, b = r.b6d;
  const raiseMax = () => { if (a > mx) mx = a; };
  const floor = (Rx: number) => {                                                   // 0x5d6549 / 0x5d6974
    if (Rx < 5) { const lim = ftol(Rx * 250 * w); if (a < lim) { a = lim; raiseMax(); } }
    else { const f = (Rx - 4) * 750 * w; if (a < ftol(f) + 1000) { a = ftol(f + 1000); raiseMax(); } }
  };
  const blend = (ww: number) => { if (r.home & 0xff) a = ftol((Math.trunc(r.att / (r.home & 0xff)) + a * 4) * ww * 0.2); };
  if (pos === 1 && !L.autoPromo) {
    let d = s16((r.x72 & 0xff) - pos + 1); if (d < 0) d = 0;
    a += ftol((R + d) * (b ? 200 : 100) * w);
  } else if (!L.autoPromo && pos < 3) {
    let d = s16((r.x72 & 0xff) - pos + 1); if (d < 0) d = 0;
    a += ftol((R + d) * (b ? 125 : 65) * w);
  } else if (L.autoPromo && pos <= L.be) {
    if (L.up !== null) {
      let diff = s16(L.up - R); if (diff < 1) diff = 1;
      let v = ftol(s16(r.rep) * diff * w * 0.1); if (v < 100) v = 100;
      if (b) a += rand(v) + v; else a += v;
      floor(L.up);
    }
  } else if (L.bf !== 0 && pos <= L.bf) {
    const d = s16((r.x72 & 0xff) - pos);
    if (d > 0) {
      if (b) { const v = rand(ftol(R * d * 75 * w)); a += v + ftol(R * d * 75 * w); }
      else { const v = rand(ftol(R * d * 25 * w)); a += v + ftol(R * d * 10 * w); }
    } else a += rand(ftol(R * (b ? 50 : 25) * w));
    blend(w);
  } else if (L.relegation && pos > L.teams - L.c1) {
    if (L.down !== null) {
      let diff = s16(L.down - R); if (diff > -1) diff = -1;
      let v = ftol(s16(r.rep) * diff * w * 0.2); if (v > -100) v = -100;
      if (!L.downHasDown) v = 2 * v - 250 - rand(750);
      a += rand(v) + v;
      const cap = ftol((L.down > 7 ? 3000 : 2000) * L.down * w);
      if (a > cap) { a = cap; if (a < mn) mn = a; }
    }
  } else {
    const d = s16((r.x72 & 0xff) - pos + 1);
    const k = d <= 0 && s16(r.rep) <= s16(R * 500) ? 5 : b ? 10 : 5;
    a += rand(ftol(R * d * k * w));
    blend(1);
    floor(R);
    const cap = R > 12 ? R * 5000 : R > 7 ? R * 3000 : R * 2000;
    if (a > cap) { a = cap; if (a < mn) mn = a; }
  }
  if (a < 500) a = 500;
  if (a < mn) a = mn; else if (a > mx) a = mx;
  return [a, mn, mx];
}

/** +0x1c / +0x20: rækken over/under (samme land, niveau ∓ 1 – som cmLeagueNews.ts) */
function neighbour(g: GameState, lid: string, d: -1 | 1): string | null {
  const L = g.leagues[lid];
  if (!L) return null;
  for (const [id, x] of Object.entries(g.leagues)) if (!x.hidden && x.nation === L.nation && x.tier === L.tier + d && g.comps[id]) return id;
  return null;
}
const compRep = (g: GameState, lid: string | null): number | null => (lid === null ? null : cmLeagueInfo(g, lid)?.rep ?? 0);

/** 0x5d6280 for ligaerne `lids` (sæsonskiftet, før op-/nedrykningen og tabellernes nulstilling) */
export function cmCrowdSeason(g: GameState, lids: string[]): void {
  if (g.cmCrowdSeason !== 1 || !g.cmCrowd) return;
  const dn = Math.round(Date.parse(g.date) / 86400000), from = new Date((dn - 365) * 86400000).toISOString().slice(0, 10);
  for (const lid of lids) {
    const comp = g.comps[lid];
    if (!comp || comp.type !== 'league' || g.leagues[lid]?.hidden || !comp.clubs.length) continue;
    const vt = leagueOf(g, comp.clubs[0]), info = cmLeagueInfo(g, lid);
    if (!vt || !info) continue;                                                     // ingen ligaklasse i [0xadadfc]
    const up = neighbour(g, lid, -1), down = neighbour(g, lid, 1);
    const L: CrowdLeague = {
      R: info.rep, up: compRep(g, up), down: compRep(g, down), downHasDown: down !== null && neighbour(g, down, 1) !== null,
      w: crowdWeight(g.nations[comp.nation]?.name), autoPromo: vt.promotion, relegation: vt.relegation,
      be: info.promo, bf: info.playoff, c1: leagueC1(g, lid), teams: comp.clubs.length,
    };
    // +5/+6: hjemmekampene i ligaen og dens play-off (Barnsley frø 1: 23 → 24 kampe efter play-off-semifinalen)
    const home = new Map<number, [number, number]>();
    for (const f of Object.values(g.fixtures)) {
      if (!f.result?.att || f.date < from || (f.comp !== lid && g.comps[f.comp]?.playoffFor !== lid)) continue;
      const e = home.get(f.home) ?? [0, 0]; e[0]++; e[1] += f.result.att; home.set(f.home, e);
    }
    const rows = sorted(g, comp.table);
    rows.forEach((row, i) => {
      const cid = row.club, cr = g.cmCrowd![cid], c = g.clubs[cid];
      if (!cr || !c) return;
      const h = home.get(cid) ?? [0, 0];
      const rand = cmRand(g.seed ?? 0, cid, dn, 0x5d6280);
      const [a, mn, mx] = crowdRowUpdate(L, {
        avg: cr[0], min: cr[1], max: cr[2], rep: clubRepMem(g, cid), b6d: !/^(Bright|Wimble)/.test(c.name),
        x72: compStatsX72(g, lid, cid), pos: i + 1, home: h[0], att: h[1],
      }, rand);
      cr[0] = a; cr[1] = mn; cr[2] = mx;
    });
  }
}
