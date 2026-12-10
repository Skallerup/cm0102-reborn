// 0x948b90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948b90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948b90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948b90:
        R.eax = (R.m.u32(((0xde43f4) | 0) >>> 0)) | 0; // 948b90: mov eax, dword ptr [0xde43f4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 948b95: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((0xde43f8) | 0) >>> 0)) | 0; // 948b98: mov eax, dword ptr [0xde43f8]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 948b9d: lea ecx, [eax + ecx*4]
        pc = 0x948ba0; continue;
      case 0x948ba0:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 948ba0: cmp eax, ecx
        if (!R.cf) { pc = 0x948bb8; continue; } // 948ba2: jae 0x948bb8
        pc = 0x948ba4; continue;
      case 0x948ba4:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 948ba4: mov edx, dword ptr [esp + 4]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32)) | 0; // 948ba8: sub edx, dword ptr [eax + 0xc]
        R.sub((R.edx >>> 0), 0x100000, 32); // 948bab: cmp edx, 0x100000
        if (R.cf) { pc = 0x948bba; continue; } // 948bb1: jb 0x948bba
        pc = 0x948bb3; continue;
      case 0x948bb3:
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 948bb3: add eax, 0x14
        pc = 0x948ba0; continue; // 948bb6: jmp 0x948ba0
      case 0x948bb8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 948bb8: xor eax, eax
        pc = 0x948bba; continue;
      case 0x948bba:
        return R.ret(0); // 948bba: ret 
      default: throw new Error(`f_948b90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
