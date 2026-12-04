// Oraklets klubber i ét land med felterne, collect_european_clubs 0x904040 sorterer efter (0x905ce0): omdømme +0x80, sidste division +0x5b
// (club_comp +0x69), placering +0x5f, og Europa-pladsen +0x1db/+0x1df. Bemærk: for lande, der ikke spilles, er +0x5b/+0x5f nulstillet EFTER sorteringen.
//   SNAP=<indeks> npx tsx scripts/oracle-euro-order.ts "Czech Republic"
import { loadDaySnap, readDaySnapIndex } from './oracle-days';

const ix = readDaySnapIndex();
if (!ix) throw new Error('ingen dagsbilleder');
const si = Number(process.env.SNAP ?? 0);
const m = loadDaySnap(ix, ix.snaps[si]);
const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), N = m.u32(0xae235c);
const want = process.argv[2] ?? 'Czech Republic';
for (let i = 0; i < N; i++) {
  const a = C + 0x245 * i;
  const nat = m.u32(a + 0x53);
  if (!nat || str(nat + 4) !== want) continue;
  const d = m.u32(a + 0x5b), cur = m.u32(a + 0x57);
  console.log([i, m.u32(a), str(a + 4), 'rep', m.u16(a + 0x80), 'cur', cur ? m.u32(cur) : '-', 'last', d ? `${m.u32(d)}/${m.u16(d + 0x69)}` : '-', 'pos', m.u8(a + 0x5f),
    'e', m.u32(a + 0x1db) | 0, m.u8(a + 0x1df), 'n11c', m.u8(nat + 0x11c)].join(' '));
}
