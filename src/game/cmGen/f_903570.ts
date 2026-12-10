// 0x903570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_903570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x903570;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x903570:
        R.eax = (R.m.u32(((R.ecx + 0x43b) | 0) >>> 0)) | 0; // 903570: mov eax, dword ptr [ecx + 0x43b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903576: test eax, eax
        if (R.zf) { pc = 0x903581; continue; } // 903578: je 0x903581
        pc = 0x90357a; continue;
      case 0x90357a:
        R.push((R.eax >>> 0)); // 90357a: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 90357b: call 0x9452ca
        R.ecx = (R.pop()) | 0; // 903580: pop ecx
        pc = 0x903581; continue;
      case 0x903581:
        return R.ret(0); // 903581: ret 
      default: throw new Error(`f_903570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
