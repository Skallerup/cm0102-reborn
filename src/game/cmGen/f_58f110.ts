// 0x58f110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58f110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58f110;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58f110:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 58f110: mov eax, dword ptr [esp + 8]
        R.m.w32(((R.eax) | 0) >>> 0, 0xffffffff); // 58f114: mov dword ptr [eax], 0xffffffff
        return R.ret(2); // 58f11a: ret 8
      default: throw new Error(`f_58f110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
