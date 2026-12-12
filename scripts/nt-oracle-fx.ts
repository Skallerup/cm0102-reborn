// exact-nt (12/12): oraklets engelske ligakampe (fixtures_<år>.tmp, comp 7–10) på datoerne – klubnavne fra et fasebillede.
//   npx tsx scripts/nt-oracle-fx.ts <files-mappe> <billede.bin> <dato,dato,…>
import { readFileSync } from 'node:fs';
import { loadSnap } from './ct-snap';

const [dir, snap, ds] = process.argv.slice(2);
const m = loadSnap(snap);
const str = (a: number, n = 51) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4);
const want = new Set(ds.split(','));
const b = readFileSync(`${dir}/fixtures_2001.tmp`);
const v = new DataView(b.buffer, b.byteOffset, b.byteLength), n = v.getInt32(0, true);
for (let k = 0; k < n; k++) {
  const o = 4 + k * 79, comp = v.getInt32(o, true);
  if (comp < 7 || comp > 10) continue;
  const d = new Date(Date.UTC(v.getUint16(o + 40, true), 0, 1) + v.getUint16(o + 42, true) * 864e5).toISOString().slice(0, 10);
  if (!want.has(d)) continue;
  console.log(`${d} ${comp} ${str(C + 0x245 * v.getInt32(o + 12, true) + 4)} - ${str(C + 0x245 * v.getInt32(o + 16, true) + 4)}`);
}
