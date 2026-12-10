// 0x945b00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945ae0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945b00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945b00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945b00:
        R.push(0x40); // 945b00: push 0x40
        R.push(R.m.u32(((R.esp + 0xc) | 0) >>> 0)); // 945b02: push dword ptr [esp + 0xc]
        R.push(R.m.u32(((R.esp + 0xc) | 0) >>> 0)); // 945b06: push dword ptr [esp + 0xc]
        R.call(0x945ae0, { n: 3, thisEcx: false, calleeClean: false }); // 945b0a: call 0x945ae0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 945b0f: add esp, 0xc
        return R.ret(0); // 945b12: ret 
      default: throw new Error(`f_945b00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
