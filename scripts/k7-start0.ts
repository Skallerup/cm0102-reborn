// K7 o3: kontraktstart +0x25 / ankomst +0x3e / udløb ved spilstart 14/7-01 – oraklets første dagsbillede mod vores nye spil, pr. staff-id.
//   MODE=oracle ORDIR=s1-3.9.60-e1 JSON=f.json npx tsx scripts/k7-start0.ts
//   MODE=ours WORLD=<world-dbs2-oraclekeep.json> CM_SEED=1 JSON=f.json npx tsx scripts/k7-start0.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { loadOrCreate } from './lib/snapshot';
import { gs } from '../src/game/state';
import type { WorldData } from '../src/game/newgame';

const MODE = process.env.MODE ?? 'ours';
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
type R = [id: number, name: string, dob: string, club: string, eng: number, start: string, joined: string, exp: string];
const rows: R[] = [];
if (MODE === 'oracle') {
  const DIR = `${homedir()}/cm0102-engine/oracle/daysnap/${process.env.ORDIR ?? 's1-3.9.60-e1'}`;
  const ix = readDaySnapIndex(DIR)!;
  const m = loadDaySnap(ix, ix.snaps[0]);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const contractAt = (i: number) => (i < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * i);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr) continue;
    const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
    if (cix < 0 || cix >= nc) continue;
    const row = m.u32(0xae2d0c) + 79 * id, k = contractAt(m.s32(row));
    if (!k) continue;
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12));
    const club = str(m, C + 0x245 * cix + 4, 51);
    const eng = str(m, m.u32(C + 0x245 * cix + 0x53) + 4, 51) === 'England' ? 1 : 0;
    rows.push([id, `${str(m, m.u32(st + 4))} ${str(m, m.u32(st + 8))}`, dob, club, eng, dayIso(m.s16(k + 0x25), m.u16(k + 0x27)), dayIso(m.s16(st + 0x3e), m.u16(st + 0x40)), dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f))]);
  }
} else {
  const WORLD = process.env.WORLD!;
  const w = JSON.parse(readFileSync(WORLD, 'utf8')) as WorldData;
  process.env.SNAP = '0';
  loadOrCreate({ world: w, worldFile: WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), managerName: 'Test Smoke', mode: 'authentic' } as never);
  const g = gs();
  const eng = g.nations.findIndex((x) => x.name === 'England');
  for (const p of Object.values(g.players)) {
    if (p.virtual || !p.club || p.loan || !p.contract) continue;
    const c = p.contract as { cmStart?: string };
    rows.push([p.id, `${p.first} ${p.last}`, p.dob, g.clubs[p.club]?.name ?? '', g.clubs[p.club]?.nation === eng ? 1 : 0, (c.cmStart ?? '').slice(0, 10), (p.joined ?? (p as { cmJoined?: string }).cmJoined ?? '').slice(0, 10), p.contract.expires.slice(0, 10)]);
  }
}
writeFileSync(process.env.JSON ?? `k7start0-${MODE}.json`, JSON.stringify(rows));
console.log(MODE, rows.length);
