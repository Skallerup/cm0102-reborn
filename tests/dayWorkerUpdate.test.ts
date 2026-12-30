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

it('hovedtråden drosler mellemresultater, men viser alle klubber behandlet før næste fase', async () => {
  vi.stubGlobal('Worker', undefined);
  const { runDays } = await import('../src/ui/dayRunner');
  const { dayBeat, dayProg, DAY_AT } = await import('../src/game/dayProgress');
  const clock = vi.spyOn(performance, 'now').mockReturnValue(1000);
  try {
    run.mockImplementationOnce(async () => {
      for (const i of [9552, 9568, 9573]) dayBeat(DAY_AT.clubs, DAY_AT.bids, i, 9573, 'transfers');
      dayProg(DAY_AT.daily, 'daily');
      return {};
    });
    const seen: unknown[] = [];
    await runDays({ maxDays: 1, onFrac: (_, f, ph, i) => seen.push([ph, i, Math.round(f * 100)]) });
    expect(seen).toEqual([['transfers', 9552, 61], ['transfers', 9573, 61], ['daily', undefined, 62]]);
  } finally { clock.mockRestore(); }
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
    const queued = runDays({ maxDays: 1 });
    await vi.advanceTimersByTimeAsync(60_001);
    expect(await Promise.race([result, Promise.resolve('venter')])).toBeInstanceOf(DaySavePending);
    expect(await queued).toEqual({ stop: 'gameChanged' });
    expect(flush).toHaveBeenCalledOnce();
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

function silentWorker() {
  const terminate = vi.fn();
  const send = vi.fn();
  let answer!: (data: unknown) => void;
  vi.stubGlobal('Worker', class {
    terminate = terminate;
    addEventListener() {}
    onmessage?: (e: { data: unknown }) => void;
    postMessage(m: { type: string }) {
      send(m.type);
      if (m.type === 'run') {
        const handler = this.onmessage;
        answer = data => handler?.({ data });
      }
    }
  });
  return { terminate, send, reply: (data: unknown) => answer(data) };
}

it.each(['kopi', 'gzip', 'spilskift'])('Fortsæt-sporet skelner modtagelse, overtagelse og gem (%s)', async mode => {
  const w = silentWorker();
  const ls = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => ls.get(k) ?? null, setItem: (k: string, v: string) => ls.set(k, v), removeItem: (k: string) => ls.delete(k),
  });
  const { runDays } = await import('../src/ui/dayRunner');
  const { markContinue, noteContinueDay, noteContinueSaved, endContinue } = await import('../src/online/continueTrace');
  const { restoreIndexes } = await import('../src/game/state');
  const { deserializeState } = await import('../src/game/snapshot');
  const trace = () => JSON.parse(ls.get('cm0102.running')!);
  vi.useFakeTimers();
  const next = { ...state.game, date: '2001-07-15' };
  markContinue(state.game.date, true);
  noteContinueSaved(state.game.date);
  const result = runDays({ maxDays: 1, onProgress: d => noteContinueDay(d) });
  await vi.advanceTimersByTimeAsync(1);
  w.reply({ type: 'progress', date: next.date, frac: 1 });
  w.reply({ type: 'progress', date: next.date, frac: 0, step: 'handoff.clone' });
  const before = trace();
  expect(before).toMatchObject({ ph: 'handoff.clone', at: next.date, days: 1, saved: '2001-07-14' });
  let during;
  vi.mocked(restoreIndexes).mockImplementationOnce(() => { during = trace(); });
  if (mode === 'spilskift') state.game = { ...state.game };
  if (mode === 'gzip') {
    vi.mocked(deserializeState).mockResolvedValueOnce(next as unknown as Awaited<ReturnType<typeof deserializeState>>);
    w.reply({ type: 'done', gz: [new Uint8Array(1)], idx: {}, result: {} });
  } else w.reply({ type: 'done', game: next, idx: {}, result: {} });
  if (mode === 'spilskift') {
    expect(await result).toEqual({ stop: 'gameChanged' });
    expect(trace()).toEqual(before);
    expect(restoreIndexes).not.toHaveBeenCalled();
  } else {
    expect(await result).toEqual({});
    expect(during).toMatchObject({ ph: mode === 'gzip' ? 'handoff.unpack' : 'handoff.received' });
    expect(trace()).toMatchObject({ ph: 'handoff.adopted', at: next.date, days: 1, saved: '2001-07-14' });
  }
  endContinue();
  expect(ls.has('cm0102.running')).toBe(false);
});

