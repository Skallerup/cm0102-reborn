// 0x76d7b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d7b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d7b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76d7b0:
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 76d7b0: movsx eax, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 76d7b5: push esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76d7b6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76d7b9: mov eax, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76d7bd: mov eax, dword ptr [eax]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76d7bf: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 76d7c2: lea eax, [eax + esi*2]
        R.esi = (R.pop()) | 0; // 76d7c5: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76d7c6: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 76d7c9: shl eax, 1
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 76d7cb: lea edx, [eax + edx*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 76d7ce: mov eax, dword ptr [ecx + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d7d1: mov al, byte ptr [edx + eax + 0x45]
        return R.ret(2); // 76d7d5: ret 8
      default: throw new Error(`f_76d7b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
