// MÅLING: klubbernes omdømme (club +0x80 = g.cmClubRep) dag for dag i vores spil – til sammenligning med oraklets dagsbilleder. WORLD=<dbs2> IDS=1738,1873 TO
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
const TO = process.env.TO ?? '2001-07-25';
const IDS = (process.env.IDS ?? '1738,1873,1349,1226,794').split(',').map(Number);
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
console.log(IDS.map((i) => g.clubs[i]?.name).join(' | '));
let last = '';
for (let guard = 0; guard < 400 && g.date <= TO; guard++) {
  if (g.date !== last) { last = g.date; console.log(g.date, IDS.map((i) => g.cmClubRep?.[i]).join(' ')); }
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
}
