import { expect, it } from 'vitest';
import { findings, virtualRating } from '../scripts/lib/soakChecks';

it('tæller alle fejl uden at startdata kan fortrænge en senere sæsonfejl', () => {
  const errors = findings('✗', 2);
  const lines: string[] = [];
  for (let i = 0; i < 510; i++) errors.add(`start: ${i}`);
  errors.flush('start', line => lines.push(line));
  errors.add('sæson 2031: ukendt klub');
  errors.flush('sæson 2031', line => lines.push(line));
  expect(errors.total).toBe(511);
  expect(lines).toHaveLength(4);
  expect(lines[2]).toContain('508');
  expect(lines[3]).toBe('✗ sæson 2031: ukendt klub');
});

it('accepterer kun ens, signerede nul- eller minusværdier for markerede fyldspillere', () => {
  expect(virtualRating({ virtual: 'active', ca: -101, pa: -101 })).toBe(true);
  expect(virtualRating({ virtual: 'other', ca: 0, pa: 0 })).toBe(true);
  expect(virtualRating({ ca: 0, pa: 0 })).toBe(false);
  expect(virtualRating({ ca: -101, pa: -101 })).toBe(false);
  expect(virtualRating({ virtual: 'active', ca: -3, pa: -2 })).toBe(false);
  expect(virtualRating({ virtual: 'other', ca: -32769, pa: -32769 })).toBe(false);
});
