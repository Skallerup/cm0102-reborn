import { describe, expect, it } from 'vitest';
import { ageCm, ageOn } from '../src/game/dates';

// 0x53ab90 (staff +0x18): årene minus 1, når fødselsdatoens dag i året er større end datoens. Oraklet dv3-snap 30/6-2002 (dag 180):
// født 30/6-1976 (dag 181, skudår) har byten 25 (ageOn 26) – 9 spillere med ageOn ≠ +0x18 den dag, 3 den 20/7-2001, 0 den 1/2-2002.
describe('ageCm (originalens alder 0x53ab90)', () => {
  it('dagen i året, ikke måned/dag', () => {
    expect(ageCm('1976-06-30', '2002-06-30')).toBe(25);
    expect(ageOn('1976-06-30', '2002-06-30')).toBe(26);
    expect(ageCm('1984-07-20', '2001-07-20')).toBe(16);
    expect(ageCm('1976-07-01', '2002-07-01')).toBe(25);   // dag 182 > 181
    expect(ageCm('1976-07-01', '2002-07-02')).toBe(26);
    // født i et almindeligt år, datoen i et skudår: fødselsdagen kommer en dag tidligt
    expect(ageCm('1983-06-30', '2004-06-29')).toBe(21);
    expect(ageOn('1983-06-30', '2004-06-29')).toBe(20);
  });
  it('som ageOn før 1/3 og uden fuld dato', () => {
    expect(ageCm('1980-02-15', '2002-02-15')).toBe(22);
    expect(ageCm('1980-02-16', '2002-02-15')).toBe(21);
    expect(ageCm('1980', '2002-02-15')).toBe(ageOn('1980', '2002-02-15'));
  });
});
