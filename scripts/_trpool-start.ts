// tr-pool: trupstatus (+0x4f) og +0x3d ved spilstarten 14/7-01, oraklet mod vores pr. spiller (navn|fødselsdato).  CLUBS=a,b WORLD=<dbs2> npx tsx scripts/_trpool-start.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g = gs();
const clubs = new Set((process.env.CLUBS ?? 'Newcastle United').split(','));
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === (process.env.DATE ?? '2001-07-14'))!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), O = new Map<string, string>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue;
  const cadr = m.u32(st + 0x39), club = cadr ? str(m, cadr + 4) : ''; if (!clubs.has(club)) continue;
  const nm = str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`;
  const k = getContract(m, st); if (!k) continue;
  O.set(`${nm}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`, `s${m.u8(k + 0x4f) >> 4} d${m.s8(k + 0x3d)}`);
}
let same = 0, diff = 0;
const seen = new Set<string>();
for (const p of Object.values(g.players)) {
  if (p.virtual || !p.club || !clubs.has(g.clubs[p.club]?.name)) continue;
  const key = `${p.first} ${p.last}|${p.dob}`; seen.add(key);
  const c = p.cmContract, u = `s${(c?.b4f ?? 0) >> 4} d${c?.b3d}`, o = O.get(key) ?? '-';
  if (o.split(' ')[0] === u.split(' ')[0]) same++; else diff++;
  if (process.env.ALL || o.split(' ')[0] !== u.split(' ')[0]) console.log(`${g.clubs[p.club].name.slice(0, 10)} ${key.padEnd(34)} age ${ageOn(p.dob, g.date)} ca ${p.ca} pa ${p.pa} gk ${p.pos?.[0]} O ${o.padEnd(9)} U ${u}`);
}
for (const k of O.keys()) if (!seen.has(k)) console.log(`kun O: ${k} ${O.get(k)}`);
console.log(`trupstatus ens ${same} forskellig ${diff}`);
