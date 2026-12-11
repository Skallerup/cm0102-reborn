// 0x5cbdd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cbdd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cbdd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5cbdd0:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cbdd0: movsx ax, byte ptr [ecx]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5cbdd4: mov edx, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 5cbdd8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5cbdd9: mov al, byte ptr [ecx + 2]
        R.push((R.edx >>> 0)); // 5cbddc: push edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5cbddd: movsx dx, byte ptr [ecx + 1]
        R.push((R.eax >>> 0)); // 5cbde2: push eax
        R.push((R.edx >>> 0)); // 5cbde3: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 5cbde4: add ecx, 3
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5cbde7: call 0x54a130
        return R.ret(1); // 5cbdec: ret 4
      default: throw new Error(`f_5cbdd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
