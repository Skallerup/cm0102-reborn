// CM 01/02's internationale kåringer ved sæsonslut (cmAwards.ts): InternationalAwards::daily_update 0x632e20 (6/6 World Footballer 0x7683c0 mode 3;
// 16/6 African/European/South American/Oceania 0x768720 → YEAR_RATINGS::collect_candidates 0x931d50) og EuropeanAwards::daily_update 0x5836a0
// (16/6 GK/DEF/MID/ST, posmaske 0x5481a0, de forrige vindere udelukket 0x68d0d0). Oraklet (frø 1, Arsenal): 0x1b-nyheder 6/6 og 16/6-2002.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cmAwardsDaily, cmAwardWins, EUROPEAN_AWARDS, INTERNATIONAL_AWARDS, type YrEntry } from '../src/game/cmAwards';
import { posGroup } from '../src/game/cmFutureMore';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import type { Player } from '../src/game/types';

describe('sæsonens internationale kåringer – originalens regler', () => {
  it('World Footballer (6/6), verdensdelenes og Europas positionspriser (16/6); intet i 2001', () => {
    const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
    const eng = world.nations.findIndex((n) => n.name === 'England');
    const club = world.clubs.find((c) => c[1] === 'Arsenal')![0];
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const cont = (p: Player) => g.cmNationCont?.[p.nation] ?? -1;
    const all = Object.values(g.players).filter((p) => p.club && !p.regen && !p.virtual);
    const pick = (c: number, n: number, f: (p: Player) => boolean = () => true) => all.filter((p) => cont(p) === c && f(p)).slice(0, n);
    const europe = g.cmEurope ?? 2;
    const sa = pick(5, 3, (p) => g.cmNationCont?.[g.clubs[p.club].nation] === 5);
    const af = pick(0, 3), oc = pick(4, 3);
    const gk = pick(europe, 4, (p) => (posGroup(p) & 1) !== 0), st = pick(europe, 4, (p) => (posGroup(p) & 0x40) !== 0);
    const ps = [...af, ...oc, ...sa, ...gk, ...st];
    expect(ps.length).toBe(17);
    // 25 kampe; sortering mode 1 (2·+0xa + …): højere værdi for de senere
    const entries = (): YrEntry[] => ps.map((p, i) => [p.id, p.nation, 10, 100 + 10 * i, 10, 25, 0, 0, 0]);
    g.cmAw!.yr = { s: [], r: entries() };
    const run = (d: string) => { g.date = d; cmAwardsDaily(g); };
    run('2001-06-17');                                                                  // 2001: intet (0x7d1)
    expect(cmAwardWins(g, INTERNATIONAL_AWARDS[2].id)).toHaveLength(0);
    const news0 = g.news.length;
    run('2002-06-07');
    // World Footballer: mode 3 over hele YEAR_RATINGS +0x10, tre vindere
    expect(cmAwardWins(g, INTERNATIONAL_AWARDS[1].id)[0]?.w).toHaveLength(3);
    expect(cmAwardWins(g, INTERNATIONAL_AWARDS[0].id)).toHaveLength(0);              // FIFA: afstemningen er ikke porteret
    expect(g.news.length - news0).toBe(1);                                              // 0x786780: alle managere
    run('2002-06-17');
    const ids = (a: number) => cmAwardWins(g, a)[0]?.w.map((x) => x.id);
    const set = (a: number) => [...(ids(a) ?? [])].sort((x, y) => x - y);
    const ps3 = (l: Player[]) => l.map((p) => p.id).sort((x, y) => x - y);
    // nationalitetens verdensdel (rækkefølgen: mode 1 med positionsfaktoren 1,2/1,05)
    expect(set(INTERNATIONAL_AWARDS[2].id)).toEqual(ps3(af));
    expect(set(INTERNATIONAL_AWARDS[5].id)).toEqual(ps3(oc));
    expect(set(INTERNATIONAL_AWARDS[4].id)).toEqual(ps3(sa));
    expect(ids(INTERNATIONAL_AWARDS[3].id)).toHaveLength(3);
    // Europas positionspriser: kun posmasken; vinderne af en pris udelukkes fra de næste (0x68d0d0)
    const gkW = ids(EUROPEAN_AWARDS[0].id)!, stW = ids(EUROPEAN_AWARDS[3].id)!;
    expect(gkW.every((x) => posGroup(g.players[x]) & 1)).toBe(true);
    expect(stW.every((x) => posGroup(g.players[x]) & 0x40)).toBe(true);
    const won = [0, 1, 2, 3].flatMap((i) => ids(EUROPEAN_AWARDS[i].id) ?? []);
    expect(new Set(won).size).toBe(won.length);
    // nyhederne (type 0x1b) til Arsenal: Europa-priserne (verdensdelen); de andre kun via vinderens klub / ønskelisten
    const aw = g.news.slice(0, g.news.length - news0).filter((n) => n.cat === 'award');
    expect(aw.length).toBeGreaterThanOrEqual(1 + 1 + [0, 1, 2, 3].filter((i) => ids(EUROPEAN_AWARDS[i].id)).length);
  });
});
