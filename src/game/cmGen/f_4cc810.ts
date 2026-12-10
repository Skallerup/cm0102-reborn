// 0x4cc810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cc810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cc810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cc810:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 4cc810: sub esp, 8
        R.push((R.ebx >>> 0)); // 4cc813: push ebx
        R.push((R.ebp >>> 0)); // 4cc814: push ebp
        R.push((R.esi >>> 0)); // 4cc815: push esi
        R.push((R.edi >>> 0)); // 4cc816: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cc817: mov edi, dword ptr [esp + 0x1c]
        R.esi = ((R.ecx >>> 0)) | 0; // 4cc81b: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc81d: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4cc81f: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4cc821: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4cc824: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4cc827: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4cc82a: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4cc82d: mov eax, dword ptr [edi + 0xc]
        R.ecx = ((R.edi >>> 0)) | 0; // 4cc830: mov ecx, edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4cc832: mov dword ptr [esi + 0xc], eax
        R.eax = (((R.esi + 0x10) | 0)) | 0; // 4cc835: lea eax, [esi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4cc838: sub ecx, esi
        R.edx = (0x3) | 0; // 4cc83a: mov edx, 3
        pc = 0x4cc83f; continue;
      case 0x4cc83f:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4cc83f: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 4cc842: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cc844: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cc847: dec edx
        if (!R.zf) { pc = 0x4cc83f; continue; } // 4cc848: jne 0x4cc83f
        pc = 0x4cc84a; continue;
      case 0x4cc84a:
        R.ebp = (0xffffffe4) | 0; // 4cc84a: mov ebp, 0xffffffe4
        R.eax = (((R.esi + 0x1c) | 0)) | 0; // 4cc84f: lea eax, [esi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 4cc852: sub ebp, esi
        pc = 0x4cc854; continue;
      case 0x4cc854:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc854: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc857: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cc859: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4cc85a: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4cc85d: cmp edx, 5
        if (R.cf) { pc = 0x4cc854; continue; } // 4cc860: jb 0x4cc854
        pc = 0x4cc862; continue;
      case 0x4cc862:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 4cc862: mov eax, dword ptr [edi + 0x21]
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4cc865: lea ecx, [edi + 0x25]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cc868: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 4cc86c: push ecx
        R.push((R.edx >>> 0)); // 4cc86d: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4cc86e: lea ecx, [esi + 0x25]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4cc871: mov dword ptr [esi + 0x21], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc874: call 0x417c10
        R.eax = (((R.edi + 0x2d) | 0)) | 0; // 4cc879: lea eax, [edi + 0x2d]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4cc87c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4cc880: push eax
        R.push((R.ecx >>> 0)); // 4cc881: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4cc882: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc885: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc88a: mov cl, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc88d: mov al, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cc890: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cc893: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc896: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cc898: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc89b: xor cl, al
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc89d: mov byte ptr [esi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8a0: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cc8a3: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cc8a5: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc8a7: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cc8a9: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc8ab: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc8ad: mov byte ptr [esi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8b0: mov cl, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc8b3: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cc8b5: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc8b7: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc8b9: mov byte ptr [esi + 0x35], al
        R.edx = (R.m.u32(((R.edi + 0x36) | 0) >>> 0)) | 0; // 4cc8bc: mov edx, dword ptr [edi + 0x36]
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 4cc8bf: mov dword ptr [esi + 0x36], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8c2: mov al, byte ptr [edi + 0x3a]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc8c5: mov byte ptr [esi + 0x3a], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cc8c8: mov cx, word ptr [edi + 0x3b]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4cc8cc: mov word ptr [esi + 0x3b], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8d0: mov dl, byte ptr [edi + 0x3d]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc8d3: mov byte ptr [esi + 0x3d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8d6: mov al, byte ptr [edi + 0x3e]
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc8d9: mov byte ptr [esi + 0x3e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8dc: mov cl, byte ptr [edi + 0x3f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc8df: mov byte ptr [esi + 0x3f], cl
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 4cc8e2: mov edx, dword ptr [edi + 0x40]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 4cc8e5: mov dword ptr [esi + 0x40], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8e8: mov al, byte ptr [edi + 0x44]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc8eb: mov byte ptr [esi + 0x44], al
        R.ecx = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 4cc8ee: mov ecx, dword ptr [edi + 0x45]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 4cc8f1: mov dword ptr [esi + 0x45], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc8f4: mov dl, byte ptr [edi + 0x49]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc8f7: mov byte ptr [esi + 0x49], dl
        R.eax = (R.m.u32(((R.edi + 0x4a) | 0) >>> 0)) | 0; // 4cc8fa: mov eax, dword ptr [edi + 0x4a]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 4cc8fd: mov dword ptr [esi + 0x4a], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc900: mov cl, byte ptr [edi + 0x4e]
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc903: mov byte ptr [esi + 0x4e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc906: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc909: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc90c: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cc90e: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc910: xor al, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc912: mov byte ptr [esi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc915: mov cl, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc918: xor al, cl
        R.edi = (R.pop()) | 0; // 4cc91a: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cc91b: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc91d: xor al, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc91f: mov byte ptr [esi + 0x4f], al
        R.eax = ((R.esi >>> 0)) | 0; // 4cc922: mov eax, esi
        R.esi = (R.pop()) | 0; // 4cc924: pop esi
        R.ebp = (R.pop()) | 0; // 4cc925: pop ebp
        R.ebx = (R.pop()) | 0; // 4cc926: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cc927: add esp, 8
        return R.ret(1); // 4cc92a: ret 4
      default: throw new Error(`f_4cc810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
