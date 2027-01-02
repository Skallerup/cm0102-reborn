import { afterEach, expect, it, vi } from 'vitest';

const { built, world } = vi.hoisted(() => ({ built: vi.fn(), world: { clubs: [] } }));
vi.mock('../src/game/newgame', () => ({ createGame: built, setNewGameProgress: vi.fn(), newGamePhaseGroups: () => [['base']] }));
vi.mock('../src/game/state', () => ({ gs: () => ({}), setSetupGame: vi.fn(), setGame: vi.fn() }));
vi.mock('../src/ui/world', () => ({ loadOriginalWorld: async () => world, releaseWorldCaches: vi.fn() }));
vi.mock('../src/ui/worldFetch', () => ({ applyCommunityEdits: (w: unknown) => w }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
vi.mock('../src/game/snapshot', () => ({ deserializeState: vi.fn() }));
vi.mock('idb-keyval', () => ({ get: vi.fn() }));
vi.mock('../src/game/storageGuard', () => ({}));

import { get } from 'idb-keyval';
import { emptyDb } from '../src/game/dbEdit';
import { createGameAsync, FIRST_MESSAGE_MS, loadStartWorld, openStartWorld, runPhases } from '../src/ui/startGame';
import { setNewGameProgress } from '../src/game/newgame';
import { deserializeState } from '../src/game/snapshot';
import { setGame } from '../src/game/state';
import { reportError } from '../src/online/errors';
import { markNewGame, readInterrupted } from '../src/online/newGameTrace';
import { t } from '../src/i18n';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

it('lokal oprettelse uden Worker viser den sidste reelle fase og slipper callbacken ved fejl', async () => {
  const store = new Map<string,string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k), setItem: (k: string, v: string) => store.set(k,v), removeItem: (k: string) => store.delete(k) });
  vi.stubGlobal('Worker', undefined);
  markNewGame(true, 'maximum', 'game');
  built.mockImplementationOnce(() => {
    vi.mocked(setNewGameProgress).mock.lastCall?.[0]?.('fitness', .17, 'contracts');
    throw new Error('test');
  });
  try {
    await expect(createGameAsync(world as never, {} as never, () => {})).rejects.toThrow('test');
    expect(readInterrupted(Date.now()+60_000)?.text).toContain('step local-contracts 17%');
    expect(setNewGameProgress).toHaveBeenLastCalledWith(null);
  } finally { markNewGame(false); built.mockClear(); }
});

class TestWorker {
  onmessage?: (e: MessageEvent) => void;
  onerror?: (e: Event) => void;
  terminate = vi.fn();
  postMessage = vi.fn();
  send(data: unknown) { this.onmessage?.(new MessageEvent('message', { data })); }
}

it.each([true, false])('første arbejdergem er lokalt, og skyen følger kun samme login (skift: %s)', async change => {
  const { setCloudOwner } = await import('../src/game/cloudTarget');
  let sid = 'first';
  setCloudOwner(() => sid);
  const local = vi.fn(), cloud = vi.fn();
  vi.doMock('../src/game/save', () => ({
    adoptWorkerSave(meta: unknown, blob: Blob, current: () => boolean) {
      local(meta, blob);
      if (current()) cloud(sid);
    },
  }));
  vi.useFakeTimers();
  const worker = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return worker; } });
  const game = { date: '2026-07-14' } as never;
  vi.mocked(deserializeState).mockResolvedValueOnce(game);
  try {
    const start = createGameAsync(world as never, {} as never, () => {}, undefined, { save: true });
    if (change) sid = 'second';
    worker.send({ type: 'done', gz: new ArrayBuffer(8), saved: { id: 'first-save' } });
    await vi.advanceTimersByTimeAsync(11000);
    await start;
    expect(local).toHaveBeenCalledWith({ id: 'first-save' }, expect.any(Blob));
    expect(cloud.mock.calls).toEqual(change ? [] : [['first']]);
  } finally { setCloudOwner(); vi.doUnmock('../src/game/save'); vi.mocked(setGame).mockClear(); }
});

