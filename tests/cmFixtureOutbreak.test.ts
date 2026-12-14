// FIXTURE_MANAGER 0x5ab3c0 (add_fixture 0x5aaa97): sygdomsudbrud type 3 for hold, der spiller på et stadion i et land med nation +0x7e = 3.
// Oraklet 22/8-01 (post-6b4360-233-2001, CL-gruppernes oprettelse): Ararat Yerevan (stadion i Yerevan, Armenien +0x7e 3) hjemme mod Nantes,
// Manchester United og Dortmund → 3× 0x62e820(kampdato − 1, 3, udeholdet, Armenien) → 3× rand(15); hjemmeholdet (samme land) intet.
import { describe, expect, it } from 'vitest';
import { fixtureOutbreak } from '../src/game/cmCalendar';
import { addOutbreak, dayNum } from '../src/game/cmFitness';
import type { Fixture, GameState } from '../src/game/types';

const ARM = 9, FRA = 69;
function game(): GameState {
  return {
    date: '2001-08-22', seed: 1, options: { mode: 'authentic' }, dbKind: 'cm0102', dbYear: 2001, season: 2001,
    clubs: { 1: { id: 1, nation: ARM }, 2: { id: 2, nation: FRA }, 3: { id: 3, nation: FRA } },
    cmCrowd: { 1: [0, 0, 0, 10, 3909, 0, -1, -1, -1], 2: [0, 0, 0, 11, 500, 0, -1, -1, -1] },
    cmCityNat: { 3909: ARM, 500: FRA }, cmNation7e: Object.assign(Array(80).fill(1), { [ARM]: 3 }),
  } as unknown as GameState;
}
const fx = (home: number, away: number, date: string) => ({ id: 7, comp: 'CL', date, home, away } as unknown as Fixture);

describe('0x5ab3c0 sygdomsudbrud ved kampoprettelsen', () => {
  it('kun udeholdet fra et andet land, kun stadionland med +0x7e = 3, kun årets kampe', () => {
    const g = game();
    for (let id = 1; id <= 300; id++) fixtureOutbreak(g, { ...fx(1, 2, '2001-09-12'), id });
    const n = g.cmOutbreaks?.length ?? 0;
    expect(n).toBeGreaterThan(5);                                                // ≈ 300/15
    expect(n).toBeLessThan(45);
    for (const o of g.cmOutbreaks!) expect(o).toEqual({ d: dayNum('2001-09-12') - 1, t: 3, club: 2, fx: ARM });
    for (let id = 1; id <= 300; id++) {
      fixtureOutbreak(g, { ...fx(2, 1, '2001-09-12'), id });                     // stadionet i Frankrig (+0x7e 1)
      fixtureOutbreak(g, { ...fx(1, 3, '2002-03-12'), id });                     // næste års kamp (FIXTURE_MANAGER +0x1130 ≠ kampens år)
    }
    expect(g.cmOutbreaks!.length).toBe(n);
  });
  it('0x62e820: rand(15) = 0 → post {dato, 3, klub, land}; ellers intet; landshold aldrig', () => {
    const g = game();
    const seq = [3, 0, 0];
    let k = 0;
    const rand = (n: number) => { expect(n).toBe(15); return seq[k++]; };
    addOutbreak({ g, rand }, 100, 3, 2, ARM);
    expect(g.cmOutbreaks ?? []).toEqual([]);
    addOutbreak({ g, rand }, 100, 3, 2, ARM);
    expect(g.cmOutbreaks).toEqual([{ d: 100, t: 3, club: 2, fx: ARM }]);
    addOutbreak({ g, rand }, 100, 3, -1005, ARM);
    expect(k).toBe(3);
    expect(g.cmOutbreaks!.length).toBe(1);
  });
});
