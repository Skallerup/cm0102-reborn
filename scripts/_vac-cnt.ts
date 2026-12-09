// dq-vacstaff r3: oraklets [esp+0xf] (0x844540(klub,0xb) + 0x53c590(klub,0,0)) og divisionsgyldigheden for Arsenal 14–22/7 (frø 1)
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
import { slCall, slmOf } from '../src/game/cmShortlist';
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
for (const e of ix.snaps.filter((s) => s.iso >= '2001-07-14' && s.iso <= '2001-07-22')) {
  const m = loadDaySnap(ix, e);
  let seed = 1;
  const base: CmCtx = { m, rand: (k) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return k > 0 ? (seed >>> 8) % k : 0; },
    call: (adr, ...a) => { if (adr === 0x5a0590) return getClubFinance_5a0590(base, a[0]); if (adr === 0x846920 || adr === 0x849f00 || adr === 0x844780) return slCall(c, adr, slmOf(m), ...a); if (adr === 0x8cca10) return slCall(c, adr, m.u32(0xde1f54), ...a); return cmMemCall(base, adr, ...a); } };
  const c = genCtx(base);
  const C = m.u32(0xae23b4), n = m.s32(0xae236c);
  let club = 0;
  for (let i = 0; i < n; i++) { const a = C + 0x245 * i; let s = ''; for (let k = 4; k < 40; k++) { const ch = m.u8(a + k); if (!ch) break; s += String.fromCharCode(ch); } if (s === 'Arsenal') { club = a; break; } }
  const slm = slmOf(m);
  const marked = slCall(c, 0x844540, slm, club, 0xb) & 0xff, squad = slCall(c, 0x53c590, 0, club, 0, 0) & 0xff;
  const divp = m.u32(club + 0x57), di = divp ? m.s32(divp) : -1;
  const div = !!divp && di > -1 && di < m.s32(0xae2378) && m.u32(m.u32(0xadadfc) + 4 * di) !== 0;
  console.log(e.iso, 'arsenal', m.s32(club), 'rep', m.s16(club + 0x80), 'marked', marked, 'squad', squad, 'cnt', (marked + squad) & 0xff, 'div', di, div);
}
