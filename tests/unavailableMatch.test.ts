import { afterEach, expect, it } from 'vitest';
import { fixturesOn, indexFixture, setGame } from '../src/game/state';
import { createLiveMatch, emptyMatchSide, playOverdue, playPendingAsAi, prepareMatch, quickPlayUserMatch, quickReport, resolveUnavailableOpponent, runUntil, simulateFixture, tryLiveMatch } from '../src/game/sim';
import { intlHooks } from '../src/game/hooks';
import { cmFrCancel } from '../src/game/cmFriendlyOffers';
import { emptySlot } from '../src/game/humans';
import type { Fixture, GameState } from '../src/game/types';

const originalAway = intlHooks.ntAway;
afterEach(() => { intlHooks.ntAway = originalAway; setGame(null); });

// To helt lokale testklubber, uden spillerdatabase eller forudgående sæson.
function setup(year: number, visitors = 0, comp = 'FRIENDLY') {
  const date = `${year}-08-18`;
  const f: Fixture = { id: 33, date, home: 1, away: 2, comp, round: 1 };
  const club = (id: number) => ({ id, name: `Test ${id}`, manager: 0, rep: 40, nation: 0, league: 'L', seats: 5000 });
  const players = Array.from({ length: 20 + visitors }, (_, i) => ({
    id: i + 1, club: i < 20 ? 1 : 2, name: `P${i}`, first: 'T', last: `${i}`, nation: 0,
    pos: [i % 20 ? 1 : 20, 1, 15, 10, 15, 10, 15, 1], side: [15, 15, 15], attrs: Array(64).fill(10),
    condition: 100, morale: 10, dob: `${year - 24}-01-01`, ca: 100, pa: 120, rep: 50, banned: 0,
    reserves: i >= 38, injury: null, form: [], history: [],
  }));
  const g = {
    date, season: year, dbKind: 'cm0102', dbYear: year, options: { mode: 'authentic', engine: 'original', rules: 'classic' },
    seed: 11, rng: 11, userClub: 1, manager: {}, activeNations: [0], nations: [{ name: 'Test' }],
    cmFrSubs: 1, cmPickRes: 1, cmVirt: 1, cmMatch: 1, names: { 0: [['Test'], ['Player']] },
    clubs: { 1: club(1), 2: { ...club(2), nation: visitors ? 0 : -1 } }, players: Object.fromEntries(players.map(p => [p.id, p])),
    comps: { L: { id: 'L', type: 'league', nation: 0, clubs: [1, 2], tier: 1 } }, leagues: {}, staff: {}, news: [],
    fixtures: { [f.id]: f }, pendingFixture: f.id, dayDone: false, reports: {}, nextId: { news: 1 },
  } as unknown as GameState;
  setGame(g);
  return { g, f };
}

it.each([2001, 2026])('%i: tom modstander stopper både hurtigkamp og ferie før kampstart', async year => {
  const { g, f } = setup(year);
  const m = prepareMatch(f);
  expect(m.home.tactic.lineup.filter(Boolean)).toHaveLength(11);
  expect(m.home.tactic.bench).toHaveLength(9);
  expect(m.away.players.size).toBe(0);
  expect(emptyMatchSide(m)).toBe(f.away);
  expect(tryLiveMatch(f)).toEqual({ unavailable: f.away });
  expect(() => createLiveMatch(f)).toThrow('Empty match squad');
  expect(quickReport()).toBeNull();
  expect(simulateFixture(f)).toBeNull();
  expect(g.fixtures[f.id]).toBe(f);
  const own = g.tactic;
  g.manager.holiday = {} as never;
  expect(quickPlayUserMatch()).toBeNull();
  expect(await runUntil({ autoPlay: true, maxDays: 1 })).toEqual({ match: f.id });
  expect(g.tactic).toBe(own);
  expect(g.pendingFixture).toBe(f.id);
  expect(f.result).toBeUndefined();
});

