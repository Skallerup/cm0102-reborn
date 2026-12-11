// 0x7683a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 767ee0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7683a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7683a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7683a0:
        R.ecx = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 7683a0: mov ecx, dword ptr [ecx + 0xa]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7683a3: test ecx, ecx
        if (R.zf) { pc = 0x7683b6; continue; } // 7683a5: je 0x7683b6
        pc = 0x7683a7; continue;
      case 0x7683a7:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7683a7: mov eax, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7683ab: mov edx, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 7683af: push eax
        R.push((R.edx >>> 0)); // 7683b0: push edx
        R.call(0x767ee0, { n: 2, thisEcx: true, calleeClean: true }); // 7683b1: call 0x767ee0
        pc = 0x7683b6; continue;
      case 0x7683b6:
        return R.ret(2); // 7683b6: ret 8
      default: throw new Error(`f_7683a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
