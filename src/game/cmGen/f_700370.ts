// 0x700370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_700370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x700370;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x700370:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700370: mov al, byte ptr [esp + 4]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 700374: mov byte ptr [ecx + 0x8ea8], al
        return R.ret(1); // 70037a: ret 4
      default: throw new Error(`f_700370: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
