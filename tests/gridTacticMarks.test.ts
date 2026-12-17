import { expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { squad } from '../src/game/state';
import { aiTactic } from '../src/game/sim';
import { newTactic } from '../src/game/tactics';
import { Rng } from '../src/game/rng';
import { createGridMatch, randOf } from '../src/game/engine/grid/gridMatch';
import { manMarkTarget } from '../src/game/engine/grid/loop';
import { applyPlayerInstr, PI_ROWS, piSet, piSetMark, slotCmInstr } from '../src/game/engine/grid/tacticTable';

it.each(['world-original', 'world'])('%s: opdækningen ved næste dødbold følger skift mellem zone, automatisk og en bestemt modstander', (db) => {
  const world = readWorld(`public/data/${db}.json`);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const id = (name: string) => world.clubs.find(c => c[1] === name)![0];
  const h = id('Arsenal'), a = id('Liverpool');
  createGame(world, { managerName: 'T', managerNation: eng, clubId: h, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const team = (club: number, opp: number) => ({
    players: squad(club), tactic: { ...newTactic('4-4-2'), lineup: aiTactic(club, opp, club === h).lineup },
  });
  const home = team(h, a), away = team(a, h);
  const rng = new Rng(7);
  const game = createGridMatch(home, away, randOf(() => rng.next()), { ai: [false, false] });
  const slot = 3;
  const defender = game.m.gp.find(p => p.side === 0 && p.slot === slot)!;
  const row = PI_ROWS.find(r => r.k === 'marking')!;
  const mark = (kind: 'man' | 'zonal', target?: number) => {
    const cm = piSet(slotCmInstr(home.tactic, slot), row, row.opts.find(([k]) => k === kind)![1]);
    const next = applyPlayerInstr(home.tactic, new Map([[slot, piSetMark(cm, target)]]));
    game.setTactic(0, next);
    for (let i = 0; i < 400 && game.m.tactics[0] !== next; i++) if (!game.tick()) break;
    expect(game.m.tactics[0]).toBe(next);
    return manMarkTarget(game.m, defender)?.ref;
  };
  expect(mark('zonal')).toBeUndefined();
  const auto = mark('man');
  expect(auto).toBe(away.tactic.lineup[9]); // modsat den centrale forsvarer i 4-4-2
  const chosen = away.tactic.lineup.find((id, i) => i > 0 && id !== auto)!;
  expect(mark('man', chosen)).toBe(chosen);
  expect(mark('man')).toBe(auto);
  expect(mark('zonal')).toBeUndefined();
}, 120_000);
