// 0x778ed0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_778ed0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x778ed0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x778ed0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 778ed0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 778ed4: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 778ed6: mov edx, dword ptr [ecx + 0x61]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 778ed9: mov ecx, dword ptr [esp + 8]
        R.eax = (((R.m.u16(((R.edx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 778edd: movsx eax, word ptr [edx + 9]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 778ee1: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edx + 0x61) | 0) >>> 0)) | 0; // 778ee3: mov ecx, dword ptr [edx + 0x61]
        R.edx = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 778ee6: movsx edx, word ptr [ecx + 9]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 778eea: sub edx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 778eec: mov eax, edx
        return R.ret(0); // 778eee: ret 
      default: throw new Error(`f_778ed0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
