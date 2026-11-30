// Medieporten trin 5f: indkoblingens hjælpere (src/game/cmStoriesGame.ts) – formen 0x7c1950/0x7c1a60 og overskriftens valg 0x7325c0
import { describe, expect, it } from 'vitest';
import { formSum_7c1950, lastRating_7c1a60, storyHeadline } from '../src/game/cmStoriesGame';
import type { Player } from '../src/game/types';

const pl = (cmForm?: number) => ({ cmForm } as unknown as Player);

describe('cmStoriesGame', () => {
  it('0x7c1950: tomme nibbles tæller 27, ellers 4n; /4 mod nul', () => {
    expect(formSum_7c1950(pl())).toBe(Math.trunc((5 * 27) / 4));                  // 33
    expect(formSum_7c1950(pl(0x77777))).toBe(35);                                  // 5·28/4
    expect(formSum_7c1950(pl(0x60000))).toBe(Math.trunc((4 * 27 + 24) / 4));     // 33
  });
  it('0x7c1a60: +0x26 lav nibble, ellers 6,5', () => {
    expect(lastRating_7c1a60(pl())).toBe(6.5);
    expect(lastRating_7c1a60(pl(0x80000))).toBe(8);
  });
  it('overskriften pr. type og variant', () => {
    expect([0, 1, 2, 3].map((v) => storyHeadline(0, v))).toEqual(['a18c60', 'a18c2c', 'a18bf8', 'a18c60']);
    expect(storyHeadline(2, 0)).toBe('a18910');
    expect(storyHeadline(0xc, 0)).toBe('a18990');
    expect(storyHeadline(0xd, 0)).toBe('a18d64');
    expect(storyHeadline(9, 0)).toBe('a18bb4');
    expect(storyHeadline(9, 0, 'Wenger')).toBe('a18b50');
    expect(storyHeadline(0x21, 0)).toBe('a188d8');
  });
});
