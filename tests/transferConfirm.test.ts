import { describe, expect, it, beforeAll } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { act, actionReplay, applyActionAs, setActionSink, type Action } from '../src/game/actions';
import { enableMultiplayer } from '../src/game/humans';
import { addBot, botsDaily } from '../src/game/bots';
import { cmConfirmOpen, cmSellAgreed, cmTalksOpen } from '../src/game/cmTransferTalks';
import { addDays } from '../src/game/dates';
import { createGame } from '../src/game/newgame';
import { gs, setClub, squad } from '../src/game/state';
import { processOffers } from '../src/game/transfers';
import type { TransferOffer } from '../src/game/types';

describe.each(['world-original', 'world'])('%s: svar på transferbud', (db) => {
  let us: number, them: number, eng: number;
  function start() {
    const world = readWorld(`public/data/${db}.json`);
    eng = world.nations.findIndex(n => n.name === 'England');
    us = world.clubs.find(c => c[1] === 'Arsenal')![0];
    them = world.clubs.find(c => c[1] === 'Liverpool')![0];
    createGame(world, { managerName: 'T', managerNation: eng, clubId: us, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    for (const id of [us, them]) {
      for (const p of squad(id).slice(35)) setClub(p, 0);
    }
  }
  beforeAll(start, 120_000);

  function bid(seller: number, n: number): TransferOffer {
    const g = gs();
    const p = squad(seller).filter(x => x.nation === eng && !x.loan && x.contract)[n];
    const o: TransferOffer = { id: g.nextId.offer++, seller, buyer: seller === us ? them : us, player: p.id,
      fee: 1000, loan: false, status: 'negotiating', created: g.date, respondBy: addDays(g.date, 30) };
    g.offers.push(o);
    return o;
  }

  it('svar fra en gammel dialog må ikke ramme det nye bud på samme spiller', () => {
    const old = bid(them, 0);
    old.status = 'withdrawn';
    const next = bid(them, 0);
    next.cmTalks = { state: 0, rounds: 0 };
    const ref = { pid: old.player, offer: old.id };
    const before = structuredClone(next);
    expect.soft(act({ t: 'cmOfferRole', ...ref, role: 'backup' })).toBe('error');
    expect.soft(act({ t: 'negotiate', ...ref, wage: 50, years: 1 })).toBe('refused');
    expect.soft(act({ t: 'withdraw', ...ref })).toBe('error');
    expect.soft(next).toEqual(before);
    next.status = 'countered';
    next.counter = 2000;
    expect.soft(act({ t: 'acceptCounter', ...ref })).toBe('error');
    expect.soft(next.status).toBe('countered');
    next.status = 'withdrawn';
  });

  it('sælgers gamle afslag rammer ikke et nyt bud fra samme klub', () => {
    const old = bid(us, 0), next = bid(us, 0);
    old.status = 'withdrawn';
    next.status = 'pending';
    act({ t: 'respond', pid: old.player, buyer: old.buyer, offer: old.id, action: 'reject', all: true });
    expect(next.status).toBe('pending');
    act({ t: 'respond', pid: next.player, buyer: next.buyer, offer: next.id, action: 'reject' });
    expect(next.status).toBe('rejected');
  });

  it('et sendt tilbud og en afventende arbejdstilladelse låser vilkårene', () => {
    const g = gs(), o = bid(them, 1);
    o.cmTalks = { state: 0, rounds: 0 };
    const ref = { pid: o.player, offer: o.id };
    expect(act({ t: 'cmOfferRole', ...ref, role: 'rotation' })).toBe('ok');
    expect(act({ t: 'negotiate', ...ref, wage: 50, years: 1 })).toBe('cmSent');
    for (const state of [1, 10] as const) {
      if (state === 10) o.cmTalks = { state, rounds: 0, agreed: { wage: 50, years: 1 }, permitDue: addDays(g.date, 18) };
      const before = structuredClone(o);
      expect.soft(cmTalksOpen(g, o)).toBe(false);
      expect.soft(act({ t: 'cmOfferRole', ...ref, role: 'backup' })).toBe('error');
      expect.soft(act({ t: 'negotiate', ...ref, wage: 100, years: 2 })).toBe('refused');
      expect.soft(o).toEqual(before);
    }
    o.status = 'withdrawn';
  });

  it.each(['køb', 'salg'])('%s: præcis én ny besked efter en uge, kun ét gyldigt ja', side => {
    const g = gs(), o = bid(side === 'salg' ? us : them, 0);
    const p = g.players[o.player];
    if (side === 'salg') cmSellAgreed(o, p);
    else o.cmTalks = { state: 5, rounds: 0, agreed: { wage: 1000, years: 3 } };
    const ref = { t: 'cmConfirm', offer: o.id } as const;
    expect(act({ ...ref, answer: 'delay' })).toBe('delayed');
    const from = g.nextId.news;
    const reminders = () => g.news.filter(x => x.id >= from && x.key === 'transfer.cmAgrees' && x.link?.id === o.id);
    g.date = addDays(g.date, 6);
    processOffers();
    expect(reminders()).toHaveLength(0);
    expect(act({ ...ref, answer: 'yes' })).toBe('refused');
    g.date = addDays(g.date, 1);
    processOffers();
    processOffers();
    expect.soft(reminders()).toHaveLength(1);
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(act({ ...ref, answer: 'yes' })).toBe('completed');
    expect(act({ ...ref, answer: 'yes' })).toBe('refused');
    if (side === 'køb') expect.soft(act({ t: 'withdraw', offer: o.id, pid: p.id })).toBe('error');
    expect(p.club).toBe(o.seller);
    processOffers();
    expect(p.club).toBe(o.buyer);
  });

  it('to manageres lokale bud nr. N får hver sit kontraktsvar i fællesspillet', () => {
    const g = gs();
    enableMultiplayer('host', 'T');
    expect(applyActionAs('guest', { t: 'join', name: 'G', club: them, nation: eng })).toBe('ok');
    const pid = Object.values(g.players).find(p => !p.club && !p.loan && !p.virtual)!.id;
    const sent: Action[] = [];
    setActionSink(a => sent.push(a));
    try {
      const local = act<TransferOffer>({ t: 'bid', pid, loan: false, fee: 0 });
      expect(act({ t: 'negotiate', pid, offer: local.id, wage: 50, years: 1 })).toBe('cmSent');
      expect(sent[0]).toMatchObject({ localOffer: local.id });
      // Genskab budlisten fra før trækket og afspil gæstens bud først.
      g.offers = g.offers.filter(o => o !== local);
      g.nextId.offer = local.id;
    } finally { setActionSink(null); }
    const replay = actionReplay();
    replay('guest', sent[0]);
    replay('host', sent[0]);
    replay('host', sent[1]);
    if (sent[1].t !== 'negotiate') throw new Error('Mangler kontraktsvar');
    replay('guest', { ...sent[1], wage: 100 });
    const offers = g.offers.filter(o => o.player === pid);
    expect(offers.map(o => [o.buyer, o.cmTalks?.terms?.wage])).toEqual([[them, 100], [us, 50]]);
  });

  it('en bot som køber udsætter ved pengemangel og bekræfter først på fristdagen', () => {
    start();
    enableMultiplayer('host', 'T');
    expect(addBot('Bo', them, eng, 'pragmatic')).toBe('ok');
    const o = bid(us, 0);
    o.cmTalks = { state: 5, rounds: 0, agreed: { wage: 1000, years: 3 } };
    const g = gs();
    g.clubs[them].transferBudget = 0;
    botsDaily();
    expect(o.cmTalks.delayUntil).toBe(addDays(g.date, 7));
    g.clubs[them].transferBudget = 100_000;
    g.date = addDays(g.date, 6);
    botsDaily();
    expect(o.cmTalks.state).toBe(5);
    g.date = addDays(g.date, 1);
    processOffers();
    botsDaily();
    expect(o.cmTalks.state).toBe(6);
    processOffers();
    expect(gs().players[o.player].club).toBe(them);
  }, 120_000);
});
