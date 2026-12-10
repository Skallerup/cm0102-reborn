// 0x5cc830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cc830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cc830;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5cc830:
        R.push(0x5a53c0); // 5cc830: push 0x5a53c0
        R.push(0xaf0); // 5cc835: push 0xaf0
        R.push(0x78); // 5cc83a: push 0x78
        R.push((R.ecx >>> 0)); // 5cc83c: push ecx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5cc83d: call 0x9462bb
        return R.ret(0); // 5cc842: ret 
      default: throw new Error(`f_5cc830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
