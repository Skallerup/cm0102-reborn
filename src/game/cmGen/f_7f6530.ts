// 0x7f6530 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f6530(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f6530;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7f6530:
        R.push((R.esi >>> 0)); // 7f6530: push esi
        R.push((R.edi >>> 0)); // 7f6531: push edi
        R.ecx = (0xae2c90) | 0; // 7f6532: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 7f6537: call 0x54cfb0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f653c: mov esi, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f6540: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f6544: inc al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7f6546: mov byte ptr [esi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7f6548: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7f654e: mov word ptr [edi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f6551: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7f6553: cmp al, 0xb
        if (R.cLE) { pc = 0x7f655e; continue; } // 7f6555: jle 0x7f655e
        pc = 0x7f6557; continue;
      case 0x7f6557:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 7f6557: sub al, 0xc
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7f6559: mov byte ptr [esi], al
        R.m.w16(((R.edi) | 0) >>> 0, R.incdec(R.m.u16(((R.edi) | 0) >>> 0), 1, 16)); // 7f655b: inc word ptr [edi]
        pc = 0x7f655e; continue;
      case 0x7f655e:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7f655e: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 7f6562: push ebx
        R.push((R.ecx >>> 0)); // 7f6563: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7f6564: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 7f656a: call 0x4d45f0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f656f: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7f6573: mov edx, dword ptr [esp + 0x28]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7f6577: mov byte ptr [ecx], al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f6579: mov bl, byte ptr [edx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x16, 8); // 7f657c: cmp bl, 0x16
        R.ebx = (R.pop()) | 0; // 7f657f: pop ebx
        if (!R.cL) { pc = 0x7f65aa; continue; } // 7f6580: jge 0x7f65aa
        pc = 0x7f6582; continue;
      case 0x7f6582:
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7f6582: cmp byte ptr [esi], al
        if (!R.cL) { pc = 0x7f6595; continue; } // 7f6584: jge 0x7f6595
        pc = 0x7f6586; continue;
      case 0x7f6586:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f6586: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7f658a: mov ax, word ptr [edi]
        R.edi = (R.pop()) | 0; // 7f658d: pop edi
        R.esi = (R.pop()) | 0; // 7f658e: pop esi
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7f658f: mov word ptr [ecx], ax
        return R.ret(7); // 7f6592: ret 0x1c
      case 0x7f6595:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7f6595: mov dx, word ptr [0xae2c92]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f659c: mov eax, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7f65a0: inc dx
        R.edi = (R.pop()) | 0; // 7f65a2: pop edi
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7f65a3: mov word ptr [eax], dx
        R.esi = (R.pop()) | 0; // 7f65a6: pop esi
        return R.ret(7); // 7f65a7: ret 0x1c
      case 0x7f65aa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f65aa: mov dl, byte ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7f65ac: add dl, 3
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7f65af: mov byte ptr [ecx], dl
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f65b1: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7f65b5: mov ax, word ptr [edi]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7f65b8: mov word ptr [edx], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f65bb: mov al, byte ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7f65bd: cmp al, 0xb
        if (R.cLE) { pc = 0x7f65c8; continue; } // 7f65bf: jle 0x7f65c8
        pc = 0x7f65c1; continue;
      case 0x7f65c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 7f65c1: sub al, 0xc
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7f65c3: mov byte ptr [ecx], al
        R.m.w16(((R.edx) | 0) >>> 0, R.incdec(R.m.u16(((R.edx) | 0) >>> 0), 1, 16)); // 7f65c5: inc word ptr [edx]
        pc = 0x7f65c8; continue;
      case 0x7f65c8:
        R.edi = (R.pop()) | 0; // 7f65c8: pop edi
        R.esi = (R.pop()) | 0; // 7f65c9: pop esi
        return R.ret(7); // 7f65ca: ret 0x1c
      default: throw new Error(`f_7f6530: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
