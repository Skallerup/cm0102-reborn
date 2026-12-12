// exact-nt (12/12): NationalTeams [0xb74318] +0x24 (0x7775c0: klubber med kamp omkring landskampdagen → 1/2/3) i et fasebillede – kun klubber ≠ 0.
//   npx tsx scripts/nt-clubtab-oracle.ts <billede.bin> [klubnavn,…]
import { loadSnap } from './ct-snap';

const [file, names] = process.argv.slice(2);
const m = loadSnap(file);
const str = (a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const nt = m.u32(0xb74318), t = m.u32(nt + 0x24);
console.log(`[nt+0x24] = ${t.toString(16)}`);
const want = names ? new Set(names.split(',')) : null;
const out: string[] = [];
for (let id = 0; id < nc && t; id++) {
  const nm = str(C + 0x245 * id + 4);
  if (want ? want.has(nm) : m.u8(t + id)) out.push(`${nm}=${m.u8(t + id)}`);
}
console.log(out.length, out.join(' '));
