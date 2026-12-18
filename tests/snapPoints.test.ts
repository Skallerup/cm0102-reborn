import { expect, it } from 'vitest';
import { snapPoints } from '../scripts/lib/snapPoints';

it('gemmer én gang ved datoens start og kan også gemme efter kamp på samme dato', () => {
  const points = snapPoints('0,2001-07-14,2');
  expect(points.take(0, '2001-07-14')).toBe(true);
  expect(points.take(1, '2001-07-14')).toBe(false);
  expect(points.take(2, '2001-07-14')).toBe(true);
  expect(() => points.verify(3)).not.toThrow();
});

it('afviser både manglende gem og gem ved slutpunktet uden sammenligning', () => {
  const points = snapPoints('0,2027-07-01');
  points.take(0, '2027-06-30');
  expect(() => points.verify(1)).toThrow('2027-07-01');
  points.take(1, '2027-07-01');
  expect(() => points.verify(1)).toThrow('Ingen skridt');
});
