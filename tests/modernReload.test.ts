import { afterEach, expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, setGame, squad } from '../src/game/state';
import { serializeState, deserializeState } from '../src/game/snapshot';
import { ensureAllNumbers, upgradeLoaded } from '../src/game/save';
import { saveKindOf } from '../src/game/saveKind';
import { rng } from '../src/game/rng';

afterEach(() => setGame(null));

it('2026/27: indlæsning ændrer ikke skader, trøjenumre, turneringer eller talrække', async () => {
  const world = readWorld('public/data/world.json');
  const eng = world.nations.findIndex(n => n.name === 'England');
  const clubId = world.clubs.find(c => c[1] === 'Arsenal')![0];
  createGame(world, { managerName: 'Audit', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed: 11, mode: 'authentic' });
  const players = squad(clubId).slice(0, 6);
  expect(players).toHaveLength(6);
  for (const p of players) {
    p.injury = { key: 'test', days: 40 };
    p.number = 0;
  }
  const saved = await serializeState(gs());
  const initial = rng.state;
  const competitions = Object.keys(gs().comps);
  for (const kind of ['new', 'unversioned', 'legacy']) {
    const g = await deserializeState(saved);
    if (kind === 'new') expect(g.cmSaveVer).toBeDefined();
    else delete g.cmSaveVer;
    if (kind === 'legacy') delete g.cmNum;
    setGame(g);
    upgradeLoaded();
    ensureAllNumbers();
    const injuries = players.map(p => g.players[p.id].injury?.days);
    if (kind === 'legacy') {
      expect(injuries.filter(Boolean)).toEqual([30, 30, 30]);
      expect(g.fixes).toContain('injuryWave');
    } else {
      expect.soft(injuries, kind).toEqual(Array(6).fill(40));
      expect.soft(players.map(p => g.players[p.id].number), kind).toEqual(Array(6).fill(0));
      expect.soft(Object.keys(g.comps), kind).toEqual(competitions);
      expect.soft(rng.state, kind).toBe(initial);
      expect(saveKindOf(g)).toBe('modern');
    }
  }
}, 120_000);
