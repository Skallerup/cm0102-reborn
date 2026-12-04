// Vejrudsættelserne (cmWeather.ts): Weather::check_postponement 0x923630 – koden, MATCH_DAY 0x6b3c10 udsætter på (bit 0).
import { describe, expect, it } from 'vitest';
import { cmCheckPostponement, cmPPAdd, cmPPFixtures } from '../src/game/cmWeather';
import type { Fixture, GameState } from '../src/game/types';

const pack = (b: number[]) => b[0] | (b[1] << 8) | (b[2] << 16) | (b[3] << 24);
// 3.9.60: klub 709 i London (by 1010, område 1 "English Inland", 3.200 pladser, uoverdækket, uden undersoil heating); Arsenal 676 har varme
// byens bytes [b0, nedbør 95 → Downpour (5), b2 3 → vindstille og bånd 1 (frost), byens vind 2 → under 0 °C Heavy Snow (9)]
const game = (bytes: number[], extra: Partial<GameState> = {}) => ({
  dbVersion: '3.9.60', seed: 1, season: 2001, date: '2002-01-09',
  clubs: { 709: { id: 709, league: 'CM10', nation: 60, balance: 0 }, 676: { id: 676, league: 'CM10', nation: 60, balance: 0 } },
  comps: { CM10: { id: 'CM10', type: 'league' }, CUP: { id: 'CUP', type: 'cup' } },
  cmWx: { d: 0, c: { 1010: pack(bytes) } }, ...extra,
}) as unknown as GameState;
const SNOW = [0, 95, 3, 2];
const fx = (over: Partial<Fixture> = {}): Fixture => ({ id: 1, comp: 'CM10', date: '2002-01-09', home: 709, away: 676, round: 1, slot: 1, ...over });
/** rand(n) med faste svar; `asked` = de n'er, der blev trukket */
function seq(...vals: number[]) {
  const asked: number[] = [];
  const r = (n: number) => { asked.push(n); return vals.shift() ?? 1; };
  return Object.assign(r, { asked });
}
const fin = (status: number) => ({ cmFin: { 709: { s166: 10, status } } }) as unknown as Partial<GameState>;

describe('0x923630 Weather::check_postponement', () => {
  it('kraftig sne (9), vindstille, lille stadion: rand(50) = 0 → afbrydes (6), ellers rand(4) ≠ 0 → udsat (5)', () => {
    let r = seq(1, 3);
    expect(cmCheckPostponement(game(SNOW), fx(), r)).toBe(5);
    expect(r.asked).toEqual([50, 4]);
    r = seq(1, 0);
    expect(cmCheckPostponement(game(SNOW), fx(), r)).toBe(0);
    r = seq(0);
    expect(cmCheckPostponement(game(SNOW), fx(), r)).toBe(6);
  });

  it('kun ligakampe i hjemmeholdets division, ikke ved undersoil heating (rand(20) ≠ 0)', () => {
    let r = seq();
    expect(cmCheckPostponement(game(SNOW), fx({ comp: 'CUP' }), r)).toBe(0);
    expect(r.asked).toEqual([]);
    r = seq(7);
    expect(cmCheckPostponement(game(SNOW), fx({ home: 676, away: 709 }), r)).toBe(0);   // Highbury: varme → rand(20) ≠ 0
    expect(r.asked).toEqual([20]);
  });

  it('ikke i sæsonens sidste 60 dage (England slutter dag 144: fra dag 85)', () => {
    const r = seq();
    expect(cmCheckPostponement(game(SNOW, { date: '2002-04-10' }), fx({ date: '2002-04-10' }), r)).toBe(0);
    expect(r.asked).toEqual([]);
  });

  it('aftenkamp med finanspost: lyset først – rand(5000) = 0 → 0x12 (ikke en udsættelse)', () => {
    const r = seq(0);
    expect(cmCheckPostponement(game(SNOW, fin(1)), fx({ slot: 2 }), r)).toBe(0x12);
    expect(r.asked).toEqual([5000]);
  });

  it('kraftig regn (5) ved 1–13 °C: lille amatørklub rand(10), professionel rand(50) → vandlidende bane (9)', () => {
    // b1 95 → 5, b2 70 → bånd 2 (7..13 °C om vinteren), vind 1
    const rain = [0, 95, 70, 0];
    let r = seq(0);
    expect(cmCheckPostponement(game(rain, fin(3)), fx(), r)).toBe(9);
    expect(r.asked).toEqual([10]);
    r = seq(0);
    expect(cmCheckPostponement(game(rain, fin(1)), fx(), r)).toBe(9);
    expect(r.asked).toEqual([50]);
  });
});

describe('MATCH_DAY 0x6b3d2d–0x6b3d43: den udsatte kamps gamle post (+0x43 = 0xfe → "P-P")', () => {
  it('posten står på den oprindelige dato med pp, uden vejr/resultat og med eget (negativt) id; år gamle poster ryddes', () => {
    const g = game(SNOW, { cmPP: [{ ...fx({ id: 9, date: '2000-12-01' }), pp: 1 }] });
    cmPPAdd(g, fx({ wx: [0, 9, -2, 2, 0x20] }), '2002-01-09');
    expect(g.cmPP).toHaveLength(1);
    const p = g.cmPP![0];
    expect(p).toMatchObject({ pp: 1, date: '2002-01-09', home: 709, away: 676, comp: 'CM10' });
    expect(p.id).toBeLessThan(0);
    expect(p.wx).toBeUndefined();
    expect(cmPPFixtures(g, (x) => x.home === 709)).toHaveLength(1);
    expect(cmPPFixtures(g, (x) => x.comp === 'CUP')).toHaveLength(0);
  });
});
