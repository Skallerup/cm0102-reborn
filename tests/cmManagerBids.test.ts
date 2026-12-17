import { expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { buildSlots, dailyGate, newPlanEntry } from '../src/game/cmSquadPlan';
import { cmSquadPlanNewManager, entryOf, storeEntry } from '../src/game/cmSquadPlanGame';
import { cmShortlistDaily, cmSlMoved, SL_ON } from '../src/game/cmShortlistGame';

it.each(['world-original-3968', 'world'])('F532: efter managerskifte venter klubben kun på reelle bud (%s)', (db) => {
  const w = readWorld(`public/data/${db}.json`);
  const eng = w.nations.findIndex(n => n.name === 'England');
  const club = (name: string) => w.clubs.find(c => c[1] === name || c[2] === name)![0];
  const seller = club('Arsenal'), buyer = club('Liverpool');
  createGame(w, { managerName: 'T', managerNation: eng, clubId: seller, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const [target, future, other] = squad(seller).filter(p => !p.loan && p.contract);
  const own = squad(buyer).find(p => !p.loan && p.contract)!;
  const bid = { id: g.nextId.offer++, player: target.id, buyer, seller, fee: 1000, loan: false,
    status: 'pending' as const, created: g.date, respondBy: g.date };
  g.offers = [bid];
  g.cmSlPairs = [];
  g.cmPlan = {};
  const plan = newPlanEntry();
  buildSlots(plan);
  plan.state = 1;
  Object.assign(plan.slots[2], { f: target.id, s17: bid.id });
  storeEntry(g, buyer, plan);
  cmSquadPlanNewManager(g, buyer);
  expect(entryOf(g, buyer).state).toBe(2);
  expect(entryOf(g, buyer).slots[2].s17).toBe(bid.id);
  const prev = SL_ON.on;
  SL_ON.on = true;
  try {
    // Gennemført handel uden et tilbageværende ønskelistepar.
    cmSlMoved(g, target, buyer, buyer);
    expect(entryOf(g, buyer).slots[2].s17).toBe(-1);
    // Ældre spil: én spiller er allerede ankommet, ét nummer tilhører en anden spiller.
    const saved = entryOf(g, buyer);
    const deal = { ...bid, id: g.nextId.offer++, player: future.id, status: 'accepted' as const, cmFut: '2030-07-01' };
    g.offers = [deal];
    Object.assign(saved.slots[2], { f: own.id, s17: bid.id });
    Object.assign(saved.slots[3], { f: other.id, s17: deal.id });
    Object.assign(saved.slots[4], { f: future.id, s17: deal.id });
    storeEntry(g, buyer, saved);
    const check = (count: number) => {
      let checked = false;
      cmShortlistDaily(g, () => null, () => n => n - 1, (e, rand, bids) => {
        expect(bids).toBe(count);
        expect(dailyGate(e, rand, bids)).toBe(count === 0);
        checked = true;
        return false;
      });
      expect(checked).toBe(true);
    };
    check(1);
    expect(entryOf(g, buyer).slots.slice(2, 5).map(s => s.s17)).toEqual([-1, -1, deal.id]);
    g.offers = [];
    check(0);
  } finally { SL_ON.on = prev; }
}, 120_000);
