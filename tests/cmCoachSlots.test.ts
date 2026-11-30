// Klubbens trænerpladser +0xd3/+0x19f (cmCoachSlots.ts): spilstartens id-orden med spillende trænere, huller ved afgang, første tomme plads.
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { coachSlots, syncCoachSlots } from '../src/game/cmCoachSlots';
import { clubCoaches } from '../src/game/cmTraining';

describe('trænerpladserne (+0xd3, +0x19f ×5)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const id = (n: string) => world.clubs.find((c) => c[1] === n)![0];
  it('spilstarten: databasens trænere i person-id-orden inkl. spillende trænere (oraklet 14/7-01 Leicester); afgang = hul, ny = første tomme', () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: id('Arsenal'), activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    const lei = id('Leicester City');
    const sl = coachSlots(g, lei);
    expect(sl.slice(1).map((s) => s?.last)).toEqual(['Andrews', 'Hamilton', 'Parker', 'Sims', 'Flowers']);
    expect(sl.filter((s) => s?.cmExtra).every((s) => s!.cmJob === 15)).toBe(true);
    expect(clubCoaches(g, lei).length).toBe(sl.filter(Boolean).length);
    // club.dat's pladser +0xd3/+0x19f (cmRaw.slots): en databaseperson står på sin plads i databasen, en ikke-indlæst efterlader et hul
    // (oraklet 14/7-01 Anderlecht: Vercauteren / – / – / Munaron / Renders) – udlandets klubber har ingen genererede trænere
    const db = (world as unknown as { cmRaw: { slots: Record<number, number[]> } }).cmRaw.slots;
    let n = 0;
    for (const c of Object.values(g.clubs)) {
      if (c.nation === eng) continue;
      coachSlots(g, c.id).forEach((s, i) => { if (s) { n++; expect(s.cmId).toBe(db[c.id][i]); } });
    }
    expect(n).toBeGreaterThan(50);
    const and = coachSlots(g, id('RSC Anderlecht')).map((s) => s?.last ?? '');
    expect(and[0]).toBe('Vercauteren');
    expect(and[4]).toBe('Renders');
    // Parker forlader klubben → tom plads; en ny træner går på første tomme plads (ikke bagerst)
    const parker = sl[3]!;
    parker.club = 0;
    syncCoachSlots(g);
    expect(coachSlots(g, lei).map((s) => s?.last ?? '')).toEqual([sl[0]?.last ?? '', 'Andrews', 'Hamilton', '', 'Sims', 'Flowers']);
    const free = Object.values(g.staff).find((s) => !s.club && !s.cmExtra && s.role === 'coach' && s.cmMem)!;
    free.club = lei;
    syncCoachSlots(g);
    expect(coachSlots(g, lei)[3]?.id).toBe(free.id);
  });
});
