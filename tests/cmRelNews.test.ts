// Forholdsfasens nyheder (cmRelations.ts): 0x587c60 (NewsItem 0xbc7, teksten 0x587e90) og 0x5888a0 (NewsItem 0xbca "settle differences",
// teksten 0x5889e0) – kun til en menneskelig managers klub (0x7875e0), 0x587c60's plads 9 med spillets tilfældige tal.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { falloutNews, settleNews } from '../src/game/cmRelations';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { ATTRS } from '../src/game/attributes';
import type { Player } from '../src/game/types';
import { newsBody, newsTitle } from '../src/ui/screens/common';

const seq = (xs: number[]) => { let i = 0; return (n: number) => { const v = xs[i++]; expect(v, `rand(${n})`).toBeDefined(); return v; }; };
const none = () => { throw new Error('ingen tilfældige tal'); };

describe('forholdsfasens nyheder 0x587c60 (0xbc7) og 0x5888a0 (0xbca)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const wrex = world.clubs.find((c) => c[1] === 'Wrexham')![0] as number;
  createGame(world, { managerName: 'T', managerNation: eng, clubId: wrex, activeNations: [eng], lang: 'en', masking: true, seed: 1 } as never);
  const g = gs();
  const [a, b] = squad(wrex);
  const comp = Object.values(g.clubs).find((c) => c.id !== wrex && squad(c.id).length > 1)!;
  const [ca, cb] = squad(comp.id);
  const set = (p: Player, k: string, v: number) => { p.attrs[ATTRS.indexOf(k as never)] = v; };
  const news = () => g.news[0];

  it('0x587c60 art 2: plads 9 efter a\'s Professionalism > 15 og b\'s Professionalism/Work Rate/Teamwork < 5, ellers rand(3) + 3', () => {
    const n0 = g.nextId.news;
    set(a, 'professionalism', 16); set(b, 'professionalism', 4); set(b, 'workRate', 10); set(b, 'teamwork', 10);
    falloutNews(a, b, none);
    expect(news()).toMatchObject({ key: 'cmrel.9c54ec', params: { s9: 0, body: 'cmrel.9c5a3c', a: `${a.first} ${a.last}`.trim(), b: `${b.first} ${b.last}`.trim() } });
    set(b, 'professionalism', 5); set(b, 'workRate', 4);
    falloutNews(a, b, none); expect(news()).toMatchObject({ key: 'cmrel.9c54b8', params: { s9: 1, body: 'cmrel.9c59a4', aLast: a.last } });
    set(b, 'workRate', 5); set(b, 'teamwork', 4);
    falloutNews(a, b, none); expect(news()).toMatchObject({ key: 'cmrel.9c54b8', params: { s9: 2, body: 'cmrel.9c592c' } });
    set(b, 'teamwork', 5);
    falloutNews(a, b, seq([0])); expect(news()).toMatchObject({ key: 'cmrel.9c54b8', params: { s9: 3, body: 'cmrel.9c58a8' } });
    set(a, 'professionalism', 15); set(b, 'professionalism', 1);
    falloutNews(a, b, seq([2])); expect(news()).toMatchObject({ key: 'cmrel.9c54ec', params: { s9: 5, body: 'cmrel.9c577c' } });
    expect(g.nextId.news - n0).toBe(5);
    expect(newsTitle(news())).toBe('Dressing room unrest reported');
    expect(newsBody(news())).toBe(`Friction between ${news().params.a} and ${news().params.b} appears to be causing dressing room unrest.`);
  });
  it('0x587c60/0x5888a0: computerens klub (0x7875e0 = 0) → ingen nyhed og ingen tilfældige tal', () => {
    const n0 = g.nextId.news;
    set(ca, 'professionalism', 1);
    falloutNews(ca, cb, none); settleNews(ca, cb);
    expect(g.nextId.news).toBe(n0);
  });
  it('0x5888a0: "settle differences" med efternavnene i overskriften og hele navnene i teksten', () => {
    settleNews(a, b);
    expect(newsTitle(news())).toBe(`${a.last} and ${b.last} settle differences`);
    expect(newsBody(news())).toBe(`${a.first} ${a.last} has apologised for the unrest caused by his feud with ${b.first} ${b.last}. The two players have now settled their grievances.`);
  });
});
