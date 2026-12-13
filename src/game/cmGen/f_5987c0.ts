// 0x5987c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5987c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5987c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5987c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5987c0: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x158) | 0) >>> 0)) | 0; // 5987c4: mov edx, dword ptr [ecx + 0x158]
        R.push((R.esi >>> 0)); // 5987ca: push esi
        R.esi = (R.m.u32(((R.ecx + 0xb8) | 0) >>> 0)) | 0; // 5987cb: mov esi, dword ptr [ecx + 0xb8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5987d1: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5987d3: add esi, eax
        R.m.w32(((R.ecx + 0x158) | 0) >>> 0, (R.edx >>> 0)); // 5987d5: mov dword ptr [ecx + 0x158], edx
        R.m.w32(((R.ecx + 0xb8) | 0) >>> 0, (R.esi >>> 0)); // 5987db: mov dword ptr [ecx + 0xb8], esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5987e1: mov esi, dword ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 5987e3: cdq 
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5987e4: add esi, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 5987e6: mov dword ptr [ecx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5987e8: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5987eb: adc eax, edx
        R.esi = (R.pop()) | 0; // 5987ed: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5987ee: mov dword ptr [ecx + 4], eax
        return R.ret(1); // 5987f1: ret 4
      default: throw new Error(`f_5987c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
