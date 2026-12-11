// 0x714c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_714c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x714c60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x714c60:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714c60: mov dl, byte ptr [ecx + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 714c66: xor al, al
        R.push((R.esi >>> 0)); // 714c68: push esi
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 714c69: test dl, dl
        R.push((R.edi >>> 0)); // 714c6b: push edi
        if (R.cLE) { pc = 0x714c84; continue; } // 714c6c: jle 0x714c84
        pc = 0x714c6e; continue;
      case 0x714c6e:
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 714c6e: mov esi, dword ptr [esp + 0xc]
        pc = 0x714c72; continue;
      case 0x714c72:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714c72: movsx edi, al
        R.sub(R.m.u32(((R.ecx + R.edi * 4 + 0x1ae) | 0) >>> 0), (R.esi >>> 0), 32); // 714c75: cmp dword ptr [ecx + edi*4 + 0x1ae], esi
        if (R.zf) { pc = 0x714c8b; continue; } // 714c7c: je 0x714c8b
        pc = 0x714c7e; continue;
      case 0x714c7e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 714c7e: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 714c80: cmp al, dl
        if (R.cL) { pc = 0x714c72; continue; } // 714c82: jl 0x714c72
        pc = 0x714c84; continue;
      case 0x714c84:
        R.edi = (R.pop()) | 0; // 714c84: pop edi
        R.esi = (R.pop()) | 0; // 714c85: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 714c86: xor al, al
        return R.ret(1); // 714c88: ret 4
      case 0x714c8b:
        R.edi = (R.pop()) | 0; // 714c8b: pop edi
        R.esi = (R.pop()) | 0; // 714c8c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 714c8d: mov al, 1
        return R.ret(1); // 714c8f: ret 4
      default: throw new Error(`f_714c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
