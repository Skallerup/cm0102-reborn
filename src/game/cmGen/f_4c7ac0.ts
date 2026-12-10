// 0x4c7ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cd9c0=2tc, 4cda70=7tc, 4d07e0=1tc, 4d0c60=5c, 4d49a0=2tc, 4d6790=4c, 4d6d70=2c, 4da590=3tc, 53ab90=2, 53b620=1, 53c190=5, 5444a0=2, 544670=1, 5477d0=2, 547840=2, 549f70=4tc, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 54cdb0=2tc, 598370=0t, 5a0590=1tc, 600a50=5, 66f4e0=2, 7875e0=1c, 7a7eb0=1c, 7c5fe0=6tc, 802f80=4tc, 842c00=2tc, 849ce0=4tc, 85e410=0t, 866f60=0t, 867b50=0t, 867d30=0t, 868210=3tc, 896c60=4tc, 8c16b0=3tc, 8c1870=1tc, 8c1af0=5tc, 8c5cf0=3tc, 8c5e40=2tc, 8cca10=2tc, 8d0a70=1c, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c7ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c7ac0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c7ac0:
        R.push((R.ebp >>> 0)); // 4c7ac0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 4c7ac1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 4c7ac3: and esp, 0xfffffff8
        R.push(0xffffffff); // 4c7ac6: push -1
        R.push(0x956ce8); // 4c7ac8: push 0x956ce8
        R.eax = (0) | 0; // 4c7acd: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4c7ad3: push eax
        /* fs */ // 4c7ad4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x36c, 32)) | 0; // 4c7adb: sub esp, 0x36c
        R.push((R.ebx >>> 0)); // 4c7ae1: push ebx
        R.push((R.esi >>> 0)); // 4c7ae2: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c7ae3: mov esi, dword ptr [ebp + 8]
        R.ebx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4c7ae6: mov ebx, dword ptr [0xae23bc]
        R.push((R.edi >>> 0)); // 4c7aec: push edi
        R.push(0xffffffff); // 4c7aed: push -1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7aef: mov ax, word ptr [esi + 2]
        R.edi = ((R.ecx >>> 0)) | 0; // 4c7af3: mov edi, ecx
        R.push((R.eax >>> 0)); // 4c7af5: push eax
        R.push(0xb); // 4c7af6: push 0xb
        R.push(0x1f); // 4c7af8: push 0x1f
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 4c7afa: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 4c7afe: mov dword ptr [esp + 0x1c], edi
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 4c7b02: mov byte ptr [esp + 0x27], 0
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 4c7b07: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c7b0c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c7b0e: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 4c7b11: mov dword ptr [esp + 0x30], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7b15: mov ax, word ptr [esp + 0x32]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 4c7b1a: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 4c7b1e: mov dword ptr [esp + 0x34], edx
        if (!R.zf) { pc = 0x4c7b2e; continue; } // 4c7b22: jne 0x4c7b2e
        pc = 0x4c7b24; continue;
      case 0x4c7b24:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 4c7b24: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x4c7b2e; continue; } // 4c7b27: jne 0x4c7b2e
        pc = 0x4c7b29; continue;
      case 0x4c7b29:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 4c7b29: mov byte ptr [esp + 0x17], 1
        pc = 0x4c7b2e; continue;
      case 0x4c7b2e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7b2e: mov al, byte ptr [ebp + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c7b31: test al, al
        if (!R.zf) { pc = 0x4c7c79; continue; } // 4c7b33: jne 0x4c7c79
        pc = 0x4c7b39; continue;
      case 0x4c7b39:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4c7b39: lea ecx, [esp + 0x20]
        R.push(0x7); // 4c7b3d: push 7
        R.push((R.ecx >>> 0)); // 4c7b3f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7b40: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b42: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4c7b47: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7b4b: push eax
        R.push((R.edx >>> 0)); // 4c7b4c: push edx
        R.ecx = (0xae1048) | 0; // 4c7b4d: mov ecx, 0xae1048
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b52: call 0x417c10
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4c7b57: lea eax, [esp + 0x20]
        R.push(0x1e); // 4c7b5b: push 0x1e
        R.push((R.eax >>> 0)); // 4c7b5d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7b5e: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b60: call 0x54c5b0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4c7b65: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7b69: push eax
        R.push((R.ecx >>> 0)); // 4c7b6a: push ecx
        R.ecx = (0xae1030) | 0; // 4c7b6b: mov ecx, 0xae1030
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b70: call 0x417c10
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4c7b75: lea edx, [esp + 0x20]
        R.push(0x3c); // 4c7b79: push 0x3c
        R.push((R.edx >>> 0)); // 4c7b7b: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7b7c: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b7e: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c7b83: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4c7b84: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 4c7b88: push eax
        R.ecx = (0xae1058) | 0; // 4c7b89: mov ecx, 0xae1058
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b8e: call 0x417c10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4c7b93: lea ecx, [esp + 0x20]
        R.push(0x5b); // 4c7b97: push 0x5b
        R.push((R.ecx >>> 0)); // 4c7b99: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7b9a: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7b9c: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4c7ba1: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7ba5: push eax
        R.push((R.edx >>> 0)); // 4c7ba6: push edx
        R.ecx = (0xae1010) | 0; // 4c7ba7: mov ecx, 0xae1010
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7bac: call 0x417c10
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4c7bb1: lea eax, [esp + 0x20]
        R.push(0x79); // 4c7bb5: push 0x79
        R.push((R.eax >>> 0)); // 4c7bb7: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7bb8: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7bba: call 0x54c5b0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4c7bbf: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7bc3: push eax
        R.push((R.ecx >>> 0)); // 4c7bc4: push ecx
        R.ecx = (0xae1060) | 0; // 4c7bc5: mov ecx, 0xae1060
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7bca: call 0x417c10
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4c7bcf: lea edx, [esp + 0x20]
        R.push(0x98); // 4c7bd3: push 0x98
        R.push((R.edx >>> 0)); // 4c7bd8: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7bd9: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7bdb: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c7be0: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4c7be1: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 4c7be5: push eax
        R.ecx = (0xae1040) | 0; // 4c7be6: mov ecx, 0xae1040
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7beb: call 0x417c10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4c7bf0: lea ecx, [esp + 0x20]
        R.push(0xb6); // 4c7bf4: push 0xb6
        R.push((R.ecx >>> 0)); // 4c7bf9: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7bfa: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7bfc: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4c7c01: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7c05: push eax
        R.push((R.edx >>> 0)); // 4c7c06: push edx
        R.ecx = (0xae1090) | 0; // 4c7c07: mov ecx, 0xae1090
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c0c: call 0x417c10
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4c7c11: lea eax, [esp + 0x20]
        R.push(0x16d); // 4c7c15: push 0x16d
        R.push((R.eax >>> 0)); // 4c7c1a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7c1b: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c1d: call 0x54c5b0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4c7c22: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7c26: push eax
        R.push((R.ecx >>> 0)); // 4c7c27: push ecx
        R.ecx = (0xae1068) | 0; // 4c7c28: mov ecx, 0xae1068
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c2d: call 0x417c10
        R.push(0x226); // 4c7c32: push 0x226
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 4c7c37: lea edx, [esp + 0x24]
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7c3b: mov ecx, esi
        R.push((R.edx >>> 0)); // 4c7c3d: push edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c3e: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c7c43: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4c7c44: lea eax, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 4c7c48: push eax
        R.ecx = (0xae1008) | 0; // 4c7c49: mov ecx, 0xae1008
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c4e: call 0x417c10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4c7c53: lea ecx, [esp + 0x20]
        R.push(0x447); // 4c7c57: push 0x447
        R.push((R.ecx >>> 0)); // 4c7c5c: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7c5d: mov ecx, esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c5f: call 0x54c5b0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4c7c64: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 4c7c68: push eax
        R.push((R.edx >>> 0)); // 4c7c69: push edx
        R.ecx = (0xae1020) | 0; // 4c7c6a: mov ecx, 0xae1020
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c7c6f: call 0x417c10
        pc = 0x4c9dd8; continue; // 4c7c74: jmp 0x4c9dd8
      case 0x4c7c79:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4c7c79: cmp al, 2
        if (!R.zf) { pc = 0x4c9dd8; continue; } // 4c7c7b: jne 0x4c9dd8
        pc = 0x4c7c81; continue;
      case 0x4c7c81:
        R.ecx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 4c7c81: mov ecx, dword ptr [edi + 0x2c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c7c84: xor eax, eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4c7c86: cmp ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c7c88: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x4c7d63; continue; } // 4c7c8c: jle 0x4c7d63
        pc = 0x4c7c92; continue;
      case 0x4c7c92:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4c7c92: mov dword ptr [esp + 0x10], eax
        pc = 0x4c7c96; continue;
      case 0x4c7c96:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c7c96: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c7c98: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 4c7c9b: mov edx, dword ptr [edi + 0x28]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 4c7c9e: mov dword ptr [esp + 0x3c], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7ca2: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 4c7ca6: mov dword ptr [esp + 0x40], ecx
        R.ecx = (((R.edx + R.eax) | 0)) | 0; // 4c7caa: lea ecx, [edx + eax]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x8) | 0) >>> 0)) | 0; // 4c7cad: mov eax, dword ptr [edx + eax + 8]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 4c7cb1: add ecx, 0xc
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7cb4: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4c7cb7: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4c7cba: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7cc0: lea eax, [eax + eax*4]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edx + R.eax * 2 + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4c7cc3: movsx ax, byte ptr [edx + eax*2 + 0x59]
        R.edx = (0x19) | 0; // 4c7cc9: mov edx, 0x19
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7cce: sub edx, eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4c7cd0: lea eax, [esp + 0x20]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 4c7cd4: shl edx, 1
        R.push((R.edx >>> 0)); // 4c7cd6: push edx
        R.push((R.eax >>> 0)); // 4c7cd7: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c7cd8: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7cdd: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7ce1: mov dx, word ptr [esp + 0x3e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4c7ce6: cmp dx, cx
        if (!R.cBE) { pc = 0x4c7d00; continue; } // 4c7ce9: ja 0x4c7d00
        pc = 0x4c7ceb; continue;
      case 0x4c7ceb:
        if (R.cf) { pc = 0x4c7d44; continue; } // 4c7ceb: jb 0x4c7d44
        pc = 0x4c7ced; continue;
      case 0x4c7ced:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7ced: mov dx, word ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c7cf2: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4c7cf4: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c7cf7: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4c7cfa: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7cfc: test eax, eax
        if (R.zf) { pc = 0x4c7d44; continue; } // 4c7cfe: je 0x4c7d44
        pc = 0x4c7d00; continue;
      case 0x4c7d00:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4c7d00: mov eax, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4c7d04: mov edx, dword ptr [eax + 0x2c]
        R.edi = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 4c7d07: mov edi, dword ptr [eax + 0x28]
        R.ecx = (((R.edx * 8) | 0)) | 0; // 4c7d0a: lea ecx, [edx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4c7d11: sub ecx, edx
        R.edx = (((R.edi + R.ecx * 2) | 0)) | 0; // 4c7d13: lea edx, [edi + ecx*2]
        R.esi = (((R.ecx + R.edx + -0x15) | 0)) | 0; // 4c7d16: lea esi, [ecx + edx - 0x15]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7d1a: mov edx, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 4c7d1e: add edi, edx
        R.ecx = (0x5) | 0; // 4c7d20: mov ecx, 5
        R.str('rep movsd'); // 4c7d25: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c7d27: mov ecx, dword ptr [esp + 0x18]
        R.str('movsb'); // 4c7d2b: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 4c7d2c: mov esi, dword ptr [eax + 0x2c]
        R.edi = ((R.eax >>> 0)) | 0; // 4c7d2f: mov edi, eax
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 4c7d31: dec esi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4c7d32: dec ecx
        R.edx = (R.sub((R.edx >>> 0), 0x15, 32)) | 0; // 4c7d33: sub edx, 0x15
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 4c7d36: mov dword ptr [eax + 0x2c], esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c7d39: mov esi, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4c7d3c: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4c7d40: mov dword ptr [esp + 0x10], edx
        pc = 0x4c7d44; continue;
      case 0x4c7d44:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c7d44: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7d48: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 4c7d4c: mov ecx, dword ptr [edi + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c7d4f: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x15, 32)) | 0; // 4c7d50: add edx, 0x15
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c7d53: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c7d55: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4c7d59: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x4c7c96; continue; } // 4c7d5d: jl 0x4c7c96
        pc = 0x4c7d63; continue;
      case 0x4c7d63:
        R.eax = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 4c7d63: mov eax, dword ptr [edi + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7d66: test eax, eax
        if (R.zf) { pc = 0x4c7d7e; continue; } // 4c7d68: je 0x4c7d7e
        pc = 0x4c7d6a; continue;
      case 0x4c7d6a:
        R.push(0x4dc970); // 4c7d6a: push 0x4dc970
        R.push(0x15); // 4c7d6f: push 0x15
        R.push((R.eax >>> 0)); // 4c7d71: push eax
        R.eax = (R.m.u32(((R.edi + 0x28) | 0) >>> 0)) | 0; // 4c7d72: mov eax, dword ptr [edi + 0x28]
        R.push((R.eax >>> 0)); // 4c7d75: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4c7d76: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c7d7b: add esp, 0x10
        pc = 0x4c7d7e; continue;
      case 0x4c7d7e:
        R.fpush(R.m.s32(((0xae2364) | 0) >>> 0)); // 4c7d7e: fild dword ptr [0xae2364]
        R.st[0] = R.st[0] * 0.004; // 4c7d84: fmul qword ptr [0x968d60]
        R.ftol(); // 4c7d8a: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 4c7d8f: mov esi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7d91: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c7d95: test al, al
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.esi >>> 0)); // 4c7d97: mov dword ptr [esp + 0x3c], esi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 4c7d9b: mov dword ptr [esp + 0x38], 0
        if (R.zf) { pc = 0x4c7dcb; continue; } // 4c7da3: je 0x4c7dcb
        pc = 0x4c7da5; continue;
      case 0x4c7da5:
        R.push(0x9a820c); // 4c7da5: push 0x9a820c
        R.push(0xde1f64); // 4c7daa: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c7daf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c7db4: add esp, 8
        R.ecx = (0xb74450) | 0; // 4c7db7: mov ecx, 0xb74450
        R.push(0xffffffff); // 4c7dbc: push -1
        R.push((R.esi >>> 0)); // 4c7dbe: push esi
        R.push(0x0); // 4c7dbf: push 0
        R.push(0xde1f64); // 4c7dc1: push 0xde1f64
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 4c7dc6: call 0x802f80
        pc = 0x4c7dcb; continue;
      case 0x4c7dcb:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c7dcb: mov eax, dword ptr [0xae2364]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 4c7dd0: mov dword ptr [esp + 0x18], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7dd8: test eax, eax
        if (R.cLE) { pc = 0x4c9d40; continue; } // 4c7dda: jle 0x4c9d40
        pc = 0x4c7de0; continue;
      case 0x4c7de0:
        R.sub(R.m.u8(((R.ebp + 0x10) | 0) >>> 0), 0x1, 8); // 4c7de0: cmp byte ptr [ebp + 0x10], 1
        if (!R.zf) { pc = 0x4c9d40; continue; } // 4c7de4: jne 0x4c9d40
        pc = 0x4c7dea; continue;
      case 0x4c7dea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7dea: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c7dee: test al, al
        if (R.zf) { pc = 0x4c7e34; continue; } // 4c7df0: je 0x4c7e34
        pc = 0x4c7df2; continue;
      case 0x4c7df2:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c7df2: mov eax, dword ptr [esp + 0x18]
        R.ecx = (0xfa) | 0; // 4c7df6: mov ecx, 0xfa
        R.edx = R.eax < 0 ? -1 : 0; // 4c7dfb: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4c7dfc: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4c7dfe: test edx, edx
        if (!R.zf) { pc = 0x4c7e34; continue; } // 4c7e00: jne 0x4c7e34
        pc = 0x4c7e02; continue;
      case 0x4c7e02:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4c7e02: mov esi, dword ptr [esp + 0x38]
        R.push(0x9a820c); // 4c7e06: push 0x9a820c
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 4c7e0b: inc esi
        R.push(0xde1f64); // 4c7e0c: push 0xde1f64
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.esi >>> 0)); // 4c7e11: mov dword ptr [esp + 0x40], esi
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c7e15: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 4c7e1a: mov edx, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c7e1e: add esp, 8
        R.ecx = (0xb74450) | 0; // 4c7e21: mov ecx, 0xb74450
        R.push(0xffffffff); // 4c7e26: push -1
        R.push((R.edx >>> 0)); // 4c7e28: push edx
        R.push((R.esi >>> 0)); // 4c7e29: push esi
        R.push(0xde1f64); // 4c7e2a: push 0xde1f64
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 4c7e2f: call 0x802f80
        pc = 0x4c7e34; continue;
      case 0x4c7e34:
        R.eax = (R.m.u32(((0xdd711c) | 0) >>> 0)) | 0; // 4c7e34: mov eax, dword ptr [0xdd711c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7e39: test eax, eax
        if (!R.zf) { pc = 0x4c7ec5; continue; } // 4c7e3b: jne 0x4c7ec5
        pc = 0x4c7e41; continue;
      case 0x4c7e41:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4c7e41: test ebx, ebx
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c7e43: je 0x4c9d26
        pc = 0x4c7e49; continue;
      case 0x4c7e49:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c7e49: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c7e4b: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c7e51: cmp eax, ecx
        if (!R.cL) { pc = 0x4c9d26; continue; } // 4c7e53: jge 0x4c9d26
        pc = 0x4c7e59; continue;
      case 0x4c7e59:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c7e59: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7e5f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c7e62: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7e65: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4c7e67: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7e6a: test eax, eax
        if (R.cL) { pc = 0x4c9d26; continue; } // 4c7e6c: jl 0x4c9d26
        pc = 0x4c7e72; continue;
      case 0x4c7e72:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c7e72: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7e74: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c7e77: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c7e7a: add eax, ecx
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c7e7c: je 0x4c9d26
        pc = 0x4c7e82; continue;
      case 0x4c7e82:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c7e82: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4c7e85: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4c7e87: mov ecx, dword ptr [ecx + 4]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.edx >>> 0)); // 4c7e8a: mov dword ptr [esp + 0x88], edx
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 4c7e91: mov dword ptr [esp + 0x8c], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c7e98: mov cx, word ptr [esp + 0x8a]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2f) | 0) >>> 0), 16); // 4c7ea0: cmp cx, word ptr [eax + 0x2f]
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c7ea4: jne 0x4c9d26
        pc = 0x4c7eaa; continue;
      case 0x4c7eaa:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2d) | 0) >>> 0), 16); // 4c7eaa: cmp dx, word ptr [eax + 0x2d]
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c7eae: jne 0x4c9d26
        pc = 0x4c7eb4; continue;
      case 0x4c7eb4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7eb4: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc1, 8)) & 0xff) << 0)) | 0; // 4c7eb7: and dl, 0xc1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 4c7eba: or dl, 1
        R.m.w8(((R.eax + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c7ebd: mov byte ptr [eax + 0x35], dl
        pc = 0x4c9d26; continue; // 4c7ec0: jmp 0x4c9d26
      case 0x4c7ec5:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4c7ec5: test ebx, ebx
        if (!R.zf) { pc = 0x4c7ecd; continue; } // 4c7ec7: jne 0x4c7ecd
        pc = 0x4c7ec9; continue;
      case 0x4c7ec9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c7ec9: xor eax, eax
        pc = 0x4c7f04; continue; // 4c7ecb: jmp 0x4c7f04
      case 0x4c7ecd:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c7ecd: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c7ecf: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c7ed5: cmp eax, ecx
        if (R.cL) { pc = 0x4c7edd; continue; } // 4c7ed7: jl 0x4c7edd
        pc = 0x4c7ed9; continue;
      case 0x4c7ed9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c7ed9: xor eax, eax
        pc = 0x4c7f04; continue; // 4c7edb: jmp 0x4c7f04
      case 0x4c7edd:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c7edd: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7ee3: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c7ee6: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7ee9: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4c7eeb: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7eee: test eax, eax
        if (!R.cL) { pc = 0x4c7ef6; continue; } // 4c7ef0: jge 0x4c7ef6
        pc = 0x4c7ef2; continue;
      case 0x4c7ef2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c7ef2: xor eax, eax
        pc = 0x4c7f04; continue; // 4c7ef4: jmp 0x4c7f04
      case 0x4c7ef6:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4c7ef6: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7efc: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c7eff: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4c7f02: add eax, dword ptr [ecx]
        pc = 0x4c7f04; continue;
      case 0x4c7f04:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7f04: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4c7f06: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4c7f25; continue; } // 4c7f0b: je 0x4c7f25
        pc = 0x4c7f0d; continue;
      case 0x4c7f0d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c7f0d: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c7f10: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c7f16: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c7f19: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7f1c: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7f1e: add ecx, eax
        R.ecx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c7f20: lea ecx, [ecx + edx*4]
        pc = 0x4c7f27; continue; // 4c7f23: jmp 0x4c7f27
      case 0x4c7f25:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c7f25: xor ecx, ecx
        pc = 0x4c7f27; continue;
      case 0x4c7f27:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4c7f27: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4c7f29: mov dword ptr [esp + 0x10], ecx
        if (!R.zf) { pc = 0x4c7f33; continue; } // 4c7f2d: jne 0x4c7f33
        pc = 0x4c7f2f; continue;
      case 0x4c7f2f:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4c7f2f: xor esi, esi
        pc = 0x4c7f65; continue; // 4c7f31: jmp 0x4c7f65
      case 0x4c7f33:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c7f33: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c7f35: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c7f3b: cmp eax, edx
        if (R.cL) { pc = 0x4c7f43; continue; } // 4c7f3d: jl 0x4c7f43
        pc = 0x4c7f3f; continue;
      case 0x4c7f3f:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4c7f3f: xor esi, esi
        pc = 0x4c7f65; continue; // 4c7f41: jmp 0x4c7f65
      case 0x4c7f43:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c7f43: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c7f46: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7f49: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c7f4b: mov eax, dword ptr [0xae2d0c]
        R.esi = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4c7f50: mov esi, dword ptr [edx + eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c7f53: test esi, esi
        if (!R.cL) { pc = 0x4c7f5b; continue; } // 4c7f55: jge 0x4c7f5b
        pc = 0x4c7f57; continue;
      case 0x4c7f57:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 4c7f57: xor esi, esi
        pc = 0x4c7f65; continue; // 4c7f59: jmp 0x4c7f65
      case 0x4c7f5b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c7f5b: mov eax, dword ptr [edi]
        R.esi = (((R.esi + R.esi * 4) | 0)) | 0; // 4c7f5d: lea esi, [esi + esi*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4c7f60: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4c7f63: add esi, eax
        pc = 0x4c7f65; continue;
      case 0x4c7f65:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4c7f65: test ecx, ecx
        if (R.zf) { pc = 0x4c8070; continue; } // 4c7f67: je 0x4c8070
        pc = 0x4c7f6d; continue;
      case 0x4c7f6d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c7f6d: test esi, esi
        if (R.zf) { pc = 0x4c8070; continue; } // 4c7f6f: je 0x4c8070
        pc = 0x4c7f75; continue;
      case 0x4c7f75:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7f75: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 4c7f79: push 0
        R.push(0x0); // 4c7f7b: push 0
        R.push(0x1); // 4c7f7d: push 1
        R.push(0x1); // 4c7f7f: push 1
        R.push((R.ecx >>> 0)); // 4c7f81: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c7f82: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c7f87: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7f8a: test eax, eax
        if (R.zf) { pc = 0x4c7fe6; continue; } // 4c7f8c: je 0x4c7fe6
        pc = 0x4c7f8e; continue;
      case 0x4c7f8e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7f8e: mov dl, byte ptr [ebx + 0x3d]
        R.push((R.edx >>> 0)); // 4c7f91: push edx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c7f92: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7f97: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7f9a: test eax, eax
        if (R.zf) { pc = 0x4c7fe6; continue; } // 4c7f9c: je 0x4c7fe6
        pc = 0x4c7f9e; continue;
      case 0x4c7f9e:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x4, 8); // 4c7f9e: test byte ptr [esi + 0x4e], 4
        if (R.zf) { pc = 0x4c7fc1; continue; } // 4c7fa2: je 0x4c7fc1
        pc = 0x4c7fa4; continue;
      case 0x4c7fa4:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c7fa4: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7fa7: test eax, eax
        if (R.zf) { pc = 0x4c7fc1; continue; } // 4c7fa9: je 0x4c7fc1
        pc = 0x4c7fab; continue;
      case 0x4c7fab:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c7fab: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 4c7faf: push 1
        R.push(0xffffffff); // 4c7fb1: push -1
        R.push(0x0); // 4c7fb3: push 0
        R.push((R.eax >>> 0)); // 4c7fb5: push eax
        R.push((R.ebx >>> 0)); // 4c7fb6: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c7fb7: mov ecx, edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4c7fb9: call 0x4d0c60
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 4c7fbe: mov dword ptr [ebx + 0x52], eax
        pc = 0x4c7fc1; continue;
      case 0x4c7fc1:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c7fc1: mov ecx, esi
        R.call(0x867b50, { n: 0, thisEcx: true, calleeClean: false }); // 4c7fc3: call 0x867b50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7fc8: test eax, eax
        if (R.zf) { pc = 0x4c8077; continue; } // 4c7fca: je 0x4c8077
        pc = 0x4c7fd0; continue;
      case 0x4c7fd0:
        R.esi = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4c7fd0: mov esi, dword ptr [esi + 0x21]
        R.eax = (R.m.u32(((R.ebx + 0x52) | 0) >>> 0)) | 0; // 4c7fd3: mov eax, dword ptr [ebx + 0x52]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 4c7fd6: cmp eax, esi
        if (R.cLE) { pc = 0x4c8077; continue; } // 4c7fd8: jle 0x4c8077
        pc = 0x4c7fde; continue;
      case 0x4c7fde:
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, (R.esi >>> 0)); // 4c7fde: mov dword ptr [ebx + 0x52], esi
        pc = 0x4c8077; continue; // 4c7fe1: jmp 0x4c8077
      case 0x4c7fe6:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c7fe6: test esi, esi
        if (R.zf) { pc = 0x4c8070; continue; } // 4c7fe8: je 0x4c8070
        pc = 0x4c7fee; continue;
      case 0x4c7fee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c7fee: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c7ff1: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c7ff2: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c7ff7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c7ffa: test eax, eax
        if (R.zf) { pc = 0x4c804b; continue; } // 4c7ffc: je 0x4c804b
        pc = 0x4c7ffe; continue;
      case 0x4c7ffe:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c7ffe: mov edx, dword ptr [ebp + 8]
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 4c8001: movsx eax, word ptr [edx]
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 4c8004: and eax, 0x80000001
        if (!R.sf) { pc = 0x4c8010; continue; } // 4c8009: jns 0x4c8010
        pc = 0x4c800b; continue;
      case 0x4c800b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c800b: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 4c800c: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c800f: inc eax
        pc = 0x4c8010; continue;
      case 0x4c8010:
        if (R.zf) { pc = 0x4c8077; continue; } // 4c8010: je 0x4c8077
        pc = 0x4c8012; continue;
      case 0x4c8012:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8012: mov cl, byte ptr [esi + 0x4e]
        R.push(0x0); // 4c8015: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 4c8017: or cl, 4
        R.push(0xffffffff); // 4c801a: push -1
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c801c: mov byte ptr [esi + 0x4e], cl
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c801f: mov ecx, dword ptr [esp + 0x18]
        R.push(0x0); // 4c8023: push 0
        R.push((R.ecx >>> 0)); // 4c8025: push ecx
        R.push((R.ebx >>> 0)); // 4c8026: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8027: mov ecx, edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4c8029: call 0x4d0c60
        R.ecx = ((R.esi >>> 0)) | 0; // 4c802e: mov ecx, esi
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 4c8030: mov dword ptr [ebx + 0x52], eax
        R.call(0x867b50, { n: 0, thisEcx: true, calleeClean: false }); // 4c8033: call 0x867b50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8038: test eax, eax
        if (R.zf) { pc = 0x4c8077; continue; } // 4c803a: je 0x4c8077
        pc = 0x4c803c; continue;
      case 0x4c803c:
        R.esi = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4c803c: mov esi, dword ptr [esi + 0x21]
        R.eax = (R.m.u32(((R.ebx + 0x52) | 0) >>> 0)) | 0; // 4c803f: mov eax, dword ptr [ebx + 0x52]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 4c8042: cmp eax, esi
        if (R.cLE) { pc = 0x4c8077; continue; } // 4c8044: jle 0x4c8077
        pc = 0x4c8046; continue;
      case 0x4c8046:
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, (R.esi >>> 0)); // 4c8046: mov dword ptr [ebx + 0x52], esi
        pc = 0x4c8077; continue; // 4c8049: jmp 0x4c8077
      case 0x4c804b:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c804b: test esi, esi
        if (R.zf) { pc = 0x4c8070; continue; } // 4c804d: je 0x4c8070
        pc = 0x4c804f; continue;
      case 0x4c804f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c804f: mov cl, byte ptr [esi + 0x4e]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c8052: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 4c8056: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 4c8058: or cl, 4
        R.push(0xffffffff); // 4c805b: push -1
        R.push(0x0); // 4c805d: push 0
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c805f: mov byte ptr [esi + 0x4e], cl
        R.push((R.edx >>> 0)); // 4c8062: push edx
        R.push((R.ebx >>> 0)); // 4c8063: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8064: mov ecx, edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 4c8066: call 0x4d0c60
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 4c806b: mov dword ptr [ebx + 0x52], eax
        pc = 0x4c8077; continue; // 4c806e: jmp 0x4c8077
      case 0x4c8070:
        R.m.w32(((R.ebx + 0x52) | 0) >>> 0, 0x0); // 4c8070: mov dword ptr [ebx + 0x52], 0
        pc = 0x4c8077; continue;
      case 0x4c8077:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4c8077: xor edx, edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 4c8079: cmp ebx, edx
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c807b: je 0x4c9d26
        pc = 0x4c8081; continue;
      case 0x4c8081:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c8081: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c8083: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c8089: cmp eax, ecx
        if (R.cL) { pc = 0x4c8096; continue; } // 4c808b: jl 0x4c8096
        pc = 0x4c808d; continue;
      case 0x4c808d:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4c808d: mov dword ptr [esp + 0xc], edx
        pc = 0x4c8119; continue; // 4c8091: jmp 0x4c8119
      case 0x4c8096:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c8096: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8099: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c809c: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c809e: mov eax, dword ptr [0xae2d0c]
        R.ecx = (((R.ecx + R.eax + 0x4) | 0)) | 0; // 4c80a3: lea ecx, [ecx + eax + 4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4c80a7: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c80a9: cmp eax, edx
        if (!R.cL) { pc = 0x4c80b3; continue; } // 4c80ab: jge 0x4c80b3
        pc = 0x4c80ad; continue;
      case 0x4c80ad:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4c80ad: mov dword ptr [esp + 0xc], edx
        pc = 0x4c8119; continue; // 4c80b1: jmp 0x4c8119
      case 0x4c80b3:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c80b3: mov edx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c80b5: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c80b8: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4c80bb: add eax, edx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4c80bd: mov dword ptr [esp + 0xc], eax
        if (R.zf) { pc = 0x4c8119; continue; } // 4c80c1: je 0x4c8119
        pc = 0x4c80c3; continue;
      case 0x4c80c3:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c80c3: mov edx, dword ptr [ebp + 8]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4c80c6: mov esi, dword ptr [edx]
        R.edx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4c80c8: mov edx, dword ptr [edx + 4]
        R.m.w32(((R.esp + 0xb0) | 0) >>> 0, (R.esi >>> 0)); // 4c80cb: mov dword ptr [esp + 0xb0], esi
        R.m.w32(((R.esp + 0xb4) | 0) >>> 0, (R.edx >>> 0)); // 4c80d2: mov dword ptr [esp + 0xb4], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xb2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c80d9: mov dx, word ptr [esp + 0xb2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2f) | 0) >>> 0), 16); // 4c80e1: cmp dx, word ptr [eax + 0x2f]
        if (!R.zf) { pc = 0x4c8119; continue; } // 4c80e5: jne 0x4c8119
        pc = 0x4c80e7; continue;
      case 0x4c80e7:
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2d) | 0) >>> 0), 16); // 4c80e7: cmp si, word ptr [eax + 0x2d]
        if (!R.zf) { pc = 0x4c8119; continue; } // 4c80eb: jne 0x4c8119
        pc = 0x4c80ed; continue;
      case 0x4c80ed:
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c80ed: mov edx, dword ptr [ebx + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4c80f0: test edx, edx
        if (!R.zf) { pc = 0x4c80fc; continue; } // 4c80f2: jne 0x4c80fc
        pc = 0x4c80f4; continue;
      case 0x4c80f4:
        R.m.w32(((R.ecx) | 0) >>> 0, 0xffffffff); // 4c80f4: mov dword ptr [ecx], 0xffffffff
        pc = 0x4c8119; continue; // 4c80fa: jmp 0x4c8119
      case 0x4c80fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c80fc: mov al, byte ptr [eax + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c80ff: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 4c8101: cmp al, 7
        if (R.zf) { pc = 0x4c8111; continue; } // 4c8103: je 0x4c8111
        pc = 0x4c8105; continue;
      case 0x4c8105:
        R.push(0x0); // 4c8105: push 0
        R.push(0x6); // 4c8107: push 6
        R.push((R.ebx >>> 0)); // 4c8109: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c810a: mov ecx, edi
        R.call(0x4da590, { n: 3, thisEcx: true, calleeClean: true }); // 4c810c: call 0x4da590
        pc = 0x4c8111; continue;
      case 0x4c8111:
        R.push((R.ebx >>> 0)); // 4c8111: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8112: mov ecx, edi
        R.call(0x4d07e0, { n: 1, thisEcx: true, calleeClean: true }); // 4c8114: call 0x4d07e0
        pc = 0x4c8119; continue;
      case 0x4c8119:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c8119: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c811b: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c8121: cmp eax, ecx
        if (!R.cL) { pc = 0x4c9d26; continue; } // 4c8123: jge 0x4c9d26
        pc = 0x4c8129; continue;
      case 0x4c8129:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c8129: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c812f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8132: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8135: sub ecx, eax
        R.esi = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4c8137: mov esi, dword ptr [ecx + edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c813a: test esi, esi
        if (R.cL) { pc = 0x4c9d26; continue; } // 4c813c: jl 0x4c9d26
        pc = 0x4c8142; continue;
      case 0x4c8142:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c8142: mov eax, dword ptr [edi]
        R.esi = (((R.esi + R.esi * 4) | 0)) | 0; // 4c8144: lea esi, [esi + esi*4]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 4c8147: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4c814a: add esi, eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c814c: je 0x4c9d26
        pc = 0x4c8152; continue;
      case 0x4c8152:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8152: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8155: test eax, eax
        if (R.zf) { pc = 0x4c847f; continue; } // 4c8157: je 0x4c847f
        pc = 0x4c815d; continue;
      case 0x4c815d:
        R.eax = (R.m.u32(((0xae2334) | 0) >>> 0)) | 0; // 4c815d: mov eax, dword ptr [0xae2334]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8162: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((0xae2330) | 0) >>> 0)) | 0; // 4c8165: mov ecx, dword ptr [0xae2330]
        R.m.w32(((R.esp + 0xc4) | 0) >>> 0, (R.eax >>> 0)); // 4c816b: mov dword ptr [esp + 0xc4], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8172: mov ax, word ptr [edx + 2]
        R.m.w32(((R.esp + 0xc0) | 0) >>> 0, (R.ecx >>> 0)); // 4c8176: mov dword ptr [esp + 0xc0], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c817d: mov dx, word ptr [esp + 0xc2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c8185: cmp dx, ax
        if (!R.cBE) { pc = 0x4c81a3; continue; } // 4c8188: ja 0x4c81a3
        pc = 0x4c818a; continue;
      case 0x4c818a:
        if (R.cf) { pc = 0x4c847f; continue; } // 4c818a: jb 0x4c847f
        pc = 0x4c8190; continue;
      case 0x4c8190:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8190: mov edx, dword ptr [ebp + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8193: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx) | 0) >>> 0), 16); // 4c8195: cmp cx, word ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c8198: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c819b: test eax, eax
        if (R.zf) { pc = 0x4c847f; continue; } // 4c819d: je 0x4c847f
        pc = 0x4c81a3; continue;
      case 0x4c81a3:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c81a3: mov ecx, dword ptr [ebp + 8]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 4c81a6: lea eax, [esp + 0x100]
        R.push(0x7); // 4c81ad: push 7
        R.push((R.eax >>> 0)); // 4c81af: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c81b0: call 0x54c5b0
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 4c81b5: lea ecx, [esp + 0x140]
        R.push((R.eax >>> 0)); // 4c81bc: push eax
        R.push((R.ecx >>> 0)); // 4c81bd: push ecx
        R.ecx = (0xae1070) | 0; // 4c81be: mov ecx, 0xae1070
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c81c3: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c81c8: mov ecx, dword ptr [ebp + 8]
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 4c81cb: lea edx, [esp + 0xf0]
        R.push(0x1e); // 4c81d2: push 0x1e
        R.push((R.edx >>> 0)); // 4c81d4: push edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c81d5: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c81da: push eax
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 4c81db: lea eax, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 4c81e2: push eax
        R.ecx = (0xae1018) | 0; // 4c81e3: mov ecx, 0xae1018
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c81e8: call 0x417c10
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 4c81ed: lea ecx, [esp + 0xd8]
        R.push(0x2a); // 4c81f4: push 0x2a
        R.push((R.ecx >>> 0)); // 4c81f6: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c81f7: mov ecx, dword ptr [ebp + 8]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c81fa: call 0x54c5b0
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4c81ff: lea edx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 4c8206: push eax
        R.push((R.edx >>> 0)); // 4c8207: push edx
        R.ecx = (0xae1038) | 0; // 4c8208: mov ecx, 0xae1038
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c820d: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8212: mov ecx, dword ptr [ebp + 8]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 4c8215: lea eax, [esp + 0x110]
        R.push(0x3c); // 4c821c: push 0x3c
        R.push((R.eax >>> 0)); // 4c821e: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c821f: call 0x54c5b0
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 4c8224: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 4c822b: push eax
        R.push((R.ecx >>> 0)); // 4c822c: push ecx
        R.ecx = (0xae1028) | 0; // 4c822d: mov ecx, 0xae1028
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c8232: call 0x417c10
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8237: mov ecx, dword ptr [ebp + 8]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 4c823a: lea edx, [esp + 0x120]
        R.push(0x46); // 4c8241: push 0x46
        R.push((R.edx >>> 0)); // 4c8243: push edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c8244: call 0x54c5b0
        R.push((R.eax >>> 0)); // 4c8249: push eax
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 4c824a: lea eax, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 4c8251: push eax
        R.ecx = (0xae1078) | 0; // 4c8252: mov ecx, 0xae1078
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c8257: call 0x417c10
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 4c825c: lea ecx, [esp + 0xe8]
        R.push(0x5b); // 4c8263: push 0x5b
        R.push((R.ecx >>> 0)); // 4c8265: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8266: mov ecx, dword ptr [ebp + 8]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c8269: call 0x54c5b0
        R.edx = (((R.esp + 0xf8) | 0)) | 0; // 4c826e: lea edx, [esp + 0xf8]
        R.push((R.eax >>> 0)); // 4c8275: push eax
        R.push((R.edx >>> 0)); // 4c8276: push edx
        R.ecx = (0xae1088) | 0; // 4c8277: mov ecx, 0xae1088
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c827c: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4c8281: mov eax, dword ptr [esi + 0x29]
        R.ecx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 4c8284: mov ecx, dword ptr [esi + 0x25]
        R.push((R.eax >>> 0)); // 4c8287: push eax
        R.push((R.ecx >>> 0)); // 4c8288: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8289: mov ecx, dword ptr [ebp + 8]
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4c828c: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xb4, 32); // 4c8291: cmp eax, 0xb4
        if (R.cLE) { pc = 0x4c847f; continue; } // 4c8296: jle 0x4c847f
        pc = 0x4c829c; continue;
      case 0x4c829c:
        R.eax = (R.m.u32(((R.esi + 0x2d) | 0) >>> 0)) | 0; // 4c829c: mov eax, dword ptr [esi + 0x2d]
        R.edx = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 4c829f: mov edx, dword ptr [esi + 0x31]
        R.m.w32(((R.esp + 0xd0) | 0) >>> 0, (R.eax >>> 0)); // 4c82a2: mov dword ptr [esp + 0xd0], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xd2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c82a9: mov cx, word ptr [esp + 0xd2]
        R.m.w32(((R.esp + 0xd4) | 0) >>> 0, (R.edx >>> 0)); // 4c82b1: mov dword ptr [esp + 0xd4], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae1022) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c82b8: mov dx, word ptr [0xae1022]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 4c82bf: cmp cx, dx
        if (R.cf) { pc = 0x4c82e0; continue; } // 4c82c2: jb 0x4c82e0
        pc = 0x4c82c4; continue;
      case 0x4c82c4:
        if (!R.cBE) { pc = 0x4c847f; continue; } // 4c82c4: ja 0x4c847f
        pc = 0x4c82ca; continue;
      case 0x4c82ca:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c82ca: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae1020) | 0) >>> 0), 16); // 4c82cc: cmp ax, word ptr [0xae1020]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4c82d3: setl cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4c82d6: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c82d8: test eax, eax
        if (R.zf) { pc = 0x4c847f; continue; } // 4c82da: je 0x4c847f
        pc = 0x4c82e0; continue;
      case 0x4c82e0:
        R.eax = (R.m.u32(((0xae1074) | 0) >>> 0)) | 0; // 4c82e0: mov eax, dword ptr [0xae1074]
        R.edx = (R.m.u32(((0xae1070) | 0) >>> 0)) | 0; // 4c82e5: mov edx, dword ptr [0xae1070]
        R.ecx = (R.m.u32(((0xae2330) | 0) >>> 0)) | 0; // 4c82eb: mov ecx, dword ptr [0xae2330]
        R.m.w32(((R.esp + 0xcc) | 0) >>> 0, (R.eax >>> 0)); // 4c82f1: mov dword ptr [esp + 0xcc], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2332) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c82f8: mov ax, word ptr [0xae2332]
        R.m.w32(((R.esp + 0xc8) | 0) >>> 0, (R.edx >>> 0)); // 4c82fe: mov dword ptr [esp + 0xc8], edx
        R.sub(R.m.u16(((R.esp + 0xca) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c8305: cmp word ptr [esp + 0xca], ax
        if (!R.zf) { pc = 0x4c8318; continue; } // 4c830d: jne 0x4c8318
        pc = 0x4c830f; continue;
      case 0x4c830f:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4c830f: cmp dx, cx
        if (R.zf) { pc = 0x4c83ce; continue; } // 4c8312: je 0x4c83ce
        pc = 0x4c8318; continue;
      case 0x4c8318:
        R.edx = (R.m.u32(((0xae1018) | 0) >>> 0)) | 0; // 4c8318: mov edx, dword ptr [0xae1018]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 4c831e: mov dword ptr [esp + 0x44], edx
        R.edx = (R.m.u32(((0xae101c) | 0) >>> 0)) | 0; // 4c8322: mov edx, dword ptr [0xae101c]
        R.sub(R.m.u16(((R.esp + 0x46) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c8328: cmp word ptr [esp + 0x46], ax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 4c832d: mov dword ptr [esp + 0x48], edx
        if (!R.zf) { pc = 0x4c833e; continue; } // 4c8331: jne 0x4c833e
        pc = 0x4c8333; continue;
      case 0x4c8333:
        R.sub(R.m.u16(((R.esp + 0x44) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4c8333: cmp word ptr [esp + 0x44], cx
        if (R.zf) { pc = 0x4c83ce; continue; } // 4c8338: je 0x4c83ce
        pc = 0x4c833e; continue;
      case 0x4c833e:
        R.edx = (R.m.u32(((0xae1038) | 0) >>> 0)) | 0; // 4c833e: mov edx, dword ptr [0xae1038]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 4c8344: mov dword ptr [esp + 0x58], edx
        R.edx = (R.m.u32(((0xae103c) | 0) >>> 0)) | 0; // 4c8348: mov edx, dword ptr [0xae103c]
        R.sub(R.m.u16(((R.esp + 0x5a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c834e: cmp word ptr [esp + 0x5a], ax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.edx >>> 0)); // 4c8353: mov dword ptr [esp + 0x5c], edx
        if (!R.zf) { pc = 0x4c8360; continue; } // 4c8357: jne 0x4c8360
        pc = 0x4c8359; continue;
      case 0x4c8359:
        R.sub(R.m.u16(((R.esp + 0x58) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4c8359: cmp word ptr [esp + 0x58], cx
        if (R.zf) { pc = 0x4c83ce; continue; } // 4c835e: je 0x4c83ce
        pc = 0x4c8360; continue;
      case 0x4c8360:
        R.edx = (R.m.u32(((0xae1028) | 0) >>> 0)) | 0; // 4c8360: mov edx, dword ptr [0xae1028]
        R.m.w32(((R.esp + 0x78) | 0) >>> 0, (R.edx >>> 0)); // 4c8366: mov dword ptr [esp + 0x78], edx
        R.edx = (R.m.u32(((0xae102c) | 0) >>> 0)) | 0; // 4c836a: mov edx, dword ptr [0xae102c]
        R.sub(R.m.u16(((R.esp + 0x7a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c8370: cmp word ptr [esp + 0x7a], ax
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.edx >>> 0)); // 4c8375: mov dword ptr [esp + 0x7c], edx
        if (!R.zf) { pc = 0x4c8382; continue; } // 4c8379: jne 0x4c8382
        pc = 0x4c837b; continue;
      case 0x4c837b:
        R.sub(R.m.u16(((R.esp + 0x78) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4c837b: cmp word ptr [esp + 0x78], cx
        if (R.zf) { pc = 0x4c83ce; continue; } // 4c8380: je 0x4c83ce
        pc = 0x4c8382; continue;
      case 0x4c8382:
        R.edx = (R.m.u32(((0xae1078) | 0) >>> 0)) | 0; // 4c8382: mov edx, dword ptr [0xae1078]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 4c8388: mov dword ptr [esp + 0x50], edx
        R.edx = (R.m.u32(((0xae107c) | 0) >>> 0)) | 0; // 4c838c: mov edx, dword ptr [0xae107c]
        R.sub(R.m.u16(((R.esp + 0x52) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c8392: cmp word ptr [esp + 0x52], ax
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 4c8397: mov dword ptr [esp + 0x54], edx
        if (!R.zf) { pc = 0x4c83a4; continue; } // 4c839b: jne 0x4c83a4
        pc = 0x4c839d; continue;
      case 0x4c839d:
        R.sub(R.m.u16(((R.esp + 0x50) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4c839d: cmp word ptr [esp + 0x50], cx
        if (R.zf) { pc = 0x4c83ce; continue; } // 4c83a2: je 0x4c83ce
        pc = 0x4c83a4; continue;
      case 0x4c83a4:
        R.edx = (R.m.u32(((0xae1088) | 0) >>> 0)) | 0; // 4c83a4: mov edx, dword ptr [0xae1088]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edx >>> 0)); // 4c83aa: mov dword ptr [esp + 0x70], edx
        R.edx = (R.m.u32(((0xae108c) | 0) >>> 0)) | 0; // 4c83ae: mov edx, dword ptr [0xae108c]
        R.sub(R.m.u16(((R.esp + 0x72) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 4c83b4: cmp word ptr [esp + 0x72], ax
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 4c83b9: mov dword ptr [esp + 0x74], edx
        if (!R.zf) { pc = 0x4c847f; continue; } // 4c83bd: jne 0x4c847f
        pc = 0x4c83c3; continue;
      case 0x4c83c3:
        R.sub(R.m.u16(((R.esp + 0x70) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 4c83c3: cmp word ptr [esp + 0x70], cx
        if (!R.zf) { pc = 0x4c847f; continue; } // 4c83c8: jne 0x4c847f
        pc = 0x4c83ce; continue;
      case 0x4c83ce:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c83ce: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x0); // 4c83d2: mov byte ptr [esp + 0x1f], 0
        R.push((R.eax >>> 0)); // 4c83d7: push eax
        R.push((R.ebx >>> 0)); // 4c83d8: push ebx
        R.call(0x5477d0, { n: 2, thisEcx: false, calleeClean: false }); // 4c83d9: call 0x5477d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c83de: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c83e1: test eax, eax
        if (R.zf) { pc = 0x4c83ea; continue; } // 4c83e3: je 0x4c83ea
        pc = 0x4c83e5; continue;
      case 0x4c83e5:
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x1); // 4c83e5: mov byte ptr [esp + 0x1f], 1
        pc = 0x4c83ea; continue;
      case 0x4c83ea:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c83ea: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 4c83ee: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c83f4: test eax, eax
        if (R.zf) { pc = 0x4c8406; continue; } // 4c83f6: je 0x4c8406
        pc = 0x4c83f8; continue;
      case 0x4c83f8:
        R.push((R.eax >>> 0)); // 4c83f8: push eax
        R.push((R.ebx >>> 0)); // 4c83f9: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 4c83fa: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c83ff: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8402: test eax, eax
        if (!R.zf) { pc = 0x4c847f; continue; } // 4c8404: jne 0x4c847f
        pc = 0x4c8406; continue;
      case 0x4c8406:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8406: mov al, byte ptr [esp + 0x1f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c840a: test al, al
        if (!R.zf) { pc = 0x4c847f; continue; } // 4c840c: jne 0x4c847f
        pc = 0x4c840e; continue;
      case 0x4c840e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c840e: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 4c8412: push 0
        R.push(0x0); // 4c8414: push 0
        R.push(0x1); // 4c8416: push 1
        R.push(0x0); // 4c8418: push 0
        R.push((R.edx >>> 0)); // 4c841a: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c841b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8420: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8423: test eax, eax
        if (!R.zf) { pc = 0x4c847f; continue; } // 4c8425: jne 0x4c847f
        pc = 0x4c8427; continue;
      case 0x4c8427:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8427: mov cl, byte ptr [ebx + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 4c842a: cmp cl, 0x20
        if (!R.cL) { pc = 0x4c847f; continue; } // 4c842d: jge 0x4c847f
        pc = 0x4c842f; continue;
      case 0x4c842f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c842f: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8432: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c8435: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8438: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 4c8439: cmp eax, 4
        if (!R.cBE) { pc = 0x4c847f; continue; } // 4c843c: ja 0x4c847f
        pc = 0x4c843e; continue;
      case 0x4c843e:
        pc = [0x4c8468, 0x4c8445, 0x4c8445, 0x4c847f, 0x4c845e][R.eax >>> 0]; continue; // 4c843e: jmp dword ptr [eax*4 + 0x4c9e34]
      case 0x4c8445:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8445: mov eax, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 4c8448: cmp word ptr [eax + 0xb], 0x1a5e
        if (!R.cLE) { pc = 0x4c8468; continue; } // 4c844e: jg 0x4c8468
        pc = 0x4c8450; continue;
      case 0x4c8450:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 4c8450: cmp cl, 0x18
        if (!R.cL) { pc = 0x4c847f; continue; } // 4c8453: jge 0x4c847f
        pc = 0x4c8455; continue;
      case 0x4c8455:
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x64, 16); // 4c8455: cmp word ptr [eax + 7], 0x64
        if (R.cLE) { pc = 0x4c847f; continue; } // 4c845a: jle 0x4c847f
        pc = 0x4c845c; continue;
      case 0x4c845c:
        pc = 0x4c8468; continue; // 4c845c: jmp 0x4c8468
      case 0x4c845e:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c845e: mov ecx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.ecx + 0x7) | 0) >>> 0), 0x64, 16); // 4c8461: cmp word ptr [ecx + 7], 0x64
        if (R.cLE) { pc = 0x4c847f; continue; } // 4c8466: jle 0x4c847f
        pc = 0x4c8468; continue;
      case 0x4c8468:
        R.push(0x2); // 4c8468: push 2
        R.push(0x3ff00000); // 4c846a: push 0x3ff00000
        R.push(0x0); // 4c846f: push 0
        R.push(0xffffffff); // 4c8471: push -1
        R.push(0x0); // 4c8473: push 0
        R.push(0x0); // 4c8475: push 0
        R.push((R.ebx >>> 0)); // 4c8477: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8478: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c847a: call 0x4cda70
        pc = 0x4c847f; continue;
      case 0x4c847f:
        R.ecx = (R.m.u32(((0xae1090) | 0) >>> 0)) | 0; // 4c847f: mov ecx, dword ptr [0xae1090]
        R.edx = (R.m.u32(((0xae1094) | 0) >>> 0)) | 0; // 4c8485: mov edx, dword ptr [0xae1094]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c848b: mov ax, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 4c848f: mov dword ptr [esp + 0x98], ecx
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.edx >>> 0)); // 4c8496: mov dword ptr [esp + 0x9c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x9a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c849d: mov dx, word ptr [esp + 0x9a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c84a5: cmp dx, ax
        if (R.cf) { pc = 0x4c84c1; continue; } // 4c84a8: jb 0x4c84c1
        pc = 0x4c84aa; continue;
      case 0x4c84aa:
        if (!R.cBE) { pc = 0x4c8603; continue; } // 4c84aa: ja 0x4c8603
        pc = 0x4c84b0; continue;
      case 0x4c84b0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c84b0: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c84b2: cmp cx, word ptr [esi + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4c84b6: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c84b9: test eax, eax
        if (R.zf) { pc = 0x4c8603; continue; } // 4c84bb: je 0x4c8603
        pc = 0x4c84c1; continue;
      case 0x4c84c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c84c1: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c84c4: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4c84c6: cmp al, 2
        if (!R.zf) { pc = 0x4c8603; continue; } // 4c84c8: jne 0x4c8603
        pc = 0x4c84ce; continue;
      case 0x4c84ce:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4c84ce: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c84d2: test eax, eax
        if (!R.zf) { pc = 0x4c8603; continue; } // 4c84d4: jne 0x4c8603
        pc = 0x4c84da; continue;
      case 0x4c84da:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 4c84da: lea ecx, [esp + 0x4c]
        R.push(0x0); // 4c84de: push 0
        R.push((R.ecx >>> 0)); // 4c84e0: push ecx
        R.push(0x0); // 4c84e1: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 4c84e3: mov ecx, esi
        R.call(0x868210, { n: 3, thisEcx: true, calleeClean: true }); // 4c84e5: call 0x868210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c84ea: test eax, eax
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c84ec: jne 0x4c9d26
        pc = 0x4c84f2; continue;
      case 0x4c84f2:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 4c84f2: mov eax, dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c84f6: test eax, eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c84f8: je 0x4c9d26
        pc = 0x4c84fe; continue;
      case 0x4c84fe:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c84fe: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8504: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8505: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c850a: test al, al
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c850c: jne 0x4c9d26
        pc = 0x4c8512; continue;
      case 0x4c8512:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c8512: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c8516: jne 0x4c9d26
        pc = 0x4c851c; continue;
      case 0x4c851c:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c851c: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 4c8520: push 0
        R.push(0x0); // 4c8522: push 0
        R.push(0x1); // 4c8524: push 1
        R.push(0x0); // 4c8526: push 0
        R.push((R.edx >>> 0)); // 4c8528: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c8529: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c852e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8531: test eax, eax
        if (!R.zf) { pc = 0x4c858d; continue; } // 4c8533: jne 0x4c858d
        pc = 0x4c8535; continue;
      case 0x4c8535:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8535: mov cl, byte ptr [ebx + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 4c8538: cmp cl, 0x20
        if (!R.cL) { pc = 0x4c858d; continue; } // 4c853b: jge 0x4c858d
        pc = 0x4c853d; continue;
      case 0x4c853d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c853d: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8540: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c8543: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8546: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 4c8547: cmp eax, 4
        if (!R.cBE) { pc = 0x4c858d; continue; } // 4c854a: ja 0x4c858d
        pc = 0x4c854c; continue;
      case 0x4c854c:
        pc = [0x4c8576, 0x4c8576, 0x4c8553, 0x4c858d, 0x4c856c][R.eax >>> 0]; continue; // 4c854c: jmp dword ptr [eax*4 + 0x4c9e48]
      case 0x4c8553:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8553: mov eax, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 4c8556: cmp word ptr [eax + 0xb], 0x1a5e
        if (!R.cLE) { pc = 0x4c8576; continue; } // 4c855c: jg 0x4c8576
        pc = 0x4c855e; continue;
      case 0x4c855e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x18, 8); // 4c855e: cmp cl, 0x18
        if (!R.cL) { pc = 0x4c858d; continue; } // 4c8561: jge 0x4c858d
        pc = 0x4c8563; continue;
      case 0x4c8563:
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x64, 16); // 4c8563: cmp word ptr [eax + 7], 0x64
        if (R.cLE) { pc = 0x4c858d; continue; } // 4c8568: jle 0x4c858d
        pc = 0x4c856a; continue;
      case 0x4c856a:
        pc = 0x4c8576; continue; // 4c856a: jmp 0x4c8576
      case 0x4c856c:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c856c: mov ecx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.ecx + 0x7) | 0) >>> 0), 0x64, 16); // 4c856f: cmp word ptr [ecx + 7], 0x64
        if (R.cLE) { pc = 0x4c858d; continue; } // 4c8574: jle 0x4c858d
        pc = 0x4c8576; continue;
      case 0x4c8576:
        R.push(0x2); // 4c8576: push 2
        R.push(0x3ff00000); // 4c8578: push 0x3ff00000
        R.push(0x0); // 4c857d: push 0
        R.push(0xffffffff); // 4c857f: push -1
        R.push(0x0); // 4c8581: push 0
        R.push(0x0); // 4c8583: push 0
        R.push((R.ebx >>> 0)); // 4c8585: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8586: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c8588: call 0x4cda70
        pc = 0x4c858d; continue;
      case 0x4c858d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c858d: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8590: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8596: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8598: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c859b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c859e: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c85a0: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c85a3: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 4c85a9: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c85aa: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c85af: test eax, eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c85b1: je 0x4c9d26
        pc = 0x4c85b7; continue;
      case 0x4c85b7:
        R.push(0xae1090); // 4c85b7: push 0xae1090
        R.push((R.ebx >>> 0)); // 4c85bc: push ebx
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 4c85bd: call 0x53ab90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c85c2: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 4c85c5: cmp al, 0x18
        if (R.cL) { pc = 0x4c85ef; continue; } // 4c85c7: jl 0x4c85ef
        pc = 0x4c85c9; continue;
      case 0x4c85c9:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c85c9: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c85cf: push ebx
        R.call(0x8d0a70, { n: 1, thisEcx: false, calleeClean: true }); // 4c85d0: call 0x8d0a70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c85d5: test eax, eax
        if (R.zf) { pc = 0x4c85ef; continue; } // 4c85d7: je 0x4c85ef
        pc = 0x4c85d9; continue;
      case 0x4c85d9:
        R.eax = (0x1) | 0; // 4c85d9: mov eax, 1
        R.ecx = ((R.edi >>> 0)) | 0; // 4c85de: mov ecx, edi
        R.push((R.eax >>> 0)); // 4c85e0: push eax
        R.push((R.eax >>> 0)); // 4c85e1: push eax
        R.push(0x7); // 4c85e2: push 7
        R.push((R.esi >>> 0)); // 4c85e4: push esi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c85e5: call 0x4d6790
        pc = 0x4c9d26; continue; // 4c85ea: jmp 0x4c9d26
      case 0x4c85ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c85ef: xor eax, eax
        R.push(0x1); // 4c85f1: push 1
        R.push((R.eax >>> 0)); // 4c85f3: push eax
        R.push(0x7); // 4c85f4: push 7
        R.push((R.esi >>> 0)); // 4c85f6: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c85f7: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c85f9: call 0x4d6790
        pc = 0x4c9d26; continue; // 4c85fe: jmp 0x4c9d26
      case 0x4c8603:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8603: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c8606: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4c8608: cmp al, 1
        if (!R.zf) { pc = 0x4c8840; continue; } // 4c860a: jne 0x4c8840
        pc = 0x4c8610; continue;
      case 0x4c8610:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c8610: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c8612: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c8618: cmp eax, ecx
        if (!R.cL) { pc = 0x4c8646; continue; } // 4c861a: jge 0x4c8646
        pc = 0x4c861c; continue;
      case 0x4c861c:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c861c: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c8622: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8625: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8628: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4c862a: mov eax, dword ptr [ecx + edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c862e: test eax, eax
        if (R.cL) { pc = 0x4c8646; continue; } // 4c8630: jl 0x4c8646
        pc = 0x4c8632; continue;
      case 0x4c8632:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c8632: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c8634: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c8637: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c863a: add eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4c863c: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8640: jne 0x4c9b76
        pc = 0x4c8646; continue;
      case 0x4c8646:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8646: mov eax, dword ptr [ebp + 8]
        R.push(0x1f); // 4c8649: push 0x1f
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c864b: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c864d: mov edx, dword ptr [eax + 4]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4c8650: lea eax, [esp + 0x10c]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 4c8657: mov dword ptr [esp + 0x64], ecx
        R.push((R.eax >>> 0)); // 4c865b: push eax
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4c865c: lea ecx, [esi + 0x2d]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 4c865f: mov dword ptr [esp + 0x6c], edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4c8663: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8668: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x62) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c866c: mov dx, word ptr [esp + 0x62]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4c8671: cmp dx, cx
        if (!R.cBE) { pc = 0x4c8693; continue; } // 4c8674: ja 0x4c8693
        pc = 0x4c8676; continue;
      case 0x4c8676:
        if (R.cf) { pc = 0x4c9b76; continue; } // 4c8676: jb 0x4c9b76
        pc = 0x4c867c; continue;
      case 0x4c867c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c867c: mov dx, word ptr [esp + 0x60]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c8681: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4c8683: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c8686: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4c8689: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c868b: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c868d: je 0x4c9b76
        pc = 0x4c8693; continue;
      case 0x4c8693:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8693: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 4c8695: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c869a: test eax, eax
        if (!R.zf) { pc = 0x4c86a9; continue; } // 4c869c: jne 0x4c86a9
        pc = 0x4c869e; continue;
      case 0x4c869e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c869e: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c86a1: test al, al
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c86a3: je 0x4c9b76
        pc = 0x4c86a9; continue;
      case 0x4c86a9:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c86a9: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4c86af: push 0
        R.push(0x0); // 4c86b1: push 0
        R.push((R.ebx >>> 0)); // 4c86b3: push ebx
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4c86b4: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c86b9: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c86bb: jne 0x4c9b76
        pc = 0x4c86c1; continue;
      case 0x4c86c1:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c86c1: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4c86c7: push eax
        R.push((R.ebx >>> 0)); // 4c86c8: push ebx
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 4c86c9: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c86ce: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c86d0: jne 0x4c9b76
        pc = 0x4c86d6; continue;
      case 0x4c86d6:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c86d6: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c86dc: push ebx
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 4c86dd: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c86e2: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c86e4: jne 0x4c9b76
        pc = 0x4c86ea; continue;
      case 0x4c86ea:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c86ea: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c86ed: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c86f3: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c86f5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c86f8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c86fb: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c86fd: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c8700: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c8706: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8707: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c870c: test eax, eax
        if (R.zf) { pc = 0x4c871c; continue; } // 4c870e: je 0x4c871c
        pc = 0x4c8710; continue;
      case 0x4c8710:
        R.push(0x0); // 4c8710: push 0
        R.push(0x1); // 4c8712: push 1
        R.push((R.ebx >>> 0)); // 4c8714: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8715: mov ecx, edi
        R.call(0x4da590, { n: 3, thisEcx: true, calleeClean: true }); // 4c8717: call 0x4da590
        pc = 0x4c871c; continue;
      case 0x4c871c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c871c: mov al, byte ptr [ebx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 4c871f: cmp al, 0xc
        if (!R.zf) { pc = 0x4c875b; continue; } // 4c8721: jne 0x4c875b
        pc = 0x4c8723; continue;
      case 0x4c8723:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c8723: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8726: test eax, eax
        if (R.zf) { pc = 0x4c8752; continue; } // 4c8728: je 0x4c8752
        pc = 0x4c872a; continue;
      case 0x4c872a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c872a: xor ecx, ecx
        R.edx = (0x32) | 0; // 4c872c: mov edx, 0x32
        pc = 0x4c8731; continue;
      case 0x4c8731:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c8731: mov eax, dword ptr [ebx + 0x39]
        R.esi = (R.m.u32(((R.eax + R.ecx + 0xd7) | 0) >>> 0)) | 0; // 4c8734: mov esi, dword ptr [eax + ecx + 0xd7]
        R.eax = (((R.eax + R.ecx + 0xd7) | 0)) | 0; // 4c873b: lea eax, [eax + ecx + 0xd7]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4c8742: cmp esi, ebx
        if (!R.zf) { pc = 0x4c874c; continue; } // 4c8744: jne 0x4c874c
        pc = 0x4c8746; continue;
      case 0x4c8746:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 4c8746: mov dword ptr [eax], 0
        pc = 0x4c874c; continue;
      case 0x4c874c:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4c874c: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4c874f: dec edx
        if (!R.zf) { pc = 0x4c8731; continue; } // 4c8750: jne 0x4c8731
        pc = 0x4c8752; continue;
      case 0x4c8752:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x5); // 4c8752: mov byte ptr [ebx + 0x3d], 5
        pc = 0x4c9d26; continue; // 4c8756: jmp 0x4c9d26
      case 0x4c875b:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 4c875b: cmp al, 0xd
        if (!R.zf) { pc = 0x4c87c2; continue; } // 4c875d: jne 0x4c87c2
        pc = 0x4c875f; continue;
      case 0x4c875f:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c875f: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8762: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8768: add edx, eax
        R.push(0x0); // 4c876a: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c876c: lea ecx, [eax + eax*8]
        R.push(0x0); // 4c876f: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8771: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8774: add ecx, eax
        R.push(0x1); // 4c8776: push 1
        R.push(0x0); // 4c8778: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c877a: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4c877d: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c877e: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8783: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8786: test eax, eax
        if (!R.zf) { pc = 0x4c87c2; continue; } // 4c8788: jne 0x4c87c2
        pc = 0x4c878a; continue;
      case 0x4c878a:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c878a: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c878d: test eax, eax
        if (R.zf) { pc = 0x4c87b9; continue; } // 4c878f: je 0x4c87b9
        pc = 0x4c8791; continue;
      case 0x4c8791:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c8791: xor ecx, ecx
        R.edx = (0x32) | 0; // 4c8793: mov edx, 0x32
        pc = 0x4c8798; continue;
      case 0x4c8798:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c8798: mov eax, dword ptr [ebx + 0x39]
        R.esi = (R.m.u32(((R.eax + R.ecx + 0xd7) | 0) >>> 0)) | 0; // 4c879b: mov esi, dword ptr [eax + ecx + 0xd7]
        R.eax = (((R.eax + R.ecx + 0xd7) | 0)) | 0; // 4c87a2: lea eax, [eax + ecx + 0xd7]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4c87a9: cmp esi, ebx
        if (!R.zf) { pc = 0x4c87b3; continue; } // 4c87ab: jne 0x4c87b3
        pc = 0x4c87ad; continue;
      case 0x4c87ad:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 4c87ad: mov dword ptr [eax], 0
        pc = 0x4c87b3; continue;
      case 0x4c87b3:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4c87b3: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4c87b6: dec edx
        if (!R.zf) { pc = 0x4c8798; continue; } // 4c87b7: jne 0x4c8798
        pc = 0x4c87b9; continue;
      case 0x4c87b9:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x6); // 4c87b9: mov byte ptr [ebx + 0x3d], 6
        pc = 0x4c9d26; continue; // 4c87bd: jmp 0x4c9d26
      case 0x4c87c2:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xf, 8); // 4c87c2: cmp byte ptr [ebx + 0x3d], 0xf
        if (!R.zf) { pc = 0x4c882b; continue; } // 4c87c6: jne 0x4c882b
        pc = 0x4c87c8; continue;
      case 0x4c87c8:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c87c8: mov esi, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c87cb: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4c87d1: add edx, esi
        R.push(0x0); // 4c87d3: push 0
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 4c87d5: lea ecx, [esi + esi*8]
        R.push(0x0); // 4c87d8: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c87da: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4c87dd: add ecx, esi
        R.push(0x1); // 4c87df: push 1
        R.push(0x0); // 4c87e1: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c87e3: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4c87e6: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c87e7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c87ec: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c87ef: test eax, eax
        if (!R.zf) { pc = 0x4c882b; continue; } // 4c87f1: jne 0x4c882b
        pc = 0x4c87f3; continue;
      case 0x4c87f3:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c87f3: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c87f6: test eax, eax
        if (R.zf) { pc = 0x4c8822; continue; } // 4c87f8: je 0x4c8822
        pc = 0x4c87fa; continue;
      case 0x4c87fa:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4c87fa: xor ecx, ecx
        R.edx = (0x32) | 0; // 4c87fc: mov edx, 0x32
        pc = 0x4c8801; continue;
      case 0x4c8801:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c8801: mov eax, dword ptr [ebx + 0x39]
        R.esi = (R.m.u32(((R.eax + R.ecx + 0xd7) | 0) >>> 0)) | 0; // 4c8804: mov esi, dword ptr [eax + ecx + 0xd7]
        R.eax = (((R.eax + R.ecx + 0xd7) | 0)) | 0; // 4c880b: lea eax, [eax + ecx + 0xd7]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4c8812: cmp esi, ebx
        if (!R.zf) { pc = 0x4c881c; continue; } // 4c8814: jne 0x4c881c
        pc = 0x4c8816; continue;
      case 0x4c8816:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 4c8816: mov dword ptr [eax], 0
        pc = 0x4c881c; continue;
      case 0x4c881c:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4c881c: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4c881f: dec edx
        if (!R.zf) { pc = 0x4c8801; continue; } // 4c8820: jne 0x4c8801
        pc = 0x4c8822; continue;
      case 0x4c8822:
        R.m.w8(((R.ebx + 0x3d) | 0) >>> 0, 0x8); // 4c8822: mov byte ptr [ebx + 0x3d], 8
        pc = 0x4c9d26; continue; // 4c8826: jmp 0x4c9d26
      case 0x4c882b:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c882b: mov ecx, dword ptr [0xde1f54]
        R.push(0xffffffff); // 4c8831: push -1
        R.push(0x1); // 4c8833: push 1
        R.push((R.ebx >>> 0)); // 4c8835: push ebx
        R.call(0x8c16b0, { n: 3, thisEcx: true, calleeClean: true }); // 4c8836: call 0x8c16b0
        pc = 0x4c9d26; continue; // 4c883b: jmp 0x4c9d26
      case 0x4c8840:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8840: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8843: test eax, eax
        if (R.zf) { pc = 0x4c88aa; continue; } // 4c8845: je 0x4c88aa
        pc = 0x4c8847; continue;
      case 0x4c8847:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c8847: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c88aa; continue; } // 4c884b: jne 0x4c88aa
        pc = 0x4c884d; continue;
      case 0x4c884d:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c884d: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8853: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8854: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8859: test al, al
        if (!R.zf) { pc = 0x4c88aa; continue; } // 4c885b: jne 0x4c88aa
        pc = 0x4c885d; continue;
      case 0x4c885d:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c885d: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4c8863: push 0
        R.push((R.ebx >>> 0)); // 4c8865: push ebx
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 4c8866: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c886b: test eax, eax
        if (!R.zf) { pc = 0x4c88aa; continue; } // 4c886d: jne 0x4c88aa
        pc = 0x4c886f; continue;
      case 0x4c886f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c886f: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8872: test al, al
        if (R.zf) { pc = 0x4c88b5; continue; } // 4c8874: je 0x4c88b5
        pc = 0x4c8876; continue;
      case 0x4c8876:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8876: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8878: call 0x867d30
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c887d: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8880: dec eax
        R.sub((R.eax >>> 0), 0xc, 32); // 4c8881: cmp eax, 0xc
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c8884: ja 0x4c9b76
        pc = 0x4c888a; continue;
      case 0x4c888a:
        pc = [0x4c8891, 0x4c9b76, 0x4c8891, 0x4c9b76, 0x4c8891, 0x4c9b76, 0x4c8891, 0x4c9b76, 0x4c8891, 0x4c9b76, 0x4c8891, 0x4c9b76, 0x4c8891][R.eax >>> 0]; continue; // 4c888a: jmp dword ptr [eax*4 + 0x4c9e5c]
      case 0x4c8891:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8891: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 4c8897: push 1
        R.push((R.ebx >>> 0)); // 4c8899: push ebx
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c889a: mov ecx, dword ptr [ecx + 0x856]
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 4c88a0: call 0x842c00
        pc = 0x4c9b76; continue; // 4c88a5: jmp 0x4c9b76
      case 0x4c88aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c88aa: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c88ad: test al, al
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c88af: jne 0x4c9b76
        pc = 0x4c88b5; continue;
      case 0x4c88b5:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c88b5: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4c88bb: push 0
        R.push((R.ebx >>> 0)); // 4c88bd: push ebx
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 4c88be: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c88c3: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c88c5: jne 0x4c9b76
        pc = 0x4c88cb; continue;
      case 0x4c88cb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c88cb: mov dl, byte ptr [esi + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c88ce: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 4c88d1: cmp dl, 2
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c88d4: jne 0x4c9b76
        pc = 0x4c88da; continue;
      case 0x4c88da:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c88da: mov ecx, dword ptr [ebp + 8]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 4c88dd: lea eax, [esp + 0x118]
        R.push(0x5d); // 4c88e4: push 0x5d
        R.push((R.eax >>> 0)); // 4c88e6: push eax
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 4c88e7: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c88ec: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c88ee: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c88f1: mov ax, word ptr [esi + 0x27]
        R.m.w32(((R.esp + 0xb8) | 0) >>> 0, (R.ecx >>> 0)); // 4c88f5: mov dword ptr [esp + 0xb8], ecx
        R.m.w32(((R.esp + 0xbc) | 0) >>> 0, (R.edx >>> 0)); // 4c88fc: mov dword ptr [esp + 0xbc], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8903: mov dx, word ptr [esp + 0xba]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c890b: cmp dx, ax
        if (!R.cBE) { pc = 0x4c8927; continue; } // 4c890e: ja 0x4c8927
        pc = 0x4c8910; continue;
      case 0x4c8910:
        if (R.cf) { pc = 0x4c9b76; continue; } // 4c8910: jb 0x4c9b76
        pc = 0x4c8916; continue;
      case 0x4c8916:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8916: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x25) | 0) >>> 0), 16); // 4c8918: cmp cx, word ptr [esi + 0x25]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c891c: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c891f: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c8921: je 0x4c9b76
        pc = 0x4c8927; continue;
      case 0x4c8927:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8927: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8929: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 4c892e: cmp al, 0xe
        if (R.zf) { pc = 0x4c8ac0; continue; } // 4c8930: je 0x4c8ac0
        pc = 0x4c8936; continue;
      case 0x4c8936:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8936: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8938: call 0x867d30
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c893d: test al, al
        if (R.zf) { pc = 0x4c8ac0; continue; } // 4c893f: je 0x4c8ac0
        pc = 0x4c8945; continue;
      case 0x4c8945:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c8945: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c894b: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c894c: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8951: test al, al
        if (!R.zf) { pc = 0x4c8ac0; continue; } // 4c8953: jne 0x4c8ac0
        pc = 0x4c8959; continue;
      case 0x4c8959:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8959: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c895c: test eax, eax
        if (R.zf) { pc = 0x4c8ac0; continue; } // 4c895e: je 0x4c8ac0
        pc = 0x4c8964; continue;
      case 0x4c8964:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c8964: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c8ac0; continue; } // 4c8968: jne 0x4c8ac0
        pc = 0x4c896e; continue;
      case 0x4c896e:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c896e: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c8970: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c8976: cmp eax, ecx
        if (R.cL) { pc = 0x4c897e; continue; } // 4c8978: jl 0x4c897e
        pc = 0x4c897a; continue;
      case 0x4c897a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c897a: xor eax, eax
        pc = 0x4c89a5; continue; // 4c897c: jmp 0x4c89a5
      case 0x4c897e:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c897e: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c8984: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8987: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c898a: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4c898c: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c898f: test eax, eax
        if (!R.cL) { pc = 0x4c8997; continue; } // 4c8991: jge 0x4c8997
        pc = 0x4c8993; continue;
      case 0x4c8993:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8993: xor eax, eax
        pc = 0x4c89a5; continue; // 4c8995: jmp 0x4c89a5
      case 0x4c8997:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4c8997: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c899d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c89a0: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4c89a3: add eax, dword ptr [ecx]
        pc = 0x4c89a5; continue;
      case 0x4c89a5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c89a5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4c89a7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c89ac: je 0x4c9d26
        pc = 0x4c89b2; continue;
      case 0x4c89b2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c89b2: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c89b5: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 4c89b8: cmp dl, 5
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c89bb: je 0x4c9d26
        pc = 0x4c89c1; continue;
      case 0x4c89c1:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c89c1: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c89c4: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c89ca: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c89cc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c89cf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c89d2: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c89d4: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c89d7: test eax, eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c89d9: je 0x4c9d26
        pc = 0x4c89df; continue;
      case 0x4c89df:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 4c89df: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c89e2: test eax, eax
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c89e4: je 0x4c9d26
        pc = 0x4c89ea; continue;
      case 0x4c89ea:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c89ea: mov ecx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0xea6, 16); // 4c89ed: cmp word ptr [ecx + 0xb], 0xea6
        if (R.cLE) { pc = 0x4c8a79; continue; } // 4c89f3: jle 0x4c8a79
        pc = 0x4c89f9; continue;
      case 0x4c89f9:
        R.sub(R.m.u16(((R.ecx + 0xd) | 0) >>> 0), 0x6d6, 16); // 4c89f9: cmp word ptr [ecx + 0xd], 0x6d6
        if (R.cLE) { pc = 0x4c8a79; continue; } // 4c89ff: jle 0x4c8a79
        pc = 0x4c8a01; continue;
      case 0x4c8a01:
        R.sub(R.m.u8(((R.ebx + 0x59) | 0) >>> 0), 0xf, 8); // 4c8a01: cmp byte ptr [ebx + 0x59], 0xf
        if (!R.cL) { pc = 0x4c8a79; continue; } // 4c8a05: jge 0x4c8a79
        pc = 0x4c8a07; continue;
      case 0x4c8a07:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8a07: mov cl, byte ptr [ebx + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1f, 8); // 4c8a0a: cmp cl, 0x1f
        if (!R.cL) { pc = 0x4c8a79; continue; } // 4c8a0d: jge 0x4c8a79
        pc = 0x4c8a0f; continue;
      case 0x4c8a0f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x12, 8); // 4c8a0f: cmp cl, 0x12
        if (R.cLE) { pc = 0x4c8a79; continue; } // 4c8a12: jle 0x4c8a79
        pc = 0x4c8a14; continue;
      case 0x4c8a14:
        R.push((R.eax >>> 0)); // 4c8a14: push eax
        R.call(0x544670, { n: 1, thisEcx: false, calleeClean: false }); // 4c8a15: call 0x544670
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8a1a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8a1d: test eax, eax
        if (R.zf) { pc = 0x4c8a79; continue; } // 4c8a1f: je 0x4c8a79
        pc = 0x4c8a21; continue;
      case 0x4c8a21:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c8a21: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8a24: test eax, eax
        if (R.zf) { pc = 0x4c8a39; continue; } // 4c8a26: je 0x4c8a39
        pc = 0x4c8a28; continue;
      case 0x4c8a28:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x128e, 16); // 4c8a28: cmp word ptr [eax + 0x80], 0x128e
        if (R.cLE) { pc = 0x4c8a39; continue; } // 4c8a31: jle 0x4c8a39
        pc = 0x4c8a33; continue;
      case 0x4c8a33:
        R.sub(R.m.u8(((R.ebx + 0x18) | 0) >>> 0), 0x17, 8); // 4c8a33: cmp byte ptr [ebx + 0x18], 0x17
        if (R.cL) { pc = 0x4c8a79; continue; } // 4c8a37: jl 0x4c8a79
        pc = 0x4c8a39; continue;
      case 0x4c8a39:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8a39: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 4c8a3b: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8a40: test eax, eax
        if (!R.zf) { pc = 0x4c8a4a; continue; } // 4c8a42: jne 0x4c8a4a
        pc = 0x4c8a44; continue;
      case 0x4c8a44:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x8, 8); // 4c8a44: test byte ptr [esi + 0x4e], 8
        if (R.zf) { pc = 0x4c8a79; continue; } // 4c8a48: je 0x4c8a79
        pc = 0x4c8a4a; continue;
      case 0x4c8a4a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8a4a: mov cl, byte ptr [esi + 0x4e]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x1); // 4c8a4d: mov byte ptr [esi + 0x49], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 4c8a51: and cl, 0xf7
        R.push(0x1); // 4c8a54: push 1
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c8a56: mov byte ptr [esi + 0x4e], cl
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8a59: mov eax, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c8a5e: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c8a5f: mov ecx, dword ptr [eax + 0x856]
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 4c8a65: call 0x842c00
        R.push(0x0); // 4c8a6a: push 0
        R.push((R.esi >>> 0)); // 4c8a6c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8a6d: mov ecx, edi
        R.call(0x4d6d70, { n: 2, thisEcx: false, calleeClean: true }); // 4c8a6f: call 0x4d6d70
        pc = 0x4c9d26; continue; // 4c8a74: jmp 0x4c9d26
      case 0x4c8a79:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8a79: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8a7b: call 0x867d30
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c8a80: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8a83: dec eax
        R.sub((R.eax >>> 0), 0xd, 32); // 4c8a84: cmp eax, 0xd
        if (!R.cBE) { pc = 0x4c8ac0; continue; } // 4c8a87: ja 0x4c8ac0
        pc = 0x4c8a89; continue;
      case 0x4c8a89:
        pc = [0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8ac0, 0x4c8aac, 0x4c8a90][R.eax >>> 0]; continue; // 4c8a89: jmp dword ptr [eax*4 + 0x4c9e90]
      case 0x4c8a90:
        R.push(0x14); // 4c8a90: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4c8a92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8a97: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8a9a: test eax, eax
        if (!R.zf) { pc = 0x4c8ac0; continue; } // 4c8a9c: jne 0x4c8ac0
        pc = 0x4c8a9e; continue;
      case 0x4c8a9e:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8a9e: mov ecx, dword ptr [0xde1f54]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c8aa4: mov ecx, dword ptr [ecx + 0x856]
        pc = 0x4c8ab8; continue; // 4c8aaa: jmp 0x4c8ab8
      case 0x4c8aac:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8aac: mov edx, dword ptr [0xde1f54]
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4c8ab2: mov ecx, dword ptr [edx + 0x856]
        pc = 0x4c8ab8; continue;
      case 0x4c8ab8:
        R.push(0x1); // 4c8ab8: push 1
        R.push((R.ebx >>> 0)); // 4c8aba: push ebx
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 4c8abb: call 0x842c00
        pc = 0x4c8ac0; continue;
      case 0x4c8ac0:
        R.eax = (R.m.u32(((0xae1008) | 0) >>> 0)) | 0; // 4c8ac0: mov eax, dword ptr [0xae1008]
        R.ecx = (R.m.u32(((0xae100c) | 0) >>> 0)) | 0; // 4c8ac5: mov ecx, dword ptr [0xae100c]
        R.m.w32(((R.esp + 0xa8) | 0) >>> 0, (R.eax >>> 0)); // 4c8acb: mov dword ptr [esp + 0xa8], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xaa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8ad2: mov dx, word ptr [esp + 0xaa]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2f) | 0) >>> 0), 16); // 4c8ada: cmp dx, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0xac) | 0) >>> 0, (R.ecx >>> 0)); // 4c8ade: mov dword ptr [esp + 0xac], ecx
        if (!R.zf) { pc = 0x4c8ba4; continue; } // 4c8ae5: jne 0x4c8ba4
        pc = 0x4c8aeb; continue;
      case 0x4c8aeb:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c8aeb: cmp ax, word ptr [esi + 0x2d]
        if (!R.zf) { pc = 0x4c8ba4; continue; } // 4c8aef: jne 0x4c8ba4
        pc = 0x4c8af5; continue;
      case 0x4c8af5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8af5: mov al, byte ptr [ebx + 0x3d]
        R.push((R.eax >>> 0)); // 4c8af8: push eax
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c8af9: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8afe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8b01: test eax, eax
        if (R.zf) { pc = 0x4c8ba4; continue; } // 4c8b03: je 0x4c8ba4
        pc = 0x4c8b09; continue;
      case 0x4c8b09:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c8b09: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8b0f: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8b10: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8b15: test al, al
        if (!R.zf) { pc = 0x4c8ba4; continue; } // 4c8b17: jne 0x4c8ba4
        pc = 0x4c8b1d; continue;
      case 0x4c8b1d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8b1d: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8b20: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8b26: add edx, eax
        R.push(0x0); // 4c8b28: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8b2a: lea ecx, [eax + eax*8]
        R.push(0x0); // 4c8b2d: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8b2f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8b32: add ecx, eax
        R.push(0x1); // 4c8b34: push 1
        R.push(0x0); // 4c8b36: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c8b38: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4c8b3b: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c8b3c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8b41: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8b44: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8b46: jne 0x4c9b76
        pc = 0x4c8b4c; continue;
      case 0x4c8b4c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8b4c: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8b4f: shr al, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8b52: test al, al
        if (R.cLE) { pc = 0x4c9b76; continue; } // 4c8b54: jle 0x4c9b76
        pc = 0x4c8b5a; continue;
      case 0x4c8b5a:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4c8b5a: cmp al, 3
        if (!R.cLE) { pc = 0x4c9b76; continue; } // 4c8b5c: jg 0x4c9b76
        pc = 0x4c8b62; continue;
      case 0x4c8b62:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8b62: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8b68: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c8b6b: push 0
        R.push(0x0); // 4c8b6d: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c8b6f: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8b75: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c8b78: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8b7c: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8b82: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8b85: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8b87: add edx, eax
        R.push((R.ebx >>> 0)); // 4c8b89: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c8b8a: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c8b8d: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c8b91: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c8b92: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8b97: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c8b99: je 0x4c9b76
        pc = 0x4c8b9f; continue;
      case 0x4c8b9f:
        pc = 0x4c9b5f; continue; // 4c8b9f: jmp 0x4c9b5f
      case 0x4c8ba4:
        R.ecx = (R.m.u32(((0xae1068) | 0) >>> 0)) | 0; // 4c8ba4: mov ecx, dword ptr [0xae1068]
        R.edx = (R.m.u32(((0xae106c) | 0) >>> 0)) | 0; // 4c8baa: mov edx, dword ptr [0xae106c]
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.ecx >>> 0)); // 4c8bb0: mov dword ptr [esp + 0x80], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x82) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8bb7: mov ax, word ptr [esp + 0x82]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2f) | 0) >>> 0), 16); // 4c8bbf: cmp ax, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edx >>> 0)); // 4c8bc3: mov dword ptr [esp + 0x84], edx
        if (!R.zf) { pc = 0x4c8bd2; continue; } // 4c8bca: jne 0x4c8bd2
        pc = 0x4c8bcc; continue;
      case 0x4c8bcc:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c8bcc: cmp cx, word ptr [esi + 0x2d]
        if (R.zf) { pc = 0x4c8c40; continue; } // 4c8bd0: je 0x4c8c40
        pc = 0x4c8bd2; continue;
      case 0x4c8bd2:
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 4c8bd2: mov eax, dword ptr [0xdd6ecc]
        R.edx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 4c8bd7: mov edx, dword ptr [0xdd6ec8]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4c8bdd: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c8be1: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 4c8be4: mov dword ptr [esp + 0x30], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8be8: mov dx, word ptr [esp + 0x32]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 4c8bed: cmp dx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x4c8e0f; continue; } // 4c8bf1: jne 0x4c8e0f
        pc = 0x4c8bf7; continue;
      case 0x4c8bf7:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8bf7: mov dx, word ptr [esp + 0x30]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4c8bfc: cmp dx, word ptr [eax]
        if (!R.zf) { pc = 0x4c8e0f; continue; } // 4c8bff: jne 0x4c8e0f
        pc = 0x4c8c05; continue;
      case 0x4c8c05:
        R.eax = (R.m.u32(((0xae106c) | 0) >>> 0)) | 0; // 4c8c05: mov eax, dword ptr [0xae106c]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 4c8c0a: mov dword ptr [esp + 0x90], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8c11: mov dx, word ptr [esp + 0x92]
        R.m.w32(((R.esp + 0x94) | 0) >>> 0, (R.eax >>> 0)); // 4c8c19: mov dword ptr [esp + 0x94], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8c20: mov ax, word ptr [esi + 0x2f]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c8c24: cmp dx, ax
        if (!R.cBE) { pc = 0x4c8c40; continue; } // 4c8c27: ja 0x4c8c40
        pc = 0x4c8c29; continue;
      case 0x4c8c29:
        if (R.cf) { pc = 0x4c8e0f; continue; } // 4c8c29: jb 0x4c8e0f
        pc = 0x4c8c2f; continue;
      case 0x4c8c2f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8c2f: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c8c31: cmp cx, word ptr [esi + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4c8c35: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8c38: test eax, eax
        if (R.zf) { pc = 0x4c8e0f; continue; } // 4c8c3a: je 0x4c8e0f
        pc = 0x4c8c40; continue;
      case 0x4c8c40:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8c40: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c8c43: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c8c44: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8c49: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8c4c: test eax, eax
        if (R.zf) { pc = 0x4c8e0f; continue; } // 4c8c4e: je 0x4c8e0f
        pc = 0x4c8c54; continue;
      case 0x4c8c54:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c8c54: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8c5a: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8c5b: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8c60: test al, al
        if (!R.zf) { pc = 0x4c8e0f; continue; } // 4c8c62: jne 0x4c8e0f
        pc = 0x4c8c68; continue;
      case 0x4c8c68:
        R.eax = (R.m.u32(((0xae1068) | 0) >>> 0)) | 0; // 4c8c68: mov eax, dword ptr [0xae1068]
        R.edx = (R.m.u32(((0xae106c) | 0) >>> 0)) | 0; // 4c8c6d: mov edx, dword ptr [0xae106c]
        R.m.w32(((R.esp + 0xa0) | 0) >>> 0, (R.eax >>> 0)); // 4c8c73: mov dword ptr [esp + 0xa0], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c8c7a: mov cx, word ptr [esp + 0xa2]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2f) | 0) >>> 0), 16); // 4c8c82: cmp cx, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.edx >>> 0)); // 4c8c86: mov dword ptr [esp + 0xa4], edx
        if (!R.zf) { pc = 0x4c8ccd; continue; } // 4c8c8d: jne 0x4c8ccd
        pc = 0x4c8c8f; continue;
      case 0x4c8c8f:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c8c8f: cmp ax, word ptr [esi + 0x2d]
        if (!R.zf) { pc = 0x4c8ccd; continue; } // 4c8c93: jne 0x4c8ccd
        pc = 0x4c8c95; continue;
      case 0x4c8c95:
        R.push(0xae1068); // 4c8c95: push 0xae1068
        R.push((R.ebx >>> 0)); // 4c8c9a: push ebx
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 4c8c9b: call 0x53ab90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c8ca0: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 4c8ca3: cmp al, 0x18
        if (R.cL) { pc = 0x4c8cbe; continue; } // 4c8ca5: jl 0x4c8cbe
        pc = 0x4c8ca7; continue;
      case 0x4c8ca7:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8ca7: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c8cad: push ebx
        R.call(0x8d0a70, { n: 1, thisEcx: false, calleeClean: true }); // 4c8cae: call 0x8d0a70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8cb3: test eax, eax
        if (R.zf) { pc = 0x4c8cbe; continue; } // 4c8cb5: je 0x4c8cbe
        pc = 0x4c8cb7; continue;
      case 0x4c8cb7:
        R.eax = (0x1) | 0; // 4c8cb7: mov eax, 1
        pc = 0x4c8cc0; continue; // 4c8cbc: jmp 0x4c8cc0
      case 0x4c8cbe:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8cbe: xor eax, eax
        pc = 0x4c8cc0; continue;
      case 0x4c8cc0:
        R.push(0x0); // 4c8cc0: push 0
        R.push((R.eax >>> 0)); // 4c8cc2: push eax
        R.push(0x6); // 4c8cc3: push 6
        R.push((R.esi >>> 0)); // 4c8cc5: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8cc6: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c8cc8: call 0x4d6790
        pc = 0x4c8ccd; continue;
      case 0x4c8ccd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8ccd: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8cd0: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8cd6: add ecx, eax
        R.push(0x0); // 4c8cd8: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8cda: lea edx, [eax + eax*8]
        R.push(0x0); // 4c8cdd: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c8cdf: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8ce2: add edx, eax
        R.push(0x1); // 4c8ce4: push 1
        R.push(0x0); // 4c8ce6: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c8ce8: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 4c8ceb: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c8cec: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8cf1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8cf4: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8cf6: jne 0x4c9b76
        pc = 0x4c8cfc; continue;
      case 0x4c8cfc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8cfc: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8cff: shr al, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8d02: test al, al
        if (R.cLE) { pc = 0x4c9b76; continue; } // 4c8d04: jle 0x4c9b76
        pc = 0x4c8d0a; continue;
      case 0x4c8d0a:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4c8d0a: cmp al, 3
        if (R.cLE) { pc = 0x4c8d16; continue; } // 4c8d0c: jle 0x4c8d16
        pc = 0x4c8d0e; continue;
      case 0x4c8d0e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4c8d0e: cmp al, 5
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8d10: jne 0x4c9b76
        pc = 0x4c8d16; continue;
      case 0x4c8d16:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8d16: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4c8d1b: push 0
        R.push(0x0); // 4c8d1d: push 0
        R.push((R.ebx >>> 0)); // 4c8d1f: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c8d20: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8d26: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4c8d29: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8d2d: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8d33: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8d36: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c8d38: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8d3b: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c8d3d: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c8d40: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 4c8d44: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c8d45: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8d4a: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c8d4c: je 0x4c9b76
        pc = 0x4c8d52; continue;
      case 0x4c8d52:
        R.push(0x2); // 4c8d52: push 2
        R.push(0x3ff00000); // 4c8d54: push 0x3ff00000
        R.push(0x0); // 4c8d59: push 0
        R.push(0xffffffff); // 4c8d5b: push -1
        R.push(0x0); // 4c8d5d: push 0
        R.push(0x0); // 4c8d5f: push 0
        R.push((R.ebx >>> 0)); // 4c8d61: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8d62: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c8d64: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8d69: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8d6b: jne 0x4c9b76
        pc = 0x4c8d71; continue;
      case 0x4c8d71:
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 4c8d71: lea ecx, [esp + 0x148]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c8d78: call 0x85e410
        R.ecx = (((R.esp + 0x199) | 0)) | 0; // 4c8d7d: lea ecx, [esp + 0x199]
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x0); // 4c8d84: mov dword ptr [esp + 0x380], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c8d8f: call 0x54a110
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c8d94: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c8d96: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x148) | 0) >>> 0, (R.eax >>> 0)); // 4c8d9a: mov dword ptr [esp + 0x148], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8da1: mov al, byte ptr [esp + 0x17d]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4c8da8: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 4c8daa: and al, 0xc2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4c8dac: or al, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8dae: mov cl, byte ptr [ebx + 0x3d]
        R.m.w8(((R.esp + 0x17d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c8db1: mov byte ptr [esp + 0x17d], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8db8: mov al, byte ptr [esi + 0x4f]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.edx >>> 0)); // 4c8dbb: mov dword ptr [esp + 0x14c], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x197) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8dc2: mov dl, byte ptr [esp + 0x197]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8dc9: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4c8dcc: and dl, 0xf
        R.push(0x1); // 4c8dcf: push 1
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8dd1: shl al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c8dd4: or dl, al
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 4c8dd6: lea eax, [esp + 0x14c]
        R.m.w32(((R.esp + 0x384) | 0) >>> 0, 0x1); // 4c8ddd: mov dword ptr [esp + 0x384], 1
        R.m.w8(((R.esp + 0x19c) | 0) >>> 0, 0x1); // 4c8de8: mov byte ptr [esp + 0x19c], 1
        R.m.w32(((R.esp + 0x1a5) | 0) >>> 0, 0xffffffff); // 4c8df0: mov dword ptr [esp + 0x1a5], 0xffffffff
        R.m.w8(((R.esp + 0x1ad) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c8dfb: mov byte ptr [esp + 0x1ad], cl
        R.m.w8(((R.esp + 0x19b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c8e02: mov byte ptr [esp + 0x19b], dl
        R.push((R.eax >>> 0)); // 4c8e09: push eax
        pc = 0x4c94b4; continue; // 4c8e0a: jmp 0x4c94b4
      case 0x4c8e0f:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8e0f: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8e11: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 4c8e16: cmp al, 3
        if (R.zf) { pc = 0x4c8e29; continue; } // 4c8e18: je 0x4c8e29
        pc = 0x4c8e1a; continue;
      case 0x4c8e1a:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8e1a: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8e1c: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 4c8e21: cmp al, 5
        if (!R.zf) { pc = 0x4c8ee8; continue; } // 4c8e23: jne 0x4c8ee8
        pc = 0x4c8e29; continue;
      case 0x4c8e29:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8e29: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c8e2c: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c8e2d: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8e32: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8e35: test eax, eax
        if (R.zf) { pc = 0x4c8ee8; continue; } // 4c8e37: je 0x4c8ee8
        pc = 0x4c8e3d; continue;
      case 0x4c8e3d:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c8e3d: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8e43: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8e44: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8e49: test al, al
        if (!R.zf) { pc = 0x4c8ee8; continue; } // 4c8e4b: jne 0x4c8ee8
        pc = 0x4c8e51; continue;
      case 0x4c8e51:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8e51: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8e54: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8e5a: add ecx, eax
        R.push(0x0); // 4c8e5c: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8e5e: lea edx, [eax + eax*8]
        R.push(0x0); // 4c8e61: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c8e63: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8e66: add edx, eax
        R.push(0x1); // 4c8e68: push 1
        R.push(0x0); // 4c8e6a: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c8e6c: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 4c8e6f: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c8e70: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8e75: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8e78: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8e7a: jne 0x4c9b76
        pc = 0x4c8e80; continue;
      case 0x4c8e80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8e80: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8e83: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c8e86: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8e89: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 4c8e8a: cmp eax, 4
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c8e8d: ja 0x4c9b76
        pc = 0x4c8e93; continue;
      case 0x4c8e93:
        pc = [0x4c8e9a, 0x4c8e9a, 0x4c8e9a, 0x4c9b5f, 0x4c9b5f][R.eax >>> 0]; continue; // 4c8e93: jmp dword ptr [eax*4 + 0x4c9ec8]
      case 0x4c8e9a:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8e9a: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8ea0: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c8ea3: push 0
        R.push(0x0); // 4c8ea5: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c8ea7: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8ead: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c8eb0: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8eb4: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8eba: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8ebd: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8ebf: add edx, eax
        R.push((R.ebx >>> 0)); // 4c8ec1: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c8ec2: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c8ec5: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c8ec9: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c8eca: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8ecf: test eax, eax
        R.push(0x2); // 4c8ed1: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c8ed3: je 0x4c9b61
        pc = 0x4c8ed9; continue;
      case 0x4c8ed9:
        R.push(0x3ff33333); // 4c8ed9: push 0x3ff33333
        R.push(0x33333333); // 4c8ede: push 0x33333333
        pc = 0x4c9b68; continue; // 4c8ee3: jmp 0x4c9b68
      case 0x4c8ee8:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c8ee8: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c8eea: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4c8eef: cmp al, 1
        if (!R.zf) { pc = 0x4c91f6; continue; } // 4c8ef1: jne 0x4c91f6
        pc = 0x4c8ef7; continue;
      case 0x4c8ef7:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c8ef7: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c8efd: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8efe: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c8f03: test al, al
        if (!R.zf) { pc = 0x4c91f6; continue; } // 4c8f05: jne 0x4c91f6
        pc = 0x4c8f0b; continue;
      case 0x4c8f0b:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c8f0b: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8f0e: test eax, eax
        if (R.zf) { pc = 0x4c8f5e; continue; } // 4c8f10: je 0x4c8f5e
        pc = 0x4c8f12; continue;
      case 0x4c8f12:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c8f12: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c8f5e; continue; } // 4c8f16: jne 0x4c8f5e
        pc = 0x4c8f18; continue;
      case 0x4c8f18:
        R.push(0xae1090); // 4c8f18: push 0xae1090
        R.push((R.ebx >>> 0)); // 4c8f1d: push ebx
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 4c8f1e: call 0x53ab90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c8f23: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 4c8f26: cmp al, 0x18
        if (R.cL) { pc = 0x4c8f4d; continue; } // 4c8f28: jl 0x4c8f4d
        pc = 0x4c8f2a; continue;
      case 0x4c8f2a:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c8f2a: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c8f30: push ebx
        R.call(0x8d0a70, { n: 1, thisEcx: false, calleeClean: true }); // 4c8f31: call 0x8d0a70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8f36: test eax, eax
        if (R.zf) { pc = 0x4c8f4d; continue; } // 4c8f38: je 0x4c8f4d
        pc = 0x4c8f3a; continue;
      case 0x4c8f3a:
        R.eax = (0x1) | 0; // 4c8f3a: mov eax, 1
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8f3f: mov ecx, edi
        R.push((R.eax >>> 0)); // 4c8f41: push eax
        R.push((R.eax >>> 0)); // 4c8f42: push eax
        R.push(0x5); // 4c8f43: push 5
        R.push((R.esi >>> 0)); // 4c8f45: push esi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c8f46: call 0x4d6790
        pc = 0x4c8fab; continue; // 4c8f4b: jmp 0x4c8fab
      case 0x4c8f4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c8f4d: xor eax, eax
        R.push(0x1); // 4c8f4f: push 1
        R.push((R.eax >>> 0)); // 4c8f51: push eax
        R.push(0x5); // 4c8f52: push 5
        R.push((R.esi >>> 0)); // 4c8f54: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8f55: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c8f57: call 0x4d6790
        pc = 0x4c8fab; continue; // 4c8f5c: jmp 0x4c8fab
      case 0x4c8f5e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8f5e: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8f61: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8f67: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8f69: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c8f6c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8f6f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c8f71: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c8f74: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c8f7a: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c8f7b: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8f80: test eax, eax
        if (R.zf) { pc = 0x4c8f94; continue; } // 4c8f82: je 0x4c8f94
        pc = 0x4c8f84; continue;
      case 0x4c8f84:
        R.push(0x0); // 4c8f84: push 0
        R.push(0x0); // 4c8f86: push 0
        R.push(0x5); // 4c8f88: push 5
        R.push((R.esi >>> 0)); // 4c8f8a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8f8b: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c8f8d: call 0x4d6790
        pc = 0x4c8fab; continue; // 4c8f92: jmp 0x4c8fab
      case 0x4c8f94:
        R.push(0x2); // 4c8f94: push 2
        R.push(0x3ff00000); // 4c8f96: push 0x3ff00000
        R.push(0x0); // 4c8f9b: push 0
        R.push(0xffffffff); // 4c8f9d: push -1
        R.push(0x0); // 4c8f9f: push 0
        R.push(0x0); // 4c8fa1: push 0
        R.push((R.ebx >>> 0)); // 4c8fa3: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c8fa4: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c8fa6: call 0x4cda70
        pc = 0x4c8fab; continue;
      case 0x4c8fab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8fab: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c8fae: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c8faf: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c8fb4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8fb7: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c8fb9: je 0x4c9b76
        pc = 0x4c8fbf; continue;
      case 0x4c8fbf:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c8fbf: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c8fc2: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8fc8: add ecx, eax
        R.push(0x0); // 4c8fca: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c8fcc: lea edx, [eax + eax*8]
        R.push(0x0); // 4c8fcf: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c8fd1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c8fd4: add edx, eax
        R.push(0x1); // 4c8fd6: push 1
        R.push(0x0); // 4c8fd8: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c8fda: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 4c8fdd: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c8fde: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c8fe3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c8fe6: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c8fe8: jne 0x4c9b76
        pc = 0x4c8fee; continue;
      case 0x4c8fee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c8fee: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c8ff1: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c8ff4: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c8ff7: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 4c8ff8: cmp eax, 5
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c8ffb: ja 0x4c9b76
        pc = 0x4c9001; continue;
      case 0x4c9001:
        pc = [0x4c9008, 0x4c9008, 0x4c9008, 0x4c9b5f, 0x4c9b5f, 0x4c9b5f][R.eax >>> 0]; continue; // 4c9001: jmp dword ptr [eax*4 + 0x4c9edc]
      case 0x4c9008:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9008: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c900e: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c9011: push 0
        R.push(0x0); // 4c9013: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c9015: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c901b: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c901e: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9022: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9028: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c902b: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c902d: add edx, eax
        R.push((R.ebx >>> 0)); // 4c902f: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9030: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9033: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c9037: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c9038: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c903d: test eax, eax
        R.push(0x2); // 4c903f: push 2
        if (R.zf) { pc = 0x4c9121; continue; } // 4c9041: je 0x4c9121
        pc = 0x4c9047; continue;
      case 0x4c9047:
        R.push(0x3ff19999); // 4c9047: push 0x3ff19999
        R.push(0x9999999a); // 4c904c: push 0x9999999a
        R.push(0xffffffff); // 4c9051: push -1
        R.push(0x0); // 4c9053: push 0
        R.push(0x0); // 4c9055: push 0
        R.push((R.ebx >>> 0)); // 4c9057: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9058: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c905a: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c905f: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9061: jne 0x4c9b76
        pc = 0x4c9067; continue;
      case 0x4c9067:
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 4c9067: lea ecx, [esp + 0x298]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c906e: call 0x85e410
        R.ecx = (((R.esp + 0x2e9) | 0)) | 0; // 4c9073: lea ecx, [esp + 0x2e9]
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x2); // 4c907a: mov dword ptr [esp + 0x380], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c9085: call 0x54a110
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c908a: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c908e: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x298) | 0) >>> 0, (R.ecx >>> 0)); // 4c9090: mov dword ptr [esp + 0x298], ecx
        R.m.w8(((R.esp + 0x2e8) | 0) >>> 0, 0x1); // 4c9097: mov byte ptr [esp + 0x2e8], 1
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4c909f: mov eax, dword ptr [edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2cd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c90a1: mov dl, byte ptr [esp + 0x2cd]
        R.m.w32(((R.esp + 0x29c) | 0) >>> 0, (R.eax >>> 0)); // 4c90a8: mov dword ptr [esp + 0x29c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c90af: mov al, byte ptr [ebx + 0x3d]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 4c90b2: and dl, 0xc2
        R.m.w8(((R.esp + 0x2f9) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c90b5: mov byte ptr [esp + 0x2f9], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c90bc: mov al, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4c90bf: or dl, 2
        R.m.w8(((R.esp + 0x2cd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c90c2: mov byte ptr [esp + 0x2cd], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2e7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c90c9: mov dl, byte ptr [esp + 0x2e7]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c90d0: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4c90d3: and dl, 0xf
        R.m.w32(((R.esp + 0x2f1) | 0) >>> 0, 0xffffffff); // 4c90d6: mov dword ptr [esp + 0x2f1], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c90e1: shl al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c90e4: or dl, al
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c90e6: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c90e9: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c90ec: sub eax, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c90ee: mov ecx, dword ptr [0xae2d0c]
        R.m.w8(((R.esp + 0x2e7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c90f4: mov byte ptr [esp + 0x2e7], dl
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x3); // 4c90fb: mov dword ptr [esp + 0x380], 3
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9106: mov dl, byte ptr [eax + ecx + 0xb]
        R.eax = (((R.eax + R.ecx + 0xb) | 0)) | 0; // 4c910a: lea eax, [eax + ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4c910e: or dl, 0x80
        R.push(0x1); // 4c9111: push 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9113: mov byte ptr [eax], dl
        R.edx = (((R.esp + 0x29c) | 0)) | 0; // 4c9115: lea edx, [esp + 0x29c]
        pc = 0x4c94b3; continue; // 4c911c: jmp 0x4c94b3
      case 0x4c9121:
        R.push(0x3ff00000); // 4c9121: push 0x3ff00000
        R.push(0x0); // 4c9126: push 0
        R.push(0xffffffff); // 4c9128: push -1
        R.push(0x0); // 4c912a: push 0
        R.push(0x0); // 4c912c: push 0
        R.push((R.ebx >>> 0)); // 4c912e: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c912f: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c9131: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9136: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9138: jne 0x4c9b76
        pc = 0x4c913e; continue;
      case 0x4c913e:
        R.ecx = (((R.esp + 0x1b8) | 0)) | 0; // 4c913e: lea ecx, [esp + 0x1b8]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c9145: call 0x85e410
        R.ecx = (((R.esp + 0x209) | 0)) | 0; // 4c914a: lea ecx, [esp + 0x209]
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x4); // 4c9151: mov dword ptr [esp + 0x380], 4
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c915c: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c9161: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9165: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x1b8) | 0) >>> 0, (R.ecx >>> 0)); // 4c9167: mov dword ptr [esp + 0x1b8], ecx
        R.m.w8(((R.esp + 0x208) | 0) >>> 0, 0x1); // 4c916e: mov byte ptr [esp + 0x208], 1
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9176: mov edx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1ed) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9178: mov al, byte ptr [esp + 0x1ed]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 4c917f: and al, 0xc2
        R.m.w32(((R.esp + 0x1bc) | 0) >>> 0, (R.edx >>> 0)); // 4c9181: mov dword ptr [esp + 0x1bc], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9188: mov dl, byte ptr [ebx + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4c918b: or al, 2
        R.m.w8(((R.esp + 0x1ed) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c918d: mov byte ptr [esp + 0x1ed], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9194: mov al, byte ptr [esi + 0x4f]
        R.m.w8(((R.esp + 0x219) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9197: mov byte ptr [esp + 0x219], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x207) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c919e: mov dl, byte ptr [esp + 0x207]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c91a5: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4c91a8: and dl, 0xf
        R.m.w32(((R.esp + 0x211) | 0) >>> 0, 0xffffffff); // 4c91ab: mov dword ptr [esp + 0x211], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c91b6: shl al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c91b9: or dl, al
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c91bb: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c91be: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c91c1: sub eax, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c91c3: mov ecx, dword ptr [0xae2d0c]
        R.m.w8(((R.esp + 0x207) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c91c9: mov byte ptr [esp + 0x207], dl
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x5); // 4c91d0: mov dword ptr [esp + 0x380], 5
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c91db: mov dl, byte ptr [eax + ecx + 0xb]
        R.eax = (((R.eax + R.ecx + 0xb) | 0)) | 0; // 4c91df: lea eax, [eax + ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4c91e3: or dl, 0x80
        R.push(0x1); // 4c91e6: push 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c91e8: mov byte ptr [eax], dl
        R.edx = (((R.esp + 0x1bc) | 0)) | 0; // 4c91ea: lea edx, [esp + 0x1bc]
        pc = 0x4c94b3; continue; // 4c91f1: jmp 0x4c94b3
      case 0x4c91f6:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c91f6: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c91f8: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 4c91fd: cmp al, 7
        if (!R.zf) { pc = 0x4c9555; continue; } // 4c91ff: jne 0x4c9555
        pc = 0x4c9205; continue;
      case 0x4c9205:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c9205: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c920b: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c920c: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c9211: test al, al
        if (!R.zf) { pc = 0x4c9555; continue; } // 4c9213: jne 0x4c9555
        pc = 0x4c9219; continue;
      case 0x4c9219:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c9219: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c921c: test eax, eax
        if (R.zf) { pc = 0x4c9518; continue; } // 4c921e: je 0x4c9518
        pc = 0x4c9224; continue;
      case 0x4c9224:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c9224: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c9518; continue; } // 4c9228: jne 0x4c9518
        pc = 0x4c922e; continue;
      case 0x4c922e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c922e: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9231: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9237: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9239: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c923c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c923f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9241: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c9244: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c924a: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c924b: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9250: test eax, eax
        if (R.zf) { pc = 0x4c929f; continue; } // 4c9252: je 0x4c929f
        pc = 0x4c9254; continue;
      case 0x4c9254:
        R.push(0xae1010); // 4c9254: push 0xae1010
        R.push((R.ebx >>> 0)); // 4c9259: push ebx
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 4c925a: call 0x53ab90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c925f: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 4c9262: cmp al, 0x18
        if (R.cL) { pc = 0x4c928c; continue; } // 4c9264: jl 0x4c928c
        pc = 0x4c9266; continue;
      case 0x4c9266:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9266: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c926c: push ebx
        R.call(0x8d0a70, { n: 1, thisEcx: false, calleeClean: true }); // 4c926d: call 0x8d0a70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9272: test eax, eax
        if (R.zf) { pc = 0x4c928c; continue; } // 4c9274: je 0x4c928c
        pc = 0x4c9276; continue;
      case 0x4c9276:
        R.eax = (0x1) | 0; // 4c9276: mov eax, 1
        R.push(0x0); // 4c927b: push 0
        R.push((R.eax >>> 0)); // 4c927d: push eax
        R.push((R.eax >>> 0)); // 4c927e: push eax
        R.push((R.esi >>> 0)); // 4c927f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9280: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c9282: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c9287: jmp 0x4c9b76
      case 0x4c928c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c928c: xor eax, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4c928e: mov ecx, edi
        R.push((R.eax >>> 0)); // 4c9290: push eax
        R.push((R.eax >>> 0)); // 4c9291: push eax
        R.push(0x1); // 4c9292: push 1
        R.push((R.esi >>> 0)); // 4c9294: push esi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c9295: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c929a: jmp 0x4c9b76
      case 0x4c929f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c929f: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c92a2: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c92a3: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c92a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c92ab: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c92ad: je 0x4c9b76
        pc = 0x4c92b3; continue;
      case 0x4c92b3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c92b3: mov dl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c92b6: shr dl, 4
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c92b9: movsx eax, dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c92bc: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 4c92bd: cmp eax, 5
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c92c0: ja 0x4c9b76
        pc = 0x4c92c6; continue;
      case 0x4c92c6:
        pc = [0x4c92cd, 0x4c92cd, 0x4c94cb, 0x4c94cb, 0x4c94cb, 0x4c9b5f][R.eax >>> 0]; continue; // 4c92c6: jmp dword ptr [eax*4 + 0x4c9ef4]
      case 0x4c92cd:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c92cd: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4c92d2: push 0
        R.push(0x0); // 4c92d4: push 0
        R.push((R.ebx >>> 0)); // 4c92d6: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c92d7: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c92dd: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4c92e0: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c92e4: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c92ea: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c92ed: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c92ef: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c92f2: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c92f4: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c92f7: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 4c92fb: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c92fc: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9301: test eax, eax
        R.push(0x2); // 4c9303: push 2
        if (R.zf) { pc = 0x4c93e3; continue; } // 4c9305: je 0x4c93e3
        pc = 0x4c930b; continue;
      case 0x4c930b:
        R.push(0x3ff4cccc); // 4c930b: push 0x3ff4cccc
        R.push(0xcccccccd); // 4c9310: push 0xcccccccd
        R.push(0xffffffff); // 4c9315: push -1
        R.push(0x0); // 4c9317: push 0
        R.push(0x0); // 4c9319: push 0
        R.push((R.ebx >>> 0)); // 4c931b: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c931c: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c931e: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9323: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9325: jne 0x4c9b76
        pc = 0x4c932b; continue;
      case 0x4c932b:
        R.ecx = (((R.esp + 0x228) | 0)) | 0; // 4c932b: lea ecx, [esp + 0x228]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c9332: call 0x85e410
        R.ecx = (((R.esp + 0x279) | 0)) | 0; // 4c9337: lea ecx, [esp + 0x279]
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x6); // 4c933e: mov dword ptr [esp + 0x380], 6
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c9349: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c934e: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9352: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, (R.ecx >>> 0)); // 4c9354: mov dword ptr [esp + 0x228], ecx
        R.m.w8(((R.esp + 0x278) | 0) >>> 0, 0x1); // 4c935b: mov byte ptr [esp + 0x278], 1
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9363: mov edx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x25d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9365: mov al, byte ptr [esp + 0x25d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 4c936c: and al, 0xc2
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, (R.edx >>> 0)); // 4c936e: mov dword ptr [esp + 0x22c], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9375: mov dl, byte ptr [ebx + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4c9378: or al, 2
        R.m.w8(((R.esp + 0x25d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c937a: mov byte ptr [esp + 0x25d], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9381: mov al, byte ptr [esi + 0x4f]
        R.m.w8(((R.esp + 0x289) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9384: mov byte ptr [esp + 0x289], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x277) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c938b: mov dl, byte ptr [esp + 0x277]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c9392: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4c9395: and dl, 0xf
        R.m.w32(((R.esp + 0x281) | 0) >>> 0, 0xffffffff); // 4c9398: mov dword ptr [esp + 0x281], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c93a3: shl al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c93a6: or dl, al
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c93a8: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c93ab: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c93ae: sub eax, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c93b0: mov ecx, dword ptr [0xae2d0c]
        R.m.w8(((R.esp + 0x277) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c93b6: mov byte ptr [esp + 0x277], dl
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x7); // 4c93bd: mov dword ptr [esp + 0x380], 7
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c93c8: mov dl, byte ptr [eax + ecx + 0xb]
        R.eax = (((R.eax + R.ecx + 0xb) | 0)) | 0; // 4c93cc: lea eax, [eax + ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4c93d0: or dl, 0x80
        R.push(0x1); // 4c93d3: push 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c93d5: mov byte ptr [eax], dl
        R.edx = (((R.esp + 0x22c) | 0)) | 0; // 4c93d7: lea edx, [esp + 0x22c]
        pc = 0x4c94b3; continue; // 4c93de: jmp 0x4c94b3
      case 0x4c93e3:
        R.push(0x3ff00000); // 4c93e3: push 0x3ff00000
        R.push(0x0); // 4c93e8: push 0
        R.push(0xffffffff); // 4c93ea: push -1
        R.push(0x0); // 4c93ec: push 0
        R.push(0x0); // 4c93ee: push 0
        R.push((R.ebx >>> 0)); // 4c93f0: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c93f1: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c93f3: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c93f8: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c93fa: jne 0x4c9b76
        pc = 0x4c9400; continue;
      case 0x4c9400:
        R.ecx = (((R.esp + 0x308) | 0)) | 0; // 4c9400: lea ecx, [esp + 0x308]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4c9407: call 0x85e410
        R.ecx = (((R.esp + 0x359) | 0)) | 0; // 4c940c: lea ecx, [esp + 0x359]
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x8); // 4c9413: mov dword ptr [esp + 0x380], 8
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4c941e: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4c9423: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9427: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x308) | 0) >>> 0, (R.ecx >>> 0)); // 4c9429: mov dword ptr [esp + 0x308], ecx
        R.m.w8(((R.esp + 0x358) | 0) >>> 0, 0x1); // 4c9430: mov byte ptr [esp + 0x358], 1
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9438: mov edx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x33d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c943a: mov al, byte ptr [esp + 0x33d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc2, 8)) & 0xff) << 0)) | 0; // 4c9441: and al, 0xc2
        R.m.w32(((R.esp + 0x30c) | 0) >>> 0, (R.edx >>> 0)); // 4c9443: mov dword ptr [esp + 0x30c], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c944a: mov dl, byte ptr [ebx + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 4c944d: or al, 2
        R.m.w8(((R.esp + 0x33d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c944f: mov byte ptr [esp + 0x33d], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9456: mov al, byte ptr [esi + 0x4f]
        R.m.w8(((R.esp + 0x369) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9459: mov byte ptr [esp + 0x369], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x357) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9460: mov dl, byte ptr [esp + 0x357]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c9467: shr al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4c946a: and dl, 0xf
        R.m.w32(((R.esp + 0x361) | 0) >>> 0, 0xffffffff); // 4c946d: mov dword ptr [esp + 0x361], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c9478: shl al, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c947b: or dl, al
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4c947d: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c9480: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c9483: sub eax, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9485: mov ecx, dword ptr [0xae2d0c]
        R.m.w8(((R.esp + 0x357) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c948b: mov byte ptr [esp + 0x357], dl
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0x9); // 4c9492: mov dword ptr [esp + 0x380], 9
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c949d: mov dl, byte ptr [eax + ecx + 0xb]
        R.eax = (((R.eax + R.ecx + 0xb) | 0)) | 0; // 4c94a1: lea eax, [eax + ecx + 0xb]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4c94a5: or dl, 0x80
        R.push(0x1); // 4c94a8: push 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c94aa: mov byte ptr [eax], dl
        R.edx = (((R.esp + 0x30c) | 0)) | 0; // 4c94ac: lea edx, [esp + 0x30c]
        pc = 0x4c94b3; continue;
      case 0x4c94b3:
        R.push((R.edx >>> 0)); // 4c94b3: push edx
        pc = 0x4c94b4; continue;
      case 0x4c94b4:
        R.ecx = ((R.edi >>> 0)) | 0; // 4c94b4: mov ecx, edi
        R.call(0x4d49a0, { n: 2, thisEcx: true, calleeClean: true }); // 4c94b6: call 0x4d49a0
        R.m.w32(((R.esp + 0x380) | 0) >>> 0, 0xffffffff); // 4c94bb: mov dword ptr [esp + 0x380], 0xffffffff
        pc = 0x4c9b76; continue; // 4c94c6: jmp 0x4c9b76
      case 0x4c94cb:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c94cb: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4c94d0: push 0
        R.push(0x0); // 4c94d2: push 0
        R.push((R.ebx >>> 0)); // 4c94d4: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c94d5: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c94db: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4c94de: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c94e2: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c94e8: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c94eb: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c94ed: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c94f0: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c94f2: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c94f5: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 4c94f9: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c94fa: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c94ff: test eax, eax
        R.push(0x2); // 4c9501: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c9503: je 0x4c9b61
        pc = 0x4c9509; continue;
      case 0x4c9509:
        R.push(0x3ff19999); // 4c9509: push 0x3ff19999
        R.push(0x9999999a); // 4c950e: push 0x9999999a
        pc = 0x4c9b68; continue; // 4c9513: jmp 0x4c9b68
      case 0x4c9518:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9518: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c951b: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9521: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9523: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9526: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9529: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c952b: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c952e: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c9534: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c9535: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c953a: test eax, eax
        if (R.zf) { pc = 0x4c9b5f; continue; } // 4c953c: je 0x4c9b5f
        pc = 0x4c9542; continue;
      case 0x4c9542:
        R.push(0x0); // 4c9542: push 0
        R.push(0x0); // 4c9544: push 0
        R.push(0x1); // 4c9546: push 1
        R.push((R.esi >>> 0)); // 4c9548: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9549: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c954b: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c9550: jmp 0x4c9b76
      case 0x4c9555:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c9555: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c9557: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 4c955c: cmp al, 9
        if (R.zf) { pc = 0x4c956f; continue; } // 4c955e: je 0x4c956f
        pc = 0x4c9560; continue;
      case 0x4c9560:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c9560: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c9562: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 4c9567: cmp al, 0xb
        if (!R.zf) { pc = 0x4c967c; continue; } // 4c9569: jne 0x4c967c
        pc = 0x4c956f; continue;
      case 0x4c956f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c956f: mov cl, byte ptr [ebx + 0x3d]
        R.push((R.ecx >>> 0)); // 4c9572: push ecx
        R.call(0x53b620, { n: 1, thisEcx: false, calleeClean: false }); // 4c9573: call 0x53b620
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c9578: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c957b: test eax, eax
        if (R.zf) { pc = 0x4c967c; continue; } // 4c957d: je 0x4c967c
        pc = 0x4c9583; continue;
      case 0x4c9583:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c9583: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c9589: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c958a: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c958f: test al, al
        if (!R.zf) { pc = 0x4c967c; continue; } // 4c9591: jne 0x4c967c
        pc = 0x4c9597; continue;
      case 0x4c9597:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9597: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c959a: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c95a0: add ecx, eax
        R.push(0x0); // 4c95a2: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c95a4: lea edx, [eax + eax*8]
        R.push(0x0); // 4c95a7: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c95a9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c95ac: add edx, eax
        R.push(0x1); // 4c95ae: push 1
        R.push(0x0); // 4c95b0: push 0
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c95b2: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 4c95b5: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c95b6: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c95bb: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c95be: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c95c0: jne 0x4c9b76
        pc = 0x4c95c6; continue;
      case 0x4c95c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c95c6: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c95c9: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c95cc: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c95cf: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 4c95d0: cmp eax, 5
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c95d3: ja 0x4c9b76
        pc = 0x4c95d9; continue;
      case 0x4c95d9:
        pc = [0x4c95e0, 0x4c95e0, 0x4c962e, 0x4c962e, 0x4c962e, 0x4c9b5f][R.eax >>> 0]; continue; // 4c95d9: jmp dword ptr [eax*4 + 0x4c9f0c]
      case 0x4c95e0:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c95e0: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c95e6: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c95e9: push 0
        R.push(0x0); // 4c95eb: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c95ed: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c95f3: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c95f6: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c95fa: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9600: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9603: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9605: add edx, eax
        R.push((R.ebx >>> 0)); // 4c9607: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9608: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c960b: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c960f: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c9610: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9615: test eax, eax
        R.push(0x2); // 4c9617: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c9619: je 0x4c9b61
        pc = 0x4c961f; continue;
      case 0x4c961f:
        R.push(0x3ff66666); // 4c961f: push 0x3ff66666
        R.push(0x66666666); // 4c9624: push 0x66666666
        pc = 0x4c9b68; continue; // 4c9629: jmp 0x4c9b68
      case 0x4c962e:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c962e: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9634: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c9637: push 0
        R.push(0x0); // 4c9639: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c963b: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9641: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c9644: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9648: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c964e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9651: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9653: add edx, eax
        R.push((R.ebx >>> 0)); // 4c9655: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9656: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9659: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c965d: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c965e: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9663: test eax, eax
        R.push(0x2); // 4c9665: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c9667: je 0x4c9b61
        pc = 0x4c966d; continue;
      case 0x4c966d:
        R.push(0x3ff33333); // 4c966d: push 0x3ff33333
        R.push(0x33333333); // 4c9672: push 0x33333333
        pc = 0x4c9b68; continue; // 4c9677: jmp 0x4c9b68
      case 0x4c967c:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c967c: mov ecx, esi
        R.call(0x867d30, { n: 0, thisEcx: true, calleeClean: false }); // 4c967e: call 0x867d30
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 4c9683: cmp al, 0xd
        if (!R.zf) { pc = 0x4c9819; continue; } // 4c9685: jne 0x4c9819
        pc = 0x4c968b; continue;
      case 0x4c968b:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 4c968b: mov ecx, dword ptr [0xb7434c]
        R.push((R.ebx >>> 0)); // 4c9691: push ebx
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 4c9692: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c9697: test al, al
        if (!R.zf) { pc = 0x4c9819; continue; } // 4c9699: jne 0x4c9819
        pc = 0x4c969f; continue;
      case 0x4c969f:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c969f: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c96a2: test eax, eax
        if (R.zf) { pc = 0x4c97dc; continue; } // 4c96a4: je 0x4c97dc
        pc = 0x4c96aa; continue;
      case 0x4c96aa:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c96aa: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c97dc; continue; } // 4c96ae: jne 0x4c97dc
        pc = 0x4c96b4; continue;
      case 0x4c96b4:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c96b4: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c96b7: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c96bd: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c96bf: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c96c2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c96c5: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c96c7: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c96ca: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c96d0: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c96d1: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c96d6: test eax, eax
        if (R.zf) { pc = 0x4c9726; continue; } // 4c96d8: je 0x4c9726
        pc = 0x4c96da; continue;
      case 0x4c96da:
        R.push(0xae1048); // 4c96da: push 0xae1048
        R.push((R.ebx >>> 0)); // 4c96df: push ebx
        R.call(0x53ab90, { n: 2, thisEcx: false, calleeClean: false }); // 4c96e0: call 0x53ab90
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c96e5: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 4c96e8: cmp al, 0x18
        if (R.cL) { pc = 0x4c9713; continue; } // 4c96ea: jl 0x4c9713
        pc = 0x4c96ec; continue;
      case 0x4c96ec:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c96ec: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c96f2: push ebx
        R.call(0x8d0a70, { n: 1, thisEcx: false, calleeClean: true }); // 4c96f3: call 0x8d0a70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c96f8: test eax, eax
        if (R.zf) { pc = 0x4c9713; continue; } // 4c96fa: je 0x4c9713
        pc = 0x4c96fc; continue;
      case 0x4c96fc:
        R.eax = (0x1) | 0; // 4c96fc: mov eax, 1
        R.push(0x0); // 4c9701: push 0
        R.push((R.eax >>> 0)); // 4c9703: push eax
        R.push(0x4); // 4c9704: push 4
        R.push((R.esi >>> 0)); // 4c9706: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9707: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c9709: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c970e: jmp 0x4c9b76
      case 0x4c9713:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c9713: xor eax, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9715: mov ecx, edi
        R.push((R.eax >>> 0)); // 4c9717: push eax
        R.push((R.eax >>> 0)); // 4c9718: push eax
        R.push(0x4); // 4c9719: push 4
        R.push((R.esi >>> 0)); // 4c971b: push esi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c971c: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c9721: jmp 0x4c9b76
      case 0x4c9726:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9726: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c9729: shr cl, 4
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c972c: movsx eax, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c972f: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 4c9730: cmp eax, 5
        if (!R.cBE) { pc = 0x4c9b76; continue; } // 4c9733: ja 0x4c9b76
        pc = 0x4c9739; continue;
      case 0x4c9739:
        pc = [0x4c9740, 0x4c9740, 0x4c978e, 0x4c978e, 0x4c978e, 0x4c9b5f][R.eax >>> 0]; continue; // 4c9739: jmp dword ptr [eax*4 + 0x4c9f24]
      case 0x4c9740:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9740: mov edx, dword ptr [0xde1f54]
        R.push(0x0); // 4c9746: push 0
        R.push(0x0); // 4c9748: push 0
        R.push((R.ebx >>> 0)); // 4c974a: push ebx
        R.eax = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 4c974b: mov eax, dword ptr [edx + 0x856]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9751: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c9757: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c975b: mov eax, dword ptr [esi + 4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c975e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9760: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9763: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9766: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9768: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c976b: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c976f: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c9770: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9775: test eax, eax
        R.push(0x2); // 4c9777: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c9779: je 0x4c9b61
        pc = 0x4c977f; continue;
      case 0x4c977f:
        R.push(0x3ff66666); // 4c977f: push 0x3ff66666
        R.push(0x66666666); // 4c9784: push 0x66666666
        pc = 0x4c9b68; continue; // 4c9789: jmp 0x4c9b68
      case 0x4c978e:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c978e: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9794: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c9797: push 0
        R.push(0x0); // 4c9799: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c979b: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c97a1: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c97a4: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c97a8: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c97ae: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c97b1: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c97b3: add edx, eax
        R.push((R.ebx >>> 0)); // 4c97b5: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c97b6: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c97b9: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c97bd: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c97be: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c97c3: test eax, eax
        R.push(0x2); // 4c97c5: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c97c7: je 0x4c9b61
        pc = 0x4c97cd; continue;
      case 0x4c97cd:
        R.push(0x3ff33333); // 4c97cd: push 0x3ff33333
        R.push(0x33333333); // 4c97d2: push 0x33333333
        pc = 0x4c9b68; continue; // 4c97d7: jmp 0x4c9b68
      case 0x4c97dc:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c97dc: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c97df: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c97e5: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c97e7: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c97ea: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c97ed: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c97ef: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c97f2: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c97f8: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c97f9: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c97fe: test eax, eax
        if (R.zf) { pc = 0x4c9b5f; continue; } // 4c9800: je 0x4c9b5f
        pc = 0x4c9806; continue;
      case 0x4c9806:
        R.push(0x0); // 4c9806: push 0
        R.push(0x0); // 4c9808: push 0
        R.push(0x4); // 4c980a: push 4
        R.push((R.esi >>> 0)); // 4c980c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 4c980d: mov ecx, edi
        R.call(0x4d6790, { n: 4, thisEcx: false, calleeClean: true }); // 4c980f: call 0x4d6790
        pc = 0x4c9b76; continue; // 4c9814: jmp 0x4c9b76
      case 0x4c9819:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c9819: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c981c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c981e: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c9821: mov ax, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 4c9825: mov dword ptr [esp + 0x68], ecx
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 4c9829: mov dword ptr [esp + 0x6c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c982d: mov dx, word ptr [esp + 0x6a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4c9832: cmp dx, ax
        if (R.cf) { pc = 0x4c9b76; continue; } // 4c9835: jb 0x4c9b76
        pc = 0x4c983b; continue;
      case 0x4c983b:
        if (!R.cBE) { pc = 0x4c984e; continue; } // 4c983b: ja 0x4c984e
        pc = 0x4c983d; continue;
      case 0x4c983d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c983d: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c983f: cmp cx, word ptr [esi + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4c9843: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9846: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9848: jne 0x4c9b76
        pc = 0x4c984e; continue;
      case 0x4c984e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c984e: mov al, byte ptr [esi + 0x35]
        R.push(0x0); // 4c9851: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc1, 8)) & 0xff) << 0)) | 0; // 4c9853: and al, 0xc1
        R.push(0x2); // 4c9855: push 2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 4c9857: or al, 1
        R.push((R.ebx >>> 0)); // 4c9859: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c985a: mov ecx, edi
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c985c: mov byte ptr [esi + 0x35], al
        R.call(0x4da590, { n: 3, thisEcx: true, calleeClean: true }); // 4c985f: call 0x4da590
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c9864: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9867: test eax, eax
        if (R.zf) { pc = 0x4c9b34; continue; } // 4c9869: je 0x4c9b34
        pc = 0x4c986f; continue;
      case 0x4c986f:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c986f: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c9b34; continue; } // 4c9873: jne 0x4c9b34
        pc = 0x4c9879; continue;
      case 0x4c9879:
        R.ecx = ((R.esi >>> 0)) | 0; // 4c9879: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 4c987b: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9880: test eax, eax
        if (!R.zf) { pc = 0x4c9b12; continue; } // 4c9882: jne 0x4c9b12
        pc = 0x4c9888; continue;
      case 0x4c9888:
        R.logic(R.m.u8(((R.esi + 0x4e) | 0) >>> 0) & 0x8, 8); // 4c9888: test byte ptr [esi + 0x4e], 8
        if (!R.zf) { pc = 0x4c9b12; continue; } // 4c988c: jne 0x4c9b12
        pc = 0x4c9892; continue;
      case 0x4c9892:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9892: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c9894: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c989a: cmp eax, ecx
        if (R.cL) { pc = 0x4c98a2; continue; } // 4c989c: jl 0x4c98a2
        pc = 0x4c989e; continue;
      case 0x4c989e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c989e: xor eax, eax
        pc = 0x4c98c9; continue; // 4c98a0: jmp 0x4c98c9
      case 0x4c98a2:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c98a2: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c98a8: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c98ab: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c98ae: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4c98b0: mov eax, dword ptr [ecx + edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c98b3: test eax, eax
        if (!R.cL) { pc = 0x4c98bb; continue; } // 4c98b5: jge 0x4c98bb
        pc = 0x4c98b7; continue;
      case 0x4c98b7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c98b7: xor eax, eax
        pc = 0x4c98c9; continue; // 4c98b9: jmp 0x4c98c9
      case 0x4c98bb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4c98bb: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c98c1: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c98c4: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32)) | 0; // 4c98c7: add eax, dword ptr [ecx]
        pc = 0x4c98c9; continue;
      case 0x4c98c9:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c98c9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4c98cb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4c9957; continue; } // 4c98d0: je 0x4c9957
        pc = 0x4c98d6; continue;
      case 0x4c98d6:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c98d6: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c98d9: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c98df: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c98e2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c98e5: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c98e7: add eax, ecx
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 4c98e9: lea eax, [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c98ec: test eax, eax
        if (R.zf) { pc = 0x4c995d; continue; } // 4c98ee: je 0x4c995d
        pc = 0x4c98f0; continue;
      case 0x4c98f0:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c98f0: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c98f2: mov edx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4c98f8: cmp eax, edx
        if (R.cL) { pc = 0x4c9900; continue; } // 4c98fa: jl 0x4c9900
        pc = 0x4c98fc; continue;
      case 0x4c98fc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c98fc: xor eax, eax
        pc = 0x4c9926; continue; // 4c98fe: jmp 0x4c9926
      case 0x4c9900:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9900: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c9903: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9906: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9908: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4c990d: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9910: test eax, eax
        if (!R.cL) { pc = 0x4c9918; continue; } // 4c9912: jge 0x4c9918
        pc = 0x4c9914; continue;
      case 0x4c9914:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c9914: xor eax, eax
        pc = 0x4c9926; continue; // 4c9916: jmp 0x4c9926
      case 0x4c9918:
        R.edx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 4c9918: mov edx, dword ptr [0xae1050]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c991e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c9921: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 4c9924: add eax, dword ptr [edx]
        pc = 0x4c9926; continue;
      case 0x4c9926:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9926: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 4c9928: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x4c9941; continue; } // 4c992d: je 0x4c9941
        pc = 0x4c992f; continue;
      case 0x4c992f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c992f: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9932: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c9935: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9938: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c993a: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c993c: lea eax, [ecx + edx*4]
        pc = 0x4c9943; continue; // 4c993f: jmp 0x4c9943
      case 0x4c9941:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c9941: xor eax, eax
        pc = 0x4c9943; continue;
      case 0x4c9943:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 4c9943: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 4c9949: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 4c994a: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c994f: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9951: jne 0x4c9b76
        pc = 0x4c9957; continue;
      case 0x4c9957:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9957: mov ecx, dword ptr [0xae23b4]
        pc = 0x4c995d; continue;
      case 0x4c995d:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c995d: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c9960: push 0
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9962: add ecx, eax
        R.push(0x0); // 4c9964: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9966: lea edx, [eax + eax*8]
        R.push(0x1); // 4c9969: push 1
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c996b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c996e: add edx, eax
        R.push(0x0); // 4c9970: push 0
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c9972: lea eax, [ecx + edx*4]
        R.push((R.eax >>> 0)); // 4c9975: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c9976: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c997b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c997e: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9980: jne 0x4c9b76
        pc = 0x4c9986; continue;
      case 0x4c9986:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9986: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c9989: shr cl, 4
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c998c: movsx eax, cl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4c998f: dec eax
        R.sub((R.eax >>> 0), 0x5, 32); // 4c9990: cmp eax, 5
        if (!R.cBE) { pc = 0x4c9a90; continue; } // 4c9993: ja 0x4c9a90
        pc = 0x4c9999; continue;
      case 0x4c9999:
        pc = [0x4c99a0, 0x4c99a0, 0x4c9a08, 0x4c9a08, 0x4c9a08, 0x4c9a70][R.eax >>> 0]; continue; // 4c9999: jmp dword ptr [eax*4 + 0x4c9f3c]
      case 0x4c99a0:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c99a0: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c99a2: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c99a5: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c99a8: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c99aa: mov eax, dword ptr [0xae2d0c]
        R.sub(R.m.u32(((R.edx + R.eax + 0x4) | 0) >>> 0), 0xffffffff, 32); // 4c99af: cmp dword ptr [edx + eax + 4], -1
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c99b4: je 0x4c9b76
        pc = 0x4c99ba; continue;
      case 0x4c99ba:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c99ba: mov ecx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c99c0: mov eax, dword ptr [esi + 4]
        R.push(0x0); // 4c99c3: push 0
        R.push(0x0); // 4c99c5: push 0
        R.edx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 4c99c7: mov edx, dword ptr [ecx + 0x856]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c99cd: lea ecx, [eax + eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4c99d0: mov dword ptr [esp + 0x14], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c99d4: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c99da: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c99dd: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c99df: add edx, eax
        R.push((R.ebx >>> 0)); // 4c99e1: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c99e2: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c99e5: mov ecx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 4c99e9: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c99ea: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c99ef: test eax, eax
        R.push(0x2); // 4c99f1: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c99f3: je 0x4c9b61
        pc = 0x4c99f9; continue;
      case 0x4c99f9:
        R.push(0x3ff66666); // 4c99f9: push 0x3ff66666
        R.push(0x66666666); // 4c99fe: push 0x66666666
        pc = 0x4c9b68; continue; // 4c9a03: jmp 0x4c9b68
      case 0x4c9a08:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9a08: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9a0a: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9a10: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9a13: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9a16: sub ecx, eax
        R.sub(R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0), 0xffffffff, 32); // 4c9a18: cmp dword ptr [ecx + edx + 4], -1
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c9a1d: je 0x4c9b76
        pc = 0x4c9a23; continue;
      case 0x4c9a23:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9a23: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 4c9a28: push 0
        R.push(0x0); // 4c9a2a: push 0
        R.push((R.ebx >>> 0)); // 4c9a2c: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c9a2d: mov ecx, dword ptr [eax + 0x856]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9a33: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4c9a36: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9a3a: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9a40: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9a43: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c9a45: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9a48: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4c9a4a: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9a4d: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 4c9a51: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 4c9a52: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9a57: test eax, eax
        R.push(0x2); // 4c9a59: push 2
        if (R.zf) { pc = 0x4c9b61; continue; } // 4c9a5b: je 0x4c9b61
        pc = 0x4c9a61; continue;
      case 0x4c9a61:
        R.push(0x3ff33333); // 4c9a61: push 0x3ff33333
        R.push(0x33333333); // 4c9a66: push 0x33333333
        pc = 0x4c9b68; continue; // 4c9a6b: jmp 0x4c9b68
      case 0x4c9a70:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9a70: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9a72: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9a78: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9a7b: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9a7e: sub ecx, eax
        R.sub(R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0), 0xffffffff, 32); // 4c9a80: cmp dword ptr [ecx + edx + 4], -1
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c9a85: je 0x4c9b76
        pc = 0x4c9a8b; continue;
      case 0x4c9a8b:
        pc = 0x4c9b5f; continue; // 4c9a8b: jmp 0x4c9b5f
      case 0x4c9a90:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c9a90: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9a93: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c9a95: je 0x4c9b76
        pc = 0x4c9a9b; continue;
      case 0x4c9a9b:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4c9a9b: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9a9e: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c9aa0: je 0x4c9b76
        pc = 0x4c9aa6; continue;
      case 0x4c9aa6:
        R.sub(R.m.u8(((R.ebx + 0x3d) | 0) >>> 0), 0xb, 8); // 4c9aa6: cmp byte ptr [ebx + 0x3d], 0xb
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9aaa: jne 0x4c9b76
        pc = 0x4c9ab0; continue;
      case 0x4c9ab0:
        R.push(0x0); // 4c9ab0: push 0
        R.push((R.ebx >>> 0)); // 4c9ab2: push ebx
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 4c9ab3: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c9ab8: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9abb: test eax, eax
        if (R.zf) { pc = 0x4c9b76; continue; } // 4c9abd: je 0x4c9b76
        pc = 0x4c9ac3; continue;
      case 0x4c9ac3:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9ac3: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4c9ac9: push 0
        R.push(0x0); // 4c9acb: push 0
        R.push((R.ebx >>> 0)); // 4c9acd: push ebx
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4c9ace: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9ad3: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9ad5: jne 0x4c9b76
        pc = 0x4c9adb; continue;
      case 0x4c9adb:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9adb: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4c9ae1: push eax
        R.push((R.ebx >>> 0)); // 4c9ae2: push ebx
        R.call(0x8c5e40, { n: 2, thisEcx: true, calleeClean: true }); // 4c9ae3: call 0x8c5e40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9ae8: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9aea: jne 0x4c9b76
        pc = 0x4c9af0; continue;
      case 0x4c9af0:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9af0: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c9af6: push ebx
        R.call(0x8c1870, { n: 1, thisEcx: true, calleeClean: true }); // 4c9af7: call 0x8c1870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9afc: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9afe: jne 0x4c9b76
        pc = 0x4c9b00; continue;
      case 0x4c9b00:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9b00: mov ecx, dword ptr [0xde1f54]
        R.push(0xffffffff); // 4c9b06: push -1
        R.push(0x1); // 4c9b08: push 1
        R.push((R.ebx >>> 0)); // 4c9b0a: push ebx
        R.call(0x8c16b0, { n: 3, thisEcx: true, calleeClean: true }); // 4c9b0b: call 0x8c16b0
        pc = 0x4c9b76; continue; // 4c9b10: jmp 0x4c9b76
      case 0x4c9b12:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9b12: mov dl, byte ptr [esi + 0x4e]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x1); // 4c9b15: mov byte ptr [esi + 0x49], 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 4c9b19: and dl, 0xf7
        R.push(0x1); // 4c9b1c: push 1
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9b1e: mov byte ptr [esi + 0x4e], dl
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9b21: mov eax, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c9b26: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 4c9b27: mov ecx, dword ptr [eax + 0x856]
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 4c9b2d: call 0x842c00
        pc = 0x4c9b76; continue; // 4c9b32: jmp 0x4c9b76
      case 0x4c9b34:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c9b34: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9b37: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9b3d: add edx, eax
        R.push(0x0); // 4c9b3f: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9b41: lea ecx, [eax + eax*8]
        R.push(0x0); // 4c9b44: push 0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9b46: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9b49: add ecx, eax
        R.push(0x1); // 4c9b4b: push 1
        R.push(0x0); // 4c9b4d: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4c9b4f: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4c9b52: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4c9b53: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c9b58: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9b5b: test eax, eax
        if (!R.zf) { pc = 0x4c9b76; continue; } // 4c9b5d: jne 0x4c9b76
        pc = 0x4c9b5f; continue;
      case 0x4c9b5f:
        R.push(0x2); // 4c9b5f: push 2
        pc = 0x4c9b61; continue;
      case 0x4c9b61:
        R.push(0x3ff00000); // 4c9b61: push 0x3ff00000
        R.push(0x0); // 4c9b66: push 0
        pc = 0x4c9b68; continue;
      case 0x4c9b68:
        R.push(0xffffffff); // 4c9b68: push -1
        R.push(0x0); // 4c9b6a: push 0
        R.push(0x0); // 4c9b6c: push 0
        R.push((R.ebx >>> 0)); // 4c9b6e: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9b6f: mov ecx, edi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 4c9b71: call 0x4cda70
        pc = 0x4c9b76; continue;
      case 0x4c9b76:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c9b76: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9b79: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c9b7b: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 4c9b7e: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 4c9b82: mov dword ptr [esp + 0x2c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c9b86: mov dx, word ptr [esp + 0x2a]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2f) | 0) >>> 0), 16); // 4c9b8b: cmp dx, word ptr [esi + 0x2f]
        if (!R.zf) { pc = 0x4c9c7a; continue; } // 4c9b8f: jne 0x4c9c7a
        pc = 0x4c9b95; continue;
      case 0x4c9b95:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c9b95: cmp cx, word ptr [esi + 0x2d]
        if (!R.zf) { pc = 0x4c9c7a; continue; } // 4c9b99: jne 0x4c9c7a
        pc = 0x4c9b9f; continue;
      case 0x4c9b9f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9b9f: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c9ba2: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4c9ba5: cmp cl, 5
        if (!R.zf) { pc = 0x4c9c7a; continue; } // 4c9ba8: jne 0x4c9c7a
        pc = 0x4c9bae; continue;
      case 0x4c9bae:
        R.push(0x0); // 4c9bae: push 0
        R.push(0x5); // 4c9bb0: push 5
        R.push((R.ebx >>> 0)); // 4c9bb2: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9bb3: mov ecx, edi
        R.call(0x4da590, { n: 3, thisEcx: true, calleeClean: true }); // 4c9bb5: call 0x4da590
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 4c9bba: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 4c9bc0: push 0
        R.push(0xffffffff); // 4c9bc2: push -1
        R.push(0x0); // 4c9bc4: push 0
        R.push(0x0); // 4c9bc6: push 0
        R.push(0xffffffff); // 4c9bc8: push -1
        R.push((R.ebx >>> 0)); // 4c9bca: push ebx
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 4c9bcb: call 0x7c5fe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9bd0: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9bd2: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c9bd5: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9bd8: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9bda: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4c9bdf: mov eax, dword ptr [edx + eax]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c9be2: cmp eax, -1
        if (R.zf) { pc = 0x4c9c3a; continue; } // 4c9be5: je 0x4c9c3a
        pc = 0x4c9be7; continue;
      case 0x4c9be7:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c9be7: mov edx, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9be9: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9bec: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4c9bef: add ecx, edx
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4c9bf1: mov esi, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4c9bf7: mov eax, dword ptr [ecx + 4]
        R.m.w32(((R.ecx) | 0) >>> 0, 0xffffffff); // 4c9bfa: mov dword ptr [ecx], 0xffffffff
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9c00: add esi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4c9c02: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4c9c05: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9c08: add edx, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9c0a: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9c0c: lea ecx, [eax + eax*4]
        R.edx = (((R.esi + R.edx * 4) | 0)) | 0; // 4c9c0f: lea edx, [esi + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9c12: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9c15: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9c17: mov eax, dword ptr [0xae2d0c]
        R.push((R.edx >>> 0)); // 4c9c1c: push edx
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, 0xffffffff); // 4c9c1d: mov dword ptr [ecx + eax], 0xffffffff
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4c9c24: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4c9c2a: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9c2f: test eax, eax
        if (R.zf) { pc = 0x4c9c3a; continue; } // 4c9c31: je 0x4c9c3a
        pc = 0x4c9c33; continue;
      case 0x4c9c33:
        R.ecx = ((R.eax >>> 0)) | 0; // 4c9c33: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4c9c35: call 0x598370
        pc = 0x4c9c3a; continue;
      case 0x4c9c3a:
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c9c3a: mov ecx, dword ptr [ebx + 0x39]
        R.push(0x1); // 4c9c3d: push 1
        R.push(0x0); // 4c9c3f: push 0
        R.push((R.ebx >>> 0)); // 4c9c41: push ebx
        R.push((R.ecx >>> 0)); // 4c9c42: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4c9c43: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4c9c49: call 0x896c60
        R.edx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c9c4e: mov edx, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 4c9c51: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 4c9c57: push 1
        R.push(0x1); // 4c9c59: push 1
        R.push((R.ebx >>> 0)); // 4c9c5b: push ebx
        R.push((R.edx >>> 0)); // 4c9c5c: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 4c9c5d: call 0x896c60
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c9c62: mov eax, dword ptr [ebx + 0x39]
        R.push(0x0); // 4c9c65: push 0
        R.push(0x1); // 4c9c67: push 1
        R.push(0x0); // 4c9c69: push 0
        R.push((R.ebx >>> 0)); // 4c9c6b: push ebx
        R.push((R.eax >>> 0)); // 4c9c6c: push eax
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 4c9c6d: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c9c72: add esp, 0x14
        pc = 0x4c9d26; continue; // 4c9c75: jmp 0x4c9d26
      case 0x4c9c7a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9c7a: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4c9c7c: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 4c9c7f: mov dword ptr [esp + 0x20], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c9c83: mov ax, word ptr [esp + 0x22]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2f) | 0) >>> 0), 16); // 4c9c88: cmp ax, word ptr [esi + 0x2f]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 4c9c8c: mov dword ptr [esp + 0x24], edx
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c9c90: jne 0x4c9d26
        pc = 0x4c9c96; continue;
      case 0x4c9c96:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2d) | 0) >>> 0), 16); // 4c9c96: cmp cx, word ptr [esi + 0x2d]
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c9c9a: jne 0x4c9d26
        pc = 0x4c9ca0; continue;
      case 0x4c9ca0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9ca0: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4c9ca3: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4c9ca6: cmp cl, 5
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c9ca9: je 0x4c9d26
        pc = 0x4c9cab; continue;
      case 0x4c9cab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9cab: mov dl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9cae: mov al, byte ptr [esi + 0x49]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc1, 8)) & 0xff) << 0)) | 0; // 4c9cb1: and dl, 0xc1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 4c9cb4: or dl, 1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c9cb7: test al, al
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9cb9: mov byte ptr [esi + 0x35], dl
        if (R.zf) { pc = 0x4c9d26; continue; } // 4c9cbc: je 0x4c9d26
        pc = 0x4c9cbe; continue;
      case 0x4c9cbe:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 4c9cbe: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c9cc0: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c9cc6: cmp eax, ecx
        if (!R.cL) { pc = 0x4c9cf0; continue; } // 4c9cc8: jge 0x4c9cf0
        pc = 0x4c9cca; continue;
      case 0x4c9cca:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4c9cca: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9cd0: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4c9cd3: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9cd6: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x4) | 0) >>> 0)) | 0; // 4c9cd8: mov eax, dword ptr [ecx + edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9cdc: test eax, eax
        if (R.cL) { pc = 0x4c9cf0; continue; } // 4c9cde: jl 0x4c9cf0
        pc = 0x4c9ce0; continue;
      case 0x4c9ce0:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4c9ce0: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c9ce2: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4c9ce5: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4c9ce8: add eax, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4c9cea: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c9cee: jne 0x4c9d26
        pc = 0x4c9cf0; continue;
      case 0x4c9cf0:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9cf0: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 4c9cf6: push 0
        R.push(0x0); // 4c9cf8: push 0
        R.push((R.ebx >>> 0)); // 4c9cfa: push ebx
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 4c9cfb: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9d00: test eax, eax
        if (!R.zf) { pc = 0x4c9d26; continue; } // 4c9d02: jne 0x4c9d26
        pc = 0x4c9d04; continue;
      case 0x4c9d04:
        R.push(0x1); // 4c9d04: push 1
        R.push(0x2); // 4c9d06: push 2
        R.push((R.ebx >>> 0)); // 4c9d08: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9d09: mov ecx, edi
        R.call(0x4da590, { n: 3, thisEcx: true, calleeClean: true }); // 4c9d0b: call 0x4da590
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4c9d10: mov ecx, dword ptr [ebx + 0x39]
        R.push(0x0); // 4c9d13: push 0
        R.push(0xffffffff); // 4c9d15: push -1
        R.push(0x0); // 4c9d17: push 0
        R.push((R.ecx >>> 0)); // 4c9d19: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4c9d1a: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 4c9d20: push ebx
        R.call(0x8c1af0, { n: 5, thisEcx: true, calleeClean: true }); // 4c9d21: call 0x8c1af0
        pc = 0x4c9d26; continue;
      case 0x4c9d26:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9d26: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4c9d2a: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4c9d30: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x6e, 32)) | 0; // 4c9d31: add ebx, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c9d34: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c9d36: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x4c7de0; continue; } // 4c9d3a: jl 0x4c7de0
        pc = 0x4c9d40; continue;
      case 0x4c9d40:
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4c9d40: mov esi, dword ptr [ebp + 8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4c9d43: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), 0x24, 16); // 4c9d46: cmp ax, 0x24
        if (R.zf) { pc = 0x4c9d56; continue; } // 4c9d4a: je 0x4c9d56
        pc = 0x4c9d4c; continue;
      case 0x4c9d4c:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 4c9d4c: cmp ax, 0xc8
        if (!R.zf) { pc = 0x4c9dd8; continue; } // 4c9d50: jne 0x4c9dd8
        pc = 0x4c9d56; continue;
      case 0x4c9d56:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4c9d56: mov ecx, dword ptr [edi + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4c9d59: test ecx, ecx
        if (R.cLE) { pc = 0x4c9dd8; continue; } // 4c9d5b: jle 0x4c9dd8
        pc = 0x4c9d5d; continue;
      case 0x4c9d5d:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4c9d5d: mov eax, dword ptr [edi + 0x18]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c9d60: cmp eax, ecx
        if (!R.cL) { pc = 0x4c9dd8; continue; } // 4c9d62: jge 0x4c9dd8
        pc = 0x4c9d64; continue;
      case 0x4c9d64:
        R.ebx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4c9d64: mov ebx, dword ptr [edi + 0xc]
        R.edx = (((R.eax * 8) | 0)) | 0; // 4c9d67: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9d6e: sub edx, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4c9d70: mov dword ptr [esp + 0xc], eax
        R.eax = (((R.ebx + R.edx * 2) | 0)) | 0; // 4c9d74: lea eax, [ebx + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c9d77: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4c9d7b: mov eax, dword ptr [esp + 0xc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4c9d7f: cmp eax, ecx
        if (!R.cL) { pc = 0x4c9dc6; continue; } // 4c9d81: jge 0x4c9dc6
        pc = 0x4c9d83; continue;
      case 0x4c9d83:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9d83: mov eax, dword ptr [esp + 0x18]
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 4c9d87: lea edx, [esp + 0x68]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4c9d8b: mov ecx, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4c9d8d: add eax, 4
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ecx >>> 0)); // 4c9d90: mov dword ptr [ebx], ecx
        R.push((R.eax >>> 0)); // 4c9d92: push eax
        R.push((R.edx >>> 0)); // 4c9d93: push edx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 4c9d94: lea ecx, [ebx + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4c9d97: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c9d9c: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.add((R.ebx >>> 0), 0xe, 32)) | 0; // 4c9da0: add ebx, 0xe
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9da3: mov cl, byte ptr [eax + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 4c9da6: add eax, 0xe
        R.m.w8(((R.ebx + -0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4c9da9: mov byte ptr [ebx - 2], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c9dac: mov dl, byte ptr [eax - 1]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4c9daf: mov ecx, dword ptr [esp + 0xc]
        R.m.w8(((R.ebx + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4c9db3: mov byte ptr [ebx - 1], dl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4c9db6: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4c9dba: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4c9dbd: inc ecx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4c9dbe: cmp ecx, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4c9dc0: mov dword ptr [esp + 0xc], ecx
        if (R.cL) { pc = 0x4c9d83; continue; } // 4c9dc4: jl 0x4c9d83
        pc = 0x4c9dc6; continue;
      case 0x4c9dc6:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4c9dc6: mov eax, dword ptr [edi + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4c9dc9: mov ecx, dword ptr [edi + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9dcc: sub ecx, eax
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, 0x0); // 4c9dce: mov dword ptr [edi + 0x18], 0
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4c9dd5: mov dword ptr [edi + 0x14], ecx
        pc = 0x4c9dd8; continue;
      case 0x4c9dd8:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 4c9dd8: mov eax, dword ptr [edi + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c9ddb: test eax, eax
        if (R.zf) { pc = 0x4c9e0e; continue; } // 4c9ddd: je 0x4c9e0e
        pc = 0x4c9ddf; continue;
      case 0x4c9ddf:
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 4c9ddf: mov eax, dword ptr [edi + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 4c9de2: mov ecx, dword ptr [edi + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9de5: sub ecx, eax
        R.push(0x4dc910); // 4c9de7: push 0x4dc910
        R.edx = (((R.eax * 8) | 0)) | 0; // 4c9dec: lea edx, [eax*8]
        R.push(0xe); // 4c9df3: push 0xe
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4c9df5: sub edx, eax
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4c9df7: mov eax, dword ptr [edi + 0xc]
        R.push((R.ecx >>> 0)); // 4c9dfa: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 4c9dfb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 4c9dfe: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4c9dff: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4c9e04: add esp, 0x10
        R.m.w32(((R.edi + 0x1c) | 0) >>> 0, 0x0); // 4c9e07: mov dword ptr [edi + 0x1c], 0
        pc = 0x4c9e0e; continue;
      case 0x4c9e0e:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4c9e0e: mov edx, dword ptr [ebp + 0xc]
        R.ecx = ((R.edi >>> 0)) | 0; // 4c9e11: mov ecx, edi
        R.push((R.edx >>> 0)); // 4c9e13: push edx
        R.push((R.esi >>> 0)); // 4c9e14: push esi
        R.call(0x4cd9c0, { n: 2, thisEcx: true, calleeClean: true }); // 4c9e15: call 0x4cd9c0
        R.ecx = (R.m.u32(((R.esp + 0x378) | 0) >>> 0)) | 0; // 4c9e1a: mov ecx, dword ptr [esp + 0x378]
        R.edi = (R.pop()) | 0; // 4c9e21: pop edi
        R.esi = (R.pop()) | 0; // 4c9e22: pop esi
        /* fs */ // 4c9e23: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 4c9e2a: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 4c9e2b: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 4c9e2d: pop ebp
        return R.ret(3); // 4c9e2e: ret 0xc
      default: throw new Error(`f_4c7ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
