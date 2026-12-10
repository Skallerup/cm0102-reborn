// 0x7a7ed0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a7ed0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a7ed0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7a7ed0:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7a7ed0: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7a7ed3: mov ecx, dword ptr [ecx + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a7ed6: xor edx, edx
        R.push((R.esi >>> 0)); // 7a7ed8: push esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7ed9: test ecx, ecx
        if (R.cLE) { pc = 0x7a7f0e; continue; } // 7a7edb: jle 0x7a7f0e
        pc = 0x7a7edd; continue;
      case 0x7a7edd:
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7a7edd: mov esi, dword ptr [esp + 8]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a7ee1: mov esi, dword ptr [esi]
        pc = 0x7a7ee3; continue;
      case 0x7a7ee3:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 7a7ee3: cmp esi, dword ptr [eax]
        if (R.zf) { pc = 0x7a7ef5; continue; } // 7a7ee5: je 0x7a7ef5
        pc = 0x7a7ee7; continue;
      case 0x7a7ee7:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7a7ee7: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x1a, 32)) | 0; // 7a7ee8: add eax, 0x1a
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a7eeb: cmp edx, ecx
        if (R.cL) { pc = 0x7a7ee3; continue; } // 7a7eed: jl 0x7a7ee3
        pc = 0x7a7eef; continue;
      case 0x7a7eef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a7eef: xor eax, eax
        R.esi = (R.pop()) | 0; // 7a7ef1: pop esi
        return R.ret(2); // 7a7ef2: ret 8
      case 0x7a7ef5:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7a7ef5: mov ecx, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7ef9: test ecx, ecx
        if (R.zf) { pc = 0x7a7f07; continue; } // 7a7efb: je 0x7a7f07
        pc = 0x7a7efd; continue;
      case 0x7a7efd:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x8, 8); // 7a7efd: cmp byte ptr [eax + 0x18], 8
        if (!R.zf) { pc = 0x7a7f0e; continue; } // 7a7f01: jne 0x7a7f0e
        pc = 0x7a7f03; continue;
      case 0x7a7f03:
        R.esi = (R.pop()) | 0; // 7a7f03: pop esi
        return R.ret(2); // 7a7f04: ret 8
      case 0x7a7f07:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7f07: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7a7f0a: test cl, cl
        if (!R.zf) { pc = 0x7a7f10; continue; } // 7a7f0c: jne 0x7a7f10
        pc = 0x7a7f0e; continue;
      case 0x7a7f0e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a7f0e: xor eax, eax
        pc = 0x7a7f10; continue;
      case 0x7a7f10:
        R.esi = (R.pop()) | 0; // 7a7f10: pop esi
        return R.ret(2); // 7a7f11: ret 8
      default: throw new Error(`f_7a7ed0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
