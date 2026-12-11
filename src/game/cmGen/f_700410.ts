// 0x700410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_700410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x700410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x700410:
        R.eax = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 700410: mov eax, dword ptr [ecx + 0x8f7a]
        return R.ret(0); // 700416: ret 
      default: throw new Error(`f_700410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
