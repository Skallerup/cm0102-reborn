// Forundersøgelse (10/12): præcis dag-for-dag mod oraklet byte for byte i stedet for statistik (memory/exact-lockstep-strategy).
//
//   npx tsx scripts/exact-day.ts [D=2001-07-14] [--run <0xadr>] [--ex 8]
//
// Indlæser oraklets dagsbillede D og D+1 (scripts/oracle-days.ts – hele .data + bunken lige FØR 0x4c7ac0(dato, 2, 1)), læser RNG-tilstanden
// i begge (puljepointeren [0xde1f60], forskydningen [0xde1f5c], CRT-frøet [0xad6c30]; puljen 0xaa2454 à 51.000 dwords ligger i billedet) og
// sammenligner hukommelsen byte for byte. Hver afvigende byte henføres til struktur + felt med bunkens strukturkort (scripts/lib/heapMap.ts:
// heap.c-headerne gennemløbes; databasens tabeller fra database.h, kontrakter [[0xae1050]] à 80, personrækker [0xae2d0c] à 79, ønskelister,
// trupplan, Injury m.fl.; resten navngives efter pegestien fra et .data-globalt navn i globals.tsv). Frie blokke, blokheadere og blokrester i
// D+1 er skrald og tælles kun som sådan; ".data 0xADR" er globale variable.
// "Kørslen" er i dag nul-dagen (billede D uændret) – dvs. listen er alt, hvad ét dagsskifte skal gengive; med --run kører en oversat
// funktion (cmGen) på billede D med originalens EGEN talrække (memRand: 0x90cfc0 af puljen i billedet) før sammenligningen, og rapporten
// viser, hvor mange af de afvigende bytes den forklarer. Mål: antal bit-ens dage. Rører ikke spillet (src/).
import { DEFAULT_DAYSNAP, daySnapBytes, readDaySnapIndex } from './oracle-days';
import { SparseMem, type CmCtx } from '../src/game/cmMem';
import { GEN, GEN_THIS } from '../src/game/cmGen';
import { HeapMap, HEAP_BASE } from './lib/heapMap';

const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const D = args.find((a) => /^\d{4}-\d\d-\d\d$/.test(a)) ?? '2001-07-14';
const EX = +(opt('--ex') ?? 8);
const RUN = opt('--run');

const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP);
if (!ix) throw new Error('ingen dagsbilleder');
const i0 = ix.snaps.findIndex((s) => s.iso === D);
if (i0 < 0 || i0 + 1 >= ix.snaps.length) throw new Error(`intet billede ${D} (+1)`);
const e0 = ix.snaps[i0], e1 = ix.snaps[i0 + 1];

type Seg = { a: number; b: Buffer };
function segs(buf: Buffer): Seg[] {
  const out: Seg[] = []; let o = 0;
  while (o + 8 <= buf.length) { const a = buf.readUInt32LE(o), n = buf.readUInt32LE(o + 4); o += 8; out.push({ a, b: buf.subarray(o, o + n) }); o += n; }
  return out;
}
function mem(ss: Seg[]): SparseMem {
  const m = new SparseMem();
  for (const { a, b } of ss) for (let i = 0; i < b.length;) {
    const ad = a + i, off = ad & 0xfff, len = Math.min(0x1000 - off, b.length - i);
    m.page(ad >>> 12)!.set(b.subarray(i, i + len), off); i += len;
  }
  return m;
}
const s0 = segs(daySnapBytes(ix, e0)), s1 = segs(daySnapBytes(ix, e1));
const m0 = mem(s0), m1 = mem(s1);

