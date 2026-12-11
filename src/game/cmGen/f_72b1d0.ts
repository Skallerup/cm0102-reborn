// 0x72b1d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 72b240=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_72b1d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x72b1d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x72b1d0:
        R.push((R.esi >>> 0)); // 72b1d0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 72b1d1: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 72b1d3: mov ecx, dword ptr [esp + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 72b1d7: xor eax, eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 72b1d9: cmp ecx, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 72b1db: mov dword ptr [esi + 0xc], eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 72b1de: mov dword ptr [esi + 0x10], eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 72b1e1: mov dword ptr [esi + 0x14], eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 72b1e4: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 72b1e6: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 72b1e9: mov dword ptr [esi + 8], eax
        if (R.zf) { pc = 0x72b1f6; continue; } // 72b1ec: je 0x72b1f6
        pc = 0x72b1ee; continue;
      case 0x72b1ee:
        R.push((R.ecx >>> 0)); // 72b1ee: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 72b1ef: mov ecx, esi
        R.call(0x72b240, { n: 1, thisEcx: true, calleeClean: true }); // 72b1f1: call 0x72b240
        pc = 0x72b1f6; continue;
      case 0x72b1f6:
        R.eax = ((R.esi >>> 0)) | 0; // 72b1f6: mov eax, esi
        R.esi = (R.pop()) | 0; // 72b1f8: pop esi
        return R.ret(1); // 72b1f9: ret 4
      default: throw new Error(`f_72b1d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
