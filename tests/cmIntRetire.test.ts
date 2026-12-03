// Pension fra landsholdet (player_setup.cfg INT_RETIREMENT): spilstarten 0x76a4e0 → 0x7a30c0(4, 0) → 0x7a4a30 giver personen A-landsholdets klub
// som uvenklub (0x547e70); 0x547d30 springer ham over i udtagelsen (0x76cbe2) og erstatningerne (0x776060), og menneskets udtagelse 0x76db00
// afviser ham med 0xa5b4c8 (0x76dc35). Alan Shearer (Newcastle) står i filen.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmIntlRetiredFrom, selectSquad } from '../src/game/cmIntlSquad';
import { selectNationalSquad } from '../src/game/international';
import { natClubId } from '../src/game/cmVirtual';
import { CM_SETUP_INTRET } from '../src/game/data/cmPreseason';
import { en } from '../src/i18n/en';

describe('INT_RETIREMENT (0x7a4a30 / 0x547d30)', () => {
  it('Shearer er udtrådt af landsholdet: aldrig udtaget, og udtagelsen afviser ham', () => {
    expect(CM_SETUP_INTRET['3.9.60'].length).toBeGreaterThanOrEqual(30);
    const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
    const eng = world.nations.findIndex((x) => x.name === 'England');
    createGame(world, { managerName: 'T', managerNation: eng, clubId: world.clubs.find((c) => c[2] === 'Arsenal')![0], activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const shearer = Object.values(g.players).find((p) => p.first === 'Alan' && p.last === 'Shearer' && p.nation === eng)!;
    expect(shearer).toBeTruthy();
    for (const s of [0, 2] as const) expect(selectSquad(g, eng, s, null).ids).not.toContain(shearer.id);
    expect(cmIntlRetiredFrom(g, shearer)).toBe(true);
    expect(shearer.cmRel!.slice(3, 6)).toContain(natClubId(g, eng, false));       // staff +0x10..+0x18
    // en almindelig landsholdsspiller er ikke ramt
    const sq = selectSquad(g, eng, 0, null);
    expect(sq.ids.length).toBeGreaterThan(15);
    expect(sq.ids.some((id) => cmIntlRetiredFrom(g, g.players[id]))).toBe(false);
    // menneskets udtagelse (0x76db00): han kan ikke komme med
    g.manager.national = { nation: eng } as typeof g.manager.national;
    selectNationalSquad([shearer.id, ...sq.ids]);
    expect(g.manager.national!.picks).not.toContain(shearer.id);
    expect(g.manager.national!.picks!.length).toBe(sq.ids.length);
    // grunden på skærmen = exe-strengen 0xa5b4c8
    expect(en['intl.retiredIntl']).toBe('{player} has retired from international football.');
  }, 300_000);
});
