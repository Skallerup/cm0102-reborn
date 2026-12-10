// 0x735840 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_735840(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x735840;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x735840:
        R.push((R.esi >>> 0)); // 735840: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 735841: mov esi, dword ptr [ecx + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 735844: xor edx, edx
        R.push((R.edi >>> 0)); // 735846: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 735847: test esi, esi
        if (R.cLE) { pc = 0x735862; continue; } // 735849: jle 0x735862
        pc = 0x73584b; continue;
      case 0x73584b:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 73584b: mov eax, dword ptr [esp + 0xc]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 73584f: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 735851: mov eax, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 735853: add eax, 8
        pc = 0x735856; continue;
      case 0x735856:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 735856: cmp dword ptr [eax], edi
        if (R.zf) { pc = 0x735869; continue; } // 735858: je 0x735869
        pc = 0x73585a; continue;
      case 0x73585a:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 73585a: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 73585b: add eax, 0x17
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 73585e: cmp edx, esi
        if (R.cL) { pc = 0x735856; continue; } // 735860: jl 0x735856
        pc = 0x735862; continue;
      case 0x735862:
        R.edi = (R.pop()) | 0; // 735862: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 735863: xor al, al
        R.esi = (R.pop()) | 0; // 735865: pop esi
        return R.ret(1); // 735866: ret 4
      case 0x735869:
        R.edi = (R.pop()) | 0; // 735869: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 73586a: mov al, 1
        R.esi = (R.pop()) | 0; // 73586c: pop esi
        return R.ret(1); // 73586d: ret 4
      default: throw new Error(`f_735840: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
