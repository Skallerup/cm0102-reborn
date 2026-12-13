// Nøglelandstabellens fire rækker uden land (0xb63d60, rækkerne 0–3) i et orakelbillede: turneringerne og 0x48ce10-prædikatet (udgaven færdig)
// regnet statisk efter 0x521e00 (cup-klassen) / 0x689ad0 (League-klassen, uden sideeffekterne). Til cmReserves.ts seasonUpdate (0x5d5ae0).
//   npx tsx scripts/res-rows-snap.ts ~/cm0102-engine/oracle/runs/ph-5d5ae0-keep-snap/pre-5d5ae0-226-2001.bin
import { loadSnap } from './ct-snap';
const f = process.argv[2];
const m = loadSnap(f);
const h = (x: number) => (x >>> 0).toString(16);
const s16 = (a: number) => (m.u16(a) << 16) >> 16;
const s32 = (a: number) => m.u32(a) | 0;
const tab = m.u32(0xadadfc);
console.log('today', s16(0xae2c90), s16(0xae2c92), 'last', s16(0xae2c80), s16(0xae2c82));
function cupDone(c: number, a1: number): boolean | string {
  const vf = m.u32(m.u32(c) + 0x10);
  if (vf === 0x521e00) {
    if (!m.u8(c + 0xb1)) return false;
    if (a1 === 1 && m.u8(c + 0x44) === 0xff) {
      const n30 = s32(c + 0x30);
      for (let i = 0; i <= n30; i++) { const st = m.u32(m.u32(c + 0xc) + 4 * i); const r = cupDone(st, 0); if (r !== true) return r; }
      if (n30 < s32(c + 0x2c) - 1) return false;
    }
    return true;
  }
  if (vf === 0x689ad0) {
    const t = m.u32(c + 0xb1);
    if (!t || m.u8(c + 0xb5) || !m.u32(c + 0x45)) return false;
    const ff = m.u8(c + 0x44) === 0xff, dd = m.u32(c + 0xdd);
    if (!ff && dd) return true;
    if (!dd) {
      let a7 = s16(c + 0xa7); const nt = s16(c + 0x3e);
      if (a7 === -1 && nt > 0) a7 = ((nt - 1) * s16(c + 0x3c)) << 16 >> 16;
      for (let i = 0; i < nt; i++) if (((m.u8(t + 0x11 + 0x3b * i) << 24) >> 24) < a7) return false;
    }
    if (a1 === 1 && ff) {
      const n30 = s32(c + 0x30);
      for (let i = 0; i <= n30; i++) { const st = m.u32(m.u32(c + 0xc) + 4 * i); const r = cupDone(st, 0); if (r !== true) return r; }
      if (n30 < s32(c + 0x2c) - 1) return false;
    }
    return true;
  }
  return 'vf' + h(vf);
}
for (let r = 0; r < 4; r++) {
  const row = 0xb63d60 + r * 0x48;
  const n = s32(row + 0xc), lst = m.u32(row + 0x10);
  console.log('row', r, 'day', m.u16(row + 0x15), 'n', n);
  for (let i = 0; i < n; i++) {
    const c = m.u32(lst + 4 * i); if (!c) continue;
    const id = m.u32(m.u32(c + 4));
    const vt = m.u32(c);
    const chain: string[] = [];
    let x = s32(c + 0x20);
    while (x >= 0) { const cc = m.u32(tab + 4 * x); chain.push(`${x}:${String(cupDone(cc, 1))}`); x = s32(cc + 0x20); }
    console.log(' comp', id, 'vt', h(vt), 'vc', h(m.u32(vt + 0xc)), 'v10', h(m.u32(vt + 0x10)), 'v2c', h(m.u32(vt + 0x2c)), '+1c', s32(c + 0x1c), 'yr', s16(c + 0x40), 'b1', m.u8(c + 0xb1), '+44', m.u8(c + 0x44), '+2c', s32(c + 0x2c), '+30', s32(c + 0x30), 'done', cupDone(c, 1), 'chain', chain.join(','));
  }
}
