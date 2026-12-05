// tr-loan r3 (5/12): vores side af k7-loan-fill.ts – 0x83f3a0-kald på lejepladser hos engelske klubber (indpakning af FASTHOST), én JSON-linje pr. kald.
// Kolonner som k7-loan-fill.ts: [dato før dagen, klub, div, plads, +0x24, +3, +7, +0xb, mål før, mål efter, -1, dybde, udelukket].
//   WORLD=<world-dbs2-oraclekeep.json> SEED=1 FROM=2002-03-01 TO=2002-03-31 [TAG=k7len] npx tsx scripts/k7-loan-fill-ours.ts > u.jsonl
import { readFileSync } from 'node:fs';
const { continueGame, quickPlayUserMatch } = await import('../src/game/sim');
const { applyAction } = await import('../src/game/actions');
const { gs } = await import('../src/game/state');
const { loadOrCreate } = await import('./lib/snapshot');
const { entryOf } = await import('../src/game/cmSquadPlanGame');
const { FASTHOST } = await import('../src/game/cmGen/x86');
const { G } = await import('../src/game/cmMem');
type X = import('../src/game/cmGen/x86').X86;
const TIERX: Record<string, string> = { 'English Premier Division': 'PL', 'English First Division': 'D1', 'English Second Division': 'D2', 'English Third Division': 'D3' };
const cstr = (m: X['m'], a: number, n = 50) => { let s = ''; for (let i = 0; i < n; i++) { const c = m.u8(a + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); };
let depth = 0, wrapped: unknown = null, today = '';
const wrap = () => {
  const h = FASTHOST.f.get(0x83f3a0); if (!h || h === wrapped) return;
  const w = (R: X): number => {
    const m = R.m, sp = R.esp >>> 0, slot = m.u32(sp), cl = m.u32(sp + 4), ex = m.s32(sp + 8);
    const g = gs(), cid = (cl - m.u32(G.CLUBS)) / 0x245, club = g.clubs[cid];
    const loan = m.u8(slot) === 0xb && (process.env.ALL || m.u8(slot + 0x24) & 1);
    const d = club && g.nations[club.nation]?.name === 'England' ? TIERX[(g.comps as Record<number, { name?: string }>)[club.league]?.name ?? ''] ?? 'NL' : 'X';
    const pre = [m.u8(slot + 0x24), m.s32(slot + 3), m.s32(slot + 7), m.s32(slot + 0xb), m.s32(slot + 0xf)];
    depth++; let r: number; try { r = h(R); } finally { depth--; }
    if (loan && d !== 'X') {
      const slm = m.u32(m.u32(0xde1f54) + 0x856), C = m.u32(0xae23b4);
      const idx = (slot - m.u32(m.u32(slm + 0xdc) + 9 * ((cl - C) / 0x245))) / 0x25;
      console.log(JSON.stringify([today, club!.name, d, idx, ...pre, m.s32(slot + 0xf), -1, depth, ex]));
    }
    return r;
  };
  wrapped = w; SET.call(FASTHOST.f, 0x83f3a0, w);
};
// ensureFast sætter værten første gang ønskelisterne kører – pak den ind med det samme
const SET = FASTHOST.f.set;
FASTHOST.f.set = function (k, v) { SET.call(this, k, v); if (k === 0x83f3a0) wrap(); return this; };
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
onDay = (g) => { today = g.date.slice(0, 10); wrap(); };
onDay(gs());
advance(gs(), TO);
process.exit(0);
