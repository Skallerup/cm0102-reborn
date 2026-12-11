// 0x83b670 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83b670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83b670;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x83b670:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 83b670: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 83b674: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 83b678: push esi
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 83b679: mov eax, dword ptr [ecx + 8]
        R.esi = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 83b67c: mov esi, dword ptr [edx + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 83b67f: sub eax, esi
        R.esi = (R.pop()) | 0; // 83b681: pop esi
        if (!R.zf) { pc = 0x83b68c; continue; } // 83b682: jne 0x83b68c
        pc = 0x83b684; continue;
      case 0x83b684:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 83b684: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 83b687: mov ecx, dword ptr [edx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83b68a: sub eax, ecx
        pc = 0x83b68c; continue;
      case 0x83b68c:
        return R.ret(0); // 83b68c: ret 
      default: throw new Error(`f_83b670: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