it('klubtælleren bevarer transfertrinnet ved 120 s tavshed og kun brøkdelen går til bjælken', async () => {
  const w = silentWorker();
  const { runDays, GameRunError } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const date = '2004-05-13', before = state.game, onFrac = vi.fn(), onProgress = vi.fn();
  const result = runDays({ maxDays: 1, onFrac, onProgress }).catch(e => e);
  await vi.advanceTimersByTimeAsync(1);
  w.reply({ type: 'progress', date, frac: 0, step: 'sl.clubs' });
  w.reply({ type: 'progress', date, frac: 0.54, phase: 'transfers', i: 64, n: 128 });
  await vi.advanceTimersByTimeAsync(120_000);
  expect(w.terminate).not.toHaveBeenCalled(); // første kontrol ved 100 ms
  await vi.advanceTimersByTimeAsync(100);
  const err = await result;
  expect(err).toBeInstanceOf(GameRunError);
  expect(err).toMatchObject({ date, message: 'dayWorker: no progress for 120 s (sl.clubs)' });
  expect(onFrac.mock.calls).toEqual([[date, 0.54, 'transfers', 64, 128]]);
  expect(onProgress).not.toHaveBeenCalled();
  expect(state.game).toBe(before);
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(run).not.toHaveBeenCalled();
});

it('tavs arbejder: giv spillet tilbage før en ny kørsel, kassér et forsinket svar og regn ikke dagen om automatisk', async () => {
  const w = silentWorker();
  const { runDays, GameRunError } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const before = state.game;
  const first = runDays({ maxDays: 1 }).catch(e => e);
  const duplicate = runDays({ maxDays: 1 });
  await vi.advanceTimersByTimeAsync(121_000);
  expect(await Promise.race([first, Promise.resolve('stadig låst')])).toBeInstanceOf(GameRunError);
  expect(await Promise.race([duplicate, Promise.resolve('startet igen')])).toEqual({ stop: 'gameChanged' });
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(w.send.mock.calls).toEqual([['run']]);
  expect(run).not.toHaveBeenCalled();
  w.reply({ type: 'done', game: { ...before, date: '2002-01-01' }, idx: {}, result: {} });
  expect(state.game).toBe(before);
  const retry = runDays({ maxDays: 1 });
  await vi.advanceTimersByTimeAsync(1);
  w.reply({ type: 'done', game: { ...before, date: '2001-07-15' }, idx: {}, result: {} });
  expect(await retry).toEqual({});
  expect(state.game.date).toBe('2001-07-15');
  expect(vi.getTimerCount()).toBe(0);
});

it('tidsgrænsen starter først ved afsendelse, også efter langsom pakning og frysning', async () => {
  vi.stubGlobal('navigator', { deviceMemory: 4 });
  const w = silentWorker();
  const { serializeBytes } = await import('../src/game/snapshot');
  let finish!: () => void;
  vi.mocked(serializeBytes).mockReturnValueOnce(new Promise(resolve => { finish = () => resolve([new Uint8Array(4)]); }));
  const { runDays, notePageHidden } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const first = runDays({ maxDays: 1 });
  await vi.advanceTimersByTimeAsync(125_000);
  expect(w.send).not.toHaveBeenCalled();
  finish();
  await vi.advanceTimersByTimeAsync(110_000);
  expect(w.send.mock.calls).toEqual([['run']]);
  notePageHidden();
  await vi.advanceTimersByTimeAsync(110_000);
  expect(w.terminate).not.toHaveBeenCalled();
  w.reply({ type: 'done', game: { ...state.game, date: '2001-07-15' }, idx: {}, result: {} });
  expect(await first).toEqual({});
  expect(state.game.date).toBe('2001-07-15');
  expect(vi.getTimerCount()).toBe(0);
});

it.each(['svar', 'udpakning', 'kø'])('Gem som kopi under Fortsæt: skift af id på samme objekt ved %s', async mode => {
  const w = silentWorker();
  const { runDays } = await import('../src/ui/dayRunner');
  const { deserializeState } = await import('../src/game/snapshot');
  const unpack = Promise.withResolvers<Awaited<ReturnType<typeof deserializeState>>>();
  vi.mocked(deserializeState).mockReturnValueOnce(unpack.promise);
  vi.useFakeTimers();
  const game = Object.assign(state.game, { id: 'g' });
  const old = { ...game, date: '2001-07-15' };
  const first = runDays({ maxDays: 1 });
  if (mode !== 'kø') await vi.advanceTimersByTimeAsync(1);
  if (mode === 'udpakning') w.reply({ type: 'done', gz: [new Uint8Array(1)], idx: {}, result: {} });
  game.id = 'copy';
  await vi.advanceTimersByTimeAsync(1);
  if (mode === 'udpakning') unpack.resolve(old as unknown as Awaited<ReturnType<typeof deserializeState>>);
  else if (w.send.mock.calls.length) w.reply({ type: 'done', game: old, idx: {}, result: {} });
  expect(await first).toEqual({ stop: 'gameChanged' });
  expect(state.game).toBe(game);
  expect(game.id).toBe('copy');
  expect(w.send).toHaveBeenCalledTimes(mode === 'kø' ? 0 : 1);
  expect(vi.getTimerCount()).toBe(0);
});

