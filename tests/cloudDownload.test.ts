import { afterEach, describe, expect, it, vi } from 'vitest';
import { gzipSync } from 'node:zlib';
import { downloadCloudSave, type CloudSave } from '../src/online/account';

const save: CloudSave = { id: 'g', manager: 'Test', club: 'C', date: '2001-10-07', saved: '2026-12-22T00:00:00Z', url: 'https://example.invalid/test.gz', size: 4, device: '' };
const bytes = Uint8Array.of(31, 139, 8, 0);

describe('hentning af gem fra skyen', () => {
  afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

  it.each([
    new Response(bytes, { status: 206 }),
    new Response(bytes, { headers: { 'content-range': 'bytes 0-3/7' } }),
    new Response(bytes.slice(0, 3)),
    new Response(null),
  ])('sender ikke delvise eller tomme svar videre til lokal lagring (%#)', async response => {
    vi.stubGlobal('fetch', async () => response);
    await expect(downloadCloudSave(save)).rejects.toThrow();
  });

  it.each(['før svar', 'midt i filen'])('frigiver spilleren efter stilstand %s selv uden svar på abort', async where => {
    vi.useFakeTimers();
    const cancel = vi.fn();
    let signal: AbortSignal | undefined;
    vi.stubGlobal('fetch', async (_: string, opts: RequestInit) => {
      signal = opts.signal ?? undefined;
      if (where === 'før svar') return new Promise(() => {});
      return new Response(new ReadableStream({ start(c) { c.enqueue(bytes.slice(0, 2)); }, cancel }));
    });
    const pending = downloadCloudSave(save).catch(e => e);
    await vi.advanceTimersByTimeAsync(45_001);
    expect(await Promise.race([pending, Promise.resolve('låst')])).toBeInstanceOf(Error);
    expect(signal?.aborted).toBe(true);
    if (where === 'midt i filen') expect(cancel).toHaveBeenCalledOnce();
    expect(vi.getTimerCount()).toBe(0);
    vi.stubGlobal('fetch', async () => new Response(bytes));
    expect(new Uint8Array(await (await downloadCloudSave(save)).arrayBuffer())).toEqual(bytes);
  });

  it('sammenligner den udpakkede HTTP-fil med uploaden, ikke den kodede transportstørrelse', async () => {
    const data = gzipSync(JSON.stringify({ date: save.date, players: [] }));
    const headers = { 'content-length': String(data.length + 20), 'content-type': 'application/gzip' };
    vi.stubGlobal('fetch', async () => new Response(data, { headers: { ...headers, 'content-encoding': 'br' } }));
    const blob = await downloadCloudSave({ ...save, size: data.length });
    expect(blob.type).toBe('application/gzip');
    expect(new Uint8Array(await blob.arrayBuffer())).toEqual(new Uint8Array(data));
    vi.stubGlobal('fetch', async () => new Response(data, { headers }));
    await expect(downloadCloudSave({ ...save, size: 0 })).rejects.toThrow();
  });

  it('stopper straks hvis flere bytes end den uploadede fil modtages', async () => {
    const cancel = vi.fn();
    vi.stubGlobal('fetch', async () => new Response(new ReadableStream({
      start(c) { c.enqueue(bytes); c.enqueue(Uint8Array.of(1)); }, cancel,
    })));
    await expect(downloadCloudSave(save)).rejects.toThrow();
    expect(cancel).toHaveBeenCalledOnce();
  });

  it('tillader fremgang over flere tidsgrænser samt gamle gem uden registreret størrelse', async () => {
    vi.useFakeTimers();
    const fetch = vi.fn(async () => new Response(new ReadableStream({
      start(c) {
        setTimeout(() => c.enqueue(bytes.slice(0, 2)), 35_000);
        setTimeout(() => c.enqueue(bytes.slice(2)), 70_000);
        setTimeout(() => c.close(), 100_000);
      },
    })));
    vi.stubGlobal('fetch', fetch);
    const pending = downloadCloudSave({ ...save, size: 0 });
    await vi.advanceTimersByTimeAsync(100_001);
    expect(new Uint8Array(await (await pending).arrayBuffer())).toEqual(bytes);
    expect(fetch).toHaveBeenCalledWith(save.url, expect.objectContaining({ cache: 'no-store' }));
    expect(vi.getTimerCount()).toBe(0);
  });
});
