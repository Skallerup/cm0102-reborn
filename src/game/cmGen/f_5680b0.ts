// 0x5680b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5680b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5680b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5680b0:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5680b0: movsx eax, word ptr [ecx + 0x382a]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5680b7: mov dx, word ptr [esp + 4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5680bc: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5680bf: shl eax, 8
        R.m.w16(((R.eax + R.ecx + 0x7f6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5680c2: mov word ptr [eax + ecx + 0x7f6], dx
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5680ca: mov edx, dword ptr [esp + 8]
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5680ce: movsx eax, word ptr [ecx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5680d5: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5680d8: shl eax, 8
        R.m.w32(((R.eax + R.ecx + 0x7f8) | 0) >>> 0, (R.edx >>> 0)); // 5680db: mov dword ptr [eax + ecx + 0x7f8], edx
        return R.ret(2); // 5680e2: ret 8
      default: throw new Error(`f_5680b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
