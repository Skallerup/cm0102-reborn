import { expect, it } from 'vitest';
import { newTactic, penaltyOrder, withPenaltyTaker } from '../src/game/tactics';

it('skift af førstevalg i kladden bevarer resten og ændrer ikke den gældende taktik', () => {
  const t = { ...newTactic('4-4-2'), penalties: 7, penOrder: [7, 9, 10] };
  const next = withPenaltyTaker(t, 9);
  expect(penaltyOrder(next)).toEqual([9, 7, 10]);
  expect(next.penalties).toBe(9);
  expect(penaltyOrder(t)).toEqual([7, 9, 10]);
  expect(penaltyOrder(withPenaltyTaker(next, 0))).toEqual([]);
});

it.each([{ penOrder: [] }, { penOrder: undefined }])('valg efter ryddet liste eller enkeltvalg genindsætter ikke den gamle skytte (%j)', ({ penOrder }) => {
  const t = { ...newTactic('4-4-2'), penalties: 7, penOrder };
  expect(penaltyOrder(withPenaltyTaker(t, 9))).toEqual([9]);
});
