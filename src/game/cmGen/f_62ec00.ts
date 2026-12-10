// 0x62ec00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62ec00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62ec00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62ec00:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 62ec00: movsx eax, byte ptr [esp + 4]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62ec05: lea ecx, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx * 4 + 0x9e7ad9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62ec08: mov al, byte ptr [eax + ecx*4 + 0x9e7ad9]
        return R.ret(1); // 62ec0f: ret 4
      default: throw new Error(`f_62ec00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
