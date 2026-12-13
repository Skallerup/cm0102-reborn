// 0x56b700 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56b700(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56b700;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56b700:
        R.push((R.esi >>> 0)); // 56b700: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56b701: mov esi, ecx
        R.push(0x0); // 56b703: push 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56b705: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 56b707: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 56b70a: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 56b70d: push ecx
        R.push((R.edx >>> 0)); // 56b70e: push edx
        R.push(0xffffffff); // 56b70f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 56b711: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x61a80); // 56b713: mov dword ptr [esi + 0x28], 0x61a80
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 56b71a: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 56b71d: mov dword ptr [esi + 0xa3], eax
        R.eax = (0x1) | 0; // 56b723: mov eax, 1
        R.esi = (R.pop()) | 0; // 56b728: pop esi
        return R.ret(0); // 56b729: ret 
      default: throw new Error(`f_56b700: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
