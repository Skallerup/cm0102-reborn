import { expect, it } from 'vitest';
import { cmSetupLoans, cmSetupLoanPlaces } from '../src/game/cmFitnessGame';
import { CM_SETUP_LOANS } from '../src/game/data/cmPreseason';
import { setGame, squad } from '../src/game/state';
import { fillSquad } from '../src/game/newgame';
import type { GameState } from '../src/game/types';

it.each([2001, 2026])('startlån deler de ledige pladser i rækkefølge (%i)', year => {
  const start = `${year}-07-01`, end = `${year}-12-31`;
  const players = Array.from({ length: 54 }, (_, i) => ({
    id: i + 1, club: i < 50 ? 1 : 2, virtual: i === 49 ? 'active' : undefined,
    contract: i === 50 ? null : { expires: start },
  }));
  const g = {
    date: start, dbYear: year, dbKind: 'cm0102', dbVersion: 'test-loans', cmCal: 1, cmNum: 1,
    options: { mode: 'authentic' }, clubs: { 1: { id: 1, name: 'A' }, 2: { id: 2, name: 'B' } }, nations: [], fixtures: {},
    players: Object.fromEntries(players.map(p => [p.id, p])),
  } as unknown as GameState;
  // 49 faste + en midlertidig. Nr. 51 mangler kontrakt, 52 får sidste
  // plads, 53 afvises. Først når nr. 1 rejser, er der plads til 54.
  CM_SETUP_LOANS['test-loans'] = [[51, 1, start, end], [52, 1, start, end], [52, 1, start, end], [53, 1, start, end],
    [1, 2, start, end], [54, 1, start, end]];
  try {
    setGame(g);
    expect(cmSetupLoanPlaces(g)).toEqual(new Map([[1, 3], [2, 1]]));
    expect(cmSetupLoans(g)).toBe(3);
    expect(squad(1).filter(p => !p.virtual)).toHaveLength(50);
    expect(squad(1).filter(p => p.loan).map(p => p.id)).toEqual([52, 54]);
    expect(g.players[53]).toMatchObject({ club: 2, contract: { expires: start } });
    expect(g.players[53].loan).toBeFalsy();
    expect(g.players[54].contract?.expires).toBe(end);
  } finally { delete CM_SETUP_LOANS['test-loans']; setGame(null); }
});

it('aftalte lån har forrang for genererede spillere i en tynd trup', () => {
  const start = '2026-07-01', end = '2026-12-31';
  const ids = Array.from({ length: 31 }, (_, i) => i + 1);
  const g = {
    date: start, dbYear: 2026, dbKind: 'cm0102', dbVersion: 'test-fill', cmCal: 1, cmNum: 1,
    options: { mode: 'authentic' }, clubs: { 1: { id: 1, name: 'A', nation: 0, league: 'CM229' }, 2: { id: 2, name: 'B' } },
    nations: [], names: { 0: [['Test'], ['Player']] }, fixtures: {}, nextId: { player: 100 },
    players: Object.fromEntries(ids.map(id => [id, { id, club: 2, contract: { expires: end } }])),
  } as unknown as GameState;
  CM_SETUP_LOANS['test-fill'] = ids.map(id => [id, 1, start, end] as const);
  try {
    setGame(g);
    fillSquad(g.clubs[1], [], 90, start, 11, 22, cmSetupLoanPlaces(g).get(1));
    expect(cmSetupLoans(g)).toBe(31);
    expect(squad(1)).toHaveLength(50);
    expect(squad(1).filter(p => p.loan).map(p => p.id)).toEqual(ids);
  } finally { delete CM_SETUP_LOANS['test-fill']; setGame(null); }
});
