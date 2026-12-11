// 0x66a350 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66a350(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66a350;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x66a350:
        R.sub(R.m.u8(((R.ecx + 0x9) | 0) >>> 0), 0x10, 8); // 66a350: cmp byte ptr [ecx + 9], 0x10
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 66a354: setg al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 66a357: inc eax
        return R.ret(0); // 66a358: ret 
      default: throw new Error(`f_66a350: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
