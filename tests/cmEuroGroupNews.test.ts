// Champions League-gruppernes statusnyhed som originalen (src/game/cmEurope.ts cmEuroGroupsDaily): League::update_table_positions 0x684cd0 med
// gruppens d9 = 8 og zonen [2, 0, 0, 0] → status 6 den dag, holdet ikke kan ende lavere end nr. 2 → 0x686670 type 0xc til klubbens manager;
// teksten 0x584550 → 0x4b4590 (0x9a3e74 / 0x9a3ed4). Ingen "failed to qualify"-nyhed (d9 uden 0x20).
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmEuroGroupsDaily } from '../src/game/cmEurope';
import { emptyRow } from '../src/game/competitions';
import { newsBody, newsTitle } from '../src/ui/screens/common';
import { en } from '../src/i18n/en';

describe('CL-gruppernes status 6 (0x684cd0 → 0x686670 → 0x4b4590)', { timeout: 300_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  it('nyheden kommer først den dag, holdet er matematisk sikker på top 2 – kun til holdets egen manager', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const me = g.userClub;
    const others = Object.values(g.clubs).filter((c) => c.id !== me).slice(0, 3).map((c) => c.id);
    const c = g.comps.CL;
    expect(c?.meta?.cmEuro).toBeTruthy();
    c.groups = { A: [me, ...others].map(emptyRow) };
    const set = (club: number, p: number, pts: number) => Object.assign(c.groups!.A.find((r) => r.club === club)!, { p, pts });
    const mine = () => g.news.filter((n) => n.key === 'cmcup.g6');
    const before = mine().length;
    set(me, 3, 9); set(others[0], 3, 9); set(others[1], 3, 0); set(others[2], 3, 0);
    cmEuroGroupsDaily(g);
    // nr. 3 og 4 kan nå 9 (0 + 3·3) = dit pointtal → ikke afgjort (uafgjort på point tæller som indhentet)
    expect(mine().length).toBe(before);
    set(me, 4, 10); set(others[0], 4, 10); set(others[1], 4, 0); set(others[2], 4, 0);
    cmEuroGroupsDaily(g);
    expect(mine().length).toBe(before + 1);
    const n = mine().at(-1)!;
    expect(n.params.fs).toBe(1085);
    expect(newsTitle(n)).toBe(`${g.clubs[me].short} qualify from Champions League group`);
    expect(newsBody(n)).toBe(`${g.clubs[me].short} have qualified from Phase 1 Group A in the Champions League.`);
    // samme dag igen / næste dag: status er 6 – ingen ny nyhed
    set(me, 5, 11);
    cmEuroGroupsDaily(g);
    expect(mine().length).toBe(before + 1);
  });
  it('exe-strengene (K3)', () => {
    expect(en['cmcup.g6']).toBe('{club} qualify from {compS} group');
    expect(en['cmcup.b.9a3ed4']).toBe('{club} have qualified from {grp} in the {comp}.');
  });
});
