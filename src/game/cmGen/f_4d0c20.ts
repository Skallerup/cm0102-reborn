// 0x4d0c20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4d0c20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4d0c20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4d0c20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4d0c20: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0c24: test eax, eax
        if (R.zf) { pc = 0x4d0c54; continue; } // 4d0c26: je 0x4d0c54
        pc = 0x4d0c28; continue;
      case 0x4d0c28:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4d0c28: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4d0c2a: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4d0c30: cmp eax, edx
        if (!R.cL) { pc = 0x4d0c54; continue; } // 4d0c32: jge 0x4d0c54
        pc = 0x4d0c34; continue;
      case 0x4d0c34:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0c34: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d0c37: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0c3a: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4d0c3c: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4d0c41: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0c44: test eax, eax
        if (R.cL) { pc = 0x4d0c54; continue; } // 4d0c46: jl 0x4d0c54
        pc = 0x4d0c48; continue;
      case 0x4d0c48:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4d0c48: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4d0c4a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4d0c4d: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4d0c50: add eax, edx
        if (!R.zf) { pc = 0x4d0c59; continue; } // 4d0c52: jne 0x4d0c59
        pc = 0x4d0c54; continue;
      case 0x4d0c54:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d0c54: xor eax, eax
        return R.ret(1); // 4d0c56: ret 4
      case 0x4d0c59:
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 4d0c59: mov eax, dword ptr [eax + 0xc]
        return R.ret(1); // 4d0c5c: ret 4
      default: throw new Error(`f_4d0c20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
