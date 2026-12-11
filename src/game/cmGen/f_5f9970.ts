// 0x5f9970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 54a130=4tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5f9970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5f9970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5f9970:
        R.push(0xffffffff); // 5f9970: push -1
        R.push(0x95af5b); // 5f9972: push 0x95af5b
        R.eax = (0) | 0; // 5f9977: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5f997d: push eax
        /* fs */ // 5f997e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5f9985: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 5f998b: push ebx
        R.push((R.ebp >>> 0)); // 5f998c: push ebp
        R.push((R.esi >>> 0)); // 5f998d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5f998e: mov esi, ecx
        R.push((R.edi >>> 0)); // 5f9990: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5f9991: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5f9995: call 0x54a110
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 5f999a: or edi, 0xffffffff
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5f999d: xor ebp, ebp
        R.push((R.edi >>> 0)); // 5f999f: push edi
        R.push(0x7cd); // 5f99a0: push 0x7cd
        R.push(0x6); // 5f99a5: push 6
        R.push(0xa); // 5f99a7: push 0xa
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5f99a9: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x238) | 0) >>> 0, (R.ebp >>> 0)); // 5f99ad: mov dword ptr [esp + 0x238], ebp
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5f99b4: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f99b9: mov eax, dword ptr [esi]
        R.ecx = (0x7ce) | 0; // 5f99bb: mov ecx, 0x7ce
        R.edx = (0x8) | 0; // 5f99c0: mov edx, 8
        pc = 0x5f99c5; continue;
      case 0x5f99c5:
        R.ebx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 5f99c5: mov ebx, dword ptr [0x9cf79c]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5f99cb: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5f99cf: mov dword ptr [eax], ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5f99d1: mov bx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5f99d6: mov word ptr [eax + 0x1f], bx
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x20); // 5f99da: mov byte ptr [eax + 0x21], 0x20
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5f99de: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5f99e1: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5f99e4: dec edx
        if (!R.zf) { pc = 0x5f99c5; continue; } // 5f99e5: jne 0x5f99c5
        pc = 0x5f99e7; continue;
      case 0x5f99e7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f99e7: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5f99e9: mov ecx, dword ptr [0x9cf300]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 5f99ef: mov bl, 0xfe
        R.m.w32(((R.eax + 0x6) | 0) >>> 0, (R.ecx >>> 0)); // 5f99f1: mov dword ptr [eax + 6], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f99f4: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0xa) | 0) >>> 0, (R.edi >>> 0)); // 5f99f6: mov dword ptr [edx + 0xa], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f99f9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5f99fb: mov ecx, dword ptr [0x9cf488]
        R.m.w32(((R.eax + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a01: mov dword ptr [eax + 0xe], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a04: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x12) | 0) >>> 0, (R.edi >>> 0)); // 5f9a06: mov dword ptr [edx + 0x12], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a09: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 5f9a0b: mov ecx, dword ptr [0x9cf434]
        R.m.w32(((R.eax + 0x16) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a11: mov dword ptr [eax + 0x16], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a14: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x1a) | 0) >>> 0, (R.edi >>> 0)); // 5f9a16: mov dword ptr [edx + 0x1a], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a19: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x1e) | 0) >>> 0, 0x0); // 5f9a1b: mov byte ptr [eax + 0x1e], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a1f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 5f9a21: mov edx, dword ptr [0x9cf484]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5f9a27: mov dword ptr [ecx + 0x28], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a2a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5f9a2c: mov ecx, dword ptr [0x9cf36c]
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a32: mov dword ptr [eax + 0x2c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a35: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5f9a37: mov eax, dword ptr [0x9cf2e4]
        R.m.w32(((R.edx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5f9a3c: mov dword ptr [edx + 0x30], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a3f: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 5f9a41: mov dword ptr [ecx + 0x34], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a44: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5f9a46: mov eax, dword ptr [0x9cf360]
        R.m.w32(((R.edx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 5f9a4b: mov dword ptr [edx + 0x38], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a4e: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 5f9a50: mov dword ptr [ecx + 0x3c], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a53: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x40) | 0) >>> 0, 0x0); // 5f9a55: mov byte ptr [edx + 0x40], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a59: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5f9a5b: mov ecx, dword ptr [0x9cf314]
        R.m.w32(((R.eax + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a61: mov dword ptr [eax + 0x4a], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a64: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x4e) | 0) >>> 0, (R.edi >>> 0)); // 5f9a66: mov dword ptr [edx + 0x4e], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a69: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5f9a6b: mov ecx, dword ptr [0x9cf2e4]
        R.m.w32(((R.eax + 0x52) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a71: mov dword ptr [eax + 0x52], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a74: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x56) | 0) >>> 0, (R.edi >>> 0)); // 5f9a76: mov dword ptr [edx + 0x56], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a79: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5f9a7b: mov ecx, dword ptr [0x9cf218]
        R.m.w32(((R.eax + 0x5a) | 0) >>> 0, (R.ecx >>> 0)); // 5f9a81: mov dword ptr [eax + 0x5a], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a84: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x5e) | 0) >>> 0, (R.edi >>> 0)); // 5f9a86: mov dword ptr [edx + 0x5e], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a89: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x62) | 0) >>> 0, 0x0); // 5f9a8b: mov byte ptr [eax + 0x62], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a8f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 5f9a91: mov edx, dword ptr [0x9cf260]
        R.m.w32(((R.ecx + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 5f9a97: mov dword ptr [ecx + 0x6c], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a9a: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x70) | 0) >>> 0, (R.edi >>> 0)); // 5f9a9c: mov dword ptr [eax + 0x70], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9a9f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5f9aa1: mov edx, dword ptr [0x9cf218]
        R.m.w32(((R.ecx + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 5f9aa7: mov dword ptr [ecx + 0x74], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9aaa: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x78) | 0) >>> 0, (R.edi >>> 0)); // 5f9aac: mov dword ptr [eax + 0x78], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9aaf: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf480) | 0) >>> 0)) | 0; // 5f9ab1: mov edx, dword ptr [0x9cf480]
        R.m.w32(((R.ecx + 0x7c) | 0) >>> 0, (R.edx >>> 0)); // 5f9ab7: mov dword ptr [ecx + 0x7c], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9aba: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x80) | 0) >>> 0, (R.edi >>> 0)); // 5f9abc: mov dword ptr [eax + 0x80], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ac2: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9ac4: mov byte ptr [ecx + 0x84], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9aca: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 5f9acc: mov eax, dword ptr [0x9cf4a8]
        R.m.w32(((R.edx + 0x8e) | 0) >>> 0, (R.eax >>> 0)); // 5f9ad1: mov dword ptr [edx + 0x8e], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ad7: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 5f9ad9: mov edx, dword ptr [0x9cf408]
        R.m.w32(((R.ecx + 0x92) | 0) >>> 0, (R.edx >>> 0)); // 5f9adf: mov dword ptr [ecx + 0x92], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ae5: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5f9ae7: mov ecx, dword ptr [0x9cf488]
        R.m.w32(((R.eax + 0x96) | 0) >>> 0, (R.ecx >>> 0)); // 5f9aed: mov dword ptr [eax + 0x96], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9af3: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x9a) | 0) >>> 0, (R.edi >>> 0)); // 5f9af5: mov dword ptr [edx + 0x9a], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9afb: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf4ac) | 0) >>> 0)) | 0; // 5f9afd: mov ecx, dword ptr [0x9cf4ac]
        R.push((R.edi >>> 0)); // 5f9b03: push edi
        R.push(0x7cd); // 5f9b04: push 0x7cd
        R.m.w32(((R.eax + 0x9e) | 0) >>> 0, (R.ecx >>> 0)); // 5f9b09: mov dword ptr [eax + 0x9e], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b0f: mov edx, dword ptr [esi]
        R.push(0x6); // 5f9b11: push 6
        R.push(0x14); // 5f9b13: push 0x14
        R.m.w32(((R.edx + 0xa2) | 0) >>> 0, (R.edi >>> 0)); // 5f9b15: mov dword ptr [edx + 0xa2], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b1b: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0xa6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9b1d: mov byte ptr [eax + 0xa6], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b23: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 5f9b25: mov edx, dword ptr [0x9cf3d0]
        R.m.w32(((R.ecx + 0xb0) | 0) >>> 0, (R.edx >>> 0)); // 5f9b2b: mov dword ptr [ecx + 0xb0], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b31: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0xb4) | 0) >>> 0, (R.edi >>> 0)); // 5f9b33: mov dword ptr [eax + 0xb4], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b39: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf4f4) | 0) >>> 0)) | 0; // 5f9b3b: mov edx, dword ptr [0x9cf4f4]
        R.m.w32(((R.ecx + 0xb8) | 0) >>> 0, (R.edx >>> 0)); // 5f9b41: mov dword ptr [ecx + 0xb8], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b47: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0xbc) | 0) >>> 0, (R.edi >>> 0)); // 5f9b49: mov dword ptr [eax + 0xbc], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b4f: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf280) | 0) >>> 0)) | 0; // 5f9b51: mov edx, dword ptr [0x9cf280]
        R.m.w32(((R.ecx + 0xc0) | 0) >>> 0, (R.edx >>> 0)); // 5f9b57: mov dword ptr [ecx + 0xc0], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b5d: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0xc4) | 0) >>> 0, (R.edi >>> 0)); // 5f9b5f: mov dword ptr [eax + 0xc4], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b65: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0xc8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9b67: mov byte ptr [ecx + 0xc8], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b6d: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5f9b6f: mov eax, dword ptr [0x9cf360]
        R.m.w32(((R.edx + 0xd2) | 0) >>> 0, (R.eax >>> 0)); // 5f9b74: mov dword ptr [edx + 0xd2], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b7a: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0xd6) | 0) >>> 0, (R.edi >>> 0)); // 5f9b7c: mov dword ptr [ecx + 0xd6], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b82: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5f9b84: mov eax, dword ptr [0x9cf314]
        R.m.w32(((R.edx + 0xda) | 0) >>> 0, (R.eax >>> 0)); // 5f9b89: mov dword ptr [edx + 0xda], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b8f: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0xde) | 0) >>> 0, (R.edi >>> 0)); // 5f9b91: mov dword ptr [ecx + 0xde], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9b97: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5f9b99: mov eax, dword ptr [0x9cf2e4]
        R.m.w32(((R.edx + 0xe2) | 0) >>> 0, (R.eax >>> 0)); // 5f9b9e: mov dword ptr [edx + 0xe2], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ba4: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0xe6) | 0) >>> 0, (R.edi >>> 0)); // 5f9ba6: mov dword ptr [ecx + 0xe6], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bac: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0xea) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9bae: mov byte ptr [edx + 0xea], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bb4: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 5f9bb6: mov ecx, dword ptr [0x9cf260]
        R.m.w32(((R.eax + 0xf4) | 0) >>> 0, (R.ecx >>> 0)); // 5f9bbc: mov dword ptr [eax + 0xf4], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bc2: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0xf8) | 0) >>> 0, (R.edi >>> 0)); // 5f9bc4: mov dword ptr [edx + 0xf8], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bca: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5f9bcc: mov ecx, dword ptr [0x9cf218]
        R.m.w32(((R.eax + 0xfc) | 0) >>> 0, (R.ecx >>> 0)); // 5f9bd2: mov dword ptr [eax + 0xfc], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bd8: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x100) | 0) >>> 0, (R.edi >>> 0)); // 5f9bda: mov dword ptr [edx + 0x100], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9be0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 5f9be2: mov ecx, dword ptr [0x9cf4f8]
        R.m.w32(((R.eax + 0x104) | 0) >>> 0, (R.ecx >>> 0)); // 5f9be8: mov dword ptr [eax + 0x104], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bee: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5f9bf0: lea ecx, [esp + 0x24]
        R.m.w32(((R.edx + 0x108) | 0) >>> 0, (R.edi >>> 0)); // 5f9bf4: mov dword ptr [edx + 0x108], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9bfa: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x10c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9bfc: mov byte ptr [eax + 0x10c], bl
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5f9c02: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c07: mov eax, dword ptr [esi]
        R.ecx = (0x7d0) | 0; // 5f9c09: mov ecx, 0x7d0
        R.eax = (R.add((R.eax >>> 0), 0x110, 32)) | 0; // 5f9c0e: add eax, 0x110
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x8); // 5f9c13: mov dword ptr [esp + 0x10], 8
        pc = 0x5f9c1b; continue;
      case 0x5f9c1b:
        R.edx = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 5f9c1b: mov edx, dword ptr [0x9cf7a4]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5f9c21: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5f9c25: mov dword ptr [eax], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5f9c27: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5f9c2c: mov word ptr [eax + 0x1f], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5f9c30: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x20); // 5f9c34: mov byte ptr [eax + 0x21], 0x20
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5f9c38: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5f9c3b: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5f9c3e: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5f9c3f: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x5f9c1b; continue; } // 5f9c43: jne 0x5f9c1b
        pc = 0x5f9c45; continue;
      case 0x5f9c45:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c45: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 5f9c47: mov ecx, dword ptr [0x9cf338]
        R.m.w32(((R.eax + 0x116) | 0) >>> 0, (R.ecx >>> 0)); // 5f9c4d: mov dword ptr [eax + 0x116], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c53: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 5f9c55: mov eax, dword ptr [0x9cf244]
        R.m.w32(((R.edx + 0x11a) | 0) >>> 0, (R.eax >>> 0)); // 5f9c5a: mov dword ptr [edx + 0x11a], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c60: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5f9c62: mov edx, dword ptr [0x9cf360]
        R.m.w32(((R.ecx + 0x11e) | 0) >>> 0, (R.edx >>> 0)); // 5f9c68: mov dword ptr [ecx + 0x11e], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c6e: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x122) | 0) >>> 0, (R.edi >>> 0)); // 5f9c70: mov dword ptr [eax + 0x122], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c76: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 5f9c78: mov edx, dword ptr [0x9cf408]
        R.m.w32(((R.ecx + 0x126) | 0) >>> 0, (R.edx >>> 0)); // 5f9c7e: mov dword ptr [ecx + 0x126], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c84: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x12a) | 0) >>> 0, (R.edi >>> 0)); // 5f9c86: mov dword ptr [eax + 0x12a], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c8c: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x12e) | 0) >>> 0, 0x0); // 5f9c8e: mov byte ptr [ecx + 0x12e], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9c95: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf344) | 0) >>> 0)) | 0; // 5f9c97: mov eax, dword ptr [0x9cf344]
        R.m.w32(((R.edx + 0x138) | 0) >>> 0, (R.eax >>> 0)); // 5f9c9c: mov dword ptr [edx + 0x138], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ca2: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf228) | 0) >>> 0)) | 0; // 5f9ca4: mov edx, dword ptr [0x9cf228]
        R.m.w32(((R.ecx + 0x13c) | 0) >>> 0, (R.edx >>> 0)); // 5f9caa: mov dword ptr [ecx + 0x13c], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cb0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 5f9cb2: mov ecx, dword ptr [0x9cf434]
        R.m.w32(((R.eax + 0x140) | 0) >>> 0, (R.ecx >>> 0)); // 5f9cb8: mov dword ptr [eax + 0x140], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cbe: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x144) | 0) >>> 0, (R.edi >>> 0)); // 5f9cc0: mov dword ptr [edx + 0x144], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cc6: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5f9cc8: mov ecx, dword ptr [0x9cf488]
        R.m.w32(((R.eax + 0x148) | 0) >>> 0, (R.ecx >>> 0)); // 5f9cce: mov dword ptr [eax + 0x148], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cd4: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x14c) | 0) >>> 0, (R.edi >>> 0)); // 5f9cd6: mov dword ptr [edx + 0x14c], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cdc: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x150) | 0) >>> 0, 0x1); // 5f9cde: mov byte ptr [eax + 0x150], 1
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ce5: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 5f9ce7: mov edx, dword ptr [0x9cf45c]
        R.m.w32(((R.ecx + 0x15a) | 0) >>> 0, (R.edx >>> 0)); // 5f9ced: mov dword ptr [ecx + 0x15a], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9cf3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 5f9cf5: mov ecx, dword ptr [0x9cf510]
        R.m.w32(((R.eax + 0x15e) | 0) >>> 0, (R.ecx >>> 0)); // 5f9cfb: mov dword ptr [eax + 0x15e], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d01: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 5f9d03: mov eax, dword ptr [0x9cf4a8]
        R.m.w32(((R.edx + 0x162) | 0) >>> 0, (R.eax >>> 0)); // 5f9d08: mov dword ptr [edx + 0x162], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d0e: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x166) | 0) >>> 0, (R.edi >>> 0)); // 5f9d10: mov dword ptr [ecx + 0x166], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d16: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf4ac) | 0) >>> 0)) | 0; // 5f9d18: mov eax, dword ptr [0x9cf4ac]
        R.m.w32(((R.edx + 0x16a) | 0) >>> 0, (R.eax >>> 0)); // 5f9d1d: mov dword ptr [edx + 0x16a], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d23: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x16e) | 0) >>> 0, (R.edi >>> 0)); // 5f9d25: mov dword ptr [ecx + 0x16e], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d2b: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x172) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9d2d: mov byte ptr [edx + 0x172], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d33: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5f9d35: mov ecx, dword ptr [0x9cf300]
        R.m.w32(((R.eax + 0x17c) | 0) >>> 0, (R.ecx >>> 0)); // 5f9d3b: mov dword ptr [eax + 0x17c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d41: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x180) | 0) >>> 0, (R.edi >>> 0)); // 5f9d43: mov dword ptr [edx + 0x180], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d49: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 5f9d4b: mov ecx, dword ptr [0x9cf408]
        R.m.w32(((R.eax + 0x184) | 0) >>> 0, (R.ecx >>> 0)); // 5f9d51: mov dword ptr [eax + 0x184], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d57: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x188) | 0) >>> 0, (R.edi >>> 0)); // 5f9d59: mov dword ptr [edx + 0x188], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d5f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 5f9d61: mov ecx, dword ptr [0x9cf2c0]
        R.m.w32(((R.eax + 0x18c) | 0) >>> 0, (R.ecx >>> 0)); // 5f9d67: mov dword ptr [eax + 0x18c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d6d: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x190) | 0) >>> 0, (R.edi >>> 0)); // 5f9d6f: mov dword ptr [edx + 0x190], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d75: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x194) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9d77: mov byte ptr [eax + 0x194], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d7d: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 5f9d7f: mov edx, dword ptr [0x9cf2dc]
        R.m.w32(((R.ecx + 0x19e) | 0) >>> 0, (R.edx >>> 0)); // 5f9d85: mov dword ptr [ecx + 0x19e], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d8b: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x1a2) | 0) >>> 0, (R.edi >>> 0)); // 5f9d8d: mov dword ptr [eax + 0x1a2], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9d93: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf4ac) | 0) >>> 0)) | 0; // 5f9d95: mov edx, dword ptr [0x9cf4ac]
        R.m.w32(((R.ecx + 0x1a6) | 0) >>> 0, (R.edx >>> 0)); // 5f9d9b: mov dword ptr [ecx + 0x1a6], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9da1: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x1aa) | 0) >>> 0, (R.edi >>> 0)); // 5f9da3: mov dword ptr [eax + 0x1aa], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9da9: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf51c) | 0) >>> 0)) | 0; // 5f9dab: mov edx, dword ptr [0x9cf51c]
        R.push((R.edi >>> 0)); // 5f9db1: push edi
        R.push(0x7cd); // 5f9db2: push 0x7cd
        R.m.w32(((R.ecx + 0x1ae) | 0) >>> 0, (R.edx >>> 0)); // 5f9db7: mov dword ptr [ecx + 0x1ae], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9dbd: mov eax, dword ptr [esi]
        R.push(0x6); // 5f9dbf: push 6
        R.push(0x14); // 5f9dc1: push 0x14
        R.m.w32(((R.eax + 0x1b2) | 0) >>> 0, (R.edi >>> 0)); // 5f9dc3: mov dword ptr [eax + 0x1b2], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9dc9: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x1b6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9dcb: mov byte ptr [ecx + 0x1b6], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9dd1: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf4ac) | 0) >>> 0)) | 0; // 5f9dd3: mov eax, dword ptr [0x9cf4ac]
        R.m.w32(((R.edx + 0x1c0) | 0) >>> 0, (R.eax >>> 0)); // 5f9dd8: mov dword ptr [edx + 0x1c0], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9dde: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x1c4) | 0) >>> 0, (R.edi >>> 0)); // 5f9de0: mov dword ptr [ecx + 0x1c4], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9de6: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 5f9de8: mov eax, dword ptr [0x9cf244]
        R.m.w32(((R.edx + 0x1c8) | 0) >>> 0, (R.eax >>> 0)); // 5f9ded: mov dword ptr [edx + 0x1c8], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9df3: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x1cc) | 0) >>> 0, (R.edi >>> 0)); // 5f9df5: mov dword ptr [ecx + 0x1cc], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9dfb: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 5f9dfd: mov eax, dword ptr [0x9cf338]
        R.m.w32(((R.edx + 0x1d0) | 0) >>> 0, (R.eax >>> 0)); // 5f9e02: mov dword ptr [edx + 0x1d0], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e08: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x1d4) | 0) >>> 0, (R.edi >>> 0)); // 5f9e0a: mov dword ptr [ecx + 0x1d4], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e10: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x1d8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9e12: mov byte ptr [edx + 0x1d8], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e18: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5f9e1a: mov ecx, dword ptr [0x9cf360]
        R.m.w32(((R.eax + 0x1e2) | 0) >>> 0, (R.ecx >>> 0)); // 5f9e20: mov dword ptr [eax + 0x1e2], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e26: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x1e6) | 0) >>> 0, (R.edi >>> 0)); // 5f9e28: mov dword ptr [edx + 0x1e6], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e2e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5f9e30: mov ecx, dword ptr [0x9cf314]
        R.m.w32(((R.eax + 0x1ea) | 0) >>> 0, (R.ecx >>> 0)); // 5f9e36: mov dword ptr [eax + 0x1ea], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e3c: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x1ee) | 0) >>> 0, (R.edi >>> 0)); // 5f9e3e: mov dword ptr [edx + 0x1ee], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e44: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 5f9e46: mov ecx, dword ptr [0x9cf2e4]
        R.m.w32(((R.eax + 0x1f2) | 0) >>> 0, (R.ecx >>> 0)); // 5f9e4c: mov dword ptr [eax + 0x1f2], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e52: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x1f6) | 0) >>> 0, (R.edi >>> 0)); // 5f9e54: mov dword ptr [edx + 0x1f6], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e5a: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x1fa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9e5c: mov byte ptr [eax + 0x1fa], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e62: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 5f9e64: mov edx, dword ptr [0x9cf31c]
        R.m.w32(((R.ecx + 0x204) | 0) >>> 0, (R.edx >>> 0)); // 5f9e6a: mov dword ptr [ecx + 0x204], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e70: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x208) | 0) >>> 0, (R.edi >>> 0)); // 5f9e72: mov dword ptr [eax + 0x208], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e78: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5f9e7a: mov edx, dword ptr [0x9cf488]
        R.m.w32(((R.ecx + 0x20c) | 0) >>> 0, (R.edx >>> 0)); // 5f9e80: mov dword ptr [ecx + 0x20c], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e86: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x210) | 0) >>> 0, (R.edi >>> 0)); // 5f9e88: mov dword ptr [eax + 0x210], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e8e: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5f9e90: mov edx, dword ptr [0x9cf300]
        R.m.w32(((R.ecx + 0x214) | 0) >>> 0, (R.edx >>> 0)); // 5f9e96: mov dword ptr [ecx + 0x214], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9e9c: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x218) | 0) >>> 0, (R.edi >>> 0)); // 5f9e9e: mov dword ptr [eax + 0x218], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ea4: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9ea6: mov byte ptr [ecx + 0x21c], bl
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5f9eac: lea ecx, [esp + 0x24]
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5f9eb0: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9eb5: mov eax, dword ptr [esi]
        R.ecx = (0x7d0) | 0; // 5f9eb7: mov ecx, 0x7d0
        R.eax = (R.add((R.eax >>> 0), 0x220, 32)) | 0; // 5f9ebc: add eax, 0x220
        R.edx = (0x8) | 0; // 5f9ec1: mov edx, 8
        pc = 0x5f9ec6; continue;
      case 0x5f9ec6:
        R.ebx = (R.m.u32(((0x9cf7ac) | 0) >>> 0)) | 0; // 5f9ec6: mov ebx, dword ptr [0x9cf7ac]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5f9ecc: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 5f9ed0: mov dword ptr [eax], ebx
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5f9ed2: mov bx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5f9ed7: mov word ptr [eax + 0x1f], bx
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x10); // 5f9edb: mov byte ptr [eax + 0x21], 0x10
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5f9edf: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5f9ee2: add ecx, 2
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5f9ee5: dec edx
        if (!R.zf) { pc = 0x5f9ec6; continue; } // 5f9ee6: jne 0x5f9ec6
        pc = 0x5f9ee8; continue;
      case 0x5f9ee8:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ee8: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf318) | 0) >>> 0)) | 0; // 5f9eea: mov eax, dword ptr [0x9cf318]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xfd) & 0xff) << 0)) | 0; // 5f9eef: mov bl, 0xfd
        R.push((R.edi >>> 0)); // 5f9ef1: push edi
        R.m.w32(((R.edx + 0x226) | 0) >>> 0, (R.eax >>> 0)); // 5f9ef2: mov dword ptr [edx + 0x226], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ef8: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 5f9efa: mov edx, dword ptr [0x9cf400]
        R.push(0x7cd); // 5f9f00: push 0x7cd
        R.m.w32(((R.ecx + 0x22a) | 0) >>> 0, (R.edx >>> 0)); // 5f9f05: mov dword ptr [ecx + 0x22a], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f0b: mov eax, dword ptr [esi]
        R.push(0x6); // 5f9f0d: push 6
        R.push(0x14); // 5f9f0f: push 0x14
        R.m.w8(((R.eax + 0x23e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9f11: mov byte ptr [eax + 0x23e], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f17: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf2d8) | 0) >>> 0)) | 0; // 5f9f19: mov edx, dword ptr [0x9cf2d8]
        R.m.w32(((R.ecx + 0x248) | 0) >>> 0, (R.edx >>> 0)); // 5f9f1f: mov dword ptr [ecx + 0x248], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f25: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x24c) | 0) >>> 0, (R.edi >>> 0)); // 5f9f27: mov dword ptr [eax + 0x24c], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f2d: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x260) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9f2f: mov byte ptr [ecx + 0x260], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f35: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf49c) | 0) >>> 0)) | 0; // 5f9f37: mov eax, dword ptr [0x9cf49c]
        R.m.w32(((R.edx + 0x26a) | 0) >>> 0, (R.eax >>> 0)); // 5f9f3c: mov dword ptr [edx + 0x26a], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f42: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x26e) | 0) >>> 0, (R.edi >>> 0)); // 5f9f44: mov dword ptr [ecx + 0x26e], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f4a: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x282) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9f4c: mov byte ptr [edx + 0x282], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f52: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf4d8) | 0) >>> 0)) | 0; // 5f9f54: mov ecx, dword ptr [0x9cf4d8]
        R.m.w32(((R.eax + 0x28c) | 0) >>> 0, (R.ecx >>> 0)); // 5f9f5a: mov dword ptr [eax + 0x28c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f60: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x290) | 0) >>> 0, (R.edi >>> 0)); // 5f9f62: mov dword ptr [edx + 0x290], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f68: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x2a4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9f6a: mov byte ptr [eax + 0x2a4], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f70: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf27c) | 0) >>> 0)) | 0; // 5f9f72: mov edx, dword ptr [0x9cf27c]
        R.m.w32(((R.ecx + 0x2ae) | 0) >>> 0, (R.edx >>> 0)); // 5f9f78: mov dword ptr [ecx + 0x2ae], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f7e: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x2b2) | 0) >>> 0, (R.edi >>> 0)); // 5f9f80: mov dword ptr [eax + 0x2b2], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f86: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x2c6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9f88: mov byte ptr [ecx + 0x2c6], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f8e: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf400) | 0) >>> 0)) | 0; // 5f9f90: mov eax, dword ptr [0x9cf400]
        R.m.w32(((R.edx + 0x2d0) | 0) >>> 0, (R.eax >>> 0)); // 5f9f95: mov dword ptr [edx + 0x2d0], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9f9b: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x2d4) | 0) >>> 0, (R.edi >>> 0)); // 5f9f9d: mov dword ptr [ecx + 0x2d4], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fa3: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x2e8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9fa5: mov byte ptr [edx + 0x2e8], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fab: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf3d8) | 0) >>> 0)) | 0; // 5f9fad: mov ecx, dword ptr [0x9cf3d8]
        R.m.w32(((R.eax + 0x2f2) | 0) >>> 0, (R.ecx >>> 0)); // 5f9fb3: mov dword ptr [eax + 0x2f2], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fb9: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x2f6) | 0) >>> 0, (R.edi >>> 0)); // 5f9fbb: mov dword ptr [edx + 0x2f6], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fc1: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x30a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9fc3: mov byte ptr [eax + 0x30a], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fc9: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf208) | 0) >>> 0)) | 0; // 5f9fcb: mov edx, dword ptr [0x9cf208]
        R.m.w32(((R.ecx + 0x314) | 0) >>> 0, (R.edx >>> 0)); // 5f9fd1: mov dword ptr [ecx + 0x314], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fd7: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x318) | 0) >>> 0, (R.edi >>> 0)); // 5f9fd9: mov dword ptr [eax + 0x318], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9fdf: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x32c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5f9fe1: mov byte ptr [ecx + 0x32c], bl
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5f9fe7: lea ecx, [esp + 0x24]
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5f9feb: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5f9ff0: mov eax, dword ptr [esi]
        R.ecx = (0x7d0) | 0; // 5f9ff2: mov ecx, 0x7d0
        R.eax = (R.add((R.eax >>> 0), 0x330, 32)) | 0; // 5f9ff7: add eax, 0x330
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x8); // 5f9ffc: mov dword ptr [esp + 0x10], 8
        pc = 0x5fa004; continue;
      case 0x5fa004:
        R.edx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 5fa004: mov edx, dword ptr [0x9cf7a0]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fa00a: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5fa00e: mov dword ptr [eax], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa010: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5fa015: mov word ptr [eax + 0x1f], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa019: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x20); // 5fa01d: mov byte ptr [eax + 0x21], 0x20
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa021: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5fa024: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fa027: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5fa028: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x5fa004; continue; } // 5fa02c: jne 0x5fa004
        pc = 0x5fa02e; continue;
      case 0x5fa02e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa02e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 5fa030: mov ecx, dword ptr [0x9cf224]
        R.push((R.edi >>> 0)); // 5fa036: push edi
        R.push(0x7cd); // 5fa037: push 0x7cd
        R.m.w32(((R.eax + 0x336) | 0) >>> 0, (R.ecx >>> 0)); // 5fa03c: mov dword ptr [eax + 0x336], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa042: mov edx, dword ptr [esi]
        R.push(0x6); // 5fa044: push 6
        R.push(0x14); // 5fa046: push 0x14
        R.m.w32(((R.edx + 0x33a) | 0) >>> 0, (R.edi >>> 0)); // 5fa048: mov dword ptr [edx + 0x33a], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa04e: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x34e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa050: mov byte ptr [eax + 0x34e], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa056: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf31c) | 0) >>> 0)) | 0; // 5fa058: mov edx, dword ptr [0x9cf31c]
        R.m.w32(((R.ecx + 0x358) | 0) >>> 0, (R.edx >>> 0)); // 5fa05e: mov dword ptr [ecx + 0x358], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa064: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x35c) | 0) >>> 0, (R.edi >>> 0)); // 5fa066: mov dword ptr [eax + 0x35c], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa06c: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x370) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa06e: mov byte ptr [ecx + 0x370], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa074: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5fa076: mov eax, dword ptr [0x9cf314]
        R.m.w32(((R.edx + 0x37a) | 0) >>> 0, (R.eax >>> 0)); // 5fa07b: mov dword ptr [edx + 0x37a], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa081: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x37e) | 0) >>> 0, (R.edi >>> 0)); // 5fa083: mov dword ptr [ecx + 0x37e], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa089: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x392) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa08b: mov byte ptr [edx + 0x392], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa091: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5fa093: mov ecx, dword ptr [0x9cf360]
        R.m.w32(((R.eax + 0x39c) | 0) >>> 0, (R.ecx >>> 0)); // 5fa099: mov dword ptr [eax + 0x39c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa09f: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x3a0) | 0) >>> 0, (R.edi >>> 0)); // 5fa0a1: mov dword ptr [edx + 0x3a0], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0a7: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x3b4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa0a9: mov byte ptr [eax + 0x3b4], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0af: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5fa0b1: mov edx, dword ptr [0x9cf36c]
        R.m.w32(((R.ecx + 0x3be) | 0) >>> 0, (R.edx >>> 0)); // 5fa0b7: mov dword ptr [ecx + 0x3be], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0bd: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x3c2) | 0) >>> 0, (R.edi >>> 0)); // 5fa0bf: mov dword ptr [eax + 0x3c2], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0c5: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x3d6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa0c7: mov byte ptr [ecx + 0x3d6], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0cd: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 5fa0cf: mov eax, dword ptr [0x9cf3d0]
        R.m.w32(((R.edx + 0x3e0) | 0) >>> 0, (R.eax >>> 0)); // 5fa0d4: mov dword ptr [edx + 0x3e0], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0da: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x3e4) | 0) >>> 0, (R.edi >>> 0)); // 5fa0dc: mov dword ptr [ecx + 0x3e4], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0e2: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x3f8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa0e4: mov byte ptr [edx + 0x3f8], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0ea: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf280) | 0) >>> 0)) | 0; // 5fa0ec: mov ecx, dword ptr [0x9cf280]
        R.m.w32(((R.eax + 0x402) | 0) >>> 0, (R.ecx >>> 0)); // 5fa0f2: mov dword ptr [eax + 0x402], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa0f8: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x406) | 0) >>> 0, (R.edi >>> 0)); // 5fa0fa: mov dword ptr [edx + 0x406], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa100: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x41a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa102: mov byte ptr [eax + 0x41a], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa108: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5fa10a: mov edx, dword ptr [0x9cf488]
        R.m.w32(((R.ecx + 0x424) | 0) >>> 0, (R.edx >>> 0)); // 5fa110: mov dword ptr [ecx + 0x424], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa116: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 5fa118: mov dword ptr [eax + 0x428], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa11e: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x43c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa120: mov byte ptr [ecx + 0x43c], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa126: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf6e4) | 0) >>> 0)) | 0; // 5fa128: mov eax, dword ptr [0x9cf6e4]
        R.m.w32(((R.edx + 0x440) | 0) >>> 0, (R.eax >>> 0)); // 5fa12d: mov dword ptr [edx + 0x440], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa133: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + 0x444) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa135: mov word ptr [ecx + 0x444], bp
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa13c: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x45f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa13e: mov word ptr [edx + 0x45f], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa145: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x461) | 0) >>> 0, 0x0); // 5fa147: mov byte ptr [eax + 0x461], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa14e: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5fa150: mov edx, dword ptr [0x9cf36c]
        R.m.w32(((R.ecx + 0x446) | 0) >>> 0, (R.edx >>> 0)); // 5fa156: mov dword ptr [ecx + 0x446], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa15c: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x44a) | 0) >>> 0, (R.edi >>> 0)); // 5fa15e: mov dword ptr [eax + 0x44a], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa164: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x45e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa166: mov byte ptr [ecx + 0x45e], bl
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5fa16c: lea ecx, [esp + 0x24]
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5fa170: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa175: mov eax, dword ptr [esi]
        R.ecx = (0x7cf) | 0; // 5fa177: mov ecx, 0x7cf
        R.eax = (R.add((R.eax >>> 0), 0x462, 32)) | 0; // 5fa17c: add eax, 0x462
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x6); // 5fa181: mov dword ptr [esp + 0x10], 6
        pc = 0x5fa189; continue;
      case 0x5fa189:
        R.edx = (R.m.u32(((0x9cf7a8) | 0) >>> 0)) | 0; // 5fa189: mov edx, dword ptr [0x9cf7a8]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fa18f: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5fa193: mov dword ptr [eax], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa195: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5fa19a: mov word ptr [eax + 0x1f], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa19e: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0xc); // 5fa1a2: mov byte ptr [eax + 0x21], 0xc
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa1a6: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5fa1a9: add ecx, 2
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fa1ac: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5fa1ad: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x5fa189; continue; } // 5fa1b1: jne 0x5fa189
        pc = 0x5fa1b3; continue;
      case 0x5fa1b3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1b3: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf420) | 0) >>> 0)) | 0; // 5fa1b5: mov ecx, dword ptr [0x9cf420]
        R.m.w32(((R.eax + 0x468) | 0) >>> 0, (R.ecx >>> 0)); // 5fa1bb: mov dword ptr [eax + 0x468], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1c1: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x46c) | 0) >>> 0, (R.edi >>> 0)); // 5fa1c3: mov dword ptr [edx + 0x46c], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1c9: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x480) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa1cb: mov byte ptr [eax + 0x480], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1d1: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf29c) | 0) >>> 0)) | 0; // 5fa1d3: mov edx, dword ptr [0x9cf29c]
        R.m.w32(((R.ecx + 0x48a) | 0) >>> 0, (R.edx >>> 0)); // 5fa1d9: mov dword ptr [ecx + 0x48a], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1df: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x48e) | 0) >>> 0, (R.edi >>> 0)); // 5fa1e1: mov dword ptr [eax + 0x48e], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1e7: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x4a2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa1e9: mov byte ptr [ecx + 0x4a2], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1ef: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf428) | 0) >>> 0)) | 0; // 5fa1f1: mov eax, dword ptr [0x9cf428]
        R.m.w32(((R.edx + 0x4ac) | 0) >>> 0, (R.eax >>> 0)); // 5fa1f6: mov dword ptr [edx + 0x4ac], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa1fc: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x4b0) | 0) >>> 0, (R.edi >>> 0)); // 5fa1fe: mov dword ptr [ecx + 0x4b0], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa204: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x4c4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa206: mov byte ptr [edx + 0x4c4], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa20c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf504) | 0) >>> 0)) | 0; // 5fa20e: mov ecx, dword ptr [0x9cf504]
        R.m.w32(((R.eax + 0x4ce) | 0) >>> 0, (R.ecx >>> 0)); // 5fa214: mov dword ptr [eax + 0x4ce], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa21a: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x4d2) | 0) >>> 0, (R.edi >>> 0)); // 5fa21c: mov dword ptr [edx + 0x4d2], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa222: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x4e6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa224: mov byte ptr [eax + 0x4e6], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa22a: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5fa22c: mov edx, dword ptr [0x9cf218]
        R.m.w32(((R.ecx + 0x4f0) | 0) >>> 0, (R.edx >>> 0)); // 5fa232: mov dword ptr [ecx + 0x4f0], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa238: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x4f4) | 0) >>> 0, (R.edi >>> 0)); // 5fa23a: mov dword ptr [eax + 0x4f4], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa240: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x508) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa242: mov byte ptr [ecx + 0x508], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa248: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 5fa24a: mov eax, dword ptr [0x9cf260]
        R.m.w32(((R.edx + 0x512) | 0) >>> 0, (R.eax >>> 0)); // 5fa24f: mov dword ptr [edx + 0x512], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa255: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x516) | 0) >>> 0, (R.edi >>> 0)); // 5fa257: mov dword ptr [ecx + 0x516], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa25d: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x52a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa25f: mov byte ptr [edx + 0x52a], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa265: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 5fa267: mov ecx, dword ptr [0x9cf6e8]
        R.m.w32(((R.eax + 0x52e) | 0) >>> 0, (R.ecx >>> 0)); // 5fa26d: mov dword ptr [eax + 0x52e], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa273: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x532) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa275: mov word ptr [edx + 0x532], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa27c: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x54d) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa27e: mov word ptr [eax + 0x54d], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa285: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x54f) | 0) >>> 0, 0x0); // 5fa287: mov byte ptr [ecx + 0x54f], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa28e: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf45c) | 0) >>> 0)) | 0; // 5fa290: mov eax, dword ptr [0x9cf45c]
        R.m.w32(((R.edx + 0x534) | 0) >>> 0, (R.eax >>> 0)); // 5fa295: mov dword ptr [edx + 0x534], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa29b: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x538) | 0) >>> 0, (R.edi >>> 0)); // 5fa29d: mov dword ptr [ecx + 0x538], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2a3: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x54c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa2a5: mov byte ptr [edx + 0x54c], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2ab: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 5fa2ad: mov ecx, dword ptr [0x9cf6f0]
        R.m.w32(((R.eax + 0x550) | 0) >>> 0, (R.ecx >>> 0)); // 5fa2b3: mov dword ptr [eax + 0x550], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2b9: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x554) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa2bb: mov word ptr [edx + 0x554], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2c2: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x56f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa2c4: mov word ptr [eax + 0x56f], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2cb: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x571) | 0) >>> 0, 0x0); // 5fa2cd: mov byte ptr [ecx + 0x571], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2d4: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 5fa2d6: mov eax, dword ptr [0x9cf2c0]
        R.m.w32(((R.edx + 0x556) | 0) >>> 0, (R.eax >>> 0)); // 5fa2db: mov dword ptr [edx + 0x556], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2e1: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x55a) | 0) >>> 0, (R.edi >>> 0)); // 5fa2e3: mov dword ptr [ecx + 0x55a], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2e9: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x56e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa2eb: mov byte ptr [edx + 0x56e], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2f1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf6ec) | 0) >>> 0)) | 0; // 5fa2f3: mov ecx, dword ptr [0x9cf6ec]
        R.m.w32(((R.eax + 0x572) | 0) >>> 0, (R.ecx >>> 0)); // 5fa2f9: mov dword ptr [eax + 0x572], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa2ff: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x576) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa301: mov word ptr [edx + 0x576], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa308: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x591) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa30a: mov word ptr [eax + 0x591], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa311: mov ecx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 5fa313: push edi
        R.push(0x7cd); // 5fa314: push 0x7cd
        R.push(0x6); // 5fa319: push 6
        R.m.w8(((R.ecx + 0x593) | 0) >>> 0, 0x0); // 5fa31b: mov byte ptr [ecx + 0x593], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa322: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 5fa324: mov eax, dword ptr [0x9cf300]
        R.push(0x14); // 5fa329: push 0x14
        R.m.w32(((R.edx + 0x578) | 0) >>> 0, (R.eax >>> 0)); // 5fa32b: mov dword ptr [edx + 0x578], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa331: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x57c) | 0) >>> 0, (R.edi >>> 0)); // 5fa333: mov dword ptr [ecx + 0x57c], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa339: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x590) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa33b: mov byte ptr [edx + 0x590], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa341: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf7bc) | 0) >>> 0)) | 0; // 5fa343: mov ecx, dword ptr [0x9cf7bc]
        R.m.w32(((R.eax + 0x594) | 0) >>> 0, (R.ecx >>> 0)); // 5fa349: mov dword ptr [eax + 0x594], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa34f: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x598) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa351: mov word ptr [edx + 0x598], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa358: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x5b3) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa35a: mov word ptr [eax + 0x5b3], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa361: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x5b5) | 0) >>> 0, 0x0); // 5fa363: mov byte ptr [ecx + 0x5b5], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa36a: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 5fa36c: mov eax, dword ptr [0x9cf488]
        R.m.w32(((R.edx + 0x59a) | 0) >>> 0, (R.eax >>> 0)); // 5fa371: mov dword ptr [edx + 0x59a], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa377: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x59e) | 0) >>> 0, (R.edi >>> 0)); // 5fa379: mov dword ptr [ecx + 0x59e], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa37f: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x5b2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa381: mov byte ptr [edx + 0x5b2], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa387: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf7cc) | 0) >>> 0)) | 0; // 5fa389: mov ecx, dword ptr [0x9cf7cc]
        R.m.w32(((R.eax + 0x5b6) | 0) >>> 0, (R.ecx >>> 0)); // 5fa38f: mov dword ptr [eax + 0x5b6], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa395: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x5ba) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa397: mov word ptr [edx + 0x5ba], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa39e: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x5d5) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa3a0: mov word ptr [eax + 0x5d5], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3a7: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x5d7) | 0) >>> 0, 0x0); // 5fa3a9: mov byte ptr [ecx + 0x5d7], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3b0: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 5fa3b2: mov eax, dword ptr [0x9cf224]
        R.m.w32(((R.edx + 0x5bc) | 0) >>> 0, (R.eax >>> 0)); // 5fa3b7: mov dword ptr [edx + 0x5bc], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3bd: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x5c0) | 0) >>> 0, (R.edi >>> 0)); // 5fa3bf: mov dword ptr [ecx + 0x5c0], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3c5: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x5d4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa3c7: mov byte ptr [edx + 0x5d4], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3cd: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf76c) | 0) >>> 0)) | 0; // 5fa3cf: mov ecx, dword ptr [0x9cf76c]
        R.m.w32(((R.eax + 0x5d8) | 0) >>> 0, (R.ecx >>> 0)); // 5fa3d5: mov dword ptr [eax + 0x5d8], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3db: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x5dc) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa3dd: mov word ptr [edx + 0x5dc], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3e4: mov eax, dword ptr [esi]
        R.m.w16(((R.eax + 0x5f7) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa3e6: mov word ptr [eax + 0x5f7], bp
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3ed: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x5f9) | 0) >>> 0, 0x0); // 5fa3ef: mov byte ptr [ecx + 0x5f9], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa3f6: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf224) | 0) >>> 0)) | 0; // 5fa3f8: mov eax, dword ptr [0x9cf224]
        R.m.w32(((R.edx + 0x5de) | 0) >>> 0, (R.eax >>> 0)); // 5fa3fd: mov dword ptr [edx + 0x5de], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa403: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf3f4) | 0) >>> 0)) | 0; // 5fa405: mov edx, dword ptr [0x9cf3f4]
        R.m.w32(((R.ecx + 0x5e2) | 0) >>> 0, (R.edx >>> 0)); // 5fa40b: mov dword ptr [ecx + 0x5e2], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa411: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5fa413: lea ecx, [esp + 0x24]
        R.m.w8(((R.eax + 0x5f6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa417: mov byte ptr [eax + 0x5f6], bl
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5fa41d: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa422: mov eax, dword ptr [esi]
        R.ecx = (0x7cf) | 0; // 5fa424: mov ecx, 0x7cf
        R.eax = (R.add((R.eax >>> 0), 0x5fa, 32)) | 0; // 5fa429: add eax, 0x5fa
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x6); // 5fa42e: mov dword ptr [esp + 0x10], 6
        pc = 0x5fa436; continue;
      case 0x5fa436:
        R.edx = (R.m.u32(((0x9cf95c) | 0) >>> 0)) | 0; // 5fa436: mov edx, dword ptr [0x9cf95c]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fa43c: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5fa440: mov dword ptr [eax], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa442: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5fa447: mov word ptr [eax + 0x1f], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa44b: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x6); // 5fa44f: mov byte ptr [eax + 0x21], 6
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa453: add eax, 0x22
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5fa456: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fa457: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5fa458: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x5fa436; continue; } // 5fa45c: jne 0x5fa436
        pc = 0x5fa45e; continue;
      case 0x5fa45e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa45e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf420) | 0) >>> 0)) | 0; // 5fa460: mov ecx, dword ptr [0x9cf420]
        R.push((R.edi >>> 0)); // 5fa466: push edi
        R.push(0x7cd); // 5fa467: push 0x7cd
        R.m.w32(((R.eax + 0x600) | 0) >>> 0, (R.ecx >>> 0)); // 5fa46c: mov dword ptr [eax + 0x600], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa472: mov edx, dword ptr [esi]
        R.push(0x8); // 5fa474: push 8
        R.push(0x14); // 5fa476: push 0x14
        R.m.w32(((R.edx + 0x604) | 0) >>> 0, (R.edi >>> 0)); // 5fa478: mov dword ptr [edx + 0x604], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa47e: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x618) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa480: mov byte ptr [eax + 0x618], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa486: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 5fa488: mov edx, dword ptr [0x9cf4f8]
        R.m.w32(((R.ecx + 0x622) | 0) >>> 0, (R.edx >>> 0)); // 5fa48e: mov dword ptr [ecx + 0x622], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa494: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x626) | 0) >>> 0, (R.edi >>> 0)); // 5fa496: mov dword ptr [eax + 0x626], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa49c: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x63a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa49e: mov byte ptr [ecx + 0x63a], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4a4: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf218) | 0) >>> 0)) | 0; // 5fa4a6: mov eax, dword ptr [0x9cf218]
        R.m.w32(((R.edx + 0x644) | 0) >>> 0, (R.eax >>> 0)); // 5fa4ab: mov dword ptr [edx + 0x644], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4b1: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x648) | 0) >>> 0, (R.edi >>> 0)); // 5fa4b3: mov dword ptr [ecx + 0x648], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4b9: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x65c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa4bb: mov byte ptr [edx + 0x65c], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4c1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 5fa4c3: mov ecx, dword ptr [0x9cf3d0]
        R.m.w32(((R.eax + 0x666) | 0) >>> 0, (R.ecx >>> 0)); // 5fa4c9: mov dword ptr [eax + 0x666], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4cf: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x66a) | 0) >>> 0, (R.edi >>> 0)); // 5fa4d1: mov dword ptr [edx + 0x66a], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4d7: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x67e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa4d9: mov byte ptr [eax + 0x67e], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4df: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf4f4) | 0) >>> 0)) | 0; // 5fa4e1: mov edx, dword ptr [0x9cf4f4]
        R.m.w32(((R.ecx + 0x688) | 0) >>> 0, (R.edx >>> 0)); // 5fa4e7: mov dword ptr [ecx + 0x688], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4ed: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x68c) | 0) >>> 0, (R.edi >>> 0)); // 5fa4ef: mov dword ptr [eax + 0x68c], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4f5: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x6a0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa4f7: mov byte ptr [ecx + 0x6a0], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa4fd: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 5fa4ff: mov eax, dword ptr [0x9cf260]
        R.m.w32(((R.edx + 0x6aa) | 0) >>> 0, (R.eax >>> 0)); // 5fa504: mov dword ptr [edx + 0x6aa], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa50a: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x6ae) | 0) >>> 0, (R.edi >>> 0)); // 5fa50c: mov dword ptr [ecx + 0x6ae], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa512: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5fa514: lea ecx, [esp + 0x24]
        R.m.w8(((R.edx + 0x6c2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa518: mov byte ptr [edx + 0x6c2], bl
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 5fa51e: call 0x54a130
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa523: mov eax, dword ptr [esi]
        R.ecx = (0x7d0) | 0; // 5fa525: mov ecx, 0x7d0
        R.eax = (R.add((R.eax >>> 0), 0x6c6, 32)) | 0; // 5fa52a: add eax, 0x6c6
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x5); // 5fa52f: mov dword ptr [esp + 0x10], 5
        pc = 0x5fa537; continue;
      case 0x5fa537:
        R.edx = (R.m.u32(((0x9cf790) | 0) >>> 0)) | 0; // 5fa537: mov edx, dword ptr [0x9cf790]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5fa53d: mov word ptr [eax + 4], cx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5fa541: mov dword ptr [eax], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa543: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5fa548: mov word ptr [eax + 0x1f], dx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa54c: mov edx, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x21) | 0) >>> 0, 0x14); // 5fa550: mov byte ptr [eax + 0x21], 0x14
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa554: add eax, 0x22
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5fa557: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5fa55a: dec edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5fa55b: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x5fa537; continue; } // 5fa55f: jne 0x5fa537
        pc = 0x5fa561; continue;
      case 0x5fa561:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa561: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf390) | 0) >>> 0)) | 0; // 5fa563: mov ecx, dword ptr [0x9cf390]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5fa569: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.eax + 0x6cc) | 0) >>> 0, (R.ecx >>> 0)); // 5fa56d: mov dword ptr [eax + 0x6cc], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa573: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x6d0) | 0) >>> 0, (R.edi >>> 0)); // 5fa575: mov dword ptr [edx + 0x6d0], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa57b: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x6e4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa57d: mov byte ptr [eax + 0x6e4], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa583: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf46c) | 0) >>> 0)) | 0; // 5fa585: mov edx, dword ptr [0x9cf46c]
        R.m.w32(((R.ecx + 0x6ee) | 0) >>> 0, (R.edx >>> 0)); // 5fa58b: mov dword ptr [ecx + 0x6ee], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa591: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x6f2) | 0) >>> 0, (R.edi >>> 0)); // 5fa593: mov dword ptr [eax + 0x6f2], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa599: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x706) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa59b: mov byte ptr [ecx + 0x706], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5a1: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf36c) | 0) >>> 0)) | 0; // 5fa5a3: mov eax, dword ptr [0x9cf36c]
        R.m.w32(((R.edx + 0x710) | 0) >>> 0, (R.eax >>> 0)); // 5fa5a8: mov dword ptr [edx + 0x710], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5ae: mov ecx, dword ptr [esi]
        R.m.w32(((R.ecx + 0x714) | 0) >>> 0, (R.edi >>> 0)); // 5fa5b0: mov dword ptr [ecx + 0x714], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5b6: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x728) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa5b8: mov byte ptr [edx + 0x728], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5be: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 5fa5c0: mov ecx, dword ptr [0x9cf298]
        R.m.w32(((R.eax + 0x732) | 0) >>> 0, (R.ecx >>> 0)); // 5fa5c6: mov dword ptr [eax + 0x732], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5cc: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x736) | 0) >>> 0, (R.edi >>> 0)); // 5fa5ce: mov dword ptr [edx + 0x736], edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5d4: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x74a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa5d6: mov byte ptr [eax + 0x74a], bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5dc: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 5fa5de: mov edx, dword ptr [0x9cf484]
        R.m.w32(((R.ecx + 0x754) | 0) >>> 0, (R.edx >>> 0)); // 5fa5e4: mov dword ptr [ecx + 0x754], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5ea: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x758) | 0) >>> 0, (R.edi >>> 0)); // 5fa5ec: mov dword ptr [eax + 0x758], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5f2: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x76c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa5f4: mov byte ptr [ecx + 0x76c], bl
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa5fa: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf964) | 0) >>> 0)) | 0; // 5fa5fc: mov eax, dword ptr [0x9cf964]
        R.m.w32(((R.edx + 0x770) | 0) >>> 0, (R.eax >>> 0)); // 5fa601: mov dword ptr [edx + 0x770], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa607: mov ecx, dword ptr [esi]
        R.m.w16(((R.ecx + 0x774) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa609: mov word ptr [ecx + 0x774], bp
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa610: mov edx, dword ptr [esi]
        R.m.w16(((R.edx + 0x78f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5fa612: mov word ptr [edx + 0x78f], bp
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa619: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x791) | 0) >>> 0, 0x0); // 5fa61b: mov byte ptr [eax + 0x791], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa622: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 5fa624: mov edx, dword ptr [0x9cf484]
        R.m.w32(((R.ecx + 0x776) | 0) >>> 0, (R.edx >>> 0)); // 5fa62a: mov dword ptr [ecx + 0x776], edx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa630: mov eax, dword ptr [esi]
        R.m.w32(((R.eax + 0x77a) | 0) >>> 0, (R.edi >>> 0)); // 5fa632: mov dword ptr [eax + 0x77a], edi
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa638: mov ecx, dword ptr [esi]
        R.m.w8(((R.ecx + 0x78e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5fa63a: mov byte ptr [ecx + 0x78e], bl
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5fa640: cmp word ptr [esi + 4], bp
        if (R.cLE) { pc = 0x5fa711; continue; } // 5fa644: jle 0x5fa711
        pc = 0x5fa64a; continue;
      case 0x5fa64a:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fa64a: movsx eax, word ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa64f: mov edx, dword ptr [esi]
        R.ebp = ((R.eax >>> 0)) | 0; // 5fa651: mov ebp, eax
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 5fa653: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5fa656: add ebp, eax
        R.push(0x46); // 5fa658: push 0x46
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 5fa65a: shl ebp, 1
        R.eax = (((R.edx + R.ebp + 0x1f) | 0)) | 0; // 5fa65c: lea eax, [edx + ebp + 0x1f]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5fa660: mov dword ptr [esp + 0x20], eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5fa664: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5fa669: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5fa66b: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.sub((R.ecx >>> 0), 0x23, 32)) | 0; // 5fa66f: sub ecx, 0x23
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fa672: add esp, 4
        R.m.w16(((R.eax) | 0) >>> 0, R.add(R.m.u16(((R.eax) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 5fa675: add word ptr [eax], cx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa678: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fa67a: mov cl, byte ptr [edx + ebp + 0x1e]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 5fa67e: lea eax, [edx + ebp]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5fa681: cmp cl, bl
        if (R.zf) { pc = 0x5fa6fe; continue; } // 5fa683: je 0x5fa6fe
        pc = 0x5fa685; continue;
      case 0x5fa685:
        R.sub(R.m.u32(((R.eax + 0x12) | 0) >>> 0), (R.edi >>> 0), 32); // 5fa685: cmp dword ptr [eax + 0x12], edi
        if (!R.zf) { pc = 0x5fa68f; continue; } // 5fa688: jne 0x5fa68f
        pc = 0x5fa68a; continue;
      case 0x5fa68a:
        R.sub(R.m.u32(((R.eax + 0x1a) | 0) >>> 0), (R.edi >>> 0), 32); // 5fa68a: cmp dword ptr [eax + 0x1a], edi
        if (R.zf) { pc = 0x5fa6fe; continue; } // 5fa68d: je 0x5fa6fe
        pc = 0x5fa68f; continue;
      case 0x5fa68f:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5fa68f: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5fa693: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5fa69a: push eax
        R.push((R.ecx >>> 0)); // 5fa69b: push ecx
        R.push(0x0); // 5fa69c: push 0
        R.push(0x0); // 5fa69e: push 0
        R.push(0x9cf0d8); // 5fa6a0: push 0x9cf0d8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fa6a5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fa6aa: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5fa6ad: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5fa6b1: lea eax, [esp + 0x120]
        R.push(0x226); // 5fa6b8: push 0x226
        R.push((R.edx >>> 0)); // 5fa6bd: push edx
        R.push((R.eax >>> 0)); // 5fa6be: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fa6bf: call 0x90d130
        R.push((R.eax >>> 0)); // 5fa6c4: push eax
        R.push(0x9870e8); // 5fa6c5: push 0x9870e8
        R.push(0xae24d0); // 5fa6ca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fa6cf: call 0x944c9f
        R.push(0x0); // 5fa6d4: push 0
        R.push(0xae24d0); // 5fa6d6: push 0xae24d0
        R.push(0x9870e0); // 5fa6db: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fa6e0: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fa6e5: mov dword ptr [0xb67a34], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa6ef: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fa6f1: add esp, 0x24
        R.m.w32(((R.ecx + R.ebp + 0x12) | 0) >>> 0, (R.edi >>> 0)); // 5fa6f4: mov dword ptr [ecx + ebp + 0x12], edi
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fa6f8: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + R.ebp + 0x1a) | 0) >>> 0, (R.edi >>> 0)); // 5fa6fa: mov dword ptr [edx + ebp + 0x1a], edi
        pc = 0x5fa6fe; continue;
      case 0x5fa6fe:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa6fe: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5fa702: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x4) | 0) >>> 0), 16); // 5fa703: cmp ax, word ptr [esi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa707: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x5fa64a; continue; } // 5fa70b: jl 0x5fa64a
        pc = 0x5fa711; continue;
      case 0x5fa711:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5fa711: mov ecx, dword ptr [esp + 0x220]
        R.edi = (R.pop()) | 0; // 5fa718: pop edi
        R.esi = (R.pop()) | 0; // 5fa719: pop esi
        R.ebp = (R.pop()) | 0; // 5fa71a: pop ebp
        R.ebx = (R.pop()) | 0; // 5fa71b: pop ebx
        /* fs */ // 5fa71c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 5fa723: add esp, 0x21c
        return R.ret(0); // 5fa729: ret 
      default: throw new Error(`f_5f9970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
