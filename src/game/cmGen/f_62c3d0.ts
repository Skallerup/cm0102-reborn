// 0x62c3d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62c3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62c3d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62c3d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 62c3d0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62c3d4: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62c3da: cmp eax, edx
        if (R.cL) { pc = 0x62c3e3; continue; } // 62c3dc: jl 0x62c3e3
        pc = 0x62c3de; continue;
      case 0x62c3de:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 62c3de: xor eax, eax
        return R.ret(1); // 62c3e0: ret 4
      case 0x62c3e3:
        R.edx = ((R.eax >>> 0)) | 0; // 62c3e3: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62c3e5: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62c3e8: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 62c3ea: mov eax, dword ptr [ecx]
        R.eax = (((R.m.u16(((R.edx + R.eax + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 62c3ec: movsx eax, word ptr [edx + eax + 0xc]
        return R.ret(1); // 62c3f1: ret 4
      default: throw new Error(`f_62c3d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
