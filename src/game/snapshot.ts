// (De)serialisering af hele spiltilstanden som gzip-komprimeret JSON
import { stash } from './humans';
import { rng } from './rng';
import { beat } from './beat';
import { packCarry } from './state';
import type { GameState } from './types';

// (17/11) tallene gemmes uden afrunding: med 2 decimaler (før) spillede et gemt og indlæst spil ikke videre som det samme spil (egenskaberne,
// moralen, lønnen, værdien, saldoen … er kommatal i originalens beregninger) – scripts/save-diff.ts: +19 % gzip

/** (iPhone 24/11 "SavePhaseError phase=buffer … NotReadableError The I/O read operation failed") Gzip-uddata samles som Uint8Array-bidder i
 *  sidens egen hukommelse – ikke som Blob (Response(stream).blob()): en Blob i WebKit lever i netværksprocessen/en midlertidig fil, som iOS kan
 *  smide væk, mens appen ligger i baggrunden, så den ikke kan læses igen (og genforsøget læste den samme døde Blob). */
export type GzBytes = Uint8Array<ArrayBuffer>[];
export const gzSize = (p: GzBytes) => p.reduce((n, b) => n + b.byteLength, 0);
/** ét sammenhængende ArrayBuffer (til overdragelse som Transferable) */
export function gzConcat(p: GzBytes): ArrayBuffer {
  const out = new Uint8Array(gzSize(p));
  let o = 0;
  for (const b of p) { out.set(b, o); o += b.byteLength; }
  return out.buffer;
}
const READ_STALL_MS = 60_000;

/** Gzip læser og skriver samtidig. Når begge sider står stille, må hverken
 * den ventende skrivning eller lukningen holde gemmekøen låst. */
async function compress(feed: (write: (bytes: Uint8Array<ArrayBuffer>) => Promise<void>) => Promise<void>): Promise<GzBytes> {
  const cs = new CompressionStream('gzip');
  const rd = cs.readable.getReader(), w = cs.writable.getWriter();
  const parts: GzBytes = [];
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;
  let timeout!: () => void;
  const stalled = new Promise<never>((_, reject) => { timeout = () => reject(new Error(`gzip: stalled ${READ_STALL_MS} ms`)); });
  const reset = () => {
    clearTimeout(timer);
    timer = setTimeout(timeout, READ_STALL_MS);
  };
  const drain = async () => {
    for (;;) {
      const { done, value } = await rd.read();
      if (done || stopped) return;
      if (value.byteLength) { parts.push(value); reset(); }
    }
  };
  const send = async () => {
    await feed(async bytes => {
      if (stopped) throw new SaveAbortedError();
      await w.write(bytes);
      if (stopped) throw new SaveAbortedError();
      reset();
    });
    if (!stopped) await w.close();
  };
  try {
    reset();
    await Promise.race([Promise.all([drain(), send()]), stalled]);
    return parts;
  } catch (e) {
    stopped = true;
    void rd.cancel(e).catch(() => {});
    void w.abort(e).catch(() => {});
    throw e;
  } finally { clearTimeout(timer); }
}

export async function gzipText(text: string): Promise<Blob> {
  return new Blob(await gzipTextBytes(text));
}
/** (26/11) giv siden luft mellem bidderne: Chromium komprimerer (CompressionStream) i hovedtråden, så ét gem af et sent spil (~80 MB JSON) stod
 *  som ét ~700 ms langt stop (menuerne reagerede først bagefter) – nu ~8 ms ad gangen med tid til klik og tegning imellem (kun i en side) */
const yieldUi = (): Promise<void> => (typeof window === 'undefined' ? Promise.resolve() : new Promise<void>((r) => { setTimeout(r, 0); }));
export async function gzipTextBytes(text: string): Promise<GzBytes> {
  const enc = new TextEncoder();
  // 1 M tegn ad gangen (ikke midt i et surrogatpar) – samme bytes som hele teksten kodet på én gang
  const STEP = 1 << 20;
  const end = (o: number) => { let e = Math.min(text.length, o + STEP); if (e < text.length) { const c = text.charCodeAt(e - 1); if (c >= 0xd800 && c <= 0xdbff) e++; } return e; };
  if (typeof CompressionStream === 'undefined') return [enc.encode(text)];
  return compress(async write => {
    for (let o = 0; o < text.length;) {
      const e = end(o);
      await write(enc.encode(text.slice(o, e)));
      o = e;
      if (o < text.length) await yieldUi();
    }
  });
}

