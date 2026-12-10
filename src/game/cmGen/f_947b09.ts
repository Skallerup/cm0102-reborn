// 0x947b09 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94eaab=0, 94eae4=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_947b09(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x947b09;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x947b09:
        R.sub(R.m.u32(((0xde3000) | 0) >>> 0), 0x1, 32); // 947b09: cmp dword ptr [0xde3000], 1
        if (!R.zf) { pc = 0x947b17; continue; } // 947b10: jne 0x947b17
        pc = 0x947b12; continue;
      case 0x947b12:
        R.call(0x94eaab, { n: 0, thisEcx: false, calleeClean: false }); // 947b12: call 0x94eaab
        pc = 0x947b17; continue;
      case 0x947b17:
        R.push(R.m.u32(((R.esp + 0x4) | 0) >>> 0)); // 947b17: push dword ptr [esp + 4]
        R.call(0x94eae4, { n: 0, thisEcx: false, calleeClean: false }); // 947b1b: call 0x94eae4
        R.push(0xff); // 947b20: push 0xff
        R.callInd(R.m.u32(((0xad6c40) | 0) >>> 0)); // 947b25: call dword ptr [0xad6c40]
        R.ecx = (R.pop()) | 0; // 947b2b: pop ecx
        R.ecx = (R.pop()) | 0; // 947b2c: pop ecx
        return R.ret(0); // 947b2d: ret 
      default: throw new Error(`f_947b09: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
