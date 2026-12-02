// oraklets daglige S1: bud (perm) fra tredjeklub på udlejede – tilstandsforløb + salg
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const E = `${homedir()}/cm0102-engine`;
const ix = readDaySnapIndex(`${E}/oracle/daysnap/s1-3.9.60-e1`)!;
const FROM = process.env.FROM ?? '2001-11-15', TO = process.env.TO ?? '2002-02-15';
const dIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '-');
let prevLoan = new Map<number, { lender: number; lclub: number; end: string }>();
const seen = new Map<string, string>();
for (const e of ix.snaps.filter((s) => s.iso >= FROM && s.iso <= TO).sort((a, b) => a.iso.localeCompare(b.iso))) {
  const m = loadDaySnap(ix, e);
  const n = m.s32(0xae2364), rows = m.u32(0xae2d0c), K = m.u32(m.u32(0xae1050));
  const cur = new Map<number, { lender: number; lclub: number; end: string }>();
  for (let id = 0; id < n; id++) {
    const ki = m.s32(rows + 79 * id), li = m.s32(rows + 79 * id + 4);
    if (li < 0 || ki < 0) continue;
    cur.set(id, { lender: m.s32(K + 80 * ki + 4), lclub: m.s32(K + 80 * li + 4), end: dIso(m.s16(K + 80 * li + 0x2d), m.u16(K + 80 * li + 0x2f)), kexp: dIso(m.s16(K + 80 * ki + 0x2d), m.u16(K + 80 * ki + 0x2f)) } as any);
  }
  const tm = m.u32(0xde1f54), tab = m.u32(tm), no = m.s32(tm + 8);
  for (let i = 0; i < no && i < 20000; i++) {
    const o = m.u32(tab + 4 * i); if (!o) continue;
    const pl = m.s32(o + 0xc), L = cur.get(pl); if (!L || m.u8(o + 0x1f)) continue;
    const buyer = m.s32(o + 8); if (buyer === L.lender || buyer === L.lclub) continue;
    const key = `${pl}/${buyer}/${m.s32(o + 4)}`;
    const st = `st${m.u8(o + 0x2c).toString(16)} t${m.u8(o + 0x30).toString(16)} free${m.u8(o + 0x2f)} fee${m.s32(o + 0x1b)} id${m.s32(o)} sel${m.s32(o + 4)} 2d=${m.u8(o + 0x2d)} 31=${m.u8(o + 0x31).toString(16)}`;
    if (seen.get(key) !== st) { console.log(e.iso, 'BUD', key, st, 'lend', L.end); seen.set(key, st); }
  }
  for (const [id, v] of prevLoan) {
    if (v.end <= e.iso) continue;
    const c = cur.get(id); if (c && c.lender === v.lender && c.lclub === v.lclub) continue;
    const ki = m.s32(rows + 79 * id), now = ki >= 0 ? m.s32(K + 80 * ki + 4) : -2;
    console.log(e.iso, 'SOLGT', id, 'til', now, 'udlejer', v.lender, 'lejer', v.lclub, 'slut', v.end, 'kexp', (v as any).kexp, 'ny k+0x35', ki >= 0 ? (m.u8(K + 80 * ki + 0x35) & 0x3f) : -1);
  }
  prevLoan = cur;
}
