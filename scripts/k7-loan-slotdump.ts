// tr-loan (4/12): lejepladser (rolle 0xb, +0x24 bit 0) hos engelske klubber dag for dag i oraklets daglige billeder (s1 e1):
// ændringer i mål +0xf, indehaver +0x13, bud +0x17, beløb +0xb og trupplanens tæller +8.
//   [CIX=679] [TIERS=PL,D1,D2,D3] FROM=2002-02-24 TO=2002-02-27 npx tsx scripts/k7-loan-slotdump.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
const CIX = process.env.CIX ? +process.env.CIX : -1, FROM = process.env.FROM ?? '2002-02-24', TO = process.env.TO ?? '2002-02-27';
const TIERS = (process.env.TIERS ?? 'PL,D1,D2,D3').split(',');
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const prev = new Map<string, string>();
for (const e of ix.snaps.filter((x) => x.iso >= FROM && x.iso <= TO)) {
  const m = loadDaySnap(ix, e);
  const C = m.u32(0xae23b4), nc = m.s32(0xae235c), St = m.u32(0xae23bc);
  const grp = (a: number) => { if (!a) return '-'; if (str(m, m.u32(a + 0x53) + 4) !== 'England') return 'X'; const dv = m.u32(a + 0x57); return TIER[dv ? str(m, dv + 4) : ''] ?? 'NL'; };
  const slm = m.u32(m.u32(0xde1f54) + 0x856), ents = m.u32(slm + 0xdc);
  for (let cix = 0; cix < nc; cix++) {
    if (CIX >= 0 && cix !== CIX) continue;
    const club = C + 0x245 * cix, t = grp(club); if (!TIERS.includes(t)) continue;
    const ent = ents + 9 * cix, base = m.u32(ent); if (!base) continue;
    for (let i = 0; i < 40; i++) {
      const s = base + 37 * i; if (m.u8(s) !== 0xb || (process.env.BUY ? m.u8(s + 0x24) & 1 : !(m.u8(s + 0x24) & 1))) continue;
      const f = m.s32(s + 0xf), h = m.s32(s + 0x13);
      let tg = '-'; if (f >= 0 && f !== h) { const k = getContract(m, St + 0x6e * f); tg = k ? grp(C + 0x245 * m.s32(k + 4)) + (str(m, C + 0x245 * m.s32(k + 4) + 4) === 'Arsenal' ? ':ARS' : '') : '?'; }
      const st = `f=${f}[${tg}] h=${h} x17=${m.s32(s + 0x17)} b=${m.s32(s + 0xb)} x7=${m.s32(s + 7)}`;
      const key = `${cix}/${i}`;
      if (prev.get(key) !== st) console.log(`${e.iso} ${t} ${str(m, club + 4)} ${key} +4=${m.u8(ent + 4)} +8=${m.u8(ent + 8)} ${st}`);
      prev.set(key, st);
    }
  }
}
