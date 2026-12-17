import { expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, rebuildIndexes, squad } from '../src/game/state';
import { closeSeason, clubSeason, dayNum, fitIso, newFit, updateFitness } from '../src/game/cmFitness';
import { fitCtx } from '../src/game/cmFitnessGame';

it.each(['world-original-3968', 'world'])('F340: en sen finale udskyder sommerferien, en ny kvalifikation gør ikke (%s)', db => {
  const w = readWorld(`public/data/${db}.json`);
  const eng = w.nations.findIndex(n => n.name === 'England');
  const clubId = w.clubs.find(c => c[1] === 'Arsenal')![0];
  createGame(w, { managerName: 'T', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs(), league = g.comps[g.clubs[clubId].league];
  const [, , end] = clubSeason(eng, dayNum(`${g.season + 1}-06-01`));
  const [a, b, c, d, x] = league.clubs;
  const cup = Object.values(g.comps).find(k => k.type === 'cup')!;
  g.comps = { [league.id]: league, [cup.id]: cup };
  g.fixtures = {};
  const match = (id: number, home: number, away: number, offset: number, comp = league.id) => {
    g.fixtures[id] = { id, home, away, comp, date: fitIso(end + offset), round: 1 };
  };
  match(1, a, b, -5);
  match(2, c, d, -5);
  match(3, x, a, 16, cup.id);  // 21 dage fra sidste ligakamp
  match(4, b, x, 17, cup.id);  // 22 dage
  match(5, c, x, 3, 'friendly');
  match(6, d, x, 4);
  g.fixtures[6].pp = 1;
  rebuildIndexes();
  const probe = (club: number, offset: number) => {
    const p = { ...squad(club).find(p => !p.virtual && !p.regen)!, cmFit: newFit(end + offset - 1) };
    const ctx = { ...fitCtx(g, 1, end + offset), onDuty: () => false };
    updateFitness(ctx, p);
    return [closeSeason(ctx, p), p.cmFit.f];
  };
  expect(probe(a, 1)).toEqual([false, 10000]);
  for (const id of [b, c, d]) expect(probe(id, 1)).toEqual([true, 9945]);
  expect(probe(a, 16)).toEqual([false, 10000]);
  expect(probe(a, 17)).toEqual([true, 9945]);
}, 120_000);
