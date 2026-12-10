// 0x5d5ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5ac0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d5ac0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5d5ac0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x651d) | 0) >>> 0)) | 0; // 5d5ac4: mov ecx, dword ptr [ecx + 0x651d]
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 5d5aca: mov edx, dword ptr [eax + 0x61]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5d5acd: mov eax, dword ptr [edx]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5d5acf: lea eax, [eax + eax*2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 5d5ad2: lea eax, [ecx + eax*2]
        return R.ret(1); // 5d5ad5: ret 4
      default: throw new Error(`f_5d5ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
