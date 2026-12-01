// Golden goal i forlænget spilletid (engine+0x1a8 = loop.ts m.paused): sub_6d4250 er sand ved et mål, når +0x8ed4 ∉ {495, 990} og
// fixture+0x38 & 0x80 (0x706eaf/0x70c4dc/0x70ae31); 0x6bd930 slutter så kampen ved næste tik (1155: 0x6bdfed, 1320: urtjekket springes
// over, 0x6be08d) uden straffe. 2001/02: rundeposterne med +0x0d = 0x83 (Vans Trophy, Tyrkiet, Sverige, Korea, Japan, USA, CL-/UEFA-
// finalen og Super Cuppen) – andre turneringer (0x3) spiller hele forlængelsen.
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { Rng } from '../src/game/rng';
import { aiTactic } from '../src/game/sim';
import { createGridMatch, randOf } from '../src/game/engine/grid/gridMatch';
import type { Player } from '../src/game/types';

let id: (n: string) => number;
const fresh = (c: number) => squad(c).map((p) => ({ ...p, attrs: p.attrs.slice(), condition: 100, injury: null, banned: 0 }) as Player);
beforeAll(() => {
  const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = w.nations.findIndex((x) => x.name === 'England');
  id = (n: string) => w.clubs.find((c) => c[1] === n)![0];
  createGame(w, { managerName: 'T', managerNation: eng, clubId: id('Arsenal'), activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  void gs();
}, 120_000);

const play = (seed: number, flags38: number) => {
  const [h, a] = [id('Ipswich Town'), id('Southampton')];
  const rng = new Rng(seed);
  const etGoals: number[] = [];   // uret ved hvert mål i forlængelsen
  const g = createGridMatch({ players: fresh(h), tactic: aiTactic(h, a, true) }, { players: fresh(a), tactic: aiTactic(a, h, false) },
    randOf(() => rng.next()), {
      needsWinner: (x, y) => x === y,
      fixtureInfo: { hasComp: true, ownLeague: [false, false], ownContinental: [false, false], code30: 150, firstLeg: null, flags38 },
      on: { goal: () => { if (g.m.periodEnd === 1155 || g.m.periodEnd === 1320) etGoals.push(g.m.clock); } },
    });
  while (g.tick()) { /* hele kampen */ }
  return { etGoals, clock: g.m.clock, periodEnd: g.m.periodEnd, shootout: g.m.shootout ?? 0, golden: g.m.paused };
};

describe('golden goal (engine+0x1a8, 0x6bd930)', () => {
  it('med fixture+0x38 & 0x80 slutter kampen ved første mål i forlængelsen; uden 0x80 spilles forlængelsen færdig', () => {
    let goldenSeen = 0, fullSeen = 0;
    for (let seed = 1; seed <= 200 && (goldenSeen < 2 || fullSeen < 1); seed++) {
      const gg = play(seed, 0x83);
      if (gg.etGoals.length === 0) continue;
      // golden goal: præcis ét mål i forlængelsen, kampen slut (+0x8ed4 = 1) uden straffe, og før forlængelsens fulde tid
      expect(gg.etGoals.length).toBe(1);
      expect(gg.golden).toBe(true);
      expect(gg.periodEnd).toBe(1);
      expect(gg.shootout).toBe(0);
      expect(gg.clock).toBeLessThanOrEqual(gg.etGoals[0] + 11);   // stoppage() (rand(10), 0x6ba6f3) i målets tik + næste tiks ur
      goldenSeen++;
      // samme frø uden golden goal: samme første mål, men forlængelsen spilles til 1320 + tillægstid
      const full = play(seed, 0x3);
      expect(full.etGoals[0]).toBe(gg.etGoals[0]);
      expect(full.golden).toBe(false);
      expect(full.clock).toBeGreaterThanOrEqual(1320);
      fullSeen++;
    }
    expect(goldenSeen).toBeGreaterThan(0);
    expect(fullSeen).toBeGreaterThan(0);
  }, 600_000);
});
