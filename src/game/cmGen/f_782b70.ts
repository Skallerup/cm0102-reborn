// 0x782b70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc9e0=2tc, 4cf5a0=1tc, 53b900=1, 5487b0=1, 549ef0=2tc, 54a110=0t, 5c88f0=2tc, 5c89a0=2tc, 5ca090=8tc, 5ca290=4tc, 5e8290=9, 66f4e0=2, 68d1b0=0t, 76d780=2c, 76d7b0=2tc, 785670=0t, 786d30=5tc, 7e4fa0=3, 7e52c0=3, 8c61e0=1tc, 8c6200=1tc, 8d0d90=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_7840dc_1u = [0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x6a, 0xff, 0x68, 0x51, 0xe2, 0x95, 0x0, 0x50, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0x81, 0xec, 0x34, 0x2, 0x0, 0x0, 0x53, 0x55, 0x8b, 0xac, 0x24, 0x50, 0x2, 0x0, 0x0, 0x56, 0x85, 0xed, 0x57, 0x8b, 0xf1, 0x74, 0xd, 0x55, 0xe8, 0xce, 0x77, 0xdb, 0xff, 0x83, 0xc4, 0x4, 0x8b, 0xf8, 0xeb, 0x2, 0x33, 0xff, 0x8b, 0x9c, 0x24, 0x54, 0x2, 0x0, 0x0, 0x89, 0x7c, 0x24, 0x14, 0x85, 0xdb, 0x75, 0x61, 0x8d, 0x44, 0x24, 0x44, 0x8d, 0x8c, 0x24, 0x44, 0x1, 0x0, 0x0, 0x50, 0x51, 0x53, 0x53, 0x68, 0xec, 0x93, 0xa6, 0x0, 0xe8, 0x9c, 0xb, 0x1c, 0x0, 0x83, 0xc4, 0x14, 0x8d, 0x54, 0x24, 0x44, 0x8d, 0x84, 0x24, 0x44, 0x1, 0x0, 0x0, 0x68, 0xd3, 0x18, 0x0, 0x0, 0x52, 0x50, 0xe8, 0xb3, 0x8f, 0x18, 0x0, 0x50, 0x68, 0xe8, 0x70, 0x98, 0x0, 0x68, 0xd0, 0x24, 0xae, 0x0, 0xe8, 0x12, 0xb, 0x1c, 0x0, 0x53, 0x68, 0xd0, 0x24, 0xae, 0x0, 0x68, 0xe0, 0x70, 0x98, 0x0, 0xe8, 0xf3, 0x40, 0xe6, 0xff, 0x83, 0xc4, 0x24, 0x89, 0x1d, 0x34, 0x7a, 0xb6, 0x0, 0xe9, 0xe7, 0xc, 0x0, 0x0, 0x8d, 0x4c, 0x24, 0x40, 0x51, 0x68, 0xd0, 0x7, 0x0, 0x0, 0x68, 0x64, 0x1f, 0xde, 0x0, 0x53, 0x8b, 0xce, 0xe8, 0xae, 0xe9, 0xff, 0xff, 0x3c, 0x2, 0xf, 0x85, 0xc8, 0xc, 0x0, 0x0, 0x8b, 0xce, 0xe8, 0x9f, 0x14, 0x0, 0x0, 0x3c, 0x6, 0xf, 0x85, 0xc9, 0x0, 0x0, 0x0, 0x81, 0x3e, 0x74];

