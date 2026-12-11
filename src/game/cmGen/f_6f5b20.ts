// 0x6f5b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f5b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f5b20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f5b20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b20: mov al, byte ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5b24: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b26: mov al, byte ptr [ecx + 0x102]
        if (!R.zf) { pc = 0x6f5b4e; continue; } // 6f5b2c: jne 0x6f5b4e
        pc = 0x6f5b2e; continue;
      case 0x6f5b2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5b2e: cmp al, 2
        if (R.cL) { pc = 0x6f5b6d; continue; } // 6f5b30: jl 0x6f5b6d
        pc = 0x6f5b32; continue;
      case 0x6f5b32:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5b32: cmp al, 6
        if (!R.cLE) { pc = 0x6f5b6d; continue; } // 6f5b34: jg 0x6f5b6d
        pc = 0x6f5b36; continue;
      case 0x6f5b36:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b36: mov cl, byte ptr [ecx + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6f5b3c: cmp cl, 0xa
        if (R.cL) { pc = 0x6f5b6d; continue; } // 6f5b3f: jl 0x6f5b6d
        pc = 0x6f5b41; continue;
      case 0x6f5b41:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6f5b41: cmp cl, 0xb
        if (!R.cLE) { pc = 0x6f5b6d; continue; } // 6f5b44: jg 0x6f5b6d
        pc = 0x6f5b46; continue;
      case 0x6f5b46:
        R.eax = (0x1) | 0; // 6f5b46: mov eax, 1
        return R.ret(1); // 6f5b4b: ret 4
      case 0x6f5b4e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5b4e: cmp al, 2
        if (R.cL) { pc = 0x6f5b6d; continue; } // 6f5b50: jl 0x6f5b6d
        pc = 0x6f5b52; continue;
      case 0x6f5b52:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5b52: cmp al, 6
        if (!R.cLE) { pc = 0x6f5b6d; continue; } // 6f5b54: jg 0x6f5b6d
        pc = 0x6f5b56; continue;
      case 0x6f5b56:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b56: mov cl, byte ptr [ecx + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f5b5c: test cl, cl
        if (R.cL) { pc = 0x6f5b6d; continue; } // 6f5b5e: jl 0x6f5b6d
        pc = 0x6f5b60; continue;
      case 0x6f5b60:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f5b60: cmp cl, 1
        if (!R.cLE) { pc = 0x6f5b6d; continue; } // 6f5b63: jg 0x6f5b6d
        pc = 0x6f5b65; continue;
      case 0x6f5b65:
        R.eax = (0x1) | 0; // 6f5b65: mov eax, 1
        return R.ret(1); // 6f5b6a: ret 4
      case 0x6f5b6d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f5b6d: xor eax, eax
        return R.ret(1); // 6f5b6f: ret 4
      default: throw new Error(`f_6f5b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
