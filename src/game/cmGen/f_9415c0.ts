// 0x9415c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9415c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9415c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9415c0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9415c0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9415c4: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9415c7: mov eax, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9415c9: add eax, edx
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 9415cb: add edx, 2
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 9415ce: mov dword ptr [ecx + 4], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 9415d1: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 8)) | 0; // 9415d3: mov ch, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9415d5: mov cl, byte ptr [eax + 1]
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 9415d8: mov ax, cx
        return R.ret(0); // 9415db: ret 
      default: throw new Error(`f_9415c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
