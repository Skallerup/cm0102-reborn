// Probe: Richard Møller Nielsen (2001, FCK) – personpost, vilje og stabsbud
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { boardEnv, staffJobInterest } from '../src/game/cmBoardGame';
const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const dk = w.nations.findIndex((x) => x.name === 'Denmark');
const user = w.clubs.find((c) => String(c[1]).includes('benhavn'))![0];
createGame(w, { managerName: 'Test Smoke', managerNation: dk, clubId: user, activeNations: [dk], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
const g = gs();
const env = boardEnv(g, g.date, undefined, true);
const s = Object.values(g.staff).find((x) => x.last === (process.env.LAST ?? 'Møller Nielsen'))!;
const p = env.person(s.id)!;
const { career: _c, ...rest } = s as unknown as Record<string, unknown>;
console.log(JSON.stringify(rest).slice(0, 900));
console.log(JSON.stringify({ job: p.job, natJob: p.natJob, nat: p.nat, ca: p.ca, rep: p.rep, club: p.club, np: !!p.np }));
const silk = Object.values(g.clubs).find((c) => c.name.includes('Silkeborg'))!;
console.log('will scout', staffJobInterest(g, env, p, silk.id, 9), 'coach', staffJobInterest(g, env, p, silk.id, 8));
for (const m of g.cmStaffMoves ?? []) if (m.s === s.id) console.log('move', JSON.stringify(m), g.clubs[m.c].name);
import { continueGame, quickPlayUserMatch } from '../src/game/sim';
console.log('start', g.date);
let prev = '';
while (g.date < (process.env.TIL ?? '2001-07-12')) {
  const r = continueGame();
  if (r?.match) quickPlayUserMatch();
  const e2 = boardEnv(g, g.date, undefined, true), q = e2.person(s.id);
  const k = JSON.stringify({ club: s.club, role: s.role, cmNat: (s as any).cmNat, cmJob: s.cmJob, cmDbJob: s.cmDbJob, job: q?.job, natJob: q?.natJob, nat: q?.nat, moves: (g.cmStaffMoves ?? []).filter((m) => m.s === s.id) });
  if (k !== prev) { console.log(g.date, k); prev = k; }
}
if (process.env.REMOVE) {
  const e3 = boardEnv(g, g.date, undefined, true);
  e3.setManager(p.nat, null, 0);
  const e4 = boardEnv(g, g.date, undefined, true), q = e4.person(s.id)!;
  console.log('after removal', JSON.stringify({ job: q.job, natJob: q.natJob, nat: q.nat }), 'will scout', staffJobInterest(g, e4, q, silk.id, 9));
}
