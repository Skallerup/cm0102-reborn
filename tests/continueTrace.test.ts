// Markøren for Continue Game (5/12, telefon genindlæst midt i Continue): ContinueInterrupted/-Abandoned ved næste start, ryddes ved slut.
import { describe, expect, it, vi, beforeEach } from 'vitest';
const h = vi.hoisted(() => {
  const ls = new Map<string, string>();
  const ev = new Map<string, ((e: any) => void)[]>();
  const add = (n: string, f: (e: any) => void) => ev.set(n, [...(ev.get(n) ?? []), f]);
  const rm = (n: string, f: (e: any) => void) => ev.set(n, (ev.get(n) ?? []).filter((x) => x !== f));
  (globalThis as any).localStorage = { getItem: (k: string) => ls.get(k) ?? null, setItem: (k: string, v: string) => void ls.set(k, v), removeItem: (k: string) => void ls.delete(k) };
  (globalThis as any).document = { visibilityState: 'visible', addEventListener: add, removeEventListener: rm };
  (globalThis as any).window = { addEventListener: add, removeEventListener: rm };
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)', deviceMemory: undefined } });
  const fire = (n: string, e: any = {}) => (ev.get(n) ?? []).forEach((f) => f(e));
  return { ls, fire };
});
import { continueRunning, endContinue, markContinue, noteContinueDay, noteContinueSaved, readContinueInterrupted } from '../src/online/continueTrace';

describe('continueTrace', () => {
  beforeEach(() => { endContinue(); h.ls.clear(); });
  it('en færdig kørsel efterlader ingen melding', () => {
    markContinue('2001-08-01', true);
    expect(continueRunning()).toBe(true);
    noteContinueDay('2001-08-02');
    endContinue();
    expect(continueRunning()).toBe(false);
    expect(readContinueInterrupted()).toBeNull();
  });
  it('dræbt midt i kørslen → ContinueInterrupted med dage, gem og tråd', () => {
    markContinue('2001-08-01', false);
    noteContinueDay('2001-08-02'); noteContinueDay('2001-08-03'); noteContinueSaved('2001-08-02');
    noteContinueDay('2001-08-03', 0.5);
    const raw = h.ls.get('cm0102.running')!;
    // ny side: modulets tilstand er væk, kun localStorage er tilbage
    endContinue(); h.ls.set('cm0102.running', raw);
    const txt = readContinueInterrupted(JSON.parse(raw).t0 + 40_000)!;
    expect(txt).toMatch(/^ContinueInterrupted: the page was reloaded 40 s into Continue Game \(main thread, from 2001-08-01, 2 days done \(at 2001-08-03\), saved 2001-08-02/);
    expect(txt).toContain('ios');
    expect(readContinueInterrupted()).toBeNull();
  });
  it('fanen skjult + seneste fremdrift med fase (frosset/kasseret fane vs. regnetid)', () => {
    markContinue('2026-11-10', true);
    (globalThis as any).document.visibilityState = 'hidden'; h.fire('visibilitychange'); (globalThis as any).document.visibilityState = 'visible';
    noteContinueDay('2026-11-11');
    const raw = h.ls.get('cm0102.running')!;
    endContinue(); h.ls.set('cm0102.running', raw);
    const txt = readContinueInterrupted(JSON.parse(raw).t0 + 482_000)!;
    expect(txt).toMatch(/hidden 1x \(first at 0 s\), last progress at 0 s \(day\), pagehide no\)$/);
  });
  it('pagehide → ContinueAbandoned; gamle markører ignoreres', () => {
    markContinue('2001-08-01', true);
    h.fire('pagehide');
    const raw = h.ls.get('cm0102.running')!;
    endContinue(); h.ls.set('cm0102.running', raw);
    expect(readContinueInterrupted(JSON.parse(raw).t0 + 1000)).toMatch(/^ContinueAbandoned: .*worker/);
    h.ls.set('cm0102.running', raw);
    expect(readContinueInterrupted(JSON.parse(raw).t0 + 31 * 60_000)).toBeNull();
  });
});
