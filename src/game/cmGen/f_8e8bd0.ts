// 0x8e8bd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8bd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8bd0:
        R.push((R.esi >>> 0)); // 8e8bd0: push esi
        R.push((R.edi >>> 0)); // 8e8bd1: push edi
        R.ecx = (0xae2c90) | 0; // 8e8bd2: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8e8bd7: call 0x54cfb0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e8bdc: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8e8be0: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e8be4: inc al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e8be6: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e8be8: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8e8bee: mov word ptr [edi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8bf1: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8e8bf3: cmp al, 0xb
        if (R.cLE) { pc = 0x8e8bfd; continue; } // 8e8bf5: jle 0x8e8bfd
        pc = 0x8e8bf7; continue;
      case 0x8e8bf7:
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 8e8bf7: mov byte ptr [esi], 0
        R.m.w16(((R.edi) | 0) >>> 0, R.incdec(R.m.u16(((R.edi) | 0) >>> 0), 1, 16)); // 8e8bfa: inc word ptr [edi]
        pc = 0x8e8bfd; continue;
      case 0x8e8bfd:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8e8bfd: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8e8c01: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8c02: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 8e8c08: call 0x4d45f0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e8c0d: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e8c11: mov byte ptr [edx], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8c13: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e8c15: cmp cl, al
        if (!R.cL) { pc = 0x8e8c28; continue; } // 8e8c17: jge 0x8e8c28
        pc = 0x8e8c19; continue;
      case 0x8e8c19:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8e8c19: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e8c1d: mov ax, word ptr [edi]
        R.edi = (R.pop()) | 0; // 8e8c20: pop edi
        R.esi = (R.pop()) | 0; // 8e8c21: pop esi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8e8c22: mov word ptr [ecx], ax
        return R.ret(7); // 8e8c25: ret 0x1c
      case 0x8e8c28:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8e8c28: mov dx, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8e8c2f: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 8e8c33: inc dx
        R.edi = (R.pop()) | 0; // 8e8c35: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8e8c36: mov word ptr [eax], dx
        R.esi = (R.pop()) | 0; // 8e8c39: pop esi
        return R.ret(7); // 8e8c3a: ret 0x1c
      default: throw new Error(`f_8e8bd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
