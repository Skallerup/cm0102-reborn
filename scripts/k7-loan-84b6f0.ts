// K7 leje: 0x84b6f0(post, hovedkontrakt, køber, &ud) og 0x4cda70 for en udlejet på oraklets dagsbillede (build_bid 0x8e6346–0x8e6444).
// npx tsx scripts/k7-loan-84b6f0.ts <dato> <staff> <køberklub>   (DIR=<daysnap>)
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { offerContract_4cda70 } from '../src/game/cmContract';
import { k3dHist, loanProbe, slotScan } from './lib/loanProbe';

const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const [iso, sid, bid] = [process.argv[2] ?? '2002-01-29', +(process.argv[3] ?? 5640), +(process.argv[4] ?? 745)];
const e = ix.snaps.find((s) => s.iso === iso)!;
const m = loadDaySnap(ix, e);
let seed = 12345;
const log: string[] = [];
const base: CmCtx = {
  m,
  rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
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
if (process.env.K3D) console.log('oraklet', iso, k3dHist(m));
else if (process.env.SLOTS) console.log('oraklet', iso, 'pladser', slotScan(c, m, m.s32(0xae235c), +iso.slice(0, 4) + (iso.slice(5) > '06-30' ? 1 : 0), log, !!process.env.V));
else if (sid) console.log('oraklet', iso, loanProbe(c, m, sid, bid, log, offerContract_4cda70));
else {
  // alle udlejede med hovedkontrakt, der udløber senest 30/6 i sæsonen: 0x868210 (FIFA-perioden) og 0x84b6f0's gren
  const rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050)), n = m.s32(0xae2364);
  const yEnd = +iso.slice(0, 4) + (iso.slice(5) > '06-30' ? 1 : 0);
  const tally = new Map<string, number>();
  for (let id = 0; id < n; id++) {
    const ki = m.s32(rows + 79 * id), li = m.s32(rows + 79 * id + 4);
    if (ki < 0 || li < 0) continue;
    const k = K + 80 * ki, y = m.u16(k + 0x2f);
    if (y !== yEnd) continue;
    log.length = 0;
    const POST = 0x7f000000, OUT = 0x7f000100; m.w8(POST, 0xb); m.w32(POST + 3, 1000); m.w32(POST + 0xb, 0);
    const r = c.call(0x84b6f0, POST, k, bid, OUT);
    const key = `868210=${log.find((s) => s.startsWith('0x868210'))?.slice(9)} t35=${m.u8(k + 0x35).toString(16)} 84b6f0=${r}`;
    tally.set(key, (tally.get(key) ?? 0) + 1);
    if (process.env.V) console.log(id, key, `start ${m.s16(k + 0x25)}/${m.u16(k + 0x27)}`, log.join(' '));
  }
  console.log('oraklet', iso, 'udlejede m. udløb', yEnd, [...tally].map(([k, v]) => `${k}: ${v}`).join(' | '));
}
