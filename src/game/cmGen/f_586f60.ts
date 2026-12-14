// 0x586f60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_586f60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x586f60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x586f60:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 586f60: mov eax, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 586f64: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 586f68: push esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 586f69: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 586f6b: mov edx, dword ptr [edx]
        R.eax = (((R.m.u8(((R.edx + 0x1df) | 0) >>> 0)) << 24 >> 24)) | 0; // 586f6d: movsx eax, byte ptr [edx + 0x1df]
        R.esi = (((R.m.u8(((R.ecx + 0x1df) | 0) >>> 0)) << 24 >> 24)) | 0; // 586f74: movsx esi, byte ptr [ecx + 0x1df]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 586f7b: sub eax, esi
        R.esi = (R.pop()) | 0; // 586f7d: pop esi
        if (!R.zf) { pc = 0x586f90; continue; } // 586f7e: jne 0x586f90
        pc = 0x586f80; continue;
      case 0x586f80:
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 586f80: movsx edx, word ptr [edx + 0x80]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 586f87: movsx eax, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 586f8e: sub eax, edx
        pc = 0x586f90; continue;
      case 0x586f90:
        return R.ret(0); // 586f90: ret 
      default: throw new Error(`f_586f60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