it('nyt spil kan pakkes ud af arbejderens bytes selv om Safari ikke kan læse en Blob', async () => {
  const snapshot = await vi.importActual<typeof import('../src/game/snapshot')>('../src/game/snapshot');
  const game = { date: '2026-07-14', rng: 47, options: {}, cmCarry: { data: ['æøå'] } };
  const gz = snapshot.gzConcat(await snapshot.gzipTextBytes(JSON.stringify(game)));
  const worker = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return worker; } });
  vi.stubGlobal('localStorage', { getItem: (key: string) => key === 'cm0102.ngUnpackGap' ? '0' : null });
  vi.mocked(deserializeState).mockImplementationOnce(snapshot.deserializeState);
  const io = new DOMException('The I/O read operation failed.', 'NotReadableError');
  const read = vi.spyOn(Blob.prototype, 'arrayBuffer').mockRejectedValue(io);
  const stream = vi.spyOn(Blob.prototype, 'stream').mockImplementation(() => { throw io; });
  vi.mocked(setGame).mockClear();
  try {
    const start = createGameAsync(world as never, {} as never, () => {});
    worker.send({ type: 'done', gz, saved: null });
    await start;
    expect(setGame).toHaveBeenCalledExactlyOnceWith(game);
    expect(read).not.toHaveBeenCalled();
    expect(stream).not.toHaveBeenCalled();
    expect(worker.terminate).toHaveBeenCalledOnce();
  } finally { vi.mocked(setGame).mockClear(); }
});

it('en afbrudt læsning uden brugerstop er ikke en færdig karriere; næste forsøg kan lægges ind', async () => {
  vi.useFakeTimers();
  const first = new TestWorker(), retry = new TestWorker(), workers = [first, retry];
  vi.stubGlobal('Worker', class { constructor() { return workers.shift()!; } });
  const game = { date: '2026-07-14' } as never;
  const interrupted = new DOMException('', 'AbortError');
  vi.mocked(deserializeState).mockRejectedValueOnce(interrupted).mockResolvedValueOnce(game);
  const start = () => createGameAsync(world as never, {} as never, () => {});
  const result = expect(start()).rejects.toMatchObject({ message: t('cm.err.error'), cause: interrupted });
  first.send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
  await vi.advanceTimersByTimeAsync(11000);
  await result;
  expect(setGame).not.toHaveBeenCalled();
  expect(first.terminate).toHaveBeenCalledOnce();
  const next = start();
  retry.send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
  await vi.advanceTimersByTimeAsync(11000);
  await next;
  expect(setGame).toHaveBeenCalledExactlyOnceWith(game);
  expect(vi.getTimerCount()).toBe(0);
});

