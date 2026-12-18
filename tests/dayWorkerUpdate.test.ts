import { expect, it, vi } from 'vitest';

const { flush, run, check, game } = vi.hoisted(() => ({
  game: { date: '2001-07-14', options: { autosave: false } },
  flush: vi.fn(), run: vi.fn(), check: vi.fn(async () => true),
}));
vi.mock('../src/game/save', () => ({ flushAutosave: flush }));
vi.mock('../src/game/dayMem', () => ({ releaseDayMem: vi.fn() }));
vi.mock('../src/game/snapshot', () => ({ serializeBytes: vi.fn(), deserializeState: vi.fn() }));
vi.mock('../src/game/tabLock', () => ({ tabInactive: () => false }));
vi.mock('../src/game/sim', () => ({ runUntil: run }));
vi.mock('../src/game/state', () => ({
  gs: () => game,
  hasGame: () => true, inSetup: () => false, indexSnapshot: () => ({}), packCarry: () => {},
}));
vi.mock('../src/game/cmShortlistGame', () => ({ cmShortlistOn: () => true }));
vi.mock('../src/ui/dbSize', () => ({ lowMemMobile: () => false }));
vi.mock('../src/ui/versionCheck', () => ({ newBuildAvailable: check }));

it('Continue efter udgivelse: stop uden nedbrud, også ved endnu et tryk, og kør aldrig dagen i hovedtråden', async () => {
  vi.stubGlobal('Worker', class {
    addEventListener() {}
    terminate() {}
    onerror?: (e: { type: string }) => void;
    postMessage() { queueMicrotask(() => this.onerror?.({ type: 'error' })); }
  });
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  try {
    const { runDays, DayUpdateRequired } = await import('../src/ui/dayRunner');
    for (let i = 0; i < 2; i++) {
      await expect(runDays({ maxDays: 1 })).rejects.toBeInstanceOf(DayUpdateRequired);
    }
    expect(flush).toHaveBeenCalled();
    expect(run).not.toHaveBeenCalled();
    expect(check).toHaveBeenCalledTimes(1);
  } finally { vi.unstubAllGlobals(); }
});
