// Bosman F414: originalens resultat i en dobbeltkamp (0x51f2f0) tæller kun udebanemål scoret inden for 90 minutter – et udebanemål i
// forlænget afgør ikke (uafgjort samlet → straffe).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { needsWinnerFn, newFixture, recordResult } from '../src/game/competitions';
import type { Competition } from '../src/game/types';

describe('udebanemål tæller kun inden for 90 minutter (F414)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const silk = world.clubs.find((c) => c[1].startsWith('Silkeborg'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: silk, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const [A, B] = Object.keys(g.clubs).map(Number).slice(1, 3);

  function tie(id: string) {
    const comp: Competition = { id, name: id, type: 'cup', nation: -1, tier: 1, clubs: [A, B], table: [], ties: [{ id: 1, a: A, b: B, legs: 2, stage: 'F', fx: [] }], stage: 'F', finished: false, pending: 0 };
    g.comps[id] = comp;
    const f1 = newFixture(id, g.date, A, B, 1, { stage: 'F', tieId: 1, leg: 1 });
    const f2 = newFixture(id, g.date, B, A, 2, { stage: 'F', tieId: 1, leg: 2 });
    recordResult(f1, { hg: 1, ag: 1, scorers: [] });   // A–B 1–1: B scorede ude 1
    return { comp, f2 };
  }

  it('needsWinner: udebanemål i forlænget (goals90) bliver ikke talt', () => {
    const { f2 } = tie('T1');
    const nw = needsWinnerFn(f2)!;
    // 2. kamp B–A: efter 90 min 2–1 (samlet 3–2 til B); A udligner i forlænget: 2–2 (samlet 3–3, A ude 2 mod B's 1 i 1. kamp)
    expect(nw(2, 1)).toBe(false);           // B foran samlet
    expect(nw(2, 2, [2, 1])).toBe(true);    // udebanemål efter 90 min: A 1 = B 1 → straffe (forlængelsens mål tæller ikke)
    expect(nw(2, 2)).toBe(false);           // uden goals90 ville forlængelsens udebanemål afgøre
  });

  it('resultatet: ag90 afgør, ikke forlængelsens mål', () => {
    const { comp, f2 } = tie('T2');
    // 3–3 samlet efter 120 min (A scorede ude 2 mål i 2. kamp, det ene i forlænget), straffe B vinder
    recordResult(f2, { hg: 2, ag: 2, et: true, ag90: 1, pens: [4, 3], scorers: [] });
    expect(comp.ties[0].winner).toBe(B);   // straffe (4–3 til hjemmeholdet B), ikke A på udebanemål
  });
});
