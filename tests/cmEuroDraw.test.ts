// exact-cl 14/12: draw_phase1_groups 0x585290 (cmEuroDraw.cmDrawPhase1Groups) – skygget mod oraklet i scripts/vt14-shadow.ts (22/8-01:
// 109/109 lodtrækningstal, 8 grupper ens). Her originalens regler med en fast talrække: ét hold pr. seedningslag i hver gruppe, landsparrene
// på hver sin tv-dag (A–D / E–H), qsort 0x586f60 (kode, så omdømme) bestemmer lagene, og CL-gruppens kampe (0x6835c0, turnering 326).
import { describe, expect, it } from 'vitest';
import { cmCupTree, cmMapFixtureTree, cmDrawPhase1Groups, cmDrawPhase2Groups, cmDrawQuarterFinals, type CmPhase1Entry, type CmPhase2Entry } from '../src/game/cmEuroDraw';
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

// exact-cl3 14/12: draw_phase2_groups 0x585ab0 og draw_quarter_finals 0x586330 – skygget mod oraklet i scripts/vt14-shadow.ts (7/11-01:
// 320 lodtrækningstal = 2 forsøg à 16 × 5 byt, 4 grupper ens; 13/3-02: 13 rand(4), listen ens)
describe('cmDrawPhase2Groups (0x585ab0)', () => {
  // gruppe gi: vinder 200 + 2gi, toer 201 + 2gi; landene: 8 forskellige for vinderne, toerne deler land med vinderen to grupper fremme
  const L2: CmPhase2Entry[] = Array.from({ length: 16 }, (_, i) => ({ club: 200 + i, group: i >> 1, place: i & 1, nation: i & 1 ? ((i >> 1) + 2) % 8 : i >> 1, nationRep: 1000 + i }));
  it('4 grupper à 2 vindere (plads 0–1) og 2 toere (plads 2–3), aldrig samme 1.-gruppe eller land', () => {
    for (const seed of [1, 2, 3]) {
      let used = 0;
      const r = lcg(seed);
      const G = cmDrawPhase2Groups(L2, (n) => { used++; return r(n); });
      expect(G.flat().sort()).toEqual(L2.map((e) => e.club).sort());
      for (const grp of G) {
        expect(grp.slice(0, 2).every((x) => (x - 200) % 2 === 0)).toBe(true);
        expect(grp.slice(2).every((x) => (x - 200) % 2 === 1)).toBe(true);
        const es = grp.map((x) => L2[x - 200]);
        expect(new Set(es.map((e) => e.group)).size).toBe(4);
        expect(new Set(es.map((e) => e.nation)).size).toBe(4);
      }
      expect(used % 160).toBe(0);   // 16 hold × 5 byt × 2 træk pr. forsøg
    }
  });
  it('umulig fordeling: 21 forsøg, så de første ledige pladser', () => {
    const same = L2.map((e) => ({ ...e, nation: 1 }));
    let used = 0;
    const G = cmDrawPhase2Groups(same, () => { used++; return 0; });
    expect(used).toBe(21 * 160);
    expect(G.flat().filter((x) => x >= 0).sort()).toEqual(same.map((e) => e.club).sort());
  });
});

describe('cmDrawQuarterFinals (0x586330)', () => {
  it('listen [a.1, b.2, a.2, b.1, c.1, d.2, c.2, d.1] – fire forskellige grupper', () => {
    const T = [[1, 2, 3, 4], [11, 12, 13, 14], [21, 22, 23, 24], [31, 32, 33, 34]];
    const seq = [1, 1, 0, 2, 2, 1, 3];   // a = 1, b = 0 (efter et gentræk), c = 2, d = 3 (efter to)
    let k = 0;
    expect(cmDrawQuarterFinals(T, () => seq[k++])).toEqual([11, 2, 12, 1, 21, 32, 22, 31]);
    expect(k).toBe(7);
  });
});

// exact-cltree 14/12: kamptræet 0x5241e0 – oraklet 13/3-02 (ph-6b4360-cl2-snap, vt14-shadow): rand(2) 1,0,0,0 og rand(1) 0,0 →
// QF0 → SF1 a, QF1 → SF0 a, QF2 → SF0 b, QF3 → SF1 b; SF0 → F a, SF1 → F b
describe('cmCupTree (0x5241e0)', () => {
  const s = (l: { round: number; tie: number; a: boolean }) => `${l.round}:${l.tie}${l.a ? 'a' : 'b'}`;
  it('Champions League 13/3-02 som oraklet', () => {
    const seq = [1, 0, 0, 0, 0, 0], ns: number[] = [];
    let k = 0;
    const t = cmCupTree([4, 2, 1], [true, false, false], (n) => { ns.push(n); return seq[k++]; });
    expect(ns).toEqual([2, 2, 2, 2, 1, 1]);
    expect(t[0].map(s)).toEqual(['1:1a', '1:0a', '1:0b', '1:1b']);
    expect(t[1].map(s)).toEqual(['2:0a', '2:0b']);
  });
  it('fast parring (0x200): t / 2 uden rand', () => {
    const t = cmCupTree([4, 2, 1], [false, true, true], () => { throw new Error('rand'); });
    expect(t[0].map(s)).toEqual(['1:0a', '1:0b', '1:1a', '1:1b']);
  });
});

describe('cmMapFixtureTree (0x518790)', () => {
  const s = (l: { round: number; tie: number; a: boolean }) => `${l.round}:${l.tie}${l.a ? 'a' : 'b'}`;
  it('Afrikamesterskabet (0x303/0x203): t / 2 og rand(2) for siden pr. hold', () => {
    const ns: number[] = [], seq = [1, 1, 0, 1, 1, 1];
    let k = 0;
    const t = cmMapFixtureTree([4, 2, 1], [0x303, 0x303, 0x203], (n) => { ns.push(n); return seq[k++]; });
    expect(ns).toEqual([2, 2, 2, 2, 2, 2]);
    expect(t[0].map(s)).toEqual(['1:0a', '1:0b', '1:1b', '1:1a']);
    expect(t[1].map(s)).toEqual(['2:0a', '2:0b']);
  });
  it('Copa América (0x103/3): rand(kampe) og rand(2); optaget kamp → næste med ny rand(2)', () => {
    const ns: number[] = [];
    // QF 0 → SF 0 a; QF 1 → SF 1 b; QF 2 → SF 0 b (a optaget); QF 3 → SF 0 fuld → SF 1 a (ny rand(2)); SF → finale rand(1)
    const seq = [0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1];
    let k = 0;
    const t = cmMapFixtureTree([4, 2, 1], [0x103, 0x103, 3], (n) => { ns.push(n); return seq[k++]; });
    expect(t[0].map(s)).toEqual(['1:0a', '1:1b', '1:0b', '1:1a']);
    expect(t[1].map(s)).toEqual(['2:0b', '2:0a']);
    expect(ns).toEqual([2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 1, 2]);
  });
});
