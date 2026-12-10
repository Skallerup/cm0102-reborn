// 0x453c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453c50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x453c50:
        R.push((R.esi >>> 0)); // 453c50: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 453c51: mov esi, ecx
        R.ecx = (((R.esi + 0x14) | 0)) | 0; // 453c53: lea ecx, [esi + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 453c56: call 0x54a110
        R.eax = ((R.esi >>> 0)) | 0; // 453c5b: mov eax, esi
        R.esi = (R.pop()) | 0; // 453c5d: pop esi
        return R.ret(0); // 453c5e: ret 
      default: throw new Error(`f_453c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
