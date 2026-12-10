// 0x8676d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8676d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8676d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8676d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8676d0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 8676d4: mov edx, dword ptr [ecx + 0x40]
        R.eax = (~(R.eax >>> 0)) | 0; // 8676d7: not eax
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 8676d9: and edx, eax
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 8676db: mov dword ptr [ecx + 0x40], edx
        return R.ret(1); // 8676de: ret 4
      default: throw new Error(`f_8676d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
