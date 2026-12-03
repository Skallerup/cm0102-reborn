// Medieporten 0x33 på spillets data: 0x5ce2d0's gren 0x5d02b5–0x5d05e8 (landsholdsspilleren før en slutrunde) → 0x744240(staff, [staff+0x24],
// 0x33, 0) – kræver truppernes staff +0x24, nationsrækkernes turnering (+4 = 404 efter VM-lodtrækningen) og VM's første kamps dato (0x48f340)
// i mediets hukommelse (cmMediaGame.ts writeIntlMem).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmStoryDay, storyStats } from '../src/game/cmStoriesGame';
import { cmFinalsDay } from '../src/game/cmIntlFinals';
import { cmSquadOf } from '../src/game/cmIntlSquad';
import type { GameState } from '../src/game/types';
import { intlHooks } from '../src/game/hooks';
import '../src/game/cmIntl';
import { TRACE } from '../src/game/cmGen/x86';
import { cmBddBody, cmBddHeadParams } from '../src/ui/cmMediaNews';
import { t } from '../src/i18n';

const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;

function start(): GameState {
  const c = world.clubs.find((x) => x[1] === 'Vejle Boldklub')!;
  createGame(world, { managerName: 'M S', managerNation: c[3] as number, clubId: c[0], activeNations: [c[3] as number], lang: 'en', masking: true, seed: 1, mode: 'authentic', cmStories: true });
  return gs();
}

