// Læser funktionsoptagerens .fnt-filer (scripts/fntrace/fn_trace.c, docs/FNREPLAY.md) og genskaber oraklets hukommelse kald for kald.
//   for (const c of readCalls(fil)) …   – hvert optaget kald (indgang + udgang + tilfældige tal + børn), i udgangsrækkefølge;
//   kaldets `mem` er oraklets hukommelse ved INDGANGEN (kun for mem-funktioner og kald inden i dem – se `memExact`), `post` efter udgangen.
import { closeSync, openSync, readSync, statSync } from 'node:fs';
import { SparseMem } from '../../src/game/cmMem';

export interface FnRand { ret: number; n: number; r: number }
export interface FnCall {
  adr: number; seq: number; depth: number;
  /** dag i året (0 = 1/1), år, tidspunkt [0xae2c88] og ISO-datoen */
  day: number; year: number; slice: number; iso: string;
  ret: number; ecx: number; esp: number; args: number[]; stkIn: Uint8Array;
  eax: number; edx: number; st0: number; stkOut: Uint8Array;
  /** tilfældige tal 0x90cfc0 i kaldet (også i børnene), i rækkefølge */
  rands: FnRand[];
  /** optagne kald direkte inden i dette */
  kids: FnCall[];
  parent: FnCall | null;
  /** hukommelsen ved indgangen: kopi-på-skriv over oraklets tilstand (skriv gerne i den); null uden optaget hukommelse */
  mem: SparseMem | null;
  /** true: hukommelsen er præcis ved indgangen (mem-funktion); false: forælderens indgang (børnenes egne skrivninger før dette kald mangler) */
  memExact: boolean;
  /** de bytes, oraklet ændrede under kaldet (kun mem-funktioner): [adresse, bytes] */
  writes: [number, Uint8Array][] | null;
}

const doyIso = (day: number, year: number) => new Date(Date.UTC(year, 0, 1 + day)).toISOString().slice(0, 10);

/** kopi-på-skriv over `base` (læsninger går igennem, en skrivning kopierer siden først) */
export function overlay(base: SparseMem): SparseMem {
  return new SparseMem((pg, mem) => {
    // (readPage går gennem alle lag: base kan selv være en kopi-på-skriv)
    mem.page(pg, false)!.set(base.readPage(pg * 0x1000));
  }, base);
}

class Rd {
  private fd: number; private buf = Buffer.alloc(1 << 24); private len = 0; private pos = 0; private fileOff = 0; readonly size: number;
  constructor(path: string) { this.fd = openSync(path, 'r'); this.size = statSync(path).size; }
  close() { closeSync(this.fd); }
  private need(n: number): boolean {
    if (this.len - this.pos >= n) return true;
    const rest = this.buf.subarray(this.pos, this.len);
    if (n > this.buf.length) { const nb = Buffer.alloc(Math.max(n, this.buf.length * 2)); rest.copy(nb); this.buf = nb; } else rest.copy(this.buf);
    this.len = rest.length; this.pos = 0;
    while (this.len < n) {
      const k = readSync(this.fd, this.buf, this.len, this.buf.length - this.len, this.fileOff);
      if (k <= 0) return false;
      this.len += k; this.fileOff += k;
    }
    return true;
  }
  eof(): boolean { return !this.need(1); }
  u8() { this.need(1); return this.buf[this.pos++]; }
  u16() { this.need(2); const v = this.buf.readUInt16LE(this.pos); this.pos += 2; return v; }
  s16() { this.need(2); const v = this.buf.readInt16LE(this.pos); this.pos += 2; return v; }
  u32() { this.need(4); const v = this.buf.readUInt32LE(this.pos); this.pos += 4; return v; }
  s32() { this.need(4); const v = this.buf.readInt32LE(this.pos); this.pos += 4; return v; }
  f64() { this.need(8); const v = this.buf.readDoubleLE(this.pos); this.pos += 8; return v; }
  bytes(n: number): Uint8Array { this.need(n); const b = Uint8Array.from(this.buf.subarray(this.pos, this.pos + n)); this.pos += n; return b; }
  /** n bytes direkte ind i hukommelsen */
  into(m: PageStore, a: number, n: number, keep?: [number, Uint8Array][]): void {
    let i = 0;
    while (i < n) {
      const k = Math.min(n - i, 1 << 20);
      this.need(k);
      const src = this.buf.subarray(this.pos, this.pos + k);
      if (keep) keep.push([a + i, Uint8Array.from(src)]);
      let j = 0;
      while (j < k) {
        const addr = (a + i + j) >>> 0, off = addr & 0xfff, len = Math.min(0x1000 - off, k - j);
        m.page(addr >>> 12).set(src.subarray(j, j + len), off);
        j += len;
      }
      this.pos += k; i += k;
    }
  }
}

export interface ReadOpts {
  /** kun kald af disse funktioner (og deres forfædre/børn følger med som struktur) – tom = alle */
  fns?: Set<number>;
  from?: string; to?: string;
}

