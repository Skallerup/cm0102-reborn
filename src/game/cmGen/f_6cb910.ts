// 0x6cb910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cb910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cb910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cb910:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cb910: mov al, byte ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6cb914: cmp al, 2
        if (R.cL) { pc = 0x6cb921; continue; } // 6cb916: jl 0x6cb921
        pc = 0x6cb918; continue;
      case 0x6cb918:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6cb918: cmp al, 6
        if (!R.cLE) { pc = 0x6cb921; continue; } // 6cb91a: jg 0x6cb921
        pc = 0x6cb91c; continue;
      case 0x6cb91c:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6cb91c: xor al, al
        return R.ret(1); // 6cb91e: ret 4
      case 0x6cb921:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6cb921: mov al, 1
        return R.ret(1); // 6cb923: ret 4
      default: throw new Error(`f_6cb910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
