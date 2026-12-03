// tr-pool: oraklets staff +0x18 og kontraktens +0x4f for navngivne spillere over datoer (daysnap e1).  NAMES=a,b [FROM= TO= | DATES=] npx tsx scripts/_trpool-age.ts
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const names = (process.env.NAMES ?? 'Ceri Hughes').split(',');
const dates = process.env.DATES ? process.env.DATES.split(',') : ix.snaps.map((s) => s.iso).filter((d) => d >= (process.env.FROM ?? '2001-07-14') && d <= (process.env.TO ?? '2001-09-01'));
const last = new Map<string, string>();
for (const d of dates) {
  const sn = ix.snaps.find((x) => x.iso === d); if (!sn) continue;
  const m = loadDaySnap(ix, sn), S = m.u32(0xae23bc), n = m.s32(0xae2364);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue;
    const nm = str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`;
    if (!names.includes(nm)) continue;
    const k = getContract(m, st), cadr = m.u32(st + 0x39);
    const line = `id ${id} clubid ${cadr ? m.s32(cadr) : -1} +18 ${m.s16(st + 0x18)} club ${cadr ? str(m, cadr + 4) : '-'} s${k ? m.u8(k + 0x4f) >> 4 : '-'} e${k ? m.u8(k + 0x4e) : '-'} exp ${k ? dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)) : ''} b3d ${k ? m.s8(k + 0x3d) : ''}`;
    const key = `${nm}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`;
    if (process.env.ALL || last.get(key) !== line) console.log(`${d} ${key} ${line}`);
    last.set(key, line);
  }
}
