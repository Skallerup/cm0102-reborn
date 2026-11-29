// Comp::is_club_still_in_contention 0x48f150 (cm0102.exe 3.9.68) – læst af bestyrelsens kampvurdering (cmBoardGame.ts, w = 0,2) og af
// computerens holdudtagelse: pick_team 0x6dbc50's flag (0x6dcd90: hold +0x1a = 3 og turneringens id ≤ −1 eller 0x48f150 ≠ 0 → 0x10000,
// ellers 0x100 ^ 0x80000 – potentialet i stedet for trupstatus), omrokeringen 0x6e1090 (0x6e1312) og taktikvalget 0x6e0230.
// Ligaen: stats-rækken (League::update_table_positions 0x684cd0, cmBoardGame.ts updateTablePositions → GameState.cmBoard.lt): +0x74 = +0x75 ≠ 0
// → nej; tabelrækken: status 0xfe/7/6/5 → nej, ellers +0x39 ≠ +0x3a (bedst ≠ dårligst mulige placering). Venskabskampe (0x5c6710) og B-/
// reserveturneringer (0x7e6f20) → nej; andre turneringer → ja (klubben findes i en runde).
import type { Fixture, GameState } from './types';
import { FRIENDLY_COMP } from './cmFriendlyOffers';

export function cmStillInContention(g: GameState, f: Pick<Fixture, 'comp'>, c: number): boolean {
  if (f.comp === FRIENDLY_COMP) return false;
  const comp = g.comps[f.comp];
  if (!comp || comp.type !== 'league') return true;
  const r = g.cmBoard?.lt?.[c];
  if (!r) return true;                                                   // ny række [1, hold]
  if (r[4] === r[5] && r[4] !== 0) return false;
  if (r[2] === 0xfe || r[2] === 7 || r[2] === 6 || r[2] === 5) return false;
  return r[0] !== r[1];
}
