// tr-loan runde 2 (5/12): vores side af k7-loan-stock.ts – lejepladser med mål hos alle engelske klubber, én JSON-linje pr. dag.
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 FROM=2002-03-01 TO=2002-03-31 [TAG=k7len] npx tsx scripts/k7-loan-stock-ours.ts > u.jsonl
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { entryOf } = await import('../src/game/cmSquadPlanGame');
type G = import('../src/game/types').GameState;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const FROM = process.env.FROM ?? '2002-02-23', TO = process.env.TO ?? '2002-03-23';
const TIERS = (process.env.TIERS ?? 'PL,D1,D2,D3,NL').split(',');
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
const div = (g: G, cid: number | undefined) => { const cl = cid !== undefined ? g.clubs[cid] : undefined; if (!cl) return '-'; const d = (g.comps as Record<number, { name?: string }>)[cl.league]?.name ?? ''; return TIER[d] ?? (g.nations[cl.nation]?.name === 'England' ? 'NL' : 'X'); };
let last = '';
onDay = (g) => {
  if (g.date === last) return; last = g.date;
  const rows: unknown[] = [];
  for (const k of Object.keys(g.cmPlan ?? {})) {
    const cid = +k, t = div(g, cid); if (!TIERS.includes(t)) continue;
    const e = entryOf(g, cid);
    e.slots.forEach((s, i) => {
      if (s.role !== 0xb || !(s.b24 & 1)) return;
      const p = s.f >= 0 && s.f !== s.s13 ? g.players[s.f] : undefined;
      const tg = p ? div(g, p.loan?.from ?? p.club) : '-';
      rows.push([g.clubs[cid]?.name, t, i, s.f, s.s13, s.s17, e.state, e.counter, tg, s.bb ?? null, g.clubs[cid]?.reputation ?? null]);
    });
  }
  if (g.date.slice(0, 10) >= FROM.slice(0, 10)) console.log(JSON.stringify({ iso: g.date.slice(0, 10), rows }));
};
onDay(gs());
advance(gs(), TO);
process.exit(0);
