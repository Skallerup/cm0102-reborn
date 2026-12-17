import { expect, it } from 'vitest';
import { readWorld } from '../scripts/lib/world';
import { createGame } from '../src/game/newgame';
import { gs, setClub, squad } from '../src/game/state';
import { emptySlot, enableMultiplayer, withHuman } from '../src/game/humans';
import { newTactic } from '../src/game/tactics';
import { completeTransfer, releasePlayer } from '../src/game/transfers';
import { preMatchWarnings } from '../src/game/preMatchCheck';
import type { TransferOffer } from '../src/game/types';

it.each(['world-original', 'world'])('%s: en solgt spiller forlader også de faste roller, når handlen går igennem', (db) => {
  const world = readWorld(`public/data/${db}.json`);
  const eng = world.nations.findIndex(n => n.name === 'England');
  const id = (name: string) => world.clubs.find(c => c[1] === name)![0];
  const seller = id('Arsenal'), buyer = id('Liverpool');
  createGame(world, { managerName: 'T', managerNation: eng, clubId: seller, activeNations: [eng], lang: 'en', masking: true, seed: 3, mode: 'authentic' });
  const g = gs();
  const [out, keep, ...rest] = squad(seller).filter(p => !p.loan && p.contract)
    .sort((a,b) => Number(b.nation === eng) - Number(a.nation === eng)).map(p => p.id);
  const t = newTactic('4-4-2');
  t.lineup = [keep, ...rest.slice(0, 9), out];
  t.bench = rest.slice(9, 14);
  t.captain = t.penalties = t.cornersR = t.freeKicks = t.team.playmaker = out;
  t.corners = t.freeKicksR = t.team.targetMan = keep;
  t.takers2 = [keep, out, out, keep];
  t.penOrder = [out, keep, rest[1]];
  g.tactic = t;
  g.resTactic = { ...newTactic('4-4-2'), captain: out, bench: [out, keep] };
  const offer: TransferOffer = { id: g.nextId.offer++, seller, buyer, player: out, fee: 100_000,
    loan: false, status: 'negotiating', created: g.date, respondBy: g.date };
  const before = structuredClone(t);
  expect(completeTransfer({ ...offer, seller: buyer }, 1000, 3)).toBe(false);
  expect(g.tactic).toEqual(before);
  expect(completeTransfer(offer, 1000, 3)).toBe(true);
  expect(g.players[out].club).toBe(buyer);
  expect(g.tactic.lineup[10]).toBe(0);
  g.tactic.lineup[10] = g.tactic.bench.shift()!;
  const warnings = preMatchWarnings(g, undefined)!;
  expect(warnings.tooFew).toBeNull();
  expect(warnings.takers).not.toContain(out);
  expect(g.tactic).toMatchObject({ captain: 0, penalties: keep, penOrder: [keep, rest[1]],
    freeKicks: 0, freeKicksR: keep, corners: keep, cornersR: 0, takers2: [keep, 0, 0, keep] });
  expect(g.tactic.team.playmaker).toBeFalsy();
  expect(g.tactic.team.targetMan).toBe(keep);
  expect(g.resTactic).toMatchObject({ captain: 0, bench: [keep] });
  g.players[keep].value = 1; // bestyrelsen tillader frigivelse
  expect(releasePlayer(keep)).toBe('ok');
  expect(g.tactic.penOrder).toEqual([rest[1]]);
  expect(g.tactic.team.targetMan).toBeFalsy();
  expect(g.resTactic.bench).toEqual([]);

  // En anden managers spiller skifter, mens værten er aktiv.
  enableMultiplayer('host', 'T');
  const guest = emptySlot('guest', 'G', eng);
  guest.userClub = buyer;
  guest.tactic = { ...newTactic('4-4-2'), captain: out, bench: [out], penOrder: [out] };
  g.humans!.push(guest);
  const host = structuredClone(g.tactic);
  setClub(g.players[out], buyer); // samme klub
  expect(guest.tactic.captain).toBe(out);
  setClub(g.players[out], seller);
  withHuman('guest', () => expect(g.tactic).toMatchObject({ captain: 0, bench: [], penOrder: [] }));
  expect(g.tactic).toEqual(host);
}, 120_000);
