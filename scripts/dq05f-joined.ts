// dq-05f: oraklets staff +0x3e (dag s16, år s16 – kom til klubben) for en klubs trup + manager +0xcf, dagsbillede 14/7.
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === (process.argv[3] ?? '2001-07-14'))!);
const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const jd = (st: number) => `${str(m.u32(st + 8))}#${m.s32(st)}:${m.s16(st + 0x3e)}/${m.s16(st + 0x40)}`;
for (let i = 0; i < nc; i++) {
  const ca = C + 0x245 * i; if (str(ca + 4) !== process.argv[2]) continue;
  const out: string[] = [];
  for (let j = 0; j < 50; j++) { const st = m.u32(ca + 0xd7 + 4 * j); if (st) out.push(jd(st)); }
  console.log(`mgr ${jd(m.u32(ca + 0xcf))} | ${out.join(' ')}`);
}
