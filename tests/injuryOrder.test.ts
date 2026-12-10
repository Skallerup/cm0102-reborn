// Injury::daily_update 0x62b7b0 (0x62b8bf–0x62b8e9): rand([0xae2364]) peger direkte ind i staff-tabellen ([0xae23bc] + 0x6e·idx) – hukommelsens
// staff-id-rækkefølge (cmMemNumber: Player/Staff.cmMemId, GameState.cmMemN), spillere og ikke-spillere blandet. En post uden spillerpost (+0x61 = 0)
// er et hul: trækkes om uden at tælle (0x62b8e9 dec [esp+0x14]). Før trak porten spillerne først og ikke-spillerne bagefter (injury-order 11/12).
import { describe, expect, it } from 'vitest';
import { injuryDaily, newFit, type FitCtx } from '../src/game/cmFitness';
import { injuryPool } from '../src/game/cmFitnessGame';
import { ATTRS } from '../src/game/attributes';
import type { GameState, Player } from '../src/game/types';

const today = Math.round(Date.UTC(2001, 7, 16) / 86400000);   // torsdag 16/8-2001
const mk = (id: number, mem?: number) => ({ id, attrs: new Array(ATTRS.length).fill(10), pos: [1], club: 1, cmMemId: mem, cmFit: { ...newFit(today), load: 60 } }) as unknown as Player;

describe('0x62b7b0: trækket i staff-tabellens id-rækkefølge', () => {
  it('injuryPool: tabellen har [0xae2364] pladser, spilleren på sin cmMemId, resten huller', () => {
    const a = mk(7, 3), b = mk(2, 1), c = mk(9);   // c uden plads (ikke i hukommelsen ved starten)
    const g = { cmMemN: 6, players: {}, staff: {} } as unknown as GameState;
    const pool = injuryPool(g, [a, b, c]);
    expect(pool.ps.length).toBe(6);
    expect(pool.staff).toBe(0);
    expect(pool.ps.map((p) => p?.id ?? -1)).toEqual([-1, 2, -1, 7, -1, -1]);
  });
  it('injuryDaily: indekset rammer posten direkte, et hul trækkes om uden at tælle', () => {
    const A = mk(1, 1), B = mk(2, 3);
    const tab = [undefined, A, undefined, B];
    const g = { clubs: { 1: { nation: 0 } }, date: '2001-08-16', cmFitStart: '2001-07-14' } as unknown as GameState;
    const seq = [0, 1, 2, 3]; let k = 0; const ns: number[] = []; const hit: number[] = [];
    const c = { g, today, rand: (n: number) => { ns.push(n); return seq[k++ % 4]; }, job: (p: Player) => { hit.push(p.id); return 12; } } as unknown as FitCtx;
    injuryDaily(c, [A, B], 0, tab);
    // n = max(10, 4/150) = 10 talte træk; hvert andet er et hul → 20 rand(4)
    expect(ns).toEqual(new Array(20).fill(4));
    expect(hit).toEqual([1, 2, 1, 2, 1, 2, 1, 2, 1, 2]);
  });
});

describe('0x62b7b0: gemt spil med en regen uden plads', () => {
  it('får én gang en fast plads bag tabellen i id-rækkefølge og kan trækkes – også efter gem/indlæs', () => {
    const a = mk(5, 0);
    const r1 = { ...mk(900), regen: true, regenOf: 12 } as Player, r2 = { ...mk(800), regen: true, regenOf: 13 } as Player;
    const g = { cmMemN: 3, players: {}, staff: {} } as unknown as GameState;
    const pool = injuryPool(g, [a, r1, r2]);
    expect(pool.ps.length).toBe(5);
    expect([r2.cmSlot, r1.cmSlot]).toEqual([3, 4]);
    expect(pool.ps.map((p) => p?.id ?? -1)).toEqual([5, -1, -1, 800, 900]);
    // gemt og indlæst: pladsen følger med og ændres ikke; en ny regen uden plads kommer bagerst
    const [a2, s1, s2] = JSON.parse(JSON.stringify([a, r1, r2])) as Player[];
    const r3 = { ...mk(700), regen: true, regenOf: 14 } as Player;
    const pool2 = injuryPool(g, [a2, s1, s2, r3]);
    expect([s2.cmSlot, s1.cmSlot, r3.cmSlot]).toEqual([3, 4, 5]);
    expect(pool2.ps.map((p) => p?.id ?? -1)).toEqual([5, -1, -1, 800, 900, 700]);
  });
});
