// CM 01/02: "Please Confirm – Proceed to the match ?" (0x727450–0x727b40, Yes-knappen 0x727c30, cm0102.exe 3.9.68, læst 1/12-2026).
// Før menneskets kamp samles advarsler i RÆKKEFØLGE (hver adskilt af en tom linje, 0x9ed918 = "\n\n") foran "Proceed to the match ?" (0xa16db4):
//   0 (blokerer, Team Selection 0x7273a7) færre end 11 i startopstillingen: 0xa17150/0xa170cc/0xa17038 "You have (not|only) selected … outfield players …"
//   1 anfører (0x72750f–0x727642): ingen anfører eller anføreren ikke blandt de 11 (0x897590) → 0xa16fec "You have not selected a captain. <X> will be
//     selected as captain." – X = 0x727e20: de 11 med højest 0x6e1cf0 (anførerværdien, roleScore.ts chooseCaptain); Yes sætter ham (0x727d76–0x727dbb, 0x897760)
//   2 dødboldsskytter (0x72764b–0x727801): 5 typer × 2 valg (0x897990) hvis plads (0x8972c0) ikke er en af de 11 → 0xa16f34/0xa16f8c; navnelisten 0xa17b40/0xa17af4/0xa17b18
//   3 for få udskiftere (0x7278a2): valgte < navngivne (turneringens +0x4d & 0xf) → 0xa16eec/0xa16ea4/0xa16e50 "You have (not|only) selected … substitutes from a possible …"
//   4 udskiftere uden for kampens trup (0x7279be) → 0xa16e14/0xa16dcc
// Tallene skrives som ord (0x90c520, flag 1: zero…twenty). Der findes ingen advarsel for manglende målmand i originalen.
import type { Fixture, GameState } from './types';
import { penaltyOrder } from './tactics';
import { benchSize, fixtureSubRule } from './rules';
import { aiPickCtx, captainInputOf } from './engine/grid/aiTeam';
import { chooseCaptain } from './engine/grid/roleScore';
import { clubRepMem } from './cmPlayerData';

export interface PreMatchWarnings {
  /** antal navngivne udskiftere i kampen (turneringens +0x4d & 0xf) */
  named: number;
  /** færre end 11 i startopstillingen (antal valgte) – blokerer */
  tooFew: number | null;
  /** anføreren, der vælges, hvis der ingen er (spiller-id) */
  captain: number | null;
  /** dødboldsskytter uden for de 11 (unikke, i opdagelsesrækkefølge) */
  takers: number[];
  /** valgte udskiftere, hvis færre end de navngivne */
  subsFew: number | null;
  /** udskiftere uden for kampens trup */
  subsOut: number;
}

export function preMatchWarnings(g: GameState, f: Fixture | undefined): PreMatchWarnings | null {
  const tac = g.tactic;
  if (!tac) return null;
  const named = fixtureSubRule(f)?.named ?? benchSize();
  const xi = tac.lineup.filter((id) => !!id && !!g.players[id]);
  const w: PreMatchWarnings = { named, tooFew: null, captain: null, takers: [], subsFew: null, subsOut: 0 };
  if (xi.length < 11) { w.tooFew = xi.length; return w; }
  if (!tac.captain || !xi.includes(tac.captain)) w.captain = pickCaptain(g, xi);
  const pen = penaltyOrder(tac).slice(0, 2);
  for (const id of [...pen, tac.freeKicks, tac.freeKicksR ?? tac.freeKicks, tac.corners, tac.cornersR ?? tac.corners]) {
    if (id && g.players[id] && !xi.includes(id) && !w.takers.includes(id)) w.takers.push(id);
  }
  const subs = tac.bench.filter((id) => !!id && !!g.players[id]).length;
  if (subs < named) w.subsFew = subs;
  if (subs > named) w.subsOut = subs - named;
  return w;
}

/** 0x727e20: de 11 med højest anførerværdi (den første ved lighed) */
export function pickCaptain(g: GameState, xi: number[]): number | null {
  const ps = xi.map((id) => g.players[id]).filter(Boolean);
  const ctx = aiPickCtx(g.userClub);
  if (!ps.length) return null;
  if (!ctx) return ps[0].id;
  const rep = clubRepMem(g, g.userClub);
  const k = chooseCaptain(ps.map((p) => captainInputOf(p, ctx, rep)), ctx.judge ? { ja: ctx.judge.ja, npMod20: ctx.judge.id % 20 } : null);
  return ps[Math.max(0, k)].id;
}

/** 0x474e00/0x475520 (Squad Numbers før kampen, tilstand 1 med kamp, 0x478d0b–0x478d6d): kun spillere, hvis plads i taktikken 0x8972c0
 *  (de 20 pladser: 0–10 startopstillingen, 11+ udskifterne) er under 11 + kampens navngivne udskiftere (turneringens +0x4d & 0xf),
 *  og hvis trøjenummer 0x85a760 (signed byte, 0 = intet) ikke er negativt – altid sandt for 0–99. */
export function matchSquadIds(g: GameState, f: Fixture | undefined): number[] {
  const tac = g.tactic;
  if (!tac) return [];
  const named = fixtureSubRule(f)?.named ?? benchSize();
  return [...tac.lineup.slice(0, 11), ...tac.bench.slice(0, named)].filter((id) => !!id && !!g.players[id] && g.players[id].club === g.userClub);
}
