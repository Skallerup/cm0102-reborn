// 0x793870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4d45f0=1c, 54cfb0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_793870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x793870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x793870:
        R.push((R.ebx >>> 0)); // 793870: push ebx
        R.push((R.esi >>> 0)); // 793871: push esi
        R.push((R.edi >>> 0)); // 793872: push edi
        R.ecx = (0xae2c90) | 0; // 793873: mov ecx, 0xae2c90
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 793878: call 0x54cfb0
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79387d: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 793881: mov esi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 793885: add al, 3
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 793887: mov byte ptr [edi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 793889: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79388f: mov word ptr [esi], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 793892: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 793894: cmp al, 0xb
        if (R.cLE) { pc = 0x79389f; continue; } // 793896: jle 0x79389f
        pc = 0x793898; continue;
      case 0x793898:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 793898: sub al, 0xc
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79389a: mov byte ptr [edi], al
        R.m.w16(((R.esi) | 0) >>> 0, R.incdec(R.m.u16(((R.esi) | 0) >>> 0), 1, 16)); // 79389c: inc word ptr [esi]
        pc = 0x79389f; continue;
      case 0x79389f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79389f: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7938a3: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7938a4: mov ecx, dword ptr [0xae1050]
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 7938aa: call 0x4d45f0
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7938af: mov ebx, dword ptr [esp + 0x20]
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7938b3: mov byte ptr [ebx], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7938b5: mov cl, byte ptr [edi]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7938b7: cmp cl, al
        if (!R.cL) { pc = 0x7938c7; continue; } // 7938b9: jge 0x7938c7
        pc = 0x7938bb; continue;
      case 0x7938bb:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7938bb: mov edx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7938bf: mov ax, word ptr [esi]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7938c2: mov word ptr [edx], ax
        pc = 0x7938d7; continue; // 7938c5: jmp 0x7938d7
      case 0x7938c7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7938c7: mov cx, word ptr [0xae2c92]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7938ce: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.incdec(((R.ecx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7938d2: inc cx
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7938d4: mov word ptr [edx], cx
        pc = 0x7938d7; continue;
      case 0x7938d7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7938d7: mov ax, word ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7938da: mov cx, word ptr [edx]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7938dd: cmp ax, cx
        if (!R.cBE) { pc = 0x7938ec; continue; } // 7938e0: ja 0x7938ec
        pc = 0x7938e2; continue;
      case 0x7938e2:
        if (!R.zf) { pc = 0x7938f6; continue; } // 7938e2: jne 0x7938f6
        pc = 0x7938e4; continue;
      case 0x7938e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7938e4: mov al, byte ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7938e6: mov cl, byte ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7938e8: cmp al, cl
        if (R.cLE) { pc = 0x7938f6; continue; } // 7938ea: jle 0x7938f6
        pc = 0x7938ec; continue;
      case 0x7938ec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7938ec: mov cl, byte ptr [ebx]
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7938ee: mov byte ptr [edi], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7938f0: mov dx, word ptr [edx]
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7938f3: mov word ptr [esi], dx
        pc = 0x7938f6; continue;
      case 0x7938f6:
        R.edi = (R.pop()) | 0; // 7938f6: pop edi
        R.esi = (R.pop()) | 0; // 7938f7: pop esi
        R.ebx = (R.pop()) | 0; // 7938f8: pop ebx
        return R.ret(7); // 7938f9: ret 0x1c
      default: throw new Error(`f_793870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
