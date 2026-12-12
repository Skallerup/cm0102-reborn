// exact-nt (12/12): NationalTeams [0xb74318] +0x20 – tabellen fra 0x7771c0 (pr. klub-id 6 B: peger, kapacitet, antal; poster 9 B: dag u16, år u16, +8 antal)
// i et fasebillede. Brug: npx tsx scripts/nt-callup-oracle.ts <fil.bin> [fra-dato = 2001-08-30]
import { loadSnap } from './ct-snap';

const [file, from = '2001-08-30'] = process.argv.slice(2);
const m = loadSnap(file);
const str = (a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const nt = m.u32(0xb74318), tab = m.u32(nt + 0x20);
for (let id = 0; id < nc; id++) {
  const e = tab + id * 6, p = m.u32(e), cnt = m.u8(e + 5);
  const rows: string[] = [];
  for (let j = 0; j < cnt; j++) {
    const r = p + 9 * j, day = m.u16(r), yr = m.u16(r + 2);
    const d = new Date(Date.UTC(yr, 0, 1) + day * 864e5).toISOString().slice(0, 10);
    if (d >= from) rows.push(`${d}:${m.u8(r + 8)}`);
  }
  if (rows.length) console.log(`${id}\t${str(C + 0x245 * id + 4)}\t${rows.join(' ')}`);
}
