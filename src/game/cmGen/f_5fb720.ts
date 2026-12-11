// 0x5fb720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b27c0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb720;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb720:
        R.push((R.esi >>> 0)); // 5fb720: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5fb721: mov esi, ecx
        R.call(0x5b27c0, { n: 0, thisEcx: true, calleeClean: false }); // 5fb723: call 0x5b27c0
        R.eax = ((R.esi >>> 0)) | 0; // 5fb728: mov eax, esi
        R.esi = (R.pop()) | 0; // 5fb72a: pop esi
        return R.ret(0); // 5fb72b: ret 
      default: throw new Error(`f_5fb720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
