// 0x58e220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e220;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58e220:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 58e220: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 58e224: mov edx, dword ptr [esp + 8]
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 58e228: movsx ecx, word ptr [eax]
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 58e22b: movsx eax, word ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 58e22e: sub eax, ecx
        return R.ret(0); // 58e230: ret 
      default: throw new Error(`f_58e220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
