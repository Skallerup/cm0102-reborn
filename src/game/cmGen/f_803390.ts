// 0x803390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5621f0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_803390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x803390;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x803390:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 803390: mov eax, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 803394: mov edx, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 803398: push eax
        R.push((R.edx >>> 0)); // 803399: push edx
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 80339a: movsx eax, word ptr [ecx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8033a1: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 8033a4: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7fc) | 0) >>> 0)) | 0; // 8033a7: mov ecx, dword ptr [eax + ecx + 0x7fc]
        R.call(0x5621f0, { n: 2, thisEcx: false, calleeClean: true }); // 8033ae: call 0x5621f0
        return R.ret(2); // 8033b3: ret 8
      default: throw new Error(`f_803390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
