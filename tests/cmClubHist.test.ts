import { describe, expect, it } from 'vitest';
import { cmClubHistPush, cmStaffClubHistPush } from '../src/game/cmPlayerData';
import { staffClubHist } from '../src/game/cmWageGame';
import { SparseMem } from '../src/game/cmMem';
import type { GameState, Player, Staff } from '../src/game/types';

// move_player_to_club 0x8c9720 @0x8ca00d–0x8ca0a0: pladserne skubbes én tilbage, sidste plads = kontraktklubben (den gamle) og
// u8([0xae2c92] − staff +0x40) – oraklet 1/9-01: Cliff Roberts (Burnley → Charlton, kom til Burnley 1996) har [587, 5] sidst
const g = { dbKind: 'cm0102', options: { mode: 'authentic' }, dbYear: 2001, season: 2001, date: '2001-08-05' } as unknown as GameState;

describe('cmClubHistPush (0x8c9720)', () => {
  it('gammel klub + år i klubben sidst, højst 5 par', () => {
    const p = { id: 1, club: 587, joined: '1996-07-01' } as unknown as Player;
    cmClubHistPush(g, p, 587);
    expect(p.cmClubHist).toEqual([587, 5]);
    for (let i = 0; i < 5; i++) { p.joined = '2001-08-05'; cmClubHistPush(g, p, 10 + i); }
    expect(p.cmClubHist).toEqual([10, 0, 11, 0, 12, 0, 13, 0, 14, 0]);
  });
  it('uden gammel klub (klubløs) ingen post', () => {
    const p = { id: 2, club: 0 } as unknown as Player;
    cmClubHistPush(g, p, 0);
    expect(p.cmClubHist).toBeUndefined();
  });
  it('årstallets lave byte: ankomst 1999 i 2001 → 2', () => {
    const p = { id: 3, club: 5, cmJoined: '1999-12-30' } as unknown as Player;
    cmClubHistPush(g, p, 5);
    expect(p.cmClubHist).toEqual([5, 2]);
  });
});

// staben: samme vej 0x8c3310 → 0x8c34e0 → 0x8c9390 → 0x8c9720 (cmStaffMove.ts / cmStaff.ts completeStaffOffer); før stod rækken altid på 5 × [−1, 0]
// (oraklet 31/1-02: 59 parrede stabspersoner med en post)
describe('cmStaffClubHistPush (0x8c9720, staben)', () => {
  it('gammel klub med kontrakt + år siden ankomsten; klubløs/uden kontrakt ingen post', () => {
    const s = { id: 7, club: 40, cmJoined: '1998-07-01' } as unknown as Staff;
    cmStaffClubHistPush(g, s, 40, true);
    expect(s.cmClubHist).toEqual([40, 3]);
    const t = { id: 8, club: 0 } as unknown as Staff;
    cmStaffClubHistPush(g, t, 0, false); cmStaffClubHistPush(g, t, 12, false);
    expect(t.cmClubHist).toBeUndefined();
  });
  it('rækken +0xe..+0x26 højrestillet: ét par står i plads 5 (+0x22/+0x26), resten −1/0', () => {
    const m = new SparseMem(); const r = 0x58000000 + 79 * 3;
    for (let k = 0; k < 5; k++) { m.w32(r + 0xe + 5 * k, -1); m.w8(r + 0x12 + 5 * k, 0); }
    staffClubHist(m, 3, [40, 3], (c) => c + 1000);
    expect(m.s32(r + 0x22)).toBe(1040); expect(m.u8(r + 0x26)).toBe(3);
    expect(m.s32(r + 0x1d)).toBe(-1);
  });
});

