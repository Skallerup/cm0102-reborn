// 0x6bba10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bba10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bba10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bba10:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6bba10: or eax, 0xffffffff
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6bba13: xor edx, edx
        R.m.w16(((R.ecx + 0x475f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6bba15: mov word ptr [ecx + 0x475f], ax
        R.m.w32(((R.ecx + 0x4761) | 0) >>> 0, (R.edx >>> 0)); // 6bba1c: mov dword ptr [ecx + 0x4761], edx
        R.m.w32(((R.ecx + 0x4765) | 0) >>> 0, (R.edx >>> 0)); // 6bba22: mov dword ptr [ecx + 0x4765], edx
        R.m.w8(((R.ecx + 0x4769) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bba28: mov byte ptr [ecx + 0x4769], dl
        R.m.w8(((R.ecx + 0x475a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bba2e: mov byte ptr [ecx + 0x475a], dl
        R.m.w8(((R.ecx + 0x475b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bba34: mov byte ptr [ecx + 0x475b], al
        R.m.w8(((R.ecx + 0x475c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bba3a: mov byte ptr [ecx + 0x475c], al
        R.m.w8(((R.ecx + 0x475d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bba40: mov byte ptr [ecx + 0x475d], al
        R.m.w8(((R.ecx + 0x475e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bba46: mov byte ptr [ecx + 0x475e], al
        return R.ret(0); // 6bba4c: ret 
      default: throw new Error(`f_6bba10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
