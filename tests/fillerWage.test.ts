import { describe, expect, it } from 'vitest';
import { payWage } from '../src/game/finance';

// Originalens fyldspillere (0x90e0a0) får kun staffpostens +0x4e (klubbens omdømme/5) – ingen kontrakt i CONTRACT_MANAGER, så de tæller ikke
// i klubbens lønsum. Før: FCK (menneske) viste 18–20 fyldspillere à £1.400 i lønsummen (£47.077 mod £21.877 for de rigtige spillere).
describe('fyldspillernes løn i økonomien', () => {
  it('en fyldspiller koster ingen løn', () => {
    expect(payWage({ virtual: 'active', contract: { wage: 1627.9, expires: '2007-02-06' } })).toBe(0);
    expect(payWage({ virtual: 'other', contract: { wage: 1627.9, expires: '2007-02-06' } })).toBe(0);
  });
  it('en rigtig spiller koster sin kontraktløn', () => {
    expect(payWage({ contract: { wage: 1000, expires: '2003-06-30' } })).toBe(1000);
    expect(payWage({ contract: null })).toBe(0);
  });
});
