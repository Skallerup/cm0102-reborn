import { describe, expect, it } from 'vitest';
import { applyStep } from '../src/game/cmClublessRep';
import type { Player } from '../src/game/types';

// 0x5ce2d0 0x5d3539–0x5d366b – tallene fra oraklets dagsbilleder (s1-3.9.60-e1)
const pl = (rep: number[], ca: number) => ({ ca, rep: 0, cmRepMem: rep.map((x) => x / 50) }) as unknown as Player;
const mem = (p: Player) => p.cmRepMem!.map((x) => Math.round(x * 50));
const seq = (...v: number[]) => () => v.shift() ?? 0;

describe('klubløses omdømme (0x5d3539)', () => {
  it('trækker r fra nuværende og sætter hjemme/verden = nuværende − r (699: 5500/5500/50 → 5414/5457/5414)', () => {
    const p = pl([5500, 5500, 50], 100);
    expect(applyStep(p, 194, 0, seq(43, 29))).toBe(true);
    expect(mem(p)).toEqual([5414, 5457, 5414]);
  });
  it('halverer r, når landskampene slår rand(30), og holder 12,5·CA / 5·CA som bund', () => {
    const p = pl([500, 500, 50], 30);
    expect(applyStep(p, 194, 10, seq(400, 3))).toBe(true);               // r = 200
    expect(mem(p)).toEqual([375, 375, 175]);                              // b = max(375, 300), h = max(375, 175), d = max(150, 175)
  });
  it('intet før thr og fra 525 dage', () => {
    const p = pl([500, 500, 50], 30);
    expect(applyStep(p, 60, 0, seq(5, 5))).toBe(false);
    expect(applyStep(p, 525, 0, seq(5, 5))).toBe(false);
    expect(mem(p)).toEqual([500, 500, 50]);
  });
});
