// snapshot.ts JsonStreamParser/parseJsonBlob: samme værdi som JSON.parse, uanset hvor teksten deles i bidder (nyt spil/indlæsning pakkes ud i
// bidder – hukommelse 26/11)
import { describe, expect, it, vi } from 'vitest';
import { gunzipText, gzConcat, gzipChunks, gzipTextBytes, jsonChunks, JsonStreamParser, parseJsonBlob } from '../src/game/snapshot';

let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const STRS = ['', 'a', 'æøå', '"', '\\', '\\"', '{', '}', '[', ']', ',', ':', ' x y ', '\n\t', '\u0000', '😀', '\ud83d', 'a"b\\c{[', 'true', '1e5'];
function gen(d: number): unknown {
  const r = rnd();
  if (d > 4 || r < 0.35) {
    const k = Math.floor(rnd() * 9);
    return [0, -1, 1.5, 1e300, -2.5e-7, true, false, null, STRS[Math.floor(rnd() * STRS.length)]][k];
  }
  if (r < 0.65) return Array.from({ length: Math.floor(rnd() * 5) }, () => gen(d + 1));
  const o: Record<string, unknown> = {};
  for (let i = Math.floor(rnd() * 5); i > 0; i--) o[rnd() < 0.3 ? String(Math.floor(rnd() * 20)) : STRS[Math.floor(rnd() * STRS.length)] + i] = gen(d + 1);
  return o;
}
function feedSplit(text: string, depth: number, split: () => number): unknown {
  const p = new JsonStreamParser(depth);
  for (let o = 0; o < text.length;) { const e = Math.min(text.length, o + split()); p.feed(text.slice(o, e)); o = e; }
  return p.end();
}
const same = (a: unknown, b: unknown) => expect(JSON.stringify(a)).toBe(JSON.stringify(b));

describe('stilstand under læsning og pakning af gem', () => {
  it.each([false, true])('tekst til listen: tavshed efter signaturen afbryder strømmen (gzip: %s)', async gz => {
    const blob = new Blob(gz ? await gzipTextBytes('{"date":"2001-10-07"}') : ['{"date":"2001-10-07"}']);
    const cancel = vi.fn();
    vi.spyOn(blob, 'stream').mockReturnValueOnce(new ReadableStream({
      // Ingen rigtig zlib-tråd i kapløb med testuret.
      start(c) { if (!gz) c.enqueue(new TextEncoder().encode('{"date":')); }, cancel,
    }));
    vi.spyOn(blob, 'text').mockImplementationOnce(() => new Promise(() => {}));
    vi.useFakeTimers();
    try {
      const pending = gunzipText(blob).catch(e => e);
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await Promise.race([pending, Promise.resolve('låst')])).toMatchObject({ message: expect.stringContaining('stalled') });
      expect(cancel).toHaveBeenCalledOnce();
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
    expect(await gunzipText(blob)).toBe('{"date":"2001-10-07"}');
  });

  it('langsom tekst med delt UTF-8-tegn kan fortsætte efter et minut', async () => {
    vi.useFakeTimers();
    try {
      const blob = new Blob(['a😀b']);
      const bytes = new TextEncoder().encode('a😀b');
      vi.spyOn(blob, 'stream').mockReturnValueOnce(new ReadableStream({
        start(c) {
          setTimeout(() => c.enqueue(bytes.slice(0, 3)), 40_000);
          setTimeout(() => { c.enqueue(bytes.slice(3)); c.close(); }, 80_000);
        },
      }));
      const check = expect(gunzipText(blob)).resolves.toBe('a😀b');
      await vi.advanceTimersByTimeAsync(80_001);
      await check;
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
  });

  it('tavs filsignatur frigiver læseren, og et sent svar starter ikke en ny udpakning', async () => {
    vi.useFakeTimers();
    try {
      const late = Promise.withResolvers<ArrayBuffer>();
      const blob = new Blob(['{"date":"2001-10-07"}']);
      const stream = vi.spyOn(blob, 'stream');
      const slice = vi.spyOn(blob, 'slice').mockReturnValueOnce(Object.assign(new Blob(), { arrayBuffer: () => late.promise }));
      const pending = parseJsonBlob(blob).catch(e => e);
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await Promise.race([pending, Promise.resolve('låst')])).toMatchObject({ message: expect.stringContaining('stalled') });
      slice.mockRestore();
      late.resolve(new ArrayBuffer(2));
      await vi.advanceTimersByTimeAsync(1);
      expect(stream).not.toHaveBeenCalled();
      expect(await parseJsonBlob(blob)).toEqual({ date: '2001-10-07' });
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.useRealTimers(); }
  });

  it.each(['write', 'close', 'read'])('tavs gzip under %s giver aldrig et delvist gem', async stop => {
    vi.useFakeTimers();
    const cancel = vi.fn();
    const hang = () => new Promise<void>(() => {});
    vi.stubGlobal('CompressionStream', class {
      readable = new ReadableStream({ start(c) { c.enqueue(Uint8Array.of(31, 139)); }, cancel });
      writable = new WritableStream({ write: stop === 'write' ? hang : undefined, close: stop === 'close' ? hang : undefined });
    });
    try {
      const pending = (stop === 'write' ? gzipChunks(['{}']) : gzipTextBytes('{}')).catch(e => e);
      await vi.advanceTimersByTimeAsync(60_001);
      expect(await Promise.race([pending, Promise.resolve('låst')])).toMatchObject({ message: expect.stringContaining('stalled') });
      expect(cancel).toHaveBeenCalledOnce();
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.unstubAllGlobals(); vi.useRealTimers(); }
    expect(await gunzipText(new Blob(await gzipTextBytes('nyt forsøg')))).toBe('nyt forsøg');
  });

  it('grænsen gælder stilstand, ikke den samlede tid til pakning', async () => {
    vi.useFakeTimers();
    const wait = () => new Promise<void>(resolve => setTimeout(resolve, 40_000));
    vi.stubGlobal('CompressionStream', class {
      readable = new ReadableStream({
        async start(c) {
          await wait(); c.enqueue(Uint8Array.of(1));
          await wait(); c.enqueue(Uint8Array.of(2));
          await wait(); c.close();
        },
      });
      writable = new WritableStream({ write: wait, close: wait });
    });
    try {
      const result = gzipChunks(['{}']);
      const check = expect(result).resolves.toEqual([Uint8Array.of(1), Uint8Array.of(2)]);
      await vi.advanceTimersByTimeAsync(120_001);
      await check;
      expect(vi.getTimerCount()).toBe(0);
    } finally { vi.unstubAllGlobals(); vi.useRealTimers(); }
  });
});

