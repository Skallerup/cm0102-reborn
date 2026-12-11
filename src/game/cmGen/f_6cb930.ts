// 0x6cb930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb930;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb930:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb930: mov al, byte ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6cb934: cmp al, 1
        if (!R.zf) { pc = 0x6cb944; continue; } // 6cb936: jne 0x6cb944
        pc = 0x6cb938; continue;
      case 0x6cb938:
        R.sub(R.m.u8(((R.esp + 0x8) | 0) >>> 0), 0x3, 8); // 6cb938: cmp byte ptr [esp + 8], 3
        if (R.cL) { pc = 0x6cb94f; continue; } // 6cb93d: jl 0x6cb94f
        pc = 0x6cb93f; continue;
      case 0x6cb93f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb93f: xor al, al
        return R.ret(2); // 6cb941: ret 8
      case 0x6cb944:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6cb944: test al, al
        if (!R.zf) { pc = 0x6cb93f; continue; } // 6cb946: jne 0x6cb93f
        pc = 0x6cb948; continue;
      case 0x6cb948:
        R.sub(R.m.u8(((R.esp + 0x8) | 0) >>> 0), 0x8, 8); // 6cb948: cmp byte ptr [esp + 8], 8
        if (R.cLE) { pc = 0x6cb93f; continue; } // 6cb94d: jle 0x6cb93f
        pc = 0x6cb94f; continue;
      case 0x6cb94f:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cb94f: mov al, 1
        return R.ret(2); // 6cb951: ret 8
      default: throw new Error(`f_6cb930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
