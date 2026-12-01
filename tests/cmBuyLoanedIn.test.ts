// CM 01/02: Approach To Buy på en spiller, menneskets klub har lejet ind (Action-menuen 0x872794). Originalens bud har ingen sælger – sælgeren er
// altid kontraktklubben (get_contract 0x4cf5a0 +4), dvs. moderklubben (offerLive.ts). Hele forløbet (svaret 0x8c63a0 → accept_transfer_bid
// 0x8c0080, kontraktforhandlingen, Confirm Transfer Offer 0x8cfc90) kører mod moderklubben, og handlen 0x8c9720 afslutter lejen i grenen
// "køberen = lejeklubben" (0x8c9d3d: staff +0x39 == køberen → 0x4d0bd0 lejekontrakten væk, +0x39 = kontraktklubben) og overfører ham derfra.
// Før faldt buddet, fordi kontrollerne så på spillerens klub (= os) i stedet for kontraktklubben.
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, setClub } from '../src/game/state';
import { act } from '../src/game/actions';
import { cmCompleteAgreed, completeTransfer, processOffers } from '../src/game/transfers';
import { cmAgreed, cmConfirmAnswer, cmConfirmOpen, cmTalksOpen } from '../src/game/cmTransferTalks';
import { offerLive } from '../src/game/offerLive';
import { cmNeedsPermit } from '../src/game/cmPermit';
import { SL_ON } from '../src/game/cmShortlistGame';
import type { TransferOffer } from '../src/game/types';

afterEach(() => { SL_ON.on = false; });

describe('køb af en indlejet spiller (3.9.60, ægte tilstand, Man Utd)', { timeout: 600_000 }, () => {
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

  it('bud → moderklubbens svar → kontrakt → Confirm Transfer Offer → skiftet; lejen ophører', () => {
    setClub(p, mu);
    p.loan = { from: home, until: '2002-06-30' };
    g.knowledge[p.id] = 0;
    const balance = g.clubs[home].balance;
    const fee = Math.max(p.value * 4, 1_000_000);
    const r = act<TransferOffer | string>({ t: 'bid', pid: p.id, fee, loan: false, swap: [], terms: { fee, months: 0, sellOn: 0, lgFee: 0, lgApps: 10, intFee: 0, intApps: 10, pub: 0, swap: [] } });
    expect(typeof r).toBe('object');
    const o = r as TransferOffer;
    expect(o.seller).toBe(home);                  // sælgeren er kontraktklubben, ikke lejeklubben (os)
    expect(offerLive(g, o)).toBe(true);
    // sælgerens svar på svardagen (0x8c63a0 → accept_transfer_bid 0x8c0080): buddet lever og accepteres – ikke 'withdrawn'
    o.respondBy = g.date;
    processOffers();
    expect(o.status).toBe('negotiating');
    expect(o.cmTalks).toBeTruthy();
    expect(cmTalksOpen(g, o)).toBe(true);         // Offer Contract i nyheden
    // spillerens kontrakt er aftalt → Confirm Transfer Offer
    cmAgreed(o, p, { wage: 2000, years: 3 }, cmCompleteAgreed);
    expect(cmConfirmOpen(g, o)).toBe(true);
    expect(cmConfirmAnswer(o, 'yes', cmCompleteAgreed)).toBe('completed');
    processOffers();                               // gennemføres i næste dagsbehandling (cmTalksDaily, tilstand 6)
    expect(o.status).toBe('completed');
    // handlen 0x8c9720: permanent hos os, lejen er væk, moderklubben har fået pengene
    expect(p.club).toBe(mu);
    expect(p.loan).toBeNull();
    expect(p.contract?.expires).toMatch(/^200\d-06-30$/);
    expect(g.clubs[home].balance).toBeGreaterThan(balance);
  });

  it('computerklubbens køb af en udlejet (computer ↔ computer): sælgeren er moderklubben, handlen afslutter lejen', () => {
    const q = cands.find((x) => x.id !== p.id && x.club !== home && !x.loan)!;
    const parent = q.club;
    const loanClub = [...engClubs].find((c) => c !== parent && c !== home)!;
    const buyer = [...engClubs].find((c) => c !== parent && c !== home && c !== loanClub)!;
    setClub(q, loanClub);
    q.loan = { from: parent, until: '2002-06-30' };
    const o: TransferOffer = { id: g.nextId.offer++, player: q.id, buyer, seller: parent, fee: q.value, loan: false, status: 'negotiating', created: g.date, respondBy: g.date };
    g.offers.push(o);
    expect(offerLive(g, o)).toBe(true);
    expect(completeTransfer(o, 1000, 2)).not.toBe(false);
    expect(q.club).toBe(buyer);
    expect(q.loan).toBeNull();
  });
});
