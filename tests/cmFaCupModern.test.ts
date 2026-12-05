// (5/12, fællesskabsønske #43) 2026/27: moderne FA Cup uden omkampe – kun databasens flag (g.cmCupModern), originalens tabel for 01/02 uændret.
import { describe, expect, it, vi } from 'vitest';
import { cmCupRound } from '../src/game/cmCups';

let flag = false;
vi.mock('../src/game/state', async (orig) => ({ ...(await orig<object>()), gs: () => ({ cmCupModern: flag }) }));

const rounds = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map((r) => cmCupRound('ENG', 2026, r, 9, true)!);

describe('FA Cup uden omkampe (cmCupModern)', () => {
  it('01/02 (uden flag): omkampe i 1.–7. runde, semifinale/finale kræver vinder', () => {
    flag = false;
    const r = rounds();
    expect(r.slice(0, 7).every((x) => x.replays === 1 && x.gap === 10 && !(x.cm.f38 & 3))).toBe(true);
    expect(r.slice(7).every((x) => x.replays === 0 && (x.cm.f38 & 3) === 3)).toBe(true);
  });
  it('2026/27 (flag): ingen omkampe, alle runder forlænget + straffe', () => {
    flag = true;
    expect(rounds().every((x) => x.replays === 0 && (x.cm.f38 & 3) === 3)).toBe(true);
  });
});
