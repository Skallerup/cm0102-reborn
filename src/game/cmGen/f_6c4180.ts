// 0x6c4180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4180;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4180:
        R.sub(R.m.u8(((R.esp + 0x4) | 0) >>> 0), 0x1, 8); // 6c4180: cmp byte ptr [esp + 4], 1
        if (!R.zf) { pc = 0x6c4196; continue; } // 6c4185: jne 0x6c4196
        pc = 0x6c4187; continue;
      case 0x6c4187:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4187: mov al, byte ptr [ecx + 0x8eb0]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c418d: mov cl, byte ptr [esp + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c4191: sub eax, ecx
        return R.ret(2); // 6c4193: ret 8
      case 0x6c4196:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4196: mov dl, byte ptr [ecx + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c419c: mov al, byte ptr [esp + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c41a0: sub eax, edx
        return R.ret(2); // 6c41a2: ret 8
      default: throw new Error(`f_6c4180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
