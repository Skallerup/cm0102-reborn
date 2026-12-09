// Klassisk trup: spillere uden for EU (udlændinge i klubbens land) står i lilla (ejerens billede 9/12 af FC København 12/7-01:
// Zuma/Sydafrika og Ashvetia/Georgien lilla; danskere, Simpson/Sverige og Jónsson/Færøerne hvide). Reglen er antaget – se cmNonEuForeign.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost' } }; });
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmNonEuForeign } from '../src/game/cmPermit';

describe('lilla navne (ikke-EU-udlænding)', { timeout: 600_000 }, () => {
  it('FC København: Zuma og Ashvetia lilla, EU-spillere og danskere ikke', () => {
    const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
    const den = world.nations.findIndex((n) => n.name === 'Denmark');
    const fck = world.clubs.find((c) => c[1] === 'Football Club København')![0];
    createGame(world, { managerName: 'M S', managerNation: den, clubId: fck, activeNations: [den], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const purple = (last: string) => cmNonEuForeign(g, Object.values(g.players).find((x) => x.last === last && x.club === fck)!);
    expect(purple('Zuma')).toBe(true);
    expect(purple('Ashvetia')).toBe(true);
    for (const n of ['Simpson', 'Jónsson', 'Hansen', 'Kihlstedt']) expect(purple(n)).toBe(false);
  });
});
