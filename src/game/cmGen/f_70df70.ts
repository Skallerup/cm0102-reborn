// 0x70df70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70df70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70df70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70df70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70df70: mov al, byte ptr [ecx + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70df73: cmp al, 1
        if (!R.zf) { pc = 0x70df80; continue; } // 70df75: jne 0x70df80
        pc = 0x70df77; continue;
      case 0x70df77:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x4, 8); // 70df77: cmp byte ptr [ecx + 0x103], 4
        if (R.cL) { pc = 0x70df8d; continue; } // 70df7e: jl 0x70df8d
        pc = 0x70df80; continue;
      case 0x70df80:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70df80: test al, al
        if (!R.zf) { pc = 0x70df90; continue; } // 70df82: jne 0x70df90
        pc = 0x70df84; continue;
      case 0x70df84:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x7, 8); // 70df84: cmp byte ptr [ecx + 0x103], 7
        if (R.cLE) { pc = 0x70df90; continue; } // 70df8b: jle 0x70df90
        pc = 0x70df8d; continue;
      case 0x70df8d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70df8d: mov al, 1
        return R.ret(0); // 70df8f: ret 
      case 0x70df90:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70df90: xor al, al
        return R.ret(0); // 70df92: ret 
      default: throw new Error(`f_70df70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
