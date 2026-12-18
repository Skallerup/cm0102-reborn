import { afterEach, expect, it, vi } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, hasGame, setGame } from '../src/game/state';
import { IN_DAY } from '../src/game/dayProgress';
import { runUntil } from '../src/game/sim';
import { runDays } from '../src/ui/dayRunner';
import type { DayIn, DayOut } from '../src/ui/dayWorker';

function start() {
  const world = readWorld('public/data/world-original.json');
  const eng = world.nations.findIndex(n => n.name === 'England');
  const clubId = world.clubs.find(c => c[1] === 'Arsenal')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  gs().options.autosaveMode = 'off';
  return gs();
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  setGame(null);
});

it('lukning mellem to bidder af en dag stopper før næste trin og autogem', async () => {
  start();
  const save = vi.fn(async () => {});
  const run = runUntil({ maxDays: 1, sliceMs: 0.00001, afterDay: save });
  expect(IN_DAY.on).toBe(true);
  setGame(null);
  await expect(run).resolves.toMatchObject({ stop: 'gameChanged' });
  expect(hasGame()).toBe(false);
  expect(IN_DAY.on).toBe(false);
  expect(save).not.toHaveBeenCalled();
}, 120_000);

it('en genindlæst karriere med samme id må ikke erstattes af et gammelt workersvar', async () => {
  const game = start();
  const next = { ...game, date: '2002-06-01' };
  const market = await import('../src/game/cmShortlistGame');
  vi.spyOn(market, 'cmShortlistOn').mockReturnValue(true);
  vi.stubGlobal('Worker', class {
    addEventListener() {}
    terminate() {}
    onmessage?: (e: { data: DayOut }) => void;
    postMessage(m: DayIn) {
      if (m.type !== 'run') return;
      setGame(next);
      queueMicrotask(() => this.onmessage?.({ data: { type: 'done', game, idx: m.idx, result: { match: 123 } } }));
    }
  });
  await expect(runDays({ maxDays: 1 })).resolves.toMatchObject({ stop: 'gameChanged' });
  expect(gs()).toBe(next);
}, 120_000);
