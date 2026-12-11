// 0x556c70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556c70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556c70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x556c70:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 556c70: sub esp, 8
        R.push((R.ebp >>> 0)); // 556c73: push ebp
        R.push((R.esi >>> 0)); // 556c74: push esi
        R.push((R.edi >>> 0)); // 556c75: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 556c76: mov edi, dword ptr [esp + 0x18]
        R.esi = ((R.ecx >>> 0)) | 0; // 556c7a: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556c7c: mov al, byte ptr [edi]
        R.m.w8(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 556c7e: mov byte ptr [esi], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556c80: mov cl, byte ptr [edi + 1]
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 556c83: mov byte ptr [esi + 1], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556c86: mov dx, word ptr [edi + 2]
        R.eax = (((R.edi + 0x4) | 0)) | 0; // 556c8a: lea eax, [edi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 556c8d: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 556c91: push eax
        R.push((R.ecx >>> 0)); // 556c92: push ecx
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 556c93: lea ecx, [esi + 4]
        R.m.w16(((R.esi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 556c96: mov word ptr [esi + 2], dx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 556c9a: call 0x417c10
        R.ecx = ((R.edi >>> 0)) | 0; // 556c9f: mov ecx, edi
        R.ebp = (0xfffffff4) | 0; // 556ca1: mov ebp, 0xfffffff4
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 556ca6: sub ecx, esi
        R.eax = (((R.esi + 0xc) | 0)) | 0; // 556ca8: lea eax, [esi + 0xc]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 556cab: sub ebp, esi
        pc = 0x556cad; continue;
      case 0x556cad:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556cad: mov dl, byte ptr [ecx + eax]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 556cb0: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 556cb2: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 556cb3: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x4, 32); // 556cb6: cmp edx, 4
        if (R.cf) { pc = 0x556cad; continue; } // 556cb9: jb 0x556cad
        pc = 0x556cbb; continue;
      case 0x556cbb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556cbb: mov al, byte ptr [edi + 0x10]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 556cbe: mov byte ptr [esi + 0x10], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556cc1: mov cx, word ptr [edi + 0x11]
        R.m.w16(((R.esi + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 556cc5: mov word ptr [esi + 0x11], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556cc9: mov cl, byte ptr [esi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556ccc: mov al, byte ptr [edi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556ccf: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 556cd1: and al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556cd3: xor al, cl
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 556cd5: mov byte ptr [esi + 0x13], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556cd8: mov cl, byte ptr [edi + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556cdb: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 556cdd: and cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556ce0: xor cl, al
        R.eax = ((R.esi >>> 0)) | 0; // 556ce2: mov eax, esi
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 556ce4: mov byte ptr [esi + 0x13], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556ce7: mov dl, byte ptr [edi + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556cea: xor dl, cl
        R.edi = (R.pop()) | 0; // 556cec: pop edi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x4, 8)) & 0xff) << 0)) | 0; // 556ced: and dl, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 556cf0: xor dl, cl
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 556cf2: mov byte ptr [esi + 0x13], dl
        R.esi = (R.pop()) | 0; // 556cf5: pop esi
        R.ebp = (R.pop()) | 0; // 556cf6: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 556cf7: add esp, 8
        return R.ret(1); // 556cfa: ret 4
      default: throw new Error(`f_556c70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
