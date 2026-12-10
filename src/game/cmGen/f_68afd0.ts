// 0x68afd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68afd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68afd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68afd0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 68afd0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68afd4: mov edx, dword ptr [esp + 8]
        R.ecx = (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 68afd8: movsx ecx, word ptr [eax + 0xa]
        R.eax = (((R.m.u16(((R.edx + 0xa) | 0) >>> 0)) << 16 >> 16)) | 0; // 68afdc: movsx eax, word ptr [edx + 0xa]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68afe0: sub eax, ecx
        return R.ret(0); // 68afe2: ret 
      default: throw new Error(`f_68afd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
