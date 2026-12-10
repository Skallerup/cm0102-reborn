// SparseMem.lazySync (stall2003 r7, 10/12): en side markeret "skal synkes" synkes første gang, den læses eller skrives – også når den er den
// sidst slåede side (cp-cachen) – og en ny markering (spillet ændret mellem to kørsler) synker igen med den nye tilstand.
import { describe, expect, it } from 'vitest';
import { SparseMem } from '../src/game/cmMem';

const A = 0x5ec00000, P = A >>> 12;

describe('SparseMem.lazySync', () => {
  it('synker ved første læsning, ikke før, og kun én gang', () => {
    const m = new SparseMem();
    m.w8(A, 1); m.w8(A + 0x1000, 1);
    const state = [7, 9];
    let calls = 0;
    m.lazySync(P, P + 1, (p) => { calls++; m.w8(p << 12, state[p - P]); });
    expect(calls).toBe(0);
    expect(m.u8(A + 0x1000)).toBe(9);
    expect(m.u8(A + 0x1000)).toBe(9);
    expect(calls).toBe(1);
    m.lazyFlush();
    expect(calls).toBe(2);
    expect(m.u8(A)).toBe(7);
  });
  it('cp-cachen omgår ikke markeringen, og en ny markering synker med den nye tilstand (ugyldiggørelse)', () => {
    const m = new SparseMem();
    let v = 3;
    m.w8(A, 0);
    expect(m.u8(A)).toBe(0); // siden er nu den sidst slåede (cp)
    m.lazySync(P, P, (p) => m.w8(p << 12, v));
    expect(m.u8(A)).toBe(3);
    m.lazyFlush();
    v = 5; // spillet ændres mellem kørslerne
    expect(m.u8(A)).toBe(3); // uden markering: ingen synk
    m.lazySync(P, P, (p) => m.w8(p << 12, v));
    expect(m.u8(A)).toBe(5);
    m.lazyFlush();
  });
  it('en skrivning synker siden først, så synken ikke overskriver den', () => {
    const m = new SparseMem();
    m.w8(A + 1, 0);
    m.lazySync(P, P, (p) => { m.w8((p << 12) + 1, 0x10); });
    m.w8(A + 1, 1); // uden forudgående læsning
    m.lazyFlush();
    expect(m.u8(A + 1)).toBe(1);
  });
});
