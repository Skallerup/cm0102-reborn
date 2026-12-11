// 0x768290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_768290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x768290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x768290:
        R.eax = ((R.ecx >>> 0)) | 0; // 768290: mov eax, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 768292: xor ecx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, 0x96da10); // 768294: mov dword ptr [eax], 0x96da10
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 76829a: mov dword ptr [eax + 4], ecx
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 76829d: mov word ptr [eax + 8], cx
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7682a1: mov dword ptr [eax + 0xa], ecx
        return R.ret(0); // 7682a4: ret 
      default: throw new Error(`f_768290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
