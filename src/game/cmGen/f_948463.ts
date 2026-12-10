// 0x948463 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948463(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948463;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948463:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948463: mov eax, dword ptr [esp + 4]
        R.m.w32(((R.eax) | 0) >>> 0, R.add(R.m.u32(((R.eax) | 0) >>> 0), 0x4, 32)); // 948467: add dword ptr [eax], 4
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 94846a: mov eax, dword ptr [eax]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + -0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 94846c: mov ax, word ptr [eax - 4]
        return R.ret(0); // 948470: ret 
      default: throw new Error(`f_948463: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
