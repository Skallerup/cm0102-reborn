// Bosman F435 (issue 132): menneskets frigivelse af en spiller med åbne bud/byttebud (part exchange) må aldrig nedbryde spillet eller lade et
// bud leve videre mod en klub uden spilleren. Vores bud er bundet til sælgerens kontraktklub (offerLive.ts), så budene falder, når han går.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import { processOffers, releasePlayer } from '../src/game/transfers';
import { offerLive } from '../src/game/offerLive';
import type { TransferOffer } from '../src/game/types';

describe('frigivelse med åbne bud (F435)', { timeout: 600_000 }, () => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const dk = world.nations.findIndex((n) => n.name === 'Denmark');
  const silk = world.clubs.find((c) => c[1].startsWith('Silkeborg'))![0];
  createGame(world, { managerName: 'M S', managerNation: dk, clubId: silk, activeNations: [dk], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();

  for (const status of ['pending', 'negotiating'] as const) {
    it(`bud (${status}) med byttespiller på en frigivet spiller: intet nedbrud, buddet lever ikke videre`, () => {
      const p = Object.values(g.players).filter((x) => x.club === silk && x.contract && x.value < 400_000).sort((a, b) => a.value - b.value)[0]
        ?? Object.values(g.players).filter((x) => x.club === silk && x.contract).sort((a, b) => a.value - b.value)[0];
      const buyer = Object.values(g.clubs).find((c) => c.id !== silk && c.id !== 0 && Object.values(g.players).some((x) => x.club === c.id))!;
      const x = Object.values(g.players).find((y) => y.club === buyer.id && y.contract)!;
      const o: TransferOffer = { id: g.nextId.offer++, player: p.id, buyer: buyer.id, seller: silk, fee: 100_000, loan: false, status, created: g.date, respondBy: g.date, swap: [x.id] };
      if (status === 'negotiating') o.cmSwapTalks = { [x.id]: { rounds: 0, state: 0 } };
      g.offers.push(o);
      expect(releasePlayer(p.id)).not.toBe('error');
      expect(p.club).toBe(0);
      expect(offerLive(g, o)).toBe(false);
      expect(() => processOffers()).not.toThrow();
      expect(['withdrawn', 'collapsed']).toContain(o.status);
    });
  }
});
