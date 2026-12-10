// 0x84be10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84be10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84be10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84be10:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 84be10: mov eax, dword ptr [ecx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84be13: test eax, eax
        if (R.zf) { pc = 0x84be1e; continue; } // 84be15: je 0x84be1e
        pc = 0x84be17; continue;
      case 0x84be17:
        R.push((R.eax >>> 0)); // 84be17: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 84be18: call 0x9452ca
        R.ecx = (R.pop()) | 0; // 84be1d: pop ecx
        pc = 0x84be1e; continue;
      case 0x84be1e:
        return R.ret(0); // 84be1e: ret 
      default: throw new Error(`f_84be10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
