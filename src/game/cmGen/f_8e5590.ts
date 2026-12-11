// 0x8e5590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e5590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e5590;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8e5590:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8e5590: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8e5594: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 8e5598: push esi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e5599: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8e559b: mov esi, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e559d: mov cl, byte ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e55a0: mov dl, byte ptr [esi + 4]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8e55a3: cmp cl, dl
        if (R.zf) { pc = 0x8e55b1; continue; } // 8e55a5: je 0x8e55b1
        pc = 0x8e55a7; continue;
      case 0x8e55a7:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e55a7: movsx edx, dl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e55aa: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8e55ad: sub eax, edx
        R.esi = (R.pop()) | 0; // 8e55af: pop esi
        return R.ret(0); // 8e55b0: ret 
      case 0x8e55b1:
        R.ecx = (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e55b1: movsx ecx, byte ptr [esi + 3]
        R.eax = (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e55b5: movsx eax, byte ptr [eax + 3]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e55b9: sub eax, ecx
        R.esi = (R.pop()) | 0; // 8e55bb: pop esi
        return R.ret(0); // 8e55bc: ret 
      default: throw new Error(`f_8e5590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
