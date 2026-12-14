// (exact-vt14 14/12) Turneringernes daglige vt+0x14(dato, tidspunkt) – dagsløkken 0x5cccd0 @0x5cd2fe–0x5cd32a: for hver turnering i [0xadadfc]
// ([0xadadf8] stk.) vtbl+0x14(0xae2c90, 0) lige efter MATCH_DAY 0x6b4360. Før-billedet = post-6b4360-<dag>-<år>.bin (samme tidspunkt).
//   npx tsx scripts/vt14-shadow.ts <post-6b4360-billede.bin> [--spy 51c410,51e220] (RLOG=1: hver rand med kaldkæden)
// Kører de oversatte vt+0x14 (indexCt) med originalens talrække af billedet (memRand) og viser rand/kald pr. turnering + spionerede kald.
import { loadSnap } from './ct-snap';
import { memRand } from './lib/memRand';
import type { CmCtx } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl, setCrt, QSORT_CMP, X86, FAKE_RET, runOn } from '../src/game/cmGen/x86';
import { msvcQsort } from '../src/game/engine/grid/subs';
import { crtPow } from '../src/game/engine/crtMath';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { installWinFs, FS } from './lib/winFs';
import { cmRandomizeRound } from '../src/game/cmCups';

const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const m = loadSnap(args[0]);
installWinFs();
{ const pf = basename(args[0]).replace(/^post-/, 'pre-').replace(/\.bin$/, '.'); for (const f of readdirSync(dirname(args[0]))) if (f.startsWith(pf) && !f.endsWith('.bin')) FS.preload.set(f.slice(pf.length).toLowerCase(), new Uint8Array(readFileSync(join(dirname(args[0]), f)))); }
const missing = new Map<number, number>();
const rnd = memRand(m);
const rlog: { n: number; r: number; who: string }[] = [];
const stack: string[] = [];
const c = { m, rand: (n: number) => { const r = rnd(n); rlog.push({ n, r, who: stack.join('>') }); return r; }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
type F = (c: CmCtx, e: number, a: number[]) => number;
const ALL = { ...GEN, ...GEN_CT } as Record<string, F>;
for (const [k, g] of Object.entries(ALL)) registerImpl(+k, g, true);
setCrt(msvcQsort, crtPow);
// qsort-sammenligninger uden håndport: den oversatte (som exact-phase.ts)
for (const [k, g] of Object.entries(ALL)) {
  const a = +k; if (QSORT_CMP[a]) continue;
  QSORT_CMP[a] = (_m, x, y) => { const R = new X86(c, m); R.esp = 0x330000 - 12; m.w32(R.esp, FAKE_RET); m.w32(R.esp + 4, x); m.w32(R.esp + 8, y); runOn(R, (cc, e) => g(cc, e, [])); return R.eax; };
}
const SPY = (opt('--spy') ?? '51c410,51e220,51d2d0,518790,5851d0,685640,51d9f0,522360,51e870').split(',').map((x) => parseInt(x, 16));
for (const a of SPY) {
  const f = ALL[a]; if (!f) continue;
  registerImpl(a, (cc, e, aa) => {
    stack.push(a.toString(16)); const r0 = rlog.length;
    try { return f(cc, e, aa); } finally {
      stack.pop();
      if (!process.env.QUIET) console.log(`   ${a.toString(16)} this=${(e >>> 0).toString(16)} a=${aa.slice(0, 4).map((x) => (x >>> 0).toString(16)).join(',')} rand ${rlog.length - r0}`);
    }
  }, true);
}
// skygge: Cup::randomize_round_teams 0x51e220 (thiscall cup, (runde)) mod spillets cmCups.cmRandomizeRound på rundens kamprækker
// ([cup+0xad][runde] + 0x35·k: +0 hold a, +2 hold b, −1 = tom plads; antal kampe = [cup+0xa3] + 0x68·runde + 0x1a) med samme tal.
{
  const f = ALL[0x51e220];
  registerImpl(0x51e220, (cc, e, aa) => {
    const r = aa[0] << 16 >> 16, ties = m.s16(m.u32(e + 0xa3) + 0x68 * r + 0x1a), rows = m.u32(m.u32(e + 0xad) + 4 * r);
    const pre: (number | null)[] = [];
    for (let k = 0; k < ties; k++) for (const o of [0, 2]) { const v = m.s16(rows + 0x35 * k + o); pre.push(v === -1 ? null : v); }
    const r0 = rlog.length;
    const ret = f(cc, e, aa);
    const used = rlog.slice(r0);
    const post: [number, number][] = [];
    for (let k = 0; k < ties; k++) post.push([m.s16(rows + 0x35 * k), m.s16(rows + 0x35 * k + 2)]);
    // spillet: pool = holdene i rækkefølge (tomme pladser bevaret – cmRandomizeRound fylder kun op bagest)
    const teams = pre.filter((x): x is number => x !== null);
    let ri = 0, bad = '';
    const rand = (n: number) => { const u = used[ri++]; if (!u) { bad ||= `rand #${ri - 1} mangler (n ${n})`; return 0; } if (u.n !== n && !bad) bad = `rand #${ri - 1} n ${n} ≠ exe ${u.n}`; return u.r; };
    const alone: number[] = [];
    let ours: [number, number][] = [];
    // TOMME=bag: spillets gamle opstilling (tomme pladser bagest); standard: rundens rækkefølge med de tomme pladser på deres plads
    try { ours = cmRandomizeRound(process.env.TOMME === 'bag' ? teams : pre, ties, rand, alone); } catch (err) { bad ||= String(err); }
    if (ri !== used.length) bad ||= `rand ${ri} ≠ exe ${used.length}`;
    const nulls = pre.map((x, i) => (x === null ? i : -1)).filter((i) => i >= 0);
    const exeP = post.filter(([a, b]) => a >= 0 && b >= 0).map(([a, b]) => `${a}-${b}`).join(' '), ourP = ours.map(([a, b]) => `${a}-${b}`).join(' ');
    console.log(`  SKYGGE 51e220 runde ${r} kampe ${ties} hold ${teams.length} tomme pladser ${JSON.stringify(nulls)} rand ${used.length}: ${exeP === ourP && !bad ? 'ENS' : `AFV ${bad}`}`);
    if (process.env.ROWS && r > 0) {   // forrige rundes kampe: hold a/b (+0/+2) – hvem står på plads i?
      const pr = m.u32(m.u32(e + 0xad) + 4 * (r - 1)), pt = m.s16(m.u32(e + 0xa3) + 0x68 * (r - 1) + 0x1a);
      console.log(`   forrige runde (${pt} kampe): ${Array.from({ length: pt }, (_, k) => { const a = m.s16(pr + 0x35 * k), b = m.s16(pr + 0x35 * k + 2); const s = pre[k]; return `${k}:${a}/${b}${s === a ? 'A' : s === b ? 'B' : s === null ? '-' : '?'}`; }).join(' ')}`);
    }
    if (process.env.ROWS) console.log(`   før ${pre.map((x) => x ?? '-').join(',')}\n   efter ${post.map(([a, b]) => `${a}/${b}`).join(' ')}`);
    if (exeP !== ourP) { console.log(`   exe  ${exeP}\n   spil ${ourP}`); }
    return ret;
  }, true);
}
const isoAt = (a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
console.log(`dato ${isoAt(0xae2c90)} (dag ${m.s16(0xae2c90)})`);
const n = m.s32(0xadadf8), arr = m.u32(0xadadfc);
let tot = 0;
for (let i = 0; i < n; i++) {
  const o = m.u32(arr + 4 * i); if (!o) continue;
  const f = m.u32(m.u32(o) + 0x14) >>> 0, fn = ALL[f];
  const r0 = rlog.length;
  if (!fn) { console.log(`#${i} vt+14 ${f.toString(16)} IKKE oversat`); continue; }
  stack.push(`#${i}`); fn(c, o, [0xae2c90, 0]); stack.pop();
  if (rlog.length > r0) console.log(`#${i} ${f.toString(16)} rand ${rlog.length - r0}`);
  tot += rlog.length - r0;
}
console.log(`i alt rand ${tot}; uoversatte kald: ${[...missing].map(([a, k]) => `${a.toString(16)}×${k}`).join(' ') || '–'}`);
if (process.env.RLOG) for (const x of rlog) console.log(`R ${x.n} ${x.r} ${x.who}`);
