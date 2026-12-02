// vores spil (S2, dagligt FROM–TO): bud (perm) fra tredjeklub på udlejede – tilstandsforløb + salg
import { readFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';
const FROM = process.env.FROM ?? '2002-11-15', TO = process.env.TO ?? '2003-01-31';
(async () => {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const advance = (g: GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
        for (const id of Object.keys(g.manager.jobTalks ?? {})) if (g.manager.jobTalks![Number(id)].stage === 'offer') applyAction({ t: 'acceptJob', club: Number(id) });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  let g: GameState = loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: process.env.TAG ?? 'k7third', advance, date: process.env.SNAP ?? '2002-07-13' });
  g = gs();
  advance(g, FROM); g = gs();
  let prev = new Map<number, { lender: number; lclub: number; end: string }>();
  const seen = new Map<string, string>();
  for (let d = Date.parse(FROM); ; d += 86400000) {
    const iso = new Date(d).toISOString().slice(0, 10); if (iso > TO) break;
    advance(g, iso); g = gs();
    const cur = new Map<number, { lender: number; lclub: number; end: string }>();
    for (const p of Object.values(g.players)) if (p.loan && !p.virtual) cur.set(p.id, { lender: p.loan.from, lclub: p.club, end: p.loan.until.slice(0, 10) });
    for (const o of [...g.offers, ...(g.cmTmKept ?? [])] as unknown as Record<string, any>[]) {
      const L = cur.get(o.player); if (!L || o.loan || o.buyer === L.lender || o.buyer === L.lclub) continue;
      const key = `${o.player}/${o.buyer}/${o.id}`;
      const st = `st=${o.status}/${o.st} t${o.cmTime} fut=${o.cmFut} until=${o.cmUntil} ai=${o.cmAi} pre=${o.preContract} fee=${o.fee} sel=${o.seller} cr=${o.created} resp=${o.respondBy}`;
      if (seen.get(key) !== st) { console.log(iso, 'BUD', key, st, 'lend', L.end, 'kexp', g.players[o.player]?.contract?.expires?.slice(0, 10)); seen.set(key, st); }
    }
    for (const [id, v] of prev) {
      if (v.end <= iso) continue;
      const c = cur.get(id); if (c && c.lender === v.lender && c.lclub === v.lclub) continue;
      console.log(iso, 'SOLGT', id, 'til', g.players[id]?.club, 'udlejer', v.lender, 'lejer', v.lclub, 'slut', v.end);
    }
    prev = cur;
  }
})();
