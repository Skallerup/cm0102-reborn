// Fejlrapport #37: Staff Search viste "0 staff found" uden filtre (FC Porto, kun Portugal, 3.9.60, ægte tilstand).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { cmStaffInSearch } from '../src/game/cmStaff';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { serializeState, deserializeState } from '../src/game/snapshot';
import { regionOf } from '../src/game/leagues';
import { repairStaffMem } from '../src/game/save';
import { convertOptions, convertOriginal } from '../src/game/cmConvert';
import type { CMWorld } from '../src/game/data/cm0102';
import type { GameState } from '../src/game/types';
import { makeLegacy } from './helpers/legacySave';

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
      // (#37) et spil med hukommelsen, men uden personer i den: 0 – reparationen ved indlæsningen giver regionsreglen
      const broken = JSON.parse(JSON.stringify(g)) as GameState;
      for (const s of Object.values(broken.staff)) delete s.cmMem;
      expect(Object.values(broken.staff).filter((s) => cmStaffInSearch(broken, s, region)).length).toBe(0);
      expect(repairStaffMem(g)).toBe(false);
      expect(repairStaffMem(broken)).toBe(true);
      expect(Object.values(broken.staff).filter((s) => cmStaffInSearch(broken, s, region)).length).toBeGreaterThan(1000);
      // (#37) et gammelt spil uden databasens person-id'er (før 13/11): regionsreglen for hele staben, ikke en tom liste
      const old = makeLegacy(g, 0); old.options.mode = 'authentic';
      expect(Object.values(old.staff).filter((s) => cmStaffInSearch(old, s, region)).length).toBeGreaterThan(1000);
      // (#37) konverteringen: Staff Search's personer, det gamle spil allerede har, kommer i hukommelsen (før ~1/3 færre end et nyt spil)
      const mem0 = Object.values(g.staff).filter((s) => s.cmMem).length;
      const legacy = makeLegacy(g, 0);
      createGame(world, convertOptions(legacy, world as unknown as CMWorld, 'en'));
      convertOriginal(legacy, gs(), world as unknown as CMWorld);
      expect(Object.values(gs().staff).filter((s) => s.cmMem).length).toBeGreaterThanOrEqual(mem0);
    }, 120000);
  }
});