export function f_782b70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x782b70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x782b70:
        R.eax = (0) | 0; // 782b70: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 782b76: push -1
        R.push(0x95e222); // 782b78: push 0x95e222
        R.push((R.eax >>> 0)); // 782b7d: push eax
        /* fs */ // 782b7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x260, 32)) | 0; // 782b85: sub esp, 0x260
        R.push((R.ebx >>> 0)); // 782b8b: push ebx
        R.push((R.ebp >>> 0)); // 782b8c: push ebp
        R.push((R.esi >>> 0)); // 782b8d: push esi
        R.push((R.edi >>> 0)); // 782b8e: push edi
        R.edi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 782b8f: mov edi, dword ptr [esp + 0x280]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 782b96: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 782b98: cmp edi, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 782b9a: mov esi, ecx
        if (!R.zf) { pc = 0x782bd0; continue; } // 782b9c: jne 0x782bd0
        pc = 0x782b9e; continue;
      case 0x782b9e:
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 782b9e: lea eax, [esp + 0x70]
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 782ba2: lea ecx, [esp + 0x170]
        R.push((R.eax >>> 0)); // 782ba9: push eax
        R.push((R.ecx >>> 0)); // 782baa: push ecx
        R.push((R.ebx >>> 0)); // 782bab: push ebx
        R.push((R.ebx >>> 0)); // 782bac: push ebx
        R.push(0xa693ec); // 782bad: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 782bb2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 782bb7: add esp, 0x14
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 782bba: lea edx, [esp + 0x70]
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 782bbe: lea eax, [esp + 0x170]
        R.push(0x123b); // 782bc5: push 0x123b
        R.push((R.edx >>> 0)); // 782bca: push edx
        pc = 0x784085; continue; // 782bcb: jmp 0x784085
      case 0x782bd0:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782bd0: mov eax, dword ptr [esp + 0x284]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 782bd7: cmp eax, ebx
        if (R.zf) { pc = 0x784058; continue; } // 782bd9: je 0x784058
        pc = 0x782bdf; continue;
      case 0x782bdf:
        R.sub(R.m.u32(((R.esp + 0x288) | 0) >>> 0), 0x33, 32); // 782bdf: cmp dword ptr [esp + 0x288], 0x33
        if (R.cL) { pc = 0x784058; continue; } // 782be7: jl 0x784058
        pc = 0x782bed; continue;
      case 0x782bed:
        R.ebp = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 782bed: mov ebp, dword ptr [esp + 0x28c]
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 782bf4: mov byte ptr [eax], 0
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 782bf7: cmp ebp, ebx
        if (!R.zf) { pc = 0x782c2e; continue; } // 782bf9: jne 0x782c2e
        pc = 0x782bfb; continue;
      case 0x782bfb:
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 782bfb: lea ecx, [esp + 0x170]
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 782c02: lea edx, [esp + 0x70]
        R.push((R.ecx >>> 0)); // 782c06: push ecx
        R.push((R.edx >>> 0)); // 782c07: push edx
        R.push((R.ebx >>> 0)); // 782c08: push ebx
        R.push((R.ebx >>> 0)); // 782c09: push ebx
        R.push(0xa693ec); // 782c0a: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 782c0f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 782c14: add esp, 0x14
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 782c17: lea eax, [esp + 0x170]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 782c1e: lea ecx, [esp + 0x70]
        R.push(0x124e); // 782c22: push 0x124e
        R.push((R.eax >>> 0)); // 782c27: push eax
        R.push((R.ecx >>> 0)); // 782c28: push ecx
        pc = 0x784086; continue; // 782c29: jmp 0x784086
      case 0x782c2e:
        R.ecx = ((R.esi >>> 0)) | 0; // 782c2e: mov ecx, esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ebx >>> 0)); // 782c30: mov dword ptr [ebp], ebx
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 782c33: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 782c38: cmp al, 6
        if (!R.zf) { pc = 0x782cb8; continue; } // 782c3a: jne 0x782cb8
        pc = 0x782c3c; continue;
      case 0x782c3c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 782c3c: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x1774, 32); // 782c3e: cmp eax, 0x1774
        if (!R.zf) { pc = 0x782c6f; continue; } // 782c43: jne 0x782c6f
        pc = 0x782c45; continue;
      case 0x782c45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782c45: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 782c48: test al, al
        if (!R.zf) { pc = 0x782cb8; continue; } // 782c4a: jne 0x782cb8
        pc = 0x782c4c; continue;
      case 0x782c4c:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782c4c: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782c53: push 0xa69488
        R.push((R.edx >>> 0)); // 782c58: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782c59: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782c5e: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x6b2450); // 782c61: mov dword ptr [ebp], 0x6b2450
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782c68: mov al, 2
        pc = 0x7840b6; continue; // 782c6a: jmp 0x7840b6
      case 0x782c6f:
        R.sub((R.eax >>> 0), 0x1786, 32); // 782c6f: cmp eax, 0x1786
        if (!R.zf) { pc = 0x782cb8; continue; } // 782c74: jne 0x782cb8
        pc = 0x782c76; continue;
      case 0x782c76:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782c76: mov al, byte ptr [esi + 9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782c79: mov cl, byte ptr [esi + 0xd]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782c7c: mov dl, byte ptr [esi + 0x19]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 782c7f: cmp al, 5
        if (R.zf) { pc = 0x782cb8; continue; } // 782c81: je 0x782cb8
        pc = 0x782c83; continue;
      case 0x782c83:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 782c83: test cl, cl
        if (R.zf) { pc = 0x782cb8; continue; } // 782c85: je 0x782cb8
        pc = 0x782c87; continue;
      case 0x782c87:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 782c87: cmp cl, 6
        if (R.zf) { pc = 0x782cb8; continue; } // 782c8a: je 0x782cb8
        pc = 0x782c8c; continue;
      case 0x782c8c:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 782c8c: test dl, dl
        if (!R.zf) { pc = 0x782cb8; continue; } // 782c8e: jne 0x782cb8
        pc = 0x782c90; continue;
      case 0x782c90:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782c90: mov eax, dword ptr [esp + 0x284]
        R.push(0xad9c64); // 782c97: push 0xad9c64
        R.push(0xa69454); // 782c9c: push 0xa69454
        R.push((R.eax >>> 0)); // 782ca1: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 782ca2: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 782ca7: add esp, 0xc
        R.m.w32(((R.ebp) | 0) >>> 0, 0x9064a0); // 782caa: mov dword ptr [ebp], 0x9064a0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 782cb1: mov al, 1
        pc = 0x7840b6; continue; // 782cb3: jmp 0x7840b6
      case 0x782cb8:
        R.ecx = ((R.esi >>> 0)) | 0; // 782cb8: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 782cba: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 782cbf: cmp al, 2
        if (!R.zf) { pc = 0x78329b; continue; } // 782cc1: jne 0x78329b
        pc = 0x782cc7; continue;
      case 0x782cc7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 782cc7: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x6, 32); // 782cc9: cmp eax, 6
        if (!R.zf) { pc = 0x782e12; continue; } // 782ccc: jne 0x782e12
        pc = 0x782cd2; continue;
      case 0x782cd2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 782cd2: mov cx, word ptr [esi + 0x11]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 782cd6: mov dx, word ptr [esi + 0x15]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782cda: mov al, byte ptr [esi + 0x19]
        R.edi = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 782cdd: mov edi, dword ptr [esi + 5]
        R.ebp = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 782ce0: mov ebp, dword ptr [esi + 9]
        R.ebx = (R.m.u32(((R.esi + 0xd) | 0) >>> 0)) | 0; // 782ce3: mov ebx, dword ptr [esi + 0xd]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 782ce6: mov word ptr [esp + 0x1c], cx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 782ceb: lea ecx, [esp + 0x14]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 782cef: mov word ptr [esp + 0x20], dx
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 782cf4: mov byte ptr [esp + 0x11], al
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 782cf8: call 0x54a110
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782cfd: mov al, byte ptr [esp + 0x11]
        R.m.w32(((R.esp + 0x278) | 0) >>> 0, 0x0); // 782d01: mov dword ptr [esp + 0x278], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 782d0c: cmp al, 3
        if (R.zf) { pc = 0x7840b4; continue; } // 782d0e: je 0x7840b4
        pc = 0x782d14; continue;
      case 0x782d14:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 782d14: cmp al, 4
        if (R.zf) { pc = 0x7840b4; continue; } // 782d16: je 0x7840b4
        pc = 0x782d1c; continue;
      case 0x782d1c:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 782d1c: cmp ebx, edi
        if (!R.zf) { pc = 0x782d36; continue; } // 782d1e: jne 0x782d36
        pc = 0x782d20; continue;
      case 0x782d20:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 782d20: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 782d26: lea ecx, [ebp + ebp*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 782d2a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 782d2d: add ecx, ebp
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 782d2f: add edx, ebp
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 782d31: lea esi, [edx + ecx*4]
        pc = 0x782d49; continue; // 782d34: jmp 0x782d49
      case 0x782d36:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 782d36: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 782d3c: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 782d3f: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 782d42: add eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 782d44: add ecx, edi
        R.esi = (((R.ecx + R.eax * 4) | 0)) | 0; // 782d46: lea esi, [ecx + eax*4]
        pc = 0x782d49; continue;
      case 0x782d49:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 782d49: mov eax, dword ptr [esp + 0x280]
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 782d50: cmp dword ptr [eax + 0x39], esi
        if (R.zf) { pc = 0x782d5e; continue; } // 782d53: je 0x782d5e
        pc = 0x782d55; continue;
      case 0x782d55:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 782d55: cmp dword ptr [eax + 0x24], esi
        if (!R.zf) { pc = 0x7840b4; continue; } // 782d58: jne 0x7840b4
        pc = 0x782d5e; continue;
      case 0x782d5e:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 782d5e: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 782d62: mov eax, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 782d66: push edx
        R.push((R.eax >>> 0)); // 782d67: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 782d68: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 782d6c: call 0x549ef0
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 782d71: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 782d75: push eax
        R.push((R.ecx >>> 0)); // 782d76: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 782d77: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 782d7b: call 0x417c10
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 782d80: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 782d85: lea edx, [ebx + ebx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 782d88: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 782d8b: add edx, ebx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 782d8d: add eax, ebx
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 782d8f: lea ecx, [eax + edx*4]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 782d92: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 782d96: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 782d97: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 782d9d: push edx
        R.call(0x5c88f0, { n: 2, thisEcx: true, calleeClean: true }); // 782d9e: call 0x5c88f0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 782da3: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 782da7: push 0
        R.push(0x0); // 782da9: push 0
        R.push((R.eax >>> 0)); // 782dab: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 782dac: mov eax, dword ptr [esp + 0x2c]
        R.edx = (((R.ebp + R.ebp * 8) | 0)) | 0; // 782db0: lea edx, [ebp + ebp*8]
        R.push((R.eax >>> 0)); // 782db4: push eax
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 782db5: mov eax, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 782dba: shl edx, 4
        R.push((R.ecx >>> 0)); // 782dbd: push ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 782dbe: add edx, ebp
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 782dc0: lea ecx, [eax + ebp]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 782dc3: add eax, edi
        R.push((R.esi >>> 0)); // 782dc5: push esi
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 782dc6: lea edx, [ecx + edx*4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 782dc9: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 782dcc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 782dcf: add ecx, edi
        R.push((R.edx >>> 0)); // 782dd1: push edx
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 782dd2: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 782dd5: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 782ddb: push edx
        R.call(0x5ca090, { n: 8, thisEcx: true, calleeClean: true }); // 782ddc: call 0x5ca090
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 782de1: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 782de3: je 0x7840b4
        pc = 0x782de9; continue;
      case 0x782de9:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782de9: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782df0: push 0xa69488
        R.push((R.eax >>> 0)); // 782df5: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782df6: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 782dfb: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782e02: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782e05: mov al, 2
        R.m.w32(((R.ecx) | 0) >>> 0, 0x4740c0); // 782e07: mov dword ptr [ecx], 0x4740c0
        pc = 0x7840b6; continue; // 782e0d: jmp 0x7840b6
      case 0x782e12:
        R.sub((R.eax >>> 0), 0x9, 32); // 782e12: cmp eax, 9
        if (!R.zf) { pc = 0x782ed2; continue; } // 782e15: jne 0x782ed2
        pc = 0x782e1b; continue;
      case 0x782e1b:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 782e1b: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 782e1f: call 0x54a110
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782e24: mov cl, byte ptr [esi + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 782e27: mov dl, byte ptr [esi + 0xd]
        R.edi = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 782e2a: mov edi, dword ptr [esi + 9]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 782e2d: mov ax, word ptr [esi + 0x19]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 782e31: mov si, word ptr [esi + 0x1d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 782e35: cmp cl, 3
        R.m.w32(((R.esp + 0x278) | 0) >>> 0, 0x1); // 782e38: mov dword ptr [esp + 0x278], 1
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 782e43: mov byte ptr [esp + 0x1c], dl
        if (R.zf) { pc = 0x7840b4; continue; } // 782e47: je 0x7840b4
        pc = 0x782e4d; continue;
      case 0x782e4d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 782e4d: cmp cl, 4
        if (R.zf) { pc = 0x7840b4; continue; } // 782e50: je 0x7840b4
        pc = 0x782e56; continue;
      case 0x782e56:
        R.push((R.esi >>> 0)); // 782e56: push esi
        R.push((R.eax >>> 0)); // 782e57: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 782e58: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 782e5c: call 0x549ef0
        R.push((R.eax >>> 0)); // 782e61: push eax
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 782e62: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 782e66: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 782e67: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 782e6b: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 782e70: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 782e74: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 782e78: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 782e79: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 782e7f: push edx
        R.call(0x5c89a0, { n: 2, thisEcx: true, calleeClean: true }); // 782e80: call 0x5c89a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 782e85: mov ecx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 782e8b: push ebx
        R.push((R.ebx >>> 0)); // 782e8c: push ebx
        R.push((R.eax >>> 0)); // 782e8d: push eax
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 782e8e: lea eax, [edi + edi*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 782e91: add ecx, edi
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 782e93: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 782e96: add eax, edi
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 782e98: lea edx, [ecx + eax*4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 782e9b: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 782ea1: push edx
        R.call(0x5ca290, { n: 4, thisEcx: true, calleeClean: true }); // 782ea2: call 0x5ca290
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 782ea7: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 782ea9: je 0x7840b4
        pc = 0x782eaf; continue;
      case 0x782eaf:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782eaf: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782eb6: push 0xa69488
        R.push((R.eax >>> 0)); // 782ebb: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782ebc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782ec1: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x474720); // 782ec4: mov dword ptr [ebp], 0x474720
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782ecb: mov al, 2
        pc = 0x7840b6; continue; // 782ecd: jmp 0x7840b6
      case 0x782ed2:
        R.sub((R.eax >>> 0), 0x16, 32); // 782ed2: cmp eax, 0x16
        if (!R.zf) { pc = 0x782f31; continue; } // 782ed5: jne 0x782f31
        pc = 0x782ed7; continue;
      case 0x782ed7:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 782ed7: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 782eda: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 782edc: je 0x7840b4
        pc = 0x782ee2; continue;
      case 0x782ee2:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 782ee2: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 782ee4: mov eax, dword ptr [esi + 9]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 782ee7: cmp ecx, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 782ee9: jne 0x7840b4
        pc = 0x782eef; continue;
      case 0x782eef:
        R.eax = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 782eef: mov eax, dword ptr [0xde1f58]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 782ef4: mov dx, word ptr [esi + 0xd]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x439) | 0) >>> 0), 16); // 782ef8: cmp dx, word ptr [eax + 0x439]
        if (!R.zf) { pc = 0x7840b4; continue; } // 782eff: jne 0x7840b4
        pc = 0x782f05; continue;
      case 0x782f05:
        R.sub(R.m.u32(((R.esi + 0x5) | 0) >>> 0), (R.ebx >>> 0), 32); // 782f05: cmp dword ptr [esi + 5], ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 782f08: jne 0x7840b4
        pc = 0x782f0e; continue;
      case 0x782f0e:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782f0e: mov ecx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782f15: push 0xa69488
        R.push((R.ecx >>> 0)); // 782f1a: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782f1b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782f20: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x49cc60); // 782f23: mov dword ptr [ebp], 0x49cc60
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782f2a: mov al, 2
        pc = 0x7840b6; continue; // 782f2c: jmp 0x7840b6
      case 0x782f31:
        R.sub((R.eax >>> 0), 0x18, 32); // 782f31: cmp eax, 0x18
        if (!R.zf) { pc = 0x782f7a; continue; } // 782f34: jne 0x782f7a
        pc = 0x782f36; continue;
      case 0x782f36:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 782f36: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 782f39: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 782f3b: je 0x7840b4
        pc = 0x782f41; continue;
      case 0x782f41:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 782f41: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 782f43: mov eax, dword ptr [esi + 5]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 782f46: cmp edx, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 782f48: jne 0x7840b4
        pc = 0x782f4e; continue;
      case 0x782f4e:
        R.sub(R.m.u32(((R.esi + 0x9) | 0) >>> 0), (R.ebx >>> 0), 32); // 782f4e: cmp dword ptr [esi + 9], ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 782f51: jne 0x7840b4
        pc = 0x782f57; continue;
      case 0x782f57:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782f57: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782f5e: push 0xa69488
        R.push((R.eax >>> 0)); // 782f63: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782f64: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782f69: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x475070); // 782f6c: mov dword ptr [ebp], 0x475070
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782f73: mov al, 2
        pc = 0x7840b6; continue; // 782f75: jmp 0x7840b6
      case 0x782f7a:
        R.sub((R.eax >>> 0), 0x19, 32); // 782f7a: cmp eax, 0x19
        if (!R.zf) { pc = 0x782fc3; continue; } // 782f7d: jne 0x782fc3
        pc = 0x782f7f; continue;
      case 0x782f7f:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 782f7f: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 782f82: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 782f84: je 0x7840b4
        pc = 0x782f8a; continue;
      case 0x782f8a:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 782f8a: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 782f8c: mov eax, dword ptr [esi + 5]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 782f8f: cmp ecx, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 782f91: jne 0x7840b4
        pc = 0x782f97; continue;
      case 0x782f97:
        R.sub(R.m.u32(((R.esi + 0x11) | 0) >>> 0), (R.ebx >>> 0), 32); // 782f97: cmp dword ptr [esi + 0x11], ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 782f9a: jne 0x7840b4
        pc = 0x782fa0; continue;
      case 0x782fa0:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782fa0: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782fa7: push 0xa69488
        R.push((R.edx >>> 0)); // 782fac: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782fad: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782fb2: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x4752b0); // 782fb5: mov dword ptr [ebp], 0x4752b0
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782fbc: mov al, 2
        pc = 0x7840b6; continue; // 782fbe: jmp 0x7840b6
      case 0x782fc3:
        R.sub((R.eax >>> 0), 0x1e, 32); // 782fc3: cmp eax, 0x1e
        if (!R.zf) { pc = 0x782ff4; continue; } // 782fc6: jne 0x782ff4
        pc = 0x782fc8; continue;
      case 0x782fc8:
        R.sub(R.m.u32(((R.esi + 0xd) | 0) >>> 0), (R.ebx >>> 0), 32); // 782fc8: cmp dword ptr [esi + 0xd], ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 782fcb: jne 0x7840b4
        pc = 0x782fd1; continue;
      case 0x782fd1:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 782fd1: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 782fd8: push 0xa69488
        R.push((R.eax >>> 0)); // 782fdd: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 782fde: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 782fe3: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x7798c0); // 782fe6: mov dword ptr [ebp], 0x7798c0
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 782fed: mov al, 2
        pc = 0x7840b6; continue; // 782fef: jmp 0x7840b6
      case 0x782ff4:
        R.sub((R.eax >>> 0), 0x22, 32); // 782ff4: cmp eax, 0x22
        if (!R.zf) { pc = 0x7830b6; continue; } // 782ff7: jne 0x7830b6
        pc = 0x782ffd; continue;
      case 0x782ffd:
        R.sub(R.m.u32(((R.esi + 0x21) | 0) >>> 0), (R.ebx >>> 0), 32); // 782ffd: cmp dword ptr [esi + 0x21], ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 783000: jne 0x7840b4
        pc = 0x783006; continue;
      case 0x783006:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 783006: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 78300b: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 783011: mov dword ptr [esp + 0x14], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 783015: mov dx, word ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0xcf) | 0) >>> 0), 16); // 78301a: cmp dx, word ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 783021: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x783030; continue; } // 783025: jne 0x783030
        pc = 0x783027; continue;
      case 0x783027:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0xcd) | 0) >>> 0), 16); // 783027: cmp ax, word ptr [esi + 0xcd]
        if (R.zf) { pc = 0x78304d; continue; } // 78302e: je 0x78304d
        pc = 0x783030; continue;
      case 0x783030:
        R.eax = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 783030: mov eax, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 783036: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 78303c: push esi
        R.push(0x1); // 78303d: push 1
        R.push(0x7); // 78303f: push 7
        R.push((R.eax >>> 0)); // 783041: push eax
        R.push((R.edi >>> 0)); // 783042: push edi
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 783043: call 0x786d30
        pc = 0x7840b4; continue; // 783048: jmp 0x7840b4
      case 0x78304d:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 78304d: mov eax, dword ptr [esi + 0x15]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783050: mov edx, dword ptr [0xae23b4]
        R.esi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783056: mov esi, dword ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783059: lea ecx, [eax + eax*8]
        R.push((R.esi >>> 0)); // 78305c: push esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 78305d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783060: add ecx, eax
        R.edi = (((R.eax + R.ecx * 4) | 0)) | 0; // 783062: lea edi, [eax + ecx*4]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 783065: mov ecx, dword ptr [0xb74318]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 78306b: lea eax, [edi + edx]
        R.push((R.eax >>> 0)); // 78306e: push eax
        R.call(0x76d780, { n: 2, thisEcx: false, calleeClean: true }); // 78306f: call 0x76d780
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783074: mov ecx, dword ptr [0xae23b4]
        R.push((R.eax >>> 0)); // 78307a: push eax
        R.edx = (R.m.u32(((R.edi + R.ecx + 0x53) | 0) >>> 0)) | 0; // 78307b: mov edx, dword ptr [edi + ecx + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 78307f: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 783085: push edx
        R.call(0x76d7b0, { n: 2, thisEcx: true, calleeClean: true }); // 783086: call 0x76d7b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78308b: test al, al
        if (R.zf) { pc = 0x7840b4; continue; } // 78308d: je 0x7840b4
        pc = 0x783093; continue;
      case 0x783093:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783093: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 78309a: push 0xa69488
        R.push((R.eax >>> 0)); // 78309f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7830a0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7830a5: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x77a140); // 7830a8: mov dword ptr [ebp], 0x77a140
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7830af: mov al, 2
        pc = 0x7840b6; continue; // 7830b1: jmp 0x7840b6
      case 0x7830b6:
        R.sub((R.eax >>> 0), 0x27, 32); // 7830b6: cmp eax, 0x27
        if (!R.zf) { pc = 0x7831f5; continue; } // 7830b9: jne 0x7831f5
        pc = 0x7830bf; continue;
      case 0x7830bf:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 7830bf: mov eax, dword ptr [esi + 0x1d]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7830c2: mov di, word ptr [esi + 9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7830c6: mov dl, byte ptr [esi + 0x15]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7830c9: mov bp, word ptr [esi + 0x19]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7830cd: cmp eax, ebx
        if (!R.zf) { pc = 0x7840b4; continue; } // 7830cf: jne 0x7840b4
        pc = 0x7830d5; continue;
      case 0x7830d5:
        R.ecx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7830d5: mov ecx, dword ptr [esi + 5]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7830d8: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 7830dd: mov ecx, dword ptr [eax + ecx*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7830e0: cmp ecx, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 7830e2: je 0x7840b4
        pc = 0x7830e8; continue;
      case 0x7830e8:
        R.ebx = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7830e8: mov ebx, dword ptr [ecx + 0x30]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7830eb: movsx eax, dl
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7830ee: cmp eax, ebx
        if (!R.cLE) { pc = 0x7840b4; continue; } // 7830f0: jg 0x7840b4
        pc = 0x7830f6; continue;
      case 0x7830f6:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 7830f6: cmp dl, 0xff
        if (!R.zf) { pc = 0x783110; continue; } // 7830f9: jne 0x783110
        pc = 0x7830fb; continue;
      case 0x7830fb:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x1, 8); // 7830fb: cmp byte ptr [ecx + 0x43], 1
        if (!R.zf) { pc = 0x7840b4; continue; } // 7830ff: jne 0x7840b4
        pc = 0x783105; continue;
      case 0x783105:
        R.sub(R.m.u16(((R.ecx + 0x3a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 783105: cmp word ptr [ecx + 0x3a], di
        if (R.zf) { pc = 0x78312a; continue; } // 783109: je 0x78312a
        pc = 0x78310b; continue;
      case 0x78310b:
        pc = 0x7840b4; continue; // 78310b: jmp 0x7840b4
      case 0x783110:
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 783110: mov ecx, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 783113: mov ecx, dword ptr [ecx + eax*4]
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x1, 8); // 783116: cmp byte ptr [ecx + 0x43], 1
        if (!R.zf) { pc = 0x7840b4; continue; } // 78311a: jne 0x7840b4
        pc = 0x783120; continue;
      case 0x783120:
        R.sub(R.m.u16(((R.ecx + 0x3a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 783120: cmp word ptr [ecx + 0x3a], di
        if (!R.zf) { pc = 0x7840b4; continue; } // 783124: jne 0x7840b4
        pc = 0x78312a; continue;
      case 0x78312a:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0xab) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 78312a: movsx dx, byte ptr [ecx + 0xab]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 783132: cmp dx, bp
        if (!R.cL) { pc = 0x78316a; continue; } // 783135: jge 0x78316a
        pc = 0x783137; continue;
      case 0x783137:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 783137: movsx eax, bp
        R.edi = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 78313a: mov edi, dword ptr [ecx + 0xa3]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 783140: lea edx, [eax + eax*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 783143: lea edx, [eax + edx*4]
        R.edx = (((R.m.u16(((R.edi + R.edx * 8 + -0x4e) | 0) >>> 0)) << 16 >> 16)) | 0; // 783146: movsx edx, word ptr [edi + edx*8 - 0x4e]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 78314b: lea edi, [edx + edx*2]
        R.edi = (((R.edi + R.edi * 8) | 0)) | 0; // 78314e: lea edi, [edi + edi*8]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 783151: shl edi, 1
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 783153: sub edi, edx
        R.edx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 783155: mov edx, dword ptr [ecx + 0xad]
        R.eax = (R.m.u32(((R.edx + R.eax * 4 + -0x4) | 0) >>> 0)) | 0; // 78315b: mov eax, dword ptr [edx + eax*4 - 4]
        R.sub(R.m.u8(((R.edi + R.eax + -0x1) | 0) >>> 0), 0x3, 8); // 78315f: cmp byte ptr [edi + eax - 1], 3
        if (!R.zf) { pc = 0x7840b4; continue; } // 783164: jne 0x7840b4
        pc = 0x78316a; continue;
      case 0x78316a:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 78316a: movsx eax, bp
        R.ebx = (R.m.u32(((R.ecx + 0xa3) | 0) >>> 0)) | 0; // 78316d: mov ebx, dword ptr [ecx + 0xa3]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 783173: xor edx, edx
        R.edi = (((R.eax + R.eax * 2) | 0)) | 0; // 783175: lea edi, [eax + eax*2]
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 783178: lea edi, [eax + edi*4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 8 + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 78317b: mov bx, word ptr [ebx + edi*8 + 0x1a]
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 783180: test bx, bx
        if (R.cLE) { pc = 0x7831a8; continue; } // 783183: jle 0x7831a8
        pc = 0x783185; continue;
      case 0x783185:
        R.ecx = (R.m.u32(((R.ecx + 0xad) | 0) >>> 0)) | 0; // 783185: mov ecx, dword ptr [ecx + 0xad]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 78318b: mov edi, dword ptr [ecx + eax*4]
        pc = 0x78318e; continue;
      case 0x78318e:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 78318e: movsx eax, dx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 783191: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 783194: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 783197: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783199: sub ecx, eax
        R.sub(R.m.u8(((R.ecx + R.edi + 0x34) | 0) >>> 0), 0x3, 8); // 78319b: cmp byte ptr [ecx + edi + 0x34], 3
        if (!R.zf) { pc = 0x7831cc; continue; } // 7831a0: jne 0x7831cc
        pc = 0x7831a2; continue;
      case 0x7831a2:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7831a2: inc edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7831a3: cmp dx, bx
        if (R.cL) { pc = 0x78318e; continue; } // 7831a6: jl 0x78318e
        pc = 0x7831a8; continue;
      case 0x7831a8:
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 7831a8: mov ecx, dword ptr [esi + 0xd6]
        R.edx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 7831ae: mov edx, dword ptr [esp + 0x280]
        R.push((R.esi >>> 0)); // 7831b5: push esi
        R.push(0x1); // 7831b6: push 1
        R.push(0x6); // 7831b8: push 6
        R.push((R.ecx >>> 0)); // 7831ba: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7831bb: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 7831c1: push edx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7831c2: call 0x786d30
        pc = 0x7840b4; continue; // 7831c7: jmp 0x7840b4
      case 0x7831cc:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7831cc: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69448); // 7831d3: push 0xa69448
        R.push((R.edx >>> 0)); // 7831d8: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7831d9: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 7831de: mov eax, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7831e5: add esp, 8
        R.m.w32(((R.eax) | 0) >>> 0, 0x49eac0); // 7831e8: mov dword ptr [eax], 0x49eac0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7831ee: mov al, 1
        pc = 0x7840b6; continue; // 7831f0: jmp 0x7840b6
      case 0x7831f5:
        R.sub((R.eax >>> 0), 0x28, 32); // 7831f5: cmp eax, 0x28
        if (!R.zf) { pc = 0x783242; continue; } // 7831f8: jne 0x783242
        pc = 0x7831fa; continue;
      case 0x7831fa:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7831fa: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf74c) | 0) >>> 0)) | 0; // 7831ff: mov ecx, dword ptr [0x9cf74c]
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 783205: mov edx, dword ptr [eax + ecx*4]
        R.sub(R.m.u8(((R.edx + 0xb2) | 0) >>> 0), 0x1, 8); // 783208: cmp byte ptr [edx + 0xb2], 1
        if (!R.zf) { pc = 0x7840b4; continue; } // 78320f: jne 0x7840b4
        pc = 0x783215; continue;
      case 0x783215:
        R.sub(R.m.u32(((R.esi + 0x5) | 0) >>> 0), 0x1, 32); // 783215: cmp dword ptr [esi + 5], 1
        if (!R.zf) { pc = 0x7840b4; continue; } // 783219: jne 0x7840b4
        pc = 0x78321f; continue;
      case 0x78321f:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 78321f: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 783226: push 0xa69488
        R.push((R.eax >>> 0)); // 78322b: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 78322c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783231: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x5708f0); // 783234: mov dword ptr [ebp], 0x5708f0
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 78323b: mov al, 2
        pc = 0x7840b6; continue; // 78323d: jmp 0x7840b6
      case 0x783242:
        R.sub((R.eax >>> 0), 0x1c, 32); // 783242: cmp eax, 0x1c
        if (!R.zf) { pc = 0x7840b4; continue; } // 783245: jne 0x7840b4
        pc = 0x78324b; continue;
      case 0x78324b:
        R.edx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 78324b: mov edx, dword ptr [0xad9c60]
        R.ecx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 783251: mov ecx, dword ptr [esi + 5]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 783254: mov eax, dword ptr [edx + 8]
        R.edx = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 783257: mov edx, dword ptr [esi + 9]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 78325a: mov ecx, dword ptr [eax + ecx*4]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 78325d: mov eax, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 783260: mov eax, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 783263: mov eax, dword ptr [eax + 0x1f]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 783266: cmp eax, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 783268: je 0x7840b4
        pc = 0x78326e; continue;
      case 0x78326e:
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 78326e: cmp word ptr [eax + 4], bx
        if (R.zf) { pc = 0x7840b4; continue; } // 783272: je 0x7840b4
        pc = 0x783278; continue;
      case 0x783278:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783278: mov ecx, dword ptr [esp + 0x284]
        R.push(0x987ff8); // 78327f: push 0x987ff8
        R.push((R.ecx >>> 0)); // 783284: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783285: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 78328a: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x416cb0); // 78328d: mov dword ptr [ebp], 0x416cb0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 783294: mov al, 1
        pc = 0x7840b6; continue; // 783296: jmp 0x7840b6
      case 0x78329b:
        R.ecx = ((R.esi >>> 0)) | 0; // 78329b: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 78329d: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7832a2: cmp al, 4
        if (!R.zf) { pc = 0x7835ea; continue; } // 7832a4: jne 0x7835ea
        pc = 0x7832aa; continue;
      case 0x7832aa:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7832aa: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xbbf, 32); // 7832ac: cmp eax, 0xbbf
        if (!R.zf) { pc = 0x7832f9; continue; } // 7832b1: jne 0x7832f9
        pc = 0x7832b3; continue;
      case 0x7832b3:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7832b3: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7832b6: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 7832b8: je 0x7840b4
        pc = 0x7832be; continue;
      case 0x7832be:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7832be: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7832c0: mov eax, dword ptr [esi + 5]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7832c3: cmp edx, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 7832c5: jne 0x7840b4
        pc = 0x7832cb; continue;
      case 0x7832cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7832cb: mov al, byte ptr [esi + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7832ce: test al, al
        if (!R.zf) { pc = 0x7840b4; continue; } // 7832d0: jne 0x7840b4
        pc = 0x7832d6; continue;
      case 0x7832d6:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7832d6: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 7832dd: push 0xa69488
        R.push((R.eax >>> 0)); // 7832e2: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7832e3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7832e8: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x4dca40); // 7832eb: mov dword ptr [ebp], 0x4dca40
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7832f2: mov al, 2
        pc = 0x7840b6; continue; // 7832f4: jmp 0x7840b6
      case 0x7832f9:
        R.sub((R.eax >>> 0), 0xbe8, 32); // 7832f9: cmp eax, 0xbe8
        if (!R.zf) { pc = 0x783357; continue; } // 7832fe: jne 0x783357
        pc = 0x783300; continue;
      case 0x783300:
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 783300: mov eax, dword ptr [esi + 0x25]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783303: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783309: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 78330b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 78330e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783311: add ecx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783313: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 78331a: jne 0x7840b4
        pc = 0x783320; continue;
      case 0x783320:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783320: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783323: test al, al
        if (!R.zf) { pc = 0x7840b4; continue; } // 783325: jne 0x7840b4
        pc = 0x78332b; continue;
      case 0x78332b:
        R.sub(R.m.u32(((R.esi + 0x41) | 0) >>> 0), (R.ebx >>> 0), 32); // 78332b: cmp dword ptr [esi + 0x41], ebx
        pc = 0x78332e; continue;
      case 0x78332e:
        if (!R.zf) { pc = 0x7840b4; continue; } // 78332e: jne 0x7840b4
        pc = 0x783334; continue;
      case 0x783334:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783334: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 78333b: push 0xa69488
        R.push((R.eax >>> 0)); // 783340: push eax
        pc = 0x783341; continue;
      case 0x783341:
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783341: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783346: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x741f50); // 783349: mov dword ptr [ebp], 0x741f50
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783350: mov al, 2
        pc = 0x7840b6; continue; // 783352: jmp 0x7840b6
      case 0x783357:
        R.sub((R.eax >>> 0), 0xbe6, 32); // 783357: cmp eax, 0xbe6
        if (!R.zf) { pc = 0x783385; continue; } // 78335c: jne 0x783385
        pc = 0x78335e; continue;
      case 0x78335e:
        R.eax = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 78335e: mov eax, dword ptr [esi + 0x29]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783361: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783367: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783369: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 78336c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 78336f: add ecx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783371: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 783378: jne 0x7840b4
        pc = 0x78337e; continue;
      case 0x78337e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x55) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78337e: mov al, byte ptr [esi + 0x55]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783381: test al, al
        pc = 0x78332e; continue; // 783383: jmp 0x78332e
      case 0x783385:
        R.sub((R.eax >>> 0), 0xbd9, 32); // 783385: cmp eax, 0xbd9
        if (!R.zf) { pc = 0x78339c; continue; } // 78338a: jne 0x78339c
        pc = 0x78338c; continue;
      case 0x78338c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78338c: mov al, byte ptr [esi + 0x25]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78338f: test al, al
        if (!R.zf) { pc = 0x7840b4; continue; } // 783391: jne 0x7840b4
        pc = 0x783397; continue;
      case 0x783397:
        pc = 0x783435; continue; // 783397: jmp 0x783435
      case 0x78339c:
        R.sub((R.eax >>> 0), 0xbdf, 32); // 78339c: cmp eax, 0xbdf
        if (!R.zf) { pc = 0x7833fd; continue; } // 7833a1: jne 0x7833fd
        pc = 0x7833a3; continue;
      case 0x7833a3:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 7833a3: mov eax, dword ptr [esi + 0x15]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7833a6: mov ebx, dword ptr [0xae23b4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7833ac: mov dl, byte ptr [esi + 0x2d]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 7833af: add ebx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7833b1: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7833b4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7833b7: add ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 7833b9: movsx eax, byte ptr [esi + 0x29]
        R.eax = (R.add((R.eax >>> 0), 0xffffffc2, 32)) | 0; // 7833bd: add eax, -0x3e
        R.ecx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 7833c0: lea ecx, [ebx + ecx*4]
        R.sub((R.eax >>> 0), 0x20, 32); // 7833c3: cmp eax, 0x20
        if (!R.cBE) { pc = 0x7833d7; continue; } // 7833c6: ja 0x7833d7
        pc = 0x7833c8; continue;
      case 0x7833c8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7833c8: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((ROT(RO_7840dc_1u, 0x7840dc, 1, ((R.eax + 0x7840dc) | 0))) & 0xff) << 0)) | 0; // 7833ca: mov bl, byte ptr [eax + 0x7840dc]
        pc = [0x7840b4, 0x7833d7][R.ebx >>> 0]; continue; // 7833d0: jmp dword ptr [ebx*4 + 0x7840d4]
      case 0x7833d7:
        R.sub(R.m.u32(((R.ecx + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 7833d7: cmp dword ptr [ecx + 0xcf], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 7833dd: jne 0x7840b4
        pc = 0x7833e3; continue;
      case 0x7833e3:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7833e3: test dl, dl
        if (!R.zf) { pc = 0x7840b4; continue; } // 7833e5: jne 0x7840b4
        pc = 0x7833eb; continue;
      case 0x7833eb:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7833eb: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 7833f2: push 0xa69488
        R.push((R.edx >>> 0)); // 7833f7: push edx
        pc = 0x783341; continue; // 7833f8: jmp 0x783341
      case 0x7833fd:
        R.sub((R.eax >>> 0), 0xbdd, 32); // 7833fd: cmp eax, 0xbdd
        if (!R.zf) { pc = 0x78342e; continue; } // 783402: jne 0x78342e
        pc = 0x783404; continue;
      case 0x783404:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 783404: mov eax, dword ptr [esi + 0x15]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783407: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 78340d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 78340f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783412: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783415: add ecx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783417: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 78341e: jne 0x7840b4
        pc = 0x783424; continue;
      case 0x783424:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783424: mov al, byte ptr [esi + 0x39]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783427: test al, al
        pc = 0x78332e; continue; // 783429: jmp 0x78332e
      case 0x78342e:
        R.sub((R.eax >>> 0), 0xbd0, 32); // 78342e: cmp eax, 0xbd0
        if (!R.zf) { pc = 0x78345f; continue; } // 783433: jne 0x78345f
        pc = 0x783435; continue;
      case 0x783435:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 783435: mov eax, dword ptr [esi + 0x15]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783438: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 78343e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783440: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783443: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783446: add ecx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783448: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 78344f: jne 0x7840b4
        pc = 0x783455; continue;
      case 0x783455:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783455: mov al, byte ptr [esi + 0x2d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783458: test al, al
        pc = 0x78332e; continue; // 78345a: jmp 0x78332e
      case 0x78345f:
        R.sub((R.eax >>> 0), 0xbc1, 32); // 78345f: cmp eax, 0xbc1
        if (!R.zf) { pc = 0x7834ac; continue; } // 783464: jne 0x7834ac
        pc = 0x783466; continue;
      case 0x783466:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 783466: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 783469: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 78346b: je 0x7840b4
        pc = 0x783471; continue;
      case 0x783471:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783471: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 783473: mov eax, dword ptr [esi + 5]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 783476: cmp ecx, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 783478: jne 0x7840b4
        pc = 0x78347e; continue;
      case 0x78347e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78347e: mov al, byte ptr [esi + 0x1d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783481: test al, al
        if (!R.zf) { pc = 0x7840b4; continue; } // 783483: jne 0x7840b4
        pc = 0x783489; continue;
      case 0x783489:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783489: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 783490: push 0xa69488
        R.push((R.edx >>> 0)); // 783495: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783496: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 78349b: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x8f66d0); // 78349e: mov dword ptr [ebp], 0x8f66d0
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7834a5: mov al, 2
        pc = 0x7840b6; continue; // 7834a7: jmp 0x7840b6
      case 0x7834ac:
        R.sub((R.eax >>> 0), 0xbc2, 32); // 7834ac: cmp eax, 0xbc2
        if (!R.zf) { pc = 0x7834f9; continue; } // 7834b1: jne 0x7834f9
        pc = 0x7834b3; continue;
      case 0x7834b3:
        R.edi = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7834b3: mov edi, dword ptr [edi + 0x39]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7834b6: cmp edi, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 7834b8: je 0x7840b4
        pc = 0x7834be; continue;
      case 0x7834be:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7834be: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7834c0: mov ecx, dword ptr [esi + 5]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7834c3: cmp eax, ecx
        if (!R.zf) { pc = 0x7840b4; continue; } // 7834c5: jne 0x7840b4
        pc = 0x7834cb; continue;
      case 0x7834cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7834cb: mov al, byte ptr [esi + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7834ce: test al, al
        if (!R.zf) { pc = 0x7840b4; continue; } // 7834d0: jne 0x7840b4
        pc = 0x7834d6; continue;
      case 0x7834d6:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7834d6: mov ecx, dword ptr [esp + 0x284]
        R.push(0x9aff10); // 7834dd: push 0x9aff10
        R.push((R.ecx >>> 0)); // 7834e2: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7834e3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7834e8: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x4dc9b0); // 7834eb: mov dword ptr [ebp], 0x4dc9b0
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7834f2: mov al, 1
        pc = 0x7840b6; continue; // 7834f4: jmp 0x7840b6
      case 0x7834f9:
        R.sub((R.eax >>> 0), 0xbb8, 32); // 7834f9: cmp eax, 0xbb8
        if (!R.zf) { pc = 0x7840b4; continue; } // 7834fe: jne 0x7840b4
        pc = 0x783504; continue;
      case 0x783504:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783504: mov eax, dword ptr [esp + 0x280]
        R.ebx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 78350b: mov ebx, dword ptr [esi + 5]
        R.edi = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 78350e: mov edi, dword ptr [esi + 0x15]
        R.ecx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 783511: mov ecx, dword ptr [esi + 0x25]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 783514: mov eax, dword ptr [eax + 0x39]
        R.ebp = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 783517: mov ebp, dword ptr [esi + 0x29]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78351a: mov dl, byte ptr [esi + 0x2d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78351d: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 78351f: je 0x7840b4
        pc = 0x783525; continue;
      case 0x783525:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 783525: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x7840b4; continue; } // 783527: jne 0x7840b4
        pc = 0x78352d; continue;
      case 0x78352d:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 78352d: cmp ecx, -1
        if (R.zf) { pc = 0x783599; continue; } // 783530: je 0x783599
        pc = 0x783532; continue;
      case 0x783532:
        R.push((R.ecx >>> 0)); // 783532: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783533: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783539: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 78353e: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783540: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783542: je 0x7840b4
        pc = 0x783548; continue;
      case 0x783548:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebp >>> 0), 32); // 783548: cmp dword ptr [eax + 0x24], ebp
        if (!R.zf) { pc = 0x7840b4; continue; } // 78354b: jne 0x7840b4
        pc = 0x783551; continue;
      case 0x783551:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783551: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 783557: push edi
        R.push((R.ebx >>> 0)); // 783558: push ebx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 783559: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78355e: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783560: je 0x7840b4
        pc = 0x783566; continue;
      case 0x783566:
        R.sub(R.m.u8(((R.eax + 0x50) | 0) >>> 0), 0x3, 8); // 783566: cmp byte ptr [eax + 0x50], 3
        if (!R.zf) { pc = 0x7840b4; continue; } // 78356a: jne 0x7840b4
        pc = 0x783570; continue;
      case 0x783570:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783570: mov ecx, dword ptr [esp + 0x284]
        R.push(0xa6943c); // 783577: push 0xa6943c
        R.push((R.ecx >>> 0)); // 78357c: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 78357d: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783582: mov edx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783589: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 78358c: mov al, 2
        R.m.w32(((R.edx) | 0) >>> 0, 0x4e5770); // 78358e: mov dword ptr [edx], 0x4e5770
        pc = 0x7840b6; continue; // 783594: jmp 0x7840b6
      case 0x783599:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 783599: cmp dl, 5
        if (R.zf) { pc = 0x7840b4; continue; } // 78359c: je 0x7840b4
        pc = 0x7835a2; continue;
      case 0x7835a2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7835a2: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 7835a8: push edi
        R.push((R.ebx >>> 0)); // 7835a9: push ebx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 7835aa: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7835af: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 7835b1: je 0x7840b4
        pc = 0x7835b7; continue;
      case 0x7835b7:
        R.sub(R.m.u8(((R.eax + 0x50) | 0) >>> 0), 0x3, 8); // 7835b7: cmp byte ptr [eax + 0x50], 3
        if (!R.zf) { pc = 0x7840b4; continue; } // 7835bb: jne 0x7840b4
        pc = 0x7835c1; continue;
      case 0x7835c1:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7835c1: mov eax, dword ptr [esp + 0x284]
        R.push(0xa6943c); // 7835c8: push 0xa6943c
        R.push((R.eax >>> 0)); // 7835cd: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7835ce: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 7835d3: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7835da: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7835dd: mov al, 2
        R.m.w32(((R.ecx) | 0) >>> 0, 0x4e5770); // 7835df: mov dword ptr [ecx], 0x4e5770
        pc = 0x7840b6; continue; // 7835e5: jmp 0x7840b6
      case 0x7835ea:
        R.ecx = ((R.esi >>> 0)) | 0; // 7835ea: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7835ec: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7835f1: cmp al, 3
        if (!R.zf) { pc = 0x783833; continue; } // 7835f3: jne 0x783833
        pc = 0x7835f9; continue;
      case 0x7835f9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7835f9: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x7d3, 32); // 7835fb: cmp eax, 0x7d3
        if (R.zf) { pc = 0x78360d; continue; } // 783600: je 0x78360d
        pc = 0x783602; continue;
      case 0x783602:
        R.sub((R.eax >>> 0), 0x7d2, 32); // 783602: cmp eax, 0x7d2
        if (!R.zf) { pc = 0x7840b4; continue; } // 783607: jne 0x7840b4
        pc = 0x78360d; continue;
      case 0x78360d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78360d: mov dl, byte ptr [esi + 5]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 783610: mov ax, word ptr [esi + 0x19]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 783614: mov cx, word ptr [esi + 0x41]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 783618: mov bp, word ptr [esi + 0x15]
        R.edi = (R.m.u32(((R.esi + 0x2d) | 0) >>> 0)) | 0; // 78361c: mov edi, dword ptr [esi + 0x2d]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 78361f: mov byte ptr [esp + 0x11], dl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x45) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 783623: mov dx, word ptr [esi + 0x45]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 783627: mov word ptr [esp + 0x1c], ax
        R.eax = (R.m.u32(((R.esi + 0x35) | 0) >>> 0)) | 0; // 78362c: mov eax, dword ptr [esi + 0x35]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 78362f: mov word ptr [esp + 0x24], cx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 783634: lea ecx, [esp + 0x50]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 783638: mov word ptr [esp + 0x20], dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 78363d: mov dword ptr [esp + 0x14], eax
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 783641: call 0x54a110
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 783646: lea ecx, [esp + 0x48]
        R.m.w32(((R.esp + 0x278) | 0) >>> 0, 0x2); // 78364a: mov dword ptr [esp + 0x278], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 783655: call 0x54a110
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 78365a: lea ecx, [esp + 0x38]
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 78365e: lea edx, [esp + 0x12]
        R.push((R.ecx >>> 0)); // 783662: push ecx
        R.push((R.edx >>> 0)); // 783663: push edx
        R.push((R.esi >>> 0)); // 783664: push esi
        R.m.w8(((R.esp + 0x284) | 0) >>> 0, 0x3); // 783665: mov byte ptr [esp + 0x284], 3
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x11); // 78366d: mov byte ptr [esp + 0x1e], 0x11
        R.call(0x7e52c0, { n: 3, thisEcx: false, calleeClean: false }); // 783672: call 0x7e52c0
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 783677: mov eax, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 78367b: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 78367e: cmp eax, ebx
        if (R.cL) { pc = 0x7840b4; continue; } // 783680: jl 0x7840b4
        pc = 0x783686; continue;
      case 0x783686:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 783686: mov ecx, dword ptr [0xae2364]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 78368c: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 78368d: cmp eax, ecx
        if (!R.cLE) { pc = 0x7840b4; continue; } // 78368f: jg 0x7840b4
        pc = 0x783695; continue;
      case 0x783695:
        R.sub(R.m.u32(((R.esi + 0x61) | 0) >>> 0), (R.ebx >>> 0), 32); // 783695: cmp dword ptr [esi + 0x61], ebx
        if (R.zf) { pc = 0x783759; continue; } // 783698: je 0x783759
        pc = 0x78369e; continue;
      case 0x78369e:
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 78369e: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x12) | 0)) | 0; // 7836a2: lea eax, [esp + 0x12]
        R.push((R.edx >>> 0)); // 7836a6: push edx
        R.push((R.eax >>> 0)); // 7836a7: push eax
        R.push((R.esi >>> 0)); // 7836a8: push esi
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x18); // 7836a9: mov byte ptr [esp + 0x1e], 0x18
        R.call(0x7e4fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7836ae: call 0x7e4fa0
        R.eax = (R.m.u32(((R.esp + 0x6d) | 0) >>> 0)) | 0; // 7836b3: mov eax, dword ptr [esp + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7836b7: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7836ba: test eax, eax
        if (R.cL) { pc = 0x7840b4; continue; } // 7836bc: jl 0x7840b4
        pc = 0x7836c2; continue;
      case 0x7836c2:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7836c2: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7836c8: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7836c9: cmp eax, ecx
        if (!R.cLE) { pc = 0x7840b4; continue; } // 7836cb: jg 0x7840b4
        pc = 0x7836d1; continue;
      case 0x7836d1:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7836d1: mov ecx, dword ptr [esp + 0x58]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7836d5: test ecx, ecx
        if (R.cL) { pc = 0x7840b4; continue; } // 7836d7: jl 0x7840b4
        pc = 0x7836dd; continue;
      case 0x7836dd:
        R.edx = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 7836dd: mov edx, dword ptr [0xae2378]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7836e3: dec edx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7836e4: cmp ecx, edx
        if (!R.cLE) { pc = 0x7840b4; continue; } // 7836e6: jg 0x7840b4
        pc = 0x7836ec; continue;
      case 0x7836ec:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7836ec: mov esi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7836f2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7836f5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7836f8: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7836fa: add esi, eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7836fc: mov eax, dword ptr [esp + 0x44]
        R.edx = (((R.esi + R.edx * 4) | 0)) | 0; // 783700: lea edx, [esi + edx*4]
        R.esi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 783703: lea esi, [ecx + ecx*2]
        R.push((R.edx >>> 0)); // 783706: push edx
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 783707: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 78370a: shl esi, 2
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 78370d: sub esi, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 78370f: mov ecx, dword ptr [0xae23d0]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 783715: add esi, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 783717: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 78371a: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 78371d: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 783723: lea eax, [eax + eax*4]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 783726: lea ebx, [ecx + eax*2]
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 783729: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 78372e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783731: test eax, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 783733: jne 0x7840b4
        pc = 0x783739; continue;
      case 0x783739:
        R.eax = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 783739: mov eax, dword ptr [esi + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78373c: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 78373e: je 0x7840b4
        pc = 0x783744; continue;
      case 0x783744:
        R.edx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783744: mov edx, dword ptr [esp + 0x280]
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 78374b: mov ecx, dword ptr [ebx + 0x39]
        R.eax = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 78374e: mov eax, dword ptr [edx + 0x39]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 783751: cmp eax, ecx
        if (!R.zf) { pc = 0x7840b4; continue; } // 783753: jne 0x7840b4
        pc = 0x783759; continue;
      case 0x783759:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 783759: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 78375d: push ecx
        R.push((R.ebp >>> 0)); // 78375e: push ebp
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 78375f: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 783763: call 0x549ef0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 783768: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 78376c: mov eax, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 783770: push edx
        R.push((R.eax >>> 0)); // 783771: push eax
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 783772: lea ecx, [esp + 0x38]
        R.m.w8(((R.esp + 0x280) | 0) >>> 0, 0x4); // 783776: mov byte ptr [esp + 0x280], 4
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 78377e: call 0x549ef0
        R.ecx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783783: mov ecx, dword ptr [esp + 0x280]
        R.m.w8(((R.esp + 0x278) | 0) >>> 0, 0x5); // 78378a: mov byte ptr [esp + 0x278], 5
        R.edx = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 783792: mov edx, dword ptr [ecx + 0x39]
        R.push((R.edx >>> 0)); // 783795: push edx
        R.call(0x5487b0, { n: 1, thisEcx: false, calleeClean: false }); // 783796: call 0x5487b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 78379b: add esp, 4
        R.sub((R.edi >>> 0), 0x4, 32); // 78379e: cmp edi, 4
        if (R.zf) { pc = 0x7837ac; continue; } // 7837a1: je 0x7837ac
        pc = 0x7837a3; continue;
      case 0x7837a3:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7837a3: test edi, edi
        if (R.zf) { pc = 0x7837ac; continue; } // 7837a5: je 0x7837ac
        pc = 0x7837a7; continue;
      case 0x7837a7:
        R.sub((R.edi >>> 0), 0x1, 32); // 7837a7: cmp edi, 1
        if (!R.zf) { pc = 0x7837ae; continue; } // 7837aa: jne 0x7837ae
        pc = 0x7837ac; continue;
      case 0x7837ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7837ac: xor al, al
        pc = 0x7837ae; continue;
      case 0x7837ae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7837ae: mov cl, byte ptr [esp + 0x11]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7837b2: test cl, cl
        if (!R.zf) { pc = 0x7840b4; continue; } // 7837b4: jne 0x7840b4
        pc = 0x7837ba; continue;
      case 0x7837ba:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7837ba: test al, al
        if (R.zf) { pc = 0x7840b4; continue; } // 7837bc: je 0x7840b4
        pc = 0x7837c2; continue;
      case 0x7837c2:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7837c2: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7837c6: test eax, eax
        if (!R.zf) { pc = 0x7840b4; continue; } // 7837c8: jne 0x7840b4
        pc = 0x7837ce; continue;
      case 0x7837ce:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7837ce: mov ax, word ptr [0xae2c92]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7837d4: mov edx, dword ptr [0xae2c90]
        R.sub(R.m.u16(((R.esp + 0x32) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7837da: cmp word ptr [esp + 0x32], ax
        if (!R.zf) { pc = 0x7837e8; continue; } // 7837df: jne 0x7837e8
        pc = 0x7837e1; continue;
      case 0x7837e1:
        R.sub(R.m.u16(((R.esp + 0x30) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7837e1: cmp word ptr [esp + 0x30], dx
        if (R.zf) { pc = 0x78380a; continue; } // 7837e6: je 0x78380a
        pc = 0x7837e8; continue;
      case 0x7837e8:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7837e8: mov cx, word ptr [esp + 0x2a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7837ed: cmp cx, ax
        if (!R.cBE) { pc = 0x78380a; continue; } // 7837f0: ja 0x78380a
        pc = 0x7837f2; continue;
      case 0x7837f2:
        if (R.cf) { pc = 0x7840b4; continue; } // 7837f2: jb 0x7840b4
        pc = 0x7837f8; continue;
      case 0x7837f8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7837f8: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7837fa: cmp word ptr [esp + 0x28], dx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7837ff: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783802: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783804: je 0x7840b4
        pc = 0x78380a; continue;
      case 0x78380a:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 78380a: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69434); // 783811: push 0xa69434
        R.push((R.eax >>> 0)); // 783816: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783817: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 78381c: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783823: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 783826: mov al, 1
        R.m.w32(((R.ecx) | 0) >>> 0, 0x55e620); // 783828: mov dword ptr [ecx], 0x55e620
        pc = 0x7840b6; continue; // 78382e: jmp 0x7840b6
      case 0x783833:
        R.ecx = ((R.esi >>> 0)) | 0; // 783833: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 783835: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 78383a: cmp al, 5
        if (!R.zf) { pc = 0x784021; continue; } // 78383c: jne 0x784021
        pc = 0x783842; continue;
      case 0x783842:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 783842: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfa0, 32); // 783844: cmp eax, 0xfa0
        if (!R.zf) { pc = 0x7838e3; continue; } // 783849: jne 0x7838e3
        pc = 0x78384f; continue;
      case 0x78384f:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 78384f: mov eax, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783852: mov ecx, dword ptr [0xde1f54]
        R.edi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783858: mov edi, dword ptr [esi + 0x19]
        R.ebp = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 78385b: mov ebp, dword ptr [esi + 0x21]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78385e: mov bl, byte ptr [esi + 0x29]
        R.push((R.eax >>> 0)); // 783861: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783862: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783867: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783869: test eax, eax
        if (R.zf) { pc = 0x783916; continue; } // 78386b: je 0x783916
        pc = 0x783871; continue;
      case 0x783871:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 783871: cmp edi, -1
        if (R.zf) { pc = 0x783916; continue; } // 783874: je 0x783916
        pc = 0x78387a; continue;
      case 0x78387a:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 78387a: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 783880: lea edx, [edi + edi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 783883: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 783886: add edx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 783888: add ecx, edi
        R.edi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 78388a: mov edi, dword ptr [esp + 0x280]
        R.sub(R.m.u32(((R.ecx + R.edx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783891: cmp dword ptr [ecx + edx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x783916; continue; } // 783898: jne 0x783916
        pc = 0x78389a; continue;
      case 0x78389a:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebp >>> 0), 32); // 78389a: cmp dword ptr [eax + 0x24], ebp
        if (!R.zf) { pc = 0x783916; continue; } // 78389d: jne 0x783916
        pc = 0x78389f; continue;
      case 0x78389f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 78389f: cmp bl, 1
        if (R.zf) { pc = 0x783916; continue; } // 7838a2: je 0x783916
        pc = 0x7838a4; continue;
      case 0x7838a4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 7838a4: cmp bl, 5
        if (R.zf) { pc = 0x783916; continue; } // 7838a7: je 0x783916
        pc = 0x7838a9; continue;
      case 0x7838a9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 7838a9: cmp bl, 2
        if (R.zf) { pc = 0x783916; continue; } // 7838ac: je 0x783916
        pc = 0x7838ae; continue;
      case 0x7838ae:
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 7838ae: cmp bl, 0x11
        if (R.zf) { pc = 0x783916; continue; } // 7838b1: je 0x783916
        pc = 0x7838b3; continue;
      case 0x7838b3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7838b3: mov cl, byte ptr [eax + 0x2c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7838b6: test cl, cl
        if (!R.zf) { pc = 0x783916; continue; } // 7838b8: jne 0x783916
        pc = 0x7838ba; continue;
      case 0x7838ba:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 7838ba: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 7838c1: push 0xa69488
        R.push((R.edx >>> 0)); // 7838c6: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7838c7: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 7838cc: mov eax, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7838d3: add esp, 8
        R.m.w32(((R.eax) | 0) >>> 0, 0x8f1730); // 7838d6: mov dword ptr [eax], 0x8f1730
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7838dc: mov al, 2
        pc = 0x7840b6; continue; // 7838de: jmp 0x7840b6
      case 0x7838e3:
        R.sub((R.eax >>> 0), 0xfbc, 32); // 7838e3: cmp eax, 0xfbc
        if (!R.zf) { pc = 0x783916; continue; } // 7838e8: jne 0x783916
        pc = 0x7838ea; continue;
      case 0x7838ea:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 7838ea: mov eax, dword ptr [esi + 0x15]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7838ed: cmp eax, -1
        if (R.cLE) { pc = 0x783916; continue; } // 7838f0: jle 0x783916
        pc = 0x7838f2; continue;
      case 0x7838f2:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7838f2: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7838f8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7838fb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7838fe: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783900: add edx, eax
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783902: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x783916; continue; } // 783909: jne 0x783916
        pc = 0x78390b; continue;
      case 0x78390b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78390b: mov al, byte ptr [esi + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78390e: test al, al
        if (R.zf) { pc = 0x783334; continue; } // 783910: je 0x783334
        pc = 0x783916; continue;
      case 0x783916:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfa2, 32); // 783916: cmp dword ptr [esi], 0xfa2
        if (!R.zf) { pc = 0x78398c; continue; } // 78391c: jne 0x78398c
        pc = 0x78391e; continue;
      case 0x78391e:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 78391e: mov eax, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783921: mov ecx, dword ptr [0xde1f54]
        R.ebx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 783927: mov ebx, dword ptr [esi + 0x21]
        R.ebp = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 78392a: mov ebp, dword ptr [esi + 0x29]
        R.push((R.eax >>> 0)); // 78392d: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 78392e: call 0x8c61e0
        R.edi = ((R.eax >>> 0)) | 0; // 783933: mov edi, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783935: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783937: test eax, eax
        if (R.zf) { pc = 0x78398c; continue; } // 783939: je 0x78398c
        pc = 0x78393b; continue;
      case 0x78393b:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 78393b: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x78398c; continue; } // 78393e: jne 0x78398c
        pc = 0x783940; continue;
      case 0x783940:
        R.eax = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 783940: mov eax, dword ptr [eax + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 783943: cmp eax, -1
        if (R.zf) { pc = 0x78398c; continue; } // 783946: je 0x78398c
        pc = 0x783948; continue;
      case 0x783948:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783948: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 78394e: push eax
        R.call(0x8c6200, { n: 1, thisEcx: true, calleeClean: true }); // 78394f: call 0x8c6200
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783954: mov ecx, dword ptr [eax]
        R.sub((R.ebp >>> 0), R.m.u32(((R.ecx + 0x24) | 0) >>> 0), 32); // 783956: cmp ebp, dword ptr [ecx + 0x24]
        if (!R.zf) { pc = 0x78398c; continue; } // 783959: jne 0x78398c
        pc = 0x78395b; continue;
      case 0x78395b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 78395b: mov edx, dword ptr [edi]
        R.sub(R.m.u8(((R.edx + 0x2c) | 0) >>> 0), 0x1, 8); // 78395d: cmp byte ptr [edx + 0x2c], 1
        if (!R.zf) { pc = 0x78398c; continue; } // 783961: jne 0x78398c
        pc = 0x783963; continue;
      case 0x783963:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783963: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 78396a: push 0xa69488
        R.push((R.eax >>> 0)); // 78396f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783970: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783975: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 78397c: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 78397f: mov al, 2
        R.m.w32(((R.ecx) | 0) >>> 0, 0x8f1830); // 783981: mov dword ptr [ecx], 0x8f1830
        pc = 0x7840b6; continue; // 783987: jmp 0x7840b6
      case 0x78398c:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfac, 32); // 78398c: cmp dword ptr [esi], 0xfac
        if (!R.zf) { pc = 0x783ae0; continue; } // 783992: jne 0x783ae0
        pc = 0x783998; continue;
      case 0x783998:
        R.edx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783998: mov edx, dword ptr [esp + 0x280]
        R.ecx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 78399f: mov ecx, dword ptr [esi + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7839a2: mov bl, byte ptr [esi + 0x29]
        R.ebp = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 7839a5: mov ebp, dword ptr [esi + 0x25]
        R.eax = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 7839a8: mov eax, dword ptr [edx + 0x39]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 7839ab: mov dword ptr [esp + 0x24], ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7839af: mov ecx, dword ptr [0xde1f54]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7839b5: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 7839b9: mov eax, dword ptr [esi + 0x21]
        R.push((R.eax >>> 0)); // 7839bc: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 7839bd: call 0x8c61e0
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7839c2: cmp bl, 1
        R.edi = ((R.eax >>> 0)) | 0; // 7839c5: mov edi, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 7839c7: je 0x7840b4
        pc = 0x7839cd; continue;
      case 0x7839cd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 7839cd: cmp bl, 4
        if (R.zf) { pc = 0x7840b4; continue; } // 7839d0: je 0x7840b4
        pc = 0x7839d6; continue;
      case 0x7839d6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7839d6: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7839d8: test eax, eax
        if (R.zf) { pc = 0x783ae0; continue; } // 7839da: je 0x783ae0
        pc = 0x7839e0; continue;
      case 0x7839e0:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebp >>> 0), 32); // 7839e0: cmp dword ptr [eax + 0x24], ebp
        if (!R.zf) { pc = 0x783ae0; continue; } // 7839e3: jne 0x783ae0
        pc = 0x7839e9; continue;
      case 0x7839e9:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7839e9: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 7839ef: push eax
        R.call(0x8d0d90, { n: 1, thisEcx: false, calleeClean: true }); // 7839f0: call 0x8d0d90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7839f5: test eax, eax
        if (!R.zf) { pc = 0x783ae0; continue; } // 7839f7: jne 0x783ae0
        pc = 0x7839fd; continue;
      case 0x7839fd:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7839fd: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7839ff: mov cl, byte ptr [eax + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 783a02: cmp cl, 1
        if (R.zf) { pc = 0x783ae0; continue; } // 783a05: je 0x783ae0
        pc = 0x783a0b; continue;
      case 0x783a0b:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 783a0b: mov ebx, dword ptr [esp + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 783a0f: test ebx, ebx
        if (R.zf) { pc = 0x783a5a; continue; } // 783a11: je 0x783a5a
        pc = 0x783a13; continue;
      case 0x783a13:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 783a13: mov edx, dword ptr [ebx]
        R.ebp = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 783a15: mov ebp, dword ptr [eax + 8]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 783a18: cmp edx, ebp
        if (!R.zf) { pc = 0x783a5a; continue; } // 783a1a: jne 0x783a5a
        pc = 0x783a1c; continue;
      case 0x783a1c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783a1c: mov dl, byte ptr [eax + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 783a1f: test dl, dl
        if (R.zf) { pc = 0x783a31; continue; } // 783a21: je 0x783a31
        pc = 0x783a23; continue;
      case 0x783a23:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 783a23: cmp cl, 5
        if (R.zf) { pc = 0x783a31; continue; } // 783a26: je 0x783a31
        pc = 0x783a28; continue;
      case 0x783a28:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 783a28: cmp cl, 6
        if (!R.zf) { pc = 0x783ae0; continue; } // 783a2b: jne 0x783ae0
        pc = 0x783a31; continue;
      case 0x783a31:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783a31: mov eax, dword ptr [esp + 0x284]
        R.push(0x9aff10); // 783a38: push 0x9aff10
        R.push((R.eax >>> 0)); // 783a3d: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783a3e: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783a43: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783a4a: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783a4d: mov al, 2
        R.m.w32(((R.ecx) | 0) >>> 0, 0x8f1950); // 783a4f: mov dword ptr [ecx], 0x8f1950
        pc = 0x7840b6; continue; // 783a55: jmp 0x7840b6
      case 0x783a5a:
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 783a5a: mov eax, dword ptr [eax + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 783a5d: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 783a63: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 783a66: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 783a69: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 783a6c: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783a6f: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 783a75: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 783a76: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783a7b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 783a7d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x783a9c; continue; } // 783a82: je 0x783a9c
        pc = 0x783a84; continue;
      case 0x783a84:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783a84: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783a87: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783a8d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783a90: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783a93: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783a95: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 783a97: lea eax, [edx + ecx*4]
        pc = 0x783a9e; continue; // 783a9a: jmp 0x783a9e
      case 0x783a9c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 783a9c: xor eax, eax
        pc = 0x783a9e; continue;
      case 0x783a9e:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 783a9e: cmp eax, ebx
        if (!R.zf) { pc = 0x783ae0; continue; } // 783aa0: jne 0x783ae0
        pc = 0x783aa2; continue;
      case 0x783aa2:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783aa2: mov eax, dword ptr [edi]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783aa4: mov eax, dword ptr [eax + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783aa7: test eax, eax
        if (R.zf) { pc = 0x783ae0; continue; } // 783aa9: je 0x783ae0
        pc = 0x783aab; continue;
      case 0x783aab:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 783aab: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 783aae: mov dword ptr [eax + 0xa], ecx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783ab1: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 783ab3: mov ecx, dword ptr [edx + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 783ab6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783abb: test eax, eax
        if (R.zf) { pc = 0x783ae0; continue; } // 783abd: je 0x783ae0
        pc = 0x783abf; continue;
      case 0x783abf:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 783abf: mov ebx, dword ptr [esp + 0x24]
        pc = 0x783ac3; continue;
      case 0x783ac3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 783ac3: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x783ad2; continue; } // 783ac5: jne 0x783ad2
        pc = 0x783ac7; continue;
      case 0x783ac7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783ac7: mov cl, byte ptr [eax + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 783aca: test cl, cl
        if (R.zf) { pc = 0x783b61; continue; } // 783acc: je 0x783b61
        pc = 0x783ad2; continue;
      case 0x783ad2:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783ad2: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783ad4: mov ecx, dword ptr [eax + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 783ad7: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783adc: test eax, eax
        if (!R.zf) { pc = 0x783ac3; continue; } // 783ade: jne 0x783ac3
        pc = 0x783ae0; continue;
      case 0x783ae0:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfa4, 32); // 783ae0: cmp dword ptr [esi], 0xfa4
        if (!R.zf) { pc = 0x783c25; continue; } // 783ae6: jne 0x783c25
        pc = 0x783aec; continue;
      case 0x783aec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783aec: mov al, byte ptr [esi + 0x1d]
        R.edi = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 783aef: mov edi, dword ptr [esi + 0x21]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783af2: mov cl, byte ptr [esi + 0x29]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 783af5: cmp al, 3
        if (!R.zf) { pc = 0x783b8a; continue; } // 783af7: jne 0x783b8a
        pc = 0x783afd; continue;
      case 0x783afd:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 783afd: cmp edi, -1
        if (R.zf) { pc = 0x783c25; continue; } // 783b00: je 0x783c25
        pc = 0x783b06; continue;
      case 0x783b06:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783b06: mov ecx, dword ptr [0xde1f54]
        R.ebx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 783b0c: mov ebx, dword ptr [esi + 0x25]
        R.push((R.edi >>> 0)); // 783b0f: push edi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783b10: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783b15: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783b17: test eax, eax
        if (R.zf) { pc = 0x783c01; continue; } // 783b19: je 0x783c01
        pc = 0x783b1f; continue;
      case 0x783b1f:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 783b1f: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x783c01; continue; } // 783b22: jne 0x783c01
        pc = 0x783b28; continue;
      case 0x783b28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783b28: mov al, byte ptr [eax + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 783b2b: cmp al, 7
        if (R.zf) { pc = 0x783b37; continue; } // 783b2d: je 0x783b37
        pc = 0x783b2f; continue;
      case 0x783b2f:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 783b2f: cmp al, 8
        if (!R.zf) { pc = 0x783c01; continue; } // 783b31: jne 0x783c01
        pc = 0x783b37; continue;
      case 0x783b37:
        R.ecx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783b37: mov ecx, dword ptr [esi + 0x19]
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 783b3a: mov eax, dword ptr [esi + 5]
        R.push((R.ecx >>> 0)); // 783b3d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783b3e: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 783b44: push eax
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 783b45: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783b4a: test eax, eax
        if (R.zf) { pc = 0x783c01; continue; } // 783b4c: je 0x783c01
        pc = 0x783b52; continue;
      case 0x783b52:
        R.sub(R.m.u8(((R.eax + 0x50) | 0) >>> 0), 0x3, 8); // 783b52: cmp byte ptr [eax + 0x50], 3
        if (!R.zf) { pc = 0x783c01; continue; } // 783b56: jne 0x783c01
        pc = 0x783b5c; continue;
      case 0x783b5c:
        pc = 0x7835c1; continue; // 783b5c: jmp 0x7835c1
      case 0x783b61:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783b61: mov ecx, dword ptr [esp + 0x284]
        R.push(0x9aff10); // 783b68: push 0x9aff10
        R.push((R.ecx >>> 0)); // 783b6d: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783b6e: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783b73: mov edx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783b7a: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783b7d: mov al, 2
        R.m.w32(((R.edx) | 0) >>> 0, 0x8f1950); // 783b7f: mov dword ptr [edx], 0x8f1950
        pc = 0x7840b6; continue; // 783b85: jmp 0x7840b6
      case 0x783b8a:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 783b8a: cmp al, 4
        if (!R.zf) { pc = 0x783c01; continue; } // 783b8c: jne 0x783c01
        pc = 0x783b8e; continue;
      case 0x783b8e:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 783b8e: cmp edi, -1
        if (R.zf) { pc = 0x783c25; continue; } // 783b91: je 0x783c25
        pc = 0x783b97; continue;
      case 0x783b97:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 783b97: test cl, cl
        if (!R.zf) { pc = 0x783c01; continue; } // 783b99: jne 0x783c01
        pc = 0x783b9b; continue;
      case 0x783b9b:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783b9b: mov ecx, dword ptr [0xde1f54]
        R.ebx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 783ba1: mov ebx, dword ptr [esi + 0x25]
        R.push((R.edi >>> 0)); // 783ba4: push edi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783ba5: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783baa: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783bac: test eax, eax
        if (R.zf) { pc = 0x783c01; continue; } // 783bae: je 0x783c01
        pc = 0x783bb0; continue;
      case 0x783bb0:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 783bb0: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x783c01; continue; } // 783bb3: jne 0x783c01
        pc = 0x783bb5; continue;
      case 0x783bb5:
        R.edx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783bb5: mov edx, dword ptr [esp + 0x280]
        R.ecx = (R.m.u32(((R.edx + 0x39) | 0) >>> 0)) | 0; // 783bbc: mov ecx, dword ptr [edx + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 783bbf: test ecx, ecx
        if (R.zf) { pc = 0x783c01; continue; } // 783bc1: je 0x783c01
        pc = 0x783bc3; continue;
      case 0x783bc3:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 783bc3: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783bc5: mov edx, dword ptr [esi + 0x19]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 783bc8: cmp ecx, edx
        if (!R.zf) { pc = 0x783c01; continue; } // 783bca: jne 0x783c01
        pc = 0x783bcc; continue;
      case 0x783bcc:
        R.sub(R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 0xf, 8); // 783bcc: cmp byte ptr [eax + 0x2c], 0xf
        if (!R.zf) { pc = 0x783c01; continue; } // 783bd0: jne 0x783c01
        pc = 0x783bd2; continue;
      case 0x783bd2:
        R.sub(R.m.u8(((R.eax + 0x2e) | 0) >>> 0), 0x3, 8); // 783bd2: cmp byte ptr [eax + 0x2e], 3
        if (!R.cf) { pc = 0x783c01; continue; } // 783bd6: jae 0x783c01
        pc = 0x783bd8; continue;
      case 0x783bd8:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783bd8: mov edx, dword ptr [esp + 0x284]
        R.push(0xa6943c); // 783bdf: push 0xa6943c
        R.push((R.edx >>> 0)); // 783be4: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783be5: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783bea: mov eax, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783bf1: add esp, 8
        R.m.w32(((R.eax) | 0) >>> 0, 0x4e5770); // 783bf4: mov dword ptr [eax], 0x4e5770
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 783bfa: mov al, 1
        pc = 0x7840b6; continue; // 783bfc: jmp 0x7840b6
      case 0x783c01:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 783c01: cmp edi, -1
        if (R.zf) { pc = 0x783c25; continue; } // 783c04: je 0x783c25
        pc = 0x783c06; continue;
      case 0x783c06:
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 783c06: mov ecx, dword ptr [esi + 0xd6]
        R.edx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783c0c: mov edx, dword ptr [esp + 0x280]
        R.push((R.esi >>> 0)); // 783c13: push esi
        R.push(0xffffffff); // 783c14: push -1
        R.push(0x7); // 783c16: push 7
        R.push((R.ecx >>> 0)); // 783c18: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 783c19: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 783c1f: push edx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 783c20: call 0x786d30
        pc = 0x783c25; continue;
      case 0x783c25:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 783c25: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfa5, 32); // 783c27: cmp eax, 0xfa5
        if (!R.zf) { pc = 0x783d43; continue; } // 783c2c: jne 0x783d43
        pc = 0x783c32; continue;
      case 0x783c32:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783c32: mov eax, dword ptr [esp + 0x280]
        R.ecx = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 783c39: mov ecx, dword ptr [esi + 0x1d]
        R.ebx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 783c3c: mov ebx, dword ptr [esi + 0x21]
        R.ebp = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 783c3f: mov ebp, dword ptr [eax + 0x39]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783c42: mov al, byte ptr [esi + 0x29]
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 783c45: cmp al, 0xe
        if (R.zf) { pc = 0x7840b4; continue; } // 783c47: je 0x7840b4
        pc = 0x783c4d; continue;
      case 0x783c4d:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 783c4d: cmp al, 0xd
        if (R.zf) { pc = 0x7840b4; continue; } // 783c4f: je 0x7840b4
        pc = 0x783c55; continue;
      case 0x783c55:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 783c55: cmp al, 0xc
        if (R.zf) { pc = 0x7840b4; continue; } // 783c57: je 0x7840b4
        pc = 0x783c5d; continue;
      case 0x783c5d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 783c5d: cmp al, 3
        if (R.zf) { pc = 0x7840b4; continue; } // 783c5f: je 0x7840b4
        pc = 0x783c65; continue;
      case 0x783c65:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 783c65: cmp al, 2
        if (R.zf) { pc = 0x7840b4; continue; } // 783c67: je 0x7840b4
        pc = 0x783c6d; continue;
      case 0x783c6d:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 783c6d: cmp al, 0x10
        if (R.zf) { pc = 0x7840b4; continue; } // 783c6f: je 0x7840b4
        pc = 0x783c75; continue;
      case 0x783c75:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 783c75: cmp al, 0x12
        if (R.zf) { pc = 0x7840b4; continue; } // 783c77: je 0x7840b4
        pc = 0x783c7d; continue;
      case 0x783c7d:
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 783c7d: cmp al, 0x11
        if (R.zf) { pc = 0x7840b4; continue; } // 783c7f: je 0x7840b4
        pc = 0x783c85; continue;
      case 0x783c85:
        R.push((R.ecx >>> 0)); // 783c85: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783c86: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783c8c: call 0x8c61e0
        R.edi = ((R.eax >>> 0)) | 0; // 783c91: mov edi, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783c93: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783c95: test eax, eax
        if (R.zf) { pc = 0x783d4e; continue; } // 783c97: je 0x783d4e
        pc = 0x783c9d; continue;
      case 0x783c9d:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 783c9d: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x783d4e; continue; } // 783ca0: jne 0x783d4e
        pc = 0x783ca6; continue;
      case 0x783ca6:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 783ca6: test ebp, ebp
        if (R.zf) { pc = 0x783cbf; continue; } // 783ca8: je 0x783cbf
        pc = 0x783caa; continue;
      case 0x783caa:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 783caa: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 783cad: mov edx, dword ptr [eax + 8]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 783cb0: cmp ecx, edx
        if (!R.zf) { pc = 0x783cbf; continue; } // 783cb2: jne 0x783cbf
        pc = 0x783cb4; continue;
      case 0x783cb4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783cb4: mov al, byte ptr [eax + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 783cb7: cmp al, 0xb
        if (R.zf) { pc = 0x783d1a; continue; } // 783cb9: je 0x783d1a
        pc = 0x783cbb; continue;
      case 0x783cbb:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 783cbb: cmp al, 0xc
        pc = 0x783d18; continue; // 783cbd: jmp 0x783d18
      case 0x783cbf:
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 783cbf: mov eax, dword ptr [eax + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 783cc2: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 783cc5: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 783cc8: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 783ccb: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 783cd0: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 783cd3: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783cd4: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 783cda: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783cdf: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 783ce1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x783d00; continue; } // 783ce6: je 0x783d00
        pc = 0x783ce8; continue;
      case 0x783ce8:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783ce8: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783ceb: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 783cf1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 783cf4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783cf7: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783cf9: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 783cfb: lea eax, [ecx + edx*4]
        pc = 0x783d02; continue; // 783cfe: jmp 0x783d02
      case 0x783d00:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 783d00: xor eax, eax
        pc = 0x783d02; continue;
      case 0x783d02:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 783d02: cmp eax, ebp
        if (!R.zf) { pc = 0x783d4e; continue; } // 783d04: jne 0x783d4e
        pc = 0x783d06; continue;
      case 0x783d06:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783d06: mov eax, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783d08: mov cl, byte ptr [eax + 0x2f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 783d0b: test cl, cl
        if (!R.zf) { pc = 0x783d4e; continue; } // 783d0d: jne 0x783d4e
        pc = 0x783d0f; continue;
      case 0x783d0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783d0f: mov al, byte ptr [eax + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 783d12: cmp al, 0xb
        if (R.zf) { pc = 0x783d1a; continue; } // 783d14: je 0x783d1a
        pc = 0x783d16; continue;
      case 0x783d16:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 783d16: cmp al, 0xd
        pc = 0x783d18; continue;
      case 0x783d18:
        if (!R.zf) { pc = 0x783d4e; continue; } // 783d18: jne 0x783d4e
        pc = 0x783d1a; continue;
      case 0x783d1a:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783d1a: mov edx, dword ptr [esp + 0x284]
        R.push(0x98a198); // 783d21: push 0x98a198
        R.push((R.edx >>> 0)); // 783d26: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783d27: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783d2c: mov eax, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783d33: add esp, 8
        R.m.w32(((R.eax) | 0) >>> 0, 0x8f2d20); // 783d36: mov dword ptr [eax], 0x8f2d20
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783d3c: mov al, 2
        pc = 0x7840b6; continue; // 783d3e: jmp 0x7840b6
      case 0x783d43:
        R.sub((R.eax >>> 0), 0xfa8, 32); // 783d43: cmp eax, 0xfa8
        if (R.zf) { pc = 0x7840b4; continue; } // 783d48: je 0x7840b4
        pc = 0x783d4e; continue;
      case 0x783d4e:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 783d4e: mov edx, dword ptr [esi]
        R.sub((R.edx >>> 0), 0xfab, 32); // 783d50: cmp edx, 0xfab
        if (!R.zf) { pc = 0x783da4; continue; } // 783d56: jne 0x783da4
        pc = 0x783d58; continue;
      case 0x783d58:
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783d58: mov eax, dword ptr [esp + 0x280]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783d5f: mov cl, byte ptr [esi + 0x21]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 783d62: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783d65: test eax, eax
        if (R.zf) { pc = 0x783da4; continue; } // 783d67: je 0x783da4
        pc = 0x783d69; continue;
      case 0x783d69:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783d69: mov eax, dword ptr [eax]
        R.edi = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 783d6b: mov edi, dword ptr [esi + 5]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 783d6e: cmp eax, edi
        if (R.zf) { pc = 0x783d77; continue; } // 783d70: je 0x783d77
        pc = 0x783d72; continue;
      case 0x783d72:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0x9) | 0) >>> 0), 32); // 783d72: cmp eax, dword ptr [esi + 9]
        if (!R.zf) { pc = 0x783da4; continue; } // 783d75: jne 0x783da4
        pc = 0x783d77; continue;
      case 0x783d77:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 783d77: test cl, cl
        if (!R.zf) { pc = 0x783da4; continue; } // 783d79: jne 0x783da4
        pc = 0x783d7b; continue;
      case 0x783d7b:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783d7b: mov ecx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 783d82: push 0xa69488
        R.push((R.ecx >>> 0)); // 783d87: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783d88: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783d8d: mov edx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783d94: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783d97: mov al, 2
        R.m.w32(((R.edx) | 0) >>> 0, 0x8f1a60); // 783d99: mov dword ptr [edx], 0x8f1a60
        pc = 0x7840b6; continue; // 783d9f: jmp 0x7840b6
      case 0x783da4:
        R.sub((R.edx >>> 0), 0xfb4, 32); // 783da4: cmp edx, 0xfb4
        if (!R.zf) { pc = 0x783eed; continue; } // 783daa: jne 0x783eed
        pc = 0x783db0; continue;
      case 0x783db0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783db0: mov al, byte ptr [esi + 0x2d]
        R.ecx = (R.m.u32(((R.esi + 0x35) | 0) >>> 0)) | 0; // 783db3: mov ecx, dword ptr [esi + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783db6: mov dl, byte ptr [esi + 0x39]
        R.edi = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 783db9: mov edi, dword ptr [esi + 5]
        R.ebp = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783dbc: mov ebp, dword ptr [esi + 0x19]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 783dbf: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 783dc3: mov eax, dword ptr [esi + 0x31]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 783dc6: mov dword ptr [esp + 0x14], ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783dca: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 783dd0: push eax
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 783dd1: mov byte ptr [esp + 0x15], dl
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783dd5: call 0x8c61e0
        R.ebx = ((R.eax >>> 0)) | 0; // 783dda: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 783ddc: test ebx, ebx
        if (R.zf) { pc = 0x7840b4; continue; } // 783dde: je 0x7840b4
        pc = 0x783de4; continue;
      case 0x783de4:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 783de4: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783de6: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783de8: je 0x7840b4
        pc = 0x783dee; continue;
      case 0x783dee:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 783dee: mov eax, dword ptr [eax + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783df1: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783df7: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783df9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783dfc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783dff: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 783e01: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783e04: mov ecx, dword ptr [esp + 0x280]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x39) | 0) >>> 0), 32); // 783e0b: cmp eax, dword ptr [ecx + 0x39]
        if (!R.zf) { pc = 0x7840b4; continue; } // 783e0e: jne 0x7840b4
        pc = 0x783e14; continue;
      case 0x783e14:
        R.edx = (((R.edi + R.edi * 4) | 0)) | 0; // 783e14: lea edx, [edi + edi*4]
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 783e17: lea eax, [edi + edx*2]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 783e1a: lea edi, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 783e1d: mov eax, dword ptr [0xae23bc]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 783e22: shl edi, 1
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 783e24: lea ecx, [edi + eax]
        R.push((R.ecx >>> 0)); // 783e27: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783e28: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 783e2e: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783e33: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 783e35: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783e3a: je 0x7840b4
        pc = 0x783e40; continue;
      case 0x783e40:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783e40: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783e43: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783e49: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 783e4b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 783e4e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783e51: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 783e53: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783e56: test eax, eax
        if (R.zf) { pc = 0x7840b4; continue; } // 783e58: je 0x7840b4
        pc = 0x783e5e; continue;
      case 0x783e5e:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 783e5e: mov edx, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 783e64: mov ecx, dword ptr [0xae1050]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 783e6a: add edi, edx
        R.push((R.edi >>> 0)); // 783e6c: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 783e6d: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783e72: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 783e74: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x783e93; continue; } // 783e79: je 0x783e93
        pc = 0x783e7b; continue;
      case 0x783e7b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 783e7b: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783e7e: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 783e84: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783e87: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 783e8a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 783e8c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 783e8e: lea eax, [edx + ecx*4]
        pc = 0x783e95; continue; // 783e91: jmp 0x783e95
      case 0x783e93:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 783e93: xor eax, eax
        pc = 0x783e95; continue;
      case 0x783e95:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 783e95: cmp dword ptr [eax], ebp
        if (!R.zf) { pc = 0x7840b4; continue; } // 783e97: jne 0x7840b4
        pc = 0x783e9d; continue;
      case 0x783e9d:
        R.ebx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 783e9d: mov ebx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 783e9f: mov eax, dword ptr [esp + 0x14]
        R.sub(R.m.u32(((R.ebx + 0x24) | 0) >>> 0), (R.eax >>> 0), 32); // 783ea3: cmp dword ptr [ebx + 0x24], eax
        if (!R.zf) { pc = 0x783eed; continue; } // 783ea6: jne 0x783eed
        pc = 0x783ea8; continue;
      case 0x783ea8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783ea8: mov al, byte ptr [ebx + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783eab: test al, al
        if (!R.zf) { pc = 0x783eed; continue; } // 783ead: jne 0x783eed
        pc = 0x783eaf; continue;
      case 0x783eaf:
        R.sub(R.m.u8(((R.ebx + 0x2c) | 0) >>> 0), 0x1, 8); // 783eaf: cmp byte ptr [ebx + 0x2c], 1
        if (!R.zf) { pc = 0x783eed; continue; } // 783eb3: jne 0x783eed
        pc = 0x783eb5; continue;
      case 0x783eb5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783eb5: mov al, byte ptr [esp + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 783eb9: test al, al
        if (!R.zf) { pc = 0x783eed; continue; } // 783ebb: jne 0x783eed
        pc = 0x783ebd; continue;
      case 0x783ebd:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x1, 8); // 783ebd: cmp byte ptr [esp + 0x13], 1
        if (!R.zf) { pc = 0x783eed; continue; } // 783ec2: jne 0x783eed
        pc = 0x783ec4; continue;
      case 0x783ec4:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783ec4: mov ecx, dword ptr [esp + 0x284]
        R.push(0xa69424); // 783ecb: push 0xa69424
        R.push((R.ecx >>> 0)); // 783ed0: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783ed1: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783ed6: mov edx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783edd: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783ee0: mov al, 2
        R.m.w32(((R.edx) | 0) >>> 0, 0x8f1b40); // 783ee2: mov dword ptr [edx], 0x8f1b40
        pc = 0x7840b6; continue; // 783ee8: jmp 0x7840b6
      case 0x783eed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 783eed: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfb5, 32); // 783eef: cmp eax, 0xfb5
        if (!R.zf) { pc = 0x783f6b; continue; } // 783ef4: jne 0x783f6b
        pc = 0x783ef6; continue;
      case 0x783ef6:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 783ef6: mov eax, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783ef9: mov ecx, dword ptr [0xde1f54]
        R.edi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 783eff: mov edi, dword ptr [esi + 0x19]
        R.ebx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 783f02: mov ebx, dword ptr [esi + 0x21]
        R.push((R.eax >>> 0)); // 783f05: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783f06: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783f0b: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783f0d: test eax, eax
        if (R.zf) { pc = 0x783f76; continue; } // 783f0f: je 0x783f76
        pc = 0x783f11; continue;
      case 0x783f11:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 783f11: cmp edi, -1
        if (R.zf) { pc = 0x783f76; continue; } // 783f14: je 0x783f76
        pc = 0x783f16; continue;
      case 0x783f16:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 783f16: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 783f1c: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 783f1f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 783f22: add ecx, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 783f24: add edx, edi
        R.edi = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 783f26: mov edi, dword ptr [esp + 0x280]
        R.sub(R.m.u32(((R.edx + R.ecx * 4 + 0xcf) | 0) >>> 0), (R.edi >>> 0), 32); // 783f2d: cmp dword ptr [edx + ecx*4 + 0xcf], edi
        if (!R.zf) { pc = 0x783f76; continue; } // 783f34: jne 0x783f76
        pc = 0x783f36; continue;
      case 0x783f36:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 783f36: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x783f76; continue; } // 783f39: jne 0x783f76
        pc = 0x783f3b; continue;
      case 0x783f3b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 783f3b: mov cl, byte ptr [eax + 0x2c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 783f3e: test cl, cl
        if (!R.zf) { pc = 0x783f76; continue; } // 783f40: jne 0x783f76
        pc = 0x783f42; continue;
      case 0x783f42:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783f42: mov eax, dword ptr [esp + 0x284]
        R.push(0xa69488); // 783f49: push 0xa69488
        R.push((R.eax >>> 0)); // 783f4e: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783f4f: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783f54: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783f5b: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783f5e: mov al, 2
        R.m.w32(((R.ecx) | 0) >>> 0, 0x8f1c30); // 783f60: mov dword ptr [ecx], 0x8f1c30
        pc = 0x7840b6; continue; // 783f66: jmp 0x7840b6
      case 0x783f6b:
        R.sub((R.eax >>> 0), 0xfb6, 32); // 783f6b: cmp eax, 0xfb6
        if (R.zf) { pc = 0x7840b4; continue; } // 783f70: je 0x7840b4
        pc = 0x783f76; continue;
      case 0x783f76:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfc0, 32); // 783f76: cmp dword ptr [esi], 0xfc0
        if (!R.zf) { pc = 0x783fec; continue; } // 783f7c: jne 0x783fec
        pc = 0x783f7e; continue;
      case 0x783f7e:
        R.eax = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 783f7e: mov eax, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783f81: mov ecx, dword ptr [0xde1f54]
        R.ebx = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 783f87: mov ebx, dword ptr [esi + 0x21]
        R.ebp = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 783f8a: mov ebp, dword ptr [esi + 0x29]
        R.push((R.eax >>> 0)); // 783f8d: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 783f8e: call 0x8c61e0
        R.edi = ((R.eax >>> 0)) | 0; // 783f93: mov edi, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783f95: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 783f97: test eax, eax
        if (R.zf) { pc = 0x783fec; continue; } // 783f99: je 0x783fec
        pc = 0x783f9b; continue;
      case 0x783f9b:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 783f9b: cmp dword ptr [eax + 0x24], ebx
        if (!R.zf) { pc = 0x783fec; continue; } // 783f9e: jne 0x783fec
        pc = 0x783fa0; continue;
      case 0x783fa0:
        R.eax = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 783fa0: mov eax, dword ptr [eax + 0x28]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 783fa3: cmp eax, -1
        if (R.zf) { pc = 0x783fec; continue; } // 783fa6: je 0x783fec
        pc = 0x783fa8; continue;
      case 0x783fa8:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 783fa8: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 783fae: push eax
        R.call(0x8c6200, { n: 1, thisEcx: true, calleeClean: true }); // 783faf: call 0x8c6200
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 783fb4: mov edx, dword ptr [eax]
        R.sub((R.ebp >>> 0), R.m.u32(((R.edx + 0x24) | 0) >>> 0), 32); // 783fb6: cmp ebp, dword ptr [edx + 0x24]
        if (!R.zf) { pc = 0x783fec; continue; } // 783fb9: jne 0x783fec
        pc = 0x783fbb; continue;
      case 0x783fbb:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 783fbb: mov eax, dword ptr [edi]
        R.sub(R.m.u8(((R.eax + 0x2c) | 0) >>> 0), 0x1, 8); // 783fbd: cmp byte ptr [eax + 0x2c], 1
        if (!R.zf) { pc = 0x783fec; continue; } // 783fc1: jne 0x783fec
        pc = 0x783fc3; continue;
      case 0x783fc3:
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783fc3: mov ecx, dword ptr [esp + 0x284]
        R.push(0xa69488); // 783fca: push 0xa69488
        R.push((R.ecx >>> 0)); // 783fcf: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 783fd0: call 0x66f4e0
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 783fd5: mov edx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 783fdc: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 783fdf: mov al, 2
        R.m.w32(((R.edx) | 0) >>> 0, 0x8f93b0); // 783fe1: mov dword ptr [edx], 0x8f93b0
        pc = 0x7840b6; continue; // 783fe7: jmp 0x7840b6
      case 0x783fec:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfc1, 32); // 783fec: cmp dword ptr [esi], 0xfc1
        if (!R.zf) { pc = 0x7840b4; continue; } // 783ff2: jne 0x7840b4
        pc = 0x783ff8; continue;
      case 0x783ff8:
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 783ff8: mov eax, dword ptr [esp + 0x284]
        R.push(0xa6941c); // 783fff: push 0xa6941c
        R.push((R.eax >>> 0)); // 784004: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 784005: call 0x66f4e0
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 78400a: mov ecx, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 784011: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784014: mov al, 1
        R.m.w32(((R.ecx) | 0) >>> 0, 0x77b700); // 784016: mov dword ptr [ecx], 0x77b700
        pc = 0x7840b6; continue; // 78401c: jmp 0x7840b6
      case 0x784021:
        R.ecx = ((R.esi >>> 0)) | 0; // 784021: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 784023: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 784028: cmp al, 1
        if (!R.zf) { pc = 0x7840b4; continue; } // 78402a: jne 0x7840b4
        pc = 0x784030; continue;
      case 0x784030:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x1388, 32); // 784030: cmp dword ptr [esi], 0x1388
        if (!R.zf) { pc = 0x7840b4; continue; } // 784036: jne 0x7840b4
        pc = 0x784038; continue;
      case 0x784038:
        R.edx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 784038: mov edx, dword ptr [esp + 0x284]
        R.push(0xa69414); // 78403f: push 0xa69414
        R.push((R.edx >>> 0)); // 784044: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 784045: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 78404a: add esp, 8
        R.m.w32(((R.ebp) | 0) >>> 0, 0x789860); // 78404d: mov dword ptr [ebp], 0x789860
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 784054: mov al, 1
        pc = 0x7840b6; continue; // 784056: jmp 0x7840b6
      case 0x784058:
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 784058: lea eax, [esp + 0x170]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 78405f: lea ecx, [esp + 0x70]
        R.push((R.eax >>> 0)); // 784063: push eax
        R.push((R.ecx >>> 0)); // 784064: push ecx
        R.push((R.ebx >>> 0)); // 784065: push ebx
        R.push((R.ebx >>> 0)); // 784066: push ebx
        R.push(0xa693ec); // 784067: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78406c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 784071: add esp, 0x14
        R.edx = (((R.esp + 0x170) | 0)) | 0; // 784074: lea edx, [esp + 0x170]
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 78407b: lea eax, [esp + 0x70]
        R.push(0x1243); // 78407f: push 0x1243
        R.push((R.edx >>> 0)); // 784084: push edx
        pc = 0x784085; continue;
      case 0x784085:
        R.push((R.eax >>> 0)); // 784085: push eax
        pc = 0x784086; continue;
      case 0x784086:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 784086: call 0x90d130
        R.push((R.eax >>> 0)); // 78408b: push eax
        R.push(0x9870e8); // 78408c: push 0x9870e8
        R.push(0xae24d0); // 784091: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 784096: call 0x944c9f
        R.push((R.ebx >>> 0)); // 78409b: push ebx
        R.push(0xae24d0); // 78409c: push 0xae24d0
        R.push(0x9870e0); // 7840a1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7840a6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7840ab: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7840ae: mov dword ptr [0xb67a34], ebx
        pc = 0x7840b4; continue;
      case 0x7840b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7840b4: xor al, al
        pc = 0x7840b6; continue;
      case 0x7840b6:
        R.ecx = (R.m.u32(((R.esp + 0x270) | 0) >>> 0)) | 0; // 7840b6: mov ecx, dword ptr [esp + 0x270]
        R.edi = (R.pop()) | 0; // 7840bd: pop edi
        R.esi = (R.pop()) | 0; // 7840be: pop esi
        R.ebp = (R.pop()) | 0; // 7840bf: pop ebp
        R.ebx = (R.pop()) | 0; // 7840c0: pop ebx
        /* fs */ // 7840c1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 7840c8: add esp, 0x26c
        return R.ret(4); // 7840ce: ret 0x10
      default: throw new Error(`f_782b70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
