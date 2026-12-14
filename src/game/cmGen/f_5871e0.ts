// 0x5871e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5871e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5871e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5871e0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5871e0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5871e4: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 5871e8: push esi
        R.esi = (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5871e9: movsx esi, byte ptr [ecx + 4]
        R.eax = (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5871ed: movsx eax, byte ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5871f1: sub eax, esi
        if (!R.zf) { pc = 0x58721b; continue; } // 5871f3: jne 0x58721b
        pc = 0x5871f5; continue;
      case 0x5871f5:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5871f5: mov eax, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5871f7: mov eax, dword ptr [eax + 0x53]
        R.esi = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5871fa: movsx esi, word ptr [eax + 0x8e]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 587201: mov eax, dword ptr [edx]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 587203: mov eax, dword ptr [eax + 0x53]
        R.eax = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 587206: movsx eax, word ptr [eax + 0x8e]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 58720d: sub eax, esi
        if (!R.zf) { pc = 0x58721b; continue; } // 58720f: jne 0x58721b
        pc = 0x587211; continue;
      case 0x587211:
        R.eax = (((R.m.u8(((R.ecx + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 587211: movsx eax, byte ptr [ecx + 6]
        R.ecx = (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) << 24 >> 24)) | 0; // 587215: movsx ecx, byte ptr [edx + 6]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 587219: sub eax, ecx
        pc = 0x58721b; continue;
      case 0x58721b:
        R.esi = (R.pop()) | 0; // 58721b: pop esi
        return R.ret(0); // 58721c: ret 
      default: throw new Error(`f_5871e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
