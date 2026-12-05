// tr-loan r4 (5/12): ikke-liga-klubbernes transferbudget 0x598800(0,0,0,1,0) og pladsernes +7 (0x83b6e0) i oraklets dagsbilleder.
// Én JSON-linje pr. klub: [frø, dato, klub, div, TB, saldo, omdømme, +0xc, +0x1c, åbne pladser, åbne m. +7>0, sum +7, entry +4, +8].  Par: k7-loan-budget-ours.ts.
//   SEEDS=1,2,3 DATES=2002-03-09,2002-03-23 TIERS=NL npx tsx scripts/k7-loan-budget.ts > o.jsonl
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { CmCtx } from '../src/game/cmMem';
import { genCtx } from '../src/game/cmGen/impls';
import { GEN } from '../src/game/cmGen/index';
import { getClubFinance_5a0590 } from '../src/game/cmWage';
import { cmMemCall } from '../src/game/cmWageGame';
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const TIERS = (process.env.TIERS ?? 'NL').split(',');
const dirOf = (s: string) => `${homedir()}/cm0102-engine/oracle/daysnap/${s === '1' ? 's1-3.9.60-e1' : `s${s}-3.9.60-e14`}`;
for (const seed of (process.env.SEEDS ?? '1,2,3').split(',')) {
  const ix = readDaySnapIndex(dirOf(seed))!;
  for (const d of (process.env.DATES ?? '2002-03-09,2002-03-23').split(',')) {
    const e = ix.snaps.find((s) => s.iso >= d)!;
    const m = loadDaySnap(ix, e);
    const base: CmCtx = { m, rand: () => 0, call: (adr, ...a) => (adr === 0x5a0590 ? getClubFinance_5a0590(base, a[0]) : cmMemCall(base, adr, ...a)) };
    const c = genCtx(base);
    const str = (a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const b = m.u8(a + i); if (!b) break; s += String.fromCharCode(b); } return s.trim(); };
    const C = m.u32(0xae23b4), nc = m.s32(0xae235c);
    const slm = m.u32(m.u32(0xde1f54) + 0x856), ents = m.u32(slm + 0xdc);
    const i64 = (a: number) => m.u32(a) + m.s32(a + 4) * 4294967296;
    for (let i = 0; i < nc; i++) {
      const cl = C + 0x245 * i;
      if (str(m.u32(cl + 0x53) + 4) !== 'England') continue;
      const dv = m.u32(cl + 0x57), t = TIER[dv ? str(dv + 4) : ''] ?? 'NL';
      if (!TIERS.includes(t)) continue;
      const fin = getClubFinance_5a0590(base, cl);
      if (!fin) continue;
      let tb = 0; try { tb = GEN[0x598800](c, fin, [0, 0, 0, 1, 0]) | 0; } catch { tb = NaN; }
      const ent = ents + 9 * i, sb = m.u32(ent);
      let open = 0, pos = 0, sum = 0;
      if (sb) for (let k = 0; k < 40; k++) { const s = sb + 37 * k; if (m.u8(s) !== 0xb || m.s32(s + 0xf) >= 0) continue; open++; const b7 = m.s32(s + 7); if (b7 > 0) { pos++; sum += b7; } }
      console.log(JSON.stringify([seed, e.iso, str(cl + 4), t, tb, i64(fin), m.s16(cl + 0x80), m.s32(fin + 0xc), m.s32(fin + 0x1c), open, pos, sum, sb ? m.u8(ent + 4) : -1, sb ? m.u8(ent + 8) : -1]));
    }
  }
}
