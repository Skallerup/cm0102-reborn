// Ligaernes statusnyhed som originalen (src/game/cmLeagueNews.ts): League::update_table_positions 0x684cd0 sætter en ny status → 0x686670 nyhed
// type 0xc; teksten ligaens vt+0x48 (England 0x5785b0 → 0x48c6d0). Udsendelsen: 5 mester → landet (øverste liga) / divisionen, 0 oprykning →
// divisionen + den over, 1/2 play-off → divisionen, 3 nedrykning → divisionen + den under.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { updateTablePositions } from '../src/game/cmBoardGame';
import type { CmBoardState } from '../src/game/cmBoard';
import { newsBody, newsTitle } from '../src/ui/screens/common';
import { en } from '../src/i18n/en';

describe('ligaernes status 5/0/1/3 (0x684cd0 → 0x686670 → 0x48c6d0)', { timeout: 300_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  it('nyhederne kommer den dag, placeringen er matematisk afgjort – til divisionens/landets managere', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const lid = (name: string) => Object.keys(g.leagues).find((k) => g.leagues[k].name === name)!;
    const prem = lid('English Premier Division'), first = lid('English First Division');
    (g.cmRecSt ??= {})[prem] = 1; g.cmRecSt[first] = 1;
    const st = {} as CmBoardState;
    const news = (k: string) => g.news.filter((n) => n.key === k);
    // Premier: alle har spillet 37 af 38 kampe; nr. 1 er 4 point foran, de tre nederste 4 point bag nr. 17
    const pt = g.comps[prem].table;
    pt.forEach((r, i) => Object.assign(r, { p: 37, pts: i === 0 ? 90 : i < 17 ? 80 - i : 40 - i }));
    const champ = pt[0].club, down = pt.slice(17).map((r) => r.club);
    const b5 = news('cmlg.s5').length, b3 = news('cmlg.s3').length;
    updateTablePositions(g, st, prem);
    expect(news('cmlg.s5').length).toBe(b5 + 1);
    const n5 = news('cmlg.s5').at(-1)!;
    expect(newsTitle(n5)).toBe(`${g.clubs[champ].short} win Premier Division`);
    expect(newsBody(n5)).toMatch(new RegExp(`^${g.clubs[champ].short} have won the .+ championship\\.$`));
    expect(news('cmlg.s3').length).toBe(b3 + 3);
    expect(news('cmlg.s3').slice(-3).map((n) => n.params.club).sort()).toEqual(down.map((c) => g.clubs[c].short).sort());
    expect(newsBody(news('cmlg.s3').at(-1)!)).toMatch(/ have been relegated from the .+\.$/);
    // samme status igen → ingen ny nyhed
    updateTablePositions(g, st, prem);
    expect(news('cmlg.s5').length).toBe(b5 + 1);
    // First Division (2 op, 4 play-off): oprykning sendes også til divisionen over (Premier – Arsenal), play-off kun til divisionen
    const ft = g.comps[first].table;
    ft.forEach((r, i) => Object.assign(r, { p: 45, pts: i < 2 ? 100 - i : i < 6 ? 90 - i : 60 - i }));
    const b0 = news('cmlg.s0').length, b1 = news('cmlg.s1').length, bf5 = news('cmlg.s5').length;
    updateTablePositions(g, st, first);
    // nr. 1 er ikke sikker på mesterskabet (nr. 2 kan nå 99 + 3 = 102 > 100), men på oprykning
    expect(news('cmlg.s0').length).toBe(b0 + 2);
    expect(newsTitle(news('cmlg.s0').at(-1)!)).toMatch(/ win promotion$/);
    expect(newsBody(news('cmlg.s0').at(-1)!)).toMatch(/ have won promotion from the .+\.$/);
    expect(news('cmlg.s1').length).toBe(b1);                // Arsenal er ikke i First Division
    expect(news('cmlg.s5').length).toBe(bf5);
    // en First Division-manager får play-off-nyhederne
    const st2 = {} as CmBoardState;
    g.userClub = ft[10].club;
    updateTablePositions(g, st2, first);
    expect(news('cmlg.s1').length).toBe(b1 + 4);
    expect(newsTitle(news('cmlg.s1').at(-1)!)).toMatch(/ reach playoffs$/);
    expect(newsBody(news('cmlg.s1').at(-1)!)).toMatch(/ have achieved a playoff place in the .+\.$/);
  });
  it('exe-strengene (K3)', () => {
    expect(en['cmlg.s5']).toBe('{club} win {compS}');
    expect(en['cmlg.b.98acec']).toBe('{club} have won the {comp} championship.');
    expect(en['cmlg.s3']).toBe('{club} relegated');
    expect(en['cmlg.b.99b540']).toBe('{club} have been relegated from the {comp}.');
  });
});
