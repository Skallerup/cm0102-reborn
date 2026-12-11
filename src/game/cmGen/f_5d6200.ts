// 0x5d6200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d6200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d6200;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d6200:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5d6200: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5d6204: mov ecx, dword ptr [esp + 8]
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6208: movsx eax, word ptr [eax]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d620b: movsx edx, word ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5d620e: sub eax, edx
        return R.ret(0); // 5d6210: ret 
      default: throw new Error(`f_5d6200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
