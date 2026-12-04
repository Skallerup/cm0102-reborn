// Ejerens fejl 3/12 (Barthez, Man Utd): efter en ny kontrakt med egen klub stod "Wants a new contract" (kontraktklagen +0x45 bit 2) stadig
// på Future-linjerne. sign_contract 0x4cf720 (0x4cf98d–0x4cf9cb) BEHOLDER den gamle kontrakts +0x45 ved et tilbud fra samme klub, men tilbuddets
// start +0x25 er i dag (0x861e14), så 0x5ce2d0's C (0x5d1... `+0x45 & 2` og < 60 dage siden +0x25) rydder bitten ved næste daglige gennemløb.
// Vores renewContract mistede kontraktens start (Contract.cmStart) → starten faldt tilbage til ankomsten (år tilbage), og bitten blev stående.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { humanRenewDemand, renewContract } from '../src/game/transfers';
import { cmOfferStart } from '../src/game/cmBonusTab';
import { cmContractDaily, cmContractOf, statusCode } from '../src/game/cmPlayerData';
import { repairRenewStart } from '../src/game/save';
import { cmFutureLines } from '../src/game/cmTransferList';
import { addDays } from '../src/game/dates';

const COMPLAINT = ['agentBetter', 'paidDeserves', 'gladMoving', 'sadLeaving', 'lookingFuture', 'considerEnd', 'considering', 'extendContract', 'negotiate', 'wantsNew'];

describe('forlængelse med egen klub: kontraktklagen (+0x45 bit 2)', { timeout: 300_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0] as number;

  it('Barthez: bitten følger med i underskriften (0x4cf9c7), men ryddes næste dag (start < 60 dage); starten er i dag', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = addDays(g.date, 90);
    g.clubs[mu].wageBudget = 1e9;
    const p = squad(mu).find((x) => x.last === 'Barthez')!;
    expect(p).toBeTruthy();
    p.joined = '2000-05-31';
    const c = cmContractOf(p);
    c.b45 = 2; c.b4e = 0;
    const lines = () => cmFutureLines(g, p).map((l) => l.k).filter((k) => COMPLAINT.includes(k));
    expect(lines().length).toBe(1);
    const d = humanRenewDemand(p, g.clubs[mu]);
    expect(renewContract(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('accepted');
    expect(p.contract?.cmStart).toBe(g.date);                                   // tilbuddets +0x25 = i dag (0x861e14)
    expect(cmContractOf(p).b45 & 2).toBe(2);                                     // 0x4cf9c7: +0x45 kopieres fra den gamle kontrakt
    g.date = addDays(g.date, 1);
    cmContractDaily(g, (id) => squad(id));
    expect(cmContractOf(p).b45 & 2).toBe(0);                                     // 0x5ce2d0 C: start < 60 dage → bit 2 ryddes
    expect(lines()).toEqual([]);
  });
  // Ejeren 4/12: stadig "Wants a new contract"/"… negotiate a new contract" efter fornyelsen. (1) Spillere med trupstatus 0 i kontrakten (+0x4f >> 4):
  // 0x5ce2d0 hopper ved status 0 over C (0x5d11a0 → 0x5d2392), og vores forlængelse beholdt den gamle status – sign_contract 0x4cf9de–0x4cf9f3
  // giver kontrakten tilbuddets status (Set Role At Club; uden valg den forventede 0x4dd0f0). (2) Forlængelser før 3/12 uden start: rettes ved indlæsning.
  it('status 0 og uden valgt rolle: kontrakten får tilbuddets status, og klagen ryddes næste og næste dag', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.clubs[mu].wageBudget = 1e9;
    const zero = squad(mu).filter((x) => statusCode(x) === 0);
    expect(zero.length).toBeGreaterThan(2);
    zero.forEach((p, i) => { if (i % 2) p.squadStatus = undefined; const c = cmContractOf(p); c.b45 = 2; c.b4e = 0; });
    for (const p of zero) {
      const d = humanRenewDemand(p, g.clubs[mu]);
      expect(renewContract(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('accepted');
      expect(statusCode(p)).toBeGreaterThan(0);
      expect(p.squadStatus).toBeTruthy();
    }
    for (let day = 1; day <= 2; day++) {
      g.date = addDays(g.date, 1);
      cmContractDaily(g, (id) => squad(id));
      for (const p of zero) {
        expect(cmContractOf(p).b45 & 2).toBe(0);
        expect(cmFutureLines(g, p).map((l) => l.k).filter((k) => COMPLAINT.includes(k))).toEqual([]);
      }
    }
  });

  it('indlæsning: en forlængelse uden start (før 3/12) får nyhedens dato som start', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = addDays(g.date, 30);
    g.clubs[mu].wageBudget = 1e9;
    const p = squad(mu).find((x) => x.last === 'Barthez')!;
    p.joined = '2000-05-31';
    const d = humanRenewDemand(p, g.clubs[mu]);
    expect(renewContract(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('accepted');
    const day = g.date;
    delete p.contract!.cmStart;                                                  // som før 3fc1a278
    g.date = addDays(g.date, 5);
    repairRenewStart(g);
    expect(p.contract!.cmStart).toBe(day);
    p.contract!.cmStart = '2001-01-01';                                          // idempotent: en kendt start røres ikke
    repairRenewStart(g);
    expect(p.contract!.cmStart).toBe('2001-01-01');
  });
});
