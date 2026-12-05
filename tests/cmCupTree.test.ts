// map_fixture_tree 0x518790 (0x518fb1–0x5190f6): fast parring for runder med +0x0d & 0x200 (Liga Cup R4/QF/SF) – competitions.ts cmTreePairs
import { describe, expect, it } from 'vitest';
import { cmTreePairs } from '../src/game/competitions';

describe('cmTreePairs (0x518790)', () => {
  it('rand(ties) → side a, så side b, ellers næste kamp rundt', () => {
    const seq = [1, 1, 1, 0];
    const pairs = cmTreePairs([10, 11, 12, 13], 2, () => seq.shift()!);
    // 10 → kamp 1 a, 11 → kamp 1 b, 12 → kamp 1 fuld → kamp 0 a, 13 → kamp 0 b
    expect(pairs).toEqual([[12, 13], [10, 11]]);
  });
  it('alle hold placeres én gang', () => {
    let x = 7;
    const pool = Array.from({ length: 16 }, (_, i) => i);
    const pairs = cmTreePairs(pool, 8, (n) => { x = (x * 1103515245 + 12345) >>> 0; return x % n; });
    expect(pairs.flat().sort((a, b) => a - b)).toEqual(pool);
  });
});
