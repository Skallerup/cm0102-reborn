// 0x934440 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934440(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934440;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934440:
        R.sub(R.m.u16(((R.esp + 0xc) | 0) >>> 0), 0x0, 16); // 934440: cmp word ptr [esp + 0xc], 0
        if (R.zf) { pc = 0x93445f; continue; } // 934446: je 0x93445f
        pc = 0x934448; continue;
      case 0x934448:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 934448: mov eax, dword ptr [esp + 8]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93444c: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 934450: mov eax, dword ptr [eax + 0x18]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 934453: mov edx, dword ptr [eax + ecx*4]
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 934456: add edx, 0x20
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 934459: and edx, 0xffffffc0
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 93445c: mov dword ptr [eax + ecx*4], edx
        pc = 0x93445f; continue;
      case 0x93445f:
        return R.ret(0); // 93445f: ret 
      default: throw new Error(`f_934440: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
