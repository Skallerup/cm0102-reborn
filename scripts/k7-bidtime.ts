// MÅLING: stabsbud (tilbudsliste [0xae1050]+0x34) og beslutningsdatoer (+0xc, art 3) i oraklets dagsbilleder. OUT=<json> FROM/TO
import { writeFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-10-31';
const ix = readDaySnapIndex(process.env.DAYSNAP ?? DEFAULT_DAYSNAP)!;
const iso = (m: any, a: number) => { const d = m.s16(a), y = m.u16(a + 2); return y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : ''; };
const days: any[] = [];
for (const e of ix.snaps) {
  if (e.iso < FROM || e.iso > TO) continue;
  const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), cm = m.u32(0xae1050);
  const isStaff = (id: number) => { const st = S + 0x6e * id; return id >= 0 && id < n && !m.u32(st + 0x61) && m.u32(st + 0x69) !== 0; };
  const offers: any[] = [];
  const L = m.u32(cm + 0x34);
  if (L) for (let nd = m.u32(L + 2), k = 0; nd && k < 20000; nd = m.u32(nd + 6), k++) {
    const o = m.u32(nd), id = m.s32(o);
    if (!isStaff(id)) continue;
    offers.push({ id, club: m.s32(o + 4), job: m.u8(o + 0x61), st: m.u8(o + 0x50), d: iso(m, o + 0x51), act: m.u8(o + 0x62), ty: m.u8(o + 0x35) & 0x3f, off: m.s32(o + 0x59) });
  }
  const dec: any[] = [];
  const base = m.u32(cm + 0xc), cnt = m.s32(cm + 0x14);
  for (let i = 0; i < cnt; i++) { const ea = base + 14 * i, id = m.s32(ea); if (id < 0 || m.u8(ea + 0xd) !== 3 || !isStaff(id)) continue; dec.push({ id, d: iso(m, ea + 4) }); }
  days.push({ iso: e.iso, offers, dec });
}
writeFileSync(process.env.OUT!, JSON.stringify(days));
console.log(days.length, 'dage', days.reduce((a, d) => a + d.offers.length, 0), 'tilbudsrækker');
