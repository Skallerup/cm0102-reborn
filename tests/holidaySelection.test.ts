// Ferien med "Use current team selection when possible" (kj838383 punkt 67): pick_team 0x6dbc50 sætter flag 0x400000 for menneskets klub
// på ferie (0x6dd31e), 0x6e2000 henter listen HUMAN_MANAGER +0x9b28 (0x5fed50), og 0x6e2f20 giver bonussen 0x6e615f–0x6e62c9 (roleScore.ts
// listBonus): stor for de 11, lille for SB1–SB5, og den falder hurtigt med konditionen – en træt starter kan skiftes ud, en frisk beholdes.
import { describe, expect, it } from 'vitest';
import { roleScore, type HolidayPick, type RoleInput } from '../src/game/engine/grid/roleScore';

function input(id: number, o: { cond?: number; ability?: number; lo?: number; list?: HolidayPick[]; flags?: number; load?: number } = {}): RoleInput {
  const rec = new Array(0x46).fill(10);
  rec[0x15] = 20; rec[0x19] = 20;                                       // naturlig angriber, central
  rec[0xb] = (o.ability ?? 5000) & 0xff; rec[0xc] = (o.ability ?? 5000) >> 8;   // nuværende omdømme (flag 0x40)
  const day = { day: 200, year: 2001 };
  return {
    id, age: 26, atClub: true, joined: { day: 0, year: 1999 }, rec, pos: 0x40, att: 0x40, lo: o.lo ?? 0, hi: 0, tb: 0, tf: 0,
    flags: o.flags ?? 0x40, mgrJoined: null, today: day, yearAgo: { day: 200, year: 2000 }, captain: false, setPiece: 0,
    data: { contract: null, condition: o.cond ?? 10000, load: () => o.load ?? 0, injury: () => null, form: () => 33, repSeen: 0, judge: () => 100,
      contractClubIsOwn: () => true, avg: (_c, _k, d) => d, leagueAvg: 6.8, sameNation: true, history: () => null },
    ...(o.list ? { list: o.list } : {}),
  };
}
const P = (id: number) => roleScore(input(id, { flags: 0x800 }));       // combineScore(P, Q, 0x800) = P
const empty = () => ({ id: -1, pos: -1 });
const list: HolidayPick[] = [{ id: 1, pos: 0x40 }, ...Array.from({ length: 10 }, empty), { id: 2, pos: -1 }, ...Array.from({ length: 4 }, empty)];
/** 0x6e6243: m = c (≥ 9500), c²/10⁴ (≥ 8750), c³/10⁸ → ftol((0,0002·m − 1)·v) */
const keep = (c: number, v: number) => { const m = c >= 9500 ? c : c >= 8750 ? (c * c) / 1e4 : (c * c * c) / 1e8; return Math.trunc((m * 0.0002 - 1) * v); };

describe('0x6e2f20 arg15 (ferieudtagelsen)', () => {
  it('de 11: max(200·P, 10000) + 40000 ved fuld kondition, SB1–SB5: 200·P, andre intet', () => {
    const v11 = Math.max(200 * P(1), 10000) + 40000, vb = Math.max(200 * P(2), 0);
    expect(roleScore(input(1, { list })) - roleScore(input(1))).toBe(v11);
    expect(roleScore(input(2, { list })) - roleScore(input(2))).toBe(vb);
    expect(roleScore(input(3, { list }))).toBe(roleScore(input(3)));
  });
  it('bonussen falder med konditionen – med Pressing kvadreres den først (forumets 99 % ≈ 96 %, 98 % ≈ 92 %, 97 % ≈ 77 %)', () => {
    const v11 = Math.max(200 * P(1), 10000) + 40000;
    for (const [cond, frac] of [[9900, 0.96], [9800, 0.92], [9700, 0.77]]) {
      const c = Math.trunc(cond * 0.0001 * cond);
      const d = roleScore(input(1, { list, cond, lo: 0x8000 })) - roleScore(input(1, { cond, lo: 0x8000 }));
      expect(d).toBe(keep(c, v11));
      expect(Math.abs(d / v11 - frac)).toBeLessThan(0.01);
    }
  });
  it('en træt starter skiftes ud af en frisk SB-spiller, en frisk starter beholdes', () => {
    // starteren (id 1) er klart bedre end SB1-spilleren (CA-agtigt 148 mod 114) (id 2)
    const strong = { ability: 7400 }, weak = { ability: 5700 };
    const fresh = roleScore(input(1, { ...strong, list })), sub = roleScore(input(2, { ...weak, list }));
    expect(fresh).toBeGreaterThan(sub);
    // træt: belastningen 1248 (> 1000 → c += 500 − 1248) og Pressing → kun ~25 % af bonussen tilbage (forumets eksempel), og SB1-spilleren tager pladsen
    const tired = roleScore(input(1, { ...strong, list, lo: 0x8000, load: 1248 }));
    const v11 = Math.max(200 * P(1), 10000) + 40000;
    expect(tired - roleScore(input(1, { ...strong, lo: 0x8000, load: 1248 }))).toBe(keep(Math.trunc(9252 * 0.0001 * 9252), v11));
    expect(tired).toBeLessThan(sub);
    expect(roleScore(input(1, { ...strong, lo: 0x8000, load: 1248 }))).toBeGreaterThan(roleScore(input(2, weak)));   // uden listen var han stadig bedst
    // uden listen (computerens udtagelse) er værdierne de gamle
    expect(roleScore(input(1, strong))).toBe(roleScore({ ...input(1, strong), list: null }));
  });
});
