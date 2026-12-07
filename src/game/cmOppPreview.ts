// Taktikskærmens forudsagte modstanderhold før kampen (Tactics-skærmen 0x8a7440 → 0x8abe30) – listen i Marking Man-menuen (0x8ab480(i, 1)):
//  - 0x8a7894–0x8a79c7: den første uspillede kamp (fixture +0x43 = 0xff) i kalenderen 0x5acbe0 fra i dag til i dag + 8 dage (landshold
//    0x53b900: + 24 dage) kopieres til skærmen (+0xd92, +0xde1 = 1); modstanderen +0xde5 = hjemmeholdet, eller udeholdet når vi er hjemme.
//    Ingen kamp → +0xde5 = NULL og menuen viser kun "Opposition".
//  - 0x8abe30: +0xdf0[20] nulstilles; modstanderens trup (klub +0xd7, 50 pladser) – spillere med spillerpost, ikke skadet (0x62c400 ≠ 2),
//    ikke udelukket i turneringen (0x55d270(spiller, fixture +0x14, 1, 0)) og ikke hos landsholdet på kampdagen (0x7757d0) – fordeles med
//    0x6e2000(listen, n, masker, 11, fixture +0x4d & 0xf, +0xdf0, flag 0x2042 (landshold 0x2014), klub, 0, …): de 11 masker fra klubbens
//    taktik 0x896660(klub, 0) → 0x5b2ae0(i, 0) (computerklub: taktikindekset Tactics +0x601, aiTeam.ts clubTacticIndex), bænkens masker
//    fra den faste tabel 1, 4, 0x10, 0x40, 0x40, 4, 0x10, … (0x8abe4e–0x8abf17). Ingen hold, manager, anfører eller dødboldsskytter (0).
//  - menuen 0x8a6c97: i = 0..19, højst 11 + bænken, 0x8ab480(i, 1) = +0xdf0[i] (uden kamp i gang, +0x10 = −1 og +4 = NULL); tomme springes over.

import type { Fixture, GameState, Player } from './types';
import { gs, squad } from './state';
import { nextClubFixture } from './sim';
import { benchSize } from './rules';
import { cmFitOn, cmFitRead } from './cmFitnessGame';
import { cmBannedIn } from './cmDiscipline';
import { intlHooks } from './hooks';
import { natOfClub } from './cmVirtual';
import { AI_TACTIC_LIST } from './engine/grid/aiTacticChoice';
import { aiPickCtx, clubTacticIndex, matchRoleScore, type MatchRoleCache } from './engine/grid/aiTeam';
import { assignSquad } from './engine/grid/pickTeam';

/** 0x8abe30's bænkmasker (lokalt ord-array fra indeks 11) */
const BENCH_MASKS = [1, 4, 0x10, 0x40, 0x40, 4, 0x10, 0x40, 0x40, 4, 0x10, 0x40, 0x40, 4, 0x10, 0x40, 0x40];

const dayNum = (d: string) => Date.parse(`${d}T00:00:00Z`) / 86400000;

/** 0x8a7894–0x8a79c7: kampen, skærmen forudsiger (eller undefined) */
export function oppPreviewFixture(g: GameState, club: number): Fixture | undefined {
  const f = nextClubFixture(club);
  if (!f) return undefined;
  const span = natOfClub(club) !== null ? 24 : 8;                                          // 0x53b900 → 0x54c770(i dag, 0x18 / 8)
  return dayNum(f.date) - dayNum(g.date) <= span ? f : undefined;
}

/** 0x8abe30: modstanderens forudsagte 11 + bænk (spiller-id pr. plads 0..19, null = tom) */
export function oppPreview(club: number): { fixture: Fixture; opp: number; ids: (number | null)[] } | null {
  const g = gs();
  const f = oppPreviewFixture(g, club);
  if (!f) return null;
  const opp = f.home === club ? f.away : f.home;
  const fit = cmFitOn(g) ? cmFitRead(g) : null;
  const ps: Player[] = squad(opp).slice(0, 50).filter((p) =>
    !(fit ? fit.status(p) === 2 : !!p.injury)                                              // 0x62c400 = 2
    && !cmBannedIn(g, p, f.comp)                                                           // 0x55d270
    && !intlHooks.ntAway?.(p, opp, f.date));                                               // 0x7757d0
  const ids: (number | null)[] = new Array(20).fill(null);
  if (!ps.length) return { fixture: f, opp, ids };
  const ctx0 = aiPickCtx(opp);
  if (!ctx0) return { fixture: f, opp, ids };
  const ctx = { ...ctx0, judge: null, manager: null };                                     // manager-argumentet er 0
  const national = natOfClub(opp) !== null;
  const FL = national ? 0x2014 : 0x2042;
  const entry = AI_TACTIC_LIST[clubTacticIndex(opp)] ?? AI_TACTIC_LIST[0];
  const bench = Math.min(benchSize(), 9);
  const masks = [...entry.masks.slice(0, 11), ...BENCH_MASKS.slice(0, bench)];
  const cache = new Map<number, MatchRoleCache>();
  const slot = (m: number) => ({ pos: m, att: 0, lo: 0, hi: 0, tb: 0, tf: 0 });
  const out = assignSquad(ps.length, 11, bench,
    (j, i) => matchRoleScore(ps[i], ctx, slot(masks[j]), FL, undefined, false, 0, cache),
    (j, i) => matchRoleScore(ps[i], ctx, slot(masks[11 + j]), FL | 0x200, undefined, false, 0, cache),
    (i) => ps[i].pos[0], (j) => (masks[j] & 1) === 1);
  out.forEach((i, s) => { if (i !== null && s < 20) ids[s] = ps[i].id; });
  return { fixture: f, opp, ids };
}
