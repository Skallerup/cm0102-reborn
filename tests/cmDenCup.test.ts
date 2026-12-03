// (3/12) Danish Cup (DenCup) som originalen (cmCups.ts): collect_entrants 0x551240 og hjemmebanen 0x522360. Oraklet (s1-3.9.60-e30-de, billede
// 13/8-01, turnering 334 – scripts/oracle-cup-entrants.ts): 48 amatørklubber ("A Lower Division", Danmark) i klubrækkefølgen, så 2., 1. division og
// Superligaen – 92; runderne R1 64 (plads 0–63), R2 +8, R3 +8, R4 +6, R5 +6.
import { describe, expect, it } from 'vitest';
import { DEN_ENTRANTS, cmCupHomeFirst, cmCupRoundFlags, cmCupRoundShape, cmDenCupEntrants } from '../src/game/cmCups';
import type { Club, GameState } from '../src/game/types';

function world(): GameState {
  const clubs: Record<number, Club> = {};
  const fin: Record<number, number[]> = {};
  let id = 1;
  const add = (league: string, div: number, nation = 52) => { clubs[id] = { id, name: `K${id}`, nation, league, rep: 20 } as Club; fin[id] = [div, 0, 0, 0]; return id++; };
  // klubrækkefølgen blandet: Superliga-klubber før amatørerne
  for (let i = 0; i < 12; i++) add('CM4', 4);
  for (let i = 0; i < 60; i++) add('HN52', 357);
  add('HN61', 357, 61);                                 // amatørklub i et andet land springes over
  for (let i = 0; i < 16; i++) add('CM5', 5);
  for (let i = 0; i < 16; i++) add('HCM6', 6);          // 2. division skjult: club.dat's division
  const leagues = { CM4: { name: 'Danish Premier Division', nation: 52, tier: 1 }, CM5: { name: 'Danish First Division', nation: 52, tier: 2 },
    HCM6: { name: 'Danish Second Division', nation: 52, tier: 9, hidden: true }, HN52: { name: 'Denmark', nation: 52, tier: 9, hidden: true } };
  return { clubs, leagues, cmFinRaw: fin, cmLowerDiv: 357, cmCompRep: { 4: 11, 5: 7, 6: 5, 357: 1 } } as unknown as GameState;
}

describe('Danish Cup – collect_entrants 0x551240', () => {
  it('92 deltagere: 48 amatører, 2., 1. division og Superligaen i klubrækkefølgen', () => {
    const g = world();
    const e = cmDenCupEntrants(g, 52);
    expect(e.length).toBe(DEN_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 48).every((c) => div(c) === 357 && g.clubs[c].nation === 52)).toBe(true);
    expect(e.slice(0, 48)).toEqual([...e.slice(0, 48)].sort((a, b) => a - b));
    expect(e.slice(48, 64).every((c) => div(c) === 6)).toBe(true);
    expect(e.slice(64, 80).every((c) => div(c) === 5)).toBe(true);
    expect(e.slice(80).every((c) => div(c) === 4)).toBe(true);
  });
  it('rundetabellen DEN: deltagerne træder ind som oraklet', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8].map((r) => cmCupRoundShape('DEN', 2001, r))).toEqual([
      [64, 32, 64, 0], [40, 20, 8, 64], [28, 14, 8, 72], [20, 10, 6, 80], [16, 8, 6, 86], [8, 4, 0, 0], [4, 2, 0, 0], [2, 1, 0, 0]]);
  });
  it('hjemmebane (+0x0b & 1 → 0x522360): laveste division hjemme, lige = side a', () => {
    const g = world();
    expect(cmCupRoundFlags('DEN', 2001, 1) & 1).toBe(1);
    expect(cmCupRoundFlags('DEN', 2001, 8) & 1).toBe(0);
    const prem = 1, amat = 13;
    expect(cmCupHomeFirst(g, prem, amat)).toBe(false);
    expect(cmCupHomeFirst(g, amat, prem)).toBe(true);
    expect(cmCupHomeFirst(g, prem, prem + 1)).toBe(true);
  });
});