/** (hukommelse, iPhone 24/11) Præcis samme tekst som JSON.stringify(v), men i bidder: almindelige objekter/arrays i op til `depth` niveauer skrives
 *  felt for felt, så hele spillets JSON-tekst (~100 MB+, i WebKit ofte UTF-16) aldrig findes som én streng (spilstartens arbejder: toppen ved pakningen). */
export function* jsonChunks(v: unknown, depth = 2): Generator<string> {
  const plain = (x: unknown): x is object => {
    if (typeof x !== 'object' || x === null || typeof (x as { toJSON?: unknown }).toJSON === 'function') return false;
    if (Array.isArray(x)) return true;
    const p = Object.getPrototypeOf(x);
    return p === Object.prototype || p === null;
  };
  if (depth <= 0 || !plain(v)) { const t = JSON.stringify(v); if (t !== undefined) yield t; return; }
  if (Array.isArray(v)) {
    yield '[';
    for (let i = 0; i < v.length; i++) {
      if (i) yield ',';
      const x = v[i];
      if (plain(x)) yield* jsonChunks(x, depth - 1); else yield JSON.stringify(x) ?? 'null';
    }
    yield ']';
    return;
  }
  yield '{';
  let first = true;
  for (const k of Object.keys(v)) {
    const x = (v as Record<string, unknown>)[k];
    if (plain(x)) { yield `${first ? '' : ','}${JSON.stringify(k)}:`; first = false; yield* jsonChunks(x, depth - 1); continue; }
    const t = JSON.stringify(x);
    if (t === undefined) continue;
    yield `${first ? '' : ','}${JSON.stringify(k)}:${t}`; first = false;
  }
  yield '}';
}

/** gzip af tekstbidder (jsonChunks) – bytes skrives til komprimeringen i portioner på ~1 MB; uddata som Uint8Array-bidder (GzBytes).
 *  `abort` (dagens arbejders gem, ui/dayWorker.ts): spørges før hver portion – true afbryder med SaveAbortedError */
export class SaveAbortedError extends Error { constructor() { super('save aborted'); this.name = 'SaveAbortedError'; } }
/** en ny opgave (ikke kun mikroopgaver) mellem portionerne, så arbejderens næste besked (ny kørsel) kan nå frem og afbryde – uden setTimeouts 4 ms-gulv */
const yieldTask = (): Promise<void> => (typeof MessageChannel === 'undefined' ? new Promise<void>((r) => { setTimeout(r, 0); }) : new Promise<void>((r) => {
  const ch = new MessageChannel();
  ch.port1.onmessage = () => { ch.port1.close(); r(); };
  ch.port2.postMessage(0);
}));
export async function gzipChunks(chunks: Iterable<string>, abort?: () => boolean): Promise<GzBytes> {
  const enc = new TextEncoder();
  if (typeof CompressionStream === 'undefined') return [...chunks].map((c) => enc.encode(c));
  return compress(async write => {
    let buf: string[] = [], n = 0;
    for (const c of chunks) {
      buf.push(c); n += c.length;
      if (n >= 1 << 20) { beat(); if (abort) { await yieldTask(); if (abort()) throw new SaveAbortedError(); } await write(enc.encode(buf.join(''))); buf = []; n = 0; }
    }
    if (buf.length) await write(enc.encode(buf.join('')));
  });
}

