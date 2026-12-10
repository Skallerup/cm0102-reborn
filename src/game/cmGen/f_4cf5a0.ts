// 0x4cf5a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cf5a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cf5a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cf5a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4cf5a0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf5a4: test eax, eax
        if (!R.zf) { pc = 0x4cf5ab; continue; } // 4cf5a6: jne 0x4cf5ab
        pc = 0x4cf5a8; continue;
      case 0x4cf5a8:
        return R.ret(1); // 4cf5a8: ret 4
      case 0x4cf5ab:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cf5ab: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cf5ad: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4cf5b3: cmp eax, edx
        if (R.cL) { pc = 0x4cf5bc; continue; } // 4cf5b5: jl 0x4cf5bc
        pc = 0x4cf5b7; continue;
      case 0x4cf5b7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf5b7: xor eax, eax
        return R.ret(1); // 4cf5b9: ret 4
      case 0x4cf5bc:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf5bc: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cf5bf: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf5c2: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf5c4: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4cf5c9: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf5cc: test eax, eax
        if (!R.cL) { pc = 0x4cf5d5; continue; } // 4cf5ce: jge 0x4cf5d5
        pc = 0x4cf5d0; continue;
      case 0x4cf5d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf5d0: xor eax, eax
        return R.ret(1); // 4cf5d2: ret 4
      case 0x4cf5d5:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cf5d5: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf5d7: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cf5da: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4cf5dd: add eax, edx
        return R.ret(1); // 4cf5df: ret 4
      default: throw new Error(`f_4cf5a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