// ---------------------------------------------------------------- RNG
const POOL = 0xaa2454, WORDS = 51000;
const rngState = (m: SparseMem) => ({ ptr: m.u32(0xde1f60), off: m.u32(0xde1f5c), crt: m.u32(0xad6c30) });
const r0 = rngState(m0), r1 = rngState(m1);
const word = (p: number) => (p - POOL) / 4;
// CRT-trin mellem to frø (MSVC: s = s·214013 + 2531011) – højst 1e6 skridt
function crtSteps(a: number, b: number): number { let s = a >>> 0; for (let k = 0; k <= 1_000_000; k++) { if (s === (b >>> 0)) return k; s = (Math.imul(s, 214013) + 2531011) >>> 0; } return -1; }
const dW = ((word(r1.ptr) - word(r0.ptr)) % WORDS + WORDS) % WORDS;
const dCrt = crtSteps(r0.crt, r1.crt);

/** 0x90cfc0 på hukommelsen (originalens egen talrække fra billedets tilstand). Rækkefølgen ved puljens ende (ny forskydning af CRT rand()
 *  & 0xffff, pointeren tilbage) følger rng.ts' beskrivelse – IKKE kontrolleret mod en optagelse endnu (næste skridt: fnt-kald med rands). */
function memRand(m: SparseMem): (n: number) => number {
  const crtRand = () => { const s = (Math.imul(m.u32(0xad6c30), 214013) + 2531011) >>> 0; m.w32(0xad6c30, s); return (s >>> 16) & 0x7fff; };
  const x = (): number => {
    let p = m.u32(0xde1f60);
    if (p >= POOL + 4 * WORDS) { p = POOL; m.w32(0xde1f5c, crtRand() & 0xffff); }
    const v = (m.u32(0xde1f5c) + m.u32(p)) | 0; m.w32(0xde1f60, p + 4); return v;
  };
  const r = (n: number): number => { const k = Math.trunc(n); if (k === 0) return 0; const v = x(); return k > 0 ? (v % k) : -(v % -k); };
  return r;
}

let runNote = '';
if (RUN) {
  const adr = parseInt(RUN, 16), f = GEN[adr];
  if (!f) throw new Error(`${RUN} er ikke i cmGen`);
  let nr = 0; const missing = new Set<number>();
  const rnd = memRand(m0);
  const c: CmCtx = { m: m0, rand: (n) => { nr++; return rnd(n); }, call: (a, ...xs) => { const g = GEN[a]; if (!g) { missing.add(a); return 0; } return GEN_THIS.has(a) ? g(c, xs[0], xs.slice(1)) : g(c, 0, xs); } };
  const ecx = +(opt('--ecx') ?? 0), argv = (opt('--args') ?? '').split(',').filter(Boolean).map(Number);
  f(c, ecx, argv);
  runNote = `kørte ${RUN} på billede D: rand ${nr}, ikke-oversatte kaldte ${[...missing].map((a) => a.toString(16)).join(' ') || '-'}`;
}

// ---------------------------------------------------------------- strukturer (bunkens strukturkort: scripts/lib/heapMap.ts)
const seg = (ss: Seg[], a: number) => ss.find((x) => x.a === a)!.b;
const hm1 = new HeapMap(seg(s1, HEAP_BASE), m1, { a: 0x967000, b: seg(s1, 0x967000) });
const hm0 = new HeapMap(seg(s0, HEAP_BASE), m0, { a: 0x967000, b: seg(s0, 0x967000) });
const junk = new Map<string, number>();
/** null = skrald (fri blok, blokrest, header) i D+1 – sammenlignes ikke. Nye blokke (ikke i live i D samme sted) markeres "ny". */
function where(a: number): { key: string; rec: string } | null {
  if (a >= 0x967000 && a < 0xde7000) return { key: `.data 0x${a.toString(16)}`, rec: '.data' };
  if (a < HEAP_BASE) return { key: `andet 0x${(a >>> 12).toString(16)}`, rec: 'andet' };
  const w = hm1.where(a);
  if (w.kind !== 'live') { junk.set(w.type, (junk.get(w.type) ?? 0) + 1); return null; }
  const w0 = hm0.where(a), fresh = w0.kind !== 'live' || w0.blk?.a !== w.blk?.a || w0.blk?.sz !== w.blk?.sz;
  return { key: `${w.type}${fresh ? ' (ny)' : ''}|${w.field}`, rec: w.rec };
}

