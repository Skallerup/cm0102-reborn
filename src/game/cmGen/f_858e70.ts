// 0x858e70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_858e70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x858e70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x858e70:
        R.push((R.esi >>> 0)); // 858e70: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 858e71: mov esi, ecx
        R.push(0x0); // 858e73: push 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 858e75: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 858e77: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 858e7a: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 858e7d: push ecx
        R.push((R.edx >>> 0)); // 858e7e: push edx
        R.push(0xffffffff); // 858e7f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 858e81: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 858e83: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 858e86: mov dword ptr [esi + 0xa3], eax
        R.eax = (0x1) | 0; // 858e8c: mov eax, 1
        R.esi = (R.pop()) | 0; // 858e91: pop esi
        return R.ret(0); // 858e92: ret 
      default: throw new Error(`f_858e70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
