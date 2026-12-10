// 0x66e770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_66e770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x66e770;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x66e770:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 66e770: mov eax, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 66e774: mov edx, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 66e778: push eax
        R.push((R.edx >>> 0)); // 66e779: push edx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 66e77a: call 0x8e8a60
        return R.ret(2); // 66e77f: ret 8
      default: throw new Error(`f_66e770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
