// 0x55f290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f290:
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 55f290: mov edx, dword ptr [0xae2918]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 55f296: test edx, edx
        if (R.zf) { pc = 0x55f2bd; continue; } // 55f298: je 0x55f2bd
        pc = 0x55f29a; continue;
      case 0x55f29a:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 55f29a: mov ecx, dword ptr [esp + 4]
        R.eax = ((R.ecx >>> 0)) | 0; // 55f29e: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55f2a0: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f2a3: add eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 55f2a5: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 55f2a8: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 55f2ab: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55f2ae: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f2b1: add eax, ecx
        R.m.w16(((R.edx + R.eax * 2 + 0x74040) | 0) >>> 0, 0x0); // 55f2b3: mov word ptr [edx + eax*2 + 0x74040], 0
        pc = 0x55f2bd; continue;
      case 0x55f2bd:
        return R.ret(1); // 55f2bd: ret 4
      default: throw new Error(`f_55f290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
