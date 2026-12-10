// 0x599800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_599800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x599800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x599800:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 599800: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 599804: mov edx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 599808: push esi
        R.esi = (R.m.u32(((R.ecx + 0x78) | 0) >>> 0)) | 0; // 599809: mov esi, dword ptr [ecx + 0x78]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59980c: add esi, eax
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.esi >>> 0)); // 59980e: mov dword ptr [ecx + 0x78], esi
        R.esi = (R.m.u32(((R.ecx + 0x7c) | 0) >>> 0)) | 0; // 599811: mov esi, dword ptr [ecx + 0x7c]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 599814: adc esi, edx
        R.m.w32(((R.ecx + 0x7c) | 0) >>> 0, (R.esi >>> 0)); // 599816: mov dword ptr [ecx + 0x7c], esi
        R.esi = (R.m.u32(((R.ecx + 0x118) | 0) >>> 0)) | 0; // 599819: mov esi, dword ptr [ecx + 0x118]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59981f: add esi, eax
        R.m.w32(((R.ecx + 0x118) | 0) >>> 0, (R.esi >>> 0)); // 599821: mov dword ptr [ecx + 0x118], esi
        R.esi = (R.m.u32(((R.ecx + 0x11c) | 0) >>> 0)) | 0; // 599827: mov esi, dword ptr [ecx + 0x11c]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59982d: adc esi, edx
        R.m.w32(((R.ecx + 0x11c) | 0) >>> 0, (R.esi >>> 0)); // 59982f: mov dword ptr [ecx + 0x11c], esi
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 599835: mov esi, dword ptr [ecx]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 599837: add esi, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 599839: mov dword ptr [ecx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 59983b: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59983e: adc eax, edx
        R.esi = (R.pop()) | 0; // 599840: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 599841: mov dword ptr [ecx + 4], eax
        return R.ret(2); // 599844: ret 8
      default: throw new Error(`f_599800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
