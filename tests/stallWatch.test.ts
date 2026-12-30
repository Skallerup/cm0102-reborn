// ContinueStalled-vagten (ui/dayRunner.ts stallWatch): én melding pr. kørsel med trinnets samlede tid, højst 3 pr. side
import { describe, it, expect, vi, beforeEach } from 'vitest';
const sent: string[] = [];
vi.mock('../src/online/errors', () => ({ reportError: (e: Error) => { sent.push(e.message); } }));
const { stallWatch, resetStallReports, STALL_PAGE_MAX, STALL_GAP_MS, notePageHidden } = await import('../src/ui/dayRunner');

import { dayBeat, dayProg, dayStep, DAY_PROGRESS, SLICE_STATS } from '../src/game/dayProgress';
describe('dayBeat (fremdrift pr. spiller under contractManager)', () => {
  it('bjælken stiger jævnt, trinnets navn bevares, og hænge-vagten ser liv', () => {
    const seen: [number, string, number | undefined, number | undefined][] = [];
    DAY_PROGRESS.cb = (f, ph, i, n) => seen.push([f, ph, i, n]);
    SLICE_STATS.phase = 'contractManager';
    const b0 = SLICE_STATS.beat;
    for (let k = 0; k < 5; k++) dayBeat(0.23, 0.24, k, 5);
    DAY_PROGRESS.cb = undefined;
    expect(SLICE_STATS.phase).toBe('contractManager');
    expect(SLICE_STATS.beat - b0).toBe(5);
    for (let k = 1; k < seen.length; k++) expect(seen[k][0]).toBeGreaterThan(seen[k - 1][0]);
    expect(seen[0][0]).toBeCloseTo(0.23); expect(seen[4]).toEqual([expect.closeTo(0.238), 'contracts', 4, 5]);
  });
  it('fremdrift pr. spiller tæller som liv: ingen stall-melding, selv om trinnet varer 5 min', () => {
    let t = 0, beat = 0;
    const wd = stallWatch(() => 'contractManager', () => '2026-12-28', () => t, () => beat);
    for (; t < 300000; t += 2000) { beat++; wd.check(); }
    wd.end();
    expect(sent).toEqual([]);
  });
});
describe('stallWatch', () => {
  beforeEach(() => { sent.length = 0; resetStallReports(); });
  it('genoptager et lokalt klubtrin efter et undertrin uden at sende klubbens id', () => {
    const steps: string[] = [];
    DAY_PROGRESS.step = s => steps.push(s);
    const prev = SLICE_STATS.phase;
    try {
      dayStep('sl.bids 315');
      expect(SLICE_STATS.phase).toBe('sl.bids 315');
      expect(steps).toEqual(['sl.clubs']);
    } finally { DAY_PROGRESS.step = undefined; SLICE_STATS.phase = prev; }
  });
  it('skelner lokalt mellem klubber, men sender kun trinnet efter 62 s uden fremdrift', () => {
    let t = 0, step = 'sl.club 314';
    const wd = stallWatch(() => step, () => '2004-05-07', () => t);
    wd.check();
    t = 40_000; step = 'sl.club 315'; wd.check();
    t = 80_000; wd.check();
    t = 101_000; wd.check();
    t = 102_000; step = 'sl.bids 315'; wd.check();
    expect(sent).toEqual(['ContinueStalled: sl.clubs 2004-05-07 62s']);
  });
  it('64 sekunder fordelt på 32 kampe er fremdrift, men én fastlåst kamp meldes stadig', () => {
    let t = 0;
    const watch = () => stallWatch(() => SLICE_STATS.phase, () => '2001-10-13', () => t, () => SLICE_STATS.beat);
    const running = watch();
    for (let i = 1; i <= 32; i++) {
      dayProg(0.8 + (i - 1) * 0.19 / 32, 'matches', i, 32);
      running.check();
      t += 2000;
    }
    SLICE_STATS.phase = 'reserves';
    running.end();
    expect(sent).toEqual([]);
    const stuck = watch();
    dayProg(0.8, 'matches', 1, 32);
    stuck.check();
    t += 64_000;
    stuck.end();
    expect(sent).toEqual(['ContinueStalled: matches 2001-10-13 64s+']);
  });
  it('melder ét langsomt trin med den samlede tid, når trinnet er slut – kun én gang pr. kørsel', () => {
    let t = 0, step = 'contractManager', date = '2002-12-30';
    const wd = stallWatch(() => step, () => date, () => t);
    wd.check();
    t = 65000; wd.check();
    expect(sent).toEqual([]);
    t = 75000; step = 'transfers'; wd.check();
    expect(sent).toEqual(['ContinueStalled: contractManager 2002-12-30 75s']);
    t = 120000; date = '2002-12-31'; step = 'contractManager'; wd.check();
    t = 200000; wd.check(); step = 'x'; wd.check(); wd.end();
    expect(sent.length).toBe(1);
  });
  it('et trin, der stadig kører ved kørslens slutning, meldes med +', () => {
    let t = 0;
    const wd = stallWatch(() => 'transfers', () => '2001-07-27', () => t);
    wd.check(); t = 90000; wd.check(); wd.end();
    expect(sent).toEqual(['ContinueStalled: transfers 2001-07-27 90s+']);
  });
  it('højst STALL_PAGE_MAX meldinger pr. side', () => {
    for (let i = 0; i < 6; i++) {
      let t = 0;
      const wd = stallWatch(() => 'daily', () => '2003-01-08', () => t);
      wd.check(); t = 61000; wd.check(); wd.end();
    }
    expect(sent.length).toBe(STALL_PAGE_MAX);
  });
  it('korte trin meldes ikke', () => {
    let t = 0, step = 'a';
    const wd = stallWatch(() => step, () => 'd', () => t);
    wd.check(); t = 59000; step = 'b'; wd.check(); wd.end();
    expect(sent).toEqual([]);
  });
  // (9/12, "ContinueStalled: contracts 2001-08-04 581s+" – Android: arbejderens 100 ms-tjek kom først efter 581 s = frossen baggrundsfane)
  it('frossen fane (tjekket står > STALL_GAP_MS) meldes ikke, men et ægte hæng i arbejderen gør', () => {
    let t = 0;
    const wd = stallWatch(() => 'contracts', () => '2001-08-04', () => t, () => 0, STALL_GAP_MS);
    wd.check(); t = 100; wd.check(); t = 581000; wd.check(); wd.end();
    expect(sent).toEqual([]);
    let u = 0;
    const wd2 = stallWatch(() => 'contracts', () => '2001-08-04', () => u, () => 0, STALL_GAP_MS);
    for (; u <= 300000; u += 100) wd2.check();
    expect(sent).toEqual(['ContinueStalled: contracts 2001-08-04 300s+']);
  });
  it('skjult side: vagten starter forfra efter synlighedsskiftet', () => {
    let t = 0;
    const wd = stallWatch(() => 'contracts', () => '2001-08-04', () => t);
    wd.check(); t = 200000; notePageHidden(); wd.check(); t = 250000; wd.check(); wd.end();
    expect(sent).toEqual([]);
  });
});

describe('stallWatch uden spil (16/12, "Intet spil indlæst")', () => {
  it('main-trådens datoopslag kaster aldrig, når spillet er væk', async () => {
    const { hasGame, gs } = await import('../src/game/state');
    const date = () => (hasGame() ? gs().date : '');
    const wd = stallWatch(() => 'daily', date, () => 0);
    expect(hasGame()).toBe(false);
    expect(() => { wd.check(); wd.end(); }).not.toThrow();
  });
});
