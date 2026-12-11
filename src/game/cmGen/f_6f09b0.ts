// 0x6f09b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f09b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f09b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f09b0:
        R.eax = (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f09b0: movsx eax, byte ptr [ecx + 0x103]
        R.edx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f09b7: movsx edx, byte ptr [esp + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f09bc: sub eax, edx
        R.push((R.esi >>> 0)); // 6f09be: push esi
        R.edx = R.eax < 0 ? -1 : 0; // 6f09bf: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f09c0: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f09c2: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f09c4: movsx eax, al
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 6f09c7: lea esi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f09ca: movsx eax, byte ptr [ecx + 0x102]
        R.ecx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f09d1: movsx ecx, byte ptr [esp + 8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f09d6: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f09d8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f09d9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f09db: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f09dd: movsx edx, al
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6f09e0: add esi, edx
        R.fpush(R.f32(((R.esi * 4 + 0xa15e44) | 0))); // 6f09e2: fld dword ptr [esi*4 + 0xa15e44]
        R.esi = (R.pop()) | 0; // 6f09e9: pop esi
        return R.ret(2); // 6f09ea: ret 8
      default: throw new Error(`f_6f09b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
