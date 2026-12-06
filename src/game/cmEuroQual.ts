// Klubtabellen [0xae2d14] + 6·klub (+0 dword): næste sæsons europæiske turnering (comp.dat-id, −1 = ingen) – GameState.cmEuroQ.
// Allokeres med −1 ved spilstarten (0x82b6e4) og skrives kun tre steder i exe'en:
//   - League::update_table_positions 0x684cd0 (0x685346–0x68544f, cmBoardGame.ts updateTablePositions): en afgjort række (+0x39 = +0x3a) med
//     plads < 9 i en liga med +0x44 = 0xff, 0x4b0700 (kørende liga) og +0x1c = −1 (ingen liga over – den øverste division), tabellen = −1,
//     landets verdensdel (+0x71) = Europa [0x9cfa10] og landet ≠ Skotland [0x9cf45c]: UefaSeeding::get_nation_places 0x905c60 → (cl, uefa);
//     plads ≤ cl → Champions League [0x9cf6e8], ellers plads ≤ cl + uefa − 1 → UEFA Cup [0x9cf6f0].
//   - de nationale pokalers vt+0x44 0x519890 (status 1 = vinderen, efter 0x86a800): English League Cup [0x9cf750] → UEFA Cup'en altid;
//     ellers turneringens land i Europa, ikke venskabsturneringen (0x5c6710), tabellen = −1 og pokalen = nøglelandets række +0x1e
//     (0x669470 → 0xb63d60) → UEFA Cup'en.
//   - collect_european_clubs 0x904040 (cmEurope.ts seedEuro): alle Europas klubber +0x1db = −1 og tabellen = −1.
// Læses af 0x83cb40 (trupplanen [esp+0x18], cmSquadPlanGame.ts), Shortlist_Manager 0x846920 (0x847abc/0x848af9 – cmContractGame.ts/cmSlMem.ts)
// m.fl. Oraklet (xfer3-snap, efteråret 2001): −1 for alle klubber – ingen række er afgjort før foråret.
import type { GameState } from './types';
import { CM_NATION_COEF } from './data/cmEuroData';

/** comp.dat-id'erne [0x9cf6e8] Champions League, [0x9cf6f0] UEFA Cup (cmEuroMem.ts) */
export const EURO_CL = 326, EURO_UEFA = 328;

/** landets verdensdel = Europa (nation +0x71 = [0x9cfa10]) – som cmEurope.ts seedEuro's inEurope */
export function cmInEurope(g: GameState, nation: number): boolean {
  if (g.cmNationCont && g.cmEurope !== undefined && g.cmEurope >= 0) return g.cmNationCont[nation] === g.cmEurope;
  const coef = g.cmUefa?.coef ?? g.cmEuroDb?.coef ?? CM_NATION_COEF;
  return !!coef[g.nations[nation]?.name ?? ''];
}

/** UefaSeeding::get_nation_places 0x905c60 (this = [0xde1f58]): posten +0xc/+0xd fra 0x903cc0 efter landets rang i seedingen (koefficienterne
 *  sorteret som cmEurope.ts – summen af de fem første, faldende; lande uden koefficienter sidst med 0, 0x903360):
 *  +0xc: rang < 3 → 4, < 6 → 3, < 15 → 2, < 48 → 1, ellers 0; +0xd: < 6 → 3, < 8 → 4, < 15 → 2, < 21 → 3, < 48 → 2, < 50 → 1, ellers 0
 *  (konstruktørens 0 – 0x903d2c/0x903d74's nul for to lande overskrives af rangen). Lande uden post: 1/1. */
export function cmNationPlaces(g: GameState, nation: number): [number, number] {
  const name = g.nations[nation]?.name;
  const coef: Record<string, number[]> = { ...(g.cmUefa?.coef ?? g.cmEuroDb?.coef ?? CM_NATION_COEF) };
  if (!g.cmUefa && g.cmNationCont && g.cmEurope !== undefined && g.cmEurope >= 0) {
    g.cmNationCont.forEach((c, i) => { const n = g.nations[i]?.name; if (c === g.cmEurope && n && !coef[n]) coef[n] = [0, 0, 0, 0, 0, 0]; });
  }
  const total = (v: number[]) => Math.fround(v[0] + v[1] + v[2] + v[3] + v[4]);
  const r = Object.entries(coef).sort((a, b) => total(b[1]) - total(a[1])).findIndex(([n]) => n === name);
  if (r < 0) return [1, 1];
  const cl = r < 3 ? 4 : r < 6 ? 3 : r < 15 ? 2 : r < 48 ? 1 : 0;
  const uefa = r < 6 ? 3 : r < 8 ? 4 : r < 15 ? 2 : r < 21 ? 3 : r < 48 ? 2 : r < 50 ? 1 : 0;
  return [cl, uefa];
}

/** 0x685346–0x68544f for én tabelrække: `pos` = den afgjorte plads (+0x39 = +0x3a), `top` = ligaen har ingen liga over (+0x1c = −1) */
export function cmEuroQualLeague(g: GameState, club: number, pos: number, top: boolean): void {
  if (pos >= 9 || !top) return;
  if ((g.cmEuroQ?.[club] ?? -1) !== -1) return;
  const n = g.clubs[club]?.nation;
  if (n === undefined || !cmInEurope(g, n) || g.nations[n]?.name === 'Scotland') return;
  const [cl, uefa] = cmNationPlaces(g, n);
  if (pos <= cl) (g.cmEuroQ ??= {})[club] = EURO_CL;
  else if (pos <= cl + uefa - 1) (g.cmEuroQ ??= {})[club] = EURO_UEFA;
}

/** 0x519890's UEFA-plads til en national pokalvinder: `leagueCup` = English League Cup, `mainCup` = nøglelandets pokal (række +0x1e) */
export function cmEuroQualCup(g: GameState, club: number, nation: number, leagueCup: boolean, mainCup: boolean): void {
  if (leagueCup) { (g.cmEuroQ ??= {})[club] = EURO_UEFA; return; }
  if (!mainCup || !cmInEurope(g, nation) || (g.cmEuroQ?.[club] ?? -1) !== -1) return;
  (g.cmEuroQ ??= {})[club] = EURO_UEFA;
}

/** [0xae2d14] + 6·klub for hukommelserne (−1 = ingen) */
export const cmEuroQualOf = (g: GameState, club: number): number => g.cmEuroQ?.[club] ?? -1;
