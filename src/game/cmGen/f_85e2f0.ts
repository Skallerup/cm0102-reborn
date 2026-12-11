// 0x85e2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85e2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85e2f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85e2f0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 85e2f0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 85e2f4: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 85e2f8: push esi
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85e2f9: mov eax, dword ptr [ecx]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 85e2fb: mov esi, dword ptr [edx]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 85e2fd: sub eax, esi
        R.esi = (R.pop()) | 0; // 85e2ff: pop esi
        if (!R.zf) { pc = 0x85e31b; continue; } // 85e300: jne 0x85e31b
        pc = 0x85e302; continue;
      case 0x85e302:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 85e302: mov ecx, dword ptr [ecx + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85e305: test ecx, ecx
        if (R.zf) { pc = 0x85e319; continue; } // 85e307: je 0x85e319
        pc = 0x85e309; continue;
      case 0x85e309:
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 85e309: mov eax, dword ptr [edx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85e30c: test eax, eax
        if (R.zf) { pc = 0x85e319; continue; } // 85e30e: je 0x85e319
        pc = 0x85e310; continue;
      case 0x85e310:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 85e310: mov eax, dword ptr [eax + 0x3c]
        R.edx = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 85e313: mov edx, dword ptr [ecx + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85e316: sub eax, edx
        return R.ret(0); // 85e318: ret 
      case 0x85e319:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85e319: xor eax, eax
        pc = 0x85e31b; continue;
      case 0x85e31b:
        return R.ret(0); // 85e31b: ret 
      default: throw new Error(`f_85e2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
