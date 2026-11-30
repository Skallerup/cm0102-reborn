// Ejerens melding 30/11 (2001-databasen, FC København): Staff Search filtreret på Physio viste Lyudas Rumbutis, der ikke er fysioterapeut.
// Spillet filtrerede på sin egen rolle (de ledige fra databasen får rollen efter bedste egenskab – Rumbutis' Physiotherapy 18 → 'physio');
// originalens SearchFilters 0x807450 @0x807d08 prøver jobkoden +0x3d (med klub jobbet dér; uden klub landsholdsjobbet +0x28, ellers den
// bevarede jobkode – Rumbutis 5 = manager) mod grupperne 0x807d45: Manager 5/12, Assistant 6/7/13, Coach 8/15, Scout 9, Physio 10, Unemployed 0.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { cmStaffSearchJob, cmStaffSearchJobOk, STAFF_SEARCH_JOBS } from '../src/game/cmBoardGame';
import { cmDbJob } from '../src/game/cmStaff';

describe('Staff Search "Job" som originalen 0x807d08 – FC København 1.7.01 (3.9.68), ægte tilstand', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original-3968.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const fck = world.clubs.find((c) => /K.benhavn/.test(c[1]))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: fck, activeNations: [dk], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs();
  const all = Object.values(g.staff).filter((s) => s.club !== fck);

  it('Lyudas Rumbutis (ledig, jobkode 5) står under Manager, ikke Physio', () => {
    const r = all.find((s) => s.first === 'Lyudas' && s.last === 'Rumbutis')!;
    expect(r.club).toBe(0);
    expect(cmStaffSearchJobOk(g, r, 'physio')).toBe(false);
    expect(cmStaffSearchJobOk(g, r, 'manager')).toBe(true);
    expect(cmStaffSearchJobOk(g, r, 'free')).toBe(true);
  });

  it('alle i Physio-filtret har jobkode 10: ansatte fysioterapeuter + ledige med databasens job 10', () => {
    const shown = all.filter((s) => cmStaffSearchJobOk(g, s, 'physio'));
    expect(shown.length).toBeGreaterThan(100);
    for (const s of shown) {
      if (s.club) expect(s.role).toBe('physio');
      // uden klub: databasens job – eller (0x68f130 2a: +0x3d = 0) landsholdsjobbet +0x28, fx Mogens Kreutzfelt (landsholdets fysioterapeut)
      else if (!s.cmExtra || s.cmClub === undefined) expect(cmDbJob(s) || (s.cmNat && s.cmNat[0] >= 0 ? s.cmNat[1] : 0)).toBe(10);
    }
    // ingen ledig med en anden jobkode slipper igennem på evnerne alene
    const wrong = all.filter((s) => !s.club && s.role === 'physio' && cmDbJob(s) !== 10 && s.cmNat?.[1] !== 10 && cmStaffSearchJobOk(g, s, 'physio'));
    expect(wrong).toEqual([]);
  });

  it('hver person går igennem højst ét jobfilter (ud over Unemployed), og ansatte aldrig gennem Unemployed', () => {
    const roles = ['manager', 'assistant', 'coach', 'scout', 'physio'] as const;
    for (const s of all) {
      expect(roles.filter((r) => cmStaffSearchJobOk(g, s, r)).length).toBeLessThanOrEqual(1);
      if (s.club) expect(cmStaffSearchJobOk(g, s, 'free')).toBe(false);
      if (s.club) expect(STAFF_SEARCH_JOBS[s.role as 'coach'].includes(cmStaffSearchJob(g, s, false))).toBe(true);
    }
  });
});
