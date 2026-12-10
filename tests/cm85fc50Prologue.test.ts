// 0x85fc50 setToDesiredContract: prologen 0x85fc8f/0x85fc92 nulstiller tilbuddets overgangssum (+0x21) og klausulbyte nr. 5 (+0x20) straks.
// +0x20 læses i bonussløjfen til sidst (0x8625ab, 5 bytes fra +0x1c); uden nulstillingen gav et genbrugt tilbud med skrald i +0x20 en for høj løn
// (exact-contract --port 85fc50, 20/7-01 log-linje 537: 0x34a2 mod oraklets 0x315a).
import { describe, expect, it } from 'vitest';
import { SparseMem, type CmCtx } from '../src/game/cmMem';
import { setToDesiredContract_85fc50 } from '../src/game/cmContractWant';

describe('0x85fc50 prologen', () => {
  it('nulstiller +0x20 og +0x21 i tilbuddet, også når spilleren har en spillerpost', () => {
    const m = new SparseMem();
    const self = 0x100000, staff = 0x200000, rec = 0x300000;
    for (let i = 0; i < 0x50; i++) m.w8(self + i, 0x70);
    m.w32(staff + 0x61, rec);          // spillerposten (L28 ≠ 0: slutningen 0x86262f nulstiller IKKE +0x20)
    m.w8(rec + 0xd, 0x10);
    const c: CmCtx = { m, rand: () => 0, call: () => 0 };
    setToDesiredContract_85fc50(c, self, staff, 0, -1, 2, 0xb, 0, 0);
    expect(m.u8(self + 0x20)).toBe(0);
    expect(m.s32(self + 0x21)).toBe(0);
  });
});
