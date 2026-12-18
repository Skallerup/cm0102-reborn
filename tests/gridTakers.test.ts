import { beforeAll, describe, expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { squad } from '../src/game/state';
import { aiTactic } from '../src/game/sim';
import { withPenaltyTaker } from '../src/game/tactics';
import { Rng } from '../src/game/rng';
import { createGridMatch, GRID_UNKNOWN, randOf, type GridMatch } from '../src/game/engine/grid/gridMatch';
import { applyPlayerInstr, PI_ROWS, piSet, slotCmInstr, teamFromFlags } from '../src/game/engine/grid/tacticTable';
import type { Tactic } from '../src/game/types';

describe.each(['world-original', 'world'])('%s: managerens dødboldsskytter og instruktioner', (db) => {
  let h: number, a: number;
  beforeAll(() => {
    const world = readWorld(`public/data/${db}.json`);
    const eng = world.nations.findIndex(n => n.name === 'England');
    const id = (name: string) => world.clubs.find(c => c[1] === name)![0];
    h = id('Arsenal'); a = id('Liverpool');
    createGame(world, { managerName: 'T', managerNation: eng, clubId: h, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  }, 120_000);

  function start() {
    const rng = new Rng(7);
    const team = (club: number, opp: number) => {
      const tactic = aiTactic(club, opp, club === h);
      tactic.freeKicks = tactic.corners = tactic.lineup[1];
      tactic.freeKicksR = tactic.cornersR = tactic.lineup[2];
      tactic.penOrder = [tactic.lineup[0], tactic.lineup[3]];
      return { players: squad(club), tactic };
    };
    return createGridMatch(team(h, a), team(a, h), randOf(() => rng.next()), { ai: [false, false] });
  }
  function commit(game: GridMatch, side: 0 | 1, next: Tactic) {
    game.setTactic(side, next);
    for (let i = 0; i < 400 && game.m.tactics[side] !== next; i++) if (!game.tick()) break;
    expect(game.m.tactics[side]).toBe(next);
  }
  it.each([0, 1] as const)('side %i: nye frispark og hjørner i begge sider, også andetvalgene', (side) => {
    const game = start(), { m } = game;
    const t = m.tactics[side], xi = t.lineup;
    // Samme fire oplæg til skyttevalget med et fast rul, uden at ændre selve kampen.
    const pick = (state: number, x: number, absent = 0) => GRID_UNKNOWN.pickTaker({
      ...m, ballX: side ? 8 - x : x, ballY: side ? 1 : 10,
      gp: m.gp.filter(q => q.src.id !== absent),
    }, side, state, () => 0).src.id;
    const picks = (out = [0, 0, 0, 0]) => [pick(6, 3, out[0]), pick(6, 5, out[1]), pick(3, 0, out[2]), pick(3, 8, out[3])];
    expect(picks()).toEqual([xi[1], xi[2], xi[1], xi[2]]);
    const first = xi.slice(3, 7), second = xi.slice(7, 11);
    commit(game, side, { ...t, freeKicks: first[0], freeKicksR: first[1], corners: first[2], cornersR: first[3], takers2: second });
    expect(picks()).toEqual(first);
    expect(picks(first)).toEqual(second);
    expect(m.takers![1 - side][0]).toBe(m.tactics[1 - side].freeKicks);
  });

  it.each([0, 1] as const)('side %i: straffespark følger listen, også ved fravær, skift og rydning', (side) => {
    const game = start(), { m } = game;
    const t = m.tactics[side], xi = t.lineup;
    const pick = (absent = 0) => GRID_UNKNOWN.pickTaker({ ...m, gp: m.gp.filter(q => q.src.id !== absent) }, side, 5, () => 0).src.id;
    expect(pick()).toBe(xi[0]); // manageren har udpeget målmanden
    expect(pick(xi[0])).toBe(xi[3]);
    expect(GRID_UNKNOWN.pickTaker(m, side, 5, () => 0, new Set()).src.id).not.toBe(xi[0]); // ledig plads i straffesparkskonkurrence
    m.ai![side] = true;
    expect(pick()).not.toBe(xi[0]);
    m.ai![side] = false;
    commit(game, side, { ...t, penOrder: [xi[4], xi[5]] });
    expect(pick()).toBe(xi[4]);
    expect(pick(xi[4])).toBe(xi[5]);
    commit(game, side, withPenaltyTaker(m.tactics[side], xi[5]));
    expect(pick()).toBe(xi[5]);
    expect(pick(xi[5])).toBe(xi[4]);
    commit(game, side, { ...t, penalties: xi[0], penOrder: [] });
    expect(pick()).not.toBe(xi[0]);
    commit(game, side, withPenaltyTaker(m.tactics[side], xi[0]));
    expect(pick()).toBe(xi[0]);
    commit(game, side, { ...t, penalties: xi[0], penOrder: undefined });
    expect(pick()).toBe(xi[0]);
  });

  it('alle dialogvalg når den rigtige plads og afleveringsmotoren ved næste dødbold', () => {
    const game = start(), { m } = game, slot = 6;
    const player = m.gp.find(p => p.side === 0 && p.slot === slot)!;
    const other = m.gp.find(p => p.side === 0 && p.slot === slot + 1)!;
    const untouched = [other.instr, other.tacticByte, m.teamFlags[1]];
    const settings = [
      { mentality: 1, passing: 0, tackling: 0, closingDown: 1, offside: false, counter: true, menBehind: true },
      { mentality: 3, passing: 2, tackling: 2, closingDown: 2, offside: true, counter: false, menBehind: false },
      { mentality: 2, passing: 1, tackling: 1, closingDown: 1, offside: false, counter: false, menBehind: false },
    ];
    // Ét valg pr. række ad gangen. De længste rækker kræver fem ændringer.
    for (let i = 0; i < Math.max(...PI_ROWS.map(row => row.opts.length)); i++) {
      const t = m.tactics[0], team = settings[i % settings.length];
      let cm = slotCmInstr(t, slot);
      for (const row of PI_ROWS) cm = piSet(cm, row, row.opts[i % row.opts.length][1]);
      commit(game, 0, applyPlayerInstr({ ...t, team: { ...t.team, ...team } }, new Map([[slot, cm]])));
      expect(teamFromFlags(m.teamFlags[0])).toEqual(team);
      for (const row of PI_ROWS) {
        const word = row.tb ? player.tacticByte : Number((player.instr >> (row.hi ? 32n : 0n)) & 0xffffffffn);
        const selected = row.opts.filter(([, bit]) => word & bit);
        expect(selected, row.k).toEqual([row.opts[i % row.opts.length]]);
      }
      expect(player.view?.instr).toEqual({ lo: cm.lo, hi: cm.hi });
      expect([other.instr, other.tacticByte, m.teamFlags[1]]).toEqual(untouched);
    }
  });
});
