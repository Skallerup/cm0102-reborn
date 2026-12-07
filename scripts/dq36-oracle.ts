// dq-36: managerskifter i oraklets dagsbilleder (engelske klubber), årsag: tidligere manager ved anden klub / klubløs / væk
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
import { homedir } from 'node:os';
const str = (m: any, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dirs = (process.env.DIRS ?? 's1-3.9.60-e1,s2-3.9.60-e14,s3-3.9.60-e14').split(',');
const UNTIL = process.env.UNTIL ?? '2002-07-01';
for (const d of dirs) {
  const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/${d}`)!;
  const snaps = ix.snaps.filter((e) => e.iso <= UNTIL);
  const step = d.includes('-e1') && !d.includes('e14') ? 14 : 1;
  let prev: Map<string, number> | null = null; const start = new Map<string, number>();
  let k = 0; const ev: string[] = [];
  for (const e of snaps) {
    if (k++ % step) continue;
    const m = loadDaySnap(ix, e);
    const S = m.u32(0xae23bc), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
    const nm = (sp: number) => sp ? (str(m, m.u32(sp + 0xc)) || `${str(m, m.u32(sp + 4))} ${str(m, m.u32(sp + 8))}`) : '-';
    const cur = new Map<string, number>();
    for (let i = 0; i < nc; i++) {
      const a = C + 0x245 * i; if (str(m, m.u32(a + 0x53) + 4, 51) !== 'England') continue;
      cur.set(str(m, a + 4, 51), m.u32(a + 0xcf));
    }
    if (!prev) { for (const [c, p] of cur) start.set(c, p); }
    else for (const [c, p] of cur) {
      const o = prev.get(c); if (o === p) continue;
      const oc = o ? m.u32(o + 0x39) : 0, oj = o ? m.u8(o + 0x3d) : -1;
      const why = !o ? 'ny (tom før)' : oc ? `→ ${str(m, oc + 4, 51)} (job ${oj})` : (m.u32(o + 0x61) || m.u32(o + 0x69)) ? `klubløs (job ${oj})` : 'væk';
      ev.push(`${e.iso} ${c}: ${nm(o)} ${why} | ny ${p ? nm(p) : '-'}`);
    }
    prev = cur;
  }
  const chg = [...prev!].filter(([c, p]) => start.get(c) !== p).length;
  console.log(`== ${d}: ${ev.length} skift, ${chg}/${prev!.size} klubber med anden manager ved ${snaps.at(-1)!.iso}`);
  for (const l of ev) console.log('  ' + l);
}