describe('JsonStreamParser', () => {
  it('samme værdi som JSON.parse – tilfældige værdier, alle dybder og bidstørrelser', () => {
    for (let n = 0; n < 400; n++) {
      const v = gen(0), text = JSON.stringify(v), want = JSON.parse(text);
      for (const depth of [0, 1, 2, 3, 6]) {
        same(feedSplit(text, depth, () => 1), want);
        same(feedSplit(text, depth, () => 1 + Math.floor(rnd() * 7)), want);
        same(feedSplit(text, depth, () => 1 << 20), want);
      }
    }
  });
  it('mellemrum, __proto__ og tal/literaler i roden', () => {
    const text = ' { "__proto__" : { "x" : [ 1 , 2 ] } , "a" : [ ] , "b" : { } , "10": 1, "2": [true,false,null] } ';
    const got = feedSplit(text, 2, () => 3) as Record<string, unknown>;
    same(got, JSON.parse(text));
    expect(Object.getPrototypeOf(got)).toBe(Object.prototype);
    expect(Object.keys(got)).toEqual(Object.keys(JSON.parse(text)));
    for (const t of ['42', ' -1.5e3 ', 'true', 'null', '"s"', '[]', '{}']) for (const d of [0, 2]) same(feedSplit(t, d, () => 1), JSON.parse(t));
  });
  it('ugyldig JSON giver SyntaxError', () => {
    for (const t of ['', '{', '{"a":1', '{"a" 1}', '[1,]', '{"a":1,}', '[1 2]', '{"a":1}}', '{a:1}', '[1]x', 'tru', '"abc']) {
      for (const d of [0, 2]) expect(() => feedSplit(t, d, () => 2), `${t} d${d}`).toThrow(SyntaxError);
    }
  });
  it('parseJsonBlob: gzip-bytes (gzipChunks) og ren tekst', async () => {
    const big = { players: Array.from({ length: 3000 }, (_, i) => ({ id: i, name: `Spiller ${i} æøå "😀"`, v: i / 7, a: [i, { b: '}]' }] })), meta: { a: 1, s: 'x\\' } };
    same(await parseJsonBlob(new Blob(await gzipChunks(jsonChunks(big)))), big);
    same(await parseJsonBlob(new Blob([JSON.stringify(big)])), big);
  });
  it('arbejderens buffer: flere bidder, delt UTF-8 og en afkortet gzip', async () => {
    const text = '{"x":"' + 'a'.repeat(65529) + '😀","values":[' +
      Array.from({ length: 16000 }, () => rnd()).join(',') + ']}';
    const expected = JSON.parse(text);
    const raw = new TextEncoder().encode(text).buffer;
    const gz = gzConcat(await gzipTextBytes(text));
    expect(gz.byteLength).toBeGreaterThan(65536);
    for (const data of [raw, gz]) {
      const before = data.slice(0), progress = vi.fn();
      same(await parseJsonBlob(data, 2, progress), expected);
      expect(progress).toHaveBeenLastCalledWith(1);
      expect(data).toEqual(before);
    }
    await expect(parseJsonBlob(gz.slice(0, -8))).rejects.toThrow();
  });
});
