// ▸-menuens tredje punkt «Scout Report» (0xa84ef0) vises kun, når 0x7f8610 giver en rapport (hasScoutReport)
import { describe, expect, it } from 'vitest';
import { hasScoutReport } from '../src/game/cmScoutReportMenu';
import { cmScoutClubNotes } from '../src/game/cmScoutNotes';
import type { Fixture, GameState, MatchReport, PlayerMatchLine, Player, Staff } from '../src/game/types';

const line = (id: number, team: number): PlayerMatchLine => ({ id, team, rating: 7, goals: 0, assists: 0, minutes: 90, yellow: 0,
  red: false, injured: false, sub: false, slot: 0, shots: 0, tackles: 0, passes: 0, passesOk: 0, cond: 90 });

describe('Scout Report i ▸-menuen', () => {
  it('vises kun for en spiller, spejderen har noteret, hos en klub spejderen overvåger', () => {
    const g = { players: { 10: { id: 10, club: 2 }, 11: { id: 11, club: 2 } }, staff: {}, date: '2001-08-18', userClub: 1 } as unknown as GameState;
    const s = { id: 500, club: 1, role: 'scout', assignment: { kind: 'club', target: 2 } } as unknown as Staff;
    (g.staff as Record<number, Staff>)[500] = s;
    expect(hasScoutReport(g, g.players[10] as Player)).toBe(false);            // ingen noter endnu
    const f = { id: 1, comp: 'PL', date: '2001-08-18', home: 2, away: 3, round: 1, result: { hg: 1, ag: 0, scorers: [] } } as unknown as Fixture;
    const rep = { fixture: 1, home: 2, away: 3, stats: [{ goals: 1 }, { goals: 0 }], players: [line(10, 0)], events: [] } as unknown as MatchReport;
    cmScoutClubNotes(g, s, f, rep);
    expect(hasScoutReport(g, g.players[10] as Player)).toBe(true);
    expect(hasScoutReport(g, g.players[11] as Player)).toBe(false);            // ikke i kampen
    (s as { assignment: unknown }).assignment = { kind: 'club', target: 5 };   // spejderen overvåger en anden klub nu
    expect(hasScoutReport(g, g.players[10] as Player)).toBe(false);
    expect(hasScoutReport(null, g.players[10] as Player)).toBe(false);
  });
});
