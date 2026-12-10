// Originalens rand(n) 0x90cfc0 på en hukommelse (exact-contract, 10/12): puljen 0xaa2454 og tilstanden ligger i hukommelsen selv
// (oraklets billede) – puljen kopieres aldrig ind i repoet (ORIGINAL-ENGINE-RESEARCH §1.3). Kontrol: tests/memRand.test.ts (mod den oversatte f_90cfc0).
import type { CmMem } from '../../src/game/cmMem';

export const POOL = 0xaa2454;

/** 0x90cfc0 på hukommelsen m (originalens egen talrække): pegeren rykkes FØR læsningen; forbi [0xde2798] → puljens start + ny
 *  forskydning = CRT rand() 0x946a04 & 0xffff; |n| > 0xffff: x % 0xffff skaleret med n·[0x970a70] (1/65535) + rand(10n/65535)-afrunding. */
export function memRand(m: CmMem): (n: number) => number {
  const crt = () => { const s = (Math.imul(m.u32(0xad6c30), 0x343fd) + 0x269ec3) | 0; m.w32(0xad6c30, s); return (s >> 16) & 0x7fff; };
  const q = m.f64(0x970a70);
  const r = (n: number): number => {
    const k = n | 0;
    if (k === 0) return 0;
    let p = (m.u32(0xde1f60) + 4) >>> 0, off: number;
    if (p > m.u32(0xde2798)) { p = POOL; m.w32(0xde1f60, p); off = crt() & 0xffff; m.w32(0xde1f5c, off); }
    else { m.w32(0xde1f60, p); off = m.u32(0xde1f5c); }
    const x = (off + m.u32(p)) | 0;
    if (k <= 0xffff && k >= -0xffff) { const v = x % k; return (k > 0 ? v : -v) | 0; }   // idiv: rest med x's fortegn; n < 0 → neg
    const w = x % 0xffff;
    let v = Math.trunc(w * (k * q));
    v += Math.trunc((r(Math.trunc(Math.imul(10, k) / 65535)) + 5) / 10);   // 10·n i 32 bit (lea/shl)
    return v > k - 1 ? k - 1 : v;
  };
  return r;
}

