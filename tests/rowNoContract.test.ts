import { describe, expect, it } from 'vitest';
import { SparseMem } from '../src/game/cmMem';
import { rowNoContract, ROWS0 } from '../src/game/cmWageGame';

// rækken [0xae2d0c] + 79·id som spilstarten 0x828110 (@0x82854e–0x82872f) lægger den (oraklets dagsbillede 14/7-01: alle 8904 rækker)
describe('rowNoContract (0x828110)', () => {
  it('kontrakt/leje −1, +0xd 0, klubhistorikken 5 × [−1, 0], klagepladserne 10 × −1', () => {
    const m = new SparseMem(), id = 7, r = ROWS0 + 79 * id;
    m.w8(r + 0xa, 9);
    rowNoContract(m, id);
    expect(m.s32(r)).toBe(-1); expect(m.s32(r + 4)).toBe(-1);
    expect(m.u8(r + 0xa)).toBe(9);   // indkøringsbyten røres ikke
    expect(m.u8(r + 0xd)).toBe(0);
    for (let k = 0; k < 5; k++) { expect(m.s32(r + 0xe + 5 * k)).toBe(-1); expect(m.u8(r + 0x12 + 5 * k)).toBe(0); }
    for (let o = 0x27; o <= 0x4e; o++) expect(m.u8(r + o)).toBe(0xff);
    expect(m.u8(r + 79)).toBe(0);    // næste række urørt
  });
});
