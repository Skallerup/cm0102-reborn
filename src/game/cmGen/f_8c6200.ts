// 0x8c6200 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6200(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6200;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c6200:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8c6200: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 8c6204: mov edx, dword ptr [ecx + 0x10]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8c6207: cmp eax, edx
        if (!R.cL) { pc = 0x8c6214; continue; } // 8c6209: jge 0x8c6214
        pc = 0x8c620b; continue;
      case 0x8c620b:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c620b: mov ecx, dword ptr [ecx + 0xc]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 8c620e: lea eax, [ecx + eax*4]
        return R.ret(1); // 8c6211: ret 4
      case 0x8c6214:
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c6214: mov eax, dword ptr [ecx + 0xc]
        return R.ret(1); // 8c6217: ret 4
      default: throw new Error(`f_8c6200: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
