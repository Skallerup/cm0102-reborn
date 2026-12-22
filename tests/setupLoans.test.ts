import { expect, it } from 'vitest';
import { cmSetupLoans } from '../src/game/cmFitnessGame';
import { CM_SETUP_LOANS } from '../src/game/data/cmPreseason';
import { setGame, squad } from '../src/game/state';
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
  CM_SETUP_LOANS['test-loans'] = [[51, 1, start, end], [52, 1, start, end], [53, 1, start, end],
    [1, 2, start, end], [54, 1, start, end]];
  try {
    setGame(g);
    expect(cmSetupLoans(g)).toBe(3);
    expect(squad(1).filter(p => !p.virtual)).toHaveLength(50);
    expect(squad(1).filter(p => p.loan).map(p => p.id)).toEqual([52, 54]);
    expect(g.players[53]).toMatchObject({ club: 2, contract: { expires: start } });
    expect(g.players[53].loan).toBeFalsy();
    expect(g.players[54].contract?.expires).toBe(end);
  } finally { delete CM_SETUP_LOANS['test-loans']; setGame(null); }
});
