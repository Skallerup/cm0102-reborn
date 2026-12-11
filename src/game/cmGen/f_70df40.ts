// 0x70df40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70df40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70df40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70df40:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70df40: mov al, byte ptr [ecx + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70df43: cmp al, 1
        if (!R.zf) { pc = 0x70df50; continue; } // 70df45: jne 0x70df50
        pc = 0x70df47; continue;
      case 0x70df47:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x3, 8); // 70df47: cmp byte ptr [ecx + 0x103], 3
        if (R.cL) { pc = 0x70df5d; continue; } // 70df4e: jl 0x70df5d
        pc = 0x70df50; continue;
      case 0x70df50:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70df50: test al, al
        if (!R.zf) { pc = 0x70df60; continue; } // 70df52: jne 0x70df60
        pc = 0x70df54; continue;
      case 0x70df54:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x8, 8); // 70df54: cmp byte ptr [ecx + 0x103], 8
        if (R.cLE) { pc = 0x70df60; continue; } // 70df5b: jle 0x70df60
        pc = 0x70df5d; continue;
      case 0x70df5d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70df5d: mov al, 1
        return R.ret(0); // 70df5f: ret 
      case 0x70df60:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70df60: xor al, al
        return R.ret(0); // 70df62: ret 
      default: throw new Error(`f_70df40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
