// Tabellens statusbogstav (src/ui/tableStatus.ts): exe'ens 0x491380 – status 5 C, 0 P, 3 R, 1/2 Pl, 6/7/8 Q, ellers ingen boks
import { describe, expect, it } from 'vitest';
import { groupStatus, leagueStatus, statusLetter } from '../src/ui/tableStatus';
import type { GameState } from '../src/game/types';

describe('tabellens statusbogstav', () => {
  it('status → bogstav som originalen', () => {
    const m: Record<number, string> = { 5: 'C', 0: 'P', 3: 'R', 1: 'Pl', 2: 'Pl', 6: 'Q', 7: 'Q', 8: 'Q' };
    for (const [s, l] of Object.entries(m)) expect(statusLetter(Number(s))).toBe(l);
  });
  it('ingen boks for 0xff, 4, 0xfe, 0xfc og uden status', () => {
    for (const s of [0xff, 4, 0xfe, 0xfc, 9, -1]) expect(statusLetter(s)).toBe('');
    expect(statusLetter(undefined)).toBe('');
  });
  it('henter status fra ligaens og gruppens tabeltilstand', () => {
    const g = { cmBoard: { lt: { 7: [1, 20, 5, 1, 1, 1] } }, comps: { CL: { meta: { gst: { A: { 9: [1, 4, 6] } } } } } } as unknown as GameState;
    expect(leagueStatus(g, 7)).toBe(5);
    expect(leagueStatus(g, 8)).toBeUndefined();
    expect(groupStatus(g, 'CL', 'A', 9)).toBe(6);
    expect(groupStatus(g, 'CL', 'B', 9)).toBeUndefined();
  });
});
