// Strukturkort over originalens bunke (recomp_rt/heap.c) til byte-sammenligningen (scripts/exact-day.ts).
//
// Bunken i oraklets dagsbillede er ét segment fra RT_HEAP_BASE 0x70000000 til heap_top. Hver blok har en 16-byte header FØR sig:
// [størrelse, room, tilstand, 0], tilstand 'USED' 0x55534544 eller 'FREE' 0x46524545, næste header ved blok + room (heap.c list_alloc/
// list_free/large_insert – også sammenlagte frie spænd har en header). Frie blokke er skrald (små: første dword = frilistens kæde).
//
// Typer: (1) databasens tabeller fra include/database.h (pointer [0xae23xx], antal [0xae23xx-0x58], postlængde, felter fra structen);
// (2) kendte rækker fra cm-day-lockstep.ts (kontrakter [[0xae1050]] à 80, personrækker [0xae2d0c] à 79); (3) ellers navngives blokken
// efter den, der peger på den: et .data-dword ([0xADR]) eller en navngiven blok (forælder+0xoff / forælder→*). Felt = offset i posten
// (kendt længde) eller i blokken.
import { readFileSync, existsSync } from 'node:fs';
import { homedir } from 'node:os';

export const HEAP_BASE = 0x70000000;
const HDR = 16, USED = 0x55534544, FREE = 0x46524545;

export type Blk = { a: number; sz: number; room: number; used: boolean };

/** Gennemløb bunkens headere. buf = segmentet fra HEAP_BASE. */
export function walkHeap(buf: Buffer): Blk[] {
  const out: Blk[] = [];
  let h = 0;
  while (h + HDR <= buf.length) {
    const sz = buf.readUInt32LE(h), room = buf.readUInt32LE(h + 4), st = buf.readUInt32LE(h + 8);
    if ((st !== USED && st !== FREE) || !room || room & 15) throw new Error(`bunken: ugyldig header ved 0x${(HEAP_BASE + h).toString(16)}`);
    out.push({ a: HEAP_BASE + h + HDR, sz, room, used: st === USED });
    h += HDR + room;
  }
  return out;
}

/** Blokken, der indeholder adressen (header medregnet), eller null. */
export function blockAt(bs: Blk[], ad: number): Blk | null {
  let lo = 0, hi = bs.length - 1;
  if (hi < 0 || ad < bs[0].a - HDR) return null;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bs[m].a - HDR <= ad) lo = m; else hi = m - 1; }
  const b = bs[lo];
  return ad < b.a + b.room ? b : null;
}

// ---------------------------------------------------------------- structfelter fra database.h
type Field = { off: number; size: number; name: string };
const CT: Record<string, number> = { s8: 1, u8: 1, char: 1, s16: 2, u16: 2, s32: 4, u32: 4, cm_date_t: 8 };
function parseStructs(): Map<string, Field[]> {
  const out = new Map<string, Field[]>();
  const f = `${homedir()}/cm0102-engine/.bosman-repo/include/database.h`;
  if (!existsSync(f)) return out;
  let cur: Field[] | null = null;
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const s = /^struct (\w+) \{/.exec(line); if (s) { out.set(s[1], (cur = [])); continue; }
    if (/^\};/.test(line)) { cur = null; continue; }
    if (!cur) continue;
    const m = /^\s+(\w+)\s+(\*?)(\w+)(?:\[(\d+)\])?;\s*\/\*\s*\+0x([0-9a-f]+)/i.exec(line);
    if (!m) continue;
    const el = m[2] ? 4 : (CT[m[1]] ?? 4), n = m[4] ? +m[4] : 1;
    cur.push({ off: parseInt(m[5], 16), size: el * n, name: n > 1 ? `${m[3]}[]` : m[3] });
  }
  return out;
}
const STRUCTS = parseStructs();
/** Navne fra projektets egne noter, hvor database.h kun har unknown_xx (personen: STAFF_F i exact-day). */
const EXTRA: Record<string, Record<number, string>> = {
  staff: { 0x18: 'age', 0x46: 'contract_end', 0x4e: 'i4e(trstatus)', 0x5b: 'b5b(prof)' },
  contract: {},
  row79: {},
};

