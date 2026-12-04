// Stabsprofilens Transfer-fane "Offers" (0x87dd80 @0x87e599): åbne bud på personen – computerklubbernes stabsbud (cmStaffMoves) og menneskets
// tilbud (cmStaffOffers) – vises, når personens klub eller køberen er managerens klub (0x600c90); ellers ikke (+0x2d = 0 for ikke-spillere).
import { describe, expect, it } from 'vitest';
import { cmStaffOpenOffers } from '../src/game/cmStaff';
import type { GameState, Staff } from '../src/game/types';

const clubs = { 1: { id: 1 }, 2: { id: 2 }, 3: { id: 3 }, 4: { id: 4 } };
const mk = (g: Partial<GameState>) => ({ clubs, userClub: 1, ...g }) as unknown as GameState;
const st = (club: number) => ({ id: 7, club }) as unknown as Staff;

describe('cmStaffOpenOffers', () => {
  it('computerbud på managerens egen stab vises i budrækkefølgen', () => {
    const g = mk({ cmStaffMoves: [
      { s: 7, c: 3, job: 8, from: 1, fee: 0, due: '2001-08-10', at: '2001-08-06' },
      { s: 7, c: 2, job: 8, from: 1, fee: 0, due: '2001-08-10', at: '2001-08-05' },
      { s: 8, c: 4, job: 8, from: 1, fee: 0, due: '2001-08-10', at: '2001-08-05' },
    ] });
    expect(cmStaffOpenOffers(g, st(1))).toEqual([2, 3]);
  });
  it('andres stab: kun managerens eget tilbud', () => {
    const g = mk({
      cmStaffMoves: [{ s: 7, c: 3, job: 8, from: 2, fee: 0, due: '2001-08-10', at: '2001-08-05' }],
      cmStaffOffers: [{ staff: 7, club: 1, role: 'coach', wage: 1, years: 1, signOn: 0, date: '2001-08-06' }],
    });
    expect(cmStaffOpenOffers(g, st(2))).toEqual([1]);
    expect(cmStaffOpenOffers(mk({ cmStaffMoves: g.cmStaffMoves }), st(2))).toEqual([]);
  });
});
