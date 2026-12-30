// Europas tilmelding staff +0x6d (cmEuroReg.ts) – de små dele, som state.ts (klubskiftet) og cmEligibility.ts (EUROPE_RULES) bruger, uden
// cmEuroReg.ts' tunge afhængigheder (modulkredsløb ved indlæsningen).
import type { GameState, Player } from './types';
import { statAvg } from './cmPlayerData';
import { nthWeekday, ymd } from './dates';

/** Dag 171 (1/1 = 0) og fredagen nærmest 4/8, dvs. første fredag i august. */
export const euroResetDate = (year: number) => ymd(year, 1, 172);
export const euroFirstDate = (year: number) => nthWeekday(year, 8, 5, 1);

/** Ældre gem fra sommerens kvalifikation kan stadig have sidste sæsons flag,
 *  selv om spillerlisten er nulstillet. En tom liste efter åbningen gælder derimod. */
export function cmEuroRegActive(g: GameState): boolean {
  if (!g.cmEuroRegOn) return false;
  const month = g.date.slice(5, 7);
  if (month < '06' || month > '08') return true;
  const year = +g.date.slice(0, 4);
  return g.date < euroResetDate(year) || g.date >= euroFirstDate(year);
}

export const setReg = (p: Player, v: number) => { if (v) p.cmEuroReg = v; else delete p.cmEuroReg; };

/** Overgangene ved et klubskifte (state.ts setClub, før statistikken arkiveres): `loanStart`/`loanEnd` for lejens ben, `to` = den nye klub
 *  (0 = frigivet, 0x8c1af0) */
export function cmEuroRegMove(g: GameState, p: Player, to: number, loanStart: boolean, loanEnd: boolean): void {
  if (!cmEuroRegActive(g)) return;
  // menneskets klub: +0x6d skrives af European Squad (0x47a9e0/0x85b020 – hos os clubs[].euroSquad); overgangene 0x8c9f75/0x8c2689/0x8c1df5
  // gælder alle personer (ingen menneskeprøve) – en tilmeldt spiller fra menneskets trup tæller som 2
  const e = g.clubs[p.club]?.euroSquad;
  const v = p.cmEuroReg ?? (e && e.season === g.season && e.ids.includes(p.id) ? 2 : 0);
  if (loanStart) { if (v === 2) p.cmEuroReg = 0x10; return; }              // 0x8c2689
  if (loanEnd) { if (v === 0x10) p.cmEuroReg = 4; return; }               // 0x4d0b33
  if (!to) { setReg(p, 0); return; }                                      // 0x8c1df5
  if (v) setReg(p, statAvg(p, 4, 1, 6.5) > 0 ? 8 : 0);                    // 0x8c9f75
}

/** EUROPE_RULES' tilmelding for en computerklubs spiller (null = ikke i gang: alle regnes som tilmeldte) */
export function cmEuroRegistered(g: GameState, p: Player): boolean | null {
  return cmEuroRegActive(g) ? p.cmEuroReg === 2 : null;
}
