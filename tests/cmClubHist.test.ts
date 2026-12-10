import { describe, expect, it } from 'vitest';
import { cmClubHistPush } from '../src/game/cmPlayerData';
import type { GameState, Player } from '../src/game/types';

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
