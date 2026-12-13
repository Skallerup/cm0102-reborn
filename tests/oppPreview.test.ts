// Taktikskærmens Marking Man-menu før kampen: næste modstanders forudsagte 11 + bænk (0x8a7440 → 0x8abe30, 0x8ab480(i, 1) = +0xdf0[i])
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { oppPreview, oppPreviewFixture } from '../src/game/cmOppPreview';
import { nextClubFixture } from '../src/game/sim';

describe('forudsagt modstanderhold før kampen (0x8abe30)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[2] === 'Man Utd')![0];
  it('kun med en uspillet kamp inden for 8 dage; ellers kun "Opposition"', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const f = nextClubFixture(mu)!;
    expect(f).toBeTruthy();
    const day = (d: string, n: number) => new Date(Date.parse(`${d}T00:00:00Z`) + n * 86400000).toISOString().slice(0, 10);
    g.date = day(f.date, -9);
    expect(oppPreviewFixture(g, mu)).toBeUndefined();
    expect(oppPreview(mu)).toBeNull();
    g.date = day(f.date, -8);
    expect(oppPreviewFixture(g, mu)?.id).toBe(f.id);
    const pv = oppPreview(mu)!;
    const opp = f.home === mu ? f.away : f.home;
    expect(pv.opp).toBe(opp);
    const ids = pv.ids.filter((x): x is number => x !== null);
    // 11 + 5 udskiftere (fixture +0x4d & 0xf) – højst truppen: (dq-03) modstanderen i første kamp afhænger af spilstartens træk (fx Santos med 11)
    // skadede vælges ikke (exact-persons 13/12: med Maximum +102 klubløse fik Ajax Cape Town en skadet i truppen på 14 → 13)
    const avail = Object.values(g.players).filter((p) => p.club === opp && !p.injury).length;
    expect(ids.length).toBe(Math.min(16, avail));
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(g.players[id].club).toBe(opp);
    expect(g.players[pv.ids[0]!].pos[0]).toBeGreaterThan(10);      // plads 0 = målmandsmasken 1
  });
});
