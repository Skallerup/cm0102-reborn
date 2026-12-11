// 0x6c38c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c38c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c38c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c38c0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6c38c0: mov edx, dword ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c38c4: mov al, byte ptr [edx + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c38c7: test al, al
        if (R.cL) { pc = 0x6c38e4; continue; } // 6c38c9: jl 0x6c38e4
        pc = 0x6c38cb; continue;
      case 0x6c38cb:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6c38cb: cmp al, 0xa
        if (!R.cLE) { pc = 0x6c38e4; continue; } // 6c38cd: jg 0x6c38e4
        pc = 0x6c38cf; continue;
      case 0x6c38cf:
        R.edx = (((R.m.u8(((R.edx + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c38cf: movsx edx, byte ptr [edx + 0x27]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c38d3: movsx eax, al
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6c38d6: mov ecx, dword ptr [ecx + edx*4 + 0x8ebc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c38dd: mov ax, word ptr [ecx + eax*2]
        return R.ret(1); // 6c38e1: ret 4
      case 0x6c38e4:
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6c38e4: xor ax, ax
        return R.ret(1); // 6c38e7: ret 4
      default: throw new Error(`f_6c38c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
