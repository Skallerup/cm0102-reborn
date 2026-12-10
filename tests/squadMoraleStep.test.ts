import { describe, expect, it } from 'vitest';
import { squadMoraleStep } from '../src/game/cmPlayerData';

// 0x5ce0b0 (game_spread_squad_morale_by_leadership) 0x5ce216–0x5ce22d: movsx ecx, +0x44; mov eax, 0x2aaaaaab; imul ecx; sar edx, 1 → +0x44/12
describe('squadMoraleStep (0x5ce0b0)', () => {
  const rec = (vals: number[]) => { const ns: number[] = []; let i = 0; return { ns, rand: (n: number) => { ns.push(n); return vals[i++] ?? 0; } }; };
  it('kontraktens +0x44 divideres med 12 (ikke 6)', () => {
    const { ns, rand } = rec([0, 0]);
    squadMoraleStep(rand, 300, 150, 10, 60);
    expect(ns.slice(0, 2)).toEqual([Math.trunc(600 / 160), 5]);
    const b = rec([0, 0]); squadMoraleStep(b.rand, 300, 150, 10, -59);
    expect(b.ns[1]).toBe(-4);   // trunc(−59/12) = −4 (idiv mod nul)
  });
  it('r > 0: rand(r) > rand(5) → +1; r < 0: rand(r) < rand(−5) → −1', () => {
    expect(squadMoraleStep(rec([3, 2, 3, 1]).rand, 300, 150, 10, 60)).toBe(1);
    expect(squadMoraleStep(rec([3, 2, 1, 3]).rand, 300, 150, 10, 60)).toBe(0);
    expect(squadMoraleStep(rec([0, -3, -3, -1]).rand, 0, 150, 10, -60)).toBe(-1);
    expect(squadMoraleStep(rec([0, 0]).rand, 0, 150, 10, 0)).toBe(0);
  });
});
