// 0x6f0970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f0970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f0970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f0970:
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f0970: mov edx, dword ptr [ecx + 0x19e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f0976: xor eax, eax
        R.m.w32(((R.edx + 0x4786) | 0) >>> 0, (R.eax >>> 0)); // 6f0978: mov dword ptr [edx + 0x4786], eax
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f097e: mov edx, dword ptr [ecx + 0x19e]
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, 0xff); // 6f0984: mov byte ptr [edx + 0x8eae], 0xff
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f098b: mov edx, dword ptr [ecx + 0x19e]
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, (R.eax >>> 0)); // 6f0991: mov dword ptr [edx + 0xf582], eax
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f0997: mov edx, dword ptr [ecx + 0x19e]
        R.m.w8(((R.edx + 0x1a7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f099d: mov byte ptr [edx + 0x1a7], al
        R.m.w16(((R.ecx + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f09a3: mov word ptr [ecx + 0x29], ax
        R.m.w16(((R.ecx + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f09a7: mov word ptr [ecx + 0x19c], ax
        return R.ret(0); // 6f09ae: ret 
      default: throw new Error(`f_6f0970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
