// Spejderens kampnoter (0x7bd310) og personprofilens «Scout Report» (0x7f8610/0x7bd830) – cmScoutNotes.ts
import { describe, expect, it } from 'vitest';
import { cmScoutClubNotes, cmScoutNoteAt, cmScoutReportOf } from '../src/game/cmScoutNotes';
import type { Fixture, GameState, MatchReport, PlayerMatchLine, Staff } from '../src/game/types';

const line = (id: number, team: number, o: Partial<PlayerMatchLine> = {}): PlayerMatchLine => ({ id, team, rating: 7, goals: 0, assists: 0, minutes: 90, yellow: 0,
  red: false, injured: false, sub: false, slot: 0, shots: 0, tackles: 0, passes: 0, passesOk: 0, cond: 90, ...o });

function world() {
  const g = { players: { 10: { id: 10, club: 2 }, 11: { id: 11, club: 2 }, 12: { id: 12, club: 2 }, 20: { id: 20, club: 3 } },
    staff: {}, date: '2001-08-18', userClub: 1 } as unknown as GameState;
  const s = { id: 500, club: 1, role: 'scout', assignment: { kind: 'club', target: 2 } } as unknown as Staff;
  (g.staff as Record<number, Staff>)[500] = s;
  return { g, s };
}
const fixture = (id: number, home: number, away: number, hg: number, ag: number, date = '2001-08-18'): Fixture =>
  ({ id, comp: 'PL', date, home, away, round: 1, result: { hg, ag, scorers: [] } }) as Fixture;
const report = (f: Fixture, players: PlayerMatchLine[], events: MatchReport['events'] = []): MatchReport =>
  ({ fixture: f.id, home: f.home, away: f.away, stats: [{ goals: f.result!.hg }, { goals: f.result!.ag }], players, events } as unknown as MatchReport);

describe('0x7bd310: kampnoterne', () => {
  it('klubbens spillere noteres; modstanderne, ubrugte udskiftere og minutterne/status som originalen', () => {
    const { g, s } = world();
    const f = fixture(1, 3, 2, 1, 2);                                          // klubben ude: side 1, venue A (2)
    const rep = report(f, [
      line(10, 1, { goals: 2, passes: 30, passesOk: 25, cmr: [0, 1, 1, 0, 4, 3, 2, 1, 0], tckA: 5, tackles: 3, hea: 4, heaW: 2, rating: 8,
        cmx: [6, 1, 2, 3, 4, 5, 7] }),                                      // MP +3/+6/+9/+0x12/+0x14/+0x15/+0x13
      line(11, 1, { sub: true, minutes: 20 }),
      line(12, 1, { sub: true, minutes: 0 }),
      line(20, 0),
    ], [{ m: 70, t: 1, k: 'sub', p: 11, p2: 10 }]);
    cmScoutClubNotes(g, s, f, rep);
    const e = cmScoutReportOf(g, 10, 1, [s])!;
    expect(e.n).toBe(1);
    const n = cmScoutNoteAt(e, 0)!;
    expect([n.opp, n.gf, n.ga, n.v, n.min, n.st]).toEqual([3, 2, 1, 2, 90, 5]);
    // +0x10 mål, +0x11 assists, +0x12 imod, +0x13 gule, +0x14 røde, +0x15 karakter, +0x16 afleveringer, +0x17 nåede, +0x19/+0x1a tacklinger,
    // +0x1c/+0x1d hovedstød, +0x20 driblinger, +0x21/+0x22 skud, +0x26/+0x27 straffe; +0x18/+0x1b/+0x1e nøgleafleveringer/-tacklinger/-hovedstød,
    // +0x1f opsnapninger, +0x23/+0x24 frispark begået/fået, +0x25 offside (resultatposten +0x40/+0x43/+0x46/+0x47/+0x29/+0x2a/+0x2b, 0x72a8d1–0x72a9a3)
    expect(n.s).toEqual([2, 0, 0, 1, 0, 8, 30, 25, 6, 5, 3, 1, 4, 2, 2, 3, 2, 4, 3, 4, 5, 7, 1, 1]);
    // uden tællerne (zonemotoren) står de som 0
    expect(cmScoutNoteAt(cmScoutReportOf(g, 11, 1, [s])!, 0)!.s.slice(8, 22).filter((_, i) => [0, 3, 6, 7, 11, 12, 13].includes(i))).toEqual([0, 0, 0, 0, 0, 0, 0]);
    expect(cmScoutNoteAt(cmScoutReportOf(g, 11, 1, [s])!, 0)!.st).toBe(2);
    expect(cmScoutReportOf(g, 12, 1, [s])).toBeNull();                        // kom ikke ind
    expect(cmScoutReportOf(g, 20, 1, [s])).toBeNull();                        // modstanderen
  });

  it('ringen af 10 kampe: den ældste overskrives; spillere, der har forladt klubben, ryddes', () => {
    const { g, s } = world();
    for (let k = 0; k < 12; k++) {
      const f = fixture(100 + k, 2, 3, k, 0);
      cmScoutClubNotes(g, s, f, report(f, [line(10, 0), line(11, 0)]));
    }
    const e = cmScoutReportOf(g, 10, 1, [s])!;
    expect([e.n, e.c, e.h]).toEqual([12, 10, 2]);
    expect(Array.from({ length: 10 }, (_, k) => cmScoutNoteAt(e, k)!.gf)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
    expect(cmScoutNoteAt(e, 10)).toBeNull();
    (g.players[11] as { club: number }).club = 4;
    const f = fixture(200, 2, 3, 0, 0);
    cmScoutClubNotes(g, s, f, report(f, [line(10, 0)]));
    expect(cmScoutReportOf(g, 11, 4, [{ ...s, club: 4 } as Staff])).toBeNull();
    expect(g.cmScoutNotes![500].e.filter(Boolean).map((x) => x!.pid)).toEqual([10]);
  });
});
