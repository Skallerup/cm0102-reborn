import { afterEach, expect, it, vi } from 'vitest';

const { built, world } = vi.hoisted(() => ({ built: vi.fn(), world: { clubs: [] } }));
vi.mock('../src/game/newgame', () => ({ createGame: built, newGamePhaseGroups: () => [['base']] }));
vi.mock('../src/game/state', () => ({ gs: () => ({}), setSetupGame: vi.fn() }));
vi.mock('../src/ui/world', () => ({ loadOriginalWorld: async () => world, releaseWorldCaches: vi.fn() }));
vi.mock('../src/ui/worldFetch', () => ({ applyCommunityEdits: (w: unknown) => w }));
vi.mock('../src/online/errors', () => ({ reportError: vi.fn() }));
vi.mock('../src/game/snapshot', () => ({}));
vi.mock('../src/ui/customDb', () => ({}));

import { createGameAsync, openStartWorld, runPhases } from '../src/ui/startGame';

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); vi.useRealTimers(); });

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
