// 0x9469fa – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9469fa(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9469fa;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9469fa:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9469fa: mov eax, dword ptr [esp + 4]
        R.m.w32(((0xad6c30) | 0) >>> 0, (R.eax >>> 0)); // 9469fe: mov dword ptr [0xad6c30], eax
        return R.ret(0); // 946a03: ret 
      default: throw new Error(`f_9469fa: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
