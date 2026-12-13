// 0x571650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_571650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x571650;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x571650:
        R.push((R.esi >>> 0)); // 571650: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 571651: mov esi, ecx
        R.push(0x0); // 571653: push 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 571655: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 571657: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 57165a: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 57165d: push ecx
        R.push((R.edx >>> 0)); // 57165e: push edx
        R.push(0xffffffff); // 57165f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 571661: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x493e0); // 571663: mov dword ptr [esi + 0x28], 0x493e0
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 57166a: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 57166d: mov dword ptr [esi + 0xa3], eax
        R.eax = (0x1) | 0; // 571673: mov eax, 1
        R.esi = (R.pop()) | 0; // 571678: pop esi
        return R.ret(0); // 571679: ret 
      default: throw new Error(`f_571650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
