// 0x5c6710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c6710:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5c6710: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5c6714: mov edx, dword ptr [ecx + 4]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c6717: cmp eax, edx
        if (!R.zf) { pc = 0x5c6723; continue; } // 5c6719: jne 0x5c6723
        pc = 0x5c671b; continue;
      case 0x5c671b:
        R.eax = (0x1) | 0; // 5c671b: mov eax, 1
        return R.ret(1); // 5c6720: ret 4
      case 0x5c6723:
        R.ecx = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 5c6723: mov ecx, dword ptr [0xae2378]
        R.push((R.esi >>> 0)); // 5c6729: push esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c672a: mov esi, dword ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), 0xffffff81, 32)) | 0; // 5c672c: add ecx, -0x7f
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c672f: xor edx, edx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5c6731: cmp esi, ecx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c6733: setge dl
        R.eax = ((R.edx >>> 0)) | 0; // 5c6736: mov eax, edx
        R.esi = (R.pop()) | 0; // 5c6738: pop esi
        return R.ret(1); // 5c6739: ret 4
      default: throw new Error(`f_5c6710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
