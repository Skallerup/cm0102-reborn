// Staff Search's Inf-mærke for stab: 0x4849f0 uden klub – Trn (0x8cca10), Bid (0x8cde70(staff, 1)), Wnt (0x842180), Inj sidst.
import { describe, expect, it } from 'vitest';
import { cmStaffInf, cmStaffUnderOffer, cmStaffFuture } from '../src/game/cmStaff';
import type { GameState, Staff } from '../src/game/types';

const clubs = { 1: { id: 1 }, 2: { id: 2 }, 3: { id: 3 } };
const mk = (g: Partial<GameState>) => ({ clubs, players: {}, userClub: 1, offers: [], ...g }) as unknown as GameState;
const st = (club: number, db = true) => ({ id: 7, club, cmId: db ? 5 : undefined }) as unknown as Staff;
const move = { s: 7, c: 3, job: 8, from: 2, fee: 0, due: '2001-08-10', at: '2001-08-05' };

describe('cmStaffInf (stab)', () => {
  it('Bid: et bud, managerens klub er køber eller personens klub', () => {
    expect(cmStaffInf(mk({ cmStaffMoves: [{ ...move, from: 1 }] }), st(1))).toBe('Bid');
    expect(cmStaffInf(mk({ cmStaffOffers: [{ staff: 7, club: 1, role: 'coach', wage: 1, years: 1, signOn: 0, date: '2001-08-06' }] }), st(2))).toBe('Bid');
  });
  it('andre klubbers bud på andres stab giver intet Bid (+0x2d = 0 for ikke-spillere)', () => {
    expect(cmStaffUnderOffer(mk({ cmStaffMoves: [move] }), st(2))).toBe(false);
  });
  it('kun databasens personer (id < [0xae2364])', () => {
    expect(cmStaffUnderOffer(mk({ cmStaffMoves: [{ ...move, from: 1 }] }), st(1, false))).toBe(false);
  });
  it('Trn: ikke-spillere får aldrig et fremtidigt skifte', () => {
    expect(cmStaffFuture(mk({ cmStaffMoves: [{ ...move, from: 1 }] }), st(1))).toBe(false);
  });
});