/** (hukommelse, Android/Safari 26/11 "NewGameInterrupted … step unpack") Samme værdi som JSON.parse(tekst), men teksten fødes i bidder: beholdere
 *  (objekter/arrays) i de øverste `depth` niveauer bygges her felt for felt, og hver værdi dybere nede (en spiller, en klub, en kamp …) tolkes for
 *  sig med JSON.parse – hele teksten (~100 MB+ med Maximum) findes aldrig på én gang ved siden af objekterne. Felternes rækkefølge og værdierne er
 *  præcis som JSON.parse's (tests/jsonStream.test.ts). Ugyldig JSON giver SyntaxError som JSON.parse. */
export class JsonStreamParser {
  // st: 0 værdi · 1 nøgle eller '}' · 2 nøgle · 3 ':' · 4 ',' eller slut · 5 værdi eller ']' · 6 færdig
  private stack: { v: unknown[] | Record<string, unknown>; arr: boolean; key: string }[] = [];
  private st = 0;
  private root: unknown = undefined;
  // optagelse af én værdi/nøgle: bidderne indtil værdien slutter (kind 1 streng, 2 beholder, 3 tal/literal)
  private cap: string[] = [];
  private kind = 0;
  private isKey = false;
  private nest = 0;
  private inStr = false;
  private esc = false;
  private depth: number;
  constructor(depth = 2) { this.depth = depth; }

  private attach(x: unknown): void {
    const f = this.stack[this.stack.length - 1];
    if (!f) { this.root = x; this.st = 6; return; }
    if (f.arr) (f.v as unknown[]).push(x);
    else if (f.key === '__proto__') Object.defineProperty(f.v, f.key, { value: x, writable: true, enumerable: true, configurable: true });
    else (f.v as Record<string, unknown>)[f.key] = x;
    this.st = 4;
  }
  private done(): void {
    const t = this.cap.length === 1 ? this.cap[0] : this.cap.join('');
    this.cap = [];
    const k = this.kind;
    this.kind = 0;
    const x = k === 3 ? (t === 'true' ? true : t === 'false' ? false : t === 'null' ? null : JSON.parse(t)) : JSON.parse(t);
    if (this.isKey) { if (typeof x !== 'string') throw new SyntaxError('JSON: key is not a string'); this.stack[this.stack.length - 1].key = x; this.st = 3; return; }
    this.attach(x);
  }
  private static STR = /["\\]/g;
  private static NEST = /["\\{}[\]]/g;
  private static PRIM = /[,\]}\s]/g;
  /** fortsætter optagelsen: bidden s fra `start` (søgningen fra `i`) – returnerer positionen efter værdien eller -1 (bidden er brugt op) */
  private capture(s: string, start: number, i: number): number {
    if (this.esc) { this.esc = false; i++; }
    if (this.kind === 3) {
      const re = JsonStreamParser.PRIM; re.lastIndex = i;
      const m = re.exec(s);
      if (!m) { this.cap.push(start ? s.slice(start) : s); return -1; }
      this.cap.push(s.slice(start, m.index)); this.done(); return m.index;
    }
    for (;;) {
      const re = this.inStr ? JsonStreamParser.STR : JsonStreamParser.NEST;
      re.lastIndex = i;
      const m = re.exec(s);
      if (!m) { this.cap.push(start ? s.slice(start) : s); return -1; }
      const j = m.index, c = s.charCodeAt(j);
      i = j + 1;
      if (c === 92) { if (i >= s.length) { this.esc = true; this.cap.push(start ? s.slice(start) : s); return -1; } i++; continue; } // \
      if (c === 34) { // "
        this.inStr = !this.inStr;
        if (!this.inStr && this.kind === 1) { this.cap.push(s.slice(start, i)); this.done(); return i; }
        continue;
      }
      if (c === 123 || c === 91) this.nest++;
      else if (--this.nest === 0) { this.cap.push(s.slice(start, i)); this.done(); return i; }
    }
  }
  private begin(s: string, i: number, c: number, key: boolean): number {
    this.isKey = key;
    this.nest = 0;
    this.cap = [];
    if (c === 34) { this.kind = 1; this.inStr = true; return this.capture(s, i, i + 1); }
    this.inStr = false;
    this.kind = c === 123 || c === 91 ? 2 : 3;
    return this.capture(s, i, i);
  }
  feed(s: string): void {
    let i = 0;
    const n = s.length;
    if (this.kind) { i = this.capture(s, 0, 0); if (i < 0) return; }
    while (i < n) {
      const c = s.charCodeAt(i);
      if (c === 32 || c === 10 || c === 13 || c === 9) { i++; continue; }
      const st = this.st;
      if (st === 0 || st === 5) {
        if (st === 5 && c === 93) { this.pop(); i++; continue; }
        if ((c === 123 || c === 91) && this.stack.length < this.depth) {
          const v = c === 91 ? [] : {};
          this.attach(v);
          this.stack.push({ v, arr: c === 91, key: '' });
          this.st = c === 91 ? 5 : 1;
          i++; continue;
        }
        i = this.begin(s, i, c, false); if (i < 0) return; continue;
      }
      if (st === 1 || st === 2) {
        if (st === 1 && c === 125) { this.pop(); i++; continue; }
        if (c !== 34) throw new SyntaxError(`JSON: expected key, got '${s[i]}'`);
        i = this.begin(s, i, c, true); if (i < 0) return; continue;
      }
      if (st === 3) { if (c !== 58) throw new SyntaxError(`JSON: expected ':', got '${s[i]}'`); this.st = 0; i++; continue; }
      if (st === 4) {
        const f = this.stack[this.stack.length - 1];
        if (c === 44) { this.st = f.arr ? 0 : 2; i++; continue; }
        if (c === (f.arr ? 93 : 125)) { this.pop(); i++; continue; }
        throw new SyntaxError(`JSON: unexpected '${s[i]}'`);
      }
      throw new SyntaxError('JSON: unexpected data after end');
    }
  }
  private pop(): void { this.stack.pop(); this.st = this.stack.length ? 4 : 6; }
  end(): unknown {
    if (this.kind === 3 && !this.isKey && this.stack.length === 0) this.done();
    if (this.st !== 6 || this.kind) throw new SyntaxError('JSON: unexpected end of data');
    return this.root;
  }
}

