// 0x6f4a40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f4a40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f4a40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f4a40:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4a40: mov al, byte ptr [ecx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4a43: test al, al
        if (R.zf) { pc = 0x6f4a54; continue; } // 6f4a45: je 0x6f4a54
        pc = 0x6f4a47; continue;
      case 0x6f4a47:
        R.eax = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f4a47: mov eax, dword ptr [ecx + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4a4d: mov al, byte ptr [eax + 0xf5f3]
        return R.ret(0); // 6f4a53: ret 
      case 0x6f4a54:
        R.ecx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f4a54: mov ecx, dword ptr [ecx + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4a5a: mov al, byte ptr [ecx + 0xf5bd]
        return R.ret(0); // 6f4a60: ret 
      default: throw new Error(`f_6f4a40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
