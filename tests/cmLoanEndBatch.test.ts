// (8/12, regression v0.48.52) lejens slutning (cmSlLoanEnded – end_loan 0x4d07e0 @0x4d0a44) byggede ønskelisternes hukommelse (buildSlMem,
// ~160 ms) forfra pr. leje: 14/6-2027 sluttede 893 lejer → sæsonslutningen hang i 141 s. Lejeløkken (endDueLoansDaily) bygger den nu højst én gang.
import { readFileSync } from 'node:fs';
import { afterAll, describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, setClub } from '../src/game/state';
import { SL_LOANEND, SL_ON } from '../src/game/cmShortlistGame';
import { endDueLoansDaily } from '../src/game/season';

describe('lejeløkken bygger ønskelisternes hukommelse én gang (ikke pr. leje)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
  const prev = SL_ON.on;
  afterAll(() => { SL_ON.on = prev; });
  createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  SL_ON.on = true;
  const g = gs();

  it('6 lejer slutter samme dag: 6 × end_loan, 1 opbygning', () => {
    const plan = g.cmPlan ?? {};
    const clubs = Object.keys(plan).map(Number).filter((c) => c !== mu && g.clubs[c]);
    expect(clubs.length).toBeGreaterThan(12);
    const loans: [number, number][] = [];
    for (let i = 0; i < 6; i++) {
      const home = clubs[2 * i], to = clubs[2 * i + 1];
      const p = Object.values(g.players).find((x) => x.club === home && !x.loan && x.contract)!;
      setClub(p, to); p.loan = { from: home, until: g.date };
      loans.push([p.id, home]);
    }
    const n0 = SL_LOANEND.n, b0 = SL_LOANEND.builds;
    endDueLoansDaily();
    expect(SL_LOANEND.n - n0).toBe(6);
    expect(SL_LOANEND.builds - b0).toBe(1);
    for (const [pid, home] of loans) { expect(g.players[pid].loan).toBeNull(); expect(g.players[pid].club).toBe(home); }
  }, 120_000);
});
