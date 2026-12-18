import { afterEach, expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { act } from '../src/game/actions';
import { createGame } from '../src/game/newgame';
import { gs, setClub, setGame, squad, squadIds } from '../src/game/state';
import { cmAgreed, cmTalksOpen } from '../src/game/cmTransferTalks';
import { cmCompleteAgreed, processOffers, startPreContract } from '../src/game/transfers';
import { endDueLoansDaily } from '../src/game/season';
import { addDays } from '../src/game/dates';
import type { GameState, TransferOffer } from '../src/game/types';

function setup(year: number) {
  setGame({
    id: 'test', rng: 12, dbKind: 'cm0102', dbYear: year, season: year, options: { mode: 'authentic' },
    date: `${year + 1}-02-01`, userClub: 1, nations: [{ name: 'England' }],
    clubs: { 1: { id: 1, manager: -1 }, 2: { id: 2, manager: 0 }, 3: { id: 3, manager: 0 } },
    players: { 7: { id: 7, club: 3, loan: { from: 2, until: `${year + 1}-05-31` }, contract: { expires: `${year + 1}-06-30` } } },
    offers: [], fixtures: {}, nextId: { offer: 12 },
  } as unknown as GameState);
  return gs();
}

afterEach(() => setGame(null));

it.each(['world-original', 'world'])('%s: fra forhandling under udlejning til frit skifte efter hjemkomst', db => {
  const world = readWorld(`public/data/${db}.json`);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const club = (name: string) => world.clubs.find(c => c[1] === name)![0];
  const us = club('Arsenal'), parent = club('Liverpool'), loan = club('Everton');
  createGame(world, { managerName: 'T', managerNation: eng, clubId: us, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  for (const q of squad(us).slice(35)) setClub(q, 0);
  const p = squad(parent).find(x => x.nation === eng && !x.loan && x.contract && !x.contract.futureClub && !x.virtual)!;
  const expiry = addDays(g.date, 14);
  p.loan = { from: parent, until: addDays(g.date, 5) };
  setClub(p, loan);
  p.contract!.expires = expiry;
  const o = act<TransferOffer>({ t: 'preContract', pid: p.id });
  expect(o.seller).toBe(parent);
  expect(act({ t: 'cmOfferRole', pid: p.id, offer: o.id, role: 'rotation' })).toBe('ok');
  expect(act({ t: 'preContract', pid: p.id })).toBe(o);
  g.date = p.loan!.until;
  endDueLoansDaily();
  processOffers();
  expect(p.club).toBe(parent);
  expect(cmTalksOpen(g, o)).toBe(true);
  expect(act({ t: 'negotiate', pid: p.id, offer: o.id, wage: 50, years: 2 })).toBe('cmSent');
  cmAgreed(o, p, { wage: 50, years: 2 }, cmCompleteAgreed);
  expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('completed');
  processOffers();
  expect(o.status).toBe('accepted');
  expect(o.cmFut! >= expiry).toBe(true);
  expect(p.club).toBe(parent);
  g.date = o.cmFut!;
  processOffers();
  expect(o.status).toBe('completed');
  expect(p.club).toBe(us);
  expect(p.squadStatus).toBe('rotation');
  expect(p.moves?.at(-1)).toMatchObject({ from: parent, to: us, fee: 0, bosman: true });
  expect(squadIds(loan)).not.toContain(p.id);
  expect(squadIds(parent)).not.toContain(p.id);
  expect(squadIds(us).filter(id => id === p.id)).toHaveLength(1);
}, 120_000);

it('genåbner kun den igangværende forhandling og beskytter afsendte vilkår', () => {
  const g = setup(2026);
  const o = startPreContract(7) as TransferOffer;
  o.cmRole = 'rotation';
  expect.soft(startPreContract(7)).toBe(o);
  o.cmTalks = { state: 1, rounds: 1, terms: { wage: 300, years: 2 } };
  expect.soft(startPreContract(7)).toBe('transfer.alreadyBidding');
  expect.soft(g.offers).toHaveLength(1);
  expect.soft(g.nextId.offer).toBe(13);
  o.status = 'withdrawn';
  expect(startPreContract(7)).toMatchObject({ id: 13, preContract: true });
});
