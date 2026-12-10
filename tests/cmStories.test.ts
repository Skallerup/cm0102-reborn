// Medieporten trin 5e (1): udløseren 0x5d0601–0x5d0b3d (src/game/cmStories.ts) – grenene og rand-rækkefølgen efter disassemblyen
import { describe, expect, it } from 'vitest';
import { storyB42, storyTrigger, type StoryIn } from '../src/game/cmStories';

const base = (o: Partial<StoryIn> = {}): StoryIn => ({
  post: true, player: true, loan: false, club: true, manager: true, b3d: 60, b3f: 3, injury: 0, doy: 3, id: 5, inSeason: true,
  prof: 10, pres: 10, inLog: () => false, mean: 6.8, s1: 20, s11: 6.0, s2: 1, s5: 1, form: 20, last: 6, mood: -10,
  repCur: 5000, clubRep: 5000, futureMove: () => false, daysAt: 400, staffState: 0, ...o,
});
/** rand med faste svar i rækkefølge; loggen viser grænserne */
const seq = (vals: number[], log: number[] = []) => (n: number) => { log.push(n); return vals.shift() ?? 0; };

describe('cmStories – 0x5ce2d0 udløseren', () => {
  it('dagsporten (dag + id) % 5 = 3 og rand(Professionalism/2)', () => {
    expect(storyTrigger(base({ doy: 4 }), seq([]))).toBeNull();
    const log: number[] = [];
    expect(storyTrigger(base({ prof: 11 }), seq([1], log))).toBeNull();   // rand ≠ 0 og ikke i loggen
    expect(log).toEqual([5]);
  });
  it('formtestene fejler → grenen 0x5d0b42', () => {
    expect(storyTrigger(base({ mood: 0 }), seq([0]))).toBe('b42');
    expect(storyTrigger(base({ s1: 1 }), seq([0]))).toBe('b42');
  });
  it('type 0 / 0xd / 2 / 0xc', () => {
    // F = 4 (form 20 · 0,2), R = 6 − 0,25 = 5,75; M − 0,3 + 0,4 = 6,9 > R og rand(10) + 5 < 20 → udløst
    let log: number[] = [];
    expect(storyTrigger(base(), seq([0, 4, 0, 3, 10], log))).toBe(0);
    expect(log).toEqual([5, 5, 10, 20, 50]);
    expect(storyTrigger(base(), seq([0, 4, 0, 30, 10]))).toBe(0xd);
    log = [];
    expect(storyTrigger(base({ daysAt: 100 }), seq([0, 4, 0, 1], log))).toBe(2);
    expect(log).toEqual([5, 5, 10, 10]);
    expect(storyTrigger(base({ futureMove: () => true }), seq([0, 4, 0, 0]))).toBe(0xc);
  });
});

describe('cmStories – grenen 0x5d0b42 (trin 5g)', () => {
  // god form: F = 40 · 0,2 = 8 > M + 0,35 − K (K = 0), seneste karakter 8 ≥ 7, A = 20 > 10
  const good = (o: Partial<StoryIn> = {}) => base({ mood: 0, form: 40, last: 8, loy: 10, ...o });
  it('seneste karakter < 7 eller formen for svag → intet, ingen rand', () => {
    const log: number[] = [];
    expect(storyB42(good({ last: 6.5 }), seq([], log), () => true)).toBeNull();
    expect(storyB42(good({ form: 30 }), seq([], log), () => true)).toBeNull();
    expect(log).toEqual([]);
  });
  it("rand(10) = 0 og M + 1,1 < F → 0x547810 → rand((25 − Loyalty)·4) = 0 → 0x589300 ('bde')", () => {
    const log: number[] = [];
    expect(storyB42(good(), seq([0, 0], log), () => true)).toBe('bde');
    expect(log).toEqual([10, 60]);
    expect(storyB42(good(), seq([0, 0]), () => false)).toBeNull();
  });
  it("0x5d0c0f: rand(5) + 3 < A og M + 1,6 < R → 0x744240 type 0x2b ('2b')", () => {
    const log: number[] = [];
    expect(storyB42(good({ s11: 9 }), seq([1, 0], log), () => true)).toBe('2b');
    expect(log).toEqual([10, 5]);
  });
  it("0x5d0c4a: q·0,1 + 0,55 < s2 / A (udløserens [esp+0x14]) og M + 0,1 < F og rand(20) + 4 < A → '2b'", () => {
    const log: number[] = [];
    // s2 = 15, A = 20 → 0,75 > 0,55 (q = 0); F = 8 > M + 0,1 = 6,9
    expect(storyB42(good({ s2: 15 }), seq([1, 0, 0, 0], log), () => true)).toBe('2b');
    expect(log).toEqual([10, 5, 4, 20]);
    // q = 2 → 0,75 < 0,75 holder ikke → videre til 0x5d0cb6
    expect(storyB42(good({ s2: 15 }), seq([1, 0, 2, 19, 19, 19]), () => true)).toBeNull();
  });
  it('hele rækken uden historie: rand(10), rand(5), rand(4), rand(20) × 3', () => {
    const log: number[] = [];
    expect(storyB42(good(), seq([1, 0, 0, 19, 19, 19], log), () => true)).toBeNull();
    expect(log).toEqual([10, 5, 4, 20, 20, 20]);
  });
});
