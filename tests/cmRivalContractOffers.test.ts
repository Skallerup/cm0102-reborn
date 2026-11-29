// Ejerens fund (Källström, 28/11): mennesket og en computerklub fik begge accepteret et bud og tilbød spilleren kontrakt – computerklubben fik ham,
// og mennesket hørte intet. I originalen ligger begge kontrakttilbud på spillerens liste (+0x34, add_contract_offer 0x4cc490), og
// resolve_contract_offers 0x4ce4e0 afgør dem alle på én gang: vinderen +0x50 = 2, de andre +0x50 = 1 → handle_player_rejected_terms 0x8c28c0 →
// "<X> rejects {Klub}" til menneskets køber. Menneskets accepterede bud (tilstand 9, 0x8c63a0 @0x8c6a8c) blokerer ikke computerens beslutning
// (0x8cd150 venter kun på tilstand 0/1/5/6).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { addDays } from '../src/game/dates';
import { cmAcceptBid, cmOfferContract, cmTalksDemand } from '../src/game/cmTransferTalks';
import '../src/game/transfers';
import type { SlDueCtx } from '../src/game/cmShortlistGame';
import type { Player, TransferOffer } from '../src/game/types';

describe('menneskets og computerens kontrakttilbud på samme spiller (3.9.68, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  const due = (cx: Partial<SlDueCtx>) => (globalThis as { __cmSlDue?: (cx: SlDueCtx) => void }).__cmSlDue!({
    loanAnswer: () => 1, delay: () => 2, interest: () => 1, rand: () => () => 0, offerContract: () => null, decide: () => 0, asking: () => null,
    buyAnswer: () => 1, sched: (d) => d, ...cx,
  } as SlDueCtx);

  /** menneskets accepterede bud med kontrakttilbuddet (kravet × 1,5 – spilleren siger ja alene), og en computerklubs tilbud, der forfalder i dag */
  function setup(skip: number): { o: TransferOffer; ai: TransferOffer; p: Player } {
    const g = gs();
    const sellers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    let n = 0;
    for (const s of sellers) {
      for (const p of squad(s.id).sort((a, b) => b.ca - a.ca).slice(4, 8)) {
        const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: mu, seller: s.id, fee: p.value, loan: false, status: 'pending', created: g.date, respondBy: g.date };
        g.offers.push(o);
        cmAcceptBid(o, p);
        if (o.status !== 'negotiating' || n++ < skip) continue;
        const want = cmTalksDemand(o)!;
        g.clubs[mu].wageBudget += want.wage * 10;
        const years = Math.max(1, Number(want.expires.slice(0, 4)) - Number(g.date.slice(0, 4)));
        expect(cmOfferContract(o, Math.round(want.wage * 1.5), years, { signOn: want.signOn })).toBe('cmSent');
        o.cmTalks!.due = addDays(g.date, 3);
        const buyer = sellers.find((c) => c.id !== s.id)!;
        const ai: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: buyer.id, seller: s.id, fee: p.value, loan: false, status: 'negotiating', created: g.date, respondBy: g.date, cmAi: true, cmK: new Array(0x50).fill(0) };
        g.offers.push(ai);
        return { o, ai, p };
      }
    }
    throw new Error('ingen spiller ville tale med Man Utd');
  }

  it('computerens tilbud vinder: mennesket får "<X> rejects {Club}" (0x8c28c0), og hans forhandling venter ikke på computeren', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const { o, ai } = setup(0);
    const from = g.nextId.news;
    due({ decide: () => 1e9 });
    // computerens tilbud blev afgjort i dag (før ventede det, så længe menneskets bud var i forhandling)
    expect(ai.respondBy).not.toBe(addDays(g.date, 2));
    expect(o.cmTalks!.state).toBe(4);
    const rej = g.news.filter((x) => x.id >= from).find((x) => x.key === 'transfer.cmRejects');
    expect(rej?.link).toEqual({ kind: 'offer', id: o.id });
  });

  it('menneskets tilbud vinder: "accepts" og Confirm Transfer Offer; computerens tilbud afvises', () => {
    const g = gs();
    const { o, ai } = setup(1);
    const from = g.nextId.news;
    due({ decide: () => 0 });
    expect(o.cmTalks!.state).toBe(5);
    expect(g.news.filter((x) => x.id >= from).some((x) => x.key === 'transfer.cmAgrees')).toBe(true);
    expect(ai.status).not.toBe('negotiating');
  });

  it('menneskets tilbud forfalder først: computerens tilbud på samme spiller afgøres samme dag (én beslutning for alle tilbud)', () => {
    const g = gs();
    const { o, ai } = setup(2);
    ai.respondBy = addDays(g.date, 4);
    o.cmTalks!.due = g.date;
    const from = g.nextId.news;
    due({ decide: () => 1e9 });
    expect(o.cmTalks!.state).toBe(4);
    expect(g.news.filter((x) => x.id >= from).some((x) => x.key === 'transfer.cmRejects')).toBe(true);
  });
});
