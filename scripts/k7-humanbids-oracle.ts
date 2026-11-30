// K7o #1: oraklets bud på menneskets (Arsenal, ferie) spillere dag for dag – TRANSFER_MANAGER's tabel, spillerens klub = CLUB.
// Viser køber, spiller (CA), beløb (+0x1b), lejebud (+0x1f), tidsnibble (+0x30) og tilstandene (+0x2c), samt menneskets ferieflag (HM +0x9a01).
//   npx tsx scripts/k7-humanbids-oracle.ts [fra=2001-07-14] [til=2001-08-31]   (DIR=daysnap-mappe, CLUB=Arsenal)
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';

const DIR = process.env.DIR ?? DEFAULT_DAYSNAP;
const FROM = process.argv[2] ?? '2001-07-14', TO = process.argv[3] ?? '2001-08-31';
const CLUB = process.env.CLUB ?? 'Arsenal';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '?');
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(DIR)!;
const seen = new Map<string, string>();
for (const e of ix.snaps.filter((x) => x.iso >= FROM && x.iso <= TO)) {
  const m = loadDaySnap(ix, e);
  const tm = m.u32(0xde1f54), C = m.u32(0xae23b4), nc = m.s32(0xae235c), S = m.u32(0xae23bc);
  const cname = (i: number) => (i >= 0 && i < nc ? str(m, C + 0x245 * i + 4, 51) : '');
  const hm = m.u32(0xb63c98);
  if (e.iso === FROM && hm) console.log('HM antal', m.s32(hm + 4), 'post15 ferie', m.s32(m.u32(hm) + 15 * 0xa6ef + 0x9a01), 'valg', [0, 1, 2, 3, 4].map((i) => m.u8(m.u32(hm) + 15 * 0xa6ef + 0x9b23 + i)));
  const offers = m.u32(tm), nOff = m.s32(tm + 4);
  for (let i = 0; i < nOff; i++) {
    const o = m.u32(offers + 4 * i); if (!o) continue;
    const buyer = m.s32(o + 8), pl = m.s32(o + 0xc);
    const sa = S + 0x6e * pl, row = m.u32(0xae2d0c) + 79 * pl, kix = m.s32(row), k = kix < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * kix, club = k ? m.s32(k + 4) : -1;
    if (cname(club) !== CLUB) continue;
    const name = str(m, m.u32(sa + 0xc)) || `${str(m, m.u32(sa + 4))} ${str(m, m.u32(sa + 8))}`;
    const key = `${buyer}/${pl}/${dayIso(m.s16(o + 0x12), m.s16(o + 0x14))}`;
    const s = `${cname(buyer)} -> ${name} fee ${m.s32(o + 0x1b)} loan ${m.u8(o + 0x1f)} k ${m.u8(o + 0x2f)} t ${m.u8(o + 0x30) & 0xf} st ${m.u8(o + 0x2c)}`;
    if (seen.get(key) !== s) { seen.set(key, s); console.log(e.iso, key, s); }
  }
}
