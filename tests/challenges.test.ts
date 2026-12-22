import { afterEach, expect, it } from 'vitest';
import { setGame } from '../src/game/state';
import { challengeById } from '../src/game/challenges';
import type { GameState } from '../src/game/types';

afterEach(() => setGame(null));

// Sæsonskiftet har allerede flyttet klubben, men tabellen er fra den spillede sæson.
function result(club: number, tier: number, pos: number, challenge = 'depor-return') {
  const clubs = [1, 2, 3, 4, 5];
  if (pos) clubs[pos - 1] = club;
  const g = {
    clubs: { [club]: { league: 'upper' } }, leagues: { upper: { tier: 1 } },
    fixtures: {}, players: {}, rng: 11,
    comps: { played: {
      type: 'league', tier, clubs: pos ? clubs : [...clubs, club],
      table: clubs.map((id, i) => ({ club: id, pts: 75 - i })),
    } },
  } as unknown as GameState;
  setGame(g);
  return challengeById(challenge)!.check(g, club);
}

it.each([3005, 2405])('Super Depor (%i) kræver top fire i selve LaLiga', club => {
  expect(result(club, 1, 4)).toBe(true);
  expect(result(club, 1, 5)).toBe(false);
  expect(result(club, 2, 1)).toBe(false);
});

it('en manglende tabelrække er ikke en topplacering', () => {
  expect(result(7023, 1, 0, 'united-broke')).toBe(false);
});

it('ved et rent oprykningsmål tæller den nye liga stadig', () => {
  expect(result(8676, 2, 1, 'wrexham-dream')).toBe(true);
});
