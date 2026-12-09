// dq-divcheck: oraklets divisionsgyldighed (0x84a38f–0x84a3a8) + rep>0x128e pr. klub, dag 14/7 frø 1
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((s) => s.iso >= (process.env.DAY ?? '2001-07-14'))!;
const m = loadDaySnap(ix, e);
const C = m.u32(0xae23b4), n = m.s32(0xae236c), T = m.u32(0xadadfc), L = m.s32(0xae2378);
const str = (a: number) => { let s = ''; for (let k = 0; k < 60; k++) { const ch = m.u8(a + k); if (!ch) break; s += String.fromCharCode(ch); } return s; };
const byDiv = new Map<string, [number, number, number, string[]]>();
let tot = 0, valid = 0;
for (let i = 0; i < n; i++) {
  const a = C + 0x245 * i, divp = m.u32(a + 0x57), di = divp ? m.s32(divp) : -1;
  const ok = !!divp && di > -1 && di < L && m.u32(T + 4 * di) !== 0;
  const nat = m.u32(a + 0x53) ? m.s32(m.u32(a + 0x53)) : -1;
  const k = `${nat}:${di}`; const r = byDiv.get(k) ?? [0, 0, 0, []]; r[0]++; if (ok) r[1]++; if (m.s16(a + 0x80) > 0x128e) r[2]++; if (r[3].length < 2) r[3].push(str(a + 4)); byDiv.set(k, r);
  tot++; if (ok) valid++;
}
console.log(e.iso, 'L', L, 'klubber', n, 'gyldig', valid);
// tabelposter != 0
let nz = 0; for (let i = 0; i < L; i++) if (m.u32(T + 4 * i)) nz++; console.log('tabelposter≠0', nz);
for (const [k, r] of [...byDiv].sort((a, b) => b[1][0] - a[1][0]).slice(0, +(process.env.TOP ?? 25))) console.log(k, r[0], 'gyldig', r[1], 'rep>4750', r[2], r[3].join('|'));
