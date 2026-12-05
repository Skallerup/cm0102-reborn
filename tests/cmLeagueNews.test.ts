// Ligaernes statusnyhed som originalen (src/game/cmLeagueNews.ts): League::update_table_positions 0x684cd0 sætter en ny status → 0x686670 nyhed
// type 0xc; teksten ligaens vt+0x48 (England 0x5785b0 → 0x48c6d0). Udsendelsen: 5 mester → landet (øverste liga) / divisionen, 0 oprykning →
// divisionen + den over, 1/2 play-off → divisionen, 3 nedrykning → divisionen + den under.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { updateTablePositions } from '../src/game/cmBoardGame';
import { cmLeagueNewsOn, cmLeagueStatusNews } from '../src/game/cmLeagueNews';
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
  it('news-league2: Italien A-klassen (0x641dc0 → 0x686940, 0x48c6d0) og Skotlands Premier (0x7f3080 status 1)', () => {
    const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
    const ita = nat('Italy'), sco = nat('Scotland'), spa = nat('Spain');
    createGame(world, { managerName: 'T', managerNation: ita, clubId: world.clubs.find((c) => c[1] === 'Lazio')![0], activeNations: [ita, sco, spa], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const lid = (name: string) => Object.keys(g.leagues).find((k) => g.leagues[k].name === name)!;
    const sa = lid('Italian Serie A'), spl = lid('Scottish Premier Division');
    (g.cmRecSt ??= {})[sa] = 1; g.cmRecSt[spl] = 1;
    expect(cmLeagueNewsOn(g, sa)).toBe(true);
    const news = (k: string) => g.news.filter((n) => n.key === k);
    // nedrykningszonen +0xc1: Serie A 0x641640 = 4 (cmCalendar.ts CM_ZONE_RULES), Primera = databasens 3 – de k nederste er afgjort
    for (const [name, ln, k] of [['Italian Serie A', sa, 4], ['Spanish First Division', lid('Spanish First Division'), 3]] as const) {
      g.cmRecSt[ln] = 1;
      expect(cmLeagueNewsOn(g, ln)).toBe(true);
      const t = g.comps[ln].table, n = t.length;
      t.forEach((r, i) => Object.assign(r, { p: (n - 1) * 2 - 1, pts: i === 0 ? 100 : i < n - k ? 80 - i : 20 - i }));
      const down = t.slice(n - k).map((r) => g.clubs[r.club].short).sort();
      g.userClub = t[5].club;
      const b5 = news('cmlg.s5').length, b3 = news('cmlg.s3').length;
      updateTablePositions(g, {} as CmBoardState, ln);
      expect(news('cmlg.s5').length, name).toBe(b5 + 1);
      expect(newsBody(news('cmlg.s5').at(-1)!)).toMatch(/ have won the .+ championship\.$/);
      expect(news('cmlg.s3').length, name).toBe(b3 + k);
      const got = news('cmlg.s3').filter((x) => x.params.fc === g.comps[ln].name || x.params.fc === ln);
      expect(got.map((x) => x.params.club).sort(), name).toEqual(down);
      expect(newsBody(got[0])).toMatch(/ have been relegated from the .+\.$/);
    }
    // Skotland: status 1 → 0x7f3080 formaterer 0x9b549c/0x9b54d0 kun i 0xde1f64 (ingen 0x4ae660) → tom tekst → ingen nyhed, heller ikke i divisionen
    const club = g.comps[spl].clubs[0];
    g.userClub = club;
    const bAll = g.news.length;
    cmLeagueStatusNews(g, spl, club, 1);
    expect(g.news.length).toBe(bAll);
    const b3 = news('cmlg.s3').filter((x) => x.params.club === g.clubs[club].short).length;
    cmLeagueStatusNews(g, spl, club, 3);
    expect(news('cmlg.s3').filter((x) => x.params.club === g.clubs[club].short).length).toBe(b3 + 1);
  });
  it('news-league2: Polen 0x7ca320 – hovedligaen skriver aldrig tekst i tekstobjektet → ingen statusnyheder og ingen opfundne', () => {
    const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
    const pol = nat('Poland');
    createGame(world, { managerName: 'T', managerNation: pol, clubId: world.clubs.find((c) => c[1] === 'Legia Warszawa')![0], activeNations: [pol], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const pl = Object.keys(g.leagues).find((k) => g.leagues[k].name === 'Polish First Division')!;
    (g.cmRecSt ??= {})[pl] = 1;
    expect(cmLeagueNewsOn(g, pl)).toBe(true);
    g.userClub = g.comps[pl].clubs[0];
    const b = g.news.length;
    for (const s of [5, 0, 1, 2, 3]) cmLeagueStatusNews(g, pl, g.userClub, s);
    expect(g.news.length).toBe(b);
  });
  it('news-league2: Skotland First 0x7ef7c0, Holland First 0x5f7110 og Norge First 0x791270 → 0x48c6d0; zonerne fra vt+0x8c', () => {
    const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
    const sco = nat('Scotland'), hol = nat('Holland'), nor = nat('Norway');
    createGame(world, { managerName: 'T', managerNation: sco, clubId: world.clubs.find((c) => /Celtic/.test(String(c[1])))![0], activeNations: [sco, hol, nor], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const lid = (name: string) => Object.keys(g.leagues).find((k) => g.leagues[k].name === name)!;
    for (const name of ['Scottish First Division', 'Dutch First Division', 'Norwegian First Division']) {
      const ln = lid(name);
      (g.cmRecSt ??= {})[ln] = 1;
      expect(cmLeagueNewsOn(g, ln), name).toBe(true);
    }
    // Skotland (år ≠ 1999): Premier +0xc1 = 1 (0x7f2970), First +0xbe = 1 / +0xc1 = 2 (0x7eee50), Second 2/2 (0x7f3f80), Third +0xbe = 2 (0x7f4f20)
    const r = (name: string) => g.customRules![lid(name)];
    expect(r('Scottish Premier Division').relegated).toBe(1);
    expect([r('Scottish First Division').promoted, r('Scottish First Division').relegated]).toEqual([1, 2]);
    expect([r('Scottish Second Division').promoted, r('Scottish Second Division').relegated]).toEqual([2, 2]);
    expect(r('Scottish Third Division').promoted).toBe(2);
    // First Division (manager i divisionen): nr. 1 er mester (status 5 – den eneste oprykningsplads), de to nederste rykker ned (+0xc1 = 2)
    const fl = lid('Scottish First Division'), t = g.comps[fl].table, n = t.length;
    t.forEach((x, i) => Object.assign(x, { p: (n - 1) * 4 - 1, pts: i === 0 ? 100 : i < n - 2 ? 80 - i : 20 - i }));
    g.userClub = t[4].club;
    const cnt = (k: string) => g.news.filter((x) => x.key === k).length;
    const b5 = cnt('cmlg.s5'), b0 = cnt('cmlg.s0'), b3 = cnt('cmlg.s3');
    updateTablePositions(g, {} as CmBoardState, fl);
    expect(cnt('cmlg.s5')).toBe(b5 + 1);
    expect(newsTitle(g.news.filter((x) => x.key === 'cmlg.s5').at(-1)!)).toBe(`${g.clubs[t[0].club].short} win First Division`);
    expect(cnt('cmlg.s0')).toBe(b0);
    expect(cnt('cmlg.s3')).toBe(b3 + 2);
  });
  it('news-league2: Argentina 0x406aa0/0x408ec0, Brasilien 0x42ac70, Japan 0x6640a0, Korea 0x66ae70 → 0x48c6d0; Australien 0x411a30/USA 0x908360 kun status 6', () => {
    const nat = (n: string) => world.nations.findIndex((x) => x.name === n);
    const arg = nat('Argentina');
    const ids = ['Brazil', 'Japan', 'South Korea', 'Australia', 'United States'].map(nat).filter((x) => x >= 0);
    createGame(world, { managerName: 'T', managerNation: arg, clubId: world.clubs.find((c) => c[1] === 'Boca Juniors')![0], activeNations: [arg, ...ids], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const lid = (name: string) => Object.keys(g.leagues).find((k) => g.leagues[k].name === name)!;
    const cnt = () => g.news.length;
    for (const name of ['Argentine Premier Division', 'Argentine Second Division', 'Brazilian National First Division', 'Japanese J-League 1', 'Korean League']) {
      const ln = lid(name);
      (g.cmRecSt ??= {})[ln] = 1;
      expect(cmLeagueNewsOn(g, ln), name).toBe(true);
      g.userClub = g.comps[ln].clubs[0];
      const b = cnt();
      cmLeagueStatusNews(g, ln, g.userClub, 3);
      expect(cnt(), name).toBe(b + 1);
      const it3 = g.news.find((x) => x.key === 'cmlg.s3' && x.params.fc === g.comps[ln].name)!;
      const body = newsBody(it3);
      // Argentina 1: 0x987420 (det korte navn +0x38); de andre 0x48c6d0's 0x99b540
      if (name === 'Argentine Premier Division') expect(body).toMatch(/ have been relegated from the .+ as a result of their poor average of points over the last three seasons\.$/);
      else expect(body, name).toMatch(/ have been relegated from the .+\.$/);
      expect(newsTitle(it3)).toMatch(/ relegated$/);
    }
    for (const name of ['Australian National Soccer League', 'American Major League']) {
      const ln = lid(name);
      if (!ln) continue;
      (g.cmRecSt ??= {})[ln] = 1;
      expect(cmLeagueNewsOn(g, ln), name).toBe(true);
      g.userClub = g.comps[ln].clubs[0];
      const b = cnt();
      for (const s of [5, 0, 1, 2, 3]) cmLeagueStatusNews(g, ln, g.userClub, s);
      expect(cnt(), name).toBe(b);
    }
  });
  it('exe-strengene (K3)', () => {
    expect(en['cmlg.b.987420']).toBe('{club} have been relegated from the {compS} as a result of their poor average of points over the last three seasons.');
    expect(en['cmlg.sco1']).toBe('{club} qualify for championship group');
    expect(en['cmlg.b.9b54d0']).toBe('{club} have qualified for the championship group stage of the {compS}.');
    expect(en['cmlg.s5']).toBe('{club} win {compS}');
    expect(en['cmlg.b.98acec']).toBe('{club} have won the {comp} championship.');
    expect(en['cmlg.s3']).toBe('{club} relegated');
    expect(en['cmlg.b.99b540']).toBe('{club} have been relegated from the {comp}.');
  });
});
