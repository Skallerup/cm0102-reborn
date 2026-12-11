// Ejerens fejl 3/12 (Barthez, Man Utd): efter en ny kontrakt med egen klub stod "Wants a new contract" (kontraktklagen +0x45 bit 2) stadig
// på Future-linjerne. sign_contract 0x4cf720 (0x4cf98d–0x4cf9cb) BEHOLDER den gamle kontrakts +0x45 ved et tilbud fra samme klub, men tilbuddets
// start +0x25 er i dag (0x861e14), så 0x5ce2d0's C (0x5d1... `+0x45 & 2` og < 60 dage siden +0x25) rydder bitten ved næste daglige gennemløb.
// Vores renewContract mistede kontraktens start (Contract.cmStart) → starten faldt tilbage til ankomsten (år tilbage), og bitten blev stående.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { answerPendingRenewals, humanRenewDemand, offerRenewalLater, renewContract } from '../src/game/transfers';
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
  // giver kontrakten tilbuddets status. Offer New Contract 0x4dd0f0: kontraktstatus 0 → Set Role At Club; Set MED valg → tilbuddet får rollen
  // (og klagen ryddes); Set UDEN valg → parameter 1 = 0 (0x4dd620) → Offer Contract 0xd = 0 (0x4de0dd → 0x4de19a), 0x85fc50 erstatter kun 0xff
  // (0x85fd73), kontrakten får 0, og klagen står – som originalen (K5 r35). (2) Forlængelser før 3/12 uden start: rettes ved indlæsning.
  it('status 0: med valgt rolle får kontrakten rollen, og klagen ryddes; uden valg (0x4dd620) bliver status 0 og klagen står som originalen', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.clubs[mu].wageBudget = 1e9;
    const zero = squad(mu).filter((x) => statusCode(x) === 0 && !x.injury);
    expect(zero.length).toBeGreaterThan(2);
    // raske spillere: en skadet (R3 0x5d115b: 0x62c400 = 2, +0x2c > 14) når ikke kontraktdelen med C den dag – spilstartens træningsskader
    // rammer efter hukommelsens nummerering (11/12: Ronnie Wallwork); høj moral: 0x5d1483 (+0x44 + 10·(moral − 10) < 25, rand(50) = 0) ligeså
    zero.forEach((p, i) => { if (i % 2) p.squadStatus = undefined; else p.squadStatus ??= 'rotation'; const c = cmContractOf(p); c.b45 = 2; c.b4e = 0; c.b44 = 0; p.morale = 20; });
    const chosen = zero.filter((_, i) => i % 2 === 0), none = zero.filter((_, i) => i % 2);
    for (const p of zero) {
      const d = humanRenewDemand(p, g.clubs[mu]);
      expect(renewContract(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('accepted');
    }
    for (const p of chosen) { expect(statusCode(p)).toBeGreaterThan(0); expect(p.squadStatus).toBeTruthy(); }
    for (const p of none) expect(statusCode(p)).toBe(0);
    for (let day = 1; day <= 2; day++) {
      g.date = addDays(g.date, 1);
      cmContractDaily(g, (id) => squad(id));
      for (const p of chosen) {
        expect(cmContractOf(p).b45 & 2).toBe(0);
        expect(cmFutureLines(g, p).map((l) => l.k).filter((k) => COMPLAINT.includes(k))).toEqual([]);
      }
      for (const p of none) expect(cmContractOf(p).b45 & 2).toBe(2);         // 0x5d11a0: status 0 → C springes over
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

  // Ejeren 4/12 (2): klassisk Offer New Contract → renewLater → svaret dagen efter (answerPendingRenewals → renewContract). Kontrakten bliver
  // tilbuddets (start i dag, ingen databasebonusser), nyheden contract.renewed sendes, og klagen ryddes. En kontrakt, der stadig har databasens
  // start og 0x85e960's bonusser (cmBonusGbp), er aldrig blevet fornyet – den røres ikke ved indlæsning.
  it('klassisk vej: renewLater → svaret næste dag fornyer, og klagen ryddes; uændret databasekontrakt røres ikke af reparationen', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = addDays(g.date, 200);
    g.clubs[mu].wageBudget = 1e9;
    const before = new Map(squad(mu).map((x) => [x.id, x.contract?.cmStart]));
    repairRenewStart(g);
    for (const x of squad(mu)) expect(x.contract?.cmStart).toBe(before.get(x.id));   // nyt spil: intet at rette
    const p = squad(mu).find((x) => x.last === 'Neville' && x.first === 'Phil')!;
    const q = squad(mu).find((x) => x.last === 'Neville' && x.first === 'Gary')!;
    for (const x of [p, q]) { const c = cmContractOf(x); c.b45 = 2; c.b4e = 0; }
    const d = humanRenewDemand(p, g.clubs[mu]);
    expect(offerRenewalLater(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('pending');
    g.date = addDays(g.date, 1);
    answerPendingRenewals();
    expect(p.contract!.cmStart).toBe(g.date);
    expect(p.contract!.cmBonusGbp).toBeUndefined();
    expect(g.news.some((n) => n.key === 'contract.renewed' && n.params.player === 'Phil Neville')).toBe(true);
    cmContractDaily(g, (id) => squad(id));
    expect(cmContractOf(p).b45 & 2).toBe(0);
    expect(cmContractOf(q).b45 & 2).toBe(2);                                      // ingen fornyelse: klagen står (som originalen)
    const qs = q.contract!.cmStart;
    repairRenewStart(g);
    expect(q.contract!.cmStart).toBe(qs);
  });

  it('indlæsning: forlængelse før 3/12 uden start, og nyheden er ude af ringen → start = indlæsningsdagen', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = addDays(g.date, 30);
    g.clubs[mu].wageBudget = 1e9;
    const p = squad(mu).find((x) => x.last === 'Neville' && x.first === 'Phil')!;
    const d = humanRenewDemand(p, g.clubs[mu]);
    expect(renewContract(p.id, d.wage, d.years, cmOfferStart(g, mu, d))).toBe('accepted');
    delete p.contract!.cmStart;                                                  // som før 3fc1a278
    g.news = g.news.filter((n) => n.key !== 'contract.renewed');                 // faldet ud af ringen
    const c = cmContractOf(p); c.b45 = 2;
    g.date = addDays(g.date, 40);
    repairRenewStart(g);
    expect(p.contract!.cmStart).toBe(g.date);
    g.date = addDays(g.date, 1);
    cmContractDaily(g, (id) => squad(id));
    expect(cmContractOf(p).b45 & 2).toBe(0);
    // gemt spil fra før 0x85e960-startdatoerne (ingen i klubben har en start): røres ikke
    for (const x of squad(mu)) if (x.contract) delete x.contract.cmStart;
    repairRenewStart(g);
    expect(squad(mu).every((x) => !x.contract?.cmStart)).toBe(true);
  });
});
