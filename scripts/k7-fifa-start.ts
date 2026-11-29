// K7 u24: FIFA-perioden 0x868210 (kontraktens start +0x25; under 28 ved starten → 3 år, ellers 2) – hvor mange spillere i engelske klubber er IKKE
// beskyttet pr. 1/1-02 hos oraklet (s1-3.9.60-e1, første billede) og hos os med +0x25 = Contract.cmStart (0x85e960) mod p.joined (ankomsten).
//   WORLD=<world dbs2> npx tsx scripts/k7-fifa-start.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';

const AT = '2002-01-01';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const str = (m: ReturnType<typeof loadDaySnap>, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const yrsInt = (a: string, b: string) => { const [ya, ma, da] = a.split('-').map(Number), [yb, mb, db] = b.split('-').map(Number); let y = yb - ya; if (mb < ma || (mb === ma && db < da)) y--; return y; };
// ubeskyttet (0x868210 = 0): hele år fra starten til AT ≥ (alder ved starten < 28 ? 3 : 2)
const unprot = (start: string, dob: string) => !!start && start <= AT && yrsInt(start, AT) >= (yrsInt(dob, start) < 28 ? 3 : 2);
type R = { n: number; u24: number; u24un: number; un: number; exp: number; expUn: number };
const z = (): R => ({ n: 0, u24: 0, u24un: 0, un: 0, exp: 0, expUn: 0 });
const add = (r: R, dob: string, start: string, exp: string) => {
  const u = unprot(start, dob), young = yrsInt(dob, AT) < 24, e = !!exp && exp <= '2002-06-30';
  r.n++; if (u) r.un++; if (young) { r.u24++; if (u) r.u24un++; if (e) { r.exp++; if (u) r.expUn++; } }
};
if (!process.env.NO_ORACLE) {
  const ix = readDaySnapIndex(DEFAULT_DAYSNAP)!, e = ix.snaps.find((x) => x.kind === 'k')!, m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const cEng = (ix: number) => ix >= 0 && ix < nc && str(m, m.u32(C + 0x245 * ix + 0x53) + 4, 51) === 'England';
  const r = z(), yh: Record<string, number> = {};
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr) continue;
    const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
    if (!cEng(cix)) continue;
    const row = m.u32(0xae2d0c) + 79 * id, ki = m.s32(row); if (ki < 0) continue;
    const k = m.u32(m.u32(0xae1050)) + 80 * ki;
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)); if (!dob) continue;
    const start = dayIso(m.s16(k + 0x25), m.u16(k + 0x27)), exp = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f));
    add(r, dob, start, exp);
    if (yrsInt(dob, AT) < 24) yh[start.slice(0, 4)] = (yh[start.slice(0, 4)] ?? 0) + 1;
  }
  console.log(`orakel ${e.iso}`, JSON.stringify(r), 'u24 startår', JSON.stringify(yh));
}
{
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs(), a = z(), b = z(), yh: Record<string, number> = {}, yj: Record<string, number> = {};
  for (const p of Object.values(g.players)) {
    const c = g.clubs[p.club]; if (!c || c.nation !== eng || !p.contract || !p.dob || p.virtual) continue;
    const j = p.joined ?? p.cmJoined ?? '', s = p.contract.cmStart ?? j;
    add(a, p.dob, s, p.contract.expires.slice(0, 10)); add(b, p.dob, j, p.contract.expires.slice(0, 10));
    if (yrsInt(p.dob, AT) < 24) { yh[s.slice(0, 4)] = (yh[s.slice(0, 4)] ?? 0) + 1; yj[j.slice(0, 4)] = (yj[j.slice(0, 4)] ?? 0) + 1; }
  }
  console.log(`vores cmStart ${g.date}`, JSON.stringify(a), 'u24 startår', JSON.stringify(yh));
  console.log(`vores joined  ${g.date}`, JSON.stringify(b), 'u24 startår', JSON.stringify(yj));
}
