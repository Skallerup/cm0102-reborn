// tr-loan r3 (5/12): trupplanens tilstand pr. engelsk klub dag for dag i oraklets daglige billeder – genplanlægninger (+8 nulstillet) og porten
// 0x83cc88 (rand(omd + 1000) < rand(5000) → +4 = 0). Én JSON-linje pr. dag: [klub, division, +4, +8, omd +0x80, aktiv liga, lejepladser m. mål].
//   FROM=2002-03-01 TO=2002-03-31 npx tsx scripts/k7-loan-replan.ts > o.jsonl   · par: k7-loan-replan-ours.ts · analyse: k7-loan-replan-an.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
const FROM = process.env.FROM ?? '2002-03-01', TO = process.env.TO ?? '2002-03-31';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
for (const e of ix.snaps.filter((x) => x.iso >= FROM && x.iso <= TO)) {
  const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const slm = m.u32(m.u32(0xde1f54) + 0x856), ents = m.u32(slm + 0xdc), comps = m.u32(0xadadfc);
  const rows: unknown[] = [];
  for (let cix = 0; cix < nc; cix++) {
    const club = C + 0x245 * cix, nat = m.u32(club + 0x53);
    if (!nat || str(m, nat + 4) !== 'England') continue;
    const dv = m.u32(club + 0x57), t = TIER[dv ? str(m, dv + 4) : ''] ?? 'NL';
    const active = !!m.u8(nat + 0x11c) && !!dv && m.u32(comps + 4 * m.u32(dv)) !== 0;
    const ent = ents + 9 * cix, base = m.u32(ent);
    let loans = 0;
    if (base) for (let i = 0; i < 40; i++) { const s = base + 37 * i; if (m.u8(s) === 0xb && m.u8(s + 0x24) & 1 && m.s32(s + 0xf) >= 0 && m.s32(s + 0xf) !== m.s32(s + 0x13)) loans++; }
    rows.push([str(m, club + 4), t, m.u8(ent + 4), m.u8(ent + 8), m.s16(club + 0x80), active ? 1 : 0, loans]);
  }
  console.log(JSON.stringify({ iso: e.iso, rows }));
}
