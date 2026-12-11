// 0x70def0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70def0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70def0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70def0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70def0: mov al, byte ptr [ecx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70def3: test al, al
        if (!R.zf) { pc = 0x70df03; continue; } // 70def5: jne 0x70df03
        pc = 0x70def7; continue;
      case 0x70def7:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x3, 8); // 70def7: cmp byte ptr [ecx + 0x103], 3
        if (!R.cL) { pc = 0x70df03; continue; } // 70defe: jge 0x70df03
        pc = 0x70df00; continue;
      case 0x70df00:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70df00: mov al, 1
        return R.ret(0); // 70df02: ret 
      case 0x70df03:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70df03: cmp al, 1
        if (!R.zf) { pc = 0x70df13; continue; } // 70df05: jne 0x70df13
        pc = 0x70df07; continue;
      case 0x70df07:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), 0x8, 8); // 70df07: cmp byte ptr [ecx + 0x103], 8
        if (R.cLE) { pc = 0x70df13; continue; } // 70df0e: jle 0x70df13
        pc = 0x70df10; continue;
      case 0x70df10:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70df10: mov al, 1
        return R.ret(0); // 70df12: ret 
      case 0x70df13:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70df13: xor al, al
        return R.ret(0); // 70df15: ret 
      default: throw new Error(`f_70def0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
