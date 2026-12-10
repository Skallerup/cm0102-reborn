// 0x55cb20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55cb20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55cb20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55cb20:
        R.eax = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 55cb20: movsx eax, byte ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 55cb25: push ebx
        R.push((R.esi >>> 0)); // 55cb26: push esi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 55cb27: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 55cb2a: mov eax, dword ptr [esp + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55cb2e: mov bl, byte ptr [esp + 0x14]
        R.esi = (((R.eax * 8) | 0)) | 0; // 55cb32: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 55cb39: sub esi, eax
        R.eax = (((R.eax + R.esi * 4) | 0)) | 0; // 55cb3b: lea eax, [eax + esi*4]
        R.esi = (R.pop()) | 0; // 55cb3e: pop esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55cb3f: add eax, edx
        R.edx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 55cb41: mov edx, dword ptr [ecx + 0x14]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 55cb44: mov byte ptr [eax + edx], bl
        R.ecx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 55cb47: mov ecx, dword ptr [ecx + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55cb4a: mov edx, dword ptr [esp + 0x14]
        R.ebx = (R.pop()) | 0; // 55cb4e: pop ebx
        R.m.w32(((R.eax + R.ecx + 0x1) | 0) >>> 0, (R.edx >>> 0)); // 55cb4f: mov dword ptr [eax + ecx + 1], edx
        return R.ret(4); // 55cb53: ret 0x10
      default: throw new Error(`f_55cb20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
