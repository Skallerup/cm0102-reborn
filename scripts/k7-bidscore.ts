// MÅLING: 0x4ce4e0's bv/a (tilbuddets værdi / kravet 0x85fc50 med s4 = +0x4f-nibblen) pr. åbent stabsbud i oraklets dagsbilleder, med DAGENS
// np+0xa (a) og med np+0xa fra budtidspunktet (aB, første billede hvor buddet ses). Plus personens klub (kontrakt) pr. dag. OUT=<json> FROM/TO
import { writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { type CmCtx, getContract } from '../src/game/cmMem';
import { cmMemCall } from '../src/game/cmWageGame';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { constructContract_85e410, setToDesiredContract_85fc50, calcContractValue_866830 } from '../src/game/cmContractWant';
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-09-15';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const L2 = 0x7e000000;
const iso = (m: any, a: number) => { const d = m.s16(a), y = m.u16(a + 2); return y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : ''; };
const born = new Map<string, number>(); // id|club|job -> np+0xa ved første syn
const rows: any[] = [];
const seen = new Set<number>();
const cls: Record<string, Record<number, number>> = {};
const miss = new Map<number, number>();
for (const e of ix.snaps) {
  if (e.iso < FROM || e.iso > TO) continue;
  const m = loadDaySnap(ix, e);
  const base: CmCtx = { m, rand: () => 0, call: (adr, ...a) => {
    switch (adr) {
      case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
      case 0x8cf470: return 0;
      case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
    }
    try { return cmMemCall(base, adr, ...a); } catch { miss.set(adr, (miss.get(adr) ?? 0) + 1); return 0; }
  } };
  const c = genCtx(base);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), cm = m.u32(0xae1050), L = m.u32(cm + 0x34);
  const CL = m.u32(0xae23b4);
  if (!L) continue;
  const clubOfStaff = (st: number) => { const con = getContract(m, st); return con ? m.s32(con + 4) : -1; };
  for (let nd = m.u32(L + 2), k = 0; nd && k < 20000; nd = m.u32(nd + 6), k++) {
    const o = m.u32(nd), id = m.s32(o);
    if (id < 0 || id >= n) continue;
    const st = S + 0x6e * id;
    if (m.u32(st + 0x61) || !m.u32(st + 0x69) || m.u8(o + 0x50) !== 0) continue;
    const ty = m.u8(o + 0x35) & 0x3f, job = m.u8(o + 0x61);
    if (ty === 5 || ty === 6) continue;
    seen.add(id);
    const np = m.u32(st + 0x69), rep = m.s16(np + 0xa), club = m.s32(o + 4);
    const key = `${id}|${club}|${job}`;
    if (!born.has(key)) born.set(key, rep);
    const s4 = m.u8(o + 0x4f) >> 4;
    const calc = (): number => {
      constructContract_85e410(m, L2);
      setToDesiredContract_85fc50(c, L2, st, CL + 0x245 * club, -1, s4, job, 0, 0);
      const a = calcContractValue_866830(c, L2, st, L2) | 0;
      const bv = calcContractValue_866830(c, o, st, L2) | 0;
      return a > 0 ? bv / a : 0;
    };
    const live = calc();
    // hele t som 0x4ce4e0 (cmContract.ts resolveContractOffers_4ce4e0) med dagens hukommelse
    const s8 = (v: number) => (v << 24) >> 24;
    const loyAdj = (s8(m.u8(st + 0x5b)) - s8(m.u8(st + 0x57)) + s8(m.u8(st + 0x59)) - 9) * 0.0033333333333333335;
    let score = live > 0 ? live - loyAdj : 0, x = 0, x1 = 0, x2 = 0;
    const slm = slmOf(m), clubP = CL + 0x245 * club;
    if (job !== 0xb) {
      x1 = slCall(c, 0x844780, slm, st, clubP, 0, job, 0);
      x = x1;
      if (job === 0xb || job === 0xc || job === 0xd || job === 0xf) { x2 = slCall(c, 0x846920, slm, st, clubP, 0, 0, s4, 0); x = (x2 + x) * 0.5; }
    } else { x2 = slCall(c, 0x846920, slm, st, clubP, 0, 0, s4, 0); x = x2; }
    const own = clubOfStaff(st) === club;
    if (own && !(score < 0.99) && !(x > 3.15)) x = 3.15;
    if (score < 0.6) score = 0;
    let f = 0;
    if (score >= 0.9) f = x > 3.15 ? x : 3.15; else if (score > 0.8 && x > 3.15) f = x; else if (score > 0.7 && x > 3.5) f = x;
    const t = f * score;
    const bornRep = born.get(key)!;
    m.w16(np + 0xa, bornRep);
    const atBid = calc();
    m.w16(np + 0xa, rep);
    rows.push({ iso: e.iso, id, club, job, od: iso(m, o + 0x51), rep, bornRep, live: +live.toFixed(3), loy: +loyAdj.toFixed(3), x: +x.toFixed(3), x1: +x1.toFixed(3), x2: +x2.toFixed(3), t: +t.toFixed(3), atBid: +atBid.toFixed(3), cl: clubOfStaff(st) });
  }
  const cd: Record<number, number> = (cls[e.iso] = {});
  for (const id of seen) cd[id] = clubOfStaff(S + 0x6e * id);
}
writeFileSync(process.env.OUT!, JSON.stringify({ rows, cls }));
console.log(rows.length, 'rækker', [...miss].map(([a, k]) => a.toString(16) + ':' + k).join(' '));
