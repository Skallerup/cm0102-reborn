// 0x4c15f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c15f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c15f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c15f0:
        R.push((R.esi >>> 0)); // 4c15f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4c15f1: mov esi, ecx
        R.push(0x0); // 4c15f3: push 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c15f5: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 4c15f7: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 4c15fa: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 4c15fd: push ecx
        R.push((R.edx >>> 0)); // 4c15fe: push edx
        R.push(0xffffffff); // 4c15ff: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 4c1601: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x1e8480); // 4c1603: mov dword ptr [esi + 0x28], 0x1e8480
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 4c160a: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 4c160d: mov dword ptr [esi + 0xa3], eax
        R.eax = (0x1) | 0; // 4c1613: mov eax, 1
        R.esi = (R.pop()) | 0; // 4c1618: pop esi
        return R.ret(0); // 4c1619: ret 
      default: throw new Error(`f_4c15f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
