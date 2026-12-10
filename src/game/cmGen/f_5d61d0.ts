// 0x5d61d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d61d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d61d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d61d0:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d61d0: movsx cx, byte ptr [esp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d61d6: movsx ax, byte ptr [esp + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d61dc: add ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d61de: movsx ax, byte ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d61e4: cmp ax, cx
        if (!R.cLE) { pc = 0x5d61f6; continue; } // 5d61e7: jg 0x5d61f6
        pc = 0x5d61e9; continue;
      case 0x5d61e9:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d61e9: movsx ax, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5d61ef: cmp ax, cx
        if (R.cL) { pc = 0x5d61f6; continue; } // 5d61f2: jl 0x5d61f6
        pc = 0x5d61f4; continue;
      case 0x5d61f4:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d61f4: mov al, cl
        pc = 0x5d61f6; continue;
      case 0x5d61f6:
        return R.ret(0); // 5d61f6: ret 
      default: throw new Error(`f_5d61d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
