// 0x946a04 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_946a04(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x946a04;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x946a04:
        R.eax = (R.m.u32(((0xad6c30) | 0) >>> 0)) | 0; // 946a04: mov eax, dword ptr [0xad6c30]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(214013); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 946a09: imul eax, eax, 0x343fd
        R.eax = (R.add((R.eax >>> 0), 0x269ec3, 32)) | 0; // 946a0f: add eax, 0x269ec3
        R.m.w32(((0xad6c30) | 0) >>> 0, (R.eax >>> 0)); // 946a14: mov dword ptr [0xad6c30], eax
        R.eax = (R.sar((R.eax >>> 0), 0x10, 32)) | 0; // 946a19: sar eax, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0x7fff, 32)) | 0; // 946a1c: and eax, 0x7fff
        return R.ret(0); // 946a21: ret 
      default: throw new Error(`f_946a04: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