describe('0x33 (0x5d02b5 → 0x744240) før VM 2002', { timeout: 600_000 }, () => {
  it('landsholdsspilleren i truppen udløser 0x33, og kæden kører', () => {
    const g = start();
    intlHooks.cmDay!();
    g.date = '2001-12-27';
    cmFinalsDay(g, true);
    expect(g.intl?.tournament?.name).toBe('wc');
    // et VM-land med en A-trup (udtagelsen ved spilstarten 0x76a840 – kun lande med verdensdel og spillere i databasen)
    const n = Object.keys(g.intl!.tournament!.table).map(Number).filter((k) => cmSquadOf(g, k, 0)?.ids.length).sort((a, b) => a - b)[0];
    const q = cmSquadOf(g, n, 0)!;
    expect(q.ids.length).toBeGreaterThan(0);
    const p = q.ids.map((id) => g.players[id]).filter((x) => x.club > 0 && x.cmContract && !x.loan).sort((a, b) => b.rep - a.rep)[0];
    // (dag i året + staff-id + 5) % 30 = 13 – staff-id = spillerens id i hukommelsen; prøv dagene 1/3–30/3
    // trin 1: på dagen med (dag + staff-id + 5) % 30 = 13 passerer spilleren landsholds-, turnerings- og datoportene (0x5d0303 staff +0x24,
    // 0x5d0374 0x76d940(404), 0x5d03a0/0x5d041e i dag+10 < VM's første kamp < i dag+100) og når PlayerStats-testene 0x5d04c0
    // PlayerStats kat. 6 (sæsonen) og 5 (landskampe): 10 kampe med snit 9 (0x5d052e–0x5d05e2: rand(4)+2 / rand(10)+5 kampe, rand(6)·0,1 + snit + …)
    const e = Array(22).fill(0); e[0] = 10; e[14] = 90;
    p.cmStats = { ...(p.cmStats ?? {}), 5: e.slice(), 6: e.slice() };
    const s0 = { b2b: storyStats.b2b, calls: storyStats.calls, ret: storyStats.ret, errs: storyStats.errs, wide: storyStats.wide, deliv: storyStats.deliv, stops: JSON.stringify(storyStats.stops) };
    const reached = new Set<number>();
    for (let d = 1; d <= 30; d++) {
      g.date = `2002-03-${String(d).padStart(2, '0')}`;
      TRACE.on = true; TRACE.f = (a) => { if (a >= 0x5d02eb && a <= 0x5d05e8) reached.add(a); };
      try { cmStoryDay(g, p, p.cmContract!, () => 0, 0, true); } finally { TRACE.on = false; TRACE.f = undefined; }
    }
    expect(reached.has(0x5d0381)).toBe(true);   // 0x76d940: VM-turneringen
    expect(reached.has(0x5d049c)).toBe(true);   // begge datoporte
    expect(reached.has(0x5d04c0)).toBe(true);
    // trin 2: PlayerStats i mediets hukommelse → statistiktestene passerer, 0x5d05e8 → 0x744240(staff, landsholdet, 0x33, 0) løber til ende og
    // leverer bredt (0x744df3: 0x786780 alle / 0x786640 verdensdelen)
    expect(reached.has(0x5d05e8)).toBe(true);
    // 0x5d0b42's gode periode (storyB42 → 0x744240 type 0x2b) kan også køre på nogle af dagene: den afhænger af ligaens karaktersnit
    // (cmRatingAvg), dvs. af resultaterne i forkørslen (rng-rækken – fx den danske pokals lodtrækning) – kun 0x33-kæden tælles her
    const b2b = storyStats.b2b - s0.b2b;
    expect(storyStats.calls - s0.calls - b2b).toBe(1);
    expect(storyStats.ret - s0.ret - b2b).toBe(1);
    expect(storyStats.errs - s0.errs).toBe(0);
    expect(storyStats.wide - s0.wide).toBe(1);
    expect(storyStats.news.bdd33).toBe(1);
    expect(storyStats.bdd33[5]).toBe(0x33);
    // pladserne: 0 staff, 4 landsholdets klubindeks, 9 landstræneren, 0x10 = turneringen (404)
    expect(storyStats.bdd33[0x10]).toBe(404);
    // USA-spilleren under omdømmegrænsen → 0x786640 (CONCACAF): Vejle-manageren (Danmark, Europa) får den ikke
    expect(storyStats.bdd33to).toBe(0);
  });
  it('teksten 0x744f80 for 0x33 (0x7483d2-grenen): værterne fra HostCountry [0xb5e134], nyheden hos et menneske i CONCACAF', () => {
    const g = start();
    intlHooks.cmDay!();
    g.date = '2001-12-27';
    cmFinalsDay(g, true);
    const n = Object.keys(g.intl!.tournament!.table).map(Number).filter((k) => cmSquadOf(g, k, 0)?.ids.length).sort((a, b) => a - b)[0];
    const p = cmSquadOf(g, n, 0)!.ids.map((id) => g.players[id]).filter((x) => x.club > 0 && x.cmContract && !x.loan).sort((a, b) => b.rep - a.rep)[0];
    const e = Array(22).fill(0); e[0] = 10; e[14] = 90;
    p.cmStats = { ...(p.cmStats ?? {}), 5: e.slice(), 6: e.slice() };
    // menneskets nationalitet i spillerens verdensdel (0x786640: klubbens land eller egen nationalitet)
    g.manager!.nation = n;
    const s0 = storyStats.news.bdd33text ?? 0;
    for (let d = 1; d <= 30; d++) { g.date = `2002-03-${String(d).padStart(2, '0')}`; cmStoryDay(g, p, p.cmContract!, () => 0, 0, true); }
    // 0x744240 @0x744bee: 0x5fa7d0(404) → værterne Sydkorea og Japan i plads 0x1b/0x1c
    const kor = g.nations.findIndex((x) => x.name === 'South Korea'), jap = g.nations.findIndex((x) => x.name === 'Japan');
    expect([storyStats.bdd33[0x1b], storyStats.bdd33[0x1c]]).toEqual([kor, jap]);
    expect((storyStats.news.bdd33text ?? 0) - s0).toBe(1);
    const item = g.news.find((x) => x.params?.t === 0x33)!;
    expect(item).toBeTruthy();
    expect(['cmbh.a39734', 'cmbh.a39a70']).toContain(item.key);
    const body = cmBddBody(g, item);
    const head = t(item.key, cmBddHeadParams(g, item));
    expect(head.length).toBeGreaterThan(5);
    expect(head).not.toMatch(/[{}]|cmbh\./);
    expect(body).toMatch(/World Cup/);
    expect(body).toMatch(/South Korea and Japan|his own country/);
    expect(body).not.toMatch(/[{}]|cmbb\./);
  });
});
