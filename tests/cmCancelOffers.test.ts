// TRANSFER_MANAGER::cancel_club_offers 0x8c4950: når et menneske overtager en klub (0x694c80), falder klubbens egne åbne bud og de åbne bud på
// spillerne i dens samlede trup (0x541f90) – tilstand 0x10, fjernet om 10 dage (0x8c6220(bud, 10, 0)), nyheden 0x8de790 grund 0xb til de
// andre mennesker i handlen. Aftalte skifter (0x13) og kontrakttilbuddene (+0x2f) står.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
vi.hoisted(() => { (globalThis as { window?: unknown }).window ??= { addEventListener() {}, removeEventListener() {}, location: { search: '', hostname: 'localhost', href: '' }, matchMedia: () => ({ matches: false, addEventListener() {} }) }; });
import { createGame, type WorldData } from '../src/game/newgame';
import { gs, squad } from '../src/game/state';
import { cmCancelClubOffers } from '../src/game/cmCancelOffers';
import { addDays } from '../src/game/dates';
import { newsBody, newsTitle } from '../src/ui/screens/common';
import type { TransferOffer } from '../src/game/types';

describe('cancel_club_offers 0x8c4950', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((n) => n.name === 'England');
  const id = (name: string) => world.clubs.find((c) => c[1] === name)![0];
  const mu = id('Manchester United'), ars = id('Arsenal'), liv = id('Liverpool'), lee = id('Leeds United');

  it('klubbens bud og buddene på dens spillere falder; 0x13 og +0x2f står; nyheden til den anden menneskeklub', () => {
    createGame(world, { managerName: 'M S', managerNation: eng, clubId: mu, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
    const g = gs();
    const mk = (player: number, buyer: number, seller: number, extra: Partial<TransferOffer> = {}): TransferOffer => {
      const o: TransferOffer = { id: g.nextId.offer++, player, buyer, seller, fee: 1000, loan: false, status: 'pending', created: g.date, respondBy: addDays(g.date, 3), cmAi: true, ...extra };
      g.offers.push(o);
      return o;
    };
    const [a1, a2, a3, a4] = squad(ars);
    const l1 = squad(liv)[0];
    const own = mk(l1.id, ars, liv);                                        // 1) Arsenals eget bud
    const onAr = mk(a1.id, lee, ars, { status: 'countered' });             // 2) Leeds' bud på Arsenals spiller
    const human = mk(a2.id, mu, ars, { cmAi: undefined });                  // 2) menneskets (Man Utd) bud på Arsenals spiller
    const fut = mk(a3.id, lee, ars, { status: 'accepted', cmFut: addDays(g.date, 30) });   // 0x13
    const pre = mk(a4.id, lee, ars, { status: 'negotiating', cmTime: 4, cmK: [0] });        // +0x2f (forkontrakt)
    const other = mk(squad(lee)[0].id, liv, lee);                           // rører ikke Arsenal
    cmCancelClubOffers(g, ars);
    expect(own.status).toBe('collapsed');
    expect(onAr.status).toBe('collapsed');
    expect(human.status).toBe('collapsed');
    expect(fut.status).toBe('accepted');
    expect(pre.status).toBe('negotiating');
    expect(other.status).toBe('pending');
    const kept = (o: TransferOffer) => g.cmTmKept?.find((k) => k.id === o.id);
    expect(kept(own)?.st).toBe(0x10);
    expect(kept(own)?.until).toBe(addDays(g.date, 10));
    expect(kept(fut)).toBeUndefined();
    // nyheden kun til Man Utd (menneske i handlen), med originalens tekst
    const news = g.news.filter((n) => n.key.startsWith('transfer.cmMgrCh.'));
    expect(news.length).toBe(1);
    expect(newsBody(news[0])).toBe(`${`${a2.first} ${a2.last}`.trim()}'s proposed transfer from Arsenal to Manchester United has collapsed as Arsenal have changed their manager.`);
    expect(newsTitle(news[0])).not.toContain('transfer.');
  });
});
