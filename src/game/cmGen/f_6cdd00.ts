// 0x6cdd00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cdd00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cdd00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cdd00:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6cdd00: mov eax, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 6cdd04: push esi
        R.push((R.edi >>> 0)); // 6cdd05: push edi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdd06: movsx edx, byte ptr [eax + 0x27]
        R.m.w8(((R.eax + 0x102) | 0) >>> 0, 0x8); // 6cdd0a: mov byte ptr [eax + 0x102], 8
        R.m.w8(((R.eax + 0x103) | 0) >>> 0, 0x6); // 6cdd11: mov byte ptr [eax + 0x103], 6
        R.esi = (((R.m.u8(((R.edx + R.ecx + 0x4592) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdd18: movsx esi, byte ptr [edx + ecx + 0x4592]
        R.edi = (((R.edx + R.edx * 4) | 0)) | 0; // 6cdd20: lea edi, [edx + edx*4]
        R.edx = (((R.edx + R.edi * 2) | 0)) | 0; // 6cdd23: lea edx, [edx + edi*2]
        R.edi = (R.pop()) | 0; // 6cdd26: pop edi
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6cdd27: add esi, edx
        R.m.w32(((R.ecx + R.esi * 4 + 0x453a) | 0) >>> 0, (R.eax >>> 0)); // 6cdd29: mov dword ptr [ecx + esi*4 + 0x453a], eax
        R.esi = (R.pop()) | 0; // 6cdd30: pop esi
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cdd31: movsx edx, byte ptr [eax + 0x27]
        R.ecx = (((R.edx + R.ecx + 0x4592) | 0)) | 0; // 6cdd35: lea ecx, [edx + ecx + 0x4592]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdd3c: mov dl, byte ptr [ecx]
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6cdd3e: mov byte ptr [eax + 0x28], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cdd41: mov al, byte ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6cdd43: inc al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6cdd45: mov byte ptr [ecx], al
        return R.ret(1); // 6cdd47: ret 4
      default: throw new Error(`f_6cdd00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
