// 0x7293c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7293c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7293c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7293c0:
        R.push((R.esi >>> 0)); // 7293c0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7293c1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7293c3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7293c5: test eax, eax
        if (R.zf) { pc = 0x7293df; continue; } // 7293c7: je 0x7293df
        pc = 0x7293c9; continue;
      case 0x7293c9:
        R.push((R.eax >>> 0)); // 7293c9: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7293ca: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7293cf: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 7293d2: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 7293d8: mov dword ptr [esi + 4], 0
        pc = 0x7293df; continue;
      case 0x7293df:
        R.esi = (R.pop()) | 0; // 7293df: pop esi
        return R.ret(0); // 7293e0: ret 
      default: throw new Error(`f_7293c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