/** Alle optagne kald i udgangsrækkefølge (et barn før sin forælder). Hukommelsen genskabes løbende; hvert kalds `mem` er en kopi-på-skriv. */
export function* readCalls(path: string, opts: ReadOpts = {}): Generator<FnCall> {
  const r = new Rd(path);
  const magic = String.fromCharCode(r.u8(), r.u8(), r.u8(), r.u8());
  if (magic !== 'FNT1') throw new Error(`${path}: ikke en FNT1-fil`);
  const state = new PageStore();
  let haveMem = false;
  /** billedet siden sidste 'M' (deles af de lette kald uden forælder) */
  let snap: SparseMem | null = null;
  /** kaldets hukommelse dovent: først når nogen læser c.mem */
  const lazyMem = (c: FnCall, mk: () => SparseMem) => {
    let v: SparseMem | null = null;
    Object.defineProperty(c, 'mem', { get: () => (v ??= mk()), set: (x) => { v = x; }, enumerable: true, configurable: true });
  };
  const stack: FnCall[] = [];
  let last: { call: FnCall; at: 'E' | 'X' } | null = null;
  try {
    while (!r.eof()) {
      const t = String.fromCharCode(r.u8());
      // et færdigt topkald gives videre, når dets 'M' (skrivningerne) er læst
      if (t !== 'M') while (emitPending.length) yield* emitTree(emitPending.shift()!, opts);
      if (t === 'E') {
        const adr = r.u32(), seq = r.u32(), depth = r.u16(), day = r.s16(), year = r.s16(), slice = r.u8();
        const ret = r.u32(), ecx = r.u32(), esp = r.u32();
        const args: number[] = []; for (let k = 0; k < 8; k++) args.push(r.s32());
        const stkIn = r.bytes(r.u16());
        const parent = stack[stack.length - 1] ?? null;
        const c: FnCall = { adr, seq, depth, day, year, slice, iso: doyIso(day, year), ret, ecx, esp, args, stkIn, eax: 0, edx: 0, st0: 0,
          stkOut: new Uint8Array(0), rands: [], kids: [], parent, mem: null, memExact: false, writes: null };
        if (haveMem) {
          if (parent) lazyMem(c, () => overlay(parent.mem!));
          else { const sn = (snap ??= state.snapshot()); lazyMem(c, () => overlay(sn)); }
        }
        stack.push(c); last = { call: c, at: 'E' };
      } else if (t === 'R') {
        const x = { ret: r.u32(), n: r.s32(), r: r.s32() };
        for (const c of stack) c.rands.push(x);
      } else if (t === 'X') {
        const adr = r.u32(), seq = r.u32(), eax = r.u32() | 0, edx = r.u32() | 0, st0 = r.f64(), stkOut = r.bytes(r.u16());
        const c = stack.pop();
        if (!c || c.adr !== adr || c.seq !== seq) throw new Error(`udgang uden indgang: 0x${adr.toString(16)} #${seq}`);
        c.eax = eax; c.edx = edx; c.st0 = st0; c.stkOut = stkOut;
        if (c.parent) c.parent.kids.push(c);
        last = { call: c, at: 'X' };
        if (!c.parent) emitPending.push(c);
      } else if (t === 'M') {
        const keep: [number, Uint8Array][] | undefined = last?.at === 'X' ? [] : undefined;
        for (;;) {
          const a = r.u32(), n = r.u32();
          if (!a && !n) break;
          r.into(state, a, n, keep);
        }
        haveMem = true;
        snap = null;
        if (last?.at === 'E') { const sn = state.snapshot(); last.call.mem = overlay(sn); last.call.memExact = true; }
        else if (last?.at === 'X') last.call.writes = keep!;
      } else throw new Error(`ukendt post '${t}'`);
    }
    while (emitPending.length) yield* emitTree(emitPending.shift()!, opts);
  } finally { r.close(); }
}
const emitPending: FnCall[] = [];
function* emitTree(c: FnCall, opts: ReadOpts): Generator<FnCall> {
  for (const k of c.kids) yield* emitTree(k, opts);
  if (opts.fns?.size && !opts.fns.has(c.adr)) return;
  if (opts.from && c.iso < opts.from) return;
  if (opts.to && c.iso > opts.to) return;
  yield c;
}

/** oraklets løbende hukommelse i sider; et billede (snapshot) deler siderne, og en senere skrivning kopierer siden først */
class PageStore {
  private pages = new Map<number, Uint8Array>();
  private owned = new Set<number>();
  page(p: number): Uint8Array {
    let b = this.pages.get(p);
    if (b && this.owned.has(p)) return b;
    b = b ? Uint8Array.from(b) : new Uint8Array(0x1000);
    this.pages.set(p, b); this.owned.add(p);
    return b;
  }
  snapshot(): SparseMem {
    const m = new SparseMem();
    const nums = Int32Array.from(this.pages.keys()), data = [...this.pages.values()];
    m.importPages({ nums, data });
    this.owned.clear();
    return m;
  }
}

/** navn på en person/klub i oraklets hukommelse (staff +4/+8 → fornavn/efternavn, klub +4) */
export function cstr(m: { u8(a: number): number; u32(a: number): number }, a: number, n = 60): string {
  let s = '';
  if (!a) return s;
  for (let i = 0; i < n; i++) { const ch = m.u8(a + i); if (!ch) break; s += String.fromCharCode(ch); }
  return s.trim();
}
