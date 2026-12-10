// 0x84caf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84caf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84caf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84caf0:
        R.push((R.esi >>> 0)); // 84caf0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 84caf1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 84caf3: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84caf6: test eax, eax
        if (R.zf) { pc = 0x84cb00; continue; } // 84caf8: je 0x84cb00
        pc = 0x84cafa; continue;
      case 0x84cafa:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cafa: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 84cafc: push eax
        R.callInd(R.m.u32(((R.ecx + 0x8) | 0) >>> 0)); // 84cafd: call dword ptr [ecx + 8]
        pc = 0x84cb00; continue;
      case 0x84cb00:
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x0); // 84cb00: mov dword ptr [esi + 0x28], 0
        R.esi = (R.pop()) | 0; // 84cb07: pop esi
        return R.ret(0); // 84cb08: ret 
      default: throw new Error(`f_84caf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
