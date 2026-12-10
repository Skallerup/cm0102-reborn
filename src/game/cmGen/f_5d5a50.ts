// 0x5d5a50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5a50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5a50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d5a50:
        R.eax = (R.m.u32(((R.ecx + 0x45) | 0) >>> 0)) | 0; // 5d5a50: mov eax, dword ptr [ecx + 0x45]
        return R.ret(0); // 5d5a53: ret 
      default: throw new Error(`f_5d5a50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
