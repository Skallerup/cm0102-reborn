// 0x8b4f50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b4f50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b4f50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b4f50:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 8b4f50: movsx eax, byte ptr [esp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b4f55: mov al, byte ptr [eax + ecx + 4]
        return R.ret(1); // 8b4f59: ret 4
      default: throw new Error(`f_8b4f50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