it('en allerede annulleret forhåndsvisning frigiver sin arbejder uden at sende verdenen', async () => {
  vi.useFakeTimers();
  const w = new TestWorker(), ctl = new AbortController();
  ctl.abort();
  const run = runPhases({ opts: {} as never }, [undefined], w as unknown as Worker, () => {}, ctl.signal);
  w.send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
  await expect(run).rejects.toMatchObject({ name: 'AbortError' });
  expect(w.postMessage).not.toHaveBeenCalled();
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it('stop efter afsendelse lukker arbejderen og ignorerer et forsinket resultat', async () => {
  vi.useFakeTimers();
  const ctl = new AbortController(), w = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return w; } });
  const read = vi.mocked(deserializeState).mockClear();
  const run = createGameAsync(world as never, { preview: true } as never, () => {}, ctl.signal);
  expect(w.postMessage).toHaveBeenCalledOnce();
  ctl.abort();
  w.send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
  await run;
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(read).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it('Safari: en frakoblet port ved overdragelsen meldes teknisk, men spilleren får et oversat råd uden genstart', async () => {
  vi.useFakeTimers();
  const first = new TestWorker(), next = new TestWorker(), workers = [first, next];
  const report = vi.mocked(reportError).mockClear();
  const message = 'MessagePort is detached';
  vi.stubGlobal('navigator', { userAgent: 'iPhone' });
  vi.stubGlobal('Worker', class { constructor() { return workers.shift()!; } });
  next.postMessage.mockImplementation(() => { throw new DOMException(message, 'DataCloneError'); });
  const start = createGameAsync(world as never, { preview: true } as never, () => {});
  first.send({ type: 'trace', s: 'overdrager' });
  first.send({ type: 'handed' });
  await expect(start).rejects.toMatchObject({
    message: t('cm.err.error'), cause: { name: 'DataCloneError', message, started: true, memory: false },
  });
  expect(report).toHaveBeenCalledExactlyOnceWith(new Error(`NewGameWorkerFailed: ${message}`));
  expect(first.terminate).toHaveBeenCalledOnce();
  expect(next.terminate).toHaveBeenCalledOnce();
  expect(next.postMessage).toHaveBeenCalledOnce();
  expect(built).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it('annullering under fejlrapporten forhindrer et genforsøg i en ny arbejder', async () => {
  vi.useFakeTimers();
  const ctl = new AbortController(), made: TestWorker[] = [];
  vi.stubGlobal('navigator', { deviceMemory: 8 });
  vi.stubGlobal('Worker', class extends TestWorker { constructor() { super(); made.push(this); } });
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.mocked(reportError).mockImplementationOnce(() => { ctl.abort(); });
  const run = createGameAsync(world as never, { preview: true } as never, () => {}, ctl.signal);
  made[0].send({ type: 'error', message: 'messageerror' });
  await vi.advanceTimersByTimeAsync(0);
  expect(ctl.signal.aborted).toBe(true);
  expect(made).toHaveLength(1);
  await run;
  expect(vi.getTimerCount()).toBe(0);
});

it('nyt spil gemmer færdig base og overdragelse før næste arbejder forvarmes', async () => {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) });
  const w = new TestWorker(), progress = vi.fn(), ctl = new AbortController();
  let atWarm = '';
  vi.stubGlobal('Worker', class extends TestWorker {
    constructor() {
      super();
      atWarm = store.get('cm0102.creating.trace') ?? '';
    }
  });
  markNewGame(true, 'normal', 'game');
  const run = runPhases({ opts: {} as never, bytes: true }, [['base'], ['fitness']], w as unknown as Worker, progress, ctl.signal);
  try {
    w.send({ type: 'progress', step: 'fitness', detail: 'wages', frac: 0.17 });
    w.send({ type: 'trace', s: 'trin base færdigt' });
    w.send({ type: 'trace', s: 'overdrager' });
    w.send({ type: 'trace', s: 'overdrager som bytes' });
    expect(JSON.parse(atWarm).steps.slice(-3).map(([step]: [string]) => step)).toEqual(['wages', 'base-ready', 'transfer']);
    expect(readInterrupted(Date.now() + 60_000)?.text).toContain('step transfer-bytes 17%');
    expect(progress).toHaveBeenCalledOnce();
  } finally {
    ctl.abort();
    markNewGame(false);
    await expect(run).rejects.toMatchObject({ name: 'AbortError' });
  }
});

it('reelt arbejde uden procentændring tæller som fremdrift i afbrydelsessporet', async () => {
  vi.useFakeTimers();
  const store = new Map<string,string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k), setItem: (k: string, v: string) => store.set(k,v), removeItem: (k: string) => store.delete(k) });
  const w = new TestWorker();
  const progress = vi.fn();
  markNewGame(true, 'normal', 'preview');
  try {
    const run = runPhases({ opts: {} as never }, [undefined], w as unknown as Worker, progress);
    w.send({ type: 'progress', step: 'fitness', frac: 0.17 });
    for (let i = 0; i < 6; i++) { await vi.advanceTimersByTimeAsync(5000); w.send({ type: 'beat' }); }
    const trace = readInterrupted(Date.now() + 3000);
    expect(trace?.text).toContain('step fitness 17% at 30 s');
    expect(trace?.report).toBe(false);
    expect(progress).toHaveBeenCalledOnce();
    w.send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
    await run;
  } finally { markNewGame(false); }
});

