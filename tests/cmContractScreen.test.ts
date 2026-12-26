import { describe, expect, it } from 'vitest';
import { negWageOptions, negWageStart } from '../src/game/cmContractScreen';
import { GBP_2001 } from '../src/game/cmMoney';
import { cashRound, cashUnits } from '../src/i18n';

describe('Offer Contract: nulstil spillerens ugeløn med =', () => {
  it('et krav på £250.000 giver et lovligt tilbud ved samme viste loft som listens £120.000', () => {
    const allow = 120_000 / GBP_2001;
    const wage = negWageStart(Math.round(250_000 / GBP_2001), allow);
    const highest = negWageOptions(allow, GBP_2001).at(-1)!;
    const shown = (v: number) => cashRound(cashUnits(v, 'GBP'), 8, 'GBP');
    expect(wage).toBeLessThanOrEqual(allow);
    expect(shown(wage)).toBe(120_000);
    expect(shown(wage)).toBe(shown(highest));
  });

  it('bevarer det præcise krav på og under loftet samt uden et CM-loft', () => {
    const demand = Math.round(45_000 / GBP_2001);
    for (const allow of [demand, demand + 1, null]) expect(negWageStart(demand, allow)).toBe(demand);
    expect(negWageStart(demand, 0)).toBe(0);
  });
});
