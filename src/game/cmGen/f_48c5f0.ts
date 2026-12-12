// 0x48c5f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48c5f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48c5f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48c5f0:
        R.eax = ((R.eax & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 48c5f0: mov al, 0x14
        return R.ret(3); // 48c5f2: ret 0xc
      default: throw new Error(`f_48c5f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
