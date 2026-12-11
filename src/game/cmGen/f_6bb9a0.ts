// 0x6bb9a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bb9a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bb9a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bb9a0:
        R.eax = (R.m.u32(((R.ecx + 0x4761) | 0) >>> 0)) | 0; // 6bb9a0: mov eax, dword ptr [ecx + 0x4761]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bb9a6: test eax, eax
        if (!R.zf) { pc = 0x6bba06; continue; } // 6bb9a8: jne 0x6bba06
        pc = 0x6bb9aa; continue;
      case 0x6bb9aa:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bb9aa: mov ax, word ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6bb9af: mov edx, dword ptr [esp + 8]
        R.m.w16(((R.ecx + 0x475f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6bb9b3: mov word ptr [ecx + 0x475f], ax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6bb9ba: mov eax, dword ptr [esp + 0xc]
        R.m.w32(((R.ecx + 0x4761) | 0) >>> 0, (R.edx >>> 0)); // 6bb9be: mov dword ptr [ecx + 0x4761], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9c4: mov dl, byte ptr [esp + 0x10]
        R.m.w32(((R.ecx + 0x4765) | 0) >>> 0, (R.eax >>> 0)); // 6bb9c8: mov dword ptr [ecx + 0x4765], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9ce: mov al, byte ptr [esp + 0x14]
        R.m.w8(((R.ecx + 0x4769) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bb9d2: mov byte ptr [ecx + 0x4769], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9d8: mov dl, byte ptr [esp + 0x18]
        R.m.w8(((R.ecx + 0x475a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb9dc: mov byte ptr [ecx + 0x475a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9e2: mov al, byte ptr [esp + 0x1c]
        R.m.w8(((R.ecx + 0x475b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bb9e6: mov byte ptr [ecx + 0x475b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9ec: mov dl, byte ptr [esp + 0x20]
        R.m.w8(((R.ecx + 0x475c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bb9f0: mov byte ptr [ecx + 0x475c], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bb9f6: mov al, byte ptr [esp + 0x24]
        R.m.w8(((R.ecx + 0x475d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6bb9fa: mov byte ptr [ecx + 0x475d], dl
        R.m.w8(((R.ecx + 0x475e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6bba00: mov byte ptr [ecx + 0x475e], al
        pc = 0x6bba06; continue;
      case 0x6bba06:
        return R.ret(9); // 6bba06: ret 0x24
      default: throw new Error(`f_6bb9a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
