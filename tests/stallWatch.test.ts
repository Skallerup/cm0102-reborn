// ContinueStalled-vagten (ui/dayRunner.ts stallWatch): én melding pr. kørsel med trinnets samlede tid, højst 3 pr. side
import { describe, it, expect, vi, beforeEach } from 'vitest';
const sent: string[] = [];
vi.mock('../src/online/errors', () => ({ reportError: (e: Error) => { sent.push(e.message); } }));
const { stallWatch, resetStallReports, STALL_PAGE_MAX } = await import('../src/ui/dayRunner');

describe('stallWatch', () => {
  beforeEach(() => { sent.length = 0; resetStallReports(); });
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
});
