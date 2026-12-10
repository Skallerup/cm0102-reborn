// 0x450d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_450d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x450d40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x450d40:
        R.push((R.esi >>> 0)); // 450d40: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 450d41: mov esi, ecx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 450d43: lea ecx, [esi + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 450d46: call 0x54a110
        R.eax = ((R.esi >>> 0)) | 0; // 450d4b: mov eax, esi
        R.esi = (R.pop()) | 0; // 450d4d: pop esi
        return R.ret(0); // 450d4e: ret 
      default: throw new Error(`f_450d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
