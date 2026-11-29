// Originalens rand(n) 0x90cfc0 (rng.ts rand90cfc0): x = forskydning (0..32767) + puljeord (0..65534), rand(n) = x idiv n.
// Små værdier af rand(50000) er ~0,78 × så hyppige som ved ligefordeling; ét træk pr. kald for |n| ≤ 0xffff, intet for n = 0.
import { describe, expect, it } from 'vitest';
import { Rng, rand90cfc0, rand90cfc0Of } from '../src/game/rng';
import { cmRand } from '../src/game/cmPlayerData';
import { makeRand } from '../src/game/playerInit';

describe('rand90cfc0', () => {
  it('små værdier af rand(50000) ~0,78 × ligefordelt (som oraklets 0,77–0,80)', () => {
    const g = new Rng(12345), rr = rand90cfc0Of(() => g.next());
    const N = 400000; let lo = 0;
    for (let i = 0; i < N; i++) if (rr(50000) < 2500) lo++;
    const rel = lo / N / (2500 / 50000);
    expect(rel).toBeGreaterThan(0.74);
    expect(rel).toBeLessThan(0.82);
    expect(rr(0)).toBe(0);
  });
  it('små n er næsten ligefordelt, område og fortegn', () => {
    const g = new Rng(3), rr = rand90cfc0Of(() => g.next());
    const c = [0, 0, 0, 0];
    for (let i = 0; i < 40000; i++) { c[rr(4)]++; const w = rr(-7); expect(w).toBeLessThanOrEqual(0); expect(w).toBeGreaterThan(-7); }
    for (const k of c) expect(Math.abs(k / 10000 - 1)).toBeLessThan(0.05);
  });
  it('antallet af træk: ét pr. kald for 1 ≤ |n| ≤ 0xffff, intet for n = 0', () => {
    let draws = 0;
    const rr = rand90cfc0(() => { draws++; return Math.imul(draws, 2654435761) >>> 0; });
    for (const n of [1, 2, 100, 50000, 65535, -3, -65535]) rr(n);
    expect(draws).toBe(7);
    rr(0); expect(draws).toBe(7);
    rr(100000); expect(draws).toBe(9);   // 0x90d02d: originalens indre rand(trunc(10n/65535))
    const g = new Rng(9), m = makeRand(() => g.next()), g2 = new Rng(9);
    for (let i = 0; i < 100; i++) m(1000);
    for (let i = 0; i < 100; i++) g2.next();
    expect(g.state).toBe(g2.state);
    const c = cmRand(1, 2, 3);
    for (let i = 0; i < 1000; i++) { const v = c(37); expect(v >= 0 && v < 37).toBe(true); }
  });
});
