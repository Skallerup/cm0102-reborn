// 0x6f4a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4a30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4a30:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x19a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f4a30: mov ax, word ptr [ecx + 0x19a]
        return R.ret(0); // 6f4a37: ret 
      default: throw new Error(`f_6f4a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
