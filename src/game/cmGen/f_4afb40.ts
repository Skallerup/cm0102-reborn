// 0x4afb40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4afb40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4afb40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4afb40:
        R.push((R.esi >>> 0)); // 4afb40: push esi
        R.push((R.edi >>> 0)); // 4afb41: push edi
        R.esi = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 4afb42: movsx esi, word ptr [esp + 0x10]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4afb47: xor edi, edi
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 4afb49: lea eax, [esi + esi*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afb4c: test eax, eax
        if (R.cLE) { pc = 0x4afb8e; continue; } // 4afb4e: jle 0x4afb8e
        pc = 0x4afb50; continue;
      case 0x4afb50:
        R.push((R.ebx >>> 0)); // 4afb50: push ebx
        R.push((R.ebp >>> 0)); // 4afb51: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4afb52: mov ebp, dword ptr [esp + 0x14]
        pc = 0x4afb56; continue;
      case 0x4afb56:
        R.push((R.esi >>> 0)); // 4afb56: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4afb57: call 0x90cfc0
        R.push((R.esi >>> 0)); // 4afb5c: push esi
        R.ebx = ((R.eax >>> 0)) | 0; // 4afb5d: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4afb5f: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afb64: movsx eax, ax
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afb67: movsx ecx, bx
        R.ebx = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 4afb6a: mov ebx, dword ptr [ebp + eax*4]
        R.edx = (R.m.u32(((R.ebp + R.ecx * 4) | 0) >>> 0)) | 0; // 4afb6e: mov edx, dword ptr [ebp + ecx*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 4afb72: lea eax, [ebp + eax*4]
        R.ecx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 4afb76: lea ecx, [ebp + ecx*4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4afb7a: add esp, 8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 4afb7d: inc edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 4afb7e: mov dword ptr [ecx], ebx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 4afb80: mov dword ptr [eax], edx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4afb82: movsx ecx, di
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 4afb85: lea eax, [esi + esi*2]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4afb88: cmp ecx, eax
        if (R.cL) { pc = 0x4afb56; continue; } // 4afb8a: jl 0x4afb56
        pc = 0x4afb8c; continue;
      case 0x4afb8c:
        R.ebp = (R.pop()) | 0; // 4afb8c: pop ebp
        R.ebx = (R.pop()) | 0; // 4afb8d: pop ebx
        pc = 0x4afb8e; continue;
      case 0x4afb8e:
        R.edi = (R.pop()) | 0; // 4afb8e: pop edi
        R.esi = (R.pop()) | 0; // 4afb8f: pop esi
        return R.ret(0); // 4afb90: ret 
      default: throw new Error(`f_4afb40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
