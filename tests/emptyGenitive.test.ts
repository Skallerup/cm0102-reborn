import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { newsBody, possessiveName } from '../src/ui/screens/common';
import { ensureLang, setLang } from '../src/i18n';
import type { NewsItem } from '../src/game/types';

// Nyheden 0xa964d8 ("{}<Selling Club>{s} <Player> has rejected …") uden sælgerklub må aldrig begynde med et ensomt "s" (ejerens fund 6/12)
const n = (params: Record<string, unknown>, key = 'cm.staffRejects'): NewsItem => ({ id: 1, date: '2001-08-01', cat: 'contract', key, params } as unknown as NewsItem);
const base = { last: 'Hamming', name: 'Ronald Hamming', club: 'Vejle', sid: 1 };

describe('tom genitiv', () => {
  it('possessiveName af tomt navn er tomt (alle sprog)', async () => {
    for (const l of ['en', 'da', 'sv', 'nb', 'de', 'fr']) { await ensureLang(l as 'da'); setLang(l as 'da'); expect(possessiveName(''), l).toBe(''); }
  });
  it('afvisning uden klub: da og en, også ældre nyheder med et gemt "s"', async () => {
    await ensureLang('da'); setLang('da');
    expect(newsBody(n({ ...base, from: '', fromDa: 's', fromEn: "'s" }))).toBe('Ronald Hamming har afvist kontrakttilbuddet fra Vejle.');
    expect(newsBody(n({ ...base, from: '', fromDa: '', fromEn: '' }, 'cm.staffRejectsFree'))).toBe('Ronald Hamming har afvist kontrakttilbuddet fra Vejle.');
    expect(newsBody(n({ ...base, from: 'Brøndby', fromDa: '', fromEn: '' }))).toBe('Brøndbys Ronald Hamming har afvist kontrakttilbuddet fra Vejle.');
    setLang('en');
    expect(newsBody(n({ ...base, from: '', fromDa: 's', fromEn: "'s" }))).toBe('Ronald Hamming has rejected the contract offer from Vejle.');
    expect(newsBody(n({ ...base, from: 'Celtic', fromEn: '' }))).toBe("Celtic's Ronald Hamming has rejected the contract offer from Vejle.");
  });
  it('putPen med tom klub: ingen ledende mellemrum eller "s"', () => {
    setLang('en');
    expect(newsBody(n({ ...base, club: '', clubFull: '', years: 3, worth: 1000, r1: '', r2: '' }, 'cm.rnh.putPen'))).not.toMatch(/^\s|^'?s\b/);
  });
});
