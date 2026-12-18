import { afterEach, expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, setGame, squad } from '../src/game/state';
import { cmCupTiedAfterMatch, cmIneligible } from '../src/game/cmEligibility';
import { cmEuroPrepareNext } from '../src/game/cmEurope';
import { finalOrder, recordResult, setupPlayoff } from '../src/game/competitions';
import { LEAGUE_RULES } from '../src/game/leagues';
import type { Fixture, MatchReport } from '../src/game/types';

afterEach(() => setGame(null));

it.each(['world-original', 'world'])('%s: League Cup binder spilleren og giver vinderen en UEFA-plads', db => {
  const world = readWorld(`public/data/${db}.json`);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const clubId = world.clubs.find(c => c[1] === 'Arsenal')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId, activeNations: [eng], lang: 'en', masking: true, seed: 11, mode: 'authentic' });
  const g = gs(), lc = g.comps['LC-60'], fa = g.comps[`CUP-${eng}`];
  expect(lc.nation).toBe(eng);
  const p = squad(clubId).find(x => !x.loan && !x.virtual && !x.injury)!;
  const other = g.comps.CM7.clubs.find(id => id !== clubId)!;
  const f = { comp: lc.id, home: other, away: clubId, date: g.date } as Fixture;
  cmCupTiedAfterMatch(g, f, { players: [{ id: p.id, team: 0 }] } as unknown as MatchReport);
  expect.soft(cmIneligible(g, p, f)).toBe(1);
  expect(cmIneligible(g, p, { ...f, comp: fa.id })).toBe(0);

  const year = g.season + 1;
  g.date = `${year}-05-06`;
  for (const id of ['CM7', 'CM8', 'CM9', 'CM10']) {
    g.comps[id].table.forEach((row, i) => { row.pts = 200 - i; });
    g.comps[id].finished = true;
  }
  const order = finalOrder(g.comps.CM8);
  setupPlayoff('PO-CM8', LEAGUE_RULES.CM8.playoff!, g.season);
  const fixtures = () => Object.values(g.fixtures).filter(x => x.comp === 'PO-CM8');
  const first = fixtures().filter(x => x.leg === 1);
  expect(first.map(x => [order.indexOf(x.home) + 1, order.indexOf(x.away) + 1].sort()).sort()).toEqual([[3, 6], [4, 5]]);
  for (const x of first) recordResult(x, { hg: 2, ag: 0 });
  for (const x of fixtures().filter(x => x.leg === 2)) recordResult(x, { hg: 1, ag: 0 });
  const final = fixtures().find(x => x.stage === 'F')!;
  expect(new Set([final.home, final.away])).toEqual(new Set(first.map(x => x.home)));
  recordResult(final, { hg: 0, ag: 1 });
  expect(g.comps['PO-CM8'].winner).toBe(final.away);

  // To engelske klubber uden for ligaens europæiske pladser vinder hver sin pokal.
  const [cup, leagueCup] = order.slice(8).filter(c => g.clubs[c].nation === eng);
  Object.assign(fa, { finished: true, winner: cup });
  Object.assign(lc, { finished: true, winner: leagueCup });
  g.date = `${year}-06-20`;
  cmEuroPrepareNext(g, {}, {});
  expect(g.cmEuroPrev).toBeDefined();
  const { CL, UEFA, UIC } = g.comps;
  expect(UEFA.clubs.includes(cup)).toBe(true);
  expect.soft(UEFA.clubs.includes(leagueCup)).toBe(true);
  const entrants = [...CL.clubs, ...UEFA.clubs, ...UIC.clubs];
  expect(new Set(entrants).size).toBe(entrants.length);
}, 120_000);
