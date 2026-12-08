// dq-04: oraklets klub +0x80 pr. dag (engelske klubber) – Δ pr. ugedag og måned (sum over klubber / antal klubber)
import { readFileSync } from 'node:fs';
import { readDaySnapIndex, loadDaySnap } from './oracle-days';
const ix = readDaySnapIndex(process.env.DAYSNAP)!;
const str = (m: any, a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
let prev: Map<string, number> | null = null; let prevIso = '';
const NAMES = new Set<string>(process.env.NAMES ? JSON.parse(readFileSync(process.env.NAMES, 'utf8')) : []);
const agg = new Map<string, number>(); let N = 0;
const big: string[] = [];
for (const e of ix.snaps) {
  const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const cur = new Map<string, number>();
  for (let i = 0; i < nc; i++) { const a = C + 0x245 * i; if (str(m, m.u32(a + 0x53) + 4) !== 'England' || (NAMES.size && !NAMES.has(str(m, a + 4)))) continue; cur.set(str(m, a + 4), m.s16(a + 0x80)); }
  if (prev) {
    N = cur.size;
    const wd = (new Date(e.iso + 'T00:00:00Z').getUTCDay() + 6) % 7; const mo = e.iso.slice(0, 7);
    let s = 0, neg1 = 0;
    for (const [k, v] of cur) { const d = v - (prev.get(k) ?? v); s += d; if (d === -1) neg1++; if (Math.abs(d) >= 300) big.push(`${e.iso} ${k} ${d}`); }
    agg.set(`${mo} wd${wd}`, (agg.get(`${mo} wd${wd}`) ?? 0) + s);
    agg.set(`${mo} tot`, (agg.get(`${mo} tot`) ?? 0) + s);
    if (process.env.DAILY) console.log(e.iso, 'wd' + wd, 'sum', s, 'n(-1)', neg1);
  }
  prev = cur; prevIso = e.iso;
}
console.log('N', N);
for (const [k, v] of [...agg].sort()) console.log(k, (v / N).toFixed(2));
console.log('BIG\n' + big.join('\n'));
