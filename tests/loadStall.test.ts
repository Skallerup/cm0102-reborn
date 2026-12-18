// (10/12) "NewGameInterrupted … step worker-start 0 %": hentningen af databasen har fremgang og en tidsgrænse; en første arbejder, der aldrig melder sig, fejler tydeligt
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DOWNLOAD_STALL_MS, fetchBytes, onFetchProgress } from '../src/ui/worldFetch';
import { FIRST_MESSAGE_MS, isStallText, runPhases } from '../src/ui/startGame';

const bodyOf = (chunks: Uint8Array[]) => new ReadableStream<Uint8Array>({
  start(c) { for (const x of chunks) c.enqueue(x); c.close(); },
});

describe('fetchBytes', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); onFetchProgress(null); });

  it('samler bytes og melder fremgang', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(bodyOf([new Uint8Array([1, 2]), new Uint8Array([3])]), { headers: { 'content-length': '3' } })));
    const seen: [number, number][] = [];
    onFetchProgress((g, t) => seen.push([g, t]));
    const b = await fetchBytes('/data/x.json');
    expect([...b]).toEqual([1, 2, 3]);
    expect(seen).toEqual([[2, 3], [3, 3]]);
  });

  it('en fil, der mangler (404 efter en udgivelse), giver en fejl med status', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('nej', { status: 404 })));
    await expect(fetchBytes('/data/world-original.json')).rejects.toThrow('world-original.json: 404');
  });

  it('ingen bytes i grænsen → "download stalled" (også midt i hentningen)', async () => {
    vi.useFakeTimers();
    // som en ægte fetch: signalet afbryder også læsningen af svarets krop
    vi.stubGlobal('fetch', vi.fn(async (_u: string, o: { signal: AbortSignal }) => new Response(new ReadableStream<Uint8Array>({
      start(c) { c.enqueue(new Uint8Array([9])); o.signal.addEventListener('abort', () => c.error(new DOMException('x', 'AbortError'))); },
    }), { headers: { 'content-length': '50' } })));
    const p = fetchBytes('/data/world-original.json').then(() => null, (e: Error) => e);
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1000);
    const e = await p;
    expect(e).toBeInstanceOf(Error);
    expect(isStallText(e!.message)).toBe(true);
    expect(e!.message).toMatch(/world-original\.json 1\/50 bytes/);
  });

  it('en hentning, der aldrig svarer, fejler også', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', vi.fn((_u: string, o: { signal: AbortSignal }) => new Promise<Response>((_r, rej) => o.signal.addEventListener('abort', () => rej(new DOMException('x', 'AbortError'))))));
    const p = fetchBytes('/data/world.json').then(() => null, (e: Error) => e);
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1000);
    expect((await p)!.message).toMatch(/download stalled: world\.json 0\/\? bytes/);
  });
});

class SilentWorker {
  onmessage: unknown = null; onerror: unknown = null; onmessageerror: unknown = null; dead = false;
  postMessage() { /* tier */ }
  terminate() { this.dead = true; }
}

describe('første arbejder uden besked', () => {
  beforeEach(() => { vi.useFakeTimers(); vi.stubGlobal('document', { visibilityState: 'visible' }); vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline'); })); });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it('fejler tydeligt efter FIRST_MESSAGE_MS (ikke først efter 120 s)', async () => {
    const w = new SilentWorker();
    let res: Error | null = null;
    runPhases({ opts: {} as never }, [undefined], w as unknown as Worker, () => {}).catch((e: Error) => { res = e; });
    await vi.advanceTimersByTimeAsync(FIRST_MESSAGE_MS - 5000);
    expect(res).toBe(null);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(res).toBeInstanceOf(Error);
    expect(isStallText((res as unknown as Error).message)).toBe(true);
    expect(w.dead).toBe(true);
  });

  it('tavs anden arbejder: sidste fitness-besked fra første arbejder er ikke et svar', async () => {
    const first = new SilentWorker() as unknown as Worker, second = new SilentWorker();
    vi.stubGlobal('Worker', class { constructor() { return second; } });
    const errors: Error[] = [];
    runPhases({ opts: {} as never }, [['base'], ['fitness']], first, () => {}).catch(e => errors.push(e));
    first.onmessage?.(new MessageEvent('message', { data: { type: 'progress', step: 'fitness', frac: 0.17 } }));
    first.onmessage?.(new MessageEvent('message', { data: { type: 'handed' } }));
    await vi.advanceTimersByTimeAsync(FIRST_MESSAGE_MS + 10_000);
    expect(errors[0]).toMatchObject({ message: expect.stringMatching(/worker 2\/2: no first message/), memory: false });
    expect(second.dead).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

  it.each(['første besked', 'scriptfejl'])('en forsinket versionskontrol for trin 1 må ikke afbryde trin 2 (%s)', async reason => {
    const check = Promise.withResolvers<Response>();
    vi.stubGlobal('fetch', vi.fn(() => check.promise));
    const first = new SilentWorker() as unknown as Worker, second = new SilentWorker() as unknown as Worker;
    vi.stubGlobal('Worker', class { constructor() { return second; } });
    const result = runPhases({ opts: {} as never }, [['base'], ['fitness']], first, () => {}).catch(e => e);
    if (reason === 'scriptfejl') first.onerror?.(new Event('error') as ErrorEvent);
    else await vi.advanceTimersByTimeAsync(FIRST_MESSAGE_MS + 5000);
    expect(fetch).toHaveBeenCalledOnce();
    first.onmessage?.(new MessageEvent('message', { data: { type: 'handed' } }));
    check.resolve(new Response(''));
    await vi.advanceTimersByTimeAsync(5000);
    second.onmessage?.(new MessageEvent('message', { data: { type: 'done', gz: new ArrayBuffer(8), saved: null } }));
    await expect(result).resolves.toHaveProperty('gz');
  });

  it('tavshed efter modtagelse af spillet peger på udpakning, ikke forrige arbejders fitness', async () => {
    const first = new SilentWorker() as unknown as Worker, second = new SilentWorker() as unknown as Worker;
    vi.stubGlobal('Worker', class { constructor() { return second; } });
    const result = runPhases({ opts: {} as never }, [['base'], ['fitness']], first, () => {}).catch(e => e);
    first.onmessage?.(new MessageEvent('message', { data: { type: 'progress', step: 'fitness', frac: 0.17 } }));
    first.onmessage?.(new MessageEvent('message', { data: { type: 'handed' } }));
    second.onmessage?.(new MessageEvent('message', { data: { type: 'received' } }));
    await vi.advanceTimersByTimeAsync(130_000);
    expect(await result).toMatchObject({ message: expect.stringMatching(/step unpack\b/), memory: true });
  });
});
