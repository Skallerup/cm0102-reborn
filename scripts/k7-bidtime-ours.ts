// MÅLING (vores side til k7-bidtime.ts): g.cmStaffMoves ved dagens start → samme json (offers/dec). WORLD=<dbs2> SEED=1 OUT=<json> FROM/TO
import { writeFileSync, readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-10-31';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const days: any[] = [];
let last = '';
for (let guard = 0; guard < 400 && g.date <= TO; guard++) {
  if (g.date !== last && g.date >= FROM) {
    last = g.date;
    const mv = (g.cmStaffMoves ?? []).filter((m) => m.c !== user);
    days.push({ iso: g.date, offers: mv.map((m) => ({ id: m.s, club: m.c, job: m.job, st: 0, d: m.at })), dec: mv.map((m) => ({ id: m.s, d: m.due })) });
  }
  const r = continueGame(); if (r?.match) quickPlayUserMatch();
}
writeFileSync(process.env.OUT!, JSON.stringify(days));
console.log(days.length, 'dage', days.reduce((a, d) => a + d.offers.length, 0), 'rækker');
