// (10/12) "NewGameInterrupted … step worker-start 0 %": hentningen af databasen har fremgang og en tidsgrænse; en første arbejder, der aldrig melder sig, fejler tydeligt
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { DOWNLOAD_STALL_MS, fetchBytes, fetchModernWorld, fetchOriginalWorld, fetchSlimWorld, onFetchProgress } from '../src/ui/worldFetch';
import { FIRST_MESSAGE_MS, isStallText, runPhases } from '../src/ui/startGame';
import { setBeat } from '../src/game/beat';

const bodyOf = (chunks: Uint8Array[]) => new ReadableStream<Uint8Array>({
  start(c) { for (const x of chunks) c.enqueue(x); c.close(); },
});

describe('fetchBytes', () => {
  const original = (version = '3.9.60') => JSON.stringify({ kind: 'cm0102', source: `Test ${version}`, nations: [{}], leagues: [{}], clubs: [[1]], playerFields: ['nation'], players: [[1]], ratings: { 1: [2] } });
  const hash = (text: string) => createHash('sha256').update(text).digest('hex');
  const modern = original('synthetic');
  const main = `${import.meta.env.BASE_URL}data/world.json`;
  const key = `${main}?__WB_REVISION__=current`;
  beforeEach(() => {
    vi.stubGlobal('__WORLD_PRECACHE__', { revision: 'current', sha256: hash(modern) });
    vi.stubGlobal('__ORIGINAL_HASHES__', {
      'world-original.json': hash(original()),
      'world-original-normal.json': hash(original().replace('[[1]]', '[[2]]')),
      'world-original-3968.json': hash(original('3.9.68')),
    });
  });
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); onFetchProgress(null); setBeat(null); });

  it('moderne spilstart: brug den aktuelle Workbox-revision efter netbrud, og behold sidefilerne', async () => {
    const progress = vi.fn();
    onFetchProgress(progress);
    const get = vi.fn(async (url: string) => {
      if (url === main) throw new TypeError('Load failed');
      return Response.json(url.endsWith('world-cm.json') ? { cmRaw: { value: 17 } } : { staffX: [[8]] });
    });
    vi.stubGlobal('fetch', get);
    const match = vi.fn(async (url: string) => url === key ? new Response(modern) : undefined);
    vi.stubGlobal('caches', { match });
    expect(await fetchModernWorld()).toEqual({ ...JSON.parse(modern), cmRaw: { value: 17 }, staffX: [[8]], clubNames: {} });
    expect(get).toHaveBeenCalledTimes(3);
    expect(match).toHaveBeenCalledExactlyOnceWith(key);
    expect(progress).toHaveBeenCalledExactlyOnceWith(modern.length, modern.length);
  });

  it('moderne lister: afkortet JSON kan erstattes, men ikke af en anden fil med samme længde', async () => {
    const src = { base: 'modern', ver: '3.9.60', edits: null } as const;
    vi.stubGlobal('fetch', async () => new Response(modern.slice(0, -1)));
    const match = vi.fn().mockResolvedValueOnce(new Response(modern.replace('[[1]]', '[[2]]')))
      .mockResolvedValueOnce(new Response(modern));
    vi.stubGlobal('caches', { match });
    await expect(fetchSlimWorld(src)).rejects.toThrow('download interrupted: world.json');
    expect((await fetchSlimWorld(src))?.clubs).toEqual([[1]]);
    expect(match).toHaveBeenCalledTimes(2);
  });

  it('moderne 407: afvis delsvar og stop efter fem sekunder ved en tavs cache', async () => {
    vi.useFakeTimers();
    vi.stubGlobal('fetch', async () => new Response(null, { status: 407 }));
    const match = vi.fn().mockResolvedValueOnce(new Response(modern, { status: 206 }))
      .mockReturnValueOnce(new Promise(() => {})).mockResolvedValueOnce(new Response(modern));
    vi.stubGlobal('caches', { match });
    await expect(fetchBytes(main)).rejects.toThrow('world.json: 407');
    const pending = fetchBytes(main).catch(e => e);
    await vi.advanceTimersByTimeAsync(5000);
    expect(await pending).toMatchObject({ message: 'world.json: 407' });
    expect(new TextDecoder().decode(await fetchBytes(main))).toBe(modern);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('moderne spilstart: en tavs stabsfil blokerer ikke databasen, og kun hovedfilen flytter bjælken', async () => {
    vi.useFakeTimers();
    const cancel = vi.fn(), progress = vi.fn();
    onFetchProgress(progress);
    vi.stubGlobal('fetch', async (url: string) => {
      if (url.endsWith('world-cm-staff.json')) return new Response(new ReadableStream({ cancel }));
      if (url.endsWith('world-cm.json')) return Response.json({ cmRaw: { value: 17 } });
      return Response.json({ kind: 'cm0102' });
    });
    const loading = fetchModernWorld();
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1);
    expect(await loading).toEqual({ kind: 'cm0102', cmRaw: { value: 17 } });
    expect(progress).toHaveBeenCalledOnce();
    expect(cancel).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('fejlet moderne database lukker straks begge igangværende ekstra hentninger', async () => {
    vi.useFakeTimers();
    const cancel = vi.fn();
    vi.stubGlobal('fetch', async (url: string) => url.endsWith('world.json')
      ? new Response(null, { status: 407 }) : new Response(new ReadableStream({ cancel })));
    await expect(fetchModernWorld()).rejects.toThrow('world.json: 407');
    expect(isStallText('world.json: 407')).toBe(true);
    expect(cancel).toHaveBeenCalledTimes(2);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('langsomme svar uden Content-Length holder arbejderen i live ved reelle bytes', async () => {
    vi.useFakeTimers();
    const heard = vi.fn();
    setBeat(heard);
    vi.stubGlobal('fetch', async () => new Response(new ReadableStream<Uint8Array>({
      start(c) {
        for (let i = 1; i <= 4; i++) setTimeout(() => c.enqueue(new Uint8Array([i])), 35_000 * i);
        setTimeout(() => c.close(), 141_000);
      },
    })));
    const bytes = fetchBytes('/data/world.json');
    await vi.advanceTimersByTimeAsync(141_000);
    expect([...await bytes]).toEqual([1, 2, 3, 4]);
    expect(heard).toHaveBeenCalledTimes(4);
  });

  it('erstatter en afbrudt originalfil med hele cachekopien, aldrig en blanding', async () => {
    vi.useFakeTimers();
    const url = '/data/world-original.json';
    const progress = vi.fn();
    onFetchProgress(progress);
    vi.stubGlobal('fetch', async (_: string, { signal }: RequestInit) => new Response(new ReadableStream<Uint8Array>({
      start(c) { c.enqueue(Uint8Array.of(9)); signal!.addEventListener('abort', () => c.close()); },
    })));
    const match = vi.fn(async () => new Response(original()));
    vi.stubGlobal('caches', { match });
    const bytes = fetchBytes(url);
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1);
    expect(new TextDecoder().decode(await bytes)).toBe(original());
    expect(match).toHaveBeenCalledWith(url, { cacheName: 'big-data' });
    expect(progress).toHaveBeenLastCalledWith(original().length, original().length);
  });

  it('407: benyt kun den valgte version, og bevar fejlen ved manglende eller ufuldstændig kopi', async () => {
    const url = '/data/world-original-3968.json';
    const fetch = vi.fn(async () => new Response(null, { status: 407 }));
    vi.stubGlobal('fetch', fetch);
    const copy = original('3.9.68');
    const match = vi.fn(async (key: string) => key === url ? new Response(copy) : new Response(original()));
    vi.stubGlobal('caches', { match });
    expect(new TextDecoder().decode(await fetchBytes(url))).toBe(copy);
    await expect(fetchBytes('/data/world-original-normal.json')).rejects.toThrow('world-original-normal.json: 407');
    for (const bad of [new Response(copy, { status: 206 }), new Response(copy.slice(0, -1)), new Response('<html>'), new Response(copy, { headers: { 'content-length': '120' } }), new Response(original()), new Response('{}'), new Response(copy.replace('"players":[[1]]', '"players":[ ]')), new Response(copy.replace('"clubs":', '"missing":'))]) {
      match.mockResolvedValueOnce(bad);
      await expect(fetchBytes(url)).rejects.toThrow('world-original-3968.json: 407');
    }
    expect(isStallText('world-original-3968.json: 407')).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(10);
  });

  it('forkorter ikke en database til et delsvar, heller ikke ved gyldig JSON eller manglende længde', async () => {
    const get = vi.fn()
      .mockResolvedValueOnce(new Response('{}', { status: 206 }))
      .mockResolvedValueOnce(new Response('{}', { headers: { 'content-length': '600' } }))
      .mockResolvedValueOnce(new Response(original().slice(0, -1)))
      .mockResolvedValueOnce(new Response(original().slice(0, -1)))
      .mockResolvedValueOnce(new Response(original().slice(0, -1)));
    vi.stubGlobal('fetch', get);
    const match = vi.fn(async () => new Response(original()));
    vi.stubGlobal('caches', { match });
    for (const perKey of [true, false, true]) {
      expect(await fetchOriginalWorld('3.9.60', 'maximum', perKey)).toEqual(JSON.parse(original()));
    }
    const src = { base: 'original', ver: '3.9.60', edits: null } as const;
    expect((await fetchSlimWorld(src))?.clubs).toEqual([[1]]);
    match.mockResolvedValueOnce(new Response('{}'));
    await expect(fetchSlimWorld(src)).rejects.toThrow('download interrupted: world-original.json');
    expect(get).toHaveBeenCalledTimes(5);
  });

  it('stopper også et leveret svar, der ikke reagerer på abortsignalet', async () => {
    vi.useFakeTimers();
    const cancel = vi.fn();
    vi.stubGlobal('fetch', async () => new Response(new ReadableStream({ cancel })));
    const pending = fetchBytes('/data/world.json').catch(e => e);
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1);
    expect(cancel).toHaveBeenCalledOnce();
    expect(await pending).toMatchObject({ message: expect.stringContaining('download stalled') });
  });

  it('en netfejl kan bruge en pakket kopi, men en tavs cache må ikke blokere spilstart', async () => {
    vi.useFakeTimers();
    const url = '/data/world-original.json';
    const failure = new TypeError('Load failed');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(failure));
    const match = vi.fn().mockResolvedValueOnce(new Response(original(), { headers: { 'content-length': '1', 'content-encoding': 'br' } }))
      .mockImplementationOnce(() => new Promise(() => {}));
    vi.stubGlobal('caches', { match });
    expect(new TextDecoder().decode(await fetchBytes(url))).toBe(original());
    const pending = fetchBytes(url).catch(e => e);
    await vi.advanceTimersByTimeAsync(5001);
    expect(await pending).toMatchObject({ message: 'download interrupted: world-original.json', cause: failure });
    expect(vi.getTimerCount()).toBe(0);
  });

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

  it('manglende svar på abort før første byte må ikke blokere den lokale kopi', async () => {
    vi.useFakeTimers();
    const net = Promise.withResolvers<Response>();
    const progress = vi.fn();
    onFetchProgress(progress);
    vi.stubGlobal('fetch', vi.fn(() => net.promise));
    const match = vi.fn(async () => new Response(original()));
    vi.stubGlobal('caches', { match });
    const result = fetchBytes('/data/world-original.json');
    await vi.advanceTimersByTimeAsync(DOWNLOAD_STALL_MS + 1);
    expect(match).toHaveBeenCalledOnce();
    expect(new TextDecoder().decode(await result)).toBe(original());
    net.resolve(new Response('sent svar'));
    await vi.advanceTimersByTimeAsync(1);
    expect(progress).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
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

  it('tavs læsning af forsiden forlænger ikke tidsgrænsen for en tavs arbejder', async () => {
    vi.stubGlobal('fetch', async () => ({ text: () => new Promise(() => {}) }));
    const w = new SilentWorker();
    const result = runPhases({ opts: {} as never }, [undefined], w as unknown as Worker, () => {}).catch(e => e);
    await vi.advanceTimersByTimeAsync(FIRST_MESSAGE_MS + 10_000);
    expect(await Promise.race([result, Promise.resolve('stadig låst')])).toMatchObject({
      message: expect.stringMatching(/no first message/), memory: false, stale: false,
    });
    expect(w.dead).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });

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
