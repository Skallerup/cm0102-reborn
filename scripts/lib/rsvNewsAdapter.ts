// (exact-postmatch2 12/12) 0x7e6f70 – reserveturneringens resultatnyhed 0x25 ("X Reserves win/draw/lose"), kaldt pr. reservekamp i kampdagen.
// Spillets regel (cmReserveMatches.ts rsvNews): for hver side en nyhed, når klubben er et menneskes (isHumanClub = 0x600a50(klub, 1, 1, 0, 0) –
// også på ferie, som 0x7875e0) og han IKKE styrer reserverne (rsvCtrlFlag = +0x9a05 via 0x5fd480 for en klub med reservehold).
// Skygge: adapteren regner spillets antal nyheder for kampen, den oversatte kører (svar null), og ved udgangen (0x7e7254/0x7e725a før ret 0x7e7270) sammenlignes
// med nyhedstællerens fremskridt (News [0xb7431c] +0x10 = sidste nyheds-id; 0x77bbe0 tæller op pr. nyhed).
// Kampposten (arg 0): +0x1c/+0x20 klubberne, +0x40/+0x41 reservesiden (1 = klubbens reservehold).
import type { CmCtx } from '../../src/game/cmMem';
import { TRACE, type X86 } from '../../src/game/cmGen/x86';
import type { PortAd } from './portAdapters';

export const RSV_STATS = { calls: 0, eq: 0, ne: 0, news: 0 };
const NEWS = 0xb7431c;
let pend: { m: CmCtx['m']; id0: number; want: number; fx: number } | null = null;
let wrapped = false;
const counter = (m: CmCtx['m']) => m.s32((m.u32(NEWS) >>> 0) + 0x10);
function onRet() {
  if (wrapped) return; wrapped = true;
  const orig = TRACE.f;
  TRACE.on = true;
  TRACE.f = (pc: number, R: X86) => {
    if (pend && (pc === 0x7e7254 || pc === 0x7e725a)) {   // blokstarterne før ret 0x7e7270 (0x7e725a: landsholdsudgangen)
      const P = pend; pend = null;
      const got = counter(P.m) - P.id0;
      RSV_STATS.news += got;
      if (got === P.want) RSV_STATS.eq++; else { RSV_STATS.ne++; console.log(`RSV afv kamp ${P.fx.toString(16)}: oversat ${got} nyheder, spillet ${P.want}`); }
    }
    return orig ? orig(pc, R) : 0;
  };
}
process.on('exit', () => { if (RSV_STATS.calls) console.log(`RSV 0x7e6f70 kald ${RSV_STATS.calls}: ens ${RSV_STATS.eq} afv ${RSV_STATS.ne} (nyheder ${RSV_STATS.news})`); });

function rsvAd(c: CmCtx, _ecx: number, a: number[]): number | null {
  const m = c.m, fx = a[0] >>> 0;
  let want = 0;
  for (const side of [0, 1]) {
    const club = m.u32(fx + (side ? 0x20 : 0x1c)) >>> 0, res = m.u8(fx + (side ? 0x41 : 0x40));
    if (!club || !c.call(0x600a50, club, 1, 1, 0, 0)) continue;                         // isHumanClub
    const mgr = m.u32(club + 0xcf) >>> 0;
    if (res && mgr && c.call(0x5fd480, mgr)) continue;                                    // rsvCtrlFlag (kun klubbens reservehold)
    want++;
  }
  if (process.env.RSVSAB === '1' && want) want++;   // kontrollen: en nyhed for meget skal fanges
  RSV_STATS.calls++;
  onRet();
  pend = { m, id0: counter(m), want, fx };
  return null;
}

export function rsvNewsAdapters(closure: Set<number>): PortAd[] {
  return closure.has(0x7e6f70) ? [{ adr: 0x7e6f70, name: 'cmReserveMatches.rsvNews (0x7e6f70 nyheden 0x25, skygge: antal nyheder pr. kamp)', f: rsvAd as PortAd['f'] }] : [];
}
