// dq-05b: oraklets kontrakttilbud (build_bid +0x2f ≠ 0, tilstand 7) til KLUBLØSE spillere fra engelske klubber, dag for dag (frø 1, daglige billeder)
// → JSON [første dag, staff-id, fødselsår, køber, sidste dag set, klub dagen efter (navn eller '')]
import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
const ix = readDaySnapIndex(`${homedir()}/cm0102-engine/oracle/daysnap/s1-3.9.60-e1`)!;
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2002-02-28';
const str = (m: any, a: number, n = 51) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const seen = new Map<string, { first: string; last: string; pl: number; yob: number; buyer: string; club?: string }>();
let lastM: any = null;
const snaps = ix.snaps.filter((s) => s.iso >= FROM && s.iso <= TO).sort((a, b) => a.iso.localeCompare(b.iso));
for (const e of snaps) {
  const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), C = m.u32(0xae23b4);
  const eng = (adr: number) => adr && str(m, m.u32(adr + 0x53) + 4) === 'England';
  const tm = m.u32(0xde1f54), tab = m.u32(tm), no = m.s32(tm + 8);
  for (let i = 0; i < no && i < 30000; i++) {
    const o = m.u32(tab + 4 * i); if (!o) continue;
    if (!m.u8(o + 0x2f) || m.u8(o + 0x1f)) continue;
    const pl = m.s32(o + 0xc), st = S + 0x6e * pl;
    if (m.u32(st + 0x39)) continue; // har klub
    const bix = m.s32(o + 8), badr = C + 0x245 * bix; if (!eng(badr)) continue;
    const key = `${pl}/${bix}/${m.s32(o)}`;
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
    const r = seen.get(key);
    if (r) r.last = e.iso; else seen.set(key, { first: e.iso, last: e.iso, pl, yob: dob ? +dob.slice(0, 4) : m.s16(st + 0x18), buyer: str(m, badr + 4) });
  }
  // udfald: klubben dagen efter sidste sighting
  for (const r of seen.values()) if (r.club === undefined && r.last < e.iso) { const ca = m.u32(S + 0x6e * r.pl + 0x39); r.club = ca ? str(m, ca + 4) : ''; }
  lastM = m;
}
void lastM;
writeFileSync(process.env.OUT ?? 'oracle-offers.json', JSON.stringify([...seen.values()].map((r) => [r.first, r.pl, r.yob, r.buyer, r.last, r.club ?? '?'])));
console.log('tilbud', seen.size);
