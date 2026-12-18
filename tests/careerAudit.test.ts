import { expect, it } from 'vitest';
import { checkSeasons, checkSquads } from '../scripts/lib/soakChecks';

it('en manglende eller oversprunget sæson må ikke tælle som et gennemført forløb', () => {
  expect(checkSeasons(2001, 5, 2005, 4)).toContain('4/5');
  expect(checkSeasons(2001, 5, 2006, 4)).toContain('4/5');
  expect(checkSeasons(2026, 5, 2031, 5)).toBeUndefined();
});

it('opdager både en manglende spiller og den gamle klubs ugyldige henvisning efter et skifte', () => {
  const players = { 1: { id: 1, club: 20 }, 2: { id: 2, club: 0 }, 3: { id: 3, club: 10 } };
  const clubs = { 10: {}, 20: {} }, errors: string[] = [];
  checkSquads(players, clubs, [[10, [3]], [20, [1]]], reason => errors.push(reason));
  expect(errors).toEqual([]);
  checkSquads(players, clubs, [[10, [1, 2, 3, 3]], [20, []], [40, [9]]], reason => errors.push(reason));
  expect(errors).toEqual([
    'spiller 1 i trup 10, tilhører 20', 'spiller 2 i trup 10, tilhører 0', 'spiller 3 gentaget i trup 10',
    'trup for ukendt klub 40', 'ukendt spiller 9 i trup 40', 'spiller 1 mangler i trup 20',
  ]);
});
