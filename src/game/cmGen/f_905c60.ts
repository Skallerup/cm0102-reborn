// 0x905c60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_905c60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x905c60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x905c60:
        R.push((R.ebp >>> 0)); // 905c60: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 905c61: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 905c65: push esi
        R.push((R.edi >>> 0)); // 905c66: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 905c67: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 905c6b: xor esi, esi
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 905c6d: mov byte ptr [edi], 1
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 905c70: mov byte ptr [ebp], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905c74: mov al, byte ptr [ecx + 0x438]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 905c7a: test al, al
        if (R.cLE) { pc = 0x905ca5; continue; } // 905c7c: jle 0x905ca5
        pc = 0x905c7e; continue;
      case 0x905c7e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 905c7e: mov edx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 905c82: push ebx
        R.eax = (((R.ecx + 0xc) | 0)) | 0; // 905c83: lea eax, [ecx + 0xc]
        pc = 0x905c86; continue;
      case 0x905c86:
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 905c86: cmp dword ptr [eax - 8], edx
        if (!R.zf) { pc = 0x905c95; continue; } // 905c89: jne 0x905c95
        pc = 0x905c8b; continue;
      case 0x905c8b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905c8b: mov bl, byte ptr [eax]
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 905c8d: mov byte ptr [ebp], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905c90: mov bl, byte ptr [eax + 1]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 905c93: mov byte ptr [edi], bl
        pc = 0x905c95; continue;
      case 0x905c95:
        R.ebx = (((R.m.u8(((R.ecx + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 905c95: movsx ebx, byte ptr [ecx + 0x438]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 905c9c: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 905c9d: add eax, 0x12
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 905ca0: cmp esi, ebx
        if (R.cL) { pc = 0x905c86; continue; } // 905ca2: jl 0x905c86
        pc = 0x905ca4; continue;
      case 0x905ca4:
        R.ebx = (R.pop()) | 0; // 905ca4: pop ebx
        pc = 0x905ca5; continue;
      case 0x905ca5:
        R.edi = (R.pop()) | 0; // 905ca5: pop edi
        R.esi = (R.pop()) | 0; // 905ca6: pop esi
        R.ebp = (R.pop()) | 0; // 905ca7: pop ebp
        return R.ret(3); // 905ca8: ret 0xc
      default: throw new Error(`f_905c60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
