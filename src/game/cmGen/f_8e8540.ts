// 0x8e8540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8540;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8540:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x970458); // 8e8540: mov dword ptr [ecx], 0x970458
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8e8546: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8e8549: test ecx, ecx
        if (R.zf) { pc = 0x8e8554; continue; } // 8e854b: je 0x8e8554
        pc = 0x8e854d; continue;
      case 0x8e854d:
        R.push((R.ecx >>> 0)); // 8e854d: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 8e854e: call 0x9452ca
        R.ecx = (R.pop()) | 0; // 8e8553: pop ecx
        pc = 0x8e8554; continue;
      case 0x8e8554:
        return R.ret(0); // 8e8554: ret 
      default: throw new Error(`f_8e8540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
