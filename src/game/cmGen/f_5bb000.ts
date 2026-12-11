// 0x5bb000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5bb000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5bb000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5bb000:
        R.push((R.esi >>> 0)); // 5bb000: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5bb001: mov esi, ecx
        R.push(0x0); // 5bb003: push 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5bb005: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 5bb007: lea ecx, [esi + 0x3a]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 5bb00a: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 5bb00d: push ecx
        R.push((R.edx >>> 0)); // 5bb00e: push edx
        R.push(0xffffffff); // 5bb00f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 5bb011: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0xf4240); // 5bb013: mov dword ptr [esi + 0x28], 0xf4240
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 5bb01a: call dword ptr [eax + 0x3c]
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 5bb01d: mov dword ptr [esi + 0xa3], eax
        R.eax = (0x1) | 0; // 5bb023: mov eax, 1
        R.esi = (R.pop()) | 0; // 5bb028: pop esi
        return R.ret(0); // 5bb029: ret 
      default: throw new Error(`f_5bb000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
