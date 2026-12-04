import { describe, expect, it, afterAll } from 'vitest';
import { ensureLang, genitive, setLang, t } from '../src/i18n';

// Ejerens fejlmelding 5/12: "Neil Saunderss kontrakt udløber om seks måneder." – navne på s/x/z får apostrof (da/nb/de), intet i sv
describe('genitiv efter navne på s/x/z', () => {
  afterAll(() => setLang('en'));
  it('dansk: Saunders\' kontrakt, Hansens kontrakt', async () => {
    await ensureLang('da'); setLang('da');
    expect(t('scout.contractReminder.d6m', { scout: 'Neil Saunders' })).toBe("Neil Saunders' kontrakt udløber om seks måneder.");
    expect(t('scout.contractReminder.d6m', { scout: 'Ole Hansen' })).toBe('Ole Hansens kontrakt udløber om seks måneder.');
    expect(t('scout.contractReminder.d6m', { scout: 'Max Fox' })).toBe("Max Fox' kontrakt udløber om seks måneder.");
  });
  it('svensk uden s, norsk/tysk med apostrof, engelsk urørt', async () => {
    expect(genitive('{x}s kontrakt', 'x', 'Saunders', 'sv')).toBe('Saunders kontrakt');
    expect(genitive('{x}s kontrakt', 'x', 'Saunders', 'nb')).toBe("Saunders' kontrakt");
    expect(genitive('{x}s Vertrag', 'x', 'Klaus', 'de')).toBe("Klaus' Vertrag");
    expect(genitive('{x}s kontrakt', 'x', 'Hansen', 'nb')).toBe('{x}s kontrakt');
    expect(genitive('{x}son', 'x', 'Hans', 'da')).toBe('{x}son');
    expect(genitive("{x}s", 'x', 'Saunders', 'en')).toBe('{x}s');
    setLang('en');
    expect(t('scout.contractReminder.d6m', { scout: 'Neil Saunders' })).toContain("Neil Saunders's");
  });
});
