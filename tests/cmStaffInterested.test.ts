// 0x842180 for en stabsperson (Staff Search's Wnt 0x4849f0 og stabsprofilens Interested): parrene fra computerklubbernes stabspladser
// (+0xf = personen ≠ indehaveren +0x13) og de ventende bud, budgettet +7 over værdien +0x52 (ikke-spillere 0), ikke hans egen klub
import { describe, expect, it } from 'vitest';
import { cmStaffInf, cmStaffInterested } from '../src/game/cmStaff';
import type { GameState, Staff } from '../src/game/types';

// række: [rolle, maske, b24, +0xf, +0x13, +0x17, idx, dag, år, +3, +7, +0xb]
const row = (role: number, f: number, s13: number, b7: number) => [role, 0, 0, f, s13, -1, 0, 0, 0, 0, b7, 0];

describe('cmStaffInterested (0x842180, stab)', () => {
  it('computerklubbernes stabsmål og ventende bud med +7 > 0; ikke egen klub, ikke menneskets klub', () => {
    const s = { id: 50, club: 1, role: 'coach', nation: 1 } as unknown as Staff;
    const g = {
      clubs: { 1: { id: 1, manager: 7 }, 2: { id: 2, manager: 8 }, 3: { id: 3, manager: -1 }, 4: { id: 4, manager: 9 }, 5: { id: 5, manager: 10 }, 6: { id: 6, manager: 11 } },
      players: {},
      cmPlan: {
        1: { s: [row(8, 50, -1, 1000)], st: 1, fm: 0, c: 0 },          // egen klub
        2: { s: [row(8, 50, -1, 1000)], st: 1, fm: 0, c: 100 },        // med (tælleren spærrer ikke – arg3 = 1)
        3: { s: [row(8, 50, -1, 1000)], st: 1, fm: 0, c: 0 },          // menneskets klub
        4: { s: [row(8, 50, 50, 1000)], st: 1, fm: 0, c: 0 },          // indehaver, ikke mål
        5: { s: [row(8, 50, -1, 0)], st: 1, fm: 0, c: 0 },             // budget 0
        6: { s: [row(0, -1, -1, 500)], st: 1, fm: 0, c: 0 },           // ventende bud → plads 0's +7
      },
      cmStaffMoves: [{ s: 50, c: 6, job: 3, from: 1, fee: 0, due: '2001-08-01' }],
    } as unknown as GameState;
    expect(cmStaffInterested(g, s)).toEqual([2, 6]);
    expect(cmStaffInf(g, s)).toBe('Wnt');
    expect(cmStaffInterested({ ...g, cmPlan: undefined } as GameState, s)).toEqual([]);
  });
});
