// 0x70dfa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70dfa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70dfa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70dfa0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70dfa0: mov al, byte ptr [ecx + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 70dfa3: mov dl, 6
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70dfa5: cmp al, 1
        if (!R.zf) { pc = 0x70dfb5; continue; } // 70dfa7: jne 0x70dfb5
        pc = 0x70dfa9; continue;
      case 0x70dfa9:
        R.push((R.ebx >>> 0)); // 70dfa9: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70dfaa: mov bl, byte ptr [ecx + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 70dfb0: cmp bl, dl
        R.ebx = (R.pop()) | 0; // 70dfb2: pop ebx
        if (!R.cL) { pc = 0x70dfc1; continue; } // 70dfb3: jge 0x70dfc1
        pc = 0x70dfb5; continue;
      case 0x70dfb5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70dfb5: test al, al
        if (!R.zf) { pc = 0x70dfc4; continue; } // 70dfb7: jne 0x70dfc4
        pc = 0x70dfb9; continue;
      case 0x70dfb9:
        R.sub(R.m.u8(((R.ecx + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 70dfb9: cmp byte ptr [ecx + 0x103], dl
        if (!R.cL) { pc = 0x70dfc4; continue; } // 70dfbf: jge 0x70dfc4
        pc = 0x70dfc1; continue;
      case 0x70dfc1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70dfc1: mov al, 1
        return R.ret(0); // 70dfc3: ret 
      case 0x70dfc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70dfc4: xor al, al
        return R.ret(0); // 70dfc6: ret 
      default: throw new Error(`f_70dfa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
