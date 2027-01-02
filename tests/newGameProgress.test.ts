import { expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGameBase, setNewGameProgress } from '../src/game/newgame';
import { gs, setGame } from '../src/game/state';

it('holdvalg: sporet forlader løn før pension og dommere, mens bjælken bliver på 17 %', () => {
  const world = readWorld('public/data/world.json');
  const eng = world.nations.findIndex(n => n.name === 'England');
  const events: [string, number, string, boolean, boolean][] = [];
  setNewGameProgress((step, frac, detail) => {
    if (detail) events.push([step, frac, detail, !!gs().cmRet, !!gs().cmRefs]);
  });
  try {
    createGameBase(world, {
      preview: true, managerName: 'Test', managerNation: eng, clubId: world.clubs.find(c => c[3] === eng)![0],
      activeNations: [eng], lang: 'en', masking: true, seed: 11,
    });
    expect(events.slice(-3)).toEqual([
      ['fitness', 0.17, 'wages', false, false],
      ['fitness', 0.17, 'retire', false, false],
      ['fitness', 0.17, 'officials', true, false],
    ]);
    expect(gs().cmRefs).toBeDefined();
  } finally {
    setNewGameProgress(null);
    setGame(null);
  }
});
