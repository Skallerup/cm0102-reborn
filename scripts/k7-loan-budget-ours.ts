// tr-loan r4 (5/12): vores side af k7-loan-budget.ts – ikke-liga-klubbernes transferbudget 0x598800 (cmTransferBudgetRaw, £) og pladsernes +7.
// Kolonner som k7-loan-budget.ts: [frø, dato, klub, div, TB, saldo (spillets), omdømme, -, -, åbne, åbne m. +7>0, sum +7, entry +4, +8].
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 DATES=2002-03-09,2002-03-23 [TAG=k7len] npx tsx scripts/k7-loan-budget-ours.ts > u.jsonl
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { entryOf } = await import('../src/game/cmSquadPlanGame');
const { cmTransferBudgetRaw } = await import('../src/game/cmBudget');
type G = import('../src/game/types').GameState;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const TIERS = (process.env.TIERS ?? 'NL').split(',');
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const DATES = (process.env.DATES ?? '2002-03-09,2002-03-23').split(','), SEED = process.env.SEED ?? '1';
const advance = (g: G, until: string) => {
  let guard = 0;
  while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
    if (!g.userClub) {
      const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
      if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
      for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
    }
    const r = continueGame(); if (r?.match) quickPlayUserMatch();
    g = gs();
  }
};
const dump = (g: G) => {
  for (const cl of Object.values(g.clubs)) {
    if (g.nations[cl.nation]?.name !== 'England') continue;
    const t = TIER[(g.comps as Record<number, { name?: string }>)[cl.league]?.name ?? ''] ?? 'NL';
    if (!TIERS.includes(t)) continue;
    const st = g.cmPlan?.[cl.id];
    const e = entryOf(g, cl.id);
    let open = 0, pos = 0, sum = 0;
    if (st) for (const s of e.slots) { if (s.role !== 0xb || s.f >= 0) continue; open++; if ((s.b7 ?? 0) > 0) { pos++; sum += s.b7!; } }
    console.log(JSON.stringify([SEED, g.date.slice(0, 10), cl.name, t, cmTransferBudgetRaw(g, cl.id), cl.balance, cl.reputation, 0, 0, open, pos, sum, st ? e.state : -1, st ? e.counter : -1]));
  }
};
loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', seed: Number(SEED), mode: 'authentic', managerName: 'Test Smoke', advanceTag: process.env.TAG ?? 'k7len', advance, date: DATES[0] });
dump(gs());
for (const d of DATES.slice(1)) { advance(gs(), d); dump(gs()); }
process.exit(0);
