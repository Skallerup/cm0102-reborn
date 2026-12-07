//   npx tsx scripts/dev-orc-ca.ts <ud.json> 2001-07-14 2001-11-14 …  (dagsbilleder s1; [CA, PA, fødselsår, klubbens land, division])
// dq-16: oraklets CA/PA/fødselsår pr. staff-id (alle med spillerpost) på udvalgte dage → JSON
import { writeFileSync } from 'node:fs';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex()!;
const str = (m: any, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s; };
const out: Record<string, Record<number, unknown[]>> = {};
for (const iso of process.argv.slice(3)) {
  const e = ix.snaps.find((s) => s.iso === iso)!; const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364); const o: Record<number, unknown[]> = {};
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
    const y = m.u16(st + 0x12); o[id] = [m.s16(pr + 5), m.s16(pr + 7), y > 1850 && y < 2100 ? y : m.s16(st + 0x18)];
    const c = m.u32(st + 0x39); if (c) { o[id].push(str(m, m.u32(c + 0x53) + 4, 51), str(m, m.u32(c + 0x57) + 4, 51)); }
  }
  out[iso] = o; console.log(iso, Object.keys(o).length);
}
writeFileSync(process.argv[2], JSON.stringify(out));
