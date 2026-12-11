// 0x5221c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5221c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5221c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5221c0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5221c0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5221c4: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5221c8: push esi
        R.eax = (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5221c9: movsx eax, byte ptr [ecx + 4]
        R.esi = (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5221cd: movsx esi, byte ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5221d1: sub eax, esi
        R.esi = (R.pop()) | 0; // 5221d3: pop esi
        if (!R.zf) { pc = 0x5221ea; continue; } // 5221d4: jne 0x5221ea
        pc = 0x5221d6; continue;
      case 0x5221d6:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5221d6: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5221d8: mov ecx, dword ptr [edx]
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5221da: movsx eax, word ptr [eax + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5221e1: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5221e8: sub eax, edx
        pc = 0x5221ea; continue;
      case 0x5221ea:
        return R.ret(0); // 5221ea: ret 
      default: throw new Error(`f_5221c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
