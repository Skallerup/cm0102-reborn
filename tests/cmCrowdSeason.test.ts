import { describe, expect, it } from 'vitest';
import { crowdRowUpdate, crowdWeight, type CrowdLeague } from '../src/game/cmCrowdSeason';

// oraklet frø 1 (daysnap s1-3.9.60-e1), billederne 20/6 og 21/6-02: club +0x73 før/efter 0x5d6280
const prem: CrowdLeague = { R: 18, up: null, down: 12, downHasDown: true, w: 1, autoPromo: false, relegation: true, be: 0, bf: 0, c1: 3, teams: 20 };
const div1: CrowdLeague = { R: 12, up: 18, down: 8, downHasDown: true, w: 1, autoPromo: true, relegation: true, be: 2, bf: 4, c1: 3, teams: 24 };

describe('0x5d6280 tilskuersnittet ved sæsonskiftet', () => {
  it('mester i øverste række: +200·(R + d), ingen tilfældighed (Arsenal 48050 → 52250)', () => {
    const r = crowdRowUpdate(prem, { avg: 48050, min: 22000, max: 70000, rep: 9335, b6d: true, x72: 3, pos: 1, home: 19, att: 722996 }, () => { throw new Error('rand'); });
    expect(r).toEqual([52250, 22000, 70000]);
  });
  it('midterplads: rand(R·d·k) og hjemmekampenes snit (Barnsley 13000 → 14256, Watford 15000 → 15400)', () => {
    const asked: number[] = [];
    const b = crowdRowUpdate(div1, { avg: 13000, min: 3000, max: 20000, rep: 4851, b6d: true, x72: 11, pos: 5, home: 24, att: 439529 }, (n) => { asked.push(n); return 242; });
    expect(asked).toEqual([840]);                                        // d = 7, k = 10 (club +0x6d)
    expect(b[0]).toBe(14256);
    const w = crowdRowUpdate(div1, { avg: 15000, min: 10000, max: 25000, rep: 4707, b6d: true, x72: 4, pos: 9, home: 23, att: 392844 }, (n) => { asked.push(n); return -20; });
    expect(asked[1]).toBe(-240);                                         // d = −4, omdømme ≤ 500R → k = 5
    expect(w[0]).toBe(15400);
  });
  it('landenes vægt', () => {
    expect(crowdWeight('England')).toBe(1);
    expect(crowdWeight('Scotland')).toBe(0.5);
    expect(crowdWeight('Wales')).toBe(0.1);
  });
});