// ---------------------------------------------------------------- byte-sammenligning (forenede segmenter)
const fields = new Map<string, { n: number; recs: Set<string>; first: number; ex: string[] }>();
let nDiff = 0, firstA = -1;
const pages = new Set<number>();
for (const { a, b } of [...s0, ...s1]) for (let p = a >>> 12; p <= (a + b.length - 1) >>> 12; p++) pages.add(p);
const sorted = [...pages].sort((x, y) => x - y);
for (const p of sorted) {
  const A = m0.page(p, false), B = m1.page(p, false);
  if (A && B && Buffer.compare(Buffer.from(A.buffer, A.byteOffset, 4096), Buffer.from(B.buffer, B.byteOffset, 4096)) === 0) continue;
  for (let i = 0; i < 4096; i++) {
    const x = A ? A[i] : -1, y = B ? B[i] : -1;
    if (x === y) continue;
    const ad = (p << 12) + i; nDiff++; if (firstA < 0) firstA = ad;
    const w = where(ad); if (!w) continue;
    let f = fields.get(w.key); if (!f) fields.set(w.key, (f = { n: 0, recs: new Set(), first: ad, ex: [] }));
    f.n++; f.recs.add(w.rec);
    if (f.ex.length < 3) f.ex.push(`${w.rec}@0x${ad.toString(16)} ${x < 0 ? '–' : x.toString(16)}→${y < 0 ? '–' : y.toString(16)}`);
  }
}

console.log(`# exact-day ${D} → ${e1.iso} (oraklet ${ix.seed}/${ix.database}, billede ${ix.snaps[0] ? 'pre 0x4c7ac0' : ''})`);
console.log(`RNG: puljeord ${word(r0.ptr)} → ${word(r1.ptr)} (= ${dW} træk af 0x90cfc0 mod ${WORDS}), forskydning ${r0.off} → ${r1.off}, CRT-frø ${r0.crt >>> 0} → ${r1.crt >>> 0} (${dCrt} rand()-trin)`);
if (runNote) console.log(runNote);
const nJunk = [...junk.values()].reduce((x, y) => x + y, 0), nLive = nDiff - nJunk;
const named = (k: string) => k.startsWith('.data') || !/^(ukendt blok|andet)/.test(k);
let nNamed = 0, nPath = 0; for (const [k, v] of fields) if (named(k)) { nNamed += v.n; if (k.split('|')[0].includes('→')) nPath += v.n; }
const fw = firstA >= 0 ? where(firstA) : null;
console.log(`afvigende bytes: ${nDiff}; skrald (frie blokke/blokrester/headere i D+1) ${nJunk} [${[...junk].map(([k, v]) => `${k} ${v}`).join(', ')}]`);
console.log(`levende: ${nLive} i ${fields.size} felter; henført til navngiven struktur ${nNamed} (${(100 * nNamed / Math.max(1, nLive)).toFixed(1)} %; heraf kun via pegesti g_x+off→ ${nPath}, med navngivet type ${nNamed - nPath} = ${(100 * (nNamed - nPath) / Math.max(1, nLive)).toFixed(1)} %); første 0x${firstA.toString(16)} = ${fw?.key ?? 'skrald'}`);
const byStruct = new Map<string, number>();
for (const [k, v] of fields) { const s = k.startsWith('.data') ? '.data' : k.split('|')[0]; byStruct.set(s, (byStruct.get(s) ?? 0) + v.n); }
console.log('pr. struktur: ' + [...byStruct].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, v]) => `${k} ${v}`).join(', '));
const top = [...fields].sort((a, b) => b[1].n - a[1].n).slice(0, EX * 3);
for (const [k, v] of top) console.log(`  ${k.padEnd(48)} ${String(v.n).padStart(7)} B  ${String(v.recs.size).padStart(6)} poster  ${v.ex[0]}`);
