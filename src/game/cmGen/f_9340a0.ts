// 0x9340a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9340a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9340a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9340a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9340a0: mov eax, dword ptr [esp + 4]
        R.m.w32(((R.eax + 0x426) | 0) >>> 0, 0x1000); // 9340a4: mov dword ptr [eax + 0x426], 0x1000
        R.m.w32(((R.eax + 0x422) | 0) >>> 0, 0x800); // 9340ae: mov dword ptr [eax + 0x422], 0x800
        R.m.w32(((R.eax + 0x41e) | 0) >>> 0, 0x2000); // 9340b8: mov dword ptr [eax + 0x41e], 0x2000
        R.m.w32(((R.eax + 0x42a) | 0) >>> 0, 0x0); // 9340c2: mov dword ptr [eax + 0x42a], 0
        return R.ret(0); // 9340cc: ret 
      default: throw new Error(`f_9340a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
