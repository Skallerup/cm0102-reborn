// handle_fa_request 0x6a9e60 (cmBoard.ts faRequest) og svarteksterne 0x6aab70 (faReplyKey)
import { describe, expect, it } from 'vitest';
import { faReplyKey, faRequest, newRec, type BoardEnv, type CmBoardState } from '../src/game/cmBoard';

const C = 1;
function setup(o: { rep: number; mood: number; human: boolean }) {
  const fines: number[] = [];
  const env = {
    today: { day: 300, year: 2001 }, gameStart: { day: 360, year: 2001 },          // før spillets start → 0x69aba0 går ud straks
    manager: () => ({ id: 9, np: true, human: o.human, rep: [5000, 5000, 5000] }),
    division: () => 'ENG1', isNat: () => false, clubRep: () => o.rep, isHumanClub: () => o.human,
    clubMood: () => o.mood, faFine: (_c: number, n: number) => fines.push(n),
  } as unknown as BoardEnv;
  const st: CmBoardState = { rec: { [C]: { ...newRec(), w6: 5000 } }, dep: [], vac: [], ult: [], month: 0 };
  return { env, st, fines };
}

describe('0x6a9e60 FA-anmodningen', () => {
  it('menneskets dommerklager: grænse 3 ved omdømme > 3250 – svar 3, så bøden £25.000 og tilliden', () => {
    const { env, st, fines } = setup({ rep: 9000, mood: 0, human: true });
    const rnd = (n: number) => n - 1;
    expect(faRequest(env, st, C, 1, rnd)).toBe('human');
    expect(faRequest(env, st, C, 1, rnd)).toBe('human');
    expect(faRequest(env, st, C, 1, rnd)).toEqual({ reason: 3, extra: 0 });
    expect(faRequest(env, st, C, 1, rnd)).toBeNull();
    expect(fines).toEqual([25000]);
    expect(st.rec[C].w6).toBe(5250);
  });
  it('computerklub: kun den første overskridelse bøder; derefter svar 5 og tilliden −100', () => {
    const { env, st, fines } = setup({ rep: 3000, mood: -1, human: false });
    const rnd = () => 0;
    expect(faRequest(env, st, C, 1, rnd)).toBeNull();                          // n = 1
    expect(faRequest(env, st, C, 1, rnd)).toEqual({ reason: 3, extra: 0 });   // n = grænsen 2, stemning −1 (ikke < −1)
    expect(faRequest(env, st, C, 1, rnd)).toBeNull();                          // n = 3: bøden, w6 += 250·2 − 3
    expect(st.rec[C].w6).toBe(5497);
    expect(faRequest(env, st, C, 1, rnd)).toEqual({ reason: 5, extra: 0 });
    expect(st.rec[C].w6).toBe(5397);
    expect(fines).toEqual([25000]);
  });
  it('svarteksterne efter 0x6aab70', () => {
    expect(faReplyKey(1, 0, 0)).toBe('fa.o.refDismissed');
    expect(faReplyKey(1, 3, 0)).toBe('fa.o.refReview');
    expect(faReplyKey(1, 1, 5)).toBe('fa.o.refGood');
    expect(faReplyKey(1, 1, 7)).toBe('fa.o.refBack');
    expect(faReplyKey(2, 0, 0)).toBe('fa.o.postOk');
    expect(faReplyKey(2, 6, 0)).toBe('fa.o.postPacked');
    expect(faReplyKey(2, 5, 0)).toBe('fa.o.postNo');
  });
});
