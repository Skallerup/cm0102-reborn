// tr-pool: startkontraktens udløb (databasens dato → vores → oraklets 14/7-01) for spillere i engelske klubber, efter alder.
//   WORLD=<world-dbs2> [CM_SEED=1 DIR=…] npx tsx scripts/_trpool-db.ts
import { readFileSync } from 'node:fs';
import { DEFAULT_DAYSNAP, loadDaySnap, readDaySnapIndex } from './oracle-days';
import { getContract, type SparseMem } from '../src/game/cmMem';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
const str = (m: SparseMem, a: number, n = 54) => { let s = ''; if (!a) return s; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
const dayIso = (d: number, y: number) => (y > 1850 && y < 2100 ? new Date(Date.UTC(y, 0, 1 + d)).toISOString().slice(0, 10) : '');
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const F = Object.fromEntries(w.playerFields.map((f, i) => [f, i]));
const dbEnd = new Map<number, string>(w.players.map((r) => [r[F.id] as number, (r[F.contract] as string) || '']));
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g = gs();
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === '2001-07-14')!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), O = new Map<string, string>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id; if (!m.u32(st + 0x61)) continue;
  const common = str(m, m.u32(st + 0xc), 60), f = str(m, m.u32(st + 4), 60), l = str(m, m.u32(st + 8), 60);
  const k = getContract(m, st); if (!k) continue;
  O.set(`${common || f + ' ' + l}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`, dayIso(m.s16(k + 0x2d), m.u16(k + 0x2f)));
}
const agg: Record<string, number[]> = {};
const yh: Record<string, Record<string, number>> = {};
for (const p of Object.values(g.players)) {
  if (p.virtual || !p.club || !p.contract || g.clubs[p.club].nation !== eng) continue;
  const o = O.get(`${p.first} ${p.last}|${p.dob}`); if (!o) continue;
  const db = dbEnd.get(p.id) ?? '', u = p.contract.expires.slice(0, 10), age = ageOn(p.dob, g.date);
  const cls = !db ? 'nodb' : db >= '2001-09-01' ? 'db-ok' : 'db-early';
  const band = age <= 18 ? '<=18' : age <= 20 ? '19-20' : age <= 22 ? '21-22' : '23+';
  const pl = g.leagues[g.clubs[p.club].league]?.tier === 1 && g.clubs[p.club].name !== 'Arsenal';
  const key = `${pl ? 'PL' : 'EN'} ${cls === 'nodb' ? 'nodb' : 'db'} ${band}`;
  const a = (agg[key] ??= [0, 0, 0, 0]); a[0]++; if (o === u) a[1]++; if (o.startsWith('2002')) a[2]++; if (u.startsWith('2002')) a[3]++;
  if (cls === 'nodb') { const y = (yh[key] ??= {}); y['O' + o.slice(0, 4)] = (y['O' + o.slice(0, 4)] ?? 0) + 1; y['U' + u.slice(0, 4)] = (y['U' + u.slice(0, 4)] ?? 0) + 1; if (pl && process.env.V2) console.log(`PLnodb ${p.first} ${p.last} ${p.dob} ${g.clubs[p.club].name} O ${o} U ${u}`); }
  if (process.env.V && cls !== 'nodb' && o !== u) console.log(`${p.first} ${p.last} ${p.dob} alder ${age} db ${db} U ${u} O ${o}`);
}
for (const k of Object.keys(agg).sort()) console.log(`${k.padEnd(16)} n ${agg[k][0]} ens ${agg[k][1]} udløb2002 O ${agg[k][2]} U ${agg[k][3]}`);
for (const k of Object.keys(yh).sort()) console.log(`år ${k.padEnd(16)} ${Object.keys(yh[k]).sort().map((y) => `${y}:${yh[k][y]}`).join(' ')}`);
