// tr-loan r3 (5/12): vores side af k7-loan-replan.ts – trupplanens +4/+8 pr. engelsk klub dag for dag (g.cmPlan), én JSON-linje pr. dag.
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 FROM=2002-03-01 TO=2002-03-31 [TAG=k7len] npx tsx scripts/k7-loan-replan-ours.ts > u.jsonl
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { entryOf } = await import('../src/game/cmSquadPlanGame');
const { clubRepMem } = await import('../src/game/cmPlayerData');
type G = import('../src/game/types').GameState;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const FROM = process.env.FROM ?? '2002-03-01', TO = process.env.TO ?? '2002-03-31';
let onDay: ((g: G) => void) | null = null;
const advance = (g: G, until: string) => {
  let guard = 0;
  while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
    if (!g.userClub) {
      const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
      if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
      for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
    g = gs(); onDay?.(g);
  }
};
loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', seed: Number(process.env.SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: process.env.TAG ?? 'k7len', advance, date: FROM });
let last = '';
onDay = (g) => {
  if (g.date === last) return; last = g.date;
  const rows: unknown[] = [];
  for (const k of Object.keys(g.cmPlan ?? {})) {
    const cid = +k, cl = g.clubs[cid];
    if (!cl || g.nations[cl.nation]?.name !== 'England') continue;
    const d = (g.comps as Record<number, { name?: string }>)[cl.league]?.name ?? '', t = TIER[d] ?? 'NL';
    const e = entryOf(g, cid);
    const loans = e.slots.filter((s) => s.role === 0xb && s.b24 & 1 && s.f >= 0 && s.f !== s.s13).length;
    const lg = g.leagues[cl.league];
    rows.push([cl.name, t, e.state, e.counter, clubRepMem(g, cid), lg && !lg.hidden && g.comps[cl.league] ? 1 : 0, loans]);
  }
  if (g.date.slice(0, 10) >= FROM.slice(0, 10)) console.log(JSON.stringify({ iso: g.date.slice(0, 10), rows }));
};
onDay(gs());
advance(gs(), TO);
process.exit(0);
