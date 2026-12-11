// 0x803d50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803d50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803d50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x803d50:
        R.push((R.esi >>> 0)); // 803d50: push esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 803d51: xor eax, eax
        R.push((R.edi >>> 0)); // 803d53: push edi
        R.ecx = (R.add((R.ecx >>> 0), 0x7e6, 32)) | 0; // 803d54: add ecx, 0x7e6
        R.esi = (0x10) | 0; // 803d5a: mov esi, 0x10
        pc = 0x803d5f; continue;
      case 0x803d5f:
        R.edx = (0x10) | 0; // 803d5f: mov edx, 0x10
        pc = 0x803d64; continue;
      case 0x803d64:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 803d64: mov di, word ptr [ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x30, 32)) | 0; // 803d67: add ecx, 0x30
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 803d6a: add eax, edi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 803d6c: dec edx
        if (!R.zf) { pc = 0x803d64; continue; } // 803d6d: jne 0x803d64
        pc = 0x803d6f; continue;
      case 0x803d6f:
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 803d6f: dec esi
        if (!R.zf) { pc = 0x803d5f; continue; } // 803d70: jne 0x803d5f
        pc = 0x803d72; continue;
      case 0x803d72:
        R.edi = (R.pop()) | 0; // 803d72: pop edi
        R.esi = (R.pop()) | 0; // 803d73: pop esi
        return R.ret(0); // 803d74: ret 
      default: throw new Error(`f_803d50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
