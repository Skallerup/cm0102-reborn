// K7 o3 u24-forkontrakter: kontraktens START (+0x25) for engelske u24 med udløb <= 30/6-04 – oraklets billede 2/11-03 mod vores snapshot 31/10-03.
// 0x868210 (FIFA-perioden: start efter [0xae2330] og under 3 år siden, < 28 år) afgør, om build_bid 0x8e5d60 giver forkontraktbuddet kompensation.
//   MODE=oracle ORSEED=1 JSON=f.json npx tsx scripts/k7-u24start.ts
//   MODE=ours WORLD=<world-dbs2-oraclekeep.json> CM_SEED=1 JSON=f.json node scripts/measure.mjs -- npx tsx scripts/k7-u24start.ts orseed1
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { loadDaySnap, readDaySnapIndex } from './oracle-days';
import type { SparseMem } from '../src/game/cmMem';
import { loadOrCreate } from './lib/snapshot';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';
import type { GameState } from '../src/game/types';
import type { WorldData } from '../src/game/newgame';

const MODE = process.env.MODE ?? 'ours';
const END = '2004-06-30';
const yrs = (date: string, dob: string) => (Date.parse(date) - Date.parse(dob)) / (365.25 * 86400000);
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const str = (m: SparseMem, a: number, n = 60) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
interface R { key: string; age: number; start: string; exp: string; src: string; joined?: string }
const out: { date: string; rows: R[] } = { date: '', rows: [] };

if (MODE === 'oracle') {
  const DIR = `${homedir()}/cm0102-engine/oracle/daysnap/s${process.env.ORSEED ?? '1'}-3.9.60-y23-e14`;
  const ix = readDaySnapIndex(DIR)!;
  const e = ix.snaps.find((x) => x.kind === 'k' && x.iso >= '2003-11-01')!;
  const m = loadDaySnap(ix, e);
  const S = m.u32(0xae23bc), n = m.s32(0xae2364), C = m.u32(0xae23b4), nc = m.s32(0xae235c);
  const date = dayIso(m.s16(0xae2c90), m.s16(0xae2c92));
  out.date = date;
  const cEng = (i: number) => i >= 0 && i < nc && str(m, m.u32(C + 0x245 * i + 0x53) + 4, 51) === 'England';
  const contractAt = (i: number) => (i < 0 ? 0 : m.u32(m.u32(0xae1050)) + 80 * i);
  for (let id = 0; id < n; id++) {
    const st = S + 0x6e * id, pr = m.u32(st + 0x61);
    if (!pr || m.u8(st + 0x3d) === 16) continue;
    const common = str(m, m.u32(st + 0xc)), f = str(m, m.u32(st + 4)), l = str(m, m.u32(st + 8));
    const dob = dayIso(m.s16(st + 0x10), m.u16(st + 0x12)) || `${m.s16(st + 0x18)}-07-01`;
    const cadr = m.u32(st + 0x39), cix = cadr ? (cadr - C) / 0x245 : -1;
    const row = m.u32(0xae2d0c) + 79 * id, k = contractAt(m.s32(row)), kl = contractAt(m.s32(row + 4));
    if (kl || !k || cix < 0 || !cEng(cix)) continue;
    const age = yrs(date, dob), exp = dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f));
    if (!process.env.ALL && (age >= 24 || exp > END || exp < date)) continue;
    out.rows.push({ key: `${common || f + ' ' + l}|${dob}`, age, start: dayIso(m.s16(k + 0x25), m.u16(k + 0x27)), exp, src: 'k25' });
  }
} else {
  const WORLD = process.env.WORLD!;
  const w = JSON.parse(readFileSync(WORLD, 'utf8')) as WorldData;
  const advance = (g: GameState, until: string) => {
    if (!g.manager.holiday) g.manager.holiday = {};
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 60000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: WORLD, club: 'Arsenal', date: '2003-10-31', seed: Number(process.env.CM_SEED ?? 1), managerName: 'Test Smoke', mode: 'authentic', advanceTag: 'k7pre-holiday', advance } as never);
  const g = gs();
  out.date = g.date.slice(0, 10);
  const eng = g.nations.findIndex((x) => x.name === 'England');
  for (const p of Object.values(g.players)) {
    if (p.virtual || !p.club || p.loan || !p.contract || g.clubs[p.club]?.nation !== eng) continue;
    const age = yrs(out.date, p.dob), exp = p.contract.expires.slice(0, 10);
    if (age >= 24 || exp > END || exp < out.date) continue;
    const c = p.contract as { cmStart?: string };
    const src = c.cmStart ? 'cmStart' : p.joined ? 'joined' : (p as { cmJoined?: string }).cmJoined ? 'cmJoined' : 'none';
    out.rows.push({ key: `${p.first} ${p.last}|${p.dob}`, age, start: (c.cmStart ?? p.joined ?? (p as { cmJoined?: string }).cmJoined ?? '').slice(0, 10), exp, src, joined: p.joined?.slice(0, 10) });
  }
}
writeFileSync(process.env.JSON ?? `k7u24-${MODE}.json`, JSON.stringify(out));
console.log(MODE, out.date, out.rows.length, 'u24 med udløb <= 30/6-04');
