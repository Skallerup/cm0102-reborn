// 0x5cb9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cb9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cb9b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cb9b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cb9b0: mov al, byte ptr [esp + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cb9b4: mov dl, byte ptr [esp + 8]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cb9b8: mov byte ptr [ecx], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cb9ba: mov al, byte ptr [esp + 0xc]
        R.m.w8(((R.ecx + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb9be: mov byte ptr [ecx + 1], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cb9c1: mov dl, byte ptr [esp + 0x10]
        R.m.w8(((R.ecx + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5cb9c5: mov byte ptr [ecx + 2], al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5cb9c8: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5cb9cc: mov byte ptr [ecx + 0xb], dl
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cb9cf: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5cb9d3: mov dword ptr [ecx + 0xc], eax
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5cb9d6: mov dword ptr [ecx + 0x10], edx
        return R.ret(6); // 5cb9d9: ret 0x18
      default: throw new Error(`f_5cb9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
