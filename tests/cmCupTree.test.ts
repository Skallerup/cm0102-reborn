// map_fixture_tree 0x518790 for de hjemlige pokaler (Cup_Stage 0x522e00 arg 11 = 0): fast parring for runder med +0x0d & 0x200 (Liga Cup R4/QF/SF)
// – competitions.ts cmTreePairs over cmEuroDraw.cmMapFixtureTree
import { describe, expect, it } from 'vitest';
import { cmTreePairs } from '../src/game/competitions';
import { CM_CUP_TABLES } from '../src/game/data/cmCupTables';

// mulberry32
const lcg = (seed: number) => { let a = seed >>> 0; return (n: number) => {
  a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return (((t ^ (t >>> 14)) >>> 0) % n); }; };

describe('cmTreePairs (0x518790)', () => {
  const ties = [28, 32, 16, 8, 4, 2, 1], flags = [0x403, 0x403, 3, 0x203, 0x203, 0x4200, 3];
  it('0x200: forrige rundes kamp 2k og 2k+1 → kamp k, siden efter rand(2)', () => {
    const pool = Array.from({ length: 16 }, (_, i) => 100 + i);
    for (const s of [1, 2, 3]) {
      const pairs = cmTreePairs(pool, 4, ties, flags, lcg(s));
      expect(pairs.map((p) => [...p].sort((a, b) => a - b))).toEqual(Array.from({ length: 8 }, (_, k) => [100 + 2 * k, 101 + 2 * k]));
    }
    // hjemmebanen følger rand(2) – ikke altid den første kamps vinder
    const homeFirst = [1, 2, 3, 4, 5, 6].flatMap((s) => cmTreePairs(pool, 4, ties, flags, lcg(s)).map(([a]) => (a - 100) % 2 === 0));
    expect(homeFirst).toContain(true);
    expect(homeFirst).toContain(false);
  });
  it('kvart- og semifinale (0x203/0x4200) ligeså; alle Liga Cup-tabeller giver et fuldt træ', () => {
    expect(cmTreePairs([1, 2, 3, 4], 6, ties, flags, lcg(9)).map((p) => [...p].sort())).toEqual([[1, 2], [3, 4]]);
    const byes = Object.values((CM_CUP_TABLES.ENG_LC as { byes?: Record<string, [number, number, number, number][]> } | undefined)?.byes ?? {});
    expect(byes.length).toBeGreaterThan(0);
    // tabeller med negative nye hold (≥ 13 i Europa) kan ikke forekomme – deres træ når runden efter (0x518fb1, ikke porteret)
    for (const b of byes.filter((v) => v.every((x) => x[2] < 0x8000))) {
      const t = b.map((x) => x[1]);
      for (let r = 2; r <= t.length; r++) {
        const pool = Array.from({ length: t[r - 2] }, (_, i) => i);
        if (pool.length !== 2 * t[r - 1]) continue;
        expect(cmTreePairs(pool, r, t, flags, lcg(r)).flat().sort((x, y) => x - y)).toEqual(pool);
      }
    }
  });
});
