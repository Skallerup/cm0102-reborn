// K7o #1: Arsenal (ferie) sælger Vieira til Barcelona i juli – buddene på spilleren dag for dag (frø SEED, world CM_DBSIZE=2)
//   WORLD=<world-dbs2.json> SEED=1 TO=2001-07-26 [NAME=Vieira] npx tsx scripts/k7-vieira.ts
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { cmAskingPrice } from '../src/game/cmShortlistGame';

const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((n) => n.name === 'England');
createGame(w, { managerName: 'T', managerNation: eng, clubId: w.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
if (process.env.HOLIDAY !== '0') gs().manager.holiday = {};
const TO = process.env.TO ?? '2001-07-26';
const NAME = process.env.NAME ?? 'Vieira';
let g = gs();
const pv = Object.values(g.players).find((p) => p && p.club === g.userClub && p.last?.includes(NAME))!;
console.log('player', pv.id, pv.last, 'value', pv.value, 'ask', cmAskingPrice(g, pv, undefined));
const seen = new Map<number, string>();
while (g.date.slice(0, 10) < TO) {
  const r = continueGame(); if (r?.match) quickPlayUserMatch(); g = gs();
  for (const o of g.offers) {
    if (o.player !== pv.id) continue;
    const s = `${o.status} fee ${o.fee} counter ${o.counter ?? ''} buyer ${g.clubs[o.buyer]?.name} cmAi ${!!o.cmAi} talks ${!!o.cmTalks} signing ${!!o.signing}`;
    if (seen.get(o.id) !== s) { seen.set(o.id, s); console.log(g.date.slice(0, 10), 'offer', o.id, s); }
  }
  if (pv.club !== g.userClub) { console.log(g.date.slice(0, 10), 'moved to', g.clubs[pv.club!]?.name); break; }
}
for (const n of (g.news ?? []).filter((n: { params?: unknown }) => JSON.stringify(n.params ?? {}).includes(NAME)).slice(-12)) console.log(JSON.stringify(n).slice(0, 300));
