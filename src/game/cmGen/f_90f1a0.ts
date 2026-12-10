// 0x90f1a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90f1a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90f1a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90f1a0:
        R.push((R.esi >>> 0)); // 90f1a0: push esi
        R.push((R.edi >>> 0)); // 90f1a1: push edi
        R.ecx = (0xae2c90) | 0; // 90f1a2: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 90f1a7: call 0x54cfb0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90f1ac: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90f1b0: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f1b4: inc al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90f1b6: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f1b8: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f1be: mov word ptr [edi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f1c1: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 90f1c3: cmp al, 0xb
        if (R.cLE) { pc = 0x90f1ce; continue; } // 90f1c5: jle 0x90f1ce
        pc = 0x90f1c7; continue;
      case 0x90f1c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 90f1c7: sub al, 0xc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90f1c9: mov byte ptr [esi], al
        R.m.w16(((R.edi) | 0) >>> 0, R.incdec(R.m.u16(((R.edi) | 0) >>> 0), 1, 16)); // 90f1cb: inc word ptr [edi]
        pc = 0x90f1ce; continue;
      case 0x90f1ce:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90f1ce: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 90f1d2: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 90f1d3: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 90f1d9: call 0x4d45f0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90f1de: mov ecx, dword ptr [esp + 0x1c]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90f1e2: mov byte ptr [ecx], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f1e4: mov dl, byte ptr [esi]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90f1e6: cmp dl, al
        if (!R.cL) { pc = 0x90f1ef; continue; } // 90f1e8: jge 0x90f1ef
        pc = 0x90f1ea; continue;
      case 0x90f1ea:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f1ea: mov dx, word ptr [edi]
        pc = 0x90f1f8; continue; // 90f1ed: jmp 0x90f1f8
      case 0x90f1ef:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f1ef: mov dx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 90f1f6: inc dx
        pc = 0x90f1f8; continue;
      case 0x90f1f8:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90f1f8: mov eax, dword ptr [esp + 0x20]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 90f1fc: mov word ptr [eax], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f1ff: mov cl, byte ptr [ecx]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90f201: mov byte ptr [esi], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f203: mov dx, word ptr [eax]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 90f206: mov word ptr [edi], dx
        R.edi = (R.pop()) | 0; // 90f209: pop edi
        R.esi = (R.pop()) | 0; // 90f20a: pop esi
        return R.ret(7); // 90f20b: ret 0x1c
      default: throw new Error(`f_90f1a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
