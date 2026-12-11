// 0x83b690 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_83b690(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x83b690;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x83b690:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 83b690: mov edx, dword ptr [esp + 4]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 83b694: or eax, 0xffffffff
        R.sub(R.m.u32(((R.edx + 0xf) | 0) >>> 0), (R.eax >>> 0), 32); // 83b697: cmp dword ptr [edx + 0xf], eax
        if (!R.cLE) { pc = 0x83b6b9; continue; } // 83b69a: jg 0x83b6b9
        pc = 0x83b69c; continue;
      case 0x83b69c:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 83b69c: mov ecx, dword ptr [esp + 8]
        R.sub(R.m.u32(((R.ecx + 0xf) | 0) >>> 0), (R.eax >>> 0), 32); // 83b6a0: cmp dword ptr [ecx + 0xf], eax
        if (!R.cLE) { pc = 0x83b6be; continue; } // 83b6a3: jg 0x83b6be
        pc = 0x83b6a5; continue;
      case 0x83b6a5:
        R.sub(R.m.u32(((R.edx + 0x17) | 0) >>> 0), (R.eax >>> 0), 32); // 83b6a5: cmp dword ptr [edx + 0x17], eax
        if (!R.cLE) { pc = 0x83b6b9; continue; } // 83b6a8: jg 0x83b6b9
        pc = 0x83b6aa; continue;
      case 0x83b6aa:
        R.sub(R.m.u32(((R.ecx + 0x17) | 0) >>> 0), (R.eax >>> 0), 32); // 83b6aa: cmp dword ptr [ecx + 0x17], eax
        if (!R.cLE) { pc = 0x83b6be; continue; } // 83b6ad: jg 0x83b6be
        pc = 0x83b6af; continue;
      case 0x83b6af:
        R.eax = (R.m.u32(((R.ecx + 0xb) | 0) >>> 0)) | 0; // 83b6af: mov eax, dword ptr [ecx + 0xb]
        R.ecx = (R.m.u32(((R.edx + 0xb) | 0) >>> 0)) | 0; // 83b6b2: mov ecx, dword ptr [edx + 0xb]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 83b6b5: sub eax, ecx
        if (!R.zf) { pc = 0x83b6be; continue; } // 83b6b7: jne 0x83b6be
        pc = 0x83b6b9; continue;
      case 0x83b6b9:
        R.eax = (0x1) | 0; // 83b6b9: mov eax, 1
        pc = 0x83b6be; continue;
      case 0x83b6be:
        return R.ret(0); // 83b6be: ret 
      default: throw new Error(`f_83b690: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
