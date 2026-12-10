// 0x54a110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54a110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54a110;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54a110:
        R.eax = ((R.ecx >>> 0)) | 0; // 54a110: mov eax, ecx
        R.m.w16(((R.eax) | 0) >>> 0, 0x28); // 54a112: mov word ptr [eax], 0x28
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, 0x7b4); // 54a117: mov word ptr [eax + 2], 0x7b4
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, 0x1); // 54a11d: mov dword ptr [eax + 4], 1
        return R.ret(0); // 54a124: ret 
      default: throw new Error(`f_54a110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
