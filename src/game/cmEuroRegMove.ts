// Europas tilmelding staff +0x6d (cmEuroReg.ts) – de små dele, som state.ts (klubskiftet) og cmEligibility.ts (EUROPE_RULES) bruger, uden
// cmEuroReg.ts' tunge afhængigheder (modulkredsløb ved indlæsningen).
import type { GameState, Player } from './types';
import { statAvg } from './cmPlayerData';

export const setReg = (p: Player, v: number) => { if (v) p.cmEuroReg = v; else delete p.cmEuroReg; };

/** Overgangene ved et klubskifte (state.ts setClub, før statistikken arkiveres): `loanStart`/`loanEnd` for lejens ben, `to` = den nye klub
 *  (0 = frigivet, 0x8c1af0) */
export function cmEuroRegMove(g: GameState, p: Player, to: number, loanStart: boolean, loanEnd: boolean): void {
  if (!g.cmEuroRegOn) return;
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
  return g.cmEuroRegOn ? p.cmEuroReg === 2 : null;
}
