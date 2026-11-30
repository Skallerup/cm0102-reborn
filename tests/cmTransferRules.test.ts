// FIFA's nye transferregler (CM 01/02 0x5cdb2c/0x82cd83, nyheden 0xfc1 0x58a900, skærmen 0x77b850 – src/game/cmTransferRules.ts)
import { afterEach, describe, expect, it } from 'vitest';
import { FIFA_NEWS, FIFA_RUMOUR_DATE, cmMaxContractYears, cmTransferRulesDay } from '../src/game/cmTransferRules';
import { expUpOff } from '../src/game/cmContractScreen';
import { setGame } from '../src/game/state';
import { en } from '../src/i18n/en';
import type { GameState } from '../src/game/types';

function mini(date: string, cmFifa?: 0 | 1) {
  const g = {
    season: 2001, date, draft: false, options: { mode: 'authentic' }, offers: [], news: [], fixtures: {}, comps: {}, leagues: {}, jobOffers: [],
    nations: [], players: {}, staff: {}, clubs: {}, manager: { name: 'M' }, nextId: { news: 1 }, ...(cmFifa !== undefined ? { cmFifa } : {}),
  } as unknown as GameState;
  setGame(g);
  return g;
}
const days = (g: GameState, from: string, to: string) => {
  for (let d = Date.parse(from); d <= Date.parse(to); d += 864e5) { g.date = new Date(d).toISOString().slice(0, 10); cmTransferRulesDay(g); }
};

afterEach(() => setGame(null));

describe('FIFA announce transfer system change (0x5cdb2c)', () => {
  it('"Clubs desperate to renew contracts" 31/8 − 25 dage = 6/8-2001, "FIFA announce" 1/9-2001 – kun én gang', () => {
    expect(FIFA_RUMOUR_DATE).toBe('2001-08-06');
    const g = mini('2001-07-14', 0);
    days(g, '2001-07-14', '2001-12-31');
    const got = g.news.map((n) => [n.date, n.key]).reverse();
    expect(got).toEqual([['2001-08-06', FIFA_NEWS.rumour], ['2001-09-01', FIFA_NEWS.announce]]);
    expect(g.cmFifa).toBe(1);
  });
  it('[0xa83608] = 10 før 1/9-2001 og 5 efter (største kontraktlængde) – ældre spil uden kontakten beholder 10', () => {
    expect(cmMaxContractYears({ date: '2001-08-31', cmFifa: 0 })).toBe(10);
    expect(cmMaxContractYears({ date: '2001-09-01', cmFifa: 1 })).toBe(5);
    expect(cmMaxContractYears({ date: '2002-03-01' })).toBe(10);
    // Offer Contract: + er grå, når året − [0xa83608] ≥ i år
    expect(expUpOff([2006, 5], [2001, 9], 5)).toBe(true);
    expect(expUpOff([2006, 5], [2001, 9])).toBe(false);
  });
  it('et spil, der starter efter 31/8-2001 (2026/27), får nyheden fra start (Setup 0x82cd83)', () => {
    const g = mini('2026-07-01', 0);
    cmTransferRulesDay(g);
    cmTransferRulesDay(g);
    expect(g.news.map((n) => n.key)).toEqual([FIFA_NEWS.announce]);
  });
  it('ældre spil (uden kontakten) får ingen nyheder midt i spillet', () => {
    const g = mini('2001-08-01');
    days(g, '2001-08-01', '2001-09-10');
    expect(g.news).toEqual([]);
  });
  it('teksterne er exe-strengene (0x9c7034/0x9c71b4, 0xa653fc, 0xa64b24)', () => {
    expect(en['cmfifa.announce']).toBe('FIFA announce transfer system change');
    expect(en['cmfifa.announce.body']).toMatch(/^FIFA have announced that due to legal difficulties/);
    expect(en['cmfifa.current']).toBe('Current Transfer Regulations');
    expect(en['cmfifa.windows']).toMatch(/Mid-season : 15th December - 15th January$/);
    for (const k of ['tab.overview', 'tab.windows', 'tab.young', 'tab.protection', 'details', 'ov.current', 'ov.proposed', 'young', 'protection']) expect(en[`cmfifa.${k}`]).toBeTruthy();
  });
});
