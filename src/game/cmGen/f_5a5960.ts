// 0x5a5960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a5960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a5960;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a5960:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5a5960: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5964: test eax, eax
        if (R.zf) { pc = 0x5a5971; continue; } // 5a5966: je 0x5a5971
        pc = 0x5a5968; continue;
      case 0x5a5968:
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 5a5968: mov ecx, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a596b: mov edx, dword ptr [eax]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, 0x0); // 5a596d: mov byte ptr [ecx + edx], 0
        pc = 0x5a5971; continue;
      case 0x5a5971:
        return R.ret(1); // 5a5971: ret 4
      default: throw new Error(`f_5a5960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
