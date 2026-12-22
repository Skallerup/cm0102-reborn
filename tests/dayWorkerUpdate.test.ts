import { beforeEach, expect, it, vi } from 'vitest';

const { flush, run, check, state } = vi.hoisted(() => ({
  state: { inactive: false, game: { date: '2001-07-14', options: { autosave: false } } },
  flush: vi.fn(), run: vi.fn(), check: vi.fn(async () => true),
}));
vi.mock('../src/game/save', () => ({ flushAutosave: flush, savingNow: () => undefined, adoptDayGame: (g: typeof state.game) => { state.game = g; } }));
vi.mock('../src/game/dayMem', () => ({ releaseDayMem: vi.fn() }));
vi.mock('../src/game/snapshot', () => ({ serializeBytes: vi.fn(), deserializeState: vi.fn() }));
vi.mock('../src/game/tabLock', () => ({ tabInactive: () => state.inactive }));
vi.mock('../src/game/sim', () => ({ runUntil: run }));
vi.mock('../src/game/state', () => ({
  gs: () => state.game,
  hasGame: () => true, inSetup: () => false, indexSnapshot: () => ({}), packCarry: () => {},
  restoreIndexes: vi.fn(), previewInfo: () => null, getVersion: () => 1,
}));
vi.mock('../src/game/cmShortlistGame', () => ({ cmShortlistOn: () => true, SL_PROGRESS: {} }));
vi.mock('../src/ui/dbSize', () => ({ lowMemMobile: () => false }));
vi.mock('../src/ui/versionCheck', () => ({ newBuildAvailable: check }));

beforeEach(() => {
  vi.resetModules();
  vi.resetAllMocks();
  state.inactive = false;
  state.game = { date: '2001-07-14', options: { autosave: false } };
  vi.stubGlobal('Worker', class {
    addEventListener() {}
    terminate() {}
    onerror?: (e: { type: string }) => void;
    postMessage() { queueMicrotask(() => this.onerror?.({ type: 'error' })); }
  });
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  return () => { vi.useRealTimers(); vi.unstubAllGlobals(); };
});

it('Continue efter udgivelse: stop uden nedbrud, også ved endnu et tryk, og kør aldrig dagen i hovedtråden', async () => {
  const { runDays, DayUpdateRequired } = await import('../src/ui/dayRunner');
  for (let i = 0; i < 2; i++) {
    await expect(runDays({ maxDays: 1 })).rejects.toBeInstanceOf(DayUpdateRequired);
  }
  expect(flush).toHaveBeenCalled();
  expect(run).not.toHaveBeenCalled();
  expect(check).toHaveBeenCalledTimes(1);
});

it.each(['spil', 'fane'])('skift af %s under telefonens første gem stopper den gamle Fortsæt-kørsel', async skift => {
  const size = await import('../src/ui/dbSize');
  const phone = vi.spyOn(size, 'lowMemMobile').mockReturnValue(true);
  try {
    const { runDays } = await import('../src/ui/dayRunner');
    state.game.options.autosave = true;
    flush.mockImplementationOnce(async () => {
      if (skift === 'spil') state.game = { ...state.game };
      else state.inactive = true;
    });
    expect(await runDays({ maxDays: 1 })).toEqual({ stop: 'gameChanged' });
    expect(flush).toHaveBeenCalledOnce();
    expect(run).not.toHaveBeenCalled();
  } finally { phone.mockRestore(); }
});

it('tavst telefonlager frigiver Fortsæt uden at begynde dagen; en senere afslutning starter den ikke af sig selv', async () => {
  const phone = vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
  try {
    const { runDays, DaySavePending } = await import('../src/ui/dayRunner');
    vi.useFakeTimers();
    state.game.options.autosave = true;
    let finish!: () => void;
    flush.mockReturnValueOnce(new Promise<void>(resolve => { finish = resolve; }));
    const result = runDays({ maxDays: 1 }).catch(e => e);
    await vi.advanceTimersByTimeAsync(60_001);
    expect(await Promise.race([result, Promise.resolve('venter')])).toBeInstanceOf(DaySavePending);
    finish();
    await vi.advanceTimersByTimeAsync(1);
    expect(run).not.toHaveBeenCalled();
    flush.mockResolvedValueOnce(undefined);
    run.mockResolvedValueOnce({});
    await runDays({ maxDays: 1 });
    expect(run).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  } finally { phone.mockRestore(); }
});

it('telefonen slipper afsluttede dage ved tidligt nyhedsstop, men ikke en ventende kamp eller et nyt spil', async () => {
  const phone = vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
  const { releaseDayMem } = await import('../src/game/dayMem');
  const { runDays } = await import('../src/ui/dayRunner');
  try {
    const game = Object.assign(state.game, { dayDone: true, pendingFixture: 0 });
    run.mockResolvedValueOnce({ stop: 'transfer.bidAccepted' });
    expect(await runDays({ maxDays: 2 })).toEqual({ stop: 'transfer.bidAccepted' });
    expect(releaseDayMem).toHaveBeenCalledWith(game);
    game.pendingFixture = 33;
    run.mockResolvedValueOnce({ match: 33 });
    await runDays({ maxDays: 2 });
    game.pendingFixture = 0;
    run.mockImplementationOnce(async () => { state.game = { ...game }; return { stop: 'gameChanged' }; });
    await runDays({ maxDays: 2 });
    expect(releaseDayMem).toHaveBeenCalledOnce();
  } finally { phone.mockRestore(); }
});

