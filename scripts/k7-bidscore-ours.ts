// MÅLING (vores side til k7-bidscore.ts): hver vurdering af et computerbud (0x4ce4e0-leddene bv/a, loyalitet, x, t) med udfaldet. WORLD SEED OUT FROM TO
import { writeFileSync, readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
import { gs } from '../src/game/state';
import { setStaffAnswerHook } from '../src/game/cmStaffMove';
const FROM = process.env.FROM ?? '2001-07-14', TO = process.env.TO ?? '2001-10-31';
const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
const eng = w.nations.findIndex((x) => x.name === 'England');
const user = w.clubs.find((c) => c[1] === 'Arsenal')![0];
createGame(w, { managerName: 'Test Smoke', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: Number(process.env.SEED ?? 1), mode: 'authentic' });
const g = gs();
const rows: unknown[] = [];
const born = new Map<string, number>();   // bud -> np+0xa (cmRep[1]) ved første syn
const repOf = (id: number) => g.staff[id]?.cmRep?.[1] ?? -1;
setStaffAnswerHook((mv, yes, a) => {
  if (g.date < FROM) return;
  rows.push({ iso: g.date, id: mv.s, club: mv.c, job: mv.job, at: mv.at, yes, live: a?.bva, loy: a?.loy, score: a?.score, x: a?.x, t: a?.t, hasK: !!mv.k, rep: repOf(mv.s), bornRep: born.get(mv.s + '|' + mv.c + '|' + mv.job) });
});
for (let guard = 0; guard < 400 && g.date <= TO; guard++) {
  for (const mv of g.cmStaffMoves ?? []) { const k = mv.s + '|' + mv.c + '|' + mv.job; if (!born.has(k)) born.set(k, repOf(mv.s)); }
  const r = continueGame(); if (r?.match) quickPlayUserMatch(); }
writeFileSync(process.env.OUT!, JSON.stringify(rows));
console.log(rows.length, 'vurderinger');
