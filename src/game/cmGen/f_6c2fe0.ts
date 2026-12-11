// 0x6c2fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2fe0:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2fe0: movsx eax, byte ptr [esp + 4]
        R.edx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2fe5: movsx edx, byte ptr [esp + 8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2fea: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6c2fed: lea eax, [edx + eax*4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6c2ff0: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c2ff7: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6c2ff9: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6c2ffc: sub edx, eax
        R.eax = (((R.ecx + R.edx * 2 + 0x4796) | 0)) | 0; // 6c2ffe: lea eax, [ecx + edx*2 + 0x4796]
        return R.ret(2); // 6c3005: ret 8
      default: throw new Error(`f_6c2fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
