// 0x757c70 (0x5cdd9a): mediets log [0xb6b7c8] ryddes hver dag – poster ældre end 100 dage slettes, type 0xbdf efter rand(40) + 40 dage
import { describe, expect, it } from 'vitest';
import { cmMediaLogDaily } from '../src/game/cmRumours';
import type { GameState } from '../src/game/types';

const dn = (iso: string) => Math.round(Date.parse(iso + 'T00:00:00Z') / 86400000);

describe('0x757c70 mediets log', () => {
  it('sletter poster ældre end 100 dage, beholder 100 dage og orden', () => {
    const t = dn('2002-02-02');
    const g = { date: '2002-02-02', seed: 1, cmMediaLog: [
      [t - 101, 1, 2, 0, 0xbd0, 0], [t - 100, 3, 2, 0, 0xbdd, 0], [t - 5, 4, 2, 0, 0xbd0, 0], [t - 200, 5, 2, 0, 0xbd9, 0],
    ] } as unknown as GameState;
    cmMediaLogDaily(g);
    expect(g.cmMediaLog!.map((e) => e[1])).toEqual([3, 4]);
  });
  it('0xbdf: grænsen rand(40) + 40 – altid væk efter 79 dage, altid med ved 40', () => {
    const t = dn('2002-02-02');
    const g = { date: '2002-02-02', seed: 7, cmMediaLog: [[t - 80, 1, 2, 0, 0xbdf, 0], [t - 40, 2, 2, 0, 0xbdf, 0]] } as unknown as GameState;
    cmMediaLogDaily(g);
    expect(g.cmMediaLog!.map((e) => e[1])).toEqual([2]);
  });
});
