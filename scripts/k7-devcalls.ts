// Udviklingskaldene 0x5d38f9 hos os (inddata + mellemtal pr. kald via FNP) for 18–20-årige fra 14/7 til TO – sammenlignes med oraklets dv-spor
// (~/cm0102-engine/oracle/runs/dv2.txt, 13/7–14/11) grupperet efter divisionens omdømme (18 E1, 12 E2, 8 E3, 4 E4).
//   WORLD=<world-dbs2.json> OUT=<fil.json> [SEED=1] [TO=2001-11-14] node scripts/measure.mjs -- npx tsx scripts/k7-devcalls.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { applyAction } from '../src/game/actions';
import { gs } from '../src/game/state';
import { FNP } from '../src/game/fnProbe';

const TO = process.env.TO ?? '2001-11-14';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: +(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const rows: Record<string, number | string>[] = [];
// START=1: CA pr. 18–20-årig ved start og slut (summen af udviklingskaldenes dCA mod den samlede ΔCA → resten er fordelingen 0x5d587a m.m.)
const lg0 = (p: { club: number }) => g.clubs[p.club]?.league ?? '';
const start = Object.values(g.players).map((p) => ({ id: p.id, ca: Math.trunc(p.ca), lg: lg0(p), dob: p.dob }));
FNP.on = (adr, d) => {
  if (adr !== 0x5d38f9 || d.age < +(process.env.AGEMIN ?? 18) || d.age > +(process.env.AGEMAX ?? 20)) return;
  const p = g.players[d.id];
  rows.push({ ...d, date: g.date, nat: p ? g.clubs[p.club]?.nation ?? -1 : -1 });
};
let guard = 0;
while ((g.date < TO || !g.dayDone || g.pendingFixture) && guard++ < 5000) {
  if (!g.userClub) {
    const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
    if (offer) applyAction({ t: 'acceptJob', club: offer });
    else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
  }
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
}
const end = Object.fromEntries(Object.values(g.players).map((p) => [p.id, [Math.trunc(p.ca), lg0(p)]]));
writeFileSync(process.env.OUT!, JSON.stringify(process.env.START ? { rows, start, end } : rows));
console.log(`${rows.length} kald 18–20 til ${g.date}`);
