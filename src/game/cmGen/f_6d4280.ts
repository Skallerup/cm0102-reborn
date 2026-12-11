// 0x6d4280 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d4280(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d4280;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d4280:
        R.eax = (R.m.u32(((R.ecx + 0x4792) | 0) >>> 0)) | 0; // 6d4280: mov eax, dword ptr [ecx + 0x4792]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6d4286: xor ecx, ecx
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6d4288: cmp dword ptr [eax], -2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d428b: sete cl
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6d428e: mov al, cl
        return R.ret(0); // 6d4290: ret 
      default: throw new Error(`f_6d4280: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
