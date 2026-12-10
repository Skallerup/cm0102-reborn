// 0x5a9a80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a9a80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a9a80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a9a80:
        R.push((R.esi >>> 0)); // 5a9a80: push esi
        R.push((R.edi >>> 0)); // 5a9a81: push edi
        R.ecx = (0xae2c90) | 0; // 5a9a82: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 5a9a87: call 0x54cfb0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5a9a8c: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5a9a90: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a9a94: inc al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a9a96: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9a98: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a9a9e: mov word ptr [edi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9aa1: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5a9aa3: cmp al, 0xb
        if (R.cLE) { pc = 0x5a9aae; continue; } // 5a9aa5: jle 0x5a9aae
        pc = 0x5a9aa7; continue;
      case 0x5a9aa7:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 5a9aa7: sub al, 0xc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a9aa9: mov byte ptr [esi], al
        R.m.w16(((R.edi) | 0) >>> 0, R.incdec(R.m.u16(((R.edi) | 0) >>> 0), 1, 16)); // 5a9aab: inc word ptr [edi]
        pc = 0x5a9aae; continue;
      case 0x5a9aae:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5a9aae: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5a9ab2: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a9ab3: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 5a9ab9: call 0x4d45f0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a9abe: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a9ac2: mov byte ptr [edx], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9ac4: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5a9ac6: cmp cl, al
        if (!R.cL) { pc = 0x5a9ad9; continue; } // 5a9ac8: jge 0x5a9ad9
        pc = 0x5a9aca; continue;
      case 0x5a9aca:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a9aca: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9ace: mov ax, word ptr [edi]
        R.edi = (R.pop()) | 0; // 5a9ad1: pop edi
        R.esi = (R.pop()) | 0; // 5a9ad2: pop esi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a9ad3: mov word ptr [ecx], ax
        return R.ret(7); // 5a9ad6: ret 0x1c
      case 0x5a9ad9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a9ad9: mov dx, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a9ae0: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 5a9ae4: inc dx
        R.edi = (R.pop()) | 0; // 5a9ae6: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5a9ae7: mov word ptr [eax], dx
        R.esi = (R.pop()) | 0; // 5a9aea: pop esi
        return R.ret(7); // 5a9aeb: ret 0x1c
      default: throw new Error(`f_5a9a80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
