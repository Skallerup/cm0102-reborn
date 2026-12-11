// 0x51ebc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51ebc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51ebc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51ebc0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 51ebc0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 51ebc4: mov edx, dword ptr [esp + 8]
        R.ecx = (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 51ebc8: movsx ecx, byte ptr [eax + 6]
        R.eax = (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 51ebcc: movsx eax, byte ptr [edx + 6]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 51ebd0: sub eax, ecx
        return R.ret(0); // 51ebd2: ret 
      default: throw new Error(`f_51ebc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
