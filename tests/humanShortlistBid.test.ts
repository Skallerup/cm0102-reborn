// Ønskelistens kontantbud på menneskets spiller (0x84a020 → build_bid 0x8e5d60 → add_transfer_offer 0x8be300), ejeren 5/12:
// – svarfristen er 0x8be884's 28 dage (før 5: ubesvarede bud udløb, og samme klub bød igen få dage efter – Disley ~9 bud på 6 uger);
// – efter en fornyelse af et forkontraktmål er pladsens loft +7 = 0, og build_bid klipper beløbet til 0 – også i originalen (oraklets dagsbilleder
//   s1-3.9.60-e1: spiller 3328 fornyet til 2006 i dec-01, køber 1689's plads +7 = 0 → kontantbud £0 20/12 og igen 14/1; 6 sådanne bud på en sæson);
// – originalen har ingen spærre mod et nyt bud fra samme klub efter et afslag (oraklet: 286 af 2317 genbud inden for 7 dage), kun ét åbent ad gangen.
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { readFileSync } from 'node:fs';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { cmShortlistApply } from '../src/game/transfers';
import type { SlBid } from '../src/game/cmShortlistGame';

const addDays = (iso: string, n: number) => new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10);

describe('ønskelistebud på menneskets spiller', { timeout: 300_000 }, () => {
  const w = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = w.nations.findIndex((n) => n.name === 'England');
  const mu = w.clubs.find((c) => c[1] === 'Manchester United')![0];
  createGame(w, { managerName: 'T', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const buyer = Object.values(g.clubs).find((c) => c.name === 'Sunderland')!;
  const ps = squad(mu).filter((x) => !x.loan && x.contract);
  const ev = (o: Partial<SlBid>): SlBid => ({ kind: 'bid', id: g.nextId.offer++, buyer: buyer.id, player: ps[0].id, fee: 500_000, loan: false, months: 0, sellOn: 0, lgFee: 0, lgApps: 10,
    intFee: 0, intApps: 10, pub: 0, max: 500_000, days: 28, ...o });

  it('kontantbud: ventende bud til mennesket (ingen cmAi) med 28 dages frist (0x8be884)', () => {
    cmShortlistApply([ev({})]);
    const o = g.offers.find((x) => x.player === ps[0].id && x.buyer === buyer.id)!;
    expect(o.status).toBe('pending');
    expect(!!o.cmAi).toBe(false);
    expect(o.respondBy).toBe(addDays(g.date, 28));
  });

  it('forkontraktmål efter fornyelse: pladsens loft 0 giver et kontantbud på £0 (som originalen)', () => {
    cmShortlistApply([ev({ player: ps[1].id, fee: 0, max: 0 })]);
    const o = g.offers.find((x) => x.player === ps[1].id && x.buyer === buyer.id)!;
    expect(o.status === 'pending' && o.fee === 0).toBe(true);
  });

  it('gentagne bud: højst ét åbent pr. køber og spiller; efter et afslag kan samme klub byde igen', () => {
    const n = () => g.offers.filter((x) => x.player === ps[0].id && x.buyer === buyer.id).length;
    cmShortlistApply([ev({})]);
    expect(n()).toBe(1);
    g.offers.find((x) => x.player === ps[0].id && x.buyer === buyer.id)!.status = 'rejected';
    cmShortlistApply([ev({})]);
    expect(n()).toBe(2);
  });
});
