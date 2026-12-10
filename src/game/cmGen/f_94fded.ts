// 0x94fded – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94fded(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94fded;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94fded:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94fded: mov eax, dword ptr [esp + 4]
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94fdf1: cmp eax, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x94fe15; continue; } // 94fdf7: jae 0x94fe15
        pc = 0x94fdf9; continue;
      case 0x94fdf9:
        R.ecx = ((R.eax >>> 0)) | 0; // 94fdf9: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x1f, 32)) | 0; // 94fdfb: and eax, 0x1f
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 94fdfe: sar ecx, 5
        R.ecx = (R.m.u32(((R.ecx * 4 + 0xde42e0) | 0) >>> 0)) | 0; // 94fe01: mov ecx, dword ptr [ecx*4 + 0xde42e0]
        R.logic(R.m.u8(((R.ecx + R.eax * 8 + 0x4) | 0) >>> 0) & 0x1, 8); // 94fe08: test byte ptr [ecx + eax*8 + 4], 1
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 94fe0d: lea eax, [ecx + eax*8]
        if (R.zf) { pc = 0x94fe15; continue; } // 94fe10: je 0x94fe15
        pc = 0x94fe12; continue;
      case 0x94fe12:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 94fe12: mov eax, dword ptr [eax]
        return R.ret(0); // 94fe14: ret 
      case 0x94fe15:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94fe15: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94fe1c: mov dword ptr [0xde2f8c], 9
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94fe26: or eax, 0xffffffff
        return R.ret(0); // 94fe29: ret 
      default: throw new Error(`f_94fded: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
