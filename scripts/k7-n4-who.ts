// K7 u24: hvem får forkontrakttilbuddene (aftalte fremtidige, tidsnibble 4 + kontrakttilbud +0x2f) hos oraklet pr. ISO (standard 18/5-02)?
// 0x8d0780(…, 1) giver kun beløb, når alderen på kontraktens udløbsdag (+0x2d) < 24 (0x53ab90) og 0x5446d0 for begge klubbers lande (ellers 0).
// Tæller pr. (u24 ved udløb, beløb, sælgerens land England, køberens land England).  npx tsx scripts/k7-n4-who.ts [iso]
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';

const ISO = process.argv[2] ?? '2002-05-18';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const yrsInt = (a: string, b: string) => { const [ya, ma, da] = a.split('-').map(Number), [yb, mb, db] = b.split('-').map(Number); let y = yb - ya; if (mb < ma || (mb === ma && db < da)) y--; return y; };
const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!, e = ix.snaps.find((x) => x.kind === 'k' && x.iso >= ISO)!, m = loadDaySnap(ix, e);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const S = m.u32(0xae23bc), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
const cNat = (ix: number) => (ix >= 0 && ix < nc ? str(m.u32(C + 0x245 * ix + 0x53) + 4, 51) : '');
const tm = m.u32(0xde1f54), offers = m.u32(tm), fut = m.u32(tm + 0x920), nf = m.s32(tm + 0x928);
const h: Record<string, number> = {};
const ages: Record<string, number> = {};
for (let i = 0; i < nf; i++) {
  const o = m.u32(offers + 4 * m.s32(fut + 12 * i + 8));
  if (!o || (m.u8(o + 0x30) & 0xf) !== 4 || !m.u8(o + 0x2f)) continue;
  const fee = m.s32(o + 0x1b), buyer = m.s32(o + 8), id = m.s32(o + 0xc), st = S + 0x6e * id;
  const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
  const row = m.u32(0xae2d0c) + 79 * id, ki = m.s32(row), k = ki >= 0 ? m.u32(m.u32(0xae1050)) + 80 * ki : 0;
  const exp = k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : '';
  const cadr = m.u32(st + 0x39), sell = cadr ? (cadr - C) / 0x245 : -1;
  const a = dob && exp ? yrsInt(dob, exp) : -1;
  const key = `${a >= 0 && a < 24 ? 'u24' : 'o24'}|${fee ? '$' : '0'}|s${cNat(sell) === 'England' ? 'E' : 'x'}|b${cNat(buyer) === 'England' ? 'E' : 'x'}`;
  h[key] = (h[key] ?? 0) + 1;
  ages[a] = (ages[a] ?? 0) + 1;
}
console.log(`orakel ${e.iso} n4k`, JSON.stringify(Object.fromEntries(Object.entries(h).sort())));
console.log('  alder ved udløb', JSON.stringify(ages));
