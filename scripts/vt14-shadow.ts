// (exact-vt14 14/12) Turneringernes daglige vt+0x14(dato, tidspunkt) – dagsløkken 0x5cccd0 @0x5cd2fe–0x5cd32a: for hver turnering i [0xadadfc]
// ([0xadadf8] stk.) vtbl+0x14(0xae2c90, 0) lige efter MATCH_DAY 0x6b4360. Før-billedet = post-6b4360-<dag>-<år>.bin (samme tidspunkt).
//   npx tsx scripts/vt14-shadow.ts <post-6b4360-billede.bin> [--spy 51c410,51e220] (RLOG=1: hver rand med kaldkæden)
// Kører de oversatte vt+0x14 (indexCt) med originalens talrække af billedet (memRand) og viser rand/kald pr. turnering + spionerede kald.
import { loadSnap } from './ct-snap';
import { memRand } from './lib/memRand';
import type { CmCtx } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl, setCrt, QSORT_CMP, X86, FAKE_RET, runOn, SHARED, pendingX86, enter } from '../src/game/cmGen/x86';
import { msvcQsort } from '../src/game/engine/grid/subs';
import { crtPow } from '../src/game/engine/crtMath';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { installWinFs, FS } from './lib/winFs';
import { cmRandomizeRound } from '../src/game/cmCups';
import { cmCupTree, cmDrawPhase1Groups, cmDrawPhase2Groups, cmDrawQuarterFinals } from '../src/game/cmEuroDraw';

