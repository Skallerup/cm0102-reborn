// 0x599920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_599920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x599920;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x599920:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 599920: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x130) | 0) >>> 0)) | 0; // 599924: mov edx, dword ptr [ecx + 0x130]
        R.push((R.esi >>> 0)); // 59992a: push esi
        R.esi = (R.m.u32(((R.ecx + 0x90) | 0) >>> 0)) | 0; // 59992b: mov esi, dword ptr [ecx + 0x90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 599931: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 599933: add esi, eax
        R.m.w32(((R.ecx + 0x130) | 0) >>> 0, (R.edx >>> 0)); // 599935: mov dword ptr [ecx + 0x130], edx
        R.m.w32(((R.ecx + 0x90) | 0) >>> 0, (R.esi >>> 0)); // 59993b: mov dword ptr [ecx + 0x90], esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 599941: mov esi, dword ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 599943: cdq 
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 599944: sub esi, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 599946: mov dword ptr [ecx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 599948: mov eax, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59994b: sbb eax, edx
        R.esi = (R.pop()) | 0; // 59994d: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59994e: mov dword ptr [ecx + 4], eax
        return R.ret(1); // 599951: ret 4
      default: throw new Error(`f_599920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
