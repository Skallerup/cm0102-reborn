// 0x66f4d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66f4d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66f4d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x66f4d0:
        R.eax = (R.m.u32(((0x9eb2dc) | 0) >>> 0)) | 0; // 66f4d0: mov eax, dword ptr [0x9eb2dc]
        return R.ret(0); // 66f4d5: ret 
      default: throw new Error(`f_66f4d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
