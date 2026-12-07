// Player Search' filtre som originalen (0x807450, dialogen 0x813140, egen trup 0x7b0e40) – FC København 1.7.01 (3.9.68), ægte tilstand:
// Language = hjemlandets tre sprog (+0x77/+0x78/+0x79) og flydende ≥ 4 (0x7c6830(spiller, 0, L, 1)); Contract Expired/Expiring/Unprotected;
// Include Squad Senior/Reserve deler truppen efter reserveholdet.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { CM_LANG_NAMES, cmSearchContractOk, cmSearchLanguageOk, cmSearchLanguages, cmSearchSquadOk } from '../src/game/cmPlayerSearch';
import { cmContractProtected } from '../src/game/cmApproachSign';
import { hasReserveTeam } from '../src/game/cmBTeam';

describe('Player Search-filtre (0x807450) – FC København 1.7.01, ægte tilstand', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original-3968.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const fck = world.clubs.find((c) => /K.benhavn/.test(c[1]))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: fck, activeNations: [dk], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  const g = gs();
  const ps = Object.values(g.players).filter((p) => !p.virtual);

  it('Language: Danish, English, German (som originalens dialog for en dansk manager)', () => {
    expect(cmSearchLanguages(g).map((L) => CM_LANG_NAMES[L])).toEqual(['Danish', 'English', 'German']);
  });

  it('Language Danish: alle danskere er med, få udlændinge', () => {
    const da = cmSearchLanguages(g)[0];
    const ok = ps.filter((p) => cmSearchLanguageOk(g, p, da));
    expect(ps.filter((p) => p.nation === dk).every((p) => cmSearchLanguageOk(g, p, da))).toBe(true);
    expect(ok.length).toBeLessThan(ps.length / 5);
  });

  it('Contract: Expired = uden kontrakt, Expiring kun med klub, Unprotected kun med kontrakt', () => {
    expect(ps.filter((p) => !p.club).every((p) => cmSearchContractOk(g, p, 'free', cmContractProtected))).toBe(true);
    expect(ps.filter((p) => cmSearchContractOk(g, p, 'expiring', cmContractProtected)).every((p) => p.club && p.contract)).toBe(true);
    expect(ps.filter((p) => cmSearchContractOk(g, p, 'unprotected', cmContractProtected)).every((p) => p.contract)).toBe(true);
  });

  it('Include Squad: Senior + Reserve = hele truppen (FCK har reservehold)', () => {
    const res = hasReserveTeam(g, fck);
    expect(res).toBe(true);
    const yes = ps.filter((p) => cmSearchSquadOk(g, p, '', res, null));
    const sen = ps.filter((p) => cmSearchSquadOk(g, p, 'senior', res, null));
    const rsv = ps.filter((p) => cmSearchSquadOk(g, p, 'reserve', res, null));
    expect(yes.length).toBe(ps.filter((p) => p.club === fck).length);
    expect(sen.length + rsv.length).toBe(yes.length);
    expect(rsv.every((p) => p.reserves)).toBe(true);
  });
});
