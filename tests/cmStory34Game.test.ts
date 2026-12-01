// Medieporten 0x34 på spillets data: en VM-kamp (404) med en spiller, der opfylder 0x6b6cc0's betingelser → 0x744240(staff, landsholdets
// A-hold, 0x34, fixture) på mediets hukommelse med landsholdsklubberne (cmMediaGame.ts writeNatClubs) – kæden løber til ende og leverer
// NewsItem 0xbdd til menneskene (0x786780).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { intlHooks } from '../src/game/hooks';
import { storyStats } from '../src/game/cmStoriesGame';
import { nationalManager } from '../src/game/cmVirtual';
import type { GameState, MatchReport } from '../src/game/types';
import { cmBddBody, cmBddHeadParams } from '../src/ui/cmMediaNews';
import { t } from '../src/i18n';

const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;

function start(cmStories: boolean): GameState {
  const c = world.clubs.find((x) => x[1] === 'Vejle Boldklub')!;
  createGame(world, { managerName: 'M S', managerNation: c[3] as number, clubId: c[0], activeNations: [c[3] as number], lang: 'en', masking: true, seed: 1, mode: 'authentic', cmStories });
  return gs();
}

describe('0x34 (0x6b6cc0 → 0x744240) i en VM-kamp', { timeout: 600_000 }, () => {
  it('landsholdsklubben findes i mediets hukommelse: kæden kører uden stop og leverer historien', () => {
    const g = start(true);
    const nat = (n: string) => g.nations.findIndex((x) => x.name === n);
    const home = nat('Brazil'), away = nat('Germany');
    expect(nationalManager(g, home)).toBeTruthy();
    const star = Object.values(g.players).filter((p) => p.nation === home && p.club > 0 && !p.virtual).sort((a, b) => b.ca - a.ca)[0];
    // Comp_Stats: 10 kampe med snit 10 (kat. 1 > rand(5)+2, kat. 0x11 > rand(9)·0,1 + snit + 0,5)
    g.cmIntlCs = { 404: { y: +g.date.slice(0, 4), p: { [star.id]: [10, 100] }, t: { [home]: 10, [away]: 10 } } };
    const rep = { stats: [{ goals: 2 }, { goals: 0 }], players: [{ id: star.id, team: 0, minutes: 90, rating: 10 }] } as unknown as MatchReport;
    const s0 = { s34: storyStats.s34 ?? 0, calls: storyStats.calls, ret: storyStats.ret, errs: storyStats.errs, bdd34: storyStats.news.bdd34 ?? 0 };
    intlHooks.story34!(home, away, rep, 404, false);
    expect((storyStats.s34 ?? 0) - s0.s34).toBe(1);
    expect(storyStats.calls - s0.calls).toBe(1);
    expect(storyStats.errs - s0.errs).toBe(0);
    expect(storyStats.ret - s0.ret).toBe(1);
    expect((storyStats.news.bdd34 ?? 0) - s0.bdd34).toBe(1);
    // kampens post (0x7e4750 → 0x7e4de0, 3 cdecl-argumenter): plads 0x11 = 1, 0x12/0x13 = kampens dag i året/år (ikke Date-standarden 40/1972
    // fra 0x54a110), 0x1a = målene (byte 0 egne 2, byte 1 modstanderens 0)
    const y = +g.date.slice(0, 4), doy = Math.round((Date.parse(g.date) - Date.parse(`${y}-01-01`)) / 86400000);
    expect(storyStats.bdd34.slice(0, 3)).toEqual([1, doy, y]);
    expect(storyStats.bdd34[9]).toBe(2);
    // trin 3: nyheden med teksten 0x744f80 (overskrift a39a70/a397c0/a39774, brødteksten cmBdd34Pick) – 2-0 = sejr, ingen straffe
    const n = g.news.find((x) => x.key.startsWith('cmbh.') && x.params?.t === 0x34);
    expect(n).toBeTruthy();
    const head = t(n!.key, cmBddHeadParams(g, n!)), body = cmBddBody(g, n!);
    expect(head).toMatch(new RegExp(`^(Praise for Brazil .+|${star.last} (stars in|lights up) World Cup)$`));
    expect(body).toMatch(/2-0 FIFA World Cup win (against|over) Germany|saw off the challenge of Germany in a 2-0 FIFA World Cup win/);
    expect(body).toContain(star.last);
    expect(body).not.toMatch(/\{|cmbb\.|undefined|NaN/);
    // side +0x120 = straffesparkskonkurrencens mål (0x6b70a1: mål + straffe): 1-1 og tabt på straffe → ingen historie; vundet på straffe → historien
    const pk = (pens: [number, number]) => {
      const before = storyStats.s34 ?? 0;
      intlHooks.story34!(home, away, { ...rep, stats: [{ goals: 1 }, { goals: 1 }], pens } as unknown as MatchReport, 404, false);
      return (storyStats.s34 ?? 0) - before;
    };
    expect(pk([3, 4])).toBe(0);
    expect(pk([4, 3])).toBe(1);
  });
});
