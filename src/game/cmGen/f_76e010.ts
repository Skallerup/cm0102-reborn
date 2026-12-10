// 0x76e010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76e010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76e010;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76e010:
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 76e010: movsx eax, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 76e015: push esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76e016: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76e019: mov eax, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76e01d: mov eax, dword ptr [eax]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76e01f: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 76e022: lea eax, [eax + esi*2]
        R.esi = (R.pop()) | 0; // 76e025: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76e026: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 76e029: shl eax, 1
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 76e02b: lea edx, [eax + edx*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 76e02e: mov eax, dword ptr [ecx + 4]
        R.eax = (((R.m.u8(((R.edx + R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 76e031: movsx eax, byte ptr [edx + eax + 0x44]
        return R.ret(2); // 76e036: ret 8
      default: throw new Error(`f_76e010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
