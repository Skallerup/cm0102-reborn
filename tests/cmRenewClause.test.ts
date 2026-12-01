// Ejerens fejl 1/12 (FC Nordjylland, DKr): en egen spiller afviste forlængelsen hver gang, selvom tilbuddet var hans krav (løn og år).
// Årsag: kravet 0x85fc50 indeholder ofte en Minimum Fee Release Clause (+0x1d, beløbet +0x21), som 0x866830 ganger værdien op med; Offer
// Contract 0x4e06e0 starter som en kopi af kravet (klausulen med), men vores skærm udelod den – og rundede løn/signing-on – så værdien faldt
// under 0,6 af kravets, og 0x4ce4e0 sagde nej. Valutaen er ikke årsagen: tilbuddet sammenlignes i £-heltal (kontrakt +0xc).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { humanRenewDemand, renewContract } from '../src/game/transfers';
import { cmBonusStart, cmOfferStart } from '../src/game/cmBonusTab';
import { offerTerms } from '../src/game/cmTransferTalks';
import { cashUnits } from '../src/i18n';

describe('forlængelse: tilbuddet er en kopi af kravet med klausulerne (3.9.60, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const den = world.nations.findIndex((n) => n.name === 'Denmark');
  const fcn = world.clubs.find((c) => c[1] === 'Football Club Nordjylland')![0] as number;

  it('kravet med Minimum Fee-klausul: uden klausulen nej, med skærmens start (cmOfferStart) ja – også for små DKr-lønninger', () => {
    createGame(world, { managerName: 'M S', managerNation: den, clubId: fcn, activeNations: [den], lang: 'da', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = '2002-04-21';
    g.clubs[fcn].wageBudget = 1e9;
    let withClause = 0, fixed = 0, rejected = 0;
    for (const p of squad(fcn)) {
      const d = humanRenewDemand(p, g.clubs[fcn]);
      if (!d.clauses?.[1]) continue;
      withClause++;
      expect(cashUnits(d.wage, 'DKK')).toBeLessThan(10_000);          // små danske lønninger (DKr om ugen)
      const snap = JSON.stringify(p.contract), mor = p.morale;
      const without = renewContract(p.id, d.wage, d.years, { ...cmBonusStart(g, fcn, d.bonusGbp), ...(d.signOn ? { signOn: d.signOn } : {}) });
      p.contract = JSON.parse(snap); p.morale = mor;
      if (without === 'budget') continue;
      if (without === 'counter') rejected++;
      const start = cmOfferStart(g, fcn, d);
      expect(start.release).toBe(d.clauseFee);
      expect(renewContract(p.id, d.wage, d.years, start)).toBe('accepted');
      expect(p.contract?.cmClauses?.[1]).toBe(1);                       // sign_contract kopierer tilbuddets klausuler
      p.contract = JSON.parse(snap); p.morale = mor;
      fixed++;
    }
    expect(withClause).toBeGreaterThan(3);
    expect(fixed).toBeGreaterThan(3);
    expect(rejected).toBeGreaterThan(2);                                 // uden klausulen: nej (ejerens fejl)
  });

  it('offerTerms: Minimum Fee erstatter de andre klausuler (0x85f7a0), ellers bæres kravets øvrige klausuler', () => {
    const g = gs();
    expect(offerTerms(g, 300, 3, { release: 200_000, cmClauses: [1, 0, 0, 1, 0], cmClauseFee: 50_000 }).clauses).toEqual([0, 1, 0, 0, 0]);
    const t = offerTerms(g, 300, 3, { cmClauses: [1, 1, 0, 1, 0], cmClauseFee: 50_000 });
    expect(t.clauses).toEqual([1, 0, 0, 1, 0]);
    expect(t.clauseFee).toBe(50_000);
    expect(offerTerms(g, 300, 3, {}).clauses).toEqual([0, 0, 0, 0, 0]);
  });
});
