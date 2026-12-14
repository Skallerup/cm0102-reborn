// Mediekæden (cmMediaGame.ts, trin 1) mod originalen på oraklets hukommelse: historiekaldet 0x72c1f0(staff, klub, type, 0, 0) og bladet
// 0x546ab0(staff, klub) køres i porten (TS) og i unicorn (scripts/cm-media-emu.py – hele exe'en) med samme rand-følge; sammenlignes: hvor
// kæden stopper (første ikke-porterede kald), rand-kaldene (n), returværdien og alle skrivninger uden for stakken/bunken.
//   npx tsx scripts/cm-media-check.ts <snap.bin> [FIXTURE=1 → tests/fixtures/cm-media-<navn>.json.gz]
// Øjebliksbilledet: zstd -d ~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1/k-2001-10-13.zst (dagsbilledet før 0x4c7ac0, frø 1, 3.9.60).
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { basename } from 'node:path';
import { loadSnap } from './ct-snap';
import { G, type CmMem } from '../src/game/cmMem';
import { MEDIA_GEN, mediaCtx, storyCall_72c1f0, withMediaImpls, MediaStop } from '../src/game/cmMediaGame';
import { lcgRand } from '../tests/helpers/mediaLcg';
import { TRACE } from '../src/game/cmGen/x86';
// RA=1: rand-kaldenes steder (TS: sidste sporede blok før kaldet; unicorn: returadressen) ved første forskel
let lastPc = 0;
const ra: number[] = [];
// PCL=lo-hi (hex): blokkene i området logges i begge ([adr, esi, [esp+PCLOFF]], PCLOFF hex, standard 18; PCLALL=1 hele listen); ONLY=i,j kører kun de kald (fejlsøgning)
const PCL = process.env.PCL?.split('-').map((x) => parseInt(x, 16));
const pcl: number[][] = [];
if (process.env.RA || PCL || process.env.WATCH) {
  TRACE.on = true;
  TRACE.f = (pc, X) => { lastPc = pc; if (PCL && pc >= PCL[0] && pc < PCL[1]) pcl.push([pc, X.esi >>> 0, X.m.u32((X.esp + parseInt(process.env.PCLOFF ?? '18', 16)) >>> 0)]); };
}

const snap = process.argv[2];
const m = loadSnap(snap);
const read = new Set<number>(), keep = new Set<number>(), wrote = new Map<number, number>();
/** hukommelsen med optegnelse: læsninger (dem, kaldet ikke selv har skrevet først) og skrivninger (bytevis, uden at røre billedet) */
const u8 = (a: number) => { a >>>= 0; if (wrote.has(a)) return wrote.get(a)!; read.add(a); return m.u8(a); };
// WATCH=adr (hex): skrivninger til den byte logges med sidste sporede blok (TS) – fejlsøgning
const WATCH = process.env.WATCH ? parseInt(process.env.WATCH, 16) : -1;
const w8 = (a: number, v: number) => { if ((a >>> 0) === WATCH) console.log(`WATCH ${WATCH.toString(16)} = ${v & 0xff} @${lastPc.toString(16)}`); wrote.set(a >>> 0, v & 0xff); };
const dv = new DataView(new ArrayBuffer(8));
const R: CmMem = {
  u8, s8: (a) => (u8(a) << 24) >> 24, u16: (a) => u8(a) | (u8(a + 1) << 8), s16: (a) => ((u8(a) | (u8(a + 1) << 8)) << 16) >> 16,
  u32: (a) => (u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24)) >>> 0,
  s32: (a) => u8(a) | (u8(a + 1) << 8) | (u8(a + 2) << 16) | (u8(a + 3) << 24),
  f32: (a) => { dv.setUint32(0, R.u32(a), true); return dv.getFloat32(0, true); },
  f64: (a) => { dv.setUint32(0, R.u32(a), true); dv.setUint32(4, R.u32(a + 4), true); return dv.getFloat64(0, true); },
  w8, w16: (a, v) => { w8(a, v); w8(a + 1, v >> 8); }, w32: (a, v) => { for (let i = 0; i < 4; i++) w8(a + i, v >>> (8 * i)); },
  wf32: (a, v) => { dv.setFloat32(0, v, true); R.w32(a, dv.getUint32(0, true)); },
  wf64: (a, v) => { dv.setFloat64(0, v, true); R.w32(a, dv.getUint32(0, true)); R.w32(a + 4, dv.getUint32(4, true)); },
};
// stakken, bunken og 0x54cdb0's mellemregning 0xae2470 (Date-cachen; håndporten cmContract.ts skriver den kun i den gren, den læser den)
const isScratchA = (a: number) => a < 0x400000 || (a >= 0x5fff0000 && a < 0x61000000) || (a >= 0xae2470 && a < 0xae2478);
// (trin 2) qsort 0x945333 skriver alle poster tilbage (også uændrede) og bruger 0x5fff0000.. som mellemlager – kun ændrede bytes sammenlignes
const isScratch = (a: number, v?: number) => isScratchA(a) || (v !== undefined && v === m.u8(a));

