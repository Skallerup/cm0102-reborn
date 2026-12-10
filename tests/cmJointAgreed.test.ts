// De sidste huller i den fælles afgørelse af fornyelse og bud (0x4ce4e0/0x4cd230) på spillets data:
// 1. et aftalt bud (+0x50 = 2 – TRANSFER_MANAGER-tilstand 0xa–0xe, 0x12, 0x13) står på listen +0x34, så 0x4ce4e0 afviser ALLE personens tilbud –
//    også kontraktfasens fornyelse;
// 2. menneskets kontrakttilbud (Offer Contract → 0x4cc490 → 0x4cd230) deler personens post og konkurrerer med fornyelsen i én 0x4ce4e0.
import { readFileSync } from 'node:fs';
import { beforeAll, describe, expect, it } from 'vitest';
import { createGame, type WorldData } from '../src/game/newgame';
import { gs } from '../src/game/state';
import '../src/game/transfers';
import { cmCmAgreed, cmCmPersonDate, cmCmRenewal, cmContractManagerDay } from '../src/game/cmContractManager';
import type { SlDueCtx } from '../src/game/cmShortlistGame';
import type { GameState, Player, TransferOffer } from '../src/game/types';

let g: GameState;
const addDays = (iso: string, n: number) => new Date(Date.parse(iso + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const dayIso = (d: number, y: number) => addDays(`${y}-01-01`, d);
let renewed: Player[] = [];
let nextId = 900_000;

function offer(p: Player, buyer: number, x: Partial<TransferOffer>): TransferOffer {
  const o = { id: nextId++, player: p.id, buyer, seller: p.club, fee: 100_000, loan: false, status: 'negotiating', created: g.date, respondBy: g.date, ...x } as TransferOffer;
  g.offers.push(o);
  return o;
}
const otherClub = (p: Player) => +Object.keys(g.clubs).find((c) => +c !== p.club && +c !== g.userClub && g.clubs[+c].nation === g.clubs[p.club].nation)!;

beforeAll(() => {
  const world = JSON.parse(readFileSync('public/data/world-original.json', 'utf8')) as WorldData;
  const eng = world.nations.findIndex((x) => x.name === 'England');
  const user = world.clubs.find((c) => c[1] === 'Arsenal')![0];
  createGame(world, { managerName: 'T', managerNation: eng, clubId: user, activeNations: [eng], lang: 'en', masking: true, seed: 1, mode: 'authentic' });
  g = gs();
  g.offers = [];
  // forlængelsestilbuddene 20/7 ([0xae2330] − 42)
  for (let d = g.date; d <= '2001-07-20'; d = addDays(d, 1)) { g.date = d; cmContractManagerDay(g); }
  renewed = Object.values(g.players).filter((p) => p.club !== g.userClub && cmCmRenewal(g, p.id) && g.cmCm!.dec.some((d) => d[0] === p.id && d[4] === 3));
}, 600_000);

describe('aftalt bud (+0x50 = 2) afviser fornyelsen (0x4ce4e0)', () => {
  it('cmCmAgreed: fremtidigt skifte (0x13) og udsat køb (0x12) er aftalt; forhandling (7) og ventende bud (0) er ikke', () => {
    const p = renewed[0];
    const o = offer(p, otherClub(p), { cmAi: true, status: 'pending' });
    expect(cmCmAgreed(g, p.id)).toBe(false);
    o.status = 'negotiating'; o.cmK = [1];
    expect(cmCmAgreed(g, p.id)).toBe(false);
    o.status = 'pending'; o.cmK = undefined; o.cmDelay = true;
    expect(cmCmAgreed(g, p.id)).toBe(true);
    o.cmDelay = undefined; o.status = 'accepted'; o.cmFut = '2002-07-01';
    expect(cmCmAgreed(g, p.id)).toBe(true);
    g.offers = [];
  });
  it('kontraktfasen: med et aftalt bud afvises fornyelsen på beslutningsdagen og skrives aldrig under; uden skriver nogle under', () => {
    expect(renewed.length).toBeGreaterThan(40);
    const agreed = renewed.filter((_, i) => i % 2 === 0), free = renewed.filter((_, i) => i % 2 === 1);
    const before = new Map(renewed.map((p) => [p.id, p.contract!.expires]));
    // udsat køb (0x8c36b0 → tilstand 0x12): aftalt, men intet fremtidigt skifte (futureClub) – han er stadig i kontraktfasens område
    for (const p of agreed) offer(p, otherClub(p), { cmAi: true, status: 'pending', cmDelay: true, respondBy: '2001-09-01' });
    for (let d = addDays(g.date, 1); d <= '2001-08-05'; d = addDays(d, 1)) { g.date = d; cmContractManagerDay(g); }
    // de aftalte: ingen ny kontrakt (fornyelsen afvist – 1/8's bånd kan give et nyt tilbud, der afvises igen), buddet urørt
    for (const p of agreed) expect(p.contract!.expires).toBe(before.get(p.id));
    expect(g.offers.every((o) => o.status === 'pending' && o.cmDelay)).toBe(true);
    // kontrollen: samme regler uden bud – en del skriver under
    expect(free.filter((p) => p.contract!.expires !== before.get(p.id)).length).toBeGreaterThan(5);
    g.offers = [];
  });
});

describe('menneskets kontrakttilbud og fornyelsen: én post, én afgørelse', () => {
  const due = (cx: Partial<SlDueCtx>) => (globalThis as { __cmSlDue?: (cx: SlDueCtx) => void }).__cmSlDue!(cx as SlDueCtx);
  it('Offer Contract (0x4cd230) flytter personens post – fornyelsens dag og computerens forhandlede bud følger menneskets svardag', () => {
    g.offers = [];
    const p = Object.values(g.players).find((x) => x.club !== g.userClub && cmCmRenewal(g, x.id))!;
    expect(p).toBeDefined();
    const bid = offer(p, otherClub(p), { cmAi: true, cmK: [1], respondBy: addDays(g.date, 9) });
    const h = offer(p, g.userClub, { cmTalks: { rounds: 0, state: 1, due: addDays(g.date, 1), terms: { wage: 1000, years: 3 } } });
    cmCmPersonDate(g, p.id, addDays(g.date, 3));
    expect(bid.respondBy).toBe(addDays(g.date, 3));
    expect(h.cmTalks!.due).toBe(addDays(g.date, 3));
    const d = g.cmCm!.dec.find((x) => x[0] === p.id && x[4] === 3)!;
    expect(dayIso(d[1], d[2])).toBe(addDays(g.date, 3));
    g.offers = [];
  });
  it('fornyelsen vinder over menneskets tilbud: menneskets afvises ("rejects"), fornyelsen afgøres i dag af kontraktfasen', () => {
    g.offers = [];
    const p = Object.values(g.players).find((x) => x.club !== g.userClub && cmCmRenewal(g, x.id))!;
    const h = offer(p, g.userClub, { cmTalks: { rounds: 0, state: 1, due: g.date, terms: { wage: 1, years: 1 } } });
    const seen: number[] = [];
    due({ decide: (pid, club) => { seen.push(club); return pid === p.id && club === p.club ? 9 : 0; } });
    expect(seen).toEqual([p.club]);                                         // fornyelsen scores (menneskets tilbud har sine egne point)
    expect(h.cmTalks!.state).toBe(4);
    expect(cmCmRenewal(g, p.id)).not.toBeNull();
    const d = g.cmCm!.dec.find((x) => x[0] === p.id && x[4] === 3)!;
    expect(dayIso(d[1], d[2])).toBe(g.date);
    g.offers = [];
  });
  it('med et aftalt bud afvises menneskets tilbud og fornyelsen bliver til kontraktfasens afslag', () => {
    g.offers = [];
    const p = Object.values(g.players).find((x) => x.club !== g.userClub && cmCmRenewal(g, x.id))!;
    offer(p, otherClub(p), { cmAi: true, status: 'accepted', cmFut: '2002-07-01' });
    const h = offer(p, g.userClub, { cmTalks: { rounds: 0, state: 1, due: g.date, terms: { wage: 1e6, years: 5 } } });
    due({ decide: () => 0 });
    expect(h.cmTalks!.state).toBe(4);
    g.offers = [];
  });
  it('uden fornyelse og aftalt bud rører dagsbehandlingen ikke menneskets tilbud (cmTalksDaily afgør)', () => {
    g.offers = [];
    const p = Object.values(g.players).find((x) => x.club !== g.userClub && x.club && !cmCmRenewal(g, x.id) && !x.loan)!;
    const h = offer(p, g.userClub, { cmTalks: { rounds: 0, state: 1, due: g.date, terms: { wage: 1, years: 1 } } });
    due({ decide: () => { throw new Error('ingen afgørelse'); } });
    expect(h.cmTalks!.state).toBe(1);
    g.offers = [];
  });
});
