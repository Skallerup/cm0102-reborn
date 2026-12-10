// 0x941730 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941730(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941730;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x941730:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 941730: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 941734: mov ecx, dword ptr [eax + 0xc]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 941737: mov dword ptr [eax + 4], ecx
        return R.ret(0); // 94173a: ret 
      default: throw new Error(`f_941730: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
