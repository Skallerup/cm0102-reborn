// 0x4ae590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ae660=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ae590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ae590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ae590:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4ae590: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 4ae594: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4ae595: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae597: test eax, eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 4ae599: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 4ae59f: mov dword ptr [esi + 4], 0
        if (R.zf) { pc = 0x4ae5ae; continue; } // 4ae5a6: je 0x4ae5ae
        pc = 0x4ae5a8; continue;
      case 0x4ae5a8:
        R.push((R.eax >>> 0)); // 4ae5a8: push eax
        R.call(0x4ae660, { n: 1, thisEcx: true, calleeClean: true }); // 4ae5a9: call 0x4ae660
        pc = 0x4ae5ae; continue;
      case 0x4ae5ae:
        R.eax = ((R.esi >>> 0)) | 0; // 4ae5ae: mov eax, esi
        R.esi = (R.pop()) | 0; // 4ae5b0: pop esi
        return R.ret(1); // 4ae5b1: ret 4
      default: throw new Error(`f_4ae590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
