// K7 managerskifter: ledige managere (staff +0x39 = 0, ikke-spillerpost +0x69) i oraklets dagsbillede – navne, job +0x3d/+0x28, +0x24
// (landsholdsjob) og ikke-spillerpostens CA/omdømme. Sammenlign med vores spil (scripts/board-sack-ours.ts' ansættelser af "ikke-manager").
//   [D=2001-10-15] [NAMES=Paul Bracewell,Bryan Robson] npx tsx scripts/k7-unemp-oracle.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';

const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const D = process.env.D ?? '2001-10-15';
const e = ix.snaps.find((x) => x.iso >= D)!;
const m = loadDaySnap(ix, e);
const str = (a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const S = m.u32(0xae23bc), ns = m.s32(0xae2364), C = m.u32(0xae23b4);
const names = new Set((process.env.NAMES ?? '').split(',').filter(Boolean));
const nm = (p: number) => { const c = str(m.u32(p + 0xc)); return c || `${str(m.u32(p + 4))} ${str(m.u32(p + 8))}`.trim(); };
const clubName = (p: number) => (p ? str(p + 4, 51) : '-');
let unemp = 0; const rows: string[] = [];
for (let i = 0; i < ns; i++) {
  const p = S + 0x6e * i, np = m.u32(p + 0x69), club = m.u32(p + 0x39);
  const n = nm(p);
  const job = (m.u8(p + 0x3d) << 24) >> 24, nat = m.u32(p + 0x24);
  if (np && !club && !nat) { unemp++; if (job === 0 || job === 5) rows.push(`${n} job ${job} ca ${m.s16(np + 4)} rep ${m.s16(np + 0xa)}`); }
  if (names.has(n)) console.log('NAVN', i, n, 'klub', clubName(club), 'job', job, 'nat', clubName(nat), 'np', np ? `ca ${m.s16(np + 4)} rep ${m.s16(np + 0xa)}` : 0);
}
console.log(e.iso, 'staff', ns, 'klubber', m.s32(0xae235c), C ? '' : '', 'ledige med ikke-spillerpost', unemp, 'heraf job 0/5:', rows.length);
console.log(rows.slice(0, 60).join('\n'));
