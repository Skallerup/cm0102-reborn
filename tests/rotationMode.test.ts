// pick_teams rotation 0x6dbe8c–0x6dc597 (pickTeam.ts rotationMode): vægtningen af kampen og den næste kamp → hold +0x1a/+0x16
import { describe, expect, it } from 'vitest';
import { rotationMode, ROT_MASKS, type RotationInput } from '../src/game/engine/grid/pickTeam';

const base = (o: Partial<RotationInput> = {}, n: Partial<RotationInput['next']> = {}): RotationInput => ({
  compRep: 10, oppRep: 3000, clash: false, rival: false, b16: false, contention: true, mgrSport: 10, squad: 45,
  next: { compRep: 20, oppRep: 9000, clash: false, rival: false, awayGround: false, sameNation: true, contention: true, euroPredicted: null, days: 4, ...n }, ...o,
});

describe('rotationMode', () => {
  it('næste kamp over dobbelt så vigtig, trup > 40, kampen < 7000 → 0 (14 holdes tilbage)', () => {
    // I1 = 3330 + 1000 = 4330; I2 = 6660 + 3000 = 9660 > 8660
    expect(rotationMode(base(), 0)).toEqual({ mode: 0, b16: false });
    expect(ROT_MASKS.map((m) => m.length)).toEqual([14, 7, 2]);
  });
  it('publikums-byten løfter kampen (højst ×1,4); trupgrænserne 40/35', () => {
    expect(rotationMode(base(), 3).mode).toBe(1);                  // ×1,2 → I1 = 5196; 9660 > 7274,4
    expect(rotationMode(base({ squad: 38 }), 0).mode).toBe(1);     // trup 38 kan ikke give 0
    expect(rotationMode(base({ squad: 33 }), 15).mode).toBe(2);    // ×1,4 → I1 = 6062; 9660 > 6668,2
  });
  it('derby: ×1,75 og +0x16; uden contention nulstilles +0x16, og managerens Sportsmanship · 0,04 vægter', () => {
    expect(rotationMode(base({ clash: true }), 0)).toEqual({ mode: 2, b16: true });                       // I1 = 7577
    expect(rotationMode(base({ clash: true, contention: false }), 0)).toEqual({ mode: 0, b16: false });  // I1 = 3030
    expect(rotationMode(base({ contention: false, mgrSport: null }), 0).mode).toBe(0);                   // I1 = 2165
  });
  it('den næste kamp: uden contention /3, dagene (7 dage ×0,64), Europa uden plads /2', () => {
    expect(rotationMode(base({}, { contention: false }), 0).mode).toBe(3);   // 3220
    expect(rotationMode(base({}, { days: 7 }), 0).mode).toBe(1);             // 6182 > 6062
    expect(rotationMode(base({}, { euroPredicted: 0 }), 0).mode).toBe(2);    // 4830 > 4763
    expect(rotationMode(base({}, { euroPredicted: 12, days: 1 }), 0).mode).toBe(1);   // 4830 · 1,36 = 6568
  });
});
