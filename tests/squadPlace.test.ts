import { describe, expect, it } from 'vitest';
import { setSquadPlace } from '../src/game/state';
import type { GameState, Player } from '../src/game/types';

// staff +0x5e er ét felt i originalen (0x540980): trupplanen 0x83cb40 (0x4cc0b0/0x4cc0f0) og 0x4ca6d0 skriver det, squad-skærmen 0x4842b6 og
// kontraktens 0x4cb250 (via 0x4cbb60) læser det. I menneskets klub skal skærmenes Player.reserves følge Player.cmPlace – ellers stod fx Scholes
// på førsteholdet på skærmen, mens kontrakten regnede ham som reserve (0x10-klagen over spilletid)
const mkG = () => ({
  userClub: 2,
  clubs: { 1: { id: 1, nation: 0, manager: 0 }, 2: { id: 2, nation: 0, manager: -1 } },
  tactic: { lineup: [9, 10, 0], bench: [9, 11] },
}) as unknown as GameState;
const mk = (club: number, cmPlace?: number, reserves?: boolean): Player => ({ id: 9, club, cmPlace, reserves }) as unknown as Player;

describe('staff +0x5e: førsteholdet/reserverne', () => {
  it('menneskets klub: reserverne følger placeringen, og en nedrykket tages ud af opstillingen', () => {
    const g = mkG();
    const p = mk(2, 2);
    setSquadPlace(g, p, 1);
    expect([p.cmPlace, p.reserves]).toEqual([1, true]);
    expect(g.tactic!.lineup).toEqual([0, 10, 0]);
    expect(g.tactic!.bench).toEqual([11]);
    setSquadPlace(g, p, 2);
    expect([p.cmPlace, p.reserves]).toEqual([2, undefined]);
  });
  it('computerklubben: kun placeringen (spillets eget reservemærke uændret)', () => {
    const g = mkG();
    const p = mk(1, 2);
    setSquadPlace(g, p, 1);
    expect([p.cmPlace, p.reserves]).toEqual([1, undefined]);
    expect(g.tactic!.lineup).toEqual([9, 10, 0]);
  });
});
