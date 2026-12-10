// 0x645800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_645800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x645800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x645800:
        R.push((R.esi >>> 0)); // 645800: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 645801: mov esi, ecx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 645803: call 0x54a110
        R.eax = ((R.esi >>> 0)) | 0; // 645808: mov eax, esi
        R.esi = (R.pop()) | 0; // 64580a: pop esi
        return R.ret(0); // 64580b: ret 
      default: throw new Error(`f_645800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
