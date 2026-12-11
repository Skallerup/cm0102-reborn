// 0x522190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_522190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x522190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x522190:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 522190: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 522194: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 522198: push esi
        R.esi = (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 522199: movsx esi, byte ptr [ecx + 4]
        R.eax = (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 52219d: movsx eax, byte ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5221a1: sub eax, esi
        R.esi = (R.pop()) | 0; // 5221a3: pop esi
        if (!R.zf) { pc = 0x5221ba; continue; } // 5221a4: jne 0x5221ba
        pc = 0x5221a6; continue;
      case 0x5221a6:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5221a6: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5221a8: mov ecx, dword ptr [edx]
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5221aa: movsx eax, word ptr [eax + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5221b1: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5221b8: sub eax, edx
        pc = 0x5221ba; continue;
      case 0x5221ba:
        return R.ret(0); // 5221ba: ret 
      default: throw new Error(`f_522190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
