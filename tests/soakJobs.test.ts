import { expect, it, vi } from 'vitest';
import { seekJob, trackJobs } from '../scripts/lib/soakJobs';
import type { GameState } from '../src/game/types';

function unemployed() {
  return {
    userClub: 0, dbKind: 'cm0102', options: { mode: 'authentic' }, activeNations: [4],
    clubs: Object.fromEntries([1, 2, 3, 4, 5, 6, 7].map(id => [id, {
      id, manager: id === 1 ? 17 : 0, nation: id === 2 ? 8 : 4, league: id === 3 ? 'hidden' : 'active',
    }])),
    comps: { active: { type: 'league' } }, leagues: { hidden: { hidden: true }, active: {} }, jobOffers: [], vacancies: [],
    cmBoard: { vac: [1, 2, 3, 4, 4, 5, 6, 7].map(club => ({ club })) },
  } as unknown as GameState;
}

it('den ugentlige jobsøgning finder tre ledige, spilbare klubber selv når den gamle liste er tom', () => {
  const g = unemployed(), act = vi.fn();
  seekJob(g, 6, act);
  expect(act).not.toHaveBeenCalled();
  seekJob(g, 7, act);
  expect(act.mock.calls).toEqual([4, 5, 6].map(club => [{ t: 'applyJob', club }]));
});

it('direkte ansættelse stopper de øvrige ansøgninger, også med den ældre stillingsliste', () => {
  const g = unemployed();
  g.cmBoard = undefined;
  g.vacancies = [5, 4, 7];
  const sent: number[] = [];
  seekJob(g, 7, ({ club }) => { sent.push(club); g.userClub = club; });
  seekJob(g, 14, ({ club }) => sent.push(club));
  expect(sent).toEqual([5]);
});

it('tager et gyldigt tilbud med det samme, også når første tilbud allerede er besat', () => {
  const g = unemployed(), act = vi.fn();
  g.jobOffers = [1, 5];
  seekJob(g, 1, act);
  expect(act.mock.calls).toEqual([[{ t: 'acceptJob', club: 5 }]]);
});

it('tæller faktiske ansættelser, også en kort ansættelse mellem to sæsonskifter', () => {
  const g = unemployed(), lines: string[] = [];
  g.date = '2006-04-29';
  g.clubs[5].name = 'Test';
  const jobs = trackJobs(g, line => lines.push(line.trim()));
  g.jobOffers = [5];
  seekJob(g, 1, () => 'ok');
  jobs.check();
  expect(jobs.total).toBe(0);
  g.userClub = 5;
  jobs.check();
  jobs.check();
  g.date = '2006-05-30';
  g.userClub = 0;
  jobs.check();
  expect(jobs.total).toBe(1);
  expect(lines).toEqual(['2006-04-29: nyt job i Test', '2006-05-30: uden job efter Test']);
});