it.each([1, 2049])('mobil: et tidligere loft på %i sider gælder igen efter en afbrudt beregning', async previous => {
  const phone = vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
  const { SparseMem, setPagePoolMax, releasePagePool } = await import('../src/game/cmMem');
  const { runDays } = await import('../src/ui/dayRunner');
  const reused = () => {
    releasePagePool();
    const m = new SparseMem();
    for (let i = 0; i <= 2048; i++) m.w32(i * 4096, 123);
    const pages = new Set(m.pageList().map(([, b]) => b));
    m.release();
    const n = new SparseMem();
    for (let i = 0; i <= 2048; i++) n.w32(i * 4096 + 4, 321);
    const count = n.pageList().filter(([, b]) => pages.has(b)).length;
    expect(n.pageList().every(([, b]) => b[0] === 0)).toBe(true);
    n.release();
    return count;
  };
  try {
    setPagePoolMax(previous);
    run.mockImplementationOnce(async () => {
      expect(reused()).toBe(Math.min(previous, 2048));
      throw new Error('test-afbrydelse');
    });
    await expect(runDays({ maxDays: 2 })).rejects.toThrow('test-afbrydelse');
    expect(reused()).toBe(previous);
  } finally { releasePagePool(); setPagePoolMax(24000); phone.mockRestore(); }
});

it('autogem slået fra på telefon: starter straks uden at bestille et gem', async () => {
  const phone = vi.spyOn(await import('../src/ui/dbSize'), 'lowMemMobile').mockReturnValue(true);
  try {
    const { runDays } = await import('../src/ui/dayRunner');
    run.mockResolvedValueOnce({});
    await runDays({ maxDays: 1 });
    expect(flush).not.toHaveBeenCalled();
    expect(run).toHaveBeenCalledOnce();
  } finally { phone.mockRestore(); }
});

it.each(['forside', 'version'])('et tavst opslag (%s) låser ikke Fortsæt', async key => {
  const { runDays } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  if (key === 'forside') {
    vi.stubGlobal('fetch', vi.fn(() => new Promise(() => {})));
    check.mockResolvedValueOnce(false);
  } else check.mockImplementationOnce(() => new Promise<boolean>(() => {}));
  run.mockResolvedValueOnce({ stop: 'match' });
  const result = runDays({ maxDays: 1 }).catch(e => e);
  await vi.advanceTimersByTimeAsync(6000);
  expect(check).toHaveBeenCalledOnce();
  expect(await Promise.race([result, Promise.resolve('ventede stadig')])).toEqual({ stop: 'match' });
  expect(run).toHaveBeenCalledOnce();
});

it('fejl under spilskift efterlader ikke en død arbejder til det næste spil', async () => {
  const terminate = vi.fn();
  vi.stubGlobal('Worker', class {
    addEventListener() {}
    terminate = terminate;
    onerror?: (e: { type: string }) => void;
    postMessage() {
      state.game = { ...state.game };
      queueMicrotask(() => this.onerror?.({ type: 'error' }));
    }
  });
  const { runDays } = await import('../src/ui/dayRunner');
  expect(await runDays({ maxDays: 1 })).toEqual({ stop: 'gameChanged' });
  expect(terminate).toHaveBeenCalledOnce();
  expect(run).not.toHaveBeenCalled();
  expect(check).not.toHaveBeenCalled();
});

it.each(['onerror', 'onmessageerror'] as const)('fejl efter dagens svar (%s) frigiver gemmet straks uden at gentage dagen', async key => {
  state.game.options.autosave = true;
  const terminate = vi.fn();
  let fail!: () => void;
  vi.stubGlobal('Worker', class extends EventTarget {
    terminate = terminate;
    onerror?: () => void;
    onmessage?: (e: { data: unknown }) => void;
    postMessage() {
      fail = () => { if (key === 'onerror') this.onerror?.(); else this.dispatchEvent(new MessageEvent('messageerror')); };
      queueMicrotask(() => this.onmessage?.({ data: {
        type: 'done', game: { ...state.game, date: '2001-07-15' }, idx: {}, result: {},
      } }));
    }
  });
  const { runDays } = await import('../src/ui/dayRunner');
  const { sealWorkerSave, takeWorkerSave } = await import('../src/game/workerSave');
  vi.useFakeTimers();
  await runDays({ maxDays: 1 });
  sealWorkerSave();
  const saving = takeWorkerSave(state.game as Parameters<typeof takeWorkerSave>[0]);
  fail();
  await vi.advanceTimersByTimeAsync(10);
  expect(await Promise.race([saving, Promise.resolve('ventede stadig')])).toBeNull();
  expect(terminate).toHaveBeenCalledOnce();
  expect(state.game.date).toBe('2001-07-15');
  expect(run).not.toHaveBeenCalled();
});
