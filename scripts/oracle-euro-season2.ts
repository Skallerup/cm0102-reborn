// Oraklets Europa-deltagere for 2. sæson (seedingen 0x9035a0 i juni 2002): klubbens +0x1db/+0x1df pr. turnering og UefaSeeding +0x440
// (pokalernes tabende semifinalister, 0x905790).
//   npx tsx scripts/oracle-euro-season2.ts <daysnap-mappe> [dato=2002-06-29] [lande=England,Spain]
import { loadDaySnap, readDaySnapIndex } from './oracle-days';

const dir = process.argv[2];
const date = process.argv[3] ?? '2002-06-29';
const lands = (process.argv[4] ?? '').split(',').filter(Boolean);
const ix = readDaySnapIndex(dir);
if (!ix) throw new Error('ingen dagsbilleder');
const e = ix.snaps.find((s) => s.iso === date);
if (!e) throw new Error(`intet billede ${date}`);
const m = loadDaySnap(ix, e);
const str = (a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const C = m.u32(0xae23b4), N = m.u32(0xae235c);
const ids: [string, number][] = [['CL', m.u32(0x9cf6e8)], ['UEFA', m.u32(0x9cf6f0)], ['UIC', m.u32(0x9cf6f8)]];
for (const [nm, id] of ids) {
  const rows: string[] = [];
  for (let i = 0; i < N; i++) {
    const a = C + 0x245 * i;
    if (m.u32(a + 0x1db) !== id) continue;
    const nat = str(m.u32(a + 0x53) + 4);
    if (lands.length && !lands.includes(nat)) continue;
    rows.push(`${nat}|${str(a + 4)}(${m.u8(a + 0x1df)})`);
  }
  rows.sort();
  console.log(`${nm} ${rows.length}: ${rows.join(', ')}`);
}
const U = m.u32(0xde1f58);
const cn = (cid: number) => (cid < 0 || cid >= N ? '-' : str(C + 0x245 * cid + 4));
const sf: string[] = [];
for (let i = 0; i < 50; i++) { const cup = m.s32(U + 0x440 + 12 * i); if (cup === -1 || cup === 0) continue; sf.push(`${cup}:${cn(m.s32(U + 0x444 + 12 * i))}/${cn(m.s32(U + 0x448 + 12 * i))}`); }
console.log(`+0x440: ${sf.join(' ')}`);
// pokalhistorikken [0xae23d4] (0x1a bytes: +4 → turneringsposten (+0 id), +8 år, +0xa vinder, +0xe finalist – klubpointere; 0x4afd80, 0x540780);
// turneringerne i argv[5] (fx 351,352)
const H = m.u32(0xae23d4), HN = m.u32(0xae237c);
const want = (process.argv[5] ?? '').split(',').filter(Boolean).map(Number);
const pn = (p: number) => (p ? str(p + 4) : '-');
for (let i = 0; i < HN && want.length; i++) {
  const a = H + 0x1a * i, cp = m.u32(a + 4), comp = cp ? m.s32(cp) : -1;
  if (!want.includes(comp) || m.u16(a + 8) < 2000) continue;
  console.log(`hist ${comp} ${m.u16(a + 8)}: v=${pn(m.u32(a + 0xa))} f=${pn(m.u32(a + 0xe))} 3=${pn(m.u32(a + 0x12))}`);
}
