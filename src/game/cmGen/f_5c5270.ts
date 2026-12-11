// 0x5c5270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5270;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c5270:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5c5270: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5c5274: mov edx, dword ptr [esp + 8]
        R.ecx = (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5278: movsx ecx, byte ptr [eax + 5]
        R.eax = (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c527c: movsx eax, byte ptr [edx + 5]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5280: sub eax, ecx
        return R.ret(0); // 5c5282: ret 
      default: throw new Error(`f_5c5270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
