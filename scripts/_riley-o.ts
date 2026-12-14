// Oraklets dagsbilleder: én persons staff-post (ID, standard 1499) dag for dag – job, klub. ID=1499 npx tsx scripts/_riley-o.ts
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const dir = process.env.DAYSNAP ?? `${homedir()}/cm0102-engine/oracle/daysnap/s1-3.9.60-e1`;
const ix = readDaySnapIndex(dir)!; const id = +(process.env.ID ?? 1499);
let last = '';
for (const sn of ix.snaps) {
  const m = loadDaySnap(ix, sn); const a = m.u32(0xae23bc) + 0x6e * id;
  const str = (p: number) => { let s = ''; if (!p) return s; for (let i = 0; i < 60; i++) { const c = m.u8(p + i); if (!c) break; s += String.fromCharCode(c); } return s; };
  const club = m.u32(a + 0x39), np = m.u32(a + 0x69);
  const k = `${str(m.u32(a + 4))} ${str(m.u32(a + 8))} job ${m.s8(a + 0x3d)} klub ${club ? str(club + 4) : '-'} np ${np ? 1 : 0} sp ${m.u32(a + 0x61) ? 1 : 0}`;
  if (k !== last) console.log(`${JSON.stringify(sn).slice(0, 60)} ${k}`); last = k;
}
