// Fejlrapport #37: Staff Search viste "0 staff found" uden filtre (FC Porto, kun Portugal, 3.9.60, ægte tilstand).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cmStaffInSearch } from '../src/game/cmStaff';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { serializeState, deserializeState } from '../src/game/snapshot';
import { regionOf } from '../src/game/leagues';

describe('Staff Search – kun Portugal, FC Porto', () => {
  for (const f of ['world-original-normal']) for (const mn of ['Portugal']) {
    it(`standardsøgningen viser personer (${f}, manager ${mn})`, async () => {
      const world = JSON.parse(readFileSync(`public/data/${f}.json`, 'utf8')) as WorldData;
      const por = world.nations.findIndex((n) => n.name === 'Portugal');
      createGame(world, { managerName: 'T', managerNation: world.nations.findIndex((n) => n.name === mn), clubId: 7217, activeNations: [por], lang: 'en', masking: false, seed: 415921314, mode: 'authentic' });
      const g = gs();
      const region = regionOf(g.nations[por].name);
      const all = Object.values(g.staff);
      const shown = all.filter((s) => cmStaffInSearch(g, s, region));
      expect(shown.length).toBeGreaterThan(1000);
      for (const streamed of [false, true]) {
        const g2 = await deserializeState(await serializeState(g, streamed));
        const n2 = Object.values(g2.staff).filter((s) => cmStaffInSearch(g2, s, region)).length;
        expect(n2).toBe(shown.length);
      }
    }, 120000);
  }
});