it('en ny kopi under versionsopslag skal ikke fortsætte det gamle spil i hovedtråden', async () => {
  const { runDays } = await import('../src/ui/dayRunner');
  const game = Object.assign(state.game, { id: 'g' });
  check.mockImplementationOnce(async () => { game.id = 'copy'; return false; });
  run.mockResolvedValueOnce({});
  expect(await runDays({ maxDays: 1 })).toEqual({ stop: 'gameChanged' });
  expect(run).not.toHaveBeenCalled();
});

it('en fejl ved overtagelse af et færdigt dagssvar frigiver køen uden automatisk genkørsel', async () => {
  const w = silentWorker();
  const { runDays, GameRunError } = await import('../src/ui/dayRunner');
  const { restoreIndexes } = await import('../src/game/state');
  vi.mocked(restoreIndexes).mockImplementationOnce(() => { throw new Error('test index'); });
  vi.useFakeTimers();
  const first = runDays({ maxDays: 1 }).catch(e => e);
  await vi.advanceTimersByTimeAsync(1);
  w.reply({ type: 'done', game: { ...state.game, date: '2001-07-15' }, idx: {}, result: {} });
  await vi.advanceTimersByTimeAsync(10);
  const err = await Promise.race([first, Promise.resolve('låst')]);
  expect(err).toBeInstanceOf(GameRunError);
  expect(err.message).toContain('test index');
  expect(run).not.toHaveBeenCalled();
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it('spilskifte løser en tavs arbejder uden at vente på stop-svar', async () => {
  const w = silentWorker();
  const { runDays } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const first = runDays({ maxDays: 1 });
  await vi.advanceTimersByTimeAsync(100);
  state.game = { ...state.game };
  await vi.advanceTimersByTimeAsync(200);
  expect(await Promise.race([first, Promise.resolve('stadig låst')])).toEqual({ stop: 'gameChanged' });
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(run).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it('skift mens spillet pakkes sender hverken et for tidligt stop eller en forsinket dag til arbejderen', async () => {
  vi.stubGlobal('navigator', { deviceMemory: 4 });
  const w = silentWorker();
  const { serializeBytes } = await import('../src/game/snapshot');
  let finish!: () => void;
  vi.mocked(serializeBytes).mockReturnValueOnce(new Promise(resolve => { finish = () => resolve([new Uint8Array(4)]); }));
  const { runDays } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const first = runDays({ maxDays: 1, shouldStop: () => true });
  await vi.advanceTimersByTimeAsync(500);
  expect(serializeBytes).toHaveBeenCalledOnce();
  state.game = { ...state.game, date: '2026-07-14' };
  await vi.advanceTimersByTimeAsync(200);
  expect(await Promise.race([first, Promise.resolve('stadig låst')])).toEqual({ stop: 'gameChanged' });
  finish();
  await vi.advanceTimersByTimeAsync(1);
  expect(w.send).not.toHaveBeenCalled();
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(run).not.toHaveBeenCalled();
});

it('en tidligere alarm må ikke slå tidsgrænsen fra, og stop på en tavs dag sendes kun én gang', async () => {
  const w = silentWorker();
  const { runDays, GameRunError } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const first = runDays({ maxDays: 7 }).catch(e => e);
  await vi.advanceTimersByTimeAsync(64_000);
  w.reply({ type: 'progress', date: '2001-07-15', frac: 1 });
  state.inactive = true;
  await vi.advanceTimersByTimeAsync(70_000);
  expect(w.terminate).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(51_000);
  const err = await Promise.race([first, Promise.resolve('stadig låst')]);
  expect(err).toBeInstanceOf(GameRunError);
  expect(err.date).toBe('2001-07-15');
  expect(w.send.mock.calls).toEqual([['run'], ['stop']]);
  expect(state.game.date).toBe('2001-07-14');
  expect(run).not.toHaveBeenCalled();
});

it('skjult tid og reelle fremskridt tæller ikke som tavshed; stop sikkert hvis svarene ophører bagefter', async () => {
  const w = silentWorker();
  const { runDays, GameRunError } = await import('../src/ui/dayRunner');
  vi.useFakeTimers();
  const doc = { visibilityState: 'hidden' };
  vi.stubGlobal('document', doc);
  const first = runDays({ maxDays: 3 }).catch(e => e);
  await vi.advanceTimersByTimeAsync(350_000);
  doc.visibilityState = 'visible';
  for (let i = 1; i <= 3; i++) {
    await vi.advanceTimersByTimeAsync(50_000);
    w.reply({ type: 'progress', date: '2001-07-15', phase: 'contracts', frac: i / 10, i, n: 9 });
  }
  expect(w.terminate).not.toHaveBeenCalled();
  await vi.advanceTimersByTimeAsync(200_000);
  expect(await Promise.race([first, Promise.resolve('stadig låst')])).toBeInstanceOf(GameRunError);
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(state.game.date).toBe('2001-07-14');
  expect(run).not.toHaveBeenCalled();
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
