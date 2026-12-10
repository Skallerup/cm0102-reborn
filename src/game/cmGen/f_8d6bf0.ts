// 0x8d6bf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d6bf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d6bf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d6bf0:
        R.push(0xffffffff); // 8d6bf0: push -1
        R.push(0x96436b); // 8d6bf2: push 0x96436b
        R.eax = (0) | 0; // 8d6bf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d6bfd: push eax
        /* fs */ // 8d6bfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x15c, 32)) | 0; // 8d6c05: sub esp, 0x15c
        R.push((R.ebx >>> 0)); // 8d6c0b: push ebx
        R.push((R.esi >>> 0)); // 8d6c0c: push esi
        R.push((R.edi >>> 0)); // 8d6c0d: push edi
        R.edi = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8d6c0e: mov edi, dword ptr [esp + 0x178]
        R.ebx = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 8d6c15: mov ebx, dword ptr [esp + 0x17c]
        R.push(0x1e); // 8d6c1c: push 0x1e
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d6c1e: mov eax, dword ptr [edi + 0xc]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 8d6c21: mov byte ptr [esp + 0x12], 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d6c26: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8d6c29: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d6c2c: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d6c32: lea eax, [eax + eax*4]
        R.esi = (((R.edx + R.eax * 2) | 0)) | 0; // 8d6c35: lea esi, [edx + eax*2]
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 8d6c38: lea eax, [esp + 0xf4]
        R.push((R.eax >>> 0)); // 8d6c3f: push eax
        R.push(0x1); // 8d6c40: push 1
        R.push((R.ebx >>> 0)); // 8d6c42: push ebx
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d6c43: call 0x8d1130
        R.push(0x0); // 8d6c48: push 0
        R.push(0xfa2); // 8d6c4a: push 0xfa2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6c4f: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d6c53: mov byte ptr [esp + 0x17], al
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d6c57: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d6c5c: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x0); // 8d6c5e: mov dword ptr [esp + 0x170], 0
        R.push((R.ecx >>> 0)); // 8d6c69: push ecx
        R.push(0x0); // 8d6c6a: push 0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6c6c: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6c70: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d6c75: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6c78: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d6c7c: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d6c7f: push eax
        R.push(0x1); // 8d6c80: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6c82: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d6c87: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d6c8a: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6c8d: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6c91: push edx
        R.push(0x2); // 8d6c92: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6c94: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d6c99: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d6c9c: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d6c9f: push ecx
        R.push(0x3); // 8d6ca0: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6ca2: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6ca6: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d6cab: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6cae: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6cb2: push edx
        R.push(0x4); // 8d6cb3: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6cb5: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d6cba: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8d6cc0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d6cc1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d6cc6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d6cc8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d6cf2; continue; } // 8d6ccd: je 0x8d6cf2
        pc = 0x8d6ccf; continue;
      case 0x8d6ccf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d6ccf: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d6cd2: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d6cd5: cmp cl, 5
        if (R.zf) { pc = 0x8d6cf2; continue; } // 8d6cd8: je 0x8d6cf2
        pc = 0x8d6cda; continue;
      case 0x8d6cda:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d6cda: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d6cdd: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d6ce3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d6ce6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d6ce9: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d6ceb: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d6ced: lea eax, [ecx + edx*4]
        pc = 0x8d6cf4; continue; // 8d6cf0: jmp 0x8d6cf4
      case 0x8d6cf2:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d6cf2: xor eax, eax
        pc = 0x8d6cf4; continue;
      case 0x8d6cf4:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d6cf4: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6cf6: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6cfa: push edx
        R.push(0x5); // 8d6cfb: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6cfd: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 8d6d02: mov eax, dword ptr [ebx + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6d05: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d6d09: push eax
        R.push(0x6); // 8d6d0a: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d0c: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 8d6d11: mov ecx, dword ptr [ebx + 0x24]
        R.push((R.ecx >>> 0)); // 8d6d14: push ecx
        R.push(0x7); // 8d6d15: push 7
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6d17: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d1b: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 8d6d20: mov edx, dword ptr [edi + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6d23: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6d27: push edx
        R.push(0x8); // 8d6d28: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d2a: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 8d6d2f: mov eax, dword ptr [edi + 0x24]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6d32: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d6d36: push eax
        R.push(0x9); // 8d6d37: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d39: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8d6d3e: mov ecx, dword ptr [edi + 0x1b]
        R.push((R.ecx >>> 0)); // 8d6d41: push ecx
        R.push(0xa); // 8d6d42: push 0xa
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6d44: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d48: call 0x785790
        R.edx = (((R.m.u8(((R.ebx + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d6d4d: movsx edx, byte ptr [ebx + 0x2c]
        R.push((R.edx >>> 0)); // 8d6d51: push edx
        R.push(0xb); // 8d6d52: push 0xb
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6d54: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d58: call 0x785790
        R.push(0x1); // 8d6d5d: push 1
        R.push(0x0); // 8d6d5f: push 0
        R.push(0x1); // 8d6d61: push 1
        R.push(0x0); // 8d6d63: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 8d6d65: mov ecx, edi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8d6d67: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8d6d6c: push eax
        R.push(0xc); // 8d6d6d: push 0xc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6d6f: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6d73: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d6d78: mov eax, dword ptr [edi + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xe) & 0xff) << 0)) | 0; // 8d6d7b: mov bl, 0xe
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d6d7d: test eax, eax
        if (R.zf) { pc = 0x8d6e21; continue; } // 8d6d7f: je 0x8d6e21
        pc = 0x8d6d85; continue;
      case 0x8d6d85:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8d6d85: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8d6d88: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d6d8b: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d6d8e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d6d93: test eax, eax
        if (R.zf) { pc = 0x8d6e21; continue; } // 8d6d95: je 0x8d6e21
        pc = 0x8d6d9b; continue;
      case 0x8d6d9b:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d6d9b: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d6d9d: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d6da3: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8d6da6: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8d6da9: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 8d6dac: lea esi, [ecx + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d6daf: mov al, byte ptr [esp + 0xe]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d6db3: cmp al, 3
        if (!R.cL) { pc = 0x8d6e07; continue; } // 8d6db5: jge 0x8d6e07
        pc = 0x8d6db7; continue;
      case 0x8d6db7:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d6db7: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d6db9: mov al, bl
        R.push((R.edx >>> 0)); // 8d6dbb: push edx
        R.push((R.eax >>> 0)); // 8d6dbc: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6dbd: lea ecx, [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d6dc1: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6dc3: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d6dc8: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d6dcb: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d6dcd: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d6dcf: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6dd2: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6dd6: push edx
        R.push((R.eax >>> 0)); // 8d6dd7: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6dd8: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d6ddd: mov ecx, dword ptr [esi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d6de0: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d6de2: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d6de4: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6de7: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6deb: push edx
        R.push((R.eax >>> 0)); // 8d6dec: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6ded: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d6df2: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d6df5: mov al, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d6df7: inc bl
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d6df9: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d6dfc: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d6e00: push edx
        R.push((R.eax >>> 0)); // 8d6e01: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6e02: call 0x785790
        pc = 0x8d6e07; continue;
      case 0x8d6e07:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d6e07: mov dl, byte ptr [esp + 0xe]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d6e0b: mov ecx, dword ptr [edi + 4]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d6e0e: inc dl
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8d6e10: mov byte ptr [esp + 0xe], dl
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d6e14: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d6e19: test eax, eax
        if (!R.zf) { pc = 0x8d6d9b; continue; } // 8d6e1b: jne 0x8d6d9b
        pc = 0x8d6e21; continue;
      case 0x8d6e21:
        R.eax = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d6e21: movsx eax, byte ptr [esp + 0xe]
        R.push((R.eax >>> 0)); // 8d6e26: push eax
        R.push(0xd); // 8d6e27: push 0xd
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d6e29: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d6e2d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d6e32: mov al, byte ptr [esp + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d6e36: test al, al
        if (R.cLE) { pc = 0x8d6e5d; continue; } // 8d6e38: jle 0x8d6e5d
        pc = 0x8d6e3a; continue;
      case 0x8d6e3a:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 8d6e3a: lea esi, [esp + 0xf0]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d6e41: movsx edi, al
        pc = 0x8d6e44; continue;
      case 0x8d6e44:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d6e44: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8d6e46: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 8d6e4a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d6e4b: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8d6e51: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d6e52: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d6e57: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d6e5a: dec edi
        if (!R.zf) { pc = 0x8d6e44; continue; } // 8d6e5b: jne 0x8d6e44
        pc = 0x8d6e5d; continue;
      case 0x8d6e5d:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 8d6e5d: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 8d6e64: pop edi
        R.esi = (R.pop()) | 0; // 8d6e65: pop esi
        R.ebx = (R.pop()) | 0; // 8d6e66: pop ebx
        /* fs */ // 8d6e67: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x168, 32)) | 0; // 8d6e6e: add esp, 0x168
        return R.ret(2); // 8d6e74: ret 8
      default: throw new Error(`f_8d6bf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
