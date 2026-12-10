// 0x7e8590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e8590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e8590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e8590:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7e8590: mov eax, dword ptr [esp + 4]
        R.push(0x0); // 7e8594: push 0
        R.push((R.eax >>> 0)); // 7e8596: push eax
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7e8597: call 0x7e82e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e859c: test eax, eax
        if (R.zf) { pc = 0x7e85a6; continue; } // 7e859e: je 0x7e85a6
        pc = 0x7e85a0; continue;
      case 0x7e85a0:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, 0xffff); // 7e85a0: mov word ptr [eax + 6], 0xffff
        pc = 0x7e85a6; continue;
      case 0x7e85a6:
        return R.ret(1); // 7e85a6: ret 4
      default: throw new Error(`f_7e8590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
