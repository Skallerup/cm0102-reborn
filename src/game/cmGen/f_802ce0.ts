// 0x802ce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_802ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x802ce0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x802ce0:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 802ce0: movsx eax, word ptr [ecx + 0x382a]
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 802ce7: movsx edx, byte ptr [esp + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 802cec: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 802cef: lea eax, [edx + eax*2]
        R.m.w32(((R.ecx + R.eax * 4 + 0x26250a) | 0) >>> 0, 0x0); // 802cf2: mov dword ptr [ecx + eax*4 + 0x26250a], 0
        return R.ret(1); // 802cfd: ret 4
      default: throw new Error(`f_802ce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
