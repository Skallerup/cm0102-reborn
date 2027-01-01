import { describe, expect, it } from 'vitest';
import type { Competition, Fixture, GameState, TableRow } from '../src/game/types';
import { pendingLeagueDate, preMatchLeague } from '../src/ui/preMatchLeague';

const date = '2009-05-17';
const fixture = (id: number, home: number, away: number, hg?: number, ag = 0): Fixture => ({
  id, home, away, date, comp: 'L', round: 38, result: hg === undefined ? undefined : { hg, ag, scorers: [] },
});
const mine = fixture(1, 1, 2);
const row = (club: number, extra: Partial<TableRow> = {}): TableRow => ({
  club, p: 37, w: 12, d: 10, l: 15, gf: 40, ga: 41, pts: 46, form: '', ...extra,
});
const league = (table: TableRow[]): Competition => ({
  id: 'L', type: 'league', name: 'League', nation: 1, tier: 1, clubs: table.map(r => r.club),
  table, stage: 'regular', ties: [], pending: 1, finished: false,
});

describe('klassisk kampdag før kick-off (#70)', () => {
  it('skjuler kun resultater mens egen kamp i ligaen venter på den aktuelle dato', () => {
    const g = { date, pendingFixture: 1, fixtures: { 1: { ...mine } } } as unknown as GameState;
    const comp = league([]);
    expect(pendingLeagueDate(g, comp)).toBe(date);
    expect(pendingLeagueDate(g, { ...comp, id: 'other' })).toBeUndefined();
    expect(pendingLeagueDate(g, { ...comp, type: 'cup' })).toBeUndefined();
    expect(pendingLeagueDate({ ...g, pendingFixture: null }, comp)).toBeUndefined();
    expect(pendingLeagueDate({ ...g, date: '2009-05-18' }, comp)).toBeUndefined();
    g.fixtures[1].result = { hg: 2, ag: 0, scorers: [] };
    expect(pendingLeagueDate(g, comp)).toBeUndefined();
  });

  it('viser 37 kampe for alle og bevarer pointfradrag, også ved gentagen visning', () => {
    const comp = league([
      row(1), row(2), row(3, { p: 38, w: 13, gf: 43, ga: 42, pts: 40 }),
      row(4, { p: 38, l: 16, gf: 41, ga: 44 }),
      row(5, { p: 38, d: 11, gf: 42, ga: 43, pts: 47 }), row(6, { p: 38, d: 11, gf: 42, ga: 43, pts: 47 }),
    ]);
    const today = [mine, fixture(2, 3, 4, 3, 1), fixture(3, 5, 6, 2, 2),
      { ...fixture(4, 1, 2, 1), comp: 'other' }, { ...fixture(5, 1, 2, 1), pp: 1 as const }];
    const original = structuredClone({ comp, today });
    for (let i = 0; i < 2; i++) {
      expect(preMatchLeague(comp, today).table).toEqual([row(1), row(2), row(3, { pts: 37 }), row(4), row(5), row(6)]);
    }
    expect({ comp, today }).toEqual(original);
  });

  it('fjerner en udesejr fra både sæsontotal og splitgruppe med halverede point', () => {
    const comp = league([row(3, { p: 38, l: 16, ga: 43 }), row(4, { p: 38, w: 13, gf: 42, pts: 49 })]);
    comp.groups = { champ: comp.table.map((r, i) => ({ ...r, pts: i ? 26 : 23 })), releg: [row(1), row(2)] };
    comp.splitDone = true;
    const view = preMatchLeague(comp, [{ ...fixture(2, 3, 4, 0, 2), stage: 'champ' }]);
    expect(view.table).toEqual([row(3), row(4)]);
    expect(view.groups?.champ).toEqual([row(3, { pts: 23 }), row(4, { pts: 23 })]);
    expect(view.groups?.releg).toEqual(comp.groups.releg);
    expect(comp.groups.champ[1].pts).toBe(26);
  });
});
