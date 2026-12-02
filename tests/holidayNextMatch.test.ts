// "Holiday until next match" (Bosman holiday_next.c): uspillet kamp fra i dag til og med i dag + 60 dage, ellers "Your club has no match in the next 60 days."
import { describe, expect, it } from 'vitest';
import { hasMatchWithin60 } from '../src/game/cmHoliday';
import { addDays } from '../src/game/dates';

describe('"Holiday until next match" – 60-dages-betingelsen', () => {
  const mk = (fx: Record<string, unknown>, club: number | null = 1) => ({ userClub: club, date: '2001-08-01', fixtures: fx }) as never;
  const f = (date: string, extra: object = {}) => ({ date, home: 1, away: 2, ...extra });
  it('kræver en uspillet kamp i vinduet', () => {
    expect(hasMatchWithin60(mk({ a: f('2001-08-01') }))).toBe(true);
    expect(hasMatchWithin60(mk({ a: f(addDays('2001-08-01', 60)) }))).toBe(true);
    expect(hasMatchWithin60(mk({ a: f(addDays('2001-08-01', 61)) }))).toBe(false);
    expect(hasMatchWithin60(mk({ a: f('2001-07-30') }))).toBe(false);
    expect(hasMatchWithin60(mk({ a: f('2001-08-05', { result: {} }) }))).toBe(false);
    expect(hasMatchWithin60(mk({ a: { date: '2001-08-05', home: 3, away: 4 } }))).toBe(false);
  });
  it('uden klub vises beskeden', () => {
    expect(hasMatchWithin60(mk({ a: f('2001-08-05') }, null))).toBe(false);
  });
});
