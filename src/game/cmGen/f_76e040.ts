// 0x76e040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76e040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76e040;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76e040:
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 76e040: movsx eax, byte ptr [esp + 8]
        R.push((R.esi >>> 0)); // 76e045: push esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76e046: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76e049: mov eax, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76e04d: mov eax, dword ptr [eax]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 76e04f: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 76e052: lea eax, [eax + esi*2]
        R.esi = (R.pop()) | 0; // 76e055: pop esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76e056: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 76e059: shl eax, 1
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 76e05b: lea edx, [eax + edx*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 76e05e: mov eax, dword ptr [ecx + 4]
        R.eax = (((R.edx + R.eax + 0x3a) | 0)) | 0; // 76e061: lea eax, [edx + eax + 0x3a]
        return R.ret(2); // 76e065: ret 8
      default: throw new Error(`f_76e040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
