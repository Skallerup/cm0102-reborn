// 0x7ffd80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ffd80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ffd80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ffd80:
        R.edx = (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 7ffd80: movsx edx, word ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7ffd85: push esi
        R.push((R.edi >>> 0)); // 7ffd86: push edi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2 + 0x380a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ffd87: mov si, word ptr [ecx + edx*2 + 0x380a]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ffd8f: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ffd93: xor eax, eax
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 7ffd95: test si, si
        R.m.w16(((R.edi) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7ffd98: mov word ptr [edi], si
        if (R.cLE) { pc = 0x7ffdc7; continue; } // 7ffd9b: jle 0x7ffdc7
        pc = 0x7ffd9d; continue;
      case 0x7ffd9d:
        R.push((R.ebx >>> 0)); // 7ffd9d: push ebx
        R.push((R.ebp >>> 0)); // 7ffd9e: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7ffd9f: mov ebp, dword ptr [esp + 0x14]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7ffda3: shl edx, 4
        R.ebx = ((R.edx >>> 0)) | 0; // 7ffda6: mov ebx, edx
        pc = 0x7ffda8; continue;
      case 0x7ffda8:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7ffda8: movsx edx, ax
        R.esi = (((R.edx + R.ebx) | 0)) | 0; // 7ffdab: lea esi, [edx + ebx]
        R.esi = (((R.esi + R.esi * 2) | 0)) | 0; // 7ffdae: lea esi, [esi + esi*2]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 7ffdb1: shl esi, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7ffdb4: inc eax
        R.esi = (R.m.u32(((R.esi + R.ecx + 0x7d6) | 0) >>> 0)) | 0; // 7ffdb5: mov esi, dword ptr [esi + ecx + 0x7d6]
        R.m.w32(((R.ebp + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 7ffdbc: mov dword ptr [ebp + edx*4], esi
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 7ffdc0: cmp ax, word ptr [edi]
        if (R.cL) { pc = 0x7ffda8; continue; } // 7ffdc3: jl 0x7ffda8
        pc = 0x7ffdc5; continue;
      case 0x7ffdc5:
        R.ebp = (R.pop()) | 0; // 7ffdc5: pop ebp
        R.ebx = (R.pop()) | 0; // 7ffdc6: pop ebx
        pc = 0x7ffdc7; continue;
      case 0x7ffdc7:
        R.edi = (R.pop()) | 0; // 7ffdc7: pop edi
        R.esi = (R.pop()) | 0; // 7ffdc8: pop esi
        return R.ret(3); // 7ffdc9: ret 0xc
      default: throw new Error(`f_7ffd80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
