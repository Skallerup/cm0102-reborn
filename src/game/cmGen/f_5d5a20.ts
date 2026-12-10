// 0x5d5a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5a20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5d5a20:
        R.fpush(R.f64(((R.esp + 0x4) | 0))); // 5d5a20: fld qword ptr [esp + 4]
        R.fpush(R.f64(((R.esp + 0xc) | 0))); // 5d5a24: fld qword ptr [esp + 0xc]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 5d5a28: call 0x945ff0
        return R.ret(0); // 5d5a2d: ret 
      default: throw new Error(`f_5d5a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
