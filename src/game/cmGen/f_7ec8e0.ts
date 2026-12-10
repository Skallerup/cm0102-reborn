// 0x7ec8e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ec8e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ec8e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ec8e0:
        R.push((R.esi >>> 0)); // 7ec8e0: push esi
        R.push((R.edi >>> 0)); // 7ec8e1: push edi
        R.ecx = (0xae2c90) | 0; // 7ec8e2: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 7ec8e7: call 0x54cfb0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7ec8ec: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7ec8f0: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7ec8f4: add al, 3
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ec8f6: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ec8f8: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ec8fe: mov word ptr [edi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ec901: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7ec903: cmp al, 0xb
        if (R.cLE) { pc = 0x7ec90e; continue; } // 7ec905: jle 0x7ec90e
        pc = 0x7ec907; continue;
      case 0x7ec907:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 7ec907: sub al, 0xc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ec909: mov byte ptr [esi], al
        R.m.w16(((R.edi) | 0) >>> 0, R.incdec(R.m.u16(((R.edi) | 0) >>> 0), 1, 16)); // 7ec90b: inc word ptr [edi]
        pc = 0x7ec90e; continue;
      case 0x7ec90e:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7ec90e: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7ec912: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7ec913: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 7ec919: call 0x4d45f0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7ec91e: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7ec922: mov byte ptr [edx], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7ec924: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7ec926: cmp cl, al
        if (!R.cL) { pc = 0x7ec939; continue; } // 7ec928: jge 0x7ec939
        pc = 0x7ec92a; continue;
      case 0x7ec92a:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ec92a: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ec92e: mov ax, word ptr [edi]
        R.edi = (R.pop()) | 0; // 7ec931: pop edi
        R.esi = (R.pop()) | 0; // 7ec932: pop esi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7ec933: mov word ptr [ecx], ax
        return R.ret(7); // 7ec936: ret 0x1c
      case 0x7ec939:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7ec939: mov dx, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ec940: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7ec944: inc dx
        R.edi = (R.pop()) | 0; // 7ec946: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7ec947: mov word ptr [eax], dx
        R.esi = (R.pop()) | 0; // 7ec94a: pop esi
        return R.ret(7); // 7ec94b: ret 0x1c
      default: throw new Error(`f_7ec8e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
