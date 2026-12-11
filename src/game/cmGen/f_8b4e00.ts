// 0x8b4e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4e00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4e00:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8b4e00: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8b4e04: mov ecx, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8b4e08: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8b4e0a: mov edx, dword ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b4e0c: sub eax, edx
        return R.ret(0); // 8b4e0e: ret 
      default: throw new Error(`f_8b4e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
