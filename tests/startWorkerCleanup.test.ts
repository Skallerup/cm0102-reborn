import { afterEach, expect, it, vi } from 'vitest';

const { built, world } = vi.hoisted(() => ({ built: vi.fn(), world: { clubs: [] } }));
vi.mock('../src/game/newgame', () => ({ createGame: built, setNewGameProgress: vi.fn(), newGamePhaseGroups: () => [['base']] }));
vi.mock('../src/game/state', () => ({ gs: () => ({}), setSetupGame: vi.fn() }));
vi.mock('../src/ui/world', () => ({ loadOriginalWorld: async () => world, releaseWorldCaches: vi.fn() }));
vi.mock('../src/ui/worldFetch', () => ({ applyCommunityEdits: (w: unknown) => w }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
vi.mock('../src/game/snapshot', () => ({}));
vi.mock('../src/ui/customDb', () => ({}));

import { createGameAsync, FIRST_MESSAGE_MS, openStartWorld, runPhases } from '../src/ui/startGame';
import { setNewGameProgress } from '../src/game/newgame';
import { markNewGame, readInterrupted } from '../src/online/newGameTrace';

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
