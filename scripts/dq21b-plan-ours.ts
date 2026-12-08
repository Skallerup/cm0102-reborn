// dq-21b (8/12): vores trupplan 0x83cb40 for engelske klubber (FNP-meldingen i cmSquadPlanGame.ts), én JSON-linje pr. kald:
// [dato, klub, div, daily, first, +4 før, åbne bud, forbi porten, fritstillinger, trup].  Modstykke: dq21b-plan-oracle.ts.
//   WORLD=~/cm0102-engine/oracle/world-dbs2-oraclekeep.json SEED=1 TO=2001-11-30 npx tsx scripts/dq21b-plan-ours.ts > u1.jsonl
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { FNP } = await import('../src/game/fnProbe');
type G = import('../src/game/types').GameState;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const TO = process.env.TO ?? '2001-11-30';
let today = '';
FNP.on = (adr, d) => {
  if (adr === 0x83da02) {
    if (process.env.PL && (!process.env.DAY || today === process.env.DAY) && gs()?.clubs[d.club]?.name === process.env.PL) console.log(JSON.stringify(['P', today, d]));
    return;
  }
  if (adr !== 0x83cb40) return;
  const g = gs(), club = g?.clubs[d.club];
  if (!club || g.nations[club.nation]?.name !== 'England') return;
  const div = TIER[(g.comps as Record<number, { name?: string }>)[club.league]?.name ?? ''] ?? 'NL';
  console.log(JSON.stringify([today || 'start', club.name, div, d.daily ? 1 : 0, d.first ? 1 : 0, d.st, d.open ? 1 : 0, d.ran ? 1 : 0, d.rel, d.n]));
};
const advance = (g: G, until: string) => {
  let guard = 0;
  while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
    if (!g.userClub) {
      const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
      if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
      for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
    g = gs(); today = g.date.slice(0, 10);
  }
};
loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', seed: Number(process.env.SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'dq21b', advance, date: '2001-07-14' });
today = gs().date.slice(0, 10);
advance(gs(), TO);
process.exit(0);
