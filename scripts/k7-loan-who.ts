// tr-loan (4/12): oraklets spillere (staff-id) – klub efter kontrakten og navn, i et dagbillede (s1 e1).
//   IDS=1962,5614 DAY=2002-03-01 npx tsx scripts/k7-loan-who.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!;
const e = ix.snaps.find((x) => x.iso === (process.env.DAY ?? '2002-03-01'))!;
const m = loadDaySnap(ix, e);
const C = m.u32(0xae23b4), St = m.u32(0xae23bc);
for (const id of (process.env.IDS ?? '1962,5614').split(',').map(Number)) {
  const k = getContract(m, St + 0x6e * id);
  const cl = k ? m.s32(k + 4) : -1;
  console.log(id, 'klub', cl, cl >= 0 ? str(m, C + 0x245 * cl + 4) : '-');
}
