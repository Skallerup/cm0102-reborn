// 0x4ab5d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448170=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ab5d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ab5d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ab5d0:
        R.push((R.esi >>> 0)); // 4ab5d0: push esi
        R.push((R.edi >>> 0)); // 4ab5d1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4ab5d2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 4ab5d6: mov esi, ecx
        R.push((R.edi >>> 0)); // 4ab5d8: push edi
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4ab5d9: call 0x448170
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4ab5de: mov eax, dword ptr [edi + 0x14]
        R.edi = (R.pop()) | 0; // 4ab5e1: pop edi
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4ab5e2: mov dword ptr [esi + 0x14], eax
        R.eax = ((R.esi >>> 0)) | 0; // 4ab5e5: mov eax, esi
        R.esi = (R.pop()) | 0; // 4ab5e7: pop esi
        return R.ret(1); // 4ab5e8: ret 4
      default: throw new Error(`f_4ab5d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
