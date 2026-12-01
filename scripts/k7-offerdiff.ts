// MÅLING: et stabsbuds tilbudsbytes (listen [[0xae1050]+0x34]) dag for dag i oraklets dagsbilleder – hvilke felter ændres, mens buddet er åbent. ID=<staff> FROM/TO
import { type CmCtx } from '../src/game/cmMem';
import { cmMemCall } from '../src/game/cmWageGame';
import { genCtx } from '../src/game/cmGen/impls';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { slCall, slmOf } from '../src/game/cmShortlist';
import { constructContract_85e410, setToDesiredContract_85fc50, calcContractValue_866830 } from '../src/game/cmContractWant';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-07-25', ID = +(process.env.ID ?? 5984);
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const prev = new Map<string, string>();
for (const e of ix.snaps) {
  if (e.iso < FROM || e.iso > TO) continue;
  const m = loadDaySnap(ix, e);
  const cm = m.u32(0xae1050), L = m.u32(cm + 0x34);
  if (!L) continue;
  const S = m.u32(0xae23bc), st = S + 0x6e * ID, CL = m.u32(0xae23b4);
  const base: CmCtx = { m, rand: () => 0, call: (adr, ...a) => {
    switch (adr) {
      case 0x5a0590: return getClubFinance_5a0590(base, a[0]);
      case 0x8cf470: return 0;
      case 0x846920: case 0x849f00: case 0x844780: return slCall(c, adr, slmOf(m), ...a);
      case 0x8cca10: return slCall(c, adr, m.u32(0xde1f54), ...a);
    }
    try { return cmMemCall(base, adr, ...a); } catch { return 0; }
  } };
  const c = genCtx(base);
  const L2 = 0x7e000000;
  const np = m.u32(st + 0x69);
  console.log(e.iso, 'rep', np ? m.s16(np + 0xa) : -1, 'offers', m.u8(st + 0x6d));
  for (let nd = m.u32(L + 2), k = 0; nd && k < 20000; nd = m.u32(nd + 6), k++) {
    const o = m.u32(nd);
    if (m.s32(o) !== ID) continue;
    let h = '';
    for (let i = 0; i < 0x6f; i++) h += m.u8(o + i).toString(16).padStart(2, '0');
    const key = String(m.s32(o + 4)) + '/' + m.u8(o + 0x61);
    const p = prev.get(key);
    const diff: string[] = [];
    if (p) for (let i = 0; i < 0x6f; i++) if (p.slice(2 * i, 2 * i + 2) !== h.slice(2 * i, 2 * i + 2)) diff.push(i.toString(16) + ':' + p.slice(2 * i, 2 * i + 2) + '>' + h.slice(2 * i, 2 * i + 2));
    const cl = CL + 0x245 * m.s32(o + 4);
    constructContract_85e410(m, L2);
    setToDesiredContract_85fc50(c, L2, st, cl, -1, m.u8(o + 0x4f) >> 4, m.u8(o + 0x61), 0, 0);
    const a = calcContractValue_866830(c, L2, st, L2) | 0;
    console.log('  ', key, 'a', a, 'w', m.s32(L2 + 0xc), 'so', m.s32(L2 + 8), 'crep', m.s16(cl + 0x80), 'fin', getClubFinance_5a0590(base, cl), 'b64', m.u8(cl + 0x64), 'adr', o.toString(16), p ? diff.join(' ') : 'NY ' + h);
    prev.set(key, h);
  }
}
