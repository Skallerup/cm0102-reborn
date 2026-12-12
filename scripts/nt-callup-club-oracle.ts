// exact-nt (12/12): landsholdslisterne (club +0xd7) i et fasebillede: med <klubnavn> de lister, der har spillere fra klubben (staff-id, navn,
// +0x5e, +0x24); uden: alle landsholds (id ≥ nc − 2·nn) listestørrelser og navne.
//   npx tsx scripts/nt-callup-club-oracle.ts <fil.bin> [klubnavn]
import { loadSnap } from './ct-snap';

const [file, club] = process.argv.slice(2);
const m = loadSnap(file);
const str = (a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), nc = m.s32(0xae235c), nn = m.s32(0xae2350);
const sname = (s: number) => str(m.u32(s + 0xc)) || `${str(m.u32(s + 4))} ${str(m.u32(s + 8))}`.trim();
if (!club) console.log(`nc ${nc} nn ${nn}`);
for (let id = club ? 0 : nc - 2 * nn; id < nc; id++) {
  const c = C + 0x245 * id;
  const names: string[] = [];
  for (let i = 0; i < 50; i++) {
    const s = m.u32(c + 0xd7 + 4 * i);
    if (!s) continue;
    const k = m.u32(s + 0x39);
    if (!club) { names.push(`${sname(s)}[${k ? str(k + 4) : '-'}]`); continue; }
    if (!k || str(k + 4) !== club) continue;
    console.log(`${str(c + 4)} (${id}) staff ${m.s32(s)} ${sname(s)} +0x5e ${m.u8(s + 0x5e).toString(16)} +0x24 ${m.u32(s + 0x24) ? m.s32(m.u32(s + 0x24)) : 0}`);
  }
  if (!club && names.length) console.log(`${id}\t${str(c + 4)}\t${names.length}\t${names.join('; ')}`);
}
