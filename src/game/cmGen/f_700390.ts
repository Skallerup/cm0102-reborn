// 0x700390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_700390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x700390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x700390:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 700390: mov al, byte ptr [esp + 4]
        R.m.w8(((R.ecx + 0x8eaa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 700394: mov byte ptr [ecx + 0x8eaa], al
        return R.ret(1); // 70039a: ret 4
      default: throw new Error(`f_700390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