export type RType = { name: string; struct?: string; stride: number; f?: Record<number, string> };
/** Feltnavn for offset i en post af typen. */
export function fieldName(t: RType, off: number): string {
  // et felt = hele feltet (alle dets bytes samles): t.f (start → navn, feltet går til næste start), ellers structen fra database.h
  const ex = { ...EXTRA[t.struct ?? ''], ...t.f };
  const ks = Object.keys(ex).map(Number).sort((x, y) => x - y);
  const fs = t.struct ? STRUCTS.get(t.struct) : undefined;
  const hit = fs?.find((f) => off >= f.off && off < f.off + f.size);
  let k = -1; for (const x of ks) if (x <= off) k = x;
  const nextK = ks.find((x) => x > k) ?? t.stride;
  if (k >= 0 && off < nextK && (!hit || hit.off <= k || ex[off] !== undefined)) return `+0x${k.toString(16)} ${ex[k]}`;
  if (hit) return `+0x${hit.off.toString(16)} ${hit.name}`;
  return `+0x${off.toString(16)}`;
}

// databasens tabeller: [pointer, antal, postlængde, struct]
const DB: [string, number, number, number, string][] = [
  ['klub', 0xae23b4, 0xae235c, 0x245, 'club'], ['landshold', 0xae23b8, 0xae2360, 0x245, 'club'],
  ['farve', 0xae23ec, 0xae2394, 58, 'colour'], ['kontinent', 0xae23a4, 0xae234c, 198, 'continent'],
  ['nation', 0xae23a8, 0xae2350, 290, 'nation'], ['dommer', 0xae23e8, 0xae2390, 43, 'official'],
  ['stadion', 0xae23b0, 0xae2358, 78, 'stadium'], ['person', 0xae23bc, 0xae2364, 0x6e, 'staff'],
  ['ikke-spiller', 0xae23c0, 0xae2368, 68, 'non_player'], ['spiller', 0xae23c4, 0xae236c, 70, 'player'],
  ['stabsturnering', 0xae23e0, 0xae2388, 101, 'staff_comp'], ['klubturnering', 0xae23d0, 0xae2378, 107, 'club_comp'],
  ['landsturnering', 0xae23d8, 0xae2380, 107, 'club_comp'], ['fornavn', 0xae23f0, 0xae2398, 60, 'db_name'],
  ['efternavn', 0xae23f4, 0xae239c, 60, 'db_name'], ['kaldenavn', 0xae23f8, 0xae23a0, 60, 'db_name'],
  ['stabshistorik', 0xae23cc, 0xae2374, 17, 'staff_history'], ['stabsturn.historik', 0xae23e4, 0xae238c, 58, 'staff_comp_history'],
  ['turn.historik', 0xae23d4, 0xae237c, 26, 'comp_history'], ['landsturn.historik', 0xae23dc, 0xae2384, 26, 'comp_history'],
  ['by', 0xae23ac, 0xae2354, 56, 'city'], ['præferencer', 0xae23c8, 0xae2370, 52, 'preferences'],
];

/** Globale navne fra Bosman-repoets data-map (globals.tsv: adresse → navn). */
function loadGlobals(): Map<number, string> {
  const out = new Map<number, string>();
  for (const d of ['.bosman-ct', '.bosman-fn']) {
    const f = `${homedir()}/cm0102-engine/${d}/docs/research/data-map/globals.tsv`;
    if (!existsSync(f)) continue;
    for (const l of readFileSync(f, 'utf8').split('\n').slice(1)) { const c = l.split('\t'); if (c[3]) out.set(parseInt(c[0], 16), c[3]); }
    break;
  }
  return out;
}
const GLOBALS = loadGlobals();

