// 0x5b5270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b5270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b5270;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b5270:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b5270: movsx edx, byte ptr [esp + 4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 8 + 0x188b) | 0) >>> 0)) | 0; // 5b5275: mov eax, dword ptr [ecx + edx*8 + 0x188b]
        R.edx = (R.m.u32(((R.ecx + R.edx * 8 + 0x188f) | 0) >>> 0)) | 0; // 5b527c: mov edx, dword ptr [ecx + edx*8 + 0x188f]
        return R.ret(1); // 5b5283: ret 4
      default: throw new Error(`f_5b5270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
