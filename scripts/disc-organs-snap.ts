// Disciplinærorganerne i et orakelbillede: comp +0x50 (organ, s8; 0xff = intet) for alle turneringer i [0xadadfc] og nøglelandstabellens
// rækker (0xb63d60, +0x15 dag), samt organernes +0x17/+0x1b (nation/verdensdel) og antal poster +0x13 – til cmDiscipline.ts cmDiscSeason
// (0x556210 → organets vtbl[0] 0x7e7ed0).
//   npx tsx scripts/disc-organs-snap.ts ~/cm0102-engine/oracle/runs/ph-5d5ae0-keep-snap/pre-5d5ae0-226-2001.bin [rows]
import { loadSnap } from './ct-snap';
const m = loadSnap(process.argv[2]);
const s32 = (a: number) => m.u32(a) | 0;
const s8 = (a: number) => (m.u8(a) << 24) >> 24;
const tab = m.u32(0xadadfc);
const str = (a: number) => { let s = ''; for (let i = 0; i < 60; i++) { const ch = m.u8(a + i); if (!ch) break; s += String.fromCharCode(ch); } return s; };
const comp = (id: number) => { const c = m.u32(tab + 4 * id); return c ? { c, rb: s8(c + 0x50), name: str(m.u32(c + 4) + 4) } : null; };
if (process.argv[3] === 'rows') {
  for (let r = 0; r < 200; r++) {
    const row = 0xb63d60 + r * 0x48, n = s32(row + 0xc);
    if (n < 0 || n > 400) break;
    const ids: string[] = [];
    for (let i = 0; i < n; i++) { const c = m.u32(m.u32(row + 0x10) + 4 * i); if (c) ids.push(`${m.u32(m.u32(c + 4))}:${s8(c + 0x50)}`); }
    console.log('row', r, 'day', m.u16(row + 0x15), ids.join(' '));
  }
} else {
  for (let id = 0; id < 2000; id++) {
    let x;
    try { x = comp(id); } catch { break; }
    if (x && x.rb !== -1) console.log(id, x.rb, x.name);
  }
  const disc = m.u32(0xae28f0), bodies = m.u32(disc);
  for (let rb = 0; rb < 0x30; rb++) {
    const b = m.u32(bodies + 4 * rb);
    if (b) console.log('organ', rb, 'nat', s32(b + 0x17), 'kont', s32(b + 0x1b), 'poster', s32(b + 0x13), 'vt', m.u32(b).toString(16), 'vtbl[0]', m.u32(m.u32(b)).toString(16));
  }
}
