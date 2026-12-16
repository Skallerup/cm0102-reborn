// Fejlrapport #53/#54: et bud på (mindst) en spillers Minimum Fee-klausul blev afvist. Originalen: ai_respond_to_bid 0x8c81bb spørger
// selling_club_must_accept 0x8cd240 før udbudsprisen – frikøbsklausulen 0x867b50 (+0x1d = 1) og et bud uden bytte/rater ≥ +0x21 → accept_transfer_bid
// 0x8c0080, også når køberen er mennesket. Originalens kontrakter bærer klausulen i cmClauses/cmClauseFee (ikke det gamle `release`).
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { cmMustAcceptBid, makeBid, processOffers } from '../src/game/transfers';
import type { TransferOffer } from '../src/game/types';

describe('Minimum Fee-klausulen betalt (0x8cd240)', { timeout: 300_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const mu = world.clubs.find((c) => c[1] === 'Manchester United')![0];

  it('et bud på klausulen accepteres; under klausulen, med rater eller bytte tvinges sælgeren ikke', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const ars = Object.values(g.clubs).find((c) => c.name === 'Arsenal')!;
    const p = squad(ars.id).sort((a, b) => b.ca - a.ca)[0];
    const fee = Math.max(100_000, Math.round(p.value / 4));   // langt under udbudsprisen: uden klausulen et nej
    p.contract!.release = undefined;
    p.contract!.cmClauses = [0, 1, 0, 0, 0];
    p.contract!.cmClauseFee = fee;
    const probe = (f: number, extra: Partial<TransferOffer> = {}): TransferOffer => ({ id: -1, player: p.id, buyer: mu, seller: ars.id, fee: f, loan: false, status: 'pending', created: g.date, respondBy: g.date, ...extra });
    expect(cmMustAcceptBid(g, probe(fee), p)).toBe(true);
    expect(cmMustAcceptBid(g, probe(fee + 1), p)).toBe(true);
    expect(cmMustAcceptBid(g, probe(fee - 1), p)).toBe(false);
    expect(cmMustAcceptBid(g, probe(fee, { months: 12 }), p)).toBe(false);
    // Non Promotion/Relegation tæller kun udløst (= 2)
    p.contract!.cmClauses = [1, 0, 0, 1, 0];
    expect(cmMustAcceptBid(g, probe(fee), p)).toBe(false);
    p.contract!.cmClauses = [0, 0, 0, 2, 0];
    expect(cmMustAcceptBid(g, probe(fee), p)).toBe(true);
    p.contract!.cmClauses = [0, 1, 0, 0, 0];

    const o = makeBid(p.id, fee);
    expect(typeof o).toBe('object');
    const bid = o as TransferOffer;
    bid.respondBy = g.date;
    const from = g.nextId.news;
    processOffers();
    expect(bid.status).not.toBe('rejected');
    expect(bid.status).not.toBe('countered');
    expect(g.news.filter((x) => x.id >= from).map((x) => x.key)).toContain('transfer.cmAccepted');
  });
});
