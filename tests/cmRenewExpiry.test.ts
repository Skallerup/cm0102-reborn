// Ejerens fejl 5/12 (Mansfield, DKr, 27/12-2003): "Matt Brown har sagt nej til dit kontrakttilbud. Han vil have 2.200DKr om ugen i 3 år" –
// selvom tilbuddet var præcis det. Årsag: kravet 0x85fc50 udløber i juni år(i dag) + år (humanRenewDemand regner årene sådan), men
// renewContract gav tilbuddet renewalExpiry, der fra september til december lagde et år til. Den længere kontrakt gav 0x866830-værdien
// ~0,75 af kravets, og 0x4ce4e0 sagde nej. Nu er tilbuddets udløb offerTerms' (juni år(i dag) + år), som skærmen viser.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { humanRenewDemand, renewContract } from '../src/game/transfers';
import { cmOfferStart } from '../src/game/cmBonusTab';
import { cashUnits } from '../src/i18n';

describe('forlængelse midt i sæsonen: tilbuddet på præcis kravet accepteres (3.9.60, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mans = world.clubs.find((c) => c[1] === 'Mansfield Town')![0] as number;

  it('27/12: kravets løn og år (i €, rundet til hele DKr og til hele £) giver ja, og kontrakten udløber i juni år + år', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mans, activeNations: [eng], lang: 'da', masking: true, seed: 1, mode: 'authentic' });
    const g = gs();
    g.date = '2001-12-27';
    g.clubs[mans].wageBudget = 1e9;
    let n = 0;
    for (const p of squad(mans)) {
      const d = humanRenewDemand(p, g.clubs[mans]);
      const snap = JSON.stringify(p.contract), mor = p.morale, st = p.squadStatus;
      // tilbuddet som skærmen sender det: kravet (€), eller det viste beløb i DKr / £ omregnet tilbage
      for (const wage of [d.wage, cashUnits(d.wage, 'DKK') / 7.46, cashUnits(d.wage, 'GBP') / 0.86]) {
        const res = renewContract(p.id, wage, d.years, cmOfferStart(g, mans, d));
        if (res === 'budget') continue;
        expect(res, `${p.last} ${wage}`).toBe('accepted');
        expect(p.contract?.expires).toBe(`${2001 + d.years}-06-30`);
        p.contract = JSON.parse(snap); p.morale = mor; p.squadStatus = st; p.renewal = undefined;
        n++;
      }
    }
    expect(n).toBeGreaterThan(40);
  });
});
