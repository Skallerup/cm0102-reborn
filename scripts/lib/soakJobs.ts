import { openVacancies } from '../../src/game/board';
import type { GameState } from '../../src/game/types';

type JobAction = { t: 'acceptJob' | 'applyJob'; club: number };

/** Sæsonprøvens manager tager første gyldige tilbud eller søger højst
 * tre stillinger hver syvende tur. Samme stillingsliste som Job Information. */
export function seekJob(g: GameState, turn: number, act: (action: JobAction) => unknown) {
  if (g.userClub) return;
  const offer = g.jobOffers.find(id => g.clubs[id]?.manager === 0);
  if (offer) {
    act({ t: 'acceptJob', club: offer });
    return;
  }
  if (turn % 7 !== 0) return;
  let attempts = 0;
  for (const id of openVacancies(g)) {
    const club = g.clubs[id];
    if (!club || club.manager !== 0 || g.leagues[club.league]?.hidden || !g.activeNations.includes(club.nation)) continue;
    if (g.cmBoard && g.comps[club.league]?.type !== 'league') continue;
    act({ t: 'applyJob', club: id });
    attempts++;
    if (g.userClub || attempts === 3) break;
  }
}

/** Et acceptforsøg kan returnere 'ok' uden ansættelse. Følg klubben
 * efter jobsøgning og efter dagsskift, også når klubben er uændret 0. */
export function trackJobs(g: GameState, log: (line: string) => void = console.log) {
  let lastClub = g.userClub, jobs = 0;
  return {
    check() {
      if (lastClub === g.userClub) return;
      if (g.userClub) {
        log(`  ${g.date}: nyt job i ${g.clubs[g.userClub].name}`);
        jobs++;
      } else log(`  ${g.date}: uden job efter ${g.clubs[lastClub]?.name ?? lastClub}`);
      lastClub = g.userClub;
    },
    get total() { return jobs; },
  };
}