/** pre: bytes skrevet i billedet før kaldet (og rullet tilbage efter) – menneskets ferie slås fra, så 0x600a50 svarer 1 */
type Case = { adr: number; ecx: number; args: number[]; seed: number; pre?: [number, number][] };
type Out = { stop: number; ret: number | null; rands: number[]; writes: [number, number][]; deliv: number[] };
function runTs(k: Case): Out {
  read.clear(); wrote.clear();
  const old = (k.pre ?? []).map(([a, v]) => { const o = m.u8(a); m.w8(a, v); return [a, o] as const; });
  const rands: number[] = [];
  const rnd = lcgRand(k.seed);
  const deliv: number[] = [];
  // 0x7861e0 (nyhedens levering til modtageren – i spillet addNews) køres ikke på nogen af siderne: modtagerne sammenlignes
  ra.length = 0; pcl.length = 0;
  const c = mediaCtx({ m: R, rand: (n) => { rands.push(n); ra.push(lastPc); return rnd(n); } }, (adr, a) => (adr === 0x7861e0 ? (deliv.push(a[1] >>> 0), 0) : undefined));
  let stop = 0, ret: number | null = null;
  if (k.adr === 0x72c1f0) { const r = storyCall_72c1f0(c, k.ecx, k.args[0], k.args[1], k.args[2]); stop = r.stop ?? 0; ret = r.ret ?? null; } else {
    withMediaImpls(() => { try { ret = MEDIA_GEN[k.adr](c, k.ecx, k.args) | 0; } catch (e) { if (e instanceof MediaStop) stop = e.adr; else throw e; } });
  }
  for (const [a, o] of old.reverse()) m.w8(a, o);
  for (const a of read) keep.add(a);
  for (const a of wrote.keys()) keep.add(a); // (trin 2) de skrevne bytes' gamle værdier – kun ændrede bytes sammenlignes
  const writes = [...wrote].filter(([a, v]) => !isScratch(a, v)).sort((x, y) => x[0] - y[0]);
  return { stop, ret: stop ? null : ret, rands, writes, deliv, ...(process.env.RA ? { ra: [...ra] } : {}), ...(PCL ? { pcl: pcl.map((x) => [...x]) } : {}) };
}

const cases: Case[] = [];
// TYPES=8,… : historietyperne (standard 2,0 – fixturen); 8 = 0x4190d0 @0x4194e0 (igen for sent til træning)
const TYPES = (process.env.TYPES ?? '2,0').split(',').map((x) => parseInt(x));
const media = m.u32(0xb6b7c8), nStaff = m.s32(G.STAFF_COUNT), human = m.s32(G.STAFF_COUNT) - 16;
let pl = 0;
for (let id = 0; id < nStaff; id++) {
  const st = (m.u32(G.STAFF) + 0x6e * id) >>> 0;
  if (m.u8(st + 0x3d) !== 0xb || !m.u32(st + 0x61) || m.s16(m.u32(st + 0x61) + 0xb) < 3500) continue;
  const club = m.u32(st + 0x39);
  if (!club || !m.u32(club + 0xcf)) continue;
  const hum = m.s32(m.u32(club + 0xcf)) >= human;
  // SAMPLE=n: hver n'te computerspiller (standard 25 – fixturen); mindre = flere grene af 0x741020/0x736c00
  if (!hum && pl++ % Number(process.env.SAMPLE ?? 25) !== 0) continue;
  for (const type of TYPES) for (const seed of [1, 2, 3]) cases.push({ adr: 0x72c1f0, ecx: media, args: [st, club, type], seed: seed + id * 7 });
  if (hum) {
    // oraklet kører på ferie (assistenten styrer – 0x600a50(klub, 0) = 0): samme kald med ferien slået fra (HM-posten +0x9a01 = 0, cmHoliday.ts)
    const hm = m.u32(0xb63c98), post = (m.u32(hm) + (m.s32(m.u32(club + 0xcf)) - nStaff + 16) * 0xa6ef + 0x9a01) >>> 0;
    const pre: [number, number][] = [0, 1, 2, 3].map((i) => [post + i, 0]);
    for (const type of TYPES) for (const seed of [1, 2, 3, 4, 5, 6]) cases.push({ adr: 0x72c1f0, ecx: media, args: [st, club, type], seed: seed + id * 11, pre });
  }
  cases.push({ adr: 0x546ab0, ecx: 0, args: [st, club], seed: 1 });
}
if (process.env.ONLY) { const keepI = new Set(process.env.ONLY.split(',').map(Number)); const sel = cases.filter((_, i) => keepI.has(i)); cases.length = 0; cases.push(...sel); }
console.log(`mediet ${media.toString(16)}: log ${m.s32(media + 8)} poster; ${cases.length} kald`);
const ts = cases.map(runTs);
const emu = JSON.parse(execFileSync('python3', [`${import.meta.dirname}/cm-media-emu.py`, snap], {
  input: JSON.stringify(cases.map((k, i) => ({ ...k, stopAt: process.env.FNS ? 0 : ts[i].stop }))), maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'inherit'] }).toString()) as Out[];
