// dq-36: spor af fyringsovervejelsen 0x69aba0 i oraklets dagsbilleder (engelske klubber): w6 sat til 4275 (beskyttelse), d18 ændret
// (pressenyhed), b2|=2 (afgang), w6×0,9 (bestyrelsen beholder manageren)
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { homedir } from 'node:os';
const str = (m: any, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const d = process.env.DIR ?? 's1-3.9.60-e1';
const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/${d}`)!;
let prev: Map<number, { w6: number; d18: string; b2: number; mgr: number }> | null = null;
const cnt: Record<string, number> = {};
for (const e of ix.snaps.filter((x) => x.iso >= '2001-08-01' && x.iso <= (process.env.UNTIL ?? '2001-12-31'))) {
  const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c), MM = m.u32(0xb67a44);
  const cur = new Map();
  for (let i = 0; i < nc; i++) {
    const a = C + 0x245 * i; if (str(m, m.u32(a + 0x53) + 4, 51) !== 'England' || !m.u32(a + 0x57)) continue;
    const rb = m.u32(MM) + 0x49 * i;
    const v = { w6: m.s16(rb + 6), d18: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => m.u8(rb + 0x18 + k)).join('.'), b2: m.u8(rb + 2), mgr: m.u32(a + 0xcf) };
    cur.set(i, v);
    const o = prev?.get(i); if (!o || o.mgr !== v.mgr || !o.mgr) continue;
    const ev: string[] = [];
    if (v.w6 === 4275 && o.w6 < 4275) ev.push('prot');
    if (v.d18 !== o.d18) ev.push('news');
    if ((v.b2 & 2) && !(o.b2 & 2)) ev.push('SACK');
    if (o.w6 <= 4275 && v.w6 < o.w6 && Math.abs(v.w6 - Math.trunc(o.w6 * 0.9)) <= 60 && !ev.includes('SACK')) ev.push('x0.9?');
    for (const x of ev) cnt[x] = (cnt[x] ?? 0) + 1;
    if (ev.length && process.env.V) console.log(e.iso, str(m, a + 4, 51), o.w6, '→', v.w6, ev.join(','));
  }
  prev = cur;
}
console.log(d, JSON.stringify(cnt));
