// Spejd en spiller (Action → Scout Player) i ægte tilstand med den originale database: originalens anmodning (cmScout.ts, 0x7f9290) – en
// spejder uden opgave ser ham i en kamp (0x7b5be0), rapporten 0x138e kommer som nyhed, og spillerens egenskaber vises (kendskab ≥ 45 = ikke "-").
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { applyAction } from '../src/game/actions';
import { runUntil } from '../src/game/sim';
import { knowledgeOf } from '../src/game/scouting';

describe('Scout Player (ægte tilstand, original DB, masking)', () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  it('anmodningen oprettes, og rapporten kommer efter en kamp med synlige egenskaber', async () => {
    createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 5, mode: 'authentic' });
    const g = gs();
    const scout = Object.values(g.staff).find((s) => s.club === g.userClub && s.role === 'scout');
    expect(scout, 'klubben har en spejder').toBeTruthy();
    // faste ellevere (de 11 højeste CA pr. klub): en ren reserve får ingen minutter, og rapporten udebliver da inden for de 40 dage –
    // hvem der er reserve afhænger af holdudtagelsen (rotation 0x6dbdc4, contention 0x48f150), så valget må ikke hvile på tilfældigt udtrukne spillere
    const startersOf = (club: number) => new Set(Object.values(g.players).filter((p) => p.club === club && !p.virtual).sort((a, b) => b.ca - a.ca || a.id - b.id).slice(0, 11).map((p) => p.id));
    const starters = new Map<number, Set<number>>();
    const unknown = Object.values(g.players).filter((p) => {
      if (!p.club || p.club === g.userClub || g.clubs[p.club].nation !== eng || knowledgeOf(p) >= 45 || p.ca <= 100 || p.ca >= 140) return false;
      if (!starters.has(p.club)) starters.set(p.club, startersOf(p.club));
      return starters.get(p.club)!.has(p.id);
    });
    const [target, second, ...extra] = unknown;
    const spare = extra.slice(0, 2); // reserver: en anmodning slettes uden rapport, hvis spilleren er skadet, når prøvetiden (30 dage, 0x7f8750) er slut
    // en igangværende søgning må ikke afbrydes af en spillerbestilling
    scout!.assignment = { kind: 'nation', target: eng, since: g.date, found: [] };
    expect(applyAction({ t: 'scout', staffId: scout!.id, assignment: { kind: 'player', target: target.id } })).toBe('ok');
    expect(applyAction({ t: 'scout', staffId: scout!.id, assignment: { kind: 'player', target: second.id } })).toBe('ok');
    for (const t of spare) expect(applyAction({ t: 'scout', staffId: scout!.id, assignment: { kind: 'player', target: t.id } })).toBe('ok');
    expect(applyAction({ t: 'scout', staffId: scout!.id, assignment: { kind: 'player', target: target.id } })).toBe('scout.already');
    expect(g.staff[scout!.id].assignment?.kind).toBe('nation');
    await runUntil({ autoPlay: true, maxDays: 40 });
    const reported = [target, second, ...spare].filter((t) => g.news.some((n) => n.key.startsWith('cmsr.') && n.link?.id === t.id));
    expect(reported.length, `cmsr-rapporter for mindst to af ${[target, second, ...spare].map((t) => t.id)}`).toBeGreaterThanOrEqual(2);
    for (const t of reported) expect(knowledgeOf(t)).toBeGreaterThanOrEqual(45);
    // søgningen kører videre (originalens opgave, cmScoutAsg.ts) – eller er slut efter sine otte runder
    expect(g.staff[scout!.id].assignment?.kind === 'nation' || g.news.some((n) => n.key === 'cmsn.a70614')).toBe(true);
  }, 600_000);
});