// FNS=<fil>: unicorn kører alle kald til ende (uden portens stop) og skriver de ramte funktionsindgange (adr → antal) – portionsplanen for næste trin
if (process.env.FNS) {
  const all: Record<string, number> = {};
  for (const o of emu as (Out & { fns: Record<string, number> })[]) for (const [a, n] of Object.entries(o.fns)) all[a] = (all[a] ?? 0) + n;
  writeFileSync(process.env.FNS, JSON.stringify(all)); console.log(`FNS: ${Object.keys(all).length} funktioner → ${process.env.FNS}`); process.exit(0);
}
for (const o of emu) o.writes = o.writes.filter(([a, v]) => !isScratch(a, v));
let eq = 0;
const stops = new Map<string, number>(), bad: string[] = [];
cases.forEach((k, i) => {
  const a = ts[i], b = emu[i];
  const key = `${k.adr.toString(16)}→${a.stop ? a.stop.toString(16) : 'ret'}`;
  stops.set(key, (stops.get(key) ?? 0) + 1);
  const same = a.stop === b.stop && a.ret === b.ret && JSON.stringify(a.rands) === JSON.stringify(b.rands) && JSON.stringify(a.writes) === JSON.stringify(b.writes) && JSON.stringify(a.deliv) === JSON.stringify(b.deliv);
  if (same) eq++;
  else if (bad.length < 12) {
    let d = 0; while (d < a.rands.length && a.rands[d] === b.rands[d]) d++;
    if (process.env.RA) bad.push(`  sted: TS ${(a as Out & { ra?: number[] }).ra?.slice(Math.max(0, d - 2), d + 2).map((x) => x.toString(16))} / unicorn ${(b as Out & { ra?: number[] }).ra?.slice(Math.max(0, d - 2), d + 2).map((x) => x.toString(16))}`);
    const ks = (o: Out) => new Set(o.writes.map(([x, v]) => `${x.toString(16)}=${v}`));
    const ka = ks(a), kb = ks(b);
    const w = (o: Out) => { const mine = o === a ? ka : kb, oth = o === a ? kb : ka; return JSON.stringify([...mine].filter((x) => !oth.has(x)).slice(0, 12)); };
    if (PCL) {
      const A = (a as Out & { pcl: number[][] }).pcl, B = (b as Out & { pcl: number[][] }).pcl, tsSet = new Set(A.map((x) => x[0]));
      const Bf = B.filter((x) => tsSet.has(x[0]));
      let j = 0; while (j < A.length && j < Bf.length && A[j][0] === Bf[j][0] && A[j][2] === Bf[j][2]) j++;
      const f = (l: number[][]) => (process.env.PCLALL ? l : l.slice(Math.max(0, j - 4), j + 3)).map((x) => x.map((v) => v.toString(16)).join(':')).join(' ');
      bad.push(`  pcl #${j}/${A.length}/${Bf.length}: TS ${f(A)}\n      unicorn ${f(Bf)}`);
    }
    bad.push(`[${i}] ${k.adr.toString(16)}(${k.args.map((x) => x.toString(16))}) s${k.seed}: stop ${a.stop.toString(16)}/${b.stop.toString(16)} ret ${a.ret}/${b.ret} rand #${d}: [${a.rands.slice(d, d + 6)}] / [${b.rands.slice(d, d + 6)}] (${a.rands.length}/${b.rands.length}) skriv ${a.writes.length}${w(a)} / ${b.writes.length}${w(b)}`);
  }
});
console.log(`ens: ${eq}/${cases.length}`); console.log([...stops].map(([k, v]) => `${k}: ${v}`).join(', '));
for (const b of bad) console.log('  ' + b);
if (process.env.FIXTURE) {
  const as = [...keep].sort((a, b) => a - b), runs: [number, string][] = [];
  for (let i = 0; i < as.length;) {
    let j = i; while (j + 1 < as.length && as[j + 1] - as[j] <= 8) j++;
    let h = ''; for (let a = as[i]; a <= as[j]; a++) h += m.u8(a).toString(16).padStart(2, '0');
    runs.push([as[i], h]); i = j + 1;
  }
  const out = `tests/fixtures/cm-media-${basename(snap, '.bin')}.json.gz`;
  writeFileSync(out, gzipSync(JSON.stringify({ snap: basename(snap), runs, cases: cases.filter((_, i) => JSON.stringify(ts[i]) === JSON.stringify(emu[i])).map((k) => [k, emu[cases.indexOf(k)]]) })));
  console.log('fixture:', out);
}
