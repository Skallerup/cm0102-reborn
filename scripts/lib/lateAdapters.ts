// (exact-awol2 12/12) "For sent til træning" 0x5d6aa0 (cdecl, ingen argumenter) i skygge mod spillets cmLate.lateGo:
//   npx tsx scripts/exact-phase.ts ~/cm0102-engine/oracle/runs/ph-5d6aa0-keep-snap <dag> 2001 --phase 5d6aa0 --port 5d6aa0
// Den oversatte kører uændret (= oraklet, svar null); blokstarterne (TRACE) giver pr. staff i vinduet: adgangstjekkene bestået (0x5d6b7b – her
// tages randtilstanden), 0x547840/0x547810 ≠ 0 (0x5d6bb2/0x5d6bc9), bl (0x5d6bcc), r (0x5d6c3b), kontrakten (0x5d6c9b, edi +0x45) og 0x41a360
// (0x5d6ced). Ved slutningen (0x5d6d0c) køres spillets lateGo pr. staff med inddata læst af før-billedet – alderen som spillet regner den
// (ageOn af fødselsdatoen +0x10) og dagene som spillet (dayNum(i dag) − dayNum(+0x3e)) – og randtilstanden fra 0x5d6b7b (memRand);
// bl, r, udfald og antal træk sammenlignes. LATESAB=1: spillets bl +1 (kontrol: skal fanges).
import type { CmCtx } from '../../src/game/cmMem';
import { TRACE, type X86 } from '../../src/game/cmGen/x86';
import { lateGo } from '../../src/game/cmLate';
import { ageOn, ageCm } from '../../src/game/dates';
import { memRand } from './memRand';
import type { PortAd } from './portAdapters';

type M = CmCtx['m'];
export const LATE_SH = { staff: 0, gated: 0, eq: 0, ne: 0, ageOn: 0, ageCm: 0, ex: [] as string[] };
process.on('exit', () => {
  if (!LATE_SH.staff) return;
  console.log(`LATE 0x5d6aa0: ${LATE_SH.staff} staff i vinduet, ${LATE_SH.gated} forbi tjekkene, ens ${LATE_SH.eq} afv ${LATE_SH.ne}; alder ≠ +0x18: ageOn ${LATE_SH.ageOn}, ageCm ${LATE_SH.ageCm}`);
  for (const e of LATE_SH.ex.slice(0, 12)) console.log('  ' + e);
});
const s8 = (v: number) => (v << 24) >> 24;
const RS = [0xde1f60, 0xde1f5c, 0xad6c30];
const isoAt = (m: M, a: number): string => new Date(Date.UTC(m.s16(a + 2), 0, 1 + m.s16(a))).toISOString().slice(0, 10);
const dayNum = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);
type Rec = { st: number; rs: number[]; dis: boolean; fav: boolean; bl: number; r: number; k: number; go: boolean; rs1?: number[] };
let cur: { m: M; recs: Rec[] } | null = null;
let wrapped = false;
function onTrace() {
  if (wrapped) return; wrapped = true;
  const orig = TRACE.f;
  TRACE.on = true;
  TRACE.f = (pc: number, R: X86) => {
    const C = cur;
    if (C) {
      const m = C.m, last = C.recs[C.recs.length - 1];
      if (pc === 0x5d6ae6) LATE_SH.staff++;
      else if (pc === 0x5d6b7b) C.recs.push({ st: R.esi >>> 0, rs: RS.map((x) => m.u32(x)), dis: false, fav: false, bl: 0, r: -1, k: 0, go: false });
      else if (last && pc === 0x5d6bb2) last.dis = true;
      else if (last && pc === 0x5d6bc9) last.fav = true;
      else if (last && pc === 0x5d6bcc) last.bl = s8(R.ebx);
      else if (last && pc === 0x5d6c3b) last.r = s8(R.ebx);
      else if (last && pc === 0x5d6c9b) last.k = R.edi >>> 0;
      else if (last && pc === 0x5d6ced) { last.go = true; last.rs1 = RS.map((x) => m.u32(x)); }
      else if (last && pc === 0x5d6cf9 && !last.rs1) last.rs1 = RS.map((x) => m.u32(x));
      else if (pc === 0x5d6d0c) { cur = null; finish(m, C.recs); }
    }
    return orig ? orig(pc, R) : 0;
  };
}
function finish(m: M, recs: Rec[]) {
  const date = isoAt(m, 0xae2c90), keep = RS.map((x) => m.u32(x));
  for (const r of recs) {
    LATE_SH.gated++;
    const st = r.st, pl = m.u32(st + 0x61) >>> 0, dob = isoAt(m, st + 0x10), age18 = s8(m.u8(st + 0x18));
    const aOn = ageOn(dob, date), aCm = ageCm(dob, date);
    if (aOn !== age18) LATE_SH.ageOn++;
    if (aCm !== age18) LATE_SH.ageCm++;
    RS.forEach((x, j) => m.w32(x, r.rs[j]));
    const rand = memRand(m);
    const got = lateGo({
      prof: s8(m.u8(st + 0x5b)), wr: s8(m.u8(pl + 0x44)), inf: s8(m.u8(pl + 0x2f)), age: aOn, dis: r.dis, fav: r.fav,
      days: dayNum(date) - dayNum(isoAt(m, st + 0x3e)), b45: () => (r.k ? m.u32(r.k + 0x45) : null),
    }, rand);
    if (process.env.LATEDUMP) console.log(`LATEDUMP ${m.s32(st)} ${isoAt(m, st + 0x3e)} ${s8(m.u8(st + 0x5b))} ${s8(m.u8(pl + 0x44))} ${s8(m.u8(pl + 0x2f))} ${r.dis ? 1 : 0}${r.fav ? 1 : 0} ${r.k ? (m.u32(r.k + 0x45) >>> 0).toString(16) : '-'}`);
    if (process.env.LATESAB === '1') got.bl++;
    const rs1 = RS.map((x) => m.u32(x)), same = !r.rs1 || rs1.every((v, j) => v === r.rs1![j]);
    if (got.bl === r.bl && got.r === r.r && got.go === r.go && same) LATE_SH.eq++;
    else {
      LATE_SH.ne++;
      LATE_SH.ex.push(`staff ${m.s32(st)} ${date}: exe bl ${r.bl} r ${r.r} go ${r.go} | spil bl ${got.bl} r ${got.r} go ${got.go} rand ${same ? 'ens' : 'AFV'} (alder +0x18 ${age18} ageOn ${aOn} ageCm ${aCm}, +0x3e ${isoAt(m, st + 0x3e)})`);
    }
  }
  RS.forEach((x, j) => m.w32(x, keep[j]));
}
function lateAd(c: CmCtx): number | null {
  onTrace();
  cur = { m: c.m, recs: [] };
  return null;
}

export function lateAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x5d6aa0) ? [{ adr: 0x5d6aa0, name: 'cmLate.lateGo (0x5d6aa0 for sent til træning, skygge: bl/r/udfald pr. staff)', f: lateAd as PortAd['f'] }] : [];
}
