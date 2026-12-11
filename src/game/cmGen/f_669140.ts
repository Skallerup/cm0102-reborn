// 0x669140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x669140:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 669140: xor dl, dl
        R.push((R.ebx >>> 0)); // 669142: push ebx
        R.m.w8(((0xb64738) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 669143: mov byte ptr [0xb64738], dl
        R.eax = (0xb63d74) | 0; // 669149: mov eax, 0xb63d74
        pc = 0x66914e; continue;
      case 0x66914e:
        R.ecx = (R.m.u32(((R.eax + -0x14) | 0) >>> 0)) | 0; // 66914e: mov ecx, dword ptr [eax - 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 669151: test ecx, ecx
        if (R.zf) { pc = 0x66915f; continue; } // 669153: je 0x66915f
        pc = 0x669155; continue;
      case 0x669155:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 669155: mov bl, byte ptr [ecx + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 66915b: test bl, bl
        if (R.zf) { pc = 0x669169; continue; } // 66915d: je 0x669169
        pc = 0x66915f; continue;
      case 0x66915f:
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 66915f: mov byte ptr [eax], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 669161: inc dl
        R.m.w8(((0xb64738) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 669163: mov byte ptr [0xb64738], dl
        pc = 0x669169; continue;
      case 0x669169:
        R.eax = (R.add((R.eax >>> 0), 0x48, 32)) | 0; // 669169: add eax, 0x48
        R.sub((R.eax >>> 0), 0xb6474c, 32); // 66916c: cmp eax, 0xb6474c
        if (R.cL) { pc = 0x66914e; continue; } // 669171: jl 0x66914e
        pc = 0x669173; continue;
      case 0x669173:
        R.eax = (0x1) | 0; // 669173: mov eax, 1
        R.ebx = (R.pop()) | 0; // 669178: pop ebx
        return R.ret(0); // 669179: ret 
      default: throw new Error(`f_669140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
