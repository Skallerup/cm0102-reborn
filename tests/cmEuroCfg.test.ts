// apply_euro_cfg_order 0x9059e0: euro.cfg-linjen sammenlignes med strstr 0x945a60(linjen, klubbens navn) – klubnavnet skal blot stå i linjen.
// Wales' linje "Cwmbran Town FC" finder Cwmbran Town (oraklet s1 14/7-01: Cwmbran Town i UEFA Cup'ens kvalifikation, Carmarthen Town i Inter-Toto).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';

describe('euro.cfg 0x9059e0 (strstr)', () => {
  it('Wales: Cwmbran Town FC → Cwmbran Town i UEFA Cup, Carmarthen Town i Inter-Toto', () => {
    const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
    const eng = world.nations.findIndex((x) => x.name === 'England');
    createGame(world, { managerName: 'T', managerNation: eng, clubId: world.clubs.find((c) => c[1] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const wal = g.nations.findIndex((x) => x.name === 'Wales');
    const of = (id: string) => [...g.comps[id].clubs, ...((g.comps[id].meta as { cmAdd?: number[] })?.cmAdd ?? [])].filter((c) => g.clubs[c].nation === wal).map((c) => g.clubs[c].name).sort();
    expect(of('UEFA')).toEqual(['Cwmbran Town', 'Total Network Solutions']);
    expect(of('UIC')).toContain('Carmarthen Town');
  });
});
