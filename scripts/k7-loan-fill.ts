// tr-loan r3 (5/12): oraklets 0x83f3a0-kald på LEJEPLADSER (rolle 0xb, +0x24 bit 0) hos engelske klubber fra en fntrace-optagelse – én linje pr.
// kald: dato, klub, division, plads, +3 grænse, +7 budget, +0xb, mål før → efter, tilfældige tal, dybde. Par: k7-loan-fill-ours.ts.
//   npx tsx scripts/k7-loan-fill.ts ~/cm0102-engine/oracle/fntrace/loan0321.fnt [ALL=1: også ikke-lejepladser]
import { readCalls, cstr } from './fntrace/fnt';
import type { SparseMem } from '../src/game/cmMem';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const div = (m: SparseMem, cl: number) => { const nat = m.u32(cl + 0x53); if (!nat || cstr(m, nat + 4) !== 'England') return 'X'; const dv = m.u32(cl + 0x57); return TIER[dv ? cstr(m, dv + 4) : ''] ?? 'NL'; };
for (const c of readCalls(process.argv[2], { fns: new Set([0x83f3a0]) })) {
  if (c.adr !== 0x83f3a0 || !c.mem) continue;
  const m = c.mem, slot = c.args[0] >>> 0, cl = c.args[1] >>> 0;
  if (m.u8(slot) !== 0xb || (!process.env.ALL && !(m.u8(slot + 0x24) & 1))) continue;
  const d = div(m, cl); if (d === 'X') continue;
  let after = m.s32(slot + 0xf);
  for (const [a, b] of c.writes ?? []) for (let i = 0; i < b.length; i++) if (a + i >= slot + 0xf && a + i < slot + 0x13) {
    const k = a + i - (slot + 0xf); after = (after & ~(0xff << (8 * k))) | (b[i] << (8 * k));
  }
  const slm = m.u32(m.u32(0xde1f54) + 0x856), C = m.u32(0xae23b4);
  const idx = (slot - m.u32(m.u32(slm + 0xdc) + 9 * ((cl - C) / 0x245))) / 0x25;
  console.log(JSON.stringify([c.iso, cstr(m, cl + 4, 50), d, idx, m.u8(slot + 0x24), m.s32(slot + 3), m.s32(slot + 7), m.s32(slot + 0xb), m.s32(slot + 0xf), after, c.rands.length, c.depth, c.args[2] | 0]));
}
