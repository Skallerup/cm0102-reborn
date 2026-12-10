// 0x941620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_941620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x941620;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x941620:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 941620: mov ecx, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 941624: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 941627: mov edx, dword ptr [ecx + 0xc]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 94162a: sub eax, edx
        return R.ret(0); // 94162c: ret 
      default: throw new Error(`f_941620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
