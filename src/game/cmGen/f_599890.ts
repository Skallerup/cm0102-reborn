// 0x599890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_599890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x599890;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x599890:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 599890: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 599894: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 599898: push esi
        R.esi = (R.m.u32(((R.ecx + 0x70) | 0) >>> 0)) | 0; // 599899: mov esi, dword ptr [ecx + 0x70]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59989c: add esi, eax
        R.m.w32(((R.ecx + 0x70) | 0) >>> 0, (R.esi >>> 0)); // 59989e: mov dword ptr [ecx + 0x70], esi
        R.esi = (R.m.u32(((R.ecx + 0x74) | 0) >>> 0)) | 0; // 5998a1: mov esi, dword ptr [ecx + 0x74]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5998a4: adc esi, edx
        R.m.w32(((R.ecx + 0x74) | 0) >>> 0, (R.esi >>> 0)); // 5998a6: mov dword ptr [ecx + 0x74], esi
        R.esi = (R.m.u32(((R.ecx + 0x110) | 0) >>> 0)) | 0; // 5998a9: mov esi, dword ptr [ecx + 0x110]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5998af: add esi, eax
        R.m.w32(((R.ecx + 0x110) | 0) >>> 0, (R.esi >>> 0)); // 5998b1: mov dword ptr [ecx + 0x110], esi
        R.esi = (R.m.u32(((R.ecx + 0x114) | 0) >>> 0)) | 0; // 5998b7: mov esi, dword ptr [ecx + 0x114]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5998bd: adc esi, edx
        R.m.w32(((R.ecx + 0x114) | 0) >>> 0, (R.esi >>> 0)); // 5998bf: mov dword ptr [ecx + 0x114], esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5998c5: mov esi, dword ptr [ecx]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5998c7: sub esi, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 5998c9: mov dword ptr [ecx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5998cb: mov eax, dword ptr [ecx + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5998ce: sbb eax, edx
        R.esi = (R.pop()) | 0; // 5998d0: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5998d1: mov dword ptr [ecx + 4], eax
        return R.ret(2); // 5998d4: ret 8
      default: throw new Error(`f_599890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
