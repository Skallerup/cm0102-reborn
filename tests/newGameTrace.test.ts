// Markøren for nyt spil: spor, NewGameInterrupted mod NewGameAbandoned (pagehide).
import { describe, expect, it, vi, beforeEach } from 'vitest';
const h = vi.hoisted(() => {
  const ls = new Map<string, string>();
  const ev = new Map<string, ((e: any) => void)[]>();
  const add = (n: string, f: (e: any) => void) => ev.set(n, [...(ev.get(n) ?? []), f]);
  const rm = (n: string, f: (e: any) => void) => ev.set(n, (ev.get(n) ?? []).filter((x) => x !== f));
  (globalThis as any).localStorage = { getItem: (k: string) => ls.get(k) ?? null, setItem: (k: string, v: string) => void ls.set(k, v), removeItem: (k: string) => void ls.delete(k) };
  (globalThis as any).document = { visibilityState: 'visible', addEventListener: add, removeEventListener: rm };
  (globalThis as any).window = { dispatchEvent: (e: any) => (ev.get(e.type) ?? []).forEach((f) => f(e)), addEventListener: add, removeEventListener: rm, matchMedia: () => ({ matches: false }) };
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { userAgent: 'Mozilla/5.0 (Linux; Android 13)', deviceMemory: 4, hardwareConcurrency: 8 } });
  const fire = (n: string, e: any = {}) => (ev.get(n) ?? []).forEach((f) => f(e));
  return { ls, ev, fire };
});
import { allowSelfReload, creatingNewGame, markNewGame, noteNewGameStep, readInterrupted } from '../src/online/newGameTrace';

