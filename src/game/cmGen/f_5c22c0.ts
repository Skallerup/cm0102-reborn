// 0x5c22c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c22c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c22c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c22c0:
        R.push((R.esi >>> 0)); // 5c22c0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c22c1: mov esi, ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 5c22c3: lea ecx, [esi + 4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c22c6: call 0x54a110
        R.eax = ((R.esi >>> 0)) | 0; // 5c22cb: mov eax, esi
        R.esi = (R.pop()) | 0; // 5c22cd: pop esi
        return R.ret(0); // 5c22ce: ret 
      default: throw new Error(`f_5c22c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
