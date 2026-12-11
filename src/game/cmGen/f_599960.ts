// 0x599960 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_599960(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x599960;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x599960:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 599960: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x138) | 0) >>> 0)) | 0; // 599964: mov edx, dword ptr [ecx + 0x138]
        R.push((R.esi >>> 0)); // 59996a: push esi
        R.esi = (R.m.u32(((R.ecx + 0x98) | 0) >>> 0)) | 0; // 59996b: mov esi, dword ptr [ecx + 0x98]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599971: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 599973: add esi, eax
        R.m.w32(((R.ecx + 0x138) | 0) >>> 0, (R.edx >>> 0)); // 599975: mov dword ptr [ecx + 0x138], edx
        R.m.w32(((R.ecx + 0x98) | 0) >>> 0, (R.esi >>> 0)); // 59997b: mov dword ptr [ecx + 0x98], esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 599981: mov esi, dword ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 599983: cdq 
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 599984: sub esi, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 599986: mov dword ptr [ecx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 599988: mov eax, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59998b: sbb eax, edx
        R.esi = (R.pop()) | 0; // 59998d: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59998e: mov dword ptr [ecx + 4], eax
        return R.ret(1); // 599991: ret 4
      default: throw new Error(`f_599960: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