it('kun en læst liste uden den valgte database må udløse skift til standard', async () => {
  for (const load of [openStartWorld, loadStartWorld]) {
    vi.mocked(get).mockRejectedValueOnce(new Error('read failed'));
    await expect(load('custom:mine', '3.9.68')).rejects.toThrow(t('db.readFailed'));
    vi.mocked(get).mockResolvedValueOnce([{}]);
    await expect(load('custom:mine', '3.9.68')).rejects.toThrow(t('db.readFailed'));
    vi.mocked(get).mockResolvedValueOnce([emptyDb('Anden', 'modern')]);
    await expect(load('custom:mine', '3.9.68')).resolves.toBeNull();
    vi.mocked(get).mockResolvedValueOnce(undefined);
    await expect(load('custom:mine', '3.9.68')).resolves.toBeNull();
  }
});

it('en tavs lokal læsning kan prøves igen, og et sent svar starter ikke en ekstra arbejder', async () => {
  vi.useFakeTimers();
  const w = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return w; } });
  const db = emptyDb('Test', 'original', undefined, '3.9.65');
  const choice = `custom:${db.id}` as const;
  let late!: (rows: typeof db[]) => void;
  vi.mocked(get).mockReturnValueOnce(new Promise(resolve => { late = resolve; })).mockResolvedValueOnce([db]);
  const failed = vi.fn();
  const first = openStartWorld(choice, '3.9.68').catch(failed);
  await vi.advanceTimersByTimeAsync(15_000);
  expect(failed).toHaveBeenCalledWith(new Error(t('db.readFailed')));
  await first;
  expect(w.postMessage).not.toHaveBeenCalled();
  const retry = openStartWorld(choice, '3.9.68');
  await vi.advanceTimersByTimeAsync(0);
  w.send({ type: 'slim', slim: world });
  expect((await retry)?.src).toMatchObject({ custom: db, ver: '3.9.65' });
  late([{ ...db, name: 'Gammel' }]);
  await vi.advanceTimersByTimeAsync(0);
  expect(w.postMessage).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it('skift af database lukker den gamle arbejder straks uden at starte en lokal indlæsning', async () => {
  vi.useFakeTimers();
  const w = new TestWorker(), ctl = new AbortController();
  vi.stubGlobal('Worker', class { constructor() { return w; } });
  const loading = openStartWorld('original', '3.9.68', 'maximum', ctl.signal);
  await vi.advanceTimersByTimeAsync(0);
  w.send({ type: 'trace', s: 'start' });
  ctl.abort();
  await expect(loading).rejects.toMatchObject({ name: 'AbortError' });
  expect(w.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it.each(['world-original-3968.json: 407', 'download stalled: world-original-3968.json 512/? bytes', 'download interrupted: world-original.json'])('fejl under databasevalg: %s udløser en læsbar besked og tillader et nyt forsøg', async message => {
  vi.useFakeTimers();
  const first = new TestWorker(), retry = new TestWorker();
  const workers = [first, retry];
  vi.stubGlobal('Worker', class { constructor() { return workers.shift()!; } });
  const result = openStartWorld('original', '3.9.68');
  await vi.advanceTimersByTimeAsync(0);
  first.send({ type: 'error', message });
  await expect(result).rejects.toThrow(t('ui.loadStalled'));
  expect(first.terminate).toHaveBeenCalledOnce();
  const second = openStartWorld('original', '3.9.68');
  await vi.advanceTimersByTimeAsync(0);
  retry.send({ type: 'slim', slim: world });
  expect(await second).toMatchObject({ src: { ver: '3.9.68' }, slim: world });
  expect(vi.getTimerCount()).toBe(0);
});

it('407 under oprettelse: luk arbejderen, slip fremdriftsbjælken og undgå ny hentning i hovedtråden', async () => {
  vi.useFakeTimers();
  const worker = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return worker; } });
  const sw = { src: { base: 'original', ver: '3.9.68', edits: null }, slim: world, worker: null };
  const create = createGameAsync(sw as never, {} as never, () => {});
  await vi.advanceTimersByTimeAsync(0);
  worker.send({ type: 'trace', s: 'start' });
  worker.send({ type: 'error', message: 'world-original-3968.json: 407\nError: world-original-3968.json: 407' });
  await expect(create).rejects.toThrow(t('ui.loadStalled'));
  expect(worker.terminate).toHaveBeenCalledOnce();
  expect(built).not.toHaveBeenCalled();
  expect(vi.getTimerCount()).toBe(0);
});

