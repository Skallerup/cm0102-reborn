// tr-pool: PL-spillere 19-20 år 14/7-01 med trupstatus 6 hos oraklet og 7 hos os (og omvendt) – fødselsdato, alder (staff +0x18), CA/PA/omdømme.
//   WORLD=<dbs2> CM_SEED=1 DIR=~/cm0102-engine/oracle/daysnap/s1-3.9.60-e1 npx tsx scripts/_trpool-s67.ts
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
const ix = readDaySnapIndex(process.env.DIR ?? DEFAULT_DAYSNAP)!;
const m = loadDaySnap(ix, ix.snaps.find((x) => x.iso === (process.env.DATE ?? '2001-07-14'))!);
const S = m.u32(0xae23bc), n = m.s32(0xae2364), O = new Map<string, number[]>();
for (let id = 0; id < n; id++) {
  const st = S + 0x6e * id, pr = m.u32(st + 0x61); if (!pr) continue;
  const k = getContract(m, st); if (!k) continue;
  O.set(`${str(m, m.u32(st + 0xc), 60) || `${str(m, m.u32(st + 4), 60)} ${str(m, m.u32(st + 8), 60)}`}|${dayIso(m.s16(st + 0x10), m.u16(st + 0x12))}`,
    [m.u8(k + 0x4f) >> 4, m.u8(st + 0x18), m.s16(pr + 5), m.s16(pr + 7), m.s16(pr + 9), m.u8(k + 0x4e)]);
}
const tab: Record<string, number> = {};
for (const p of Object.values(g.players)) {
  if (p.virtual || !p.club || g.leagues[g.clubs[p.club].league]?.tier !== 1 || g.clubs[p.club].nation !== eng) continue;
  const age = ageOn(p.dob, g.date); if (age < 19 || age > 20) continue;
  const o = O.get(`${p.first} ${p.last}|${p.dob}`); if (!o) continue;
  const us = (p.cmContract?.b4f ?? 0) >> 4, bd = p.dob.slice(5) <= '07-14' ? 'før14/7' : 'efter';
  const key = `O${o[0]} U${us} ${age} ${bd}`; tab[key] = (tab[key] ?? 0) + 1;
  if (o[0] !== us && (o[0] === 6 || us === 6)) console.log(`${g.clubs[p.club].name.slice(0, 12).padEnd(12)} ${p.first} ${p.last} ${p.dob} alder ${age} O.x18 ${o[1]} O s${o[0]} U s${us} O4e ${o[5]} U4e ${p.cmContract?.b4e} CA ${o[2]}/${p.ca} PA ${o[3]}/${p.pa} omd ${o[4]}/${Math.trunc((p.cmRepMem?.[0] ?? 0) * 50)}`);
}
for (const k of Object.keys(tab).sort()) console.log(k, tab[k]);