it.each(['FRIENDLY', 'RSV'])('%s: aflys kun en stadig tom lokal modstander og fjern også genindlæste kampindeks', comp => {
  const { g, f } = setup(2026, 0, comp);
  expect(fixturesOn(g.date)).toContain(f.id);
  g.humans = [{}] as GameState['humans'];
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  g.humans = undefined;
  expect(g.pendingFixture).toBe(f.id);
  expect(resolveUnavailableOpponent(f.id)).toBe('ok');
  expect(fixturesOn(g.date)).not.toContain(f.id);
  expect(g.fixtures[f.id]).toBeUndefined();
  expect(g.pendingFixture).toBeNull();
  expect(g.reports[f.id]).toBeUndefined();
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
});

it.each(['L', 'FRIENDLY'])('baggrundskamp %s uden gæster: ingen kampmotor, intet resultat og korrekt datoindeks', comp => {
  const { g, f } = setup(2026, 0, comp);
  g.pendingFixture = null;
  g.userClub = 0;
  expect(simulateFixture(f)).toBeNull();
  expect(f.result).toBeUndefined();
  expect(g.reports[f.id]).toBeUndefined();
  expect(fixturesOn(g.date)).not.toContain(f.id);
  if (comp === 'L') {
    expect(f.date > g.date).toBe(true);
    expect(fixturesOn(f.date)).toContain(f.id);
  } else expect(g.fixtures[f.id]).toBeUndefined();
});

it.each(['jobskifte', 'sæsonslut'])('%s: en tom ligakamp flyttes kun én gang uden at blive afgjort', reason => {
  const { g, f } = setup(2026, 0, 'L');
  if (reason === 'jobskifte') {
    g.userClub = 0;
    playPendingAsAi();
  } else {
    g.pendingFixture = null;
    playOverdue(['L'], null);
    expect(g.userClub).toBe(1);
  }
  expect(g.pendingFixture).toBeNull();
  expect(g.cmPP).toHaveLength(1);
  expect(f.date > g.date).toBe(true);
  expect(fixturesOn(f.date)).toEqual([f.id]);
  expect(f.result).toBeUndefined();
  expect(g.reports[f.id]).toBeUndefined();
});

it('en turné må ikke aflyse en anden managers ventende kamp eller delvist fjerne de andre datoer', () => {
  const { g, f } = setup(2026);
  const other = { ...f, id: 45, date: '2026-08-22' };
  g.fixtures[other.id] = other;
  indexFixture(other.id, other.date);
  g.cmFrH = { m: [], t: [{ club: g.userClub, nation: 0, slots: [other, f].map(x => ({ d: x.date, st: 1, opp: x.away })) }] };
  g.pendingFixture = null;
  g.humans = [{ ...emptySlot('a', 'Away', 0), userClub: f.away, pendingFixture: f.id }];
  expect(cmFrCancel(g, { tour: 0 })).toBe('none');
  for (const x of [other, f]) expect(fixturesOn(x.date)).toContain(x.id);
  expect(g.cmFrH.t).toHaveLength(1);
});

it('to afviste forsøg ændrer hverken managerens hold, computerens reserver eller kampens resultat', () => {
  const { g, f } = setup(2026, 20);
  const own = prepareMatch(f).home.tactic;
  g.tactic = { ...own, lineup: [0, ...own.lineup.slice(1)] };
  const original = structuredClone(g.tactic);
  for (const p of Object.values(g.players)) if (p.club === f.away) p.reserves = true;
  intlHooks.ntAway = (_, club) => club === f.away;
  for (let i = 0; i < 2; i++) {
    expect(tryLiveMatch(f)).toEqual({ unavailable: f.away });
    expect(g.tactic).toEqual(original);
    expect(Object.values(g.players).filter(p => p.club === f.away && p.reserves)).toHaveLength(20);
    expect(cmFrCancel(g, { fixture: f.id })).toBe('none');
    expect(g.pendingFixture).toBe(f.id);
    expect(f.result).toBeUndefined();
  }
});

