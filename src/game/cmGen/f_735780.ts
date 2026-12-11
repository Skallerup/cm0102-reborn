// 0x735780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_735780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x735780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x735780:
        R.push((R.esi >>> 0)); // 735780: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 735781: mov esi, dword ptr [ecx + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 735784: xor edx, edx
        R.push((R.edi >>> 0)); // 735786: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 735787: test esi, esi
        if (R.cLE) { pc = 0x7357a8; continue; } // 735789: jle 0x7357a8
        pc = 0x73578b; continue;
      case 0x73578b:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 73578b: mov eax, dword ptr [esp + 0xc]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73578f: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 735791: mov eax, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 735793: add eax, 0x10
        pc = 0x735796; continue;
      case 0x735796:
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 735796: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 0x7357a0; continue; } // 735799: jne 0x7357a0
        pc = 0x73579b; continue;
      case 0x73579b:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 73579b: cmp byte ptr [eax], 2
        if (R.zf) { pc = 0x7357af; continue; } // 73579e: je 0x7357af
        pc = 0x7357a0; continue;
      case 0x7357a0:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7357a0: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 7357a1: add eax, 0x17
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7357a4: cmp edx, esi
        if (R.cL) { pc = 0x735796; continue; } // 7357a6: jl 0x735796
        pc = 0x7357a8; continue;
      case 0x7357a8:
        R.edi = (R.pop()) | 0; // 7357a8: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7357a9: xor eax, eax
        R.esi = (R.pop()) | 0; // 7357ab: pop esi
        return R.ret(1); // 7357ac: ret 4
      case 0x7357af:
        R.edi = (R.pop()) | 0; // 7357af: pop edi
        R.eax = (0x1) | 0; // 7357b0: mov eax, 1
        R.esi = (R.pop()) | 0; // 7357b5: pop esi
        return R.ret(1); // 7357b6: ret 4
      default: throw new Error(`f_735780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