// Også signaturen læses fra en Blob, inden der er en stream at afbryde.
function readWithLimit<T>(pending: Promise<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const tm = setTimeout(() => reject(new Error(`parseJsonBlob: read stalled ${READ_STALL_MS} ms`)), READ_STALL_MS);
    pending.then(r => { clearTimeout(tm); resolve(r); }, e => { clearTimeout(tm); reject(e); });
  });
}
export async function readBlobBytes(blob: Blob) {
  return new Uint8Array(await readWithLimit(blob.arrayBuffer()));
}
// Spilstartens arbejder har allerede overført hele bufferen. Læs små udsnit
// direkte, så WebKit ikke skal læse en midlertidig Blob tilbage fra lageret.
function byteStream(bytes: Uint8Array) {
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      if (offset === bytes.length) { controller.close(); return; }
      const chunk = bytes.subarray(offset, offset + 65536);
      offset += chunk.length;
      controller.enqueue(chunk);
    },
  });
}

// Samme stilstandsvagt for indlæsning og listen over ældre gem. Hver
// modtaget bid giver ny tid, også når hele udpakningen tager over et minut.
async function readTextChunks(source: Blob | ArrayBuffer, feed: (text: string) => void, onRead?: (frac: number) => void) {
  const data = source instanceof ArrayBuffer ? new Uint8Array(source) : source;
  const head = data instanceof Uint8Array ? data : await readBlobBytes(data.slice(0, 2));
  const gz = head[0] === 0x1f && head[1] === 0x8b;
  // Gzip gemmer det udpakkede antal bytes sidst (ISIZE). Kun et vink til
  // bjælken: hverken læsning, validering eller allokering afhænger af det.
  const size = data instanceof Uint8Array ? data.byteLength : data.size;
  let total = gz ? 0 : size, bytes = 0, last = performance.now();
  if (gz && onRead) {
    if (source instanceof ArrayBuffer) {
      if (size >= 4) total = new DataView(source).getUint32(size - 4, true);
    } else void source.slice(-4).arrayBuffer().then(b => { total = new DataView(b).getUint32(0, true); }).catch(() => {});
  }
  let stream: ReadableStream<Uint8Array> = data instanceof Uint8Array ? byteStream(data) : data.stream();
  if (gz) stream = stream.pipeThrough(new DecompressionStream('gzip') as unknown as ReadableWritablePair<Uint8Array, Uint8Array>);
  const dec = new TextDecoder();
  const rd = stream.getReader();
  try {
    for (;;) {
      const { done, value } = await readWithLimit(rd.read());
      if (done) break;
      beat();
      const t = dec.decode(value, { stream: true });
      if (t) feed(t);
      if (onRead) {
        bytes += value.byteLength;
        if (total && performance.now() - last >= 80) {
          onRead(Math.min(0.99, bytes / total));
          await yieldUi();
          last = performance.now();
        }
      }
    }
  } catch (e) { void rd.cancel(e).catch(() => {}); throw e; }
  const t = dec.decode();
  if (t) feed(t);
}

