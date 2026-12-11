// 0x6c38f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c38f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c38f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c38f0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6c38f0: mov edx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c38f4: mov al, byte ptr [edx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c38f7: test al, al
        if (R.cL) { pc = 0x6c3914; continue; } // 6c38f9: jl 0x6c3914
        pc = 0x6c38fb; continue;
      case 0x6c38fb:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c38fb: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c3914; continue; } // 6c38fd: jg 0x6c3914
        pc = 0x6c38ff; continue;
      case 0x6c38ff:
        R.edx = (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c38ff: movsx edx, byte ptr [edx + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c3903: movsx eax, al
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0x8ec4) | 0) >>> 0)) | 0; // 6c3906: mov ecx, dword ptr [ecx + edx*4 + 0x8ec4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c390d: mov ax, word ptr [ecx + eax*2]
        return R.ret(1); // 6c3911: ret 4
      case 0x6c3914:
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c3914: xor ax, ax
        return R.ret(1); // 6c3917: ret 4
      default: throw new Error(`f_6c38f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
