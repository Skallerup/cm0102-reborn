// 0x5a96b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 7683a0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a96b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a96b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5a96b0:
        R.push((R.esi >>> 0)); // 5a96b0: push esi
        R.push((R.edi >>> 0)); // 5a96b1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5a96b2: mov edi, dword ptr [esp + 0xc]
        R.esi = ((R.ecx >>> 0)) | 0; // 5a96b6: mov esi, ecx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5a96b8: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a96bb: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5a96bd: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 5a96be: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a96c3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a96c6: test eax, eax
        if (R.zf) { pc = 0x5a96d7; continue; } // 5a96c8: je 0x5a96d7
        pc = 0x5a96ca; continue;
      case 0x5a96ca:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5a96ca: mov edx, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 5a96ce: mov ecx, esi
        R.push((R.edx >>> 0)); // 5a96d0: push edx
        R.push((R.edi >>> 0)); // 5a96d1: push edi
        R.call(0x7683a0, { n: 2, thisEcx: true, calleeClean: true }); // 5a96d2: call 0x7683a0
        pc = 0x5a96d7; continue;
      case 0x5a96d7:
        R.edi = (R.pop()) | 0; // 5a96d7: pop edi
        R.esi = (R.pop()) | 0; // 5a96d8: pop esi
        return R.ret(2); // 5a96d9: ret 8
      default: throw new Error(`f_5a96b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
