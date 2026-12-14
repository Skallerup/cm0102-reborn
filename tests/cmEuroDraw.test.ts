// exact-cl 14/12: draw_phase1_groups 0x585290 (cmEuroDraw.cmDrawPhase1Groups) – skygget mod oraklet i scripts/vt14-shadow.ts (22/8-01:
// 109/109 lodtrækningstal, 8 grupper ens). Her originalens regler med en fast talrække: ét hold pr. seedningslag i hver gruppe, landsparrene
// på hver sin tv-dag (A–D / E–H), qsort 0x586f60 (kode, så omdømme) bestemmer lagene, og CL-gruppens kampe (0x6835c0, turnering 326).
import { describe, expect, it } from 'vitest';
import { cmDrawPhase1Groups, type CmPhase1Entry } from '../src/game/cmEuroDraw';
import { cmLeaguePairs } from '../src/game/cmFixtures';

const lcg = (s: number) => (n: number) => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return (s >>> 16) % n; };
// 16 direkte (kode 1) og 16 kvalifikanter (kode 2–4); landene: 0..10, så der er landspar
const list: CmPhase1Entry[] = Array.from({ length: 32 }, (_, i) => ({ club: 100 + i, code: i < 16 ? 1 : 2 + (i % 3), rep: 10000 - 37 * i, nation: i % 11 }));

describe('cmDrawPhase1Groups (0x585290)', () => {
  it('8 grupper à 4, ét hold fra hvert seedningslag (qsort: kode, så omdømme)', () => {
    for (const seed of [1, 2, 3]) {
      let used = 0;
      const r = lcg(seed);
      const G = cmDrawPhase1Groups(list, (n) => { used++; return r(n); })!;
      expect(G).toHaveLength(8);
      const sorted = list.slice().sort((a, b) => a.code - b.code || b.rep - a.rep).map((e) => e.club);
      for (let p = 0; p < 4; p++) expect(G.map((g) => g[p]).sort()).toEqual(sorted.slice(8 * p, 8 * p + 8).sort());
      expect(used).toBeGreaterThanOrEqual(32);
    }
  });
  it('under 32 hold: ingen lodtrækning (fejlboksen 0x5853ba)', () => {
    expect(cmDrawPhase1Groups(list.slice(0, 31), () => 0)).toBeNull();
  });
  it('landspar på hver sin tv-dag: makkeren i den anden halvdel', () => {
    // 2 hold fra land 99 i hvert sit lag, resten unikke lande
    const L = list.map((e, i) => ({ ...e, nation: i === 0 || i === 8 ? 99 : 200 + i }));
    for (const seed of [4, 5, 6]) {
      const G = cmDrawPhase1Groups(L, lcg(seed))!;
      const half = (c: number) => (G.findIndex((g) => g.includes(c)) < 4 ? 0 : 1);
      expect(half(100)).not.toBe(half(108));
    }
  });
});

describe('CL-gruppens kampe (0x6835c0, turnering 326)', () => {
  it('12 kampe, 6 rækker à 2, hver par ude og hjemme, rand(30000) én gang', () => {
    let n30 = 0;
    const ps = cmLeaguePairs({ comp: 326, clubs: [3, 7, 11, 20], year: 2001, legs: 2, rows: 6, flags: 8, b44: 2, seed: 1,
      stadium: () => undefined, near: () => undefined, rand: (n) => { if (n === 30000) n30++; return 0; } });
    expect(n30).toBe(1);
    expect(ps).toHaveLength(12);
    for (let r = 0; r < 6; r++) expect(ps.filter((p) => p.row === r)).toHaveLength(2);
    const key = new Set(ps.map((p) => `${p.home}-${p.away}`));
    expect(key.size).toBe(12);
  });
});