it('venskabskamp: en spiller er blevet klar, mens bekræftelsen var åben', () => {
  const { g, f } = setup(2026, 20);
  intlHooks.ntAway = (_, club) => club === f.away;
  expect(tryLiveMatch(f)).toEqual({ unavailable: f.away });
  intlHooks.ntAway = () => false;
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  expect(g.fixtures[f.id]).toBe(f);
  expect(g.pendingFixture).toBe(f.id);
});

it('fællesspil kan ikke aflyse en ventende kamp via kampprogrammet; en lokal bot er en computermodstander', () => {
  const { g, f } = setup(2026);
  g.clubs[f.away].manager = -1;
  g.active = 'h';
  g.humans = [emptySlot('h', 'Home', 0), { ...emptySlot('a', 'Away', 0), userClub: f.away }];
  expect(cmFrCancel(g, { fixture: f.id })).toBe('none');
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  g.localMp = true;
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  g.humans[1].bot = { style: 'pragmatic' };
  expect(resolveUnavailableOpponent(f.id)).toBe('ok');
  expect(g.pendingFixture).toBeNull();
  expect(g.fixtures[f.id]).toBeUndefined();
});

it.each([2001, 2026])('%i: bruger kun de tilgængelige reserver ved fuldt landsholdsfravær blandt seniorerne', year => {
  const { f } = setup(year, 27);
  intlHooks.ntAway = (p, club) => club === 2 && !p.reserves;
  const m = prepareMatch(f);
  expect(m.away.tactic.lineup.filter(Boolean)).toEqual(expect.arrayContaining([39, 40, 41, 42, 43, 44, 45, 46, 47]));
  expect(emptyMatchSide(m)).toBeUndefined();
  const live = createLiveMatch(f);
  expect(live.teams[1].all.length).toBe(9);
  expect(live.runToEnd().players.filter(p => p.team === 1).length).toBe(9);
});

it('én spilleberettiget starter må ikke efterlade otte ledige reserver uden for kampen', () => {
  const { f } = setup(2026, 27);
  const starter = prepareMatch(f).away.tactic.lineup[0];
  const eligible = [starter, 39, 40, 41, 42, 43, 44, 45, 46];
  intlHooks.ntAway = (p, club) => club === f.away && !eligible.includes(p.id);
  const live = createLiveMatch(f);
  expect(live.teams[1].all.map(s => s.p.id).sort()).toEqual(eligible.sort());
});

it('en ventende ligakamp kan kun flyttes, når modstanderen stadig er tom', () => {
  const { f, g } = setup(2026, 20, 'L');
  const today = g.date;
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  intlHooks.ntAway = (_, club) => club === f.away;
  expect(emptyMatchSide(prepareMatch(f))).toBe(f.away);
  expect(resolveUnavailableOpponent(f.id)).toBe('ok');
  expect(g.pendingFixture).toBeNull();
  expect(g.dayDone).toBe(true);
  expect(f.date > today).toBe(true);
  expect(fixturesOn(today)).not.toContain(f.id);
  expect(fixturesOn(f.date)).toContain(f.id);
  expect(f.result).toBeUndefined();
  expect(g.reports[f.id]).toBeUndefined();
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
});

it('kalenderen beholder en anden ligakamp og registrerer kun én udsættelse', () => {
  const { f, g } = setup(2026, 0, 'L');
  g.cmCal = g.cmClash = 1;
  const other = { ...f, id: 44, date: '2026-08-26' };
  g.fixtures[other.id] = other;
  indexFixture(other.id, other.date);
  expect(resolveUnavailableOpponent(f.id)).toBe('ok');
  expect(f.date).not.toBe(other.date);
  expect(fixturesOn(other.date)).toContain(other.id);
  expect(fixturesOn(f.date)).toContain(f.id);
  expect(resolveUnavailableOpponent(f.id)).toBe('none');
  expect(g.cmPP).toMatchObject([{ date: g.date, home: 1, away: 2 }]);
});
