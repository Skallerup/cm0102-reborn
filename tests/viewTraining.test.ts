// CM 01/02: at se en spiller opdaterer hans træning (TRAINING_MANAGER 0x8b1750 fra profilen 0x870650/0x879a6a og trupskærmen 0x456900/0x45ae98).
// Før besøget viser fx Player Search egenskaberne uden de uger, der er gået siden sidst (originalbilledet 28/10-01: Youssef Acc 12 → 11 efter profilen).
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { act } from '../src/game/actions';

const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
const eng = world.nations.findIndex((x) => x.name === 'England');
const club = world.clubs.find((c) => c[1] === 'Wrexham')![0];

describe('viewPlayers (0x8b1750 ved visning)', () => {
  it('bringer de viste spilleres træning op til ugetælleren – én gang', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: club, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const ps = Object.values(g.players).filter((p) => p.cmInt && p.club && p.club !== g.userClub && !p.regen).slice(0, 40);
    expect(ps.length).toBeGreaterThan(0);
    g.cmTrainWeek = ((g.cmTrainWeek ?? 0) + 6) & 0xffff;
    const before = ps.map((p) => JSON.stringify(p.attrs));
    act({ t: 'viewPlayers', pids: ps.map((p) => p.id), site: 0x879a6a });
    for (const p of ps) expect(p.cmTrain?.w).toBe(g.cmTrainWeek);
    expect(ps.some((p, i) => JSON.stringify(p.attrs) !== before[i])).toBe(true);
    const after = ps.map((p) => JSON.stringify(p.attrs));
    act({ t: 'viewPlayers', pids: ps.map((p) => p.id), site: 0x879a6a });
    expect(ps.map((p) => JSON.stringify(p.attrs))).toEqual(after);
  });
});
