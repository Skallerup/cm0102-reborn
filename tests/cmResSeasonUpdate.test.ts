// 0x5d5ae0: baggrundsgrupperne (0x84b940) bygges om på dagen for en række uden land med en færdig turnering – oraklet (daysnap e1-keep):
// 15/8-2001 (Copa 2001 færdig), 20/6-2002 og 21/6-2002, ikke 25/7-2001.
import { describe, expect, it } from 'vitest';
import { cmResSeasonUpdate } from '../src/game/cmReserves';
import type { GameState } from '../src/game/types';

const game = (date: string, hist: { year: number; name: 'wc' | 'euro' | 'copa' | 'afcon' | 'asian' }[] = []) =>
  ({ date, activeNations: [], nations: [], intl: { results: [], history: hist.map((h) => ({ ...h, winner: 0, runnerUp: 1 })) } }) as unknown as GameState;

describe('cmResSeasonUpdate – rækkerne uden land', () => {
  it('som oraklet i sæson 1', () => {
    const copa = [{ year: 2001, name: 'copa' as const }];
    expect(cmResSeasonUpdate(game('2001-07-25', copa))).toBe(false);   // VM 2002 ikke færdig
    expect(cmResSeasonUpdate(game('2001-08-15', copa))).toBe(true);    // Copa 2001
    expect(cmResSeasonUpdate(game('2001-08-15'))).toBe(false);
    expect(cmResSeasonUpdate(game('2002-06-20', copa))).toBe(true);    // Interkontinental/Interamerikansk
    expect(cmResSeasonUpdate(game('2002-06-21', copa))).toBe(true);    // CL/UEFA/Intertoto/Supercup
    expect(cmResSeasonUpdate(game('2002-06-22', copa))).toBe(false);
  });
  it('senere år: VM 25/7, ACN 15/8, ny Copa-udgave nulstillet; dag i året i skudår', () => {
    const h = [{ year: 2002, name: 'wc' as const }, { year: 2002, name: 'afcon' as const }, { year: 2001, name: 'copa' as const }];
    expect(cmResSeasonUpdate(game('2002-07-25', h))).toBe(true);
    expect(cmResSeasonUpdate(game('2002-08-15', h))).toBe(true);
    expect(cmResSeasonUpdate(game('2003-08-15', h))).toBe(false);
    expect(cmResSeasonUpdate(game('2004-06-19'))).toBe(true);           // dag 170 i et skudår
    expect(cmResSeasonUpdate(game('2004-06-20'))).toBe(true);           // dag 171
    expect(cmResSeasonUpdate(game('2004-06-21'))).toBe(false);
  });
});
