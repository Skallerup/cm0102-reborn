// 0x58e330 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e330(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e330;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x58e330:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58e330: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e332: test eax, eax
        if (R.zf) { pc = 0x58e33d; continue; } // 58e334: je 0x58e33d
        pc = 0x58e336; continue;
      case 0x58e336:
        R.push((R.eax >>> 0)); // 58e336: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 58e337: call 0x9452ca
        R.ecx = (R.pop()) | 0; // 58e33c: pop ecx
        pc = 0x58e33d; continue;
      case 0x58e33d:
        return R.ret(0); // 58e33d: ret 
      default: throw new Error(`f_58e330: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
