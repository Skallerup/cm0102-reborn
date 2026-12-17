// CM 01/02 0x727450: advarslerne før "Proceed to the match ?" – anfører, dødboldsskytter, udskiftere, under 11 (docs: src/game/preMatchCheck.ts).
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { preMatchWarnings } from '../src/game/preMatchCheck';

describe('advarsler før kampen (0x727450)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  it('ingen anfører, skytte på bænken, for få udskiftere, under 11', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const tac = g.tactic!;
    // ægte spil starter uden udtagelse (under 11 → Team Selection)
    expect(preMatchWarnings(g, undefined)!.tooFew).toBe(tac.lineup.filter(Boolean).length);
    const ps = Object.values(g.players).filter((p) => p.club === mu).sort((x, y) => y.ca - x.ca);
    tac.lineup = ps.slice(0, 11).map((p) => p.id); tac.bench = ps.slice(11, 16).map((p) => p.id);
    // fuldt hold: kun en evt. mangel i bænken kan advare
    tac.captain = 0;
    let w = preMatchWarnings(g, undefined)!;
    expect(w.tooFew).toBeNull();
    expect(tac.lineup).toContain(w.captain);
    tac.captain = tac.lineup[4];
    expect(preMatchWarnings(g, undefined)!.captain).toBeNull();
    // anfører på bænken = ikke blandt de 11
    const b = tac.bench.find(Boolean);
    if (b) { tac.captain = b; expect(preMatchWarnings(g, undefined)!.captain).not.toBeNull(); tac.captain = tac.lineup[4]; }
    tac.penalties = b ?? 0; tac.penOrder = undefined;
    w = preMatchWarnings(g, undefined)!;
    expect(w.takers).toEqual(b ? [b] : []);
    tac.penOrder = []; // manageren har ryddet listen, selv om det gamle enkeltvalg stadig er gemt
    expect(preMatchWarnings(g, undefined)!.takers).toEqual([]);
    // nedbrud 3/12 (v0.45.0): en dødboldsskytte, der ikke længere findes (slettet/pensioneret), gav 'reading first' i advarslen
    tac.freeKicks = 99999999; expect(g.players[99999999]).toBeUndefined();
    expect(preMatchWarnings(g, undefined)!.takers).not.toContain(99999999);
    tac.freeKicks = tac.lineup[0];
    tac.bench = [];
    w = preMatchWarnings(g, undefined)!;
    expect(w.subsFew).toBe(0);
    tac.lineup = tac.lineup.map((id, i) => (i === 0 ? 0 : id));
    expect(preMatchWarnings(g, undefined)!.tooFew).toBe(10);
  });
});