const args = process.argv.slice(2);
const opt = (k: string) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : undefined; };
const m = loadSnap(args[0]);
installWinFs();
{ const pf = basename(args[0]).replace(/^post-/, 'pre-').replace(/\.bin$/, '.'); for (const f of readdirSync(dirname(args[0]))) if (f.startsWith(pf) && !f.endsWith('.bin')) FS.preload.set(f.slice(pf.length).toLowerCase(), new Uint8Array(readFileSync(join(dirname(args[0]), f)))); }
const missing = new Map<number, number>();
const rnd = memRand(m);
const rlog: { n: number; r: number; who: string }[] = [];
const stack: string[] = [];
const c = { m, rand: (n: number) => { const r = rnd(n); rlog.push({ n, r, who: stack.join('>') }); return r; }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); if (process.env.MISS) console.log(`   uoversat ${a.toString(16)} (rand ${rlog.length}): ${new Error().stack!.split('\n').slice(2, 40).map((x) => x.trim().split(' ')[1]).filter((x) => /^f_/.test(x)).slice(0, 8).join(' < ')}`); return 0; } } as unknown as CmCtx;
type F = (c: CmCtx, e: number, a: number[]) => number;
const ALL = { ...GEN, ...GEN_CT } as Record<string, F>;
for (const [k, g] of Object.entries(ALL)) registerImpl(+k, g, true);
setCrt(msvcQsort, crtPow);
// qsort-sammenligninger uden håndport: den oversatte (som exact-phase.ts)
for (const [k, g] of Object.entries(ALL)) {
  const a = +k; if (QSORT_CMP[a]) continue;
  QSORT_CMP[a] = (_m, x, y) => { const R = new X86(c, m); R.esp = 0x330000 - 12; m.w32(R.esp, FAKE_RET); m.w32(R.esp + 4, x); m.w32(R.esp + 8, y); runOn(R, (cc, e) => g(cc, e, [])); return R.eax; };
}
// meddelelsesboksen 0x5e8290 (cdecl titel, tekst …): oraklet kører uden (som exact-phase.ts) – vis teksten, spring over
registerImpl(0x5e8290, (_cc, _e, a0) => {
  const aa = argsOf(a0, 3);
  const s = (p: number) => { let r = ''; for (let i = 0; p && i < 200; i++) { const b = m.u8(p + i); if (!b) break; r += String.fromCharCode(b); } return r; };
  console.log(`   boks (rand ${rlog.length}): ${s(aa[0] >>> 0)}: ${s(aa[1] >>> 0)}`);
  return 0;
}, true);
// memcpy/memmove 0x94ab50 (som exact-phase.ts): x86ts fejllæser dens springtabeller – direkte her
registerImpl(0x94ab50, (cc, _e, a0) => {
  const P = pendingX86(); let d = a0[0], s = a0[1], n = a0[2];
  if (P) { const R = enter(cc, 0, []); d = m.u32(R.esp + 4); s = m.u32(R.esp + 8); n = m.u32(R.esp + 12); R.eax = d; R.retN = 0; }
  const tmp = new Uint8Array(n >>> 0); for (let i = 0; i < tmp.length; i++) tmp[i] = m.u8(s + i); for (let i = 0; i < tmp.length; i++) m.w8(d + i, tmp[i]);
  return d;
}, true);
// delt CPU (som exact-phase.ts): indirekte kald til thiscall/stdcall-funktioner (vt+0x3c i 0x585290) rydder selv stakken – uden den
// løb stakken skævt (edi = [esp+0x34] forkert → gruppernes League-ctor fik et forkert this-argument, "Error"-bokse 0x5859e3)
SHARED.on = !process.env.NOSHARED;
/** argumenterne: delt CPU giver ingen liste – læs dem på stakken (over FAKE_RET) */
const argsOf = (aa: number[], n = 4): number[] => { if (aa.length) return aa; const R = pendingX86(); return R ? Array.from({ length: n }, (_, i) => m.s32((R.esp + 4 + 4 * i) >>> 0)) : aa; };
const SPY = (opt('--spy') ?? '51c410,51e220,51d2d0,518790,5851d0,685640,51d9f0,522360,51e870').split(',').map((x) => parseInt(x, 16));
for (const a of SPY) {
  const f = ALL[a]; if (!f) continue;
  registerImpl(a, (cc, e, aa) => {
    const argA = argsOf(aa); stack.push(a.toString(16)); const r0 = rlog.length;
    try { return f(cc, e, aa); } finally {
      stack.pop();
      if (!process.env.QUIET) console.log(`   ${a.toString(16)} this=${(e >>> 0).toString(16)} a=${argA.slice(0, 4).map((x) => (x >>> 0).toString(16)).join(',')} rand ${rlog.length - r0}`);
    }
  }, true);
}
// skygge: Cup::randomize_round_teams 0x51e220 (thiscall cup, (runde)) mod spillets cmCups.cmRandomizeRound på rundens kamprækker
// ([cup+0xad][runde] + 0x35·k: +0 hold a, +2 hold b, −1 = tom plads; antal kampe = [cup+0xa3] + 0x68·runde + 0x1a) med samme tal.
{
  const f = ALL[0x51e220];
  registerImpl(0x51e220, (cc, e, aa) => {
    const r = argsOf(aa)[0] << 16 >> 16, ties = m.s16(m.u32(e + 0xa3) + 0x68 * r + 0x1a), rows = m.u32(m.u32(e + 0xad) + 4 * r);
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
// skygge: draw_phase1_groups 0x585290 (thiscall CL) mod spillets cmEurope.cmDrawPhase1Groups med samme tal: holdlisten som originalen bygger
// den ([CL+0x14] 16 × 6 byte, så [CL+0xa7] × [CL+0x3e] med +5 = 1), grupperne bagefter = [CL+0xc][g]'s rækker ([+0xb1] + 0x3b·k, +0 klub)
{
  const f = ALL[0x585290];
  registerImpl(0x585290, (cc, e, aa) => {
    const ent = (p: number) => ({ club: p, code: m.s8(p + 0x1df), rep: m.s16(p + 0x80), nation: m.u32(p + 0x53) });
    const list = Array.from({ length: 16 }, (_, k) => ent(m.u32(m.u32(e + 0x14) + 6 * k)));
    for (let i = 0; i < m.s16(e + 0x3e); i++) { const q = m.u32(e + 0xa7) + 6 * i; if (m.u8(q + 5) === 1) list.push(ent(m.u32(q))); }
    if (process.env.CODES) console.log(`   liste: ${list.map((x) => `${(x.club >>> 0).toString(16)}:${x.code}/${x.rep}`).join(' ')}`);
    const r0 = rlog.length;
    const ret = f(cc, e, aa);
    const used = rlog.slice(r0);
    let ri = 0, bad = '';
    const rand = (n: number) => { const u = used[ri++]; if (!u) { bad ||= `rand #${ri - 1} mangler (n ${n})`; return 0; } if (u.n !== n && !bad) bad = `rand #${ri - 1} n ${n} ≠ exe ${u.n}`; return u.r; };
    const ours = cmDrawPhase1Groups(list, rand) ?? [];
    const rest = used.slice(ri).map((u) => u.n);
    const exe = Array.from({ length: 8 }, (_, g) => { const L = m.u32(m.u32(e + 0xc) + 4 * g); return Array.from({ length: 4 }, (_, k) => m.u32(m.u32(L + 0xb1) + 0x3b * k) >>> 0); });
    const key = (G: number[][]) => G.map((x) => x.map((y) => (y >>> 0).toString(16)).join(',')).join(' | ');
    const same = key(exe) === key(ours), sameSets = key(exe.map((x) => x.slice().sort())) === key(ours.map((x) => x.slice().sort()));
    console.log(`  SKYGGE 585290 rand ${used.length} (lodtrækning ${ri}, rest ${JSON.stringify([...new Set(rest)])}×${rest.length}): ${same && !bad ? 'ENS' : sameSets && !bad ? 'ENS GRUPPER (anden rækkefølge)' : `AFV ${bad}`}`);
    if (process.env.LPARAM) for (let g = 0; g < 8; g++) { const L = m.u32(m.u32(e + 0xc) + 4 * g); console.log(`   gruppe ${g}: +3c ${m.s16(L + 0x3c)} +3e ${m.s16(L + 0x3e)} +40 ${m.s16(L + 0x40)} +44 ${m.s8(L + 0x44)} +a9 ${m.s8(L + 0xa9)} +d9 ${m.u16(L + 0xd9).toString(16)} +3a ${m.s16(L + 0x3a)} comp ${m.s16(m.u32(L + 4))}`); }
    if (!same) console.log(`   exe  ${key(exe)}\n   spil ${key(ours)}`);
    return ret;
  }, true);
}
// ROWSPY=adr,…: rundens 0 kamprækker (+0/+2, slotindeks) før/efter de nævnte (thiscall på etapen)
for (const a of (process.env.ROWSPY ?? '').split(',').filter(Boolean).map((x) => parseInt(x, 16))) {
  const f = ALL[a]; if (!f) continue;
  const show = (e: number) => { const rp = m.u32(e + 0xad); if (!rp || rp > 0x80000000 && rp < 0x60000000) return '-'; const rows = m.u32(rp); const t = m.s16(m.u32(e + 0xa3) + 0x1a); return rows ? Array.from({ length: Math.min(t, 8) }, (_, k) => `${m.s16(rows + 0x35 * k)}-${m.s16(rows + 0x35 * k + 2)}`).join(' ') : '-'; };
  registerImpl(a, (cc, e, aa) => { let b = ''; try { b = show(e); } catch { b = '?'; } const r = f(cc, e, aa); let q = ''; try { q = show(e); } catch { q = '?'; } console.log(`   ROWS ${a.toString(16)} før ${b} efter ${q}`); return r; }, true);
}
// (exact-cl3) skygger: draw_phase2_groups 0x585ab0 og draw_quarter_finals 0x586330 (thiscall CL) mod cmEuroDraw med samme tal. Tabellens
// plads k i en gruppe = den oversatte 0x6826d0(k) (thiscall League) på en egen stak; klub = pegeren, land +0x53, landets omdømme +0x8e
const posOf = (league: number, k: number): number => {
  const R = new X86(c, m); R.esp = 0x320000 - 8; m.w32(R.esp, FAKE_RET); m.w32(R.esp + 4, k); R.ecx = league;
  runOn(R, (cc, e) => ALL[0x6826d0](cc, e, [])); return m.u32(R.eax) >>> 0;
};
const exeGroups = (e: number, from: number, n: number) => Array.from({ length: n }, (_, g) => { const L = m.u32(m.u32(e + 0xc) + 4 * (from + g)); return Array.from({ length: 4 }, (_, k) => m.u32(m.u32(L + 0xb1) + 0x3b * k) >>> 0); });
const hexG = (G: number[][]) => G.map((x) => x.map((y) => (y >>> 0).toString(16)).join(',')).join(' | ');
const randFrom = (used: { n: number; r: number }[], bad: { s: string }) => { let ri = 0; const f = (n: number) => { const u = used[ri++]; if (!u) { bad.s ||= `rand #${ri - 1} mangler (n ${n})`; return 0; } if (u.n !== n && !bad.s) bad.s = `rand #${ri - 1} n ${n} ≠ exe ${u.n}`; return u.r; }; return { f, ri: () => ri }; };
{
  const f = ALL[0x585ab0];
  registerImpl(0x585ab0, (cc, e, aa) => {
    const attempt = argsOf(aa, 1)[0] & 0xff;
    const list = Array.from({ length: 16 }, (_, i) => { const L = m.u32(m.u32(e + 0xc) + 4 * (i >> 1)); const club = posOf(L, i & 1), nat = m.u32(club + 0x53) >>> 0; return { club, group: i >> 1, place: i & 1, nation: nat, nationRep: m.s16(nat + 0x8e) }; });
    const r0 = rlog.length;
    const ret = f(cc, e, aa);
    if (attempt === 0) {
      const used = rlog.slice(r0), bad = { s: '' }, R = randFrom(used, bad);
      const srt = (G: number[][]) => G.map((x) => x.slice().sort((a, b) => a - b));   // League 0x68b100: rækkerne efter klubben
      const ours = srt(cmDrawPhase2Groups(list, R.f)), exe = srt(exeGroups(e, 8, 4));
      console.log(`  SKYGGE 585ab0 rand ${used.length} (lodtrækning ${R.ri()}, rest ${JSON.stringify([...new Set(used.slice(R.ri()).map((u) => u.n))])}): ${hexG(exe) === hexG(ours) && !bad.s ? 'ENS' : `AFV ${bad.s}`}`);
      if (hexG(exe) !== hexG(ours) || process.env.GROUPS) console.log(`   exe  ${hexG(exe)}\n   spil ${hexG(ours)}`);
    }
    return ret;
  }, true);
}
let qfList: number[] = [];
{
  const f0 = ALL[0x522e00];
  registerImpl(0x522e00, (cc, e, aa) => { const A = argsOf(aa, 3); if (A[1] === 8) qfList = Array.from({ length: 8 }, (_, i) => m.u32(A[2] + 4 * i) >>> 0); return f0(cc, e, aa); }, true);
  // kamptræet 0x5241e0 (exact-cltree): rand og træet (+0x06/+0x08/+0x12 pr. kamp) mod cmCupTree
  const ft = ALL[0x5241e0];
  registerImpl(0x5241e0, (cc, e, aa) => {
    const r0 = rlog.length;
    const ret = ft(cc, e, aa);
    const used = rlog.slice(r0), bad = { s: '' }, R = randFrom(used, bad);
    const nr = m.s16(e + 0x3c), rows = m.u32(e + 0xa3);
    const ties = Array.from({ length: nr }, (_, r) => m.s16(rows + 0x68 * r + 0x1a)), fixed = ties.map((_, r) => (m.u16(rows + 0x68 * r + 0xd) & 0x200) !== 0);
    let ours = ''; try { ours = cmCupTree(ties, fixed, R.f).map((l) => l.map((x) => `${x.round}:${x.tie}${x.a ? 'a' : 'b'}`).join(' ')).slice(0, -1).join(' | '); } catch (err) { bad.s ||= String(err); }
    const exe = ties.slice(0, -1).map((k, r) => Array.from({ length: k }, (_, t) => { const T = m.u32(m.u32(e + 0xad) + 4 * r) + 0x35 * t; return `${m.s16(T + 0x12)}:${m.s16(T + 6)}${m.s16(T + 8) ? 'a' : 'b'}`; }).join(' ')).join(' | ');
    console.log(`  SKYGGE 5241e0 runder ${ties.join('/')} rand ${used.length} [${used.map((u) => `${u.n}→${u.r}`).join(' ')}] (træ ${R.ri()}): ${ours === exe && !bad.s && R.ri() === used.length ? 'ENS' : `AFV ${bad.s}`}\n   exe  ${exe}\n   spil ${ours}`);
    return ret;
  }, true);
  const f = ALL[0x586330];
  registerImpl(0x586330, (cc, e, aa) => {
    const table = Array.from({ length: 4 }, (_, g) => { const L = m.u32(m.u32(e + 0xc) + 4 * (8 + g)); return [0, 1, 2, 3].map((k) => posOf(L, k)); });
    const r0 = rlog.length;
    const ret = f(cc, e, aa);
    const used = rlog.slice(r0), bad = { s: '' }, R = randFrom(used, bad);
    const ours = cmDrawQuarterFinals(table, R.f);
    const same = ours.join(',') === qfList.join(',');
    console.log(`  SKYGGE 586330 rand ${used.length} (lodtrækning ${R.ri()}, rest ${JSON.stringify(used.slice(R.ri()).map((u) => u.n))}): ${same && !bad.s ? 'ENS' : `AFV ${bad.s}`}`);
    if (!same || process.env.GROUPS) console.log(`   exe  ${qfList.map((x) => x.toString(16)).join(',')}\n   spil ${ours.map((x) => (x >>> 0).toString(16)).join(',')}`);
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
  stack.push(`#${i}`); try { fn(c, o, [0xae2c90, 0]); } catch (err) { console.log(`#${i} ${f.toString(16)} FEJL ${String(err).slice(0, 160)} ${process.env.TRACE ? (err as Error).stack!.split("\n").map((x) => x.trim().split(" ")[1]).filter((x) => /^f_/.test(x)).join(" < ") : ""}`); } stack.length = 0;
  if (rlog.length > r0) console.log(`#${i} ${f.toString(16)} rand ${rlog.length - r0}`);
  tot += rlog.length - r0;
}
console.log(`efter: pulje ${(m.u32(0xde1f60) - 0xaa2454) / 4} forskydning ${m.u32(0xde1f5c)} crt ${m.u32(0xad6c30).toString(16)}`);
console.log(`i alt rand ${tot}; uoversatte kald: ${[...missing].map(([a, k]) => `${a.toString(16)}×${k}`).join(' ') || '–'}`);
// CMPDAY=<iso>: sammenlign turneringens etaper (CMPCOMP, standard CL #326) med oraklets dagsbillede (s1-3.9.60-e1, taget før 0x4c7ac0 samme dag)
if (process.env.CMPDAY) {
  const { loadDaySnap, readDaySnapIndex } = await import('./oracle-days');
  const ix = readDaySnapIndex()!; const o = loadDaySnap(ix, ix.snaps.find((s) => s.iso === process.env.CMPDAY)!);
  const ci = +(process.env.CMPCOMP ?? 326), co = m.u32(arr + 4 * ci), oo = o.u32(o.u32(0xadadfc) + 4 * ci);
  console.log(`CMP pulje ${(o.u32(0xde1f60) - 0xaa2454) / 4} crt ${o.u32(0xad6c30).toString(16)}; comp ${co.toString(16)}/${oo.toString(16)}`);
  const hx = (mm: typeof m, a: number, n: number) => Array.from({ length: n }, (_, i) => mm.u8(a + i).toString(16).padStart(2, '0')).join('');
  console.log(` vi  ${hx(m, co, 0x60)}\n orc ${hx(o, oo, 0x60)}`);
  const ns = m.s16(co + 0x3e) || 8;
  for (let k = 0; k < 16; k++) { const a = m.u32(m.u32(co + 0xc) + 4 * k), b = o.u32(o.u32(oo + 0xc) + 4 * k); if (!a && !b) continue; console.log(` etape ${k}: ${a.toString(16)} ${b.toString(16)}`); if (a && b && process.env.CMPN) console.log(`  vi  ${hx(m, a, +process.env.CMPN)}\n  orc ${hx(o, b, +process.env.CMPN)}`); }
  void ns;
  // dyb sammenligning af etaperne: bytes ens bortset fra heap-pegere (vores ≥ 0x60000000 i bumpheapen, størrelse ved −4) – pegerne følges 3 niveauer
  let diffs = 0; const seen = new Set<number>();
  const deep = (a: number, b: number, path: string, d: number) => {
    if (seen.has(a)) return; seen.add(a);
    const n = Math.min(m.u32(a - 4), 0x4000);
    for (let i = 0; i < n; i++) {
      const pa = i + 4 <= n ? m.u32(a + i) : 0, pb = o.u32(b + i);
      if (pa >= 0x60000000 && pa < m.u32(0x5ffffff0) && pb >= 0x70000000 && pb < 0x80000000) { if (d < 3) deep(pa, pb, `${path}+${i.toString(16)}`, d + 1); i += 3; continue; }
      if (m.u8(a + i) !== o.u8(b + i)) { if (diffs++ < +(process.env.CMPMAX ?? 30)) console.log(`  AFV ${path}+${i.toString(16)}: vi ${m.u8(a + i).toString(16)} orc ${o.u8(b + i).toString(16)}`); }
    }
  };
  for (let k = 0; k < 16; k++) { const a = m.u32(m.u32(co + 0xc) + 4 * k), b = o.u32(o.u32(oo + 0xc) + 4 * k); if (a >= 0x60000000 && b) deep(a, b, `etape${k}`, 0); }
  if (process.env.CMPROW) { const a = m.u32(m.u32(m.u32(co + 0xc)) + 0xb1), b = o.u32(o.u32(o.u32(oo + 0xc)) + 0xb1); for (let r = 0; r < 4; r++) console.log(`  række ${r}\n   vi  ${hx(m, a + 0x3b * r, 0x3b)}\n   orc ${hx(o, b + 0x3b * r, 0x3b)}`); }
  if (process.env.CMP76) for (let k = 0; k < 12; k++) { const a = m.u32(m.u32(co + 0xc) + 4 * k), b = o.u32(o.u32(oo + 0xc) + 4 * k); const rows = (mm: typeof m, x: number) => Array.from({ length: 4 }, (_, r) => mm.u32(mm.u32(x + 0xb1) + 0x3b * r).toString(16)).join(','); console.log(`  etape ${k} +76 vi ${m.u32(a + 0x76).toString(16)} orc ${o.u32(b + 0x76).toString(16)} | hold vi ${rows(m, a)} orc ${rows(o, b)}`); }
  console.log(`CMP dyb: ${seen.size} blokke, ${diffs} afvigende bytes`);
}
if (process.env.RLOG) for (const x of rlog) console.log(`R ${x.n} ${x.r} ${x.who}`);
// QFROWS=1: kvartfinalens etape 12 – rundens kamprækker (+0 hold a, +2 hold b) mod klub-id'erne (+0) i 2. gruppespils grupper
if (process.env.QFROWS) {
  const co = m.u32(arr + 4 * 326), st = m.u32(m.u32(co + 0xc) + 4 * 12);
  const rows = m.u32(m.u32(st + 0xad)), ties = m.s16(m.u32(st + 0xa3) + 0x1a);
  console.log(`QF kampe ${ties}: ${Array.from({ length: ties }, (_, k) => `${m.s16(rows + 0x35 * k)}-${m.s16(rows + 0x35 * k + 2)}`).join(' ')}`);
  for (let k = 8; k < 12; k++) { const L = m.u32(m.u32(co + 0xc) + 4 * k); console.log(` G2 ${k - 8}: ${Array.from({ length: 4 }, (_, r) => m.s32(m.u32(m.u32(L + 0xb1) + 0x3b * r))).map((p) => m.s32(p)).join(',')}`); }
}
