// (exact-awards 13/12) AWARD_MANAGER::process_date 0x413540 (0x5cd9e2, this = [0xad9c60], arg 0xae2c90) på et før-billede.
//   npx tsx scripts/awards-shadow.ts <før-billede.bin>
// Før-billedet: dagsløkken kalder 0x922ee0, 0x62b7b0, 0x556240, 0x9035a0(1), 0x413540 – så ph-62b7b0-snap/post-62b7b0-<dag>-<år>.bin + de
// oversatte 0x556240/0x9035a0 = før-billedet for 0x413540. Kørt med originalens talrække af billedet (memRand).
import { loadSnap } from './ct-snap';
import { memRand } from './lib/memRand';
import type { CmCtx } from '../src/game/cmMem';
import { GEN } from '../src/game/cmGen';
import { GEN_CT } from '../src/game/cmGen/indexCt';
import { registerImpl, setCrt } from '../src/game/cmGen/x86';
import { msvcQsort } from '../src/game/engine/grid/subs';
import { crtPow } from '../src/game/engine/crtMath';
import '../src/game/sim';
import { bestRated, pickManagerOfMonth, winnerRepPlayer, winnerRepStaff, ENGLAND_AWARDS } from '../src/game/cmAwards';
import type { GameState } from '../src/game/types';
import { readdirSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { installWinFs, FS } from './lib/winFs';

const args = process.argv.slice(2);
const m = loadSnap(args[0]);
// oraklets filer ved fasens start (0x86c8c0 → staff history.tmp)
installWinFs();
{ const pf = basename(args[0]).replace(/\.bin$/, '.'); for (const f of readdirSync(dirname(args[0]))) if (f.startsWith(pf) && !f.endsWith('.bin')) FS.preload.set(f.slice(pf.length).toLowerCase(), new Uint8Array(readFileSync(join(dirname(args[0]), f)))); }
const missing = new Map<number, number>();
const rnd = memRand(m);
const rlog: string[] = [];
const c = { m, rand: (n: number) => { const r = rnd(n); rlog.push(`${n}:${r}`); return r; }, call: (a: number) => { missing.set(a, (missing.get(a) ?? 0) + 1); return 0; } } as unknown as CmCtx;
type F = (c: CmCtx, e: number, a: number[]) => number;
const ALL = { ...GEN, ...GEN_CT } as Record<string, F>;
for (const [k, g] of Object.entries(ALL)) registerImpl(+k, g, true);
setCrt(msvcQsort, crtPow);
const u32 = (a: number) => m.u32(a) >>> 0;
const isoAt = (a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
console.log(`dato ${isoAt(0xae2c90)}`);
// spion: kald, der afgør priserne
const SPY = (process.env.SPY ?? '7671c0,767330,767580,9304f0,930880,412f00,8b0140,766e10').split(',').map((x) => parseInt(x, 16));
for (const a of SPY) {
  const f = ALL[a];
  registerImpl(a, (cc, e, aa) => { console.log(`  ${a.toString(16)} this=${e.toString(16)} args=${aa.slice(0, 6).map((x) => (x >>> 0).toString(16)).join(',')}`); return f ? f(cc, e, aa) : (missing.set(a, (missing.get(a) ?? 0) + 1), 0); }, !!f);
}
// (b) skygge: MONTH_RATINGS::find_best_player 0x768130 (thiscall ratings, (division-id, maxAlder)) mod spillets cmAwards.bestRated på
//     samme array (rækkefølge før kaldet): [+0 array, +4 antal], poster 0xc B: +0 staff, +4 division, +8 sum (word), +0xa kampe, +0xb alder.
//     Spillerens klub/division nu: staff +0x39 → klub +0x57 → division +0 (0x7681c0).
const SB = u32(0xae23bc);
const MR: { n: number; eq: number; ne: string[] } = { n: 0, eq: 0, ne: [] };
const f768130 = ALL[0x768130];
registerImpl(0x768130, (cc, e, aa) => {
  const arr = u32(e), n = m.s32(e + 4), div = aa[0] | 0, maxAge = ((aa[1] << 24) >> 24);
  const g = { players: {} as Record<number, unknown>, clubs: {} as Record<number, unknown> } as unknown as GameState;
  const r: Record<number, [string, number, number, number]> = {}; const o: number[] = [];
  for (let i = 0; i < n; i++) {
    const q = arr + 0xc * i, sid = m.s32(q); const pid = sid + 1;
    r[pid] = [String(m.s32(q + 4)), m.u16(q + 8), m.s8(q + 0xa), m.s8(q + 0xb)]; o.push(pid);
    const cp = u32(SB + 0x6e * sid + 0x39); const dp = cp ? u32(cp + 0x57) : 0;
    const cid = cp ? m.s32(cp) + 1 : 0;
    (g.players as Record<number, unknown>)[pid] = { id: pid, club: cid };
    if (cid) (g.clubs as Record<number, unknown>)[cid] = { id: cid, league: dp ? String(m.s32(dp)) : undefined };
  }
  const pg = bestRated(g, { mr: { y: 0, m: 0, r, o } }, div === -1 ? '' : String(div), maxAge);
  const ret = f768130(cc, e, aa) >>> 0;
  const ex = ret ? m.s32(ret) + 1 : 0;
  MR.n++; if (ex === pg) MR.eq++; else MR.ne.push(`div ${div} maxAlder ${maxAge} n ${n}: exe staff ${ex - 1} spil ${pg - 1}`);
  console.log(`  768130 div ${div} maxAlder ${maxAge} n ${n}: exe ${ex - 1} spil ${pg - 1}${ex === pg ? '' : '  AFV'}`);
  return ret;
}, true);
// (c) skygge: Staff_Records::find_manager_of_the_month 0x86f950 (thiscall [0xdd7f00], (division-indeks)) mod cmAwards.pickManagerOfMonth på
//     billedets rækker: [0xadadfc][div] +0x43 = 2 (liga), +0x3e rækker, +0xb1 (0x3b B, +0 klub), klub +0xcf manager, staff +0x39 klub,
//     +0x3e/+0x40 ankommet (dag, år), 0x86f5b0(staff, 1) +0xce månedens point. Dato i dag − 2 uger.
const MM: { n: number; eq: number; ne: string[] } = { n: 0, eq: 0, ne: [] };
const f86f950 = ALL[0x86f950], f86f5b0 = ALL[0x86f5b0];
const isoOf = (day: number, yr: number) => new Date(Date.UTC(yr, 0, 1 + day)).toISOString().slice(0, 10);
const mmShadow: F = (cc, e, aa) => {
  const comp = u32(u32(0xadadfc) + 4 * aa[0]);
  const today = isoAt(0xae2c90), two = new Date(Date.parse(today) - 14 * 864e5).toISOString().slice(0, 10);
  const cands: { club: number; ok: boolean; joined: string; pts: number }[] = [];
  let ties = 0;
  if (m.u8(comp + 0x43) === 2) {
    const rows = u32(comp + 0xb1), n = m.s16(comp + 0x3e);
    for (let i = 0; i < n; i++) {
      const cp = u32(rows + 0x3b * i), sp = u32(cp + 0xcf);
      const ok = !!sp && !!u32(sp + 0x39);
      const rec = ok ? f86f5b0(cc, e, [sp, 1]) >>> 0 : 0;
      cands.push({ club: m.s32(cp) + 1, ok: ok && !!rec, joined: ok ? isoOf(m.s16(sp + 0x3e), m.s16(sp + 0x40)) : '', pts: rec ? m.s32(rec + 0xce) : 0 });
    }
  }
  const pg = pickManagerOfMonth(cands, two);
  ties = cands.filter((x) => x.ok && x.joined <= two && x.pts === pg.pts && pg.pts > 0).length - 1;
  const ret = f86f950(cc, e, aa) >>> 0;
  const exClub = ret ? m.s32(u32(ret + 0x39)) + 1 : 0;
  const exRowClub = ret ? (cands.find((_x, i) => u32(u32(u32(comp + 0xb1) + 0x3b * i) + 0xcf) === ret)?.club ?? 0) : 0;
  MM.n++; if (exRowClub === pg.club) MM.eq++; else MM.ne.push(`div ${aa[0]}: exe klub ${exRowClub - 1} spil ${pg.club - 1}`);
  console.log(`  86f950 div ${aa[0]} rækker ${cands.length} (kandidater ${cands.filter((x) => x.ok && x.joined <= two && x.pts > 0).length}, lige ${ties}): exe klub ${exRowClub - 1} (staff+0x39 klub ${exClub - 1}, point ${pg.pts}) spil ${pg.club - 1}${exRowClub === pg.club ? '' : '  AFV'}`);
  return ret;
};
registerImpl(0x86f950, mmShadow, true);
// (d) skygge (exact-awards2): award_raise_winner_reputation 0x412f00 (cdecl: staff-post, overdraget klub, a3, a4, a5 = prisens +0x19 spillerpris)
//     før/efter mod cmAwards.winnerRepPlayer (+0x61 +9/+b/+d) / winnerRepStaff (+0x69 +8/+a/+c); samme land = klub +0x53 mod staff +0x1a.
//     Kalderens a3/a4 (prisens +0x15/+0x17) mod spillets ENGLAND_AWARDS-rep for samme slags (spiller/manager).
// 0x86c8c0 (add_month_award_record: staff history.tmp + kontrakttilbud) udenfor skyggen – CRT-bunken/-filerne er ikke sat op her (exact-phase kører den)
//   I stedet: porten af 0xbe3-grenen (0x86cb62, cmAwards.thanksNews_58a070) på billedets felter – kontrakten 0x4cf5a0/0x4cf5f0 (+0x45), Loyalty +0x59,
//   Professionalism +0x5b; hvert gennemløb = ét rand(Loyalty) @0x86cb8b (sammenlign med oraklets log: grep 'R .* 86cb8b').
const BE3: string[] = [];
if (!process.env.KEEP86C8C0) registerImpl(0x86c8c0, (cc, e, aa) => {
  const sp = aa[0] >>> 0; if (!sp || !aa[2]) return 0;
  const j1 = m.u8(sp + 0x3d), j2 = m.u8(sp + 0x28);
  if ([5, 12].includes(j1) || [5, 12].includes(j2) || !u32(sp + 0x61)) return 0;
  const cm = u32(0xae1050), k0 = ALL[0x4cf5a0](cc, cm, [sp]) >>> 0;
  if (!k0 || (m.u8(k0 + 0x35) & 0x3f) === 5) return 0;
  const ci = m.s32(k0 + 4), cp = ci >= 0 ? u32(0xae23b4) + 0x245 * ci : 0;
  const k = cp ? ALL[0x4cf5f0](cc, cm, [sp, cp]) >>> 0 : 0;
  if (!k) return 0;
  const b45 = m.s32(k + 0x45), loy = m.s8(sp + 0x59), prof = m.s8(sp + 0x5b);
  const go = !b45 && loy > 15 && prof > 10;
  BE3.push(`staff ${m.s32(sp)} b45 ${b45} loy ${loy} prof ${prof}${go ? ` → rand(${loy})` : ''}`);
  return 0;
}, false);
const RR: { n: number; eq: number; ne: string[]; reps: Set<string> } = { n: 0, eq: 0, ne: [], reps: new Set() };
const f412f00 = ALL[0x412f00];
const engReps = new Set(ENGLAND_AWARDS.filter((d) => d.kind === 'month' || d.kind === 'mgrMonth').map((d) => `${d.kind === 'month' ? 1 : 0}:${d.rep[0]}/${d.rep[1]}`));
registerImpl(0x412f00, (cc, e, aa) => {
  const sp = aa[0] >>> 0, cl = aa[1] >>> 0, a3 = (aa[2] << 16) >> 16, a4 = (aa[3] << 16) >> 16, a5 = aa[4] | 0;
  const same = !!cl && m.s32(cl + 0x53) === m.s32(sp + 0x1a);
  const pr = u32(sp + 0x61), sr = u32(sp + 0x69);
  const isP = !!pr && !!a5, isS = !isP && !a5 && !!sr;
  const rd3 = (b: number, o: number[]) => o.map((x) => m.s16(b + x)) as [number, number, number];
  const before = isP ? rd3(pr, [9, 0xb, 0xd]) : isS ? rd3(sr, [8, 0xa, 0xc]) : [0, 0, 0] as [number, number, number];
  const pg = isP ? winnerRepPlayer(before, a3, a4, same) : isS ? winnerRepStaff(before, a3, a4, same) : before;
  const ret = f412f00(cc, e, aa);
  const after = isP ? rd3(pr, [9, 0xb, 0xd]) : isS ? rd3(sr, [8, 0xa, 0xc]) : before;
  const ok = pg.every((x, i) => x === after[i]);
  const key = `${a5 ? 1 : 0}:${a3}/${a4}`; RR.reps.add(key);
  RR.n++; if (ok) RR.eq++; else RR.ne.push(`staff ${m.s32(sp)} ${before} → exe ${after} spil ${pg}`);
  console.log(`  412f00 staff ${m.s32(sp)} klub ${cl ? m.s32(cl) : -1} a3 ${a3} a4 ${a4} a5 ${a5} ${isP ? 'spiller' : isS ? 'staff' : 'intet'} samme ${+same}: ${before} → exe ${after} spil ${pg}${ok ? '' : '  AFV'}${engReps.has(key) ? '' : '  (rep ikke i ENGLAND_AWARDS)'}`);
  return ret;
}, true);
if (!process.env.NOPRE) {
  ALL[0x556240]?.(c, 0, []);
  ALL[0x9035a0]?.(c, 0, [1]);
  console.log(`før: rand ${rlog.length}`); rlog.length = 0;
}
ALL[0x413540](c, u32(0xad9c60), [0xae2c90]);
console.log(`0x413540: rand ${rlog.length} [${rlog.slice(0, 20).join(' ')}]`);
// ALLDIV=1: 0x86f950 også på alle andre ligaer i billedet (+0x43 = 2) – flere lande end England (kun logikken; priserne findes ikke dér)
if (process.env.ALLDIV) {
  const tab = u32(0xadadfc), dd = u32(0xdd7f00);
  for (let i = 0; i < Number(process.env.ALLDIV) || 0; i++) {
    let cp = 0; try { cp = u32(tab + 4 * i); if (!cp || m.u8(cp + 0x43) !== 2 || m.s16(cp + 0x3e) <= 0 || m.s16(cp + 0x3e) > 40) continue; } catch { continue; }
    if ([7, 8, 9, 10].includes(i)) continue;
    mmShadow(c, dd, [i]);
  }
}
console.log(`0x86c8c0/0xbe3: ${BE3.join(' | ')}`);
console.log(`0x412f00: ${RR.n} kald, ens ${RR.eq}, afv ${RR.ne.length}`);
console.log(`MONTH 0x86f950: ${MM.n} kald, ens ${MM.eq}, afv ${MM.ne.length}`);
console.log(`MONTH 0x768130: ${MR.n} kald, ens ${MR.eq}, afv ${MR.ne.length}`);
if (missing.size) console.log('ikke oversat:', [...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' '));
{ const t = u32(0xad9c60); const arr = u32(t + 8); const o: string[] = []; for (let k = 0; k < 30; k++) { const p = u32(arr + 4 * k); if (p) o.push(`${k}:${p.toString(16)}/vt${u32(p).toString(16)}`); }
  console.log(`AWARD_MANAGER ${t.toString(16)} +8 ${arr.toString(16)} objekter ${o.join(' ')} +c ${u32(t + 0xc).toString(16)} +10 ${u32(t + 0x10).toString(16)} +dc ${u32(t + 0xdc)}`); }