/** Gzip-JSON eller ren JSON fra fil eller arbejder, kun én bid tekst ad gangen. */
export async function parseJsonBlob(source: Blob | ArrayBuffer, depth = 2, onRead?: (frac: number) => void): Promise<unknown> {
  const p = new JsonStreamParser(depth);
  await readTextChunks(source, t => p.feed(t), onRead);
  const parsed = p.end();
  onRead?.(1);
  return parsed;
}

export async function gunzipText(blob: Blob): Promise<string> {
  let text = '';
  await readTextChunks(blob, t => { text += t; });
  return text;
}

/** `streamed` (kun spilstartens arbejder, hvor intet andet ændrer spillet undervejs): teksten skrives i bidder mellem await – i hovedtråden kunne
 *  spillet ellers ændre sig midt i et gem, så dér er tolkningen ét synkront øjebliksbillede som før */
export async function serializeBytes(g: GameState, streamed = false, abort?: () => boolean): Promise<GzBytes> {
  g.rng = rng.state;
  stash(g);
  // modulernes tilstand (carry.ts) følger med det aktive spil, så det indlæste spil fortsætter præcis som dette
  packCarry(g);
  // (24/11) i bidder (samme tekst som JSON.stringify) – hele teksten findes aldrig som én streng
  try { return streamed ? await gzipChunks(jsonChunks(g), abort) : await gzipTextBytes(JSON.stringify(g)); } finally { delete g.cmCarry; }
}
export async function serializeState(g: GameState, streamed = false): Promise<Blob> {
  return new Blob(await serializeBytes(g, streamed));
}

/** (23/11) nyt spil fra spilstartens arbejder som gzip-bytes (ui/newGameWorker.ts): som den strukturerede kopi før – hovedtråden fortsatte med
 *  spillets egen g.rng (setGame), ikke arbejderens talrække – så g.rng skrives ikke om (scripts/newgame-phases-check.ts … json=1: ENS) */
export async function serializeNewGame(g: GameState): Promise<GzBytes> {
  const keep = rng.state;
  rng.state = g.rng;
  try { return await serializeBytes(g, true); } finally { rng.state = keep; }
}

/** (26/11) strømmende (parseJsonBlob): samme spil som JSON.parse(gunzipText(blob)), men hele teksten ligger aldrig i hukommelsen ved siden af
 *  objekterne – hovedtrådens top ved udpakningen af et nyt spil (Maximum) faldt fra ~354 til ~144 MB over udgangspunktet (spillet selv ~127 MB) */
export async function deserializeState(source: Blob | ArrayBuffer, onRead?: (frac: number) => void): Promise<GameState> {
  return ensureOptions(await parseJsonBlob(source, 2, onRead) as GameState);
}

/** et øjebliksbillede/gemt spil uden `options` (beskadiget eller meget gammelt) må ikke vælte skærmene (`options.mode` på undefined): udfyld som et gammelt udvidet spil */
export function ensureOptions(g: GameState): GameState {
  if (g && typeof g === 'object' && !g.options) g.options = { masking: false, autosave: true, matchSpeed: 650, fullCommentary: true, rules: 'modern' } as GameState['options'];
  return g;
}
