// 0x8e7ef0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e7ef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e7ef0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e7ef0:
        R.edx = (R.m.u32(((R.ecx + 0x35) | 0) >>> 0)) | 0; // 8e7ef0: mov edx, dword ptr [ecx + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e7ef3: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8e7ef5: test edx, edx
        if (R.cLE) { pc = 0x8e7efb; continue; } // 8e7ef7: jle 0x8e7efb
        pc = 0x8e7ef9; continue;
      case 0x8e7ef9:
        R.eax = ((R.edx >>> 0)) | 0; // 8e7ef9: mov eax, edx
        pc = 0x8e7efb; continue;
      case 0x8e7efb:
        R.ecx = (R.m.u32(((R.ecx + 0x3a) | 0) >>> 0)) | 0; // 8e7efb: mov ecx, dword ptr [ecx + 0x3a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8e7efe: test ecx, ecx
        if (R.cLE) { pc = 0x8e7f04; continue; } // 8e7f00: jle 0x8e7f04
        pc = 0x8e7f02; continue;
      case 0x8e7f02:
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e7f02: add eax, ecx
        pc = 0x8e7f04; continue;
      case 0x8e7f04:
        return R.ret(0); // 8e7f04: ret 
      default: throw new Error(`f_8e7ef0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
