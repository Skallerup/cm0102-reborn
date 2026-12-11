// 0x7160e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7160e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7160e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7160e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7160e0: mov al, byte ptr [esp + 4]
        R.m.w8(((R.ecx + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7160e4: mov byte ptr [ecx + 0x2b], al
        return R.ret(1); // 7160e7: ret 4
      default: throw new Error(`f_7160e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
