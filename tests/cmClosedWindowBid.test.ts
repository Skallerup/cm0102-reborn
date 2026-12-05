// CM 01/02: menneskets bud på en spiller med kontrakt efter transferfristen (ejerens fund 5/12: José Carlos/Mansfield, 29/4). Budskærmen 0x8e9760
// bygger buddet med build_bid 0x8e5d60 (0x8e9a17 → 0x8e56a0): can_sign_player 0x8ced40 svarer grund 9 (vinduet er lukket) → tidsnibble 1
// (0x8e76c5–0x8e76ee). Confirm Transfer Offer (0x8cfc90: nibble ≠ 0 og handlens dato 0x8cee70 efter i dag → i orden) viser altså Yes, og
// 0x8c3310 lægger handlen som et fremtidigt skifte (add_future_transfer 0x8cb9a0) på første dag i købers vindue. Før: nibble 0 → grund 9 →
// "Transfer Cancelled", og handlen faldt.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { act } from '../src/game/actions';
import { cmCompleteAgreed, processOffers } from '../src/game/transfers';
import { cmAgreed, cmConfirmAnswer, cmConfirmOpen, cmConfirmScreen, cmRepairClosedWindowBids, cmTalksOpen } from '../src/game/cmTransferTalks';
import { cmNeedsPermit } from '../src/game/cmPermit';
import { cmWindowOpen } from '../src/game/cmOfferCheck';
import type { TransferOffer } from '../src/game/types';

describe('bud efter transferfristen (3.9.60, ægte tilstand, Man Utd)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];
  createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const engClubs = new Set(Object.values(g.clubs).filter((c) => c.nation === eng && c.id !== mu).map((c) => c.id));
  const cands = Object.values(g.players).filter((p) => engClubs.has(p.club) && !p.loan && p.value > 0 && !cmNeedsPermit(g, p, mu, false))
    .sort((a, b) => a.value - b.value);
  const p = cands[Math.floor(cands.length / 2)];
  const home = p.club;

  it('nibble 1 ved buddet → Confirm Transfer Offer → skiftet på vinduets første dag', () => {
    g.date = '2002-04-29';
    expect(cmWindowOpen(g, g.clubs[mu], g.date)).toBe(false);
    g.knowledge[p.id] = 0;
    const fee = Math.max(p.value * 4, 1_000_000);
    g.clubs[mu].transferBudget = fee * 2;
    const r = act<TransferOffer | string>({ t: 'bid', pid: p.id, fee, loan: false, swap: [], terms: { fee, months: 0, sellOn: 0, lgFee: 0, lgApps: 10, intFee: 0, intApps: 10, pub: 0, swap: [] } });
    expect(typeof r).toBe('object');
    const o = r as TransferOffer;
    expect(o.cmTime).toBe(1);
    // gamle gemte spil: reparationen giver samme nibble ud fra buddets dato
    o.cmTime = undefined;
    cmRepairClosedWindowBids(g);
    expect(o.cmTime).toBe(1);
    o.respondBy = g.date;
    processOffers();
    expect(o.status).toBe('negotiating');
    expect(cmTalksOpen(g, o)).toBe(true);
    cmAgreed(o, p, { wage: 2000, years: 3 }, cmCompleteAgreed);
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(cmConfirmScreen(g, o).code).toBe(0);    // ikke "Transfer Cancelled" (grund 9)
    expect(cmConfirmAnswer(o, 'yes', cmCompleteAgreed)).toBe('completed');
    processOffers();
    expect(o.status).toBe('accepted');             // add_future_transfer 0x8cb9a0
    expect(o.cmFut! > g.date).toBe(true);
    expect(cmWindowOpen(g, g.clubs[mu], o.cmFut!)).toBe(true);
    expect(p.club).toBe(home);
    expect(g.news.some((n) => n.key === 'transfer.cmAgreed')).toBe(true);   // "The transfer will go through on {date}."
    g.date = o.cmFut!;
    processOffers();                                // process_due_future_transfers 0x8cbbe0
    expect(o.status).toBe('completed');
    expect(p.club).toBe(mu);
  });
});
