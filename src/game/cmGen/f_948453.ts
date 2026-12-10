// 0x948453 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948453(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948453;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948453:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948453: mov eax, dword ptr [esp + 4]
        R.m.w32(((R.eax) | 0) >>> 0, R.add(R.m.u32(((R.eax) | 0) >>> 0), 0x8, 32)); // 948457: add dword ptr [eax], 8
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 94845a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + -0x8) | 0) >>> 0)) | 0; // 94845c: mov eax, dword ptr [ecx - 8]
        R.edx = (R.m.u32(((R.ecx + -0x4) | 0) >>> 0)) | 0; // 94845f: mov edx, dword ptr [ecx - 4]
        return R.ret(0); // 948462: ret 
      default: throw new Error(`f_948453: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
