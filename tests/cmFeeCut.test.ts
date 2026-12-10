import { describe, expect, it, vi } from 'vitest';

// 0x8e4f20 (finalise_transfer 0x8c9390 @0x8c94fd): nyheden 0xfc3 "<klub> get cut of <spiller>'s transfer fee" til de tidligere klubber i
// klubhistorikken (+0xe..+0x26), andel = trunc(trunc(gebyr/10) / Σår) · max(år, 1); add_sold 0x599800 på KØBERENS finanspost
const news: { owner: number; key: string; params: Record<string, unknown> }[] = [];
let owner = 0;
vi.mock('../src/game/state', async (orig) => ({ ...(await orig<object>()), addNews: (n: { key: string; params: Record<string, unknown> }) => news.push({ owner, key: n.key, params: n.params }) }));
vi.mock('../src/game/humans', async (orig) => ({ ...(await orig<object>()), asOwner: (cid: number, fn: () => void) => { if (cid === 10) { owner = cid; fn(); owner = 0; } } }));

const { cmFeeCut } = await import('../src/game/cmFeeCut');
import type { Club, GameState, Player } from '../src/game/types';

const club = (id: number, name: string) => ({ id, name, balance: 0, finance: {} } as unknown as Club);
const mk = () => {
  const clubs: Record<number, Club> = { 10: club(10, 'Falkirk'), 11: club(11, 'Hibernian'), 20: club(20, 'Newcastle United'), 30: club(30, 'Manchester United') };
  const g = { dbKind: 'cm0102', options: { mode: 'authentic' }, dbYear: 2001, season: 2001, date: '2001-08-05', clubs,
    cmClubRep: { 10: 2000, 11: 9000, 20: 7000, 30: 9000 } } as unknown as GameState;
  return { g, clubs };
};
const pname = (p: Player) => `${p.first} ${p.last}`;

describe('cmFeeCut (0x8e4f20, nyheden 0xfc3)', () => {
  it('spiller, der har været i Falkirk, sælges: Falkirk får nyheden med sin andel; køberen får andelene bogført', () => {
    news.length = 0;
    const { g, clubs } = mk();
    const p = { id: 1, first: 'Kevin', last: 'James', dob: '1975-01-01', club: 20, cmClubHist: [10, 3, 11, 1] } as unknown as Player;
    cmFeeCut(g, p, clubs[30], clubs[20], 1_000_000, pname);
    expect(news.length).toBe(1);
    expect(news[0].key).toBe('transfer.cmFeeCut');
    expect(news[0].params.club).toBe('Falkirk');
    expect(news[0].params.seller).toBe('Newcastle United');
    expect(news[0].params.buyer).toBe('Manchester United');
    // £: gebyret i spillets € · faktoren; andelen 3/4 af en tiendedel (Hibernian 1/4 – under 11·9000 − 10000, ingen nyhed)
    const amt = news[0].params.amount as number;
    expect(amt).toBeGreaterThan(0);
    expect(clubs[30].balance).toBeGreaterThan(amt);
    expect(clubs[10].balance).toBe(0);
  });
  it('under 23 år eller uden historik: intet', () => {
    news.length = 0;
    const { g, clubs } = mk();
    const young = { id: 2, first: 'A', last: 'B', dob: '1980-01-01', club: 20, cmClubHist: [10, 3] } as unknown as Player;
    cmFeeCut(g, young, clubs[30], clubs[20], 1_000_000, pname);
    const none = { id: 3, first: 'C', last: 'D', dob: '1970-01-01', club: 20 } as unknown as Player;
    cmFeeCut(g, none, clubs[30], clubs[20], 1_000_000, pname);
    expect(news.length).toBe(0);
    expect(clubs[30].balance).toBe(0);
  });
  it('år 0 tæller som 1 i andelen, Σår = 0 → 1', () => {
    news.length = 0;
    const { g, clubs } = mk();
    const p = { id: 4, first: 'E', last: 'F', dob: '1970-01-01', club: 20, cmClubHist: [10, 0] } as unknown as Player;
    cmFeeCut(g, p, clubs[30], clubs[20], 1_000_000, pname);
    expect(news.length).toBe(1);
  });
});
