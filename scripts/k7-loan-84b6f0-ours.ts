// K7 leje (vores side af k7-loan-84b6f0.ts): spillet til SNAP (S1, Arsenal, frø CM_SEED), så build_bid's 0x84b6f0 (hovedkontrakten) og
// 0x4cda70 i vores hukommelse (buildSlMem) for udlejede med kontrakt, der udløber i sæsonen. IDS=27445,… BUYER=<klub> [N=8]
import { readFileSync } from 'node:fs';
import type { WorldData } from '../src/game/newgame';
import type { GameState } from '../src/game/types';
import { k3dHist, loanProbe, slotScan } from './lib/loanProbe';
(async () => {
  await import('../src/game/newgame'); const { continueGame, quickPlayUserMatch } = await import('../src/game/sim'); const { applyAction } = await import('../src/game/actions'); const { gs } = await import('../src/game/state');
  const { loadOrCreate } = await import('./lib/snapshot');
  const { buildSlMem } = await import('../src/game/cmShortlistGame');
  const { offerContract_4cda70 } = await import('../src/game/cmContract');
  const w = JSON.parse(readFileSync(process.env.WORLD!, 'utf8')) as WorldData;
  const advance = (g: GameState, until: string) => {
    let guard = 0;
    while ((g.date < until || !g.dayDone || g.pendingFixture) && guard++ < 100000) {
      if (!g.userClub) {
        const offer = g.jobOffers.find((id) => g.clubs[id]?.manager === 0);
        if (offer) applyAction({ t: 'acceptJob', club: offer }); else for (const id of g.vacancies.slice(0, 3)) applyAction({ t: 'applyJob', club: id });
      }
      const r = continueGame(); if (r?.match) quickPlayUserMatch();
    }
  };
  loadOrCreate({ world: w, worldFile: process.env.WORLD, club: 'Arsenal', seed: Number(process.env.CM_SEED ?? 1), mode: 'authentic', managerName: 'Test Smoke', advanceTag: 'k7b6f0', advance, date: process.env.SNAP ?? '2001-12-27' });
  const g = gs();
  const S = buildSlMem(g);
  const log: string[] = [];
  const c0 = S.c, c = { ...c0, probe: (a: number, v: number) => { log.push(`0x${a.toString(16)}=${v}`); c0.probe?.(a, v); } };
  if (process.env.K3D) { console.log('os', g.date, k3dHist(S.m as never, new Set(Object.values(g.players).filter((p) => p.loan && !p.virtual).map((p) => S.memOf.get(p.id)).filter((x): x is number => x !== undefined)))); return; }
  if (process.env.SLOTS) {
    const m = S.m as never as import('../src/game/cmMem').SparseMem;
    console.log('os', g.date, 'pladser', slotScan(c, m, m.s32(0xae235c), +g.date.slice(0, 4) + (g.date.slice(5, 10) > '06-30' ? 1 : 0), log, !!process.env.V));
    return;
  }
  const ids = process.env.IDS ? process.env.IDS.split(',').map(Number)
    : Object.values(g.players).filter((p) => p.loan && !p.virtual && p.contract && p.contract.expires.slice(0, 10) <= `${+g.date.slice(0, 4) + (g.date.slice(5) > '06-30' ? 1 : 0)}-06-30`).map((p) => p.id).slice(0, +(process.env.N ?? 8));
  for (const pid of ids) {
    const p = g.players[pid], mi = S.memOf.get(pid);
    if (!p || mi === undefined) { console.log(pid, 'ikke i hukommelsen'); continue; }
    const buyer = +(process.env.BUYER ?? 0) || Object.values(g.clubs).find((cl) => cl.id !== p.club && cl.id !== p.loan?.from && cl.league === g.clubs[p.loan!.from]?.league)!.id;
    const ba = S.clubAdr(buyer), bi = (ba - S.clubAdr(0)) / 0x245;
    console.log(`os ${g.date} pid ${pid} → ${buyer} (kexp ${p.contract?.expires.slice(0, 10)}, cmStart ${p.contract?.cmStart}, leje ${p.loan?.from}→${p.club} til ${p.loan?.until.slice(0, 10)})`, loanProbe(c, S.m as never, mi, bi, log, offerContract_4cda70));
  }
})();
