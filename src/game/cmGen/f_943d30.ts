// 0x943d30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_943d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x943d30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x943d30:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 943d30: mov ecx, dword ptr [esp + 4]
        R.eax = (0x800) | 0; // 943d34: mov eax, 0x800
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 943d39: mov ecx, dword ptr [ecx + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 943d3c: test ecx, ecx
        if (R.zf) { pc = 0x943d44; continue; } // 943d3e: je 0x943d44
        pc = 0x943d40; continue;
      case 0x943d40:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 943d40: mov ax, word ptr [ecx + 0x16]
        pc = 0x943d44; continue;
      case 0x943d44:
        return R.ret(0); // 943d44: ret 
      default: throw new Error(`f_943d30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
