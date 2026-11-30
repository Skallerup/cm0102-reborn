// Kortlisten: en spiller, der kommer til menneskets klub (køb, leje, fri transfer), fjernes fra den (ejerens ønske 30/11).
import { describe, expect, it } from 'vitest';
import { setClub, setGame } from '../src/game/state';
import type { GameState, Player } from '../src/game/types';

function mini() {
  const mk = (id: number, club: number) => ({ id, first: 'A', last: 'B', club, pos: [1, 1, 1, 1, 1, 1, 20, 1], side: [1, 20, 1], contract: null, loan: null, history: [], caps: 0, intGoals: 0 }) as unknown as Player;
  const club = (id: number) => ({ id, name: `K${id}`, short: `K${id}`, nation: 0, league: 'x' });
  return { season: 2001, date: '2002-01-15', draft: false, options: { mode: 'authentic' }, offers: [], news: [], fixtures: {}, comps: {}, leagues: {}, nations: [], userClub: 1, shortlist: [7, 8],
    players: { 7: mk(7, 2), 8: mk(8, 2) }, staff: {}, clubs: { 1: club(1), 2: club(2), 3: club(3) } } as unknown as GameState;
}
describe('kortliste ved køb', () => {
  it('fjerner spilleren fra kortlisten, når han kommer til menneskets klub – andre skift rører den ikke', () => {
    const g = mini(); setGame(g);
    setClub(g.players[8], 3);
    expect(g.shortlist).toEqual([7, 8]);
    setClub(g.players[7], 1);
    expect(g.shortlist).toEqual([8]);
  });
});
