// stall2003 runde 5: skip842e10Slots/loop842c00 skriver stakcellerne én gang efter løkken i stedet for pr. plads/klub – samme registre, flag,
// svar og hukommelsesbytes som den gamle løkke (kopieret her som reference) på tilfældige pladser/klubber.
import { describe, it, expect } from 'vitest';
import { SparseMem } from '../src/game/cmMem';
import { skip842e10Slots, loop842c00 } from '../src/game/cmGen/fast_842e10';

type R = { m: SparseMem; c: object; esp: number; esi: number; eax: number; edi: number; ecx: number; edx: number; ebp: number; flags?: number[]; sub(a: number, b: number, w: number): void };
const mkR = (m: SparseMem, regs: Partial<R>): R => ({ m, c: {}, esp: 0, esi: 0, eax: 0, edi: 0, ecx: 0, edx: 0, ebp: 0, ...regs, sub(a, b, w) { this.flags = [a, b, w]; } });

function refSkip(R: R): number {
  const m = R.m, esp = R.esp >>> 0;
  let esi = R.esi >>> 0, eax = R.eax | 0, c = 0, n = 0;
  for (;;) {
    if (m.u8((esi + 0x24) >>> 0) & 1) { /* */ }
    else if (m.u8(esi) !== 0xb) { /* */ }
    else if ((m.u32((esi + 0x17) >>> 0) >>> 0) !== 0xffffffff) { /* */ }
    else {
      const ax = m.u16((esi + 1) >>> 0) & 0xffff;
      if (ax !== 0) {
        const edi = m.u32((esp + 0xc0) >>> 0) | 0;
        const ecx = (((eax & 0xffff0000) | ax) & edi) | 0;
        if ((ecx & 0xffff) === ax) break;
        R.edi = edi; R.ecx = ecx;
      }
    }
    m.w32((esp + 0x34) >>> 0, 0xffffffff);
    c = (m.u32((esp + 0x30) >>> 0) + 1) | 0;
    esi = (esi + 0x25) >>> 0;
    m.w32((esp + 0x30) >>> 0, c >>> 0);
    eax = c; n++;
    if (!(c < 0x28)) break;
  }
  if (n === 0) return 0;
  R.esi = esi | 0; R.eax = eax;
  R.sub(c >>> 0, 0x28, 32);
  return c < 0x28 ? 0 : 0x8436e4;
}

function refLoop(R: R): number {
  const m = R.m, esp = R.esp >>> 0;
  if (((m.u8((esp + 0x28) >>> 0) << 24) >> 24) >= 5) return 0;
  const n = m.s32(0xae235c), nat = (n - 2 * m.s32(0xae2350)) | 0, base = m.u32(0xae23b4) >>> 0;
  const plan = m.u32((m.u32((esp + 0x18) >>> 0) + 0xdc) >>> 0) >>> 0;
  const own = m.u32((esp + 0x2c) >>> 0) >>> 0, p39 = m.u32(((R.edi >>> 0) + 0x39) >>> 0) >>> 0;
  let i = m.s32((esp + 0x10) >>> 0), ebp = R.ebp >>> 0, edx = R.edx | 0;
  for (;;) {
    const id = m.u32(ebp) | 0;
    const club = (base + id + 4 * Math.imul(id, 0x91)) >>> 0;
    if (!(club !== 0 && m.s32(club) >= nat) && own !== club && p39 !== club) {
      if (club === 0) break;
      const e = (plan + 9 * m.u32(club)) >>> 0;
      if (m.u8((e + 4) >>> 0) === 1 && m.u8((e + 8) >>> 0) < 0x64) break;
    }
    edx = Math.imul(id, 0x91);
    i = (i + 1) | 0; ebp = (ebp + 4) >>> 0;
    m.w32((esp + 0x10) >>> 0, i >>> 0);
    if (!(i < n)) {
      R.ebp = ebp | 0; R.esi = club | 0; R.edx = edx; R.eax = i; R.ecx = n;
      R.sub(i >>> 0, n >>> 0, 32);
      return 0x842df7;
    }
  }
  R.ebp = ebp | 0;
  return 0;
}

