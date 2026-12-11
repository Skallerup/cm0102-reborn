// 0x8bba10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bba10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bba10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8bba10:
        R.eax = ((R.ecx >>> 0)) | 0; // 8bba10: mov eax, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8bba12: xor ecx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, 0x1011); // 8bba14: mov dword ptr [eax], 0x1011
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xff); // 8bba1a: mov byte ptr [eax + 4], 0xff
        R.m.w32(((R.eax + 0x5) | 0) >>> 0, (R.ecx >>> 0)); // 8bba1e: mov dword ptr [eax + 5], ecx
        R.m.w32(((R.eax + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 8bba21: mov dword ptr [eax + 9], ecx
        R.m.w32(((R.eax + 0xd) | 0) >>> 0, 0x21); // 8bba24: mov dword ptr [eax + 0xd], 0x21
        return R.ret(0); // 8bba2b: ret 
      default: throw new Error(`f_8bba10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
