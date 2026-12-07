// 0x541e60 mod oraklet: B-holdsparrenes trupper (club +0xd7) i oraklets hukommelse ved 0x524d70 (efter create_game), JSON til stdout.
//   npx tsx scripts/bteam-oracle.ts <fil.fnt>
import { readCalls, cstr } from './fntrace/fnt';
const [fnt] = process.argv.slice(2);
let call = null as any;
for (const c of readCalls(fnt, { fns: new Set([0x524d70]) })) if (c.adr === 0x524d70) { call = c; break; }
const m = call.mem;
const n = m.u32(0xae235c), base = m.u32(0xae23b4);
const out: any[] = [];
for (let i = 0; i < n; i++) {
  const a = base + 0x245 * i;
  if (!m.u8(a + 0x244)) continue;
  const slots: any[] = [];
  for (let k = 0; k < 50; k++) {
    const p = m.u32(a + 0xd7 + 4 * k);
    if (!p) { slots.push(null); continue; }
    const pl = m.u32(p + 0x61);
    slots.push([m.u32(p), pl ? (m.u16(pl + 0xb) << 16 >> 16) : null, pl ? m.u8(pl + 0xf) : null]);
  }
  out.push({ i, id: m.u32(a), name: cstr(m, a + 4), slots });
}
console.log(JSON.stringify(out));