it('en tavs databasearbejder frigives efter synlig ventetid, så listerne kan hentes lokalt', async () => {
  vi.useFakeTimers();
  const w = new TestWorker();
  vi.stubGlobal('Worker', class { constructor() { return w; } });
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const result = openStartWorld('original', '3.9.68');
  await vi.advanceTimersByTimeAsync(FIRST_MESSAGE_MS + 10_000);
  expect(w.terminate).toHaveBeenCalledOnce();
  expect((await result)?.full).toBe(world);
  expect(vi.getTimerCount()).toBe(0);
});

it('forvarmning fejler før overdragelsen: giv spillet til en frisk arbejder', async () => {
  vi.useFakeTimers();
  const first = new TestWorker(), made: TestWorker[] = [];
  vi.stubGlobal('Worker', class extends TestWorker { constructor() { super(); made.push(this); } });
  const result = runPhases({ opts: {} as never }, [['base'], ['fitness']], first as unknown as Worker, () => {});
  first.send({ type: 'trace', s: 'overdrager' });
  made[0].onerror?.(new Event('error', { cancelable: true }));
  first.send({ type: 'handed' });
  expect(made[0].postMessage).not.toHaveBeenCalled();
  expect(made[0].terminate).toHaveBeenCalledOnce();
  expect(made[1].postMessage.mock.calls[0][0].from).toBeDefined();
  made[1].send({ type: 'received' });
  made[1].send({ type: 'done', gz: new ArrayBuffer(8), saved: null });
  await expect(result).resolves.toHaveProperty('gz');
  expect(vi.getTimerCount()).toBe(0);
});

it('en synkron kopifejl efterlader hverken en arbejder eller en tavshedsvagt', async () => {
  vi.useFakeTimers();
  const worker = { terminate: vi.fn(), postMessage: () => { throw new DOMException('cannot be cloned', 'DataCloneError'); } };
  await expect(runPhases({opts: {} as never}, [undefined], worker as unknown as Worker, () => {}))
    .rejects.toMatchObject({name: 'DataCloneError'});
  expect(worker.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it('fejl ved næste arbejder afslutter straks det påbegyndte forløb og lukker afsenderen', async () => {
  vi.useFakeTimers();
  vi.stubGlobal('Worker', class { constructor() { throw new DOMException('blocked', 'SecurityError'); } });
  const first = { terminate: vi.fn(), postMessage: vi.fn(), onmessage: null } as unknown as Worker;
  const result = runPhases({ opts: {} as never }, [['base'], ['fitness']], first, () => {});
  first.onmessage?.(new MessageEvent('message', { data: { type: 'handed' } }));
  await expect(result).rejects.toMatchObject({ name: 'SecurityError', started: true });
  expect(first.terminate).toHaveBeenCalledOnce();
  expect(vi.getTimerCount()).toBe(0);
});

it('blokeret indlæsning og forhåndsvisning: undgå endnu en kopi af hele databasen ved Take Control', async () => {
  let attempts = 0, closed = 0;
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.stubGlobal('Worker', class {
    onerror?: (e: ErrorEvent) => void;
    postMessage() {
      attempts++;
      queueMicrotask(() => this.onerror?.(new Event('error', { cancelable:true }) as ErrorEvent));
    }
    terminate() { closed++; }
  });
  const sw = await openStartWorld('original', '3.9.68');
  expect(sw?.full).toBe(world);
  await createGameAsync(sw!, {preview:true} as never, () => {});
  await createGameAsync(sw!, {} as never, () => {});
  expect(built).toHaveBeenCalledTimes(2);
  expect(attempts).toBe(2);
  expect(closed).toBe(attempts);
  // En ny databaseindlæsning må gerne prøve arbejderen igen.
  await openStartWorld('original', '3.9.68');
  expect(attempts).toBe(3);
});
