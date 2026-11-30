// Ferie (30/11): assistentens udtagelse (pick_team 0x6dbc50) står bagefter i menneskets taktik – de 11 på pladserne + bænken.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { quickPlayUserMatch } from '../src/game/sim';

const world = JSON.parse(readFileSync('public/data/world.json', 'utf8')) as WorldData & Record<string, unknown>;
const side = JSON.parse(readFileSync('public/data/world-cm.json', 'utf8')) as { cmRaw: Record<string, unknown> };

describe('ferie: udtagelsen gemmes i taktikken', () => {
  it.each([{}, { useTactics: true }])('efter en ferie-kamp (%o) står de 11 og bænken i g.tactic', (hol) => {
    const eng = world.nations.findIndex((x) => x.name === 'England');
    const me = world.clubs.find((c) => c[1] === 'Brentford' || c[2] === 'Brentford')![0];
    createGame({ ...world, cmRaw: side.cmRaw } as WorldData, { managerName: 'T', managerNation: eng, clubId: me, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.manager.holiday = hol;
    g.tactic = null;
    const f = Object.values(g.fixtures).find((x) => (x.home === me || x.away === me) && !x.result)!;
    g.pendingFixture = f.id;
    quickPlayUserMatch();
    expect(g.tactic).toBeTruthy();
    expect(g.tactic!.lineup.filter(Boolean).length).toBe(11);
    expect(g.tactic!.bench.length).toBeGreaterThan(0);
  }, 120000);
});
