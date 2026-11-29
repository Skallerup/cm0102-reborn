// K7i: er oraklets mester (Comp_Stats +0x73 "placeringen nu") den ægte mester? Udskriver Premier-tabellens rækker (bytes) fra ét dagsbillede og
// kontrollerer, om +0x73 følger point (3·sejre + uafgjorte, derefter målforskel). Kun oraklets side (hurtig).
//   TMPDIR=<scratch> npx tsx scripts/k7-tabprobe.ts [dato = 2002-05-30] [division = English Premier Division]
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';

const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const iso = process.argv[2] ?? '2002-05-30', DIV = process.argv[3] ?? 'English Premier Division';
const e = ix.snaps.filter((s) => s.iso <= iso).pop()!;
const m = loadDaySnap(ix, e);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const rows: { n: string; b: number[] }[] = [];
for (let i = 0; i < nc; i++) {
  const adr = C + 0x245 * i, dv = m.u32(adr + 0x57);
  if (!dv || str(dv + 4, 51) !== DIV) continue;
  const cp = m.u32(m.u32(0xadadfc) + 4 * m.s32(dv)), sp = cp ? m.u32(cp + 8) : 0;
  if (!sp) continue;
  const rs = m.u32(sp + 0xc), nr = m.s32(sp + 0x14);
  for (let k = 0; k < nr && k < 200; k++) if (m.s32(rs + 0x76 * k) === m.s32(adr)) {
    const r = rs + 0x76 * k, b: number[] = [];
    for (let j = 0; j < 0x76; j++) b.push(m.u8(r + j));
    rows.push({ n: str(adr + 4, 51), b });
    break;
  }
}
console.log(e.iso, DIV, rows.length, 'klubber');
for (const { n, b } of rows.sort((a, c) => a.b[0x73] - c.b[0x73])) console.log(n.padEnd(22), 'p', b[4], 'gf', b[0x69], 'ga', b[0x6a], 'pos', b[0x73], '| +5..+0x0f', b.slice(5, 16).join(','), '| +0x60..', b.slice(0x60, 0x76).join(','));
