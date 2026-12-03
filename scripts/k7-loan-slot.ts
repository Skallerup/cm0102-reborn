// tr-loan (3/12): lejepladsernes mål (+0xf) hos engelske ligaklubber dag for dag i spillet – hvornår skifter målet, og var det gamle mål en
// spiller, klubben havde lejet (oraklet: lejepladserne beholder den lejede spiller som mål).
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 [FROM=2003-03-01] [UNTIL=2003-03-24] npx tsx scripts/k7-loan-slot.ts
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { entryOf } = await import('../src/game/cmSquadPlanGame');
type G = import('../src/game/types').GameState;
const TIER: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const WF = process.env.WORLD!, w = JSON.parse(readFileSync(WF, 'utf8'));
const FROM = process.env.FROM ?? '2003-03-01', UNTIL = process.env.UNTIL ?? '2003-03-24';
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
loadOrCreate({ world: w, worldFile: WF, club: 'Arsenal', seed: Number(process.env.SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7len', advance, date: FROM });
const g0 = gs();
const div = (g: G, cid: number | undefined) => { const cl = cid !== undefined ? g.clubs[cid] : undefined; if (!cl) return '-'; const d = (g.comps as Record<number, { name?: string }>)[cl.league]?.name ?? ''; return TIER[d] ?? (g.nations[cl.nation]?.name === 'England' ? 'NL' : 'X'); };
const lab = (g: G, cid: number, pid: number) => {
  if (pid < 0) return '-';
  const p = g.players[pid]; if (!p) return `?${pid}`;
  const home = p.loan?.from ?? p.club;
  return `${pid}[${div(g, home)}${p.loan ? (p.club === cid ? ':lejetHER' : ':lejetUD') : ''}${p.club === cid && !p.loan ? ':egen' : ''}]`;
};
const snap = (g: G) => {
  const o = new Map<string, number>();
  for (const k of Object.keys(g.cmPlan ?? {})) {
    const cid = +k, t = div(g, cid); if (t === '-' || t === 'X' || t === 'NL') continue;
    const e = entryOf(g, cid);
    e.slots.forEach((s, i) => { if (s.role === 0xb && s.b24 & 1) o.set(`${cid}:${i}`, s.f); });
  }
  return o;
};
const summary = (g: G, tag: string) => {
  const c: Record<string, number> = {};
  for (const [key, f] of snap(g)) { const cid = +key.split(':')[0]; const l = f < 0 ? 'tom' : lab(g, cid, f).replace(/^\d+/, ''); const k = `${div(g, cid)}${l}`; c[k] = (c[k] ?? 0) + 1; }
  console.log(tag, g.date.slice(0, 10), JSON.stringify(Object.fromEntries(Object.entries(c).sort())));
};
type PS = { club?: number; loan?: unknown };
const pinfo = (g: G, m: Map<string, number>) => Object.fromEntries([...m.values()].filter((f) => f >= 0).map((f) => [f, { club: g.players[f]?.club, loan: g.players[f]?.loan }])) as Record<number, PS>;
summary(g0, 'START');
let prev = snap(g0), prevP = pinfo(g0, prev), last = g0.date;
onDay = (g) => {
  if (g.date === last) return; last = g.date;
  const cur = snap(g);
  for (const [k, f] of cur) {
    const was = prev.get(k) ?? -1; if (was === f) continue;
    const cid = +k.split(':')[0], wp = prevP[was];
    const wasL = was < 0 ? '-' : `${was}[${wp?.loan ? (wp.club === cid ? 'lejetHER' : 'lejetUD') : wp?.club === cid ? 'egen' : div(g, wp?.club)}]→nu ${lab(g, cid, was)}`;
    console.log(` ${g.date.slice(0, 10)} ${div(g, cid)} ${g.clubs[cid]?.name} plads ${k.split(':')[1]}: ${wasL} ⇒ ${lab(g, cid, f)}`);
  }
  prev = cur; prevP = pinfo(g, cur);
};
advance(g0, UNTIL);
summary(gs(), 'SLUT');
process.exit(0);
