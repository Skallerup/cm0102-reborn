// 0x6bba50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bba50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bba50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bba50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x475a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bba50: mov al, byte ptr [ecx + 0x475a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bba56: test al, al
        if (R.zf) { pc = 0x6bba71; continue; } // 6bba58: je 0x6bba71
        pc = 0x6bba5a; continue;
      case 0x6bba5a:
        R.eax = (R.m.u32(((R.ecx + 0x4761) | 0) >>> 0)) | 0; // 6bba5a: mov eax, dword ptr [ecx + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bba60: test eax, eax
        if (R.zf) { pc = 0x6bba71; continue; } // 6bba62: je 0x6bba71
        pc = 0x6bba64; continue;
      case 0x6bba64:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bba64: mov dl, byte ptr [eax + 0x27]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bba67: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bba69: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bba6b: sete cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6bba6e: mov al, cl
        return R.ret(0); // 6bba70: ret 
      case 0x6bba71:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6bba71: or al, 0xff
        return R.ret(0); // 6bba73: ret 
      default: throw new Error(`f_6bba50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
