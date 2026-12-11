// 0x717450 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c38f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_717450(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x717450;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x717450:
        R.eax = ((R.ecx >>> 0)) | 0; // 717450: mov eax, ecx
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 717452: mov ecx, dword ptr [eax + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 717458: test ecx, ecx
        if (R.zf) { pc = 0x717463; continue; } // 71745a: je 0x717463
        pc = 0x71745c; continue;
      case 0x71745c:
        R.push((R.eax >>> 0)); // 71745c: push eax
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 71745d: call 0x6c38f0
        return R.ret(0); // 717462: ret 
      case 0x717463:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 717463: xor eax, eax
        return R.ret(0); // 717465: ret 
      default: throw new Error(`f_717450: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
