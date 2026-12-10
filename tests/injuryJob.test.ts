// Injury::daily_update 0x62b7b0 (0x62b8f2–0x62b8ff): en trukket person, hvis job staff +0x3d ikke er 11 (spiller), 13 (spiller/assistent) eller
// 15 (spiller/træner), springes over uden ny trækning – spillende managere (12) får ingen træningsskader. Exe-gennemgang + exact-phase (exact-injury 10/12).
import { describe, expect, it } from 'vitest';
import { injuryDaily, newFit, type FitCtx } from '../src/game/cmFitness';
import { ATTRS } from '../src/game/attributes';
import type { GameState, Player } from '../src/game/types';

function run(job: number): number[] {
  const today = Math.round(Date.UTC(2001, 7, 16) / 86400000);   // torsdag 16/8-2001
  const attrs = new Array(ATTRS.length).fill(10);
  const p = { id: 1, attrs, pos: [1], club: 1, cmFit: { ...newFit(today), load: 60 } } as unknown as Player;
  const g = { clubs: { 1: { nation: 0 } }, date: '2001-08-16', cmFitStart: '2001-07-14' } as unknown as GameState;
  const ns: number[] = [];
  const c = { g, today, rand: (n: number) => { ns.push(n); return n - 1; }, job: () => job } as unknown as FitCtx;
  injuryDaily(c, [p]);
  return ns;
}

describe('0x62b7b0: træningsskader kun for job 11/13/15', () => {
  it('spillende manager (12): kun trækningerne', () => {
    const ns = run(12);
    expect(ns).toEqual(new Array(10).fill(1));
  });
  it('spiller (11): skadeforsøget trækker videre', () => {
    for (const j of [11, 13, 15]) expect(run(j).length).toBeGreaterThan(10);
  });
});
