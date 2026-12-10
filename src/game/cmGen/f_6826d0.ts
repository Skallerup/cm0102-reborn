// 0x6826d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6826d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6826d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6826d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6826d0: mov eax, dword ptr [esp + 4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6826d4: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6826db: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6826dd: lea edx, [eax + edx*4]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 6826e0: lea edx, [eax + edx*2]
        R.eax = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 6826e3: mov eax, dword ptr [ecx + 0xb1]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6826e9: add eax, edx
        return R.ret(1); // 6826eb: ret 4
      default: throw new Error(`f_6826d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
