// Fejlrapport #49: menneskets salg til en computerklub i købers lukkede transfervindue – Respond viste "Transfer Cancelled" (grund 9), fordi
// computerens bud på menneskets spiller ikke fik build_bid's tidsnibble 1 (0x8cfd31 → kode 0, handlen på vinduets åbningsdag, add_future_transfer 0x8cb9a0)
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { processOffers, respondToOffer, playerInterest } from '../src/game/transfers';
import { act } from '../src/game/actions';
import { cmConfirmOpen, cmConfirmScreen, cmRepairClosedWindowBids } from '../src/game/cmTransferTalks';
import type { TransferOffer } from '../src/game/types';

describe('salg til en computerkøber i det lukkede vindue (3.9.68, ægte tilstand)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  it('bud uden nibble: reparationen giver nibble 1, Respond er ikke Transfer Cancelled, og handlen gennemføres 4/6', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 6, mode: 'authentic' });
    const g = gs();
    g.date = '2002-04-10';   // England: vinduet lukker 27/3 og åbner 4/6
    const buyers = Object.values(g.clubs).filter((c) => c.id !== mu && c.league === g.clubs[mu].league);
    const p = squad(mu).sort((a, b) => b.ca - a.ca).slice(12, 30).find((q) => buyers.some((b) => playerInterest(q, b) === 'yes'))!;
    const b = buyers.find((x) => playerInterest(p, x) === 'yes')!;
    const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: b.id, seller: mu, fee: Math.round(p.value / 2), loan: false, status: 'pending', created: g.date, respondBy: g.date, final: true };
    g.offers.push(o);
    cmRepairClosedWindowBids(g);
    expect(o.cmTime).toBe(1);
    respondToOffer(o.id, 'accept', undefined, undefined, undefined, {});
    processOffers();
    g.date = o.cmSellWait!.due!;
    processOffers();
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(cmConfirmScreen(g, o).code).toBe(0);   // før: 2 (Transfer Cancelled)
    expect(act({ t: 'cmConfirm', offer: o.id, answer: 'yes' })).toBe('completed');
    processOffers();
    expect(o.status).toBe('accepted');
    expect(o.cmFut).toBe('2002-06-04');
    expect(p.club).toBe(mu);
    g.date = '2002-06-04';
    processOffers();
    expect(p.club).toBe(b.id);
    expect(o.status).toBe('completed');
  });
});
