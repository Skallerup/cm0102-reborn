import { expect, it, vi } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { squad } from '../src/game/state';
import { aiTactic } from '../src/game/sim';
import { Rng } from '../src/game/rng';
import { createGridMatch, randOf } from '../src/game/engine/grid/gridMatch';
import * as passing from '../src/game/engine/grid/passOptions';

it('afleveringsvalget bruger managerens spillemager fra start og efter skift og fravalg ved dødbold', () => {
  const world = readWorld('public/data/world-original.json');
  const eng = world.nations.findIndex(n => n.name === 'England');
  const id = (name: string) => world.clubs.find(c => c[1] === name)![0];
  const h = id('Arsenal'), a = id('Liverpool');
  createGame(world, { managerName: 'T', managerNation: eng, clubId: h, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const home = aiTactic(h, a, true), away = aiTactic(a, h, false);
  const [first, second] = home.lineup.slice(6, 8);
  home.team.playmaker = first;
  away.team.playmaker = away.lineup[7];
  const rng = new Rng(7);
  const game = createGridMatch({ players: squad(h), tactic: home }, { players: squad(a), tactic: away }, randOf(() => rng.next()), { ai: [false, false] });
  // Observer den faktiske modtagervurdering. Slutresultatet kan godt blive ens med to forskellige spillemagere.
  const seen = [new Set<number | null>(), new Set<number | null>()];
  const real = passing.passOptions;
  const spy = vi.spyOn(passing, 'passOptions').mockImplementation((m, ...args) => {
    seen[m.attackingSide].add(m.roleStaffId[0]);
    return real(m, ...args);
  });
  try {
    for (const choice of [first, second, undefined]) {
      if (choice !== first) {
        const tactic = { ...home, team: { ...home.team, playmaker: choice } };
        game.setTactic(0, tactic);
        while (game.m.tactics[0] !== tactic && game.tick()) { /* næste dødbold */ }
        expect(game.m.tactics[0]).toBe(tactic);
      }
      seen[0].clear();
      while (!seen[0].size && game.tick()) { /* første afleveringsvalg */ }
      expect([...seen[0]]).toEqual([choice ?? null]);
    }
    while (!seen[1].size && game.tick()) { /* udeholdets valg */ }
    expect([...seen[1]]).toEqual([away.lineup[7]]);
  } finally { spy.mockRestore(); }
}, 120_000);
