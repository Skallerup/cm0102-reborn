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
import { continueRunning, endContinue, markContinue, noteContinueDay, noteContinueSaved, noteContinueStep, readContinueInterrupted } from '../src/online/continueTrace';
import { DAY_AT } from '../src/game/dayProgress';

describe('continueTrace', () => {
  beforeEach(() => { endContinue(); h.ls.clear(); });
  it.each(['getItem', 'removeItem'] as const)('et enkelt afslag på %s ved afslutning giver ikke en falsk afbrydelse', op => {
    markContinue('2001-07-08', true);
    noteContinueStep('handoff.adopted');
    const failed = vi.spyOn(localStorage, op).mockImplementationOnce(() => { throw new Error('Afvist'); });
    try { endContinue(); } finally { failed.mockRestore(); }
    expect(readContinueInterrupted(Date.now() + 453_000)).toBeNull();
  });
  it('kontrollerer ejerskab igen, hvis en anden fane starter efter afvist oprydning', () => {
    markContinue('2001-07-08', true);
    const other = JSON.stringify({ t0: Date.now() + 500, from: '2001-07-09' });
    const remove = vi.spyOn(localStorage, 'removeItem').mockImplementationOnce(() => {
      h.ls.set('cm0102.running', other);
      throw new Error('Afvist');
    });
    try {
      endContinue();
      expect(h.ls.get('cm0102.running')).toBe(other);
      expect(remove).toHaveBeenCalledOnce();
    } finally { remove.mockRestore(); }
  });
  it('opgiver efter ét genforsøg ved vedvarende afslag og afslutter kørslen', () => {
    markContinue('2001-07-08', true);
    const remove = vi.spyOn(localStorage, 'removeItem').mockImplementation(() => { throw new Error('Afvist'); });
    try {
      endContinue();
      expect(remove).toHaveBeenCalledTimes(2);
      expect(continueRunning()).toBe(false);
    } finally { remove.mockRestore(); }
  });
  it('en afvist markør ved modtagelse spærrer ikke overtagelse, gem og oprydning', () => {
    markContinue('2004-08-10', true);
    noteContinueDay('2004-08-11');
    noteContinueStep('handoff.clone');
    const write = vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => { throw new DOMException('Full', 'QuotaExceededError'); });
    try {
      noteContinueStep('handoff.received');
      noteContinueStep('handoff.adopted');
      noteContinueSaved('2004-08-11');
      const last = JSON.parse(h.ls.get('cm0102.running')!);
      endContinue();
      expect(readContinueInterrupted(Date.now() + 52_000)).toBeNull();
      expect(last).toMatchObject({ ph: 'handoff.adopted', saved: '2004-08-11' });
    } finally { write.mockRestore(); }
  });
  it('en afvist sidste skrivning efterlader ikke en falsk afbrydelse', () => {
    markContinue('2004-08-10', true);
    const write = vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => { throw new Error('Afvist'); });
    try {
      noteContinueDay('2004-08-11');
      endContinue();
      expect(readContinueInterrupted(Date.now() + 52_000)).toBeNull();
    } finally { write.mockRestore(); }
  });
  it('en afvist start giver ikke lov til at overtage eller rydde en anden fanes spor', () => {
    const write = vi.spyOn(localStorage, 'setItem').mockImplementationOnce(() => { throw new Error('Afvist'); });
    try {
      markContinue('2004-08-10', true);
      const other = JSON.stringify({ t0: Date.now() + 500, from: '2004-08-12' });
      h.ls.set('cm0102.running', other);
      noteContinueDay('2004-08-11');
      endContinue();
      expect(h.ls.get('cm0102.running')).toBe(other);
    } finally { write.mockRestore(); }
  });
  it.each([true, false])('bevarer seneste spillertæller gennem indlejrede kontrakttrin uden ekstra skrivninger (worker: %s)', worker => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    const write = vi.spyOn(localStorage, 'setItem');
    try {
      markContinue('2026-07-20', worker);
      noteContinueDay('2026-07-21');
      noteContinueSaved('2026-07-21');
      noteContinueDay('2026-07-21', 0.18, 'contracts', 5632, 16000);
      noteContinueDay('2026-07-21', 0.18, 'contracts', 5760, 16000);
      noteContinueStep('contracts.mediaMem');
      now.mockReturnValue(102_000);
      noteContinueStep('contracts.slWantMem');
      expect(write).toHaveBeenCalledTimes(3);
      now.mockReturnValue(102_001);
      noteContinueStep('contracts.mediaMem');
      expect(JSON.parse(h.ls.get('cm0102.running')!).ph).toBe('contracts.mediaMem 5760/16000');
      noteContinueStep('contracts');
      noteContinueStep('contracts.slMem');
      now.mockReturnValue(104_002);
      noteContinueStep('contracts');
      expect(write).toHaveBeenCalledTimes(5);
      const text = readContinueInterrupted(130_000)?.text;
      expect(text).toContain('1 days done (at 2026-07-21 +18%), saved 2026-07-21');
      expect(text).toContain('last progress at 4 s (contracts 5760/16000)');
    } finally { write.mockRestore(); now.mockRestore(); }
  });
  it.each([
    ['tilbud', () => noteContinueDay('2026-07-21', DAY_AT.offers, 'contracts', 0, 9)],
    ['dagsskift', () => noteContinueDay('2026-07-22')],
    ['andet trin', () => noteContinueStep('clublessRep')],
    ['fase uden tæller', () => noteContinueDay('2026-07-21', DAY_AT.contracts, 'contracts')],
  ] as const)('overfører ikke en tæller efter %s til kontrakttrin', (_, change) => {
    markContinue('2026-07-21', true);
    noteContinueDay('2026-07-21', 0.18, 'contracts', 5760, 16000);
    change();
    noteContinueStep('contracts.slMem');
    h.fire('pagehide');
    expect(JSON.parse(h.ls.get('cm0102.running')!).ph).toBe('contracts.slMem');
  });
  it.each(['transfers', 'sl.finish', 'sl.apply', 'sl.free', 'sl.due'])('uden pagehide: %s efter sidste klub erstatter en nylig stikprøve', phase => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2026-12-18', false, 'lowMem');
      noteContinueSaved('2026-12-18');
      now.mockReturnValue(106_000);
      noteContinueDay('2026-12-18', 0.56, 'transfers', 800, 1218);
      now.mockReturnValue(107_000);
      noteContinueDay('2026-12-18', 0.61, 'transfers', 1218, 1218);
      if (phase !== 'transfers') {
        for (const step of ['sl.finish', 'sl.apply', 'sl.free', 'sl.due']) {
          noteContinueStep(step);
          if (step === phase) break;
        }
      }
      const marker = h.ls.get('cm0102.running')!;
      expect(readContinueInterrupted(126_000)).toBeNull(); // 19 s siden sidste trin, 20 s siden stikprøven
      h.ls.set('cm0102.running', marker);
      const text = readContinueInterrupted(159_000)?.text;
      expect(text).toContain('0 days done (at 2026-12-18 +61%), saved 2026-12-18');
      expect(text).toContain(`last progress at 7 s (${phase} 1218/1218), pagehide no`);
    } finally { now.mockRestore(); }
  });
  it.each([true, false])('en brat afbrydelse efter buddene må ikke melde sl.due (worker: %s)', worker => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2004-09-07', worker);
      noteContinueSaved('2004-09-07');
      now.mockReturnValue(458_900);
      if (worker) noteContinueDay('2004-09-07', 0.61, 'transfers', 9573, 9573);
      now.mockReturnValue(459_000);
      noteContinueStep('sl.due');
      now.mockReturnValue(460_000);
      noteContinueDay('2004-09-07', 0.62, 'daily');
      const marker = h.ls.get('cm0102.running')!;
      expect(readContinueInterrupted(479_000)).toBeNull(); // kun 19 s siden skiftet
      h.ls.set('cm0102.running', marker);
      const text = readContinueInterrupted(480_000)?.text;
      expect(text).toContain('0 days done (at 2004-09-07 +62%), saved 2004-09-07');
      expect(text).toContain('last progress at 360 s (daily), pagehide no');
    } finally { now.mockRestore(); }
  });
  it('skriver hverken alle klubber eller gentagne budtrin og bevarer næste ordinære stikprøve', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2026-12-18', true);
      now.mockReturnValue(106_000);
      noteContinueDay('2026-12-18', 0.56, 'transfers', 800, 1218);
      const sample = h.ls.get('cm0102.running');
      now.mockReturnValue(106_200);
      noteContinueDay('2026-12-18', 0.57, 'transfers', 864, 1218);
      expect(h.ls.get('cm0102.running')).toBe(sample);
      now.mockReturnValue(106_500);
      noteContinueDay('2026-12-18', 0.61, 'transfers', 1218, 1218);
      noteContinueStep('sl.due');
      const due = h.ls.get('cm0102.running')!;
      expect(JSON.parse(due).ph).toBe('sl.due 1218/1218');
      now.mockReturnValue(107_500);
      noteContinueStep('sl.due');
      expect(h.ls.get('cm0102.running')).toBe(due);
      now.mockReturnValue(107_700);
      noteContinueDay('2026-12-18', 0.62, 'daily');
      expect(JSON.parse(h.ls.get('cm0102.running')!).ph).toBe('daily');
      now.mockReturnValue(108_001);
      noteContinueStep('daily.players');
      expect(readContinueInterrupted(130_000)?.text).toContain('(daily.players)');
    } finally { now.mockRestore(); }
  });
  it('bevarer sluttælleren sammen med det sidste transfertrin, hvis siden forlades under buddene', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2004-05-24', true);
      noteContinueSaved('2004-05-24');
      now.mockReturnValue(274_000);
      noteContinueDay('2004-05-25', 0.61, 'transfers', 9573, 9573);
      for (const step of ['sl.finish', 'sl.apply', 'sl.free', 'sl.due']) noteContinueStep(step);
      now.mockReturnValue(300_000); h.fire('pagehide');
      const text = readContinueInterrupted(301_000)?.text;
      expect(text).toMatch(/^ContinueAbandoned: the page was left 200 s into Continue Game/);
      expect(text).toContain('0 days done (at 2004-05-24 +61%), saved 2004-05-24');
      expect(text).toContain('last progress at 174 s (sl.due 9573/9573), pagehide at 200 s');
      expect(text).toMatch(/next start at 201 s\)$/);
    } finally { now.mockRestore(); }
  });
  it.each(['daily', 'daily.players'])('første svar %s tæller straks uden at forsinke næste stikprøve', phase => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2003-12-17', true);
      now.mockReturnValue(101_200);
      if (phase === 'daily') noteContinueDay('2003-12-17', 0.01, phase);
      else noteContinueStep(phase);
      const first = h.ls.get('cm0102.running')!;
      now.mockReturnValue(101_350);
      noteContinueStep('daily.windowNews');
      expect(h.ls.get('cm0102.running')).toBe(first);
      now.mockReturnValue(102_001);
      noteContinueStep('daily.processOffers');
      expect(readContinueInterrupted(132_000)?.text).toContain('(daily.processOffers)');
      h.ls.set('cm0102.running', first);
      expect(readContinueInterrupted(121_000)).toBeNull(); // kun 19,8 s siden første svar
      h.ls.set('cm0102.running', first);
      const text = readContinueInterrupted(121_200)?.text;
      expect(text).toContain(`last progress at 1 s (${phase})`);
      expect(text).toContain('0 days done');
      expect(text).toContain('saved none');
    } finally { now.mockRestore(); }
  });
  it('tilbageknap: overspring frossen tid, men registrér synlig stilstand efter tilbagevenden', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    try {
      markContinue('2001-08-01', true);
      now.mockReturnValue(104_000); h.fire('pagehide', { persisted: true });
      now.mockReturnValue(204_000); h.fire('pageshow', { persisted: true });
      const marker = h.ls.get('cm0102.running')!;
      expect(readContinueInterrupted(209_000)).toBeNull();
      h.ls.set('cm0102.running', marker);
      expect(readContinueInterrupted(229_000)?.text).toMatch(/^ContinueInterrupted: .*pagehide no/);
    } finally { now.mockRestore(); }
  });
  it('ventetid på lager efter dagsskift skelnes fra et bekræftet gem', () => {
    markContinue('2001-10-07', false, 'lowMem');
    noteContinueSaved('2001-10-07');
    noteContinueDay('2001-10-08');
    noteContinueStep('autosave');
    const raw = h.ls.get('cm0102.running')!;
    noteContinueSaved('2001-10-08');
    noteContinueStep('day');
    expect(JSON.parse(h.ls.get('cm0102.running')!)).toMatchObject({ ph: 'day', saved: '2001-10-08' });
    endContinue();
    h.ls.set('cm0102.running', raw);
    const text = readContinueInterrupted(Date.now() + 40_000)?.text;
    expect(text).toContain('(autosave)');
    expect(text).toContain('saved 2001-10-07');
  });
  it('skelner en afbrudt overdragelse fra selve dagsberegningen', () => {
    markContinue('2026-07-14', true);
    noteContinueDay('2026-07-15');
    noteContinueStep('handoff.pack');
    const text = readContinueInterrupted(Date.now() + 60_000)?.text;
    expect(text).toContain('1 days done');
    expect(text).toContain('(handoff.pack)');
  });
  it('knytter kun genindlæsning til den aktuelle kørsel og bruger markøren én gang', () => {
    const ss = new Map<string, string>();
    vi.stubGlobal('sessionStorage', { getItem: (k: string) => ss.get(k), removeItem: (k: string) => ss.delete(k) });
    try {
      ss.set('cm-selfreload', `update@${Date.now()}`);
      expect(readContinueInterrupted()).toBeNull();
      expect(ss.size).toBe(0);
      markContinue('2001-08-01', true);
      const raw = h.ls.get('cm0102.running')!, start = JSON.parse(raw).t0;
      for (const [at, expected] of [[start - 1, false], [start + 32_000, true], [start + 61_000, false]] as const) {
        h.ls.set('cm0102.running', raw);
        ss.set('cm-selfreload', `button@${at}`);
        expect(readContinueInterrupted(start + 60_000)?.text.includes('self-reload button')).toBe(expected);
        expect(ss.size).toBe(0);
      }
    } finally { vi.unstubAllGlobals(); }
  });
  it('en afsluttet kørsel rydder ikke en anden fanes nyere spor', () => {
    markContinue('2001-08-01', true);
    const other = JSON.stringify({ t0: Date.now() + 500, from: '2001-08-02' });
    h.ls.set('cm0102.running', other);
    endContinue();
    expect(h.ls.get('cm0102.running')).toBe(other);
  });
  it('afvist læsning af en anden fanes spor tæller ikke som tomt lager', () => {
    markContinue('2004-08-10', true);
    const other = JSON.stringify({ t0: Date.now() + 500, from: '2004-08-12' });
    h.ls.set('cm0102.running', other);
    const read = vi.spyOn(localStorage, 'getItem').mockImplementation(() => { throw new Error('Afvist'); });
    try {
      noteContinueDay('2004-08-11');
      expect(readContinueInterrupted()).toBeNull();
    } finally { read.mockRestore(); }
    endContinue();
    expect(h.ls.get('cm0102.running')).toBe(other);
  });
  it('en færdig kørsel efterlader ingen melding', () => {
    markContinue('2001-08-01', true);
    expect(continueRunning()).toBe(true);
    noteContinueDay('2001-08-02');
    endContinue();
    expect(continueRunning()).toBe(false);
    expect(readContinueInterrupted()).toBeNull();
  });
  it('dræbt midt i kørslen → ContinueInterrupted med dage, gem og tråd', () => {
    markContinue('2001-08-01', false, '', '0.48.201');
    noteContinueDay('2001-08-02'); noteContinueDay('2001-08-03'); noteContinueSaved('2001-08-02');
    noteContinueDay('2001-08-03', 0.5);
    const raw = h.ls.get('cm0102.running')!;
    // ny side: modulets tilstand er væk, kun localStorage er tilbage
    endContinue(); h.ls.set('cm0102.running', raw);
    const { text: txt, version } = readContinueInterrupted(JSON.parse(raw).t0 + 40_000)!;
    expect(version).toBe('0.48.201');
    expect(txt).toMatch(/^ContinueInterrupted: the page was reloaded 40 s into Continue Game \(main thread, from 2001-08-01, 2 days done \(at 2001-08-03\), saved 2001-08-02/);
    expect(txt).toContain('ios');
    expect(txt).not.toContain('tab discarded');
    expect(readContinueInterrupted()).toBeNull();
    h.ls.set('cm0102.running', raw);
    try {
      (globalThis as any).document.wasDiscarded = true;
      expect(readContinueInterrupted(JSON.parse(raw).t0 + 40_000)?.text).toContain('tab discarded');
    } finally { delete (globalThis as any).document.wasDiscarded; }
  });
  it('fanen skjult + seneste fremdrift med fase (frosset/kasseret fane vs. regnetid)', () => {
    markContinue('2026-11-10', true);
    (globalThis as any).document.visibilityState = 'hidden'; h.fire('visibilitychange'); (globalThis as any).document.visibilityState = 'visible'; h.fire('visibilitychange');
    noteContinueDay('2026-11-11');
    const o = JSON.parse(h.ls.get('cm0102.running')!); o.th = o.t0; o.tp = o.t0 + 1000; // fremdrift efter skjult: stilstand regnes fra fremdriften
    endContinue(); h.ls.set('cm0102.running', JSON.stringify(o));
    const txt = readContinueInterrupted(o.t0 + 482_000)!.text;
    expect(txt).toMatch(/hidden 1x \(first at 0 s\), last progress at 1 s \(day\), pagehide no\)$/);
  });
  it('baggrundsfremdrift efter 31 s tæller ikke som 584 s synligt hæng; ny synlig stilstand tæller', () => {
    const now = vi.spyOn(Date, 'now').mockReturnValue(100_000);
    const visibility = (state: string, at: number) => {
      now.mockReturnValue(at);
      (globalThis as any).document.visibilityState = state;
      h.fire('visibilitychange');
    };
    try {
      markContinue('2003-01-01', false);
      noteContinueDay('2003-01-01', 0.1);
      visibility('hidden', 131_000);
      now.mockReturnValue(137_000);
      noteContinueDay('2003-01-01', 0.23, 'contracts', 27, 167);
      const saved = h.ls.get('cm0102.running')!;
      expect(readContinueInterrupted(721_000)).toBeNull();
      h.ls.set('cm0102.running', saved);
      visibility('visible', 721_000);
      expect(readContinueInterrupted(728_000)).toBeNull();
      visibility('hidden', 742_000);
      expect(readContinueInterrupted(850_000)?.text).toContain('contracts 27/167');
    } finally { now.mockRestore(); (globalThis as any).document.visibilityState = 'visible'; }
  });
  it('melderegel (9/12): kun stilstand >= 20 s mens fanen var synlig meldes', () => {
    const run = (mut: (t: any) => void, after: number) => {
      endContinue(); h.ls.clear(); markContinue('2001-08-01', true); noteContinueDay('2001-08-02');
      const raw = JSON.parse(h.ls.get('cm0102.running')!); mut(raw); endContinue(); h.ls.set('cm0102.running', JSON.stringify(raw));
      return readContinueInterrupted(raw.t0 + after)?.text ?? null;
    };
    expect(run(() => {}, 40_000)).toMatch(/^ContinueInterrupted/); // synlig, intet sker i 40 s
    expect(run(() => {}, 5_000)).toBeNull(); // genindlæst kort efter fremdrift
    expect(run((t) => { t.th = t.tp + 1_000; t.hidden = 1; }, 120_000)).toBeNull(); // appskift: skjult 1 s efter fremdrift
    expect(run((t) => { t.leave = t.tp + 2_000; }, 3_000)).toBeNull(); // forladt kort efter fremdrift
    expect(run((t) => { t.leave = t.tp + 30_000; }, 31_000)).toMatch(/^ContinueAbandoned/); // forladt synlig efter 30 s stilstand
    expect(run((t) => { t.th = t.tp + 25_000; t.hidden = 1; }, 120_000)).toMatch(/^ContinueInterrupted/); // synlig stilstand 25 s før skjult
    expect(run((t) => { t.th = t.t0 - 5_000; t.hidden = 1; }, 60_000)).toMatch(/^ContinueInterrupted/); // skjult tidligere, men fremdrift siden: stilstand
  });
  it('pagehide → ContinueAbandoned; gamle markører ignoreres', () => {
    markContinue('2001-08-01', true);
    h.fire('pagehide');
    const o = JSON.parse(h.ls.get('cm0102.running')!); o.leave = o.t0 + 30_000; const raw = JSON.stringify(o); // stod stille i 30 s før forladelsen
    endContinue(); h.ls.set('cm0102.running', raw);
    expect(readContinueInterrupted(JSON.parse(raw).t0 + 31_000)?.text).toMatch(/^ContinueAbandoned: .*worker/);
    h.ls.set('cm0102.running', raw);
    expect(readContinueInterrupted(JSON.parse(raw).t0 + 31 * 60_000)).toBeNull();
  });
});
