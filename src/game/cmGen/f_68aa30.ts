// 0x68aa30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68aa30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68aa30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68aa30:
        R.push((R.ebx >>> 0)); // 68aa30: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 68aa31: xor ebx, ebx
        R.sub(R.m.u16(((R.ecx + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 68aa33: cmp word ptr [ecx + 0x3e], bx
        if (R.cLE) { pc = 0x68aa78; continue; } // 68aa37: jle 0x68aa78
        pc = 0x68aa39; continue;
      case 0x68aa39:
        R.push((R.esi >>> 0)); // 68aa39: push esi
        pc = 0x68aa3a; continue;
      case 0x68aa3a:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68aa3a: movsx eax, bx
        R.esi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 68aa3d: mov esi, dword ptr [ecx + 4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 68aa40: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68aa47: sub edx, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 68aa49: lea edx, [eax + edx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 68aa4c: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68aa4f: mov edx, dword ptr [ecx + 0xb1]
        R.edx = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 68aa55: mov edx, dword ptr [edx + eax]
        R.sub(R.m.u32(((R.edx + 0x57) | 0) >>> 0), (R.esi >>> 0), 32); // 68aa58: cmp dword ptr [edx + 0x57], esi
        if (!R.zf) { pc = 0x68aa70; continue; } // 68aa5b: jne 0x68aa70
        pc = 0x68aa5d; continue;
      case 0x68aa5d:
        R.m.w32(((R.edx + 0x5b) | 0) >>> 0, (R.esi >>> 0)); // 68aa5d: mov dword ptr [edx + 0x5b], esi
        R.esi = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 68aa60: mov esi, dword ptr [ecx + 0xb1]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 68aa66: mov dl, bl
        R.eax = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 68aa68: mov eax, dword ptr [esi + eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 68aa6b: inc dl
        R.m.w8(((R.eax + 0x5f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68aa6d: mov byte ptr [eax + 0x5f], dl
        pc = 0x68aa70; continue;
      case 0x68aa70:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68aa70: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x3e) | 0) >>> 0), 16); // 68aa71: cmp bx, word ptr [ecx + 0x3e]
        if (R.cL) { pc = 0x68aa3a; continue; } // 68aa75: jl 0x68aa3a
        pc = 0x68aa77; continue;
      case 0x68aa77:
        R.esi = (R.pop()) | 0; // 68aa77: pop esi
        pc = 0x68aa78; continue;
      case 0x68aa78:
        R.ebx = (R.pop()) | 0; // 68aa78: pop ebx
        return R.ret(0); // 68aa79: ret 
      default: throw new Error(`f_68aa30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
