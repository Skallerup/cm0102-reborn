// Spillerskærmens "Condition"-mærkat (CM 01/02 staff_screens 0x875eee–0x876013): grænserne læst af exe'en (KJ838383 punkt 3 i indlæg 15).
import { describe, expect, it } from 'vitest';
import { jadednessLabel } from '../src/game/cmFitness';

describe('jadednessLabel (0x875eee)', () => {
  it('ingen mærkat ved kondition > 95 % og træthed ≥ −750', () => {
    expect(jadednessLabel(96, 1300, 40)).toBeNull();
    expect(jadednessLabel(100, -750, 0)).toBeNull();
  });
  it('Lacking match practice: træthed < −750 og < 10 kampe (også ved fuld kondition)', () => {
    expect(jadednessLabel(100, -751, 9)).toBe('practice');
    expect(jadednessLabel(90, -751, 10)).toBeNull();
  });
  it('In need of a rest: træthed > 1100 og > 30 kampe', () => {
    expect(jadednessLabel(95, 1101, 31)).toBe('rest');
    expect(jadednessLabel(95, 1100, 31)).toBeNull();
    expect(jadednessLabel(95, 1200, 30)).toBeNull();
  });
  it('Exhausted: træthed > 1225 (højst 30 kampe – ellers vinder "rest")', () => {
    expect(jadednessLabel(95, 1226, 30)).toBe('exhausted');
    expect(jadednessLabel(95, 1225, 5)).toBeNull();
    expect(jadednessLabel(95, 1226, 31)).toBe('rest');
  });
});
