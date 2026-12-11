// 0x6e1cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1cd0:
        R.eax = (R.m.u32(((R.ecx + 0x23) | 0) >>> 0)) | 0; // 6e1cd0: mov eax, dword ptr [ecx + 0x23]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6e1cd3: mov edx, dword ptr [esp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1cd7: xor cl, cl
        pc = 0x6e1cd9; continue;
      case 0x6e1cd9:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.edx >>> 0), 32); // 6e1cd9: cmp dword ptr [eax + 0x69], edx
        if (R.zf) { pc = 0x6e1cec; continue; } // 6e1cdc: je 0x6e1cec
        pc = 0x6e1cde; continue;
      case 0x6e1cde:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1cde: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6e1ce0: add eax, 0x1be
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 6e1ce5: cmp cl, 0x14
        if (R.cL) { pc = 0x6e1cd9; continue; } // 6e1ce8: jl 0x6e1cd9
        pc = 0x6e1cea; continue;
      case 0x6e1cea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e1cea: xor eax, eax
        pc = 0x6e1cec; continue;
      case 0x6e1cec:
        return R.ret(1); // 6e1cec: ret 4
      default: throw new Error(`f_6e1cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
