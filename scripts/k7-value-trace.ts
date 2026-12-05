// tr-target r8: +0x52 og 0x4d0c60's inddata for navngivne spillere gennem oraklets dagsbilleder (sæson 1) – hvilke inddata flytter værdien?
//   NAMES="Trevor Sinclair,Steve Gardner" [DAYSNAP=…] [STEP=30] npx tsx scripts/k7-value-trace.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, clubAt, type SparseMem, type CmMem } from '../src/game/cmMem';

const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const want = new Set((process.env.NAMES ?? '').split(','));
const step = Number(process.env.STEP ?? 30);
const desc = (m: CmMem, st: number, k: number) => {
  const club = k ? clubAt(m as SparseMem, m.s32(k + 4)) : 0, rec = m.u32(st + 0x61);
  const div = club ? m.u32(club + 0x57) : 0;
  return `v ${String(m.s32(st + 0x52)).padStart(8)} ca ${m.u16(rec + 5)}/${m.u16(rec + 7)} alder ${m.u8(st + 0x18)} omd ${m.s16(rec + 9)}/${m.s16(rec + 0xb)}/${m.s16(rec + 0xd)} ` +
    `inj ${m.u8(rec + 0x2d)} | ${str(m as SparseMem, club + 4, 20)} omd ${club ? m.s16(club + 0x80) : '-'} st ${club ? m.u8(club + 0x64) : '-'} div ${div ? m.s16(div + 0x69) : 'null'} ` +
    `udløb ${k ? `${m.s16(k + 0x2d)}/${m.u16(k + 0x2f)}` : '-'} +4e ${k ? m.u8(k + 0x4e) : '-'} +35 ${k ? m.u8(k + 0x35) & 0x3f : '-'} +3d ${k ? (m.u8(k + 0x3d) << 24) >> 24 : '-'}`;
};
let last = -1e9;
for (const [i, e] of ix.snaps.entries()) {
  if (i - last < step && i !== ix.snaps.length - 1) continue; last = i;
  const om = loadDaySnap(ix, e);
  const S = om.u32(0xae23bc), n = om.s32(0xae2364);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id; if (!om.u32(st + 0x61)) continue;
    const nm = str(om, om.u32(st + 0xc)) || `${str(om, om.u32(st + 4))} ${str(om, om.u32(st + 8))}`;
    if (!want.has(nm)) continue;
    console.log(`${e.iso} ${nm.padEnd(16)} ${desc(om, st, getContract(om, st))}`);
  }
}
