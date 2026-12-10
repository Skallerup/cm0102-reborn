// 0x68afb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68afb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68afb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68afb0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 68afb0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68afb4: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 68afb6: mov eax, dword ptr [esp + 8]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68afba: movsx edx, word ptr [ecx + 0x80]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68afc1: mov ecx, dword ptr [eax]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 68afc3: movsx eax, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68afca: sub eax, edx
        return R.ret(0); // 68afcc: ret 
      default: throw new Error(`f_68afb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
