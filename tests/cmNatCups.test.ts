// (3/12) Scottish Cup (ScoFaCup::collect_entrants 0x7edaf0) og Taça de Portugal (PorCup::collect_entrants 0x7ce220) som originalen (cmCups.ts):
// divisionerne er nøgleglobalerne (KEY_COMP_GLOBALS – SCO 34/35/36/37, POR 46/47/48/49/50/51/106), "A Lower Division" = 357.
import { describe, expect, it } from 'vitest';
import { CM_CUP_ENTRANTS, POR_ENTRANTS, SCO_ENTRANTS, cmCupRoundShape, cmPorCupEntrants, cmScoCupEntrants } from '../src/game/cmCups';
import type { Club, GameState } from '../src/game/types';

function world(spec: [number, number, number][]): GameState {
  const clubs: Record<number, Club> = {};
  const fin: Record<number, number[]> = {};
  let id = 1;
  for (const [n, div, nation] of spec) for (let i = 0; i < n; i++) { clubs[id] = { id, name: `K${id}`, nation, league: `HN${nation}`, rep: 20 } as Club; fin[id] = [div, 0, 0, 0]; id++; }
  return { clubs, leagues: {}, cmFinRaw: fin, cmLowerDiv: 357, clubRep: {} } as unknown as GameState;
}
const seq = (vals: number[]) => { let i = 0; return (n: number) => vals[i++ % vals.length] % n; };
const lcg = () => { let s = 7; return (n: number) => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s % n; }; };

describe('Scottish Cup – collect_entrants 0x7edaf0', () => {
  it('50: 8 amatører + Second/Third blandet, First (ombyttet) og Premier', () => {
    const g = world([[12, 34, 160], [18, 357, 160], [3, 357, 60], [10, 35, 160], [10, 36, 160], [10, 37, 160]]);
    const e = cmScoCupEntrants(g, 160, lcg());
    expect(e.length).toBe(SCO_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 28).filter((c) => div(c) === 357).length).toBe(8);
    expect(e.slice(0, 28).every((c) => [357, 36, 37].includes(div(c)) && g.clubs[c].nation === 160)).toBe(true);
    expect(e.slice(28, 38).every((c) => div(c) === 35)).toBe(true);
    expect(e.slice(38)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(CM_CUP_ENTRANTS.SCO).toBe(cmScoCupEntrants);
  });
  it('rundetabellen SCO: R1 16, R2 + 12, R3 + 22', () => {
    expect([1, 2, 3].map((r) => cmCupRoundShape('SCO', 2001, r))).toEqual([[16, 8, 16, 0], [20, 10, 12, 16], [32, 16, 22, 28]]);
  });
});

describe('Taça de Portugal – collect_entrants 0x7ce220', () => {
  it('164: II B + 3. division/amatører højst 128, Second League, Premier; sidste plads ↔ n − rand(18) − 1', () => {
    const g = world([[18, 46, 149], [60, 357, 149], [20, 48, 149], [20, 49, 149], [20, 50, 149], [97, 51, 149], [18, 47, 149]]);
    const e = cmPorCupEntrants(g, 149, seq([0]));
    expect(e.length).toBe(POR_ENTRANTS);
    const div = (c: number) => g.cmFinRaw![c][0];
    expect(e.slice(0, 60).every((c) => [48, 49, 50].includes(div(c)))).toBe(true);
    expect(e.slice(60, 120).every((c) => div(c) === 357)).toBe(true);   // amatørerne (id'er før 3. division), så 3. division til 128
    expect(e.slice(120, 128).every((c) => div(c) === 51)).toBe(true);
    expect(e.slice(128, 146).every((c) => div(c) === 47)).toBe(true);
    expect(e.slice(146).every((c) => div(c) === 46)).toBe(true);
    const e2 = cmPorCupEntrants(g, 149, seq([5]));
    expect(e2[163]).toBe(e[158]);
    expect(e2[158]).toBe(e[163]);
  });
});
