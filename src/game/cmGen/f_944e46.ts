// 0x944e46 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e58=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944e46(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944e46;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944e46:
        R.push(R.m.u32(((0xde3008) | 0) >>> 0)); // 944e46: push dword ptr [0xde3008]
        R.push(R.m.u32(((R.esp + 0x8) | 0) >>> 0)); // 944e4c: push dword ptr [esp + 8]
        R.call(0x944e58, { n: 0, thisEcx: false, calleeClean: false }); // 944e50: call 0x944e58
        R.ecx = (R.pop()) | 0; // 944e55: pop ecx
        R.ecx = (R.pop()) | 0; // 944e56: pop ecx
        return R.ret(0); // 944e57: ret 
      default: throw new Error(`f_944e46: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