let seed = 12345;
const rnd = (n: number) => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed % n; };
const dump = (m: SparseMem, a: number, n: number) => Array.from({ length: n }, (_, k) => m.u8(a + k));
const regs = (r: R) => [r.esp, r.esi, r.eax, r.edi, r.ecx, r.edx, r.ebp, ...(r.flags ?? [])];

describe('fast_842e10: stakcellerne skrives én gang efter løkken', () => {
  it('skip842e10Slots = den gamle løkke', () => {
    for (let t = 0; t < 400; t++) {
      const ms = [new SparseMem(), new SparseMem()];
      const esp = 0x100000, slots = 0x200000, start = rnd(0x28), cnt0 = start;
      const mask = rnd(4) ? 0xffff : rnd(0x10000);
      for (const m of ms) { m.w32(esp + 0x30, cnt0); m.w32(esp + 0x34, 7); m.w32(esp + 0xc0, mask); }
      for (let k = 0; k < 0x28; k++) {
        const a = slots + 0x25 * k, kind = rnd(6), b24 = kind === 0 ? 1 : 0, b0 = kind === 1 ? 3 : 0xb, f17 = kind === 2 ? 5 : 0xffffffff, ax = kind === 3 ? 0 : rnd(0x10000);
        for (const m of ms) { m.w8(a + 0x24, b24); m.w8(a, b0); m.w32(a + 0x17, f17); m.w16(a + 1, ax); }
      }
      const esi = slots + 0x25 * start, eax = start;
      const A = mkR(ms[0], { esp, esi, eax }), B = mkR(ms[1], { esp, esi, eax });
      expect(skip842e10Slots(A as never)).toBe(refSkip(B));
      expect(regs(A)).toEqual(regs(B));
      expect(dump(ms[0], esp, 0xc4)).toEqual(dump(ms[1], esp, 0xc4));
    }
  });
  it('loop842c00 = den gamle løkke', () => {
    for (let t = 0; t < 400; t++) {
      const ms = [new SparseMem(), new SparseMem()];
      const esp = 0x100000, base = 0x400000, plan = 0x300000, ids = 0x500000, n = 20 + rnd(40), start = rnd(n), edi = 0x600000;
      const own = rnd(3) ? 0 : base + 3 + 4 * Math.imul(3, 0x91), p39 = rnd(3) ? 0 : base + 5 + 4 * Math.imul(5, 0x91);
      const b28 = rnd(8) ? rnd(5) : 6;
      for (const m of ms) {
        m.w32(0xae235c, n); m.w32(0xae2350, 2); m.w32(0xae23b4, base);
        m.w8(esp + 0x28, b28); m.w32(esp + 0x18, 0x700000); m.w32(0x700000 + 0xdc, plan); m.w32(esp + 0x2c, own); m.w32(edi + 0x39, p39); m.w32(esp + 0x10, start);
      }
      for (let id = 0; id < n; id++) {
        const club = base + id + 4 * Math.imul(id, 0x91), cid = id, nat = rnd(10) ? 0 : n, ok = rnd(12) === 0;
        for (const m of ms) { m.w32(ids + 4 * id, id); m.w32(club, nat); m.w8(plan + 9 * cid + 4, ok ? 1 : 0); m.w8(plan + 9 * cid + 8, ok ? 5 : 0); }
      }
      // m.u32(club) = posten i trupplanen: klubbens første ord er (her) nationaliteten – for klubber uden landsholdsmærke 0 → post 0
      const A = mkR(ms[0], { esp, edi, ebp: ids + 4 * start, edx: 9 }), B = mkR(ms[1], { esp, edi, ebp: ids + 4 * start, edx: 9 });
      expect(loop842c00(A as never)).toBe(refLoop(B));
      expect(regs(A)).toEqual(regs(B));
      expect(dump(ms[0], esp, 0x40)).toEqual(dump(ms[1], esp, 0x40));
    }
  });
});
