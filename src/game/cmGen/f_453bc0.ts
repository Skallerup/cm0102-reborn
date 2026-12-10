// 0x453bc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453bc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453bc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x453bc0:
        R.push(0x453c10); // 453bc0: push 0x453c10
        R.push(0x2); // 453bc5: push 2
        R.ecx = (R.add((R.ecx >>> 0), 0x11f, 32)) | 0; // 453bc7: add ecx, 0x11f
        R.push(0x625); // 453bcd: push 0x625
        R.push((R.ecx >>> 0)); // 453bd2: push ecx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 453bd3: call 0x9462bb
        return R.ret(0); // 453bd8: ret 
      default: throw new Error(`f_453bc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
