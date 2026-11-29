// Bestyrelsens "i Europa" (0x69a1a7-gulvet 6500/4275 og 0x699e82's europæiske dæmpning) er club +0x1db: turneringen, klubben er med i NU
// (−1, når den er slået ud) – ikke alle sæsonens deltagere. Før holdt en klub ude af Europa i august tillidsgulvet 6500 hele sæsonen og kunne
// aldrig fyres (ejerens FC København 29/11: rykket ned uden fyring).
import { describe, expect, it } from 'vitest';
import { boardEnv } from '../src/game/cmBoardGame';
import type { GameState } from '../src/game/types';

const comp = (id: string, name: string, clubs: number[], ties: unknown[]) => ({ id, name, type: 'continental', clubs, ties, table: [], fixtures: [] });

describe('bestyrelsen: i Europa = club +0x1db', () => {
  const g = {
    date: '2001-11-01', clubs: {}, staff: {}, nations: {}, fixtures: {},
    comps: {
      CL: comp('CL', 'Champions League', [1, 2, 3], [{ id: 1, a: 1, b: 2, legs: 2, winner: 2, stage: 'Q2', fx: [] }]),
      UIC: comp('UIC', 'Inter-Toto Cup', [4], []),
    },
  } as unknown as GameState;
  const env = boardEnv(g, g.date, g.date, true);
  it('slået ud → ikke i Europa (−1)', () => {
    expect(env.inEurope(1)).toBe(false);
    expect(env.inEuropeAny(1)).toBe(false);
  });
  it('videre → i Europa', () => {
    expect(env.inEurope(2)).toBe(true);
    expect(env.inEuropeAny(2)).toBe(true);
  });
  it('Inter-Toto Cup (330 = [0x9cf6f8]) tæller kun i inEuropeAny', () => {
    expect(env.inEurope(4)).toBe(false);
    expect(env.inEuropeAny(4)).toBe(true);
  });
});
