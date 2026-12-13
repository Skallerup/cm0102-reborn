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
import { bestRated } from '../src/game/cmAwards';
import type { GameState } from '../src/game/types';

const args = process.argv.slice(2);
const m = loadSnap(args[0]);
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
if (!process.env.NOPRE) {
  ALL[0x556240]?.(c, 0, []);
  ALL[0x9035a0]?.(c, 0, [1]);
  console.log(`før: rand ${rlog.length}`); rlog.length = 0;
}
ALL[0x413540](c, u32(0xad9c60), [0xae2c90]);
console.log(`0x413540: rand ${rlog.length} [${rlog.slice(0, 20).join(' ')}]`);
console.log(`MONTH 0x768130: ${MR.n} kald, ens ${MR.eq}, afv ${MR.ne.length}`);
if (missing.size) console.log('ikke oversat:', [...missing].map(([a, n]) => `${a.toString(16)}×${n}`).join(' '));
{ const t = u32(0xad9c60); const arr = u32(t + 8); const o: string[] = []; for (let k = 0; k < 30; k++) { const p = u32(arr + 4 * k); if (p) o.push(`${k}:${p.toString(16)}/vt${u32(p).toString(16)}`); }
  console.log(`AWARD_MANAGER ${t.toString(16)} +8 ${arr.toString(16)} objekter ${o.join(' ')} +c ${u32(t + 0xc).toString(16)} +10 ${u32(t + 0x10).toString(16)} +dc ${u32(t + 0xdc)}`); }
