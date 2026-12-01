// Medieporten 0x34: udløseren i 0x6b6cc0 @0x6b7017–0x6b7160 (src/game/cmStory34.ts)
import { describe, expect, it } from 'vitest';
import { csAvg, story34Trigger, type CmIntlCs, type S34Side } from '../src/game/cmStory34';

const cs: CmIntlCs = { y: 2002, p: { 1: [5, 45], 2: [5, 35], 3: [1, 9] }, t: { 10: 5, 20: 5 } };
const side = (goals: number, ...l: [number, number][]): S34Side => ({ goals, lines: l.map(([id, rating]) => ({ id, rating, generated: false })) });
/** rand, der logger trækkene og svarer med de givne tal */
const seq = (...v: number[]) => { const log: number[] = []; return { log, rand: (n: number) => { log.push(n); return v.shift() ?? 0; } }; };

describe('0x34 (0x6b6cc0)', () => {
  it('kat. 0x11: snit kun med kampe ≥ ½·holdets kampe (0x4a33df)', () => {
    expect(csAvg(cs, 1, 10)).toBe(9);
    expect(csAvg(cs, 3, 10)).toBe(0);
    expect(csAvg(cs, 9, 10)).toBe(0);
  });
  it('karakter ≥ 9, ikke tabt, rand(5)+2 < kampe, rand(9)·0,1 + snit + 0,5 < turneringssnit', () => {
    const r = seq(0, 0);
    expect(story34Trigger([side(1, [1, 9], [2, 8]), side(1, [3, 10])], [10, 20], cs, 6.8, r.rand)).toEqual([0, 1]);
    // spiller 3 (side 1) har karakter 10, men 1 kamp: rand(5) trækkes stadig, rand(9) ikke
    expect(r.log).toEqual([5, 9, 5]);
  });
  it('tabt kamp eller karakter < 9: ingen træk', () => {
    const r = seq();
    expect(story34Trigger([side(0, [1, 9]), side(1, [2, 8])], [10, 20], cs, 6.8, r.rand)).toBeNull();
    expect(r.log).toEqual([]);
  });
  it('højst én historie pr. kamp; rand(5) trækkes også efter den', () => {
    const big: CmIntlCs = { y: 2002, p: { 1: [5, 50], 2: [5, 50] }, t: {} };
    const r = seq(0, 0, 0);
    expect(story34Trigger([side(2, [1, 10], [2, 10]), side(0)], [10, 20], big, 6.8, r.rand)).toEqual([0, 1]);
    expect(r.log).toEqual([5, 9, 5]);
  });
  it('rand(9) for højt → ingen historie', () => {
    const r = seq(0, 8);
    expect(story34Trigger([side(1, [1, 9]), side(0)], [10, 20], cs, 7.8, r.rand)).toBeNull();   // 0,8 + 7,8 + 0,5 = 9,1 ≥ 9
  });
});
