// 0x453c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453c10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x453c10:
        R.push(0x5a53c0); // 453c10: push 0x5a53c0
        R.push(0x14); // 453c15: push 0x14
        R.ecx = (R.add((R.ecx >>> 0), 0x71, 32)) | 0; // 453c17: add ecx, 0x71
        R.push(0x49); // 453c1a: push 0x49
        R.push((R.ecx >>> 0)); // 453c1c: push ecx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 453c1d: call 0x9462bb
        return R.ret(0); // 453c22: ret 
      default: throw new Error(`f_453c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
