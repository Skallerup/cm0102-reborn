// K7 leje: 0x84b6f0 med oraklets RIGTIGE plads (bid_trace-sporet 28/1-02: 745 → 5640) på dagsbilledet; viser ud, staff+0x52 og resultatet
// npx tsx scripts/k7-loan-slot.ts <dato> [CM_GEN_FAST=0]
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const iso = process.argv[2] ?? '2002-01-28';
const m = loadDaySnap(ix, ix.snaps.find((s) => s.iso === iso)!);
let seed = 12345; const log: string[] = [];
const base: CmCtx = {
  m, rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
  probe: (a, v) => log.push(`0x${a.toString(16)}=${v}`),
  call: (adr, ...a) => {
    switch (adr) {
      case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
      case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
    }
    const v = cmMemCall(base, adr, ...a); log.push(`host0x${adr.toString(16)}=${v}`); return v;
  },
};
const c = genCtx(base);
const P = [0x0b,0x01,0x00,0x55,0x57,0x00,0x00,0x2c,0x82,0x01,0x00,0xdd,0x27,0x00,0x00,0x08,0x16,0x00,0x00,0x1e,0x0c,0x00,0x00,0xff,0xff,0xff,0xff,0x46,0x01,0xd1,0x07,0x00,0x00,0x00,0x00,0x18,0x0a];
const POST = 0x7f000000, OUT = 0x7f000100;
P.forEach((b, i) => m.w8(POST + i, b));
const sid = 5640, rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), k = K + 80 * m.s32(rows + 79 * sid), st = m.u32(0xae23bc) + 0x6e * sid;
const club = m.u32(0xae23b4) + 745 * 0x245;
console.log(iso, 'staff+52', m.s32(st + 0x52), 'k35', m.u8(k + 0x35).toString(16), 'k49', m.u8(k + 0x49), 'kslut', m.u16(k + 0x2f));
const r = c.call(0x84b6f0, POST, k, club, OUT);
console.log('84b6f0 =', r, 'ud', m.s32(OUT), 'staff+52 efter', m.s32(st + 0x52), log.slice(0, 30).join(' '));
