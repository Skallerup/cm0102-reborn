// 0x567ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567ac0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567ac0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 567ac0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 567ac4: mov edx, dword ptr [esp + 0xc]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 567ac8: mov dword ptr [ecx + 0x28], eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 567acb: mov eax, dword ptr [esp + 8]
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 567acf: mov dword ptr [ecx + 0x2c], edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 567ad2: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 567ad6: mov dword ptr [ecx + 0x30], eax
        R.m.w32(((R.ecx + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 567ad9: mov dword ptr [ecx + 0x34], edx
        return R.ret(4); // 567adc: ret 0x10
      default: throw new Error(`f_567ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
