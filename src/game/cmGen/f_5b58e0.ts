// 0x5b58e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b58e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b58e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b58e0:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 5b58e0: movsx eax, byte ptr [esp + 4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x5bf) | 0) >>> 0)) | 0; // 5b58e5: mov eax, dword ptr [ecx + eax*4 + 0x5bf]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5b58ec: cmp eax, -1
        if (R.cLE) { pc = 0x5b5905; continue; } // 5b58ef: jle 0x5b5905
        pc = 0x5b58f1; continue;
      case 0x5b58f1:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5b58f1: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5b58f4: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5b58f7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5b58fa: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 5b58ff: lea eax, [eax + edx*2]
        return R.ret(1); // 5b5902: ret 4
      case 0x5b5905:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b5905: xor eax, eax
        return R.ret(1); // 5b5907: ret 4
      default: throw new Error(`f_5b58e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
