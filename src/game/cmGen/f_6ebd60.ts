// 0x6ebd60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ebd60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ebd60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ebd60:
        R.m.w32(((R.ecx + 0x19e) | 0) >>> 0, 0x0); // 6ebd60: mov dword ptr [ecx + 0x19e], 0
        return R.ret(0); // 6ebd6a: ret 
      default: throw new Error(`f_6ebd60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
