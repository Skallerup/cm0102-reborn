// [0xae2d14] + 6·klub (cmEuroQual.ts): 0x684cd0's Europa-plads for afgjorte rækker, 0x519890's pokalvinder og 0x905c60's pladser
import { describe, expect, it } from 'vitest';
import type { GameState } from '../src/game/types';
import { cmEuroQualCup, cmEuroQualLeague, cmEuroQualOf, cmNationPlaces, EURO_CL, EURO_UEFA } from '../src/game/cmEuroQual';

const names = Array.from({ length: 52 }, (_, i) => `N${i}`);
const coef: Record<string, number[]> = Object.fromEntries(names.map((n, i) => [n, [100 - i, 0, 0, 0, 0, 0]]));
const mk = (): GameState => ({
  nations: { ...Object.fromEntries(names.map((n, i) => [i, { name: n }])), 99: { name: 'Scotland' } },
  clubs: { 1: { nation: 0 }, 2: { nation: 7 }, 3: { nation: 99 }, 4: { nation: 51 } },
  cmUefa: { year: 2001, coef: { ...coef, Scotland: [50, 0, 0, 0, 0, 0] }, pts: {}, entered: {} },
} as unknown as GameState);

describe('cmEuroQual', () => {
  it('0x903cc0/0x905c60: pladserne efter rang', () => {
    const g = mk();
    expect(cmNationPlaces(g, 0)).toEqual([4, 3]);
    expect(cmNationPlaces(g, 7)).toEqual([2, 4]);
    expect(cmNationPlaces(g, 51)).toEqual([0, 0]);
  });
  it('0x684cd0: CL inden for cl, UEFA til cl + uefa − 1, kun øverste division, ikke Skotland, første plads holder', () => {
    const g = mk();
    cmEuroQualLeague(g, 1, 4, true); expect(cmEuroQualOf(g, 1)).toBe(EURO_CL);
    cmEuroQualLeague(g, 1, 6, true); expect(cmEuroQualOf(g, 1)).toBe(EURO_CL);
    cmEuroQualLeague(g, 2, 5, true); expect(cmEuroQualOf(g, 2)).toBe(EURO_UEFA);
    const h = mk();
    cmEuroQualLeague(h, 2, 6, true); expect(cmEuroQualOf(h, 2)).toBe(-1);
    cmEuroQualLeague(h, 1, 1, false); expect(cmEuroQualOf(h, 1)).toBe(-1);
    cmEuroQualLeague(h, 3, 1, true); expect(cmEuroQualOf(h, 3)).toBe(-1);
  });
  it('0x519890: ligacuppen altid UEFA, pokalen kun uden plads', () => {
    const g = mk();
    cmEuroQualLeague(g, 1, 1, true);
    cmEuroQualCup(g, 1, 0, false, true); expect(cmEuroQualOf(g, 1)).toBe(EURO_CL);
    cmEuroQualCup(g, 1, 0, true, false); expect(cmEuroQualOf(g, 1)).toBe(EURO_UEFA);
    cmEuroQualCup(g, 2, 7, false, false); expect(cmEuroQualOf(g, 2)).toBe(-1);
  });
});
