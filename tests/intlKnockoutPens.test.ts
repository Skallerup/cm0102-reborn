// Spillerfejl 6/12: i VM (og Afrikamesterskabet, EM …) gik hver knockoutkamp i forlænget og straffe – også ved 0-1 efter 90 minutter –
// fordi playNation gav motoren needsWinner = () => true. Originalen: enkeltkamp → forlænget → straffe kun ved lige stilling.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { playNation, ranked } from '../src/game/international';
import { repairIntlPens } from '../src/game/save';

describe('slutrundernes knockoutkampe', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  it('straffe kun ved lige stilling – en klar vinder går videre uden straffe', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 5, mode: 'authentic' });
    const r = ranked();
    let decided = 0;
    for (let i = 0; i < 6; i++) {
      const a = r[i], b = r[r.length - 20 - i];
      for (const kind of ['wc', 'afcon'] as const) {
        const res = playNation(a, b, kind, 'R16', true);
        if (res.hg !== res.ag) {
          decided++;
          expect(res.pens).toBeUndefined();
        } else expect(res.pens).toBeTruthy();                  // lige efter forlænget → straffe med en vinder
        if (res.pens) expect(res.pens[0]).not.toBe(res.pens[1]);
      }
    }
    expect(decided).toBeGreaterThan(0);
    // gemte spil: '(straffe)' fjernes fra afgjorte enkeltkampe, ikke fra lige kampe
    const g = gs();
    g.fixes = (g.fixes ?? []).filter((x) => x !== 'intlPens');
    g.intl!.tournament = { name: 'wc', year: 2002, groups: [], table: {}, stage: 'QF', ko: [
      { stage: 'R16', a: 1, b: 2, hg: 0, ag: 1, pens: true, winner: 2 }, { stage: 'R16', a: 3, b: 4, hg: 1, ag: 1, pens: true, winner: 3 }] };
    g.intl!.results.push({ date: '2002-06-15', home: 1, away: 2, hg: 0, ag: 1, kind: 'wc', stage: 'R16', pens: [3, 4] });
    repairIntlPens(g);
    expect(g.intl!.tournament.ko.map((k) => k.pens)).toEqual([false, true]);
    expect(g.intl!.results.at(-1)!.pens).toBeUndefined();
  }, 180000);
});
