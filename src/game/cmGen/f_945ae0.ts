// 0x945ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b070=4t, 94b1e0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_945ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x945ae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x945ae0:
        R.call(0x94b1e0, { n: 0, thisEcx: false, calleeClean: false }); // 945ae0: call 0x94b1e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 945ae5: test eax, eax
        if (!R.zf) { pc = 0x945aea; continue; } // 945ae7: jne 0x945aea
        pc = 0x945ae9; continue;
      case 0x945ae9:
        return R.ret(0); // 945ae9: ret 
      case 0x945aea:
        R.push((R.eax >>> 0)); // 945aea: push eax
        R.push(R.m.u32(((R.esp + 0x10) | 0) >>> 0)); // 945aeb: push dword ptr [esp + 0x10]
        R.push(R.m.u32(((R.esp + 0x10) | 0) >>> 0)); // 945aef: push dword ptr [esp + 0x10]
        R.push(R.m.u32(((R.esp + 0x10) | 0) >>> 0)); // 945af3: push dword ptr [esp + 0x10]
        R.call(0x94b070, { n: 4, thisEcx: true, calleeClean: false }); // 945af7: call 0x94b070
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 945afc: add esp, 0x10
        return R.ret(0); // 945aff: ret 
      default: throw new Error(`f_945ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
