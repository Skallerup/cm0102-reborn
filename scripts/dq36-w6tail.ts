// dq-36: oraklets tillidshale (w6) for engelske klubber pr. billede + daglige forløb for udvalgte klubber
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { homedir } from 'node:os';
const str = (m: any, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const d = process.env.DIR ?? 's1-3.9.60-e1';
const FROM = process.env.FROM ?? '2001-08-01', TO = process.env.TO ?? '2001-12-31', STEP = +(process.env.STEP ?? 7);
const TRACE = (process.env.TRACE ?? '').split(',').filter(Boolean);
const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/${d}`)!;
let k = 0;
for (const e of ix.snaps.filter((x) => x.iso >= FROM && x.iso <= TO)) {
  const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c), MM = m.u32(0xb67a44);
  const tr: string[] = []; let n1 = 0, n2 = 0, n3 = 0, n = 0;
  for (let i = 0; i < nc; i++) {
    const a = C + 0x245 * i; if (str(m, m.u32(a + 0x53) + 4, 51) !== 'England') continue;
    if (!m.u32(a + 0x57)) continue;
    const rb = m.u32(MM) + 0x49 * i, w6 = m.s16(rb + 6); n++;
    if (w6 <= 4275) n1++; if (w6 <= 3500) n2++; if (w6 <= 3000) n3++;
    const nm = str(m, a + 4, 51);
    if (TRACE.some((t) => nm.startsWith(t))) tr.push(`${nm.slice(0, 12)} w6=${w6} w8=${m.s16(rb + 8)} b2=${m.u8(rb + 2)} w10=${m.s16(rb + 0x10)} w12=${m.s16(rb + 0x12)} w14=${m.s16(rb + 0x14)} w16=${m.s16(rb + 0x16)} mgr=${m.u32(a + 0xcf) & 0xffff}`);
  }
  if (TRACE.length) { for (const t of tr) console.log(e.iso, t); }
  else if (k++ % STEP === 0) console.log(`${e.iso} n=${n} ≤4275:${n1} ≤3500:${n2} ≤3000:${n3}`);
}
