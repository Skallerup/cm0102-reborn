// tr-pool: vores trupstatus (+0x4f) for navngivne spillere dag for dag.  NAMES=a,b TO=2001-09-01 WORLD=<dbs2> [CM_SEED=1] npx tsx scripts/_trpool-ours.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { ageOn } from '../src/game/dates';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic' });
const g = gs(); g.manager.holiday = {};
const names = (process.env.NAMES ?? '').split(',');
const ps = Object.values(g.players).filter((p) => names.includes(`${p.first} ${p.last}`));
const last = new Map<number, string>();
const show = () => {
  for (const p of ps) {
    const c = p.cmContract;
    const line = `age ${ageOn(p.dob, g.date)} club ${g.clubs[p.club]?.name ?? '-'} s${(c?.b4f ?? 0) >> 4} e${c?.b4e} exp ${p.contract?.expires.slice(0, 10)} b3d ${c?.b3d} ca ${p.ca} pa ${p.pa} pos ${p.pos}`;
    if (last.get(p.id) !== line) console.log(`${g.date.slice(0, 10)} ${p.first} ${p.last}|${p.dob} ${line}`);
    last.set(p.id, line);
  }
};
show();
const TO = process.env.TO ?? '2001-09-01';
let guard = 0;
while (g.date.slice(0, 10) < TO && guard++ < 100000) { const r = continueGame(); if (r?.match) quickPlayUserMatch(); if (g.dayDone) show(); }