/** Kendte objekter uden for databasen (noterne: 83cb40-squad-plan.md, cmShortlistGame.ts, cm-day-lockstep.ts): [navn, adresser(m), postlængde, felter]. */
const SL = { 0: 'staff-id', 4: 'n', 8: 'værdi' };
const KNOWN: [string, (m: Mem) => number[], number, Record<number, string>?][] = [
  ['Shortlist_Manager', (m) => [m.u32(m.u32(0xde1f54) + 0x856)], 0, { 0xc: 'kapacitet', 0x10: 'par', 0x14: 'par2', 0xd8: 'kap2', 0xdc: 'klubtabel*' }],
  ['ønskeliste A (pos)', (m) => { const sl = m.u32(m.u32(0xde1f54) + 0x856); return [...Array(16).keys()].map((p) => m.u32(sl + 0x18 + 4 * p)); }, 12, SL],
  ['ønskeliste B (pos)', (m) => { const sl = m.u32(m.u32(0xde1f54) + 0x856); return [...Array(16).keys()].map((p) => m.u32(sl + 0x58 + 4 * p)); }, 12, SL],
  ['trupplan klubtabel', (m) => [m.u32(m.u32(m.u32(0xde1f54) + 0x856) + 0xdc)], 9, { 0: 'pladser*', 4: 'tilstand', 5: 'b5', 6: 'b6', 7: 'formation', 8: 'tæller' }],
  ['trupplan pladser', (m) => { const t = m.u32(m.u32(m.u32(0xde1f54) + 0x856) + 0xdc), n = m.s32(0xae235c), o: number[] = []; for (let i = 0; i < n && t; i++) o.push(m.u32(t + 9 * i)); return o; }, 0x25,
    { 0: 'rolle', 3: 'b3', 7: 'b7', 0xb: 'bb', 0xf: 'mål', 0x13: 'indehaver', 0x17: 'i17', 0x1b: 'dato', 0x23: 'idx', 0x24: 'gruppe' }],
  ['spillere efter evne (pegere)', (m) => [m.u32(0xae2d24)], 4, { 0: 'peger' }],
  ['evneværdier sorteret', (m) => [m.u32(0xae2d20)], 2, { 0: 'værdi' }],
  ['klubber i omdømmeorden', (m) => [m.u32(0xae2d1c)], 4, { 0: 'klubindeks' }],
  ['skadepost (Injury)', (m) => [m.u32(0xb63d28) ? m.u32(m.u32(0xb63d28)) : 0], 31, { 0xa: 'kampkondition', 0xe: 'skade' }],
  ['spillerstatistik +0x30 (pr. spillernr.)', (m) => [m.u32(m.u32(0xb74350) + 0x30)], 39, { 4: 'indeks' }],
  ['spillerstatistik +0x4', (m) => [m.u32(m.u32(0xb74350) + 4)], 32],
];

type Mem = { u32(a: number): number; s32(a: number): number };
export type Region = { t: RType; base: number; end: number };

