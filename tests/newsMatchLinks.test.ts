import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { newsMatchTarget, matchTargetRoute, MATCH_NEWS_KEY } from '../src/game/newsMatch';
import { showLiveMatchSide } from '../src/ui/matchSideMode';
import type { GameState, NewsItem } from '../src/game/types';

const g = {
  date: '2001-08-20', userClub: 1,
  clubs: { 1: { id: 1, name: 'Vejle BK', short: 'Vejle' }, 2: { id: 2, name: 'Aalborg BK', short: 'Aalborg' } },
  nations: [{ name: 'Denmark' }, { name: 'Sweden' }],
  fixtures: { 7: { id: 7, comp: 'L', date: '2001-08-19', home: 1, away: 2, round: 1, result: { hg: 2, ag: 1, scorers: [] } }, 8: { id: 8, comp: 'L', date: '2001-08-25', home: 2, away: 1, round: 2 } },
  reports: {},
  intl: { results: [{ date: '2001-08-19', home: 0, away: 1, hg: 3, ag: 3, kind: 'friendly' }] },
  cmRsv: { last: { 1: { id: 1 } } },
} as unknown as GameState;
const item = (key: string, params: NewsItem['params'], cat: NewsItem['cat'] = 'match', link?: NewsItem['link']): NewsItem => ({ id: 1, date: '2001-08-20', cat, key, params, read: false, link });

describe('kampnyheder har en klikbar kampreference', () => {
  const cases: [string, NewsItem][] = [
    ['match.won (link)', item('match.won', { opp: 'Aalborg BK', score: '2-1' }, 'match', { kind: 'fixture', id: 7 })],
    ['recb.news.bigWin (link)', item('recb.news.bigWin', { score: '2-1' }, 'general', { kind: 'fixture', id: 7 })],
    ['board.c.goodWin (fid)', item('board.c.goodWin', { opp: 'Aalborg BK', score: '2-1', fid: 7 }, 'board')],
    ['news.injury (fid)', item('news.injury', { score: '2-1', fid: 7 }, 'injury', { kind: 'player', id: 3 })],
    ['cmcup.win (fid)', item('cmcup.win', { club: 'Vejle', opp: 'Aalborg', x: 2, y: 1, fid: 7 }, 'match', { kind: 'comp', id: 'C' })],
    ['cmsr (dato + hold + resultat)', item('cmsr.a7dae4', { team: 'Vejle', opp: 'Aalborg', score: '2-1' }, 'scout')],
    ['cmsn (dato + hold + resultat)', item('cmsn.a72100', { team: 'Vejle BK', opp: 'Aalborg BK', score: '1-2' }, 'scout')],
    ['scouting (fid)', item('scout.report', { fid: 7, score: '2-1' }, 'scout')],
    ['cmint.r (landskamp, dato + nationer)', item('cmint.r.a5f968', { nation: 'Denmark', opp: 'Sweden', score: '3-3' }, 'general')],
    ['intl.my.drew (intl-nøgle)', item('intl.my.drew', { nation: 'Denmark', opp: 'Sweden', score: '3-3', intl: '0:1:2001-08-19:friendly' })],
    ['res.win (reservekamp)', item('res.win', { team: 'Vejle', opp: 'Aalborg', a: 2, b: 0 })],
  ];
  for (const [name, n] of cases) it(name, () => {
    const t = newsMatchTarget(g, n);
    expect(t, name).toBeTruthy();
    expect(matchTargetRoute(g, t!)).toBeTruthy();
  });
  it('en kamp, der ikke er spillet, giver ingen resultatlink', () => {
    expect(newsMatchTarget(g, item('cmcal.moved', { opp: 'Aalborg' }, 'match', { kind: 'fixture', id: 8 }))).toBeUndefined();
  });
  it('resultatet skal passe: forkert resultat matcher ikke på hold og dato', () => {
    expect(newsMatchTarget(g, item('cmsr.a7dae4', { team: 'Vejle', opp: 'Aalborg', score: '5-0' }, 'scout'))).toBeUndefined();
  });
  it('nøglemønsteret dækker kampnyhederne', () => {
    for (const k of ['match.won', 'friendly.result.win', 'intl.my.won', 'res.loss', 'cmcup.lose', 'cmint.r.h1', 'board.c.upsetWin', 'news.injury']) expect(MATCH_NEWS_KEY.test(k)).toBe(true);
  });
  it('de nyheder, der oprettes, gemmer kampens id (fid/intl/link)', () => {
    const src = (f: string) => readFileSync(`src/game/${f}`, 'utf8');
    expect(src('board.ts')).toMatch(/score: `\$\{scored\}-\$\{conceded\}`, \.\.\.\(fid !== undefined/);
    expect(src('sim.ts')).toMatch(/key: 'news\.injury', params: \{ fid: f\.id/);
    expect(src('cmCupNews.ts')).toMatch(/fid: f\.id, club: own\.short/);
    expect(src('scouting.ts')).toMatch(/fid: last\.id/);
    expect(src('international.ts')).toMatch(/intl: intlMatchKey\(res\)/);
  });
});

describe('sidebaren på en spillet kamp', () => {
  it('live-knapperne kun under en kamp, der spilles', () => {
    expect(showLiveMatchSide('match', { finished: false })).toBe(true);
    expect(showLiveMatchSide('match', { finished: true })).toBe(true); // lige færdigspillet kamp: Continue i sidebaren
    expect(showLiveMatchSide('report', { finished: false })).toBe(true);
    expect(showLiveMatchSide('report', { finished: true })).toBe(false); // spillet kamp: den normale menu
    expect(showLiveMatchSide('fixtures', { finished: false })).toBe(false);
  });
  it('rapportskærmen for en spillet kamp melder finished', () => {
    expect(readFileSync('src/ui/screens/PlayedMatchClassic.tsx', 'utf8')).toMatch(/kicked: true, paused: false, finished: true/);
  });
});

describe('match.won/drew/lost i ægte tilstand (original DB)', () => {
  it('oprettes kun uden cmMediaOn (ægte CM 01/02 har ingen nyhed om egne kampresultater)', () => {
    expect(readFileSync('src/game/sim.ts', 'utf8')).toMatch(/if \(!cmMediaOn\(g\)\) addNews\(\{ cat: 'match', key,/);
  });
  it('e2e-trinnet, der sprøjter en match.won-nyhed ind, fjerner den igen', () => {
    expect(readFileSync('scripts/e2e.mjs', 'utf8')).toMatch(/finally \{[\s\S]*?g\.news = g\.news\.filter\(\(n\) => !\(n\.key === 'match\.won'/);
  });
});