describe('newGameTrace', () => {
  beforeEach(() => { for (let i = 0; i < 4; i++) markNewGame(false); h.ls.clear(); (globalThis as any).document.visibilityState = 'visible'; });
  it('en afbrudt forhåndsvisnings slut efter den nyes start sletter ikke markøren (26/11)', () => {
    markNewGame(true, '', 'preview'); markNewGame(true, '', 'preview'); markNewGame(false);
    expect(creatingNewGame()).toBe(true);
    markNewGame(false);
    expect(creatingNewGame()).toBe(false);
  });
  it('cm-creating meldes ved start og slut (opdaterings-toasten skjules under oprettelsen)', () => {
    const seen: boolean[] = [];
    const f = () => seen.push(creatingNewGame());
    (globalThis as any).window.addEventListener('cm-creating', f);
    markNewGame(true, 'normal'); markNewGame(false);
    (globalThis as any).window.removeEventListener('cm-creating', f);
    expect(seen).toEqual([true, false]);
  });
  it('ingen markør: ingen afbrydelse', () => { expect(readInterrupted()).toBeNull(); });
  it('et spor fra en ældre opstart må ikke ændre en ny afbrydelse til en frivillig lukning', () => {
    markNewGame(true, 'maximum', 'game', '0.48.201');
    noteNewGameStep('world', 0.1);
    h.fire('pagehide');
    const newer = Date.now() + 1000;
    h.ls.set('cm0102.creating', String(newer));
    const info = readInterrupted(newer + 40_000, 'normal')!;
    expect(info.version).toBeUndefined();
    expect(info.abandoned).toBe(false);
    expect(info.text).toContain('database normal, no trace');
    expect(info.text).not.toContain('world');
  });
  it.each([{}, {steps:[null], hidden:[]}, {steps:[], hidden:[], self:'old'}])('ufuldstændigt spor må ikke afbryde aflæsningen: %j', trace => {
    h.ls.set('cm0102.creating', '100000');
    h.ls.set('cm0102.creating.trace', JSON.stringify({t0:100000, ...trace}));
    expect(readInterrupted(145_000)?.text).toContain('no trace');
    expect(h.ls.size).toBe(0);
  });
  it('tilbageknap: en senere afbrydelse er ikke den tidligere pagehide', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markNewGame(true, 'maximum');
      noteNewGameStep('players', 0.25);
      now.mockReturnValue(104_000); h.fire('pagehide', { persisted: true });
      now.mockReturnValue(204_000); h.fire('pageshow', { persisted: true });
      const marker = [...h.ls] as [string, string][];
      expect(readInterrupted(209_000)?.report).toBe(false);
      for (const [k,v] of marker) h.ls.set(k,v);
      const later = readInterrupted(229_000)!;
      expect(later.abandoned).toBe(false);
      expect(later.report).toBe(true);
      expect(later.text).toContain('pagehide no');
    } finally { now.mockRestore(); }
  });
  it('lang opstart: behold navigation og seneste fremgang i de 300 tegn, også ved gentaget trin', () => {
    vi.useFakeTimers();
    try {
      markNewGame(true, 'normal', 'preview');
      for (const step of ['worker-start', 'clubs', 'players', 'squads', 'economy', 'staff', 'comps', 'board', 'finance', 'contracts', 'wages', 'transfer']) {
        noteNewGameStep(step, 0.17);
      }
      vi.advanceTimersByTime(9000);
      noteNewGameStep('transfer', 0.17);
      const { text } = readInterrupted(Date.now() + 30_000)!;
      const title = `Error: ${text}`.slice(0, 300);
      expect(title).toContain('step transfer 17% at 9 s');
      expect(title).toContain('pagehide no');
      expect(title).toContain('nav ');
      expect(text).toContain('transfer 9s');
    } finally { vi.useRealTimers(); }
  });
  it('afslutningen i en ældre fane sletter ikke den nye fanes markør', () => {
    markNewGame(true, 'maximum');
    const at = Date.now() + 500;
    h.ls.set('cm0102.creating', String(at));
    h.ls.set('cm0102.creating.trace', JSON.stringify({ t0: at }));
    markNewGame(false);
    expect(h.ls.get('cm0102.creating')).toBe(String(at));
    expect(h.ls.get('cm0102.creating.trace')).toBe(JSON.stringify({ t0: at }));
  });
  it('færdigt spil rydder markør, spor og lyttere', () => {
    markNewGame(true, 'normal'); markNewGame(false);
    expect(h.ls.size).toBe(0);
    expect([...h.ev.values()].flat().length).toBe(0);
  });
  it('dræbt uden pagehide: Interrupted med trin, skjult og hukommelse', () => {
    markNewGame(true, 'normal', undefined, '0.48.201');
    noteNewGameStep('world', 0.1); noteNewGameStep('shortlists', 0.25);
    (globalThis as any).document.visibilityState = 'hidden'; h.fire('visibilitychange');
    const r = readInterrupted(Date.now() + 30_000)!;
    expect(r.version).toBe('0.48.201');
    expect(r.abandoned).toBe(false);
    expect(r.text).toMatch(/^NewGameInterrupted: the page was reloaded 3\d s into creating a new game \(database normal, step shortlists 25%/);
    expect(r.text).toContain('hidden 1x');
    expect(r.text).toContain('pagehide no');
    expect(r.text).toContain('mem 4');
    expect(h.ls.size).toBe(0);
  });
  it('afgang vises i overskriften, også når siden først åbnes igen langt senere', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markNewGame(true, 'normal', 'preview', '0.48.260');
      now.mockReturnValue(267_000); noteNewGameStep('wages', 0.17);
      now.mockReturnValue(299_000); h.fire('pagehide', { persisted: false });
      const r = readInterrupted(899_000)!;
      expect(r).toMatchObject({ abandoned: true, report: true, version: '0.48.260' });
      expect(r.text).toMatch(/^NewGameAbandoned: the page was left 199 s into creating a new game/);
      expect(r.text).toContain('pagehide yes at 199 s');
      expect(r.text).toMatch(/next start at 799 s\)$/);
    } finally { now.mockRestore(); }
  });
  it('melderegel (9/12): kun stilstand >= 20 s mens fanen var synlig meldes', () => {
    markNewGame(true, 'normal'); noteNewGameStep('world', 0.1);
    expect(readInterrupted(Date.now() + 40_000)!.report).toBe(true); // genindlæst synlig, 40 s uden fremdrift
    markNewGame(true, 'normal'); noteNewGameStep('world', 0.1);
    expect(readInterrupted(Date.now() + 10_000)!.report).toBe(false); // for kort
    markNewGame(true, 'normal'); noteNewGameStep('world', 0.1);
    (globalThis as any).document.visibilityState = 'hidden'; h.fire('visibilitychange');
    expect(readInterrupted(Date.now() + 90_000)!.report).toBe(false); // skjult lige efter fremdriften (appskift)
    (globalThis as any).document.visibilityState = 'visible';
    markNewGame(true, 'normal'); noteNewGameStep('world', 0.1);
    h.fire('pagehide', { persisted: false });
    expect(readInterrupted(Date.now() + 90_000)!.report).toBe(false); // forladt straks
    markNewGame(true, 'normal'); noteNewGameStep('world', 0.1);
    h.fire('pagehide', { persisted: false });
    const raw = JSON.parse(h.ls.get('cm0102.creating.trace')!); raw.leave = raw.tp + 30_000; h.ls.set('cm0102.creating.trace', JSON.stringify(raw));
    expect(readInterrupted(Date.now() + 90_000)!.report).toBe(true); // forladt 30 s efter sidste fremdrift
    h.ls.set('cm0102.creating', String(Date.now() - 40_000));
    expect(readInterrupted(Date.now(), 'normal')!.report).toBe(true); // intet spor: meldes
  });
  it('markør uden spor (gammel version) og for gammel markør', () => {
    h.ls.set('cm0102.creating', String(Date.now() - 40_000));
    expect(readInterrupted(Date.now(), 'normal')!.text).toContain('no trace');
    h.ls.set('cm0102.creating', String(Date.now() - 20 * 60_000));
    expect(readInterrupted()).toBeNull();
  });
  it('fremdrift i baggrunden og endnu et hurtigt appskift er ikke synlig stilstand', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    const visibility = (state: string, at: number) => {
      now.mockReturnValue(at);
      (globalThis as any).document.visibilityState = state;
      h.fire('visibilitychange');
    };
    try {
      markNewGame(true, 'normal');
      visibility('hidden', 109_000);
      now.mockReturnValue(111_000);
      noteNewGameStep('players', 0.06);
      visibility('visible', 190_000);
      visibility('hidden', 194_000);
      expect(readInterrupted(216_000)?.report).toBe(false);
    } finally { now.mockRestore(); }
  });
  it('egen genindlæsning: spærres automatisk under oprettelsen, spillerens tilladt – begge i meldingen', () => {
    expect(allowSelfReload('preloadError')).toBe(true); // intet nyt spil i gang
    markNewGame(true, 'maximum', 'preview');
    expect(creatingNewGame()).toBe(true);
    expect(allowSelfReload('preloadError')).toBe(false);
    expect(allowSelfReload('updateToast', true)).toBe(true);
    noteNewGameStep('done', 0.97); noteNewGameStep('pack', 0.98);
    const r = readInterrupted(Date.now() + 12_000)!;
    expect(r.text).toContain('select-team world');
    expect(r.text).toContain('selfReload preloadError blocked + updateToast');
    expect(r.text).toContain('pack');
    markNewGame(false);
    expect(creatingNewGame()).toBe(false);
  });
});
