// Medieporten trin 5e (1): udløseren 0x5d0601–0x5d0b3d (src/game/cmStories.ts) – grenene og rand-rækkefølgen efter disassemblyen
import { describe, expect, it } from 'vitest';
import { storyTrigger, type StoryIn } from '../src/game/cmStories';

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
