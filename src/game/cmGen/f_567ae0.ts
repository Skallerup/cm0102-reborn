// 0x567ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567ae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567ae0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 567ae0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 567ae4: mov edx, dword ptr [esp + 0xc]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 567ae8: mov dword ptr [ecx + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 567aeb: mov eax, dword ptr [esp + 8]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 567aef: mov dword ptr [ecx + 0x18], edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567af2: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 567af6: mov dword ptr [ecx + 0x14], eax
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 567af9: mov dword ptr [ecx + 0x1c], edx
        return R.ret(4); // 567afc: ret 0x10
      default: throw new Error(`f_567ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
