// 0x79bf40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79bf40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79bf40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79bf40:
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 79bf40: mov edx, dword ptr [ecx + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79bf43: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 79bf45: test edx, edx
        if (R.cLE) { pc = 0x79bf59; continue; } // 79bf47: jle 0x79bf59
        pc = 0x79bf49; continue;
      case 0x79bf49:
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 79bf49: mov edx, dword ptr [ecx + 8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79bf4c: inc eax
        R.m.w8(((R.eax + R.edx + -0x1) | 0) >>> 0, 0x0); // 79bf4d: mov byte ptr [eax + edx - 1], 0
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 79bf52: mov edx, dword ptr [ecx + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 79bf55: cmp eax, edx
        if (R.cL) { pc = 0x79bf49; continue; } // 79bf57: jl 0x79bf49
        pc = 0x79bf59; continue;
      case 0x79bf59:
        return R.ret(0); // 79bf59: ret 
      default: throw new Error(`f_79bf40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
