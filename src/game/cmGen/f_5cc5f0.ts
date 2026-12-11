// 0x5cc5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc5f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cc5f0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5cc5f0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc5f4: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5cc5f6: mov eax, dword ptr [esp + 8]
        R.edx = (((R.m.u16(((R.ecx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc5fa: movsx edx, word ptr [ecx + 0x8e]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cc601: mov ecx, dword ptr [eax]
        R.eax = (((R.m.u16(((R.ecx + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5cc603: movsx eax, word ptr [ecx + 0x8e]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5cc60a: sub eax, edx
        return R.ret(0); // 5cc60c: ret 
      default: throw new Error(`f_5cc5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
