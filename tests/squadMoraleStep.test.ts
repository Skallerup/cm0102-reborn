import { describe, expect, it } from 'vitest';
import { cmAdjustMorale, moraleSquadInputs, squadMoraleStep } from '../src/game/cmPlayerData';
import { ATTRS } from '../src/game/attributes';
import type { GameState, Player } from '../src/game/types';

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

// 0x5ce14a / 0x5ce1e7 / 0x5447e7: 0x4cf5f0(staff, klub) – i lejeklubben lejekontrakten (rækken +4), ellers hovedkontrakten (exact-moraleinput 11/12)
describe('moralens kontrakt 0x4cf5f0 (0x5ce0b0, 0x544710)', () => {
  const pl = (o: Record<string, unknown>) => ({ id: 1, attrs: new Array(ATTRS.length).fill(12), morale: 10, contract: { wage: 1, expires: '2003-06-30' },
    cmContract: { b3d: 0, b3e: 0, b3f: 0, b44: 40, b45: 1 }, club: 7, ...o }) as unknown as Player;
  const g = {} as GameState;
  it('lejet: lejekontraktens +0x44 (uden cmK: 0x85e590s nuller), ikke hovedkontraktens', () => {
    const [own] = moraleSquadInputs(g, [pl({})], 7);
    expect(own).toMatchObject({ con: true, b44: 40, inf: 12 });
    const [l0] = moraleSquadInputs(g, [pl({ loan: { from: 3, until: '2002-06-30' } })], 7);
    expect(l0).toMatchObject({ con: true, b44: 0 });
    const [l1] = moraleSquadInputs(g, [pl({ loan: { from: 3, until: '2002-06-30', cmK: { b3d: 0, b3e: 0, b3f: 0, b44: -8, b45: 0, b4e: 4, b4f: 0 } } })], 7);
    expect(l1.b44).toBe(-8);
    const [nc] = moraleSquadInputs(g, [pl({ contract: undefined })], 7);
    expect(nc).toMatchObject({ con: false, b44: 0 });
  });
  it('0x544710: klagerne +0x45 læses i kontrakten med klubben +0x39', () => {
    const own = pl({});
    cmAdjustMorale(own, 3, true, () => 0);
    expect(own.morale).toBe(10);          // hovedkontraktens +0x45 ≠ 0: aldrig over m
    const lo = pl({ loan: { from: 3, until: '2002-06-30' } });
    cmAdjustMorale(lo, 3, true, () => 0);
    expect(lo.morale).toBe(10);           // rand(21) = 0 < 13 → m + rand(4) = 10 (rand 0), og lejekontraktens +0x45 = 0
    const lo2 = pl({ loan: { from: 3, until: '2002-06-30' } });
    cmAdjustMorale(lo2, 3, true, (n) => (n === 4 ? 2 : 0));
    expect(lo2.morale).toBe(12);
    const own2 = pl({});
    cmAdjustMorale(own2, 3, true, (n) => (n === 4 ? 2 : 0));
    expect(own2.morale).toBe(10);
  });
});
