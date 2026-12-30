// Continue-hæng (6/12): dagens finere trin navngives i SLICE_STATS.phase / DAY_PROGRESS.step, og vagthunden melder et hængende trin én gang.
import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
const reported = vi.hoisted(() => [] as string[]);
vi.mock('../src/online/errors', () => ({ reportError: (e: Error) => { reported.push(e.message); } }));
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { runUntil } from '../src/game/sim';
import { SL_ON } from '../src/game/cmShortlistGame';
import { cmSquadPlanDailyGen } from '../src/game/cmSquadPlanGame';
import { DAY_PROGRESS, SLICE_STATS } from '../src/game/dayProgress';
import { stallWatch, resetStallReports } from '../src/ui/dayRunner';

function startGame() {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 5, mode: 'authentic' });
  return gs();
}

describe('dayStep', () => {
  it('en dag sætter trinnene (kun en tekst) i rækkefølge', async () => {
    startGame();
    const steps: string[] = [], transfers: string[] = [];
    DAY_PROGRESS.step = (s) => {
      steps.push(s);
      if (s.startsWith('sl.') && !(s === 'sl.due' && transfers.at(-1) === s)) transfers.push(s);
    };
    // (9/12, "ContinueStalled: contracts 2001-09-01 70s") spillerløkken i 'contracts' (cmContractDailyGen) giver fremdrift undervejs
    const beats: number[] = [];
    const days = new Map<string, number[]>();
    DAY_PROGRESS.cb = (f, ph, i, n) => {
      if (ph === 'transfers' && !n) transfers.push('start');
      if (ph === 'transfers' && n && i === n) transfers.push('alle klubber');
      if (ph === 'contracts' && n) beats.push(f);
      const date = gs().date;
      if (!days.has(date)) days.set(date, []);
      days.get(date)!.push(f);
    };
    const start = gs().date;
    const prev = SL_ON.on;
    SL_ON.on = true; // ønskelisterne er ellers slået fra under Vitest
    try { await runUntil({ autoPlay: true, maxDays: 2 }); }
    finally { SL_ON.on = prev; DAY_PROGRESS.step = undefined; DAY_PROGRESS.cb = undefined; }
    expect(beats.length).toBeGreaterThan(10);
    const phases = ['start', 'sl.build', 'sl.order', 'sl.clubs', 'alle klubber', 'sl.finish', 'sl.apply', 'sl.free', 'sl.due'];
    expect(transfers).toContain('start');
    expect(transfers).toEqual(transfers.filter(s => s === 'start').flatMap(() => phases));
    for (const [date, points] of days) {
      expect(points, date).toEqual([...points].sort((a, b) => a - b));
      expect(points.at(-1)).toBeLessThan(1); // 100 % er arbejderens besked om en færdig dag
    }
    expect(gs().date > start).toBe(true);
    for (const s of ['daily.players', 'daily.processOffers', 'contractManager', 'values', 'holiday', 'squadNumbers', 'projects']) expect(steps, s).toContain(s);
    expect(steps.indexOf('daily.processOffers')).toBeLessThan(steps.indexOf('contractManager'));
    expect(SLICE_STATS.phase).not.toBe('');
  });
  it('forfaldne bud giver begge vagter fremdrift mellem buddene, højst én gang i sekundet', () => {
    const g = startGame(), prev = SL_ON.on;
    const times: number[] = [];
    let t = 0, firstBeat = 0;
    const clock = vi.spyOn(performance, 'now').mockImplementation(() => t);
    SL_ON.on = true;
    DAY_PROGRESS.step = s => {
      if (s !== 'sl.due') return;
      if (!times.length) {
        firstBeat = SLICE_STATS.beat;
        // Bud på spillere, der ikke længere findes, behandles og trækkes tilbage ét ad gangen.
        g.offers = Array.from({ length: 5 }, (_, i) => ({
          id: 900000 + i, player: 9000000 + i, buyer: g.userClub, seller: 0, fee: 0, loan: false,
          status: 'pending', cmAi: true, created: g.date, respondBy: g.date,
        }));
      }
      times.push(t);
    };
    try {
      for (const _ of cmSquadPlanDailyGen(g)) if (times.length) t += 500;
      expect(t).toBe(2500);
      expect(g.offers).toHaveLength(0);
      expect(times).toEqual([0, 1000, 2000]);
      expect(SLICE_STATS.beat - firstBeat).toBe(2);
    } finally { SL_ON.on = prev; DAY_PROGRESS.step = undefined; clock.mockRestore(); }
  });
  it('vagthunden melder et trin, der hænger over 60 s, én gang pr. kørsel med trinnets samlede tid (6/12: højst 1 pr. kørsel, 3 pr. side)', () => {
    reported.length = 0; resetStallReports();
    let t = 0, step = 'daily.processOffers';
    const wd = stallWatch(() => step, () => '2001-08-20', () => t);
    wd.check(); t = 59000; wd.check(); expect(reported).toEqual([]);
    t = 61000; wd.check(); t = 80000; wd.check(); expect(reported).toEqual([]);
    step = 'values'; t = 81000; wd.check();
    expect(reported).toEqual(['ContinueStalled: daily.processOffers 2001-08-20 81s']);
    t = 150000; wd.check(); step = 'x'; wd.check(); wd.end();
    expect(reported.length).toBe(1);
  });
});
