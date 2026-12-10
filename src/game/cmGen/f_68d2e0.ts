// 0x68d2e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68d2e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68d2e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68d2e0:
        R.eax = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 68d2e0: mov eax, dword ptr [ecx + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d2e3: test eax, eax
        if (R.zf) { pc = 0x68d2ea; continue; } // 68d2e5: je 0x68d2ea
        pc = 0x68d2e7; continue;
      case 0x68d2e7:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68d2e7: mov eax, dword ptr [eax]
        return R.ret(0); // 68d2e9: ret 
      case 0x68d2ea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68d2ea: xor eax, eax
        return R.ret(0); // 68d2ec: ret 
      default: throw new Error(`f_68d2e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
