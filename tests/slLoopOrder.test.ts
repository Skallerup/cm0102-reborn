// 0x5cccd0's klubløkke (0x5cdc97–0x5cdca1): 0x844540/0x83a730/0x84a020 pr. klub i [0xae2d1c]-rækkefølgen (omdømmet, 0x53db40(0) @0x5cdab0) –
// ikke id-rækkefølgen (før: Object.values(g.clubs))
import { describe, expect, it } from 'vitest';
import { dailyLoopClubs } from '../src/game/cmShortlistGame';
import type { GameState } from '../src/game/types';

describe('0x5cccd0 klubløkken', () => {
  it('går gennem g.cmClubOrder ([0xae2d1c]) og springer ids uden klub over (landsholdene)', () => {
    const club = (id: number) => ({ id, name: `C${id}` });
    const g = { clubs: { 1: club(1), 2: club(2), 3: club(3) }, cmClubOrder: [3, 1, 2, 9001] } as unknown as GameState;
    expect(dailyLoopClubs(g).map((c) => c.id)).toEqual([3, 1, 2]);
  });
});