/** Kortet over én tilstand (bunkens blokke + typer). Typerne bygges fra billedet `m` (pointerne i .data). */
export class HeapMap {
  blocks: Blk[];
  regions: Region[] = [];                 // kendte tabeller (kan dække en del af en blok eller ligge uden for bunken)
  blockType = new Map<number, RType>();   // blokstart → type
  constructor(heap: Buffer, m: Mem, data: { a: number; b: Buffer }) {
    this.blocks = walkHeap(heap);
    const used = new Map<number, Blk>(); for (const b of this.blocks) if (b.used) used.set(b.a, b);
    const reg = (t: RType, base: number, n: number) => { if (base && n > 0) this.regions.push({ t, base, end: base + t.stride * n }); };
    for (const [name, p, c, stride, struct] of DB) {
      // antal: tabellens tæller, eller hele blokken, når tabellen starter blokken (reserverækkerne bag tælleren: personer +0x52d osv.)
      const base = m.u32(p), b = used.get(base);
      reg({ name, struct, stride }, base, Math.max(m.s32(c), b ? Math.floor(b.sz / stride) : 0));
    }
    // kontrakter: [0xae1050] → blok med pointer til rækken à 80 (cm-day-lockstep contractAt); antal = blokstørrelse / 80
    const conPtr = m.u32(0xae1050), con = conPtr ? m.u32(conPtr) : 0, cb = used.get(con);
    if (cb) reg({ name: 'kontrakt', struct: 'contract', stride: 80 }, con, Math.floor(cb.sz / 80));
    const rows = m.u32(0xae2d0c), rb = used.get(rows);
    if (rb) reg({ name: 'personrække', struct: 'row79', stride: 79 }, rows, Math.floor(rb.sz / 79));
    for (const [name, adr, stride, f] of KNOWN) {
      let k = 0;
      for (const a of adr(m)) { const b = used.get(a); if (!b) continue; k++;
        if (stride) reg({ name, stride, f }, a, Math.floor(b.sz / stride)); else this.blockType.set(a, { name, stride: 0, f }); }
      void k;
    }
    // overlappende/dublerede regioner (fx samme blok to gange): behold den første
    this.regions.sort((x, y) => x.base - y.base);
    this.regions = this.regions.filter((r, i, a) => i === 0 || r.base >= a[i - 1].end);
    for (const r of this.regions) if (used.has(r.base)) this.blockType.set(r.base, r.t);
    // pointergraf: .data-dwords → blokstart, derefter navngivne blokke → blokstart (bredde først, 4 niveauer)
    let front: number[] = [];
    for (let i = 0; i + 4 <= data.b.length; i += 4) {
      const v = data.b.readUInt32LE(i);
      if (used.has(v) && !this.blockType.has(v)) { const g = data.a + i; this.blockType.set(v, { name: GLOBALS.get(g) ?? `[0x${g.toString(16)}]`, stride: 0 }); front.push(v); }
    }
    const inRegion = new Set(this.regions.map((r) => r.base));
    for (const [a, t] of this.blockType) if (!front.includes(a) && !inRegion.has(a) && t) front.push(a);
    for (let lvl = 0; lvl < 64 && front.length; lvl++) {
      const next: number[] = [];
      for (const a of front) {
        const pb = used.get(a)!, pt = this.blockType.get(a)!;
        if (inRegion.has(a)) continue;
        const kids: [number, number][] = [];
        for (let o = 0; o + 4 <= pb.sz; o++) {
          const v = m.u32(a + o);
          if (v !== a && used.has(v) && !this.blockType.has(v)) kids.push([o, v]);
        }
        const many = kids.length > 4;
        for (const [o, v] of kids) {
          if (this.blockType.has(v)) continue;
          const nm = used.get(v)!.sz === pb.sz ? pt.name : pt.stride ? `${pt.name}${fieldName(pt, o % pt.stride).split(' ')[0]}→` : many ? `${pt.name}→*` : `${pt.name}+0x${o.toString(16)}→`;
          this.blockType.set(v, { name: nm, stride: 0 }); next.push(v);
        }
      }
      front = next;
    }
  }
  /** Struktur, post og felt for en adresse i bunken. */
  where(ad: number): { kind: 'hdr' | 'free' | 'slack' | 'live'; type: string; field: string; rec: string; blk?: Blk } {
    const b = blockAt(this.blocks, ad);
    if (!b) return { kind: 'free', type: 'uden for billedet (siderest over heap_top)', field: '', rec: '' };
    if (ad < b.a) return { kind: 'hdr', type: 'blokheader', field: `+${ad - b.a + HDR}`, rec: '', blk: b };
    if (!b.used) return { kind: 'free', type: 'fri blok (skrald)', field: '', rec: '', blk: b };
    if (ad >= b.a + b.sz) return { kind: 'slack', type: 'blokrest (skrald)', field: '', rec: '', blk: b };
    const r = this.region(ad);
    if (r) { const k = Math.floor((ad - r.base) / r.t.stride); return { kind: 'live', type: r.t.name, field: fieldName(r.t, ad - r.base - k * r.t.stride), rec: `${r.t.name}#${k}`, blk: b }; }
    const t = this.blockType.get(b.a);
    const o = ad - b.a;
    if (!t) return { kind: 'live', type: `ukendt blok ${b.sz} B`, field: `+0x${o.toString(16)}`, rec: `0x${b.a.toString(16)}`, blk: b };
    return { kind: 'live', type: t.name, field: t.stride ? fieldName(t, o % t.stride) : `+0x${o.toString(16)}`, rec: `0x${b.a.toString(16)}`, blk: b };
  }
  region(ad: number): Region | null {
    let lo = 0, hi = this.regions.length - 1;
    while (lo <= hi) { const mi = (lo + hi) >> 1, r = this.regions[mi]; if (ad < r.base) hi = mi - 1; else if (ad >= r.end) lo = mi + 1; else return r; }
    return null;
  }
}
