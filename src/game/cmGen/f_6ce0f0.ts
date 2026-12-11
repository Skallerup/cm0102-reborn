// 0x6ce0f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ce0f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ce0f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ce0f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce0f0: mov dl, byte ptr [esp + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ce0f4: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ce0f6: cmp dl, al
        if (!R.zf) { pc = 0x6ce103; continue; } // 6ce0f8: jne 0x6ce103
        pc = 0x6ce0fa; continue;
      case 0x6ce0fa:
        R.m.w32(((R.ecx + 0xf59e) | 0) >>> 0, (R.eax >>> 0)); // 6ce0fa: mov dword ptr [ecx + 0xf59e], eax
        return R.ret(1); // 6ce100: ret 4
      case 0x6ce103:
        R.m.w32(((R.ecx + 0xf5a2) | 0) >>> 0, (R.eax >>> 0)); // 6ce103: mov dword ptr [ecx + 0xf5a2], eax
        return R.ret(1); // 6ce109: ret 4
      default: throw new Error(`f_6ce0f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
