// 0x7003a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7003a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7003a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7003a0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7003a0: mov ax, word ptr [esp + 4]
        R.m.w16(((R.ecx + 0x8ed8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7003a5: mov word ptr [ecx + 0x8ed8], ax
        return R.ret(1); // 7003ac: ret 4
      default: throw new Error(`f_7003a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
