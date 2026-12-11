// 0x7779e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5fa7d0=3tc, 68d080=167t, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 786640=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7779e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7779e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7779e0:
        R.push(0xffffffff); // 7779e0: push -1
        R.push(0x95dfbb); // 7779e2: push 0x95dfbb
        R.eax = (0) | 0; // 7779e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7779ed: push eax
        /* fs */ // 7779ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x290, 32)) | 0; // 7779f5: sub esp, 0x290
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7779fb: mov ax, word ptr [ecx + 0x28]
        R.push((R.ebp >>> 0)); // 7779ff: push ebp
        R.ebp = (((R.ecx + 0x28) | 0)) | 0; // 777a00: lea ebp, [ecx + 0x28]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 777a03: test ax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 777a06: mov dword ptr [esp + 0x1c], ebp
        if (R.zf) { pc = 0x777c87; continue; } // 777a0a: je 0x777c87
        pc = 0x777a10; continue;
      case 0x777a10:
        R.push((R.ebx >>> 0)); // 777a10: push ebx
        R.push((R.esi >>> 0)); // 777a11: push esi
        R.push((R.edi >>> 0)); // 777a12: push edi
        R.push(0x0); // 777a13: push 0
        R.push(0x2c); // 777a15: push 0x2c
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777a17: lea ecx, [esp + 0x38]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 777a1b: call 0x77bbe0
        R.m.w32(((R.esp + 0x2a8) | 0) >>> 0, 0x0); // 777a20: mov dword ptr [esp + 0x2a8], 0
        pc = 0x777a2b; continue;
      case 0x777a2b:
        R.eax = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 777a2b: mov eax, dword ptr [ebp + 2]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 777a2e: xor edi, edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 777a30: mov ecx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 777a32: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 777a36: mov dword ptr [ebp + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 777a39: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 777a3e: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 777a40: test esi, esi
        if (R.zf) { pc = 0x777c7d; continue; } // 777a42: je 0x777c7d
        pc = 0x777a48; continue;
      case 0x777a48:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 777a48: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x777a89; continue; } // 777a4b: je 0x777a89
        pc = 0x777a4d; continue;
      case 0x777a4d:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 777a4d: test edi, edi
        if (!R.zf) { pc = 0x777a66; continue; } // 777a4f: jne 0x777a66
        pc = 0x777a51; continue;
      case 0x777a51:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 777a51: mov edi, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777a54: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 777a56: push ecx
        R.push(0x0); // 777a57: push 0
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777a59: lea ecx, [esp + 0x38]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777a5d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777a62: xor al, al
        pc = 0x777a6f; continue; // 777a64: jmp 0x777a6f
      case 0x777a66:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 777a66: cmp dword ptr [esi + 4], edi
        if (!R.zf) { pc = 0x777a89; continue; } // 777a69: jne 0x777a89
        pc = 0x777a6b; continue;
      case 0x777a6b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777a6b: mov al, byte ptr [esp + 0x11]
        pc = 0x777a6f; continue;
      case 0x777a6f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 777a6f: mov edx, dword ptr [esi]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777a71: movsx ecx, al
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 777a74: mov edx, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777a76: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0x110) | 0) >>> 0, (R.edx >>> 0)); // 777a78: mov dword ptr [esp + ecx*4 + 0x110], edx
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 777a7f: mov byte ptr [esp + 0x11], al
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 777a83: mov dword ptr [esi], 0
        pc = 0x777a89; continue;
      case 0x777a89:
        R.ecx = ((R.ebp >>> 0)) | 0; // 777a89: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 777a8b: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 777a90: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 777a92: test esi, esi
        if (!R.zf) { pc = 0x777a48; continue; } // 777a94: jne 0x777a48
        pc = 0x777a96; continue;
      case 0x777a96:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 777a96: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 777a98: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x777c7d; continue; } // 777a9c: je 0x777c7d
        pc = 0x777aa2; continue;
      case 0x777aa2:
        R.esi = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 777aa2: movsx esi, byte ptr [esp + 0x11]
        R.push((R.esi >>> 0)); // 777aa7: push esi
        R.push(0x1); // 777aa8: push 1
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777aaa: lea ecx, [esp + 0x38]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777aae: call 0x785790
        R.push(0x4); // 777ab3: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 777ab5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 777aba: add esp, 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777abd: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 777ac1: push eax
        R.push(0x2); // 777ac2: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777ac4: call 0x785790
        R.push(0x2); // 777ac9: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 777acb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 777ad0: add esp, 4
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777ad3: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 777ad7: push eax
        R.push(0x3); // 777ad8: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777ada: call 0x785790
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 777adf: lea eax, [esp + 0x1c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 777ae3: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 777aeb: mov dword ptr [esp + 0x1c], 0xffffffff
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777af3: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 777af5: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 777af9: push eax
        R.push((R.ecx >>> 0)); // 777afa: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 777afb: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 777b01: push edx
        R.call(0x5fa7d0, { n: 3, thisEcx: true, calleeClean: true }); // 777b02: call 0x5fa7d0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 777b07: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777b0b: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 777b0f: push eax
        R.push(0x4); // 777b10: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777b12: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 777b17: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 777b1b: push ecx
        R.push(0x5); // 777b1c: push 5
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777b1e: lea ecx, [esp + 0x38]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777b22: call 0x785790
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777b27: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 777b29: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 777b2e: mov ecx, dword ptr [eax + edx*4]
        R.edx = (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 777b31: movsx edx, word ptr [ecx + 0x40]
        R.push((R.edx >>> 0)); // 777b35: push edx
        R.push(0x6); // 777b36: push 6
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777b38: lea ecx, [esp + 0x38]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777b3c: call 0x785790
        R.ebx = (((R.esi + -0x2) | 0)) | 0; // 777b41: lea ebx, [esi - 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777b44: xor cl, cl
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 777b46: test ebx, ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 777b48: mov dword ptr [esp + 0x2c], ebx
        if (R.cLE) { pc = 0x777bfe; continue; } // 777b4c: jle 0x777bfe
        pc = 0x777b52; continue;
      case 0x777b52:
        R.ebp = (((R.esi + -0x1) | 0)) | 0; // 777b52: lea ebp, [esi - 1]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 777b55: mov esi, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 777b5b: mov dword ptr [esp + 0x24], ebp
        pc = 0x777b5f; continue;
      case 0x777b5f:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 777b5f: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777b61: inc dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777b63: movsx eax, dl
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 777b66: cmp eax, ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 777b68: mov byte ptr [esp + 0x13], dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 777b6c: mov byte ptr [esp + 0x12], dl
        if (!R.cL) { pc = 0x777bed; continue; } // 777b70: jge 0x777bed
        pc = 0x777b72; continue;
      case 0x777b72:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777b72: movsx ecx, cl
        R.edx = (((R.esp + R.ecx * 4 + 0x110) | 0)) | 0; // 777b75: lea edx, [esp + ecx*4 + 0x110]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 777b7c: mov dword ptr [esp + 0x14], edx
        pc = 0x777b88; continue; // 777b80: jmp 0x777b88
      case 0x777b82:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 777b82: mov esi, dword ptr [0xae23b4]
        pc = 0x777b88; continue;
      case 0x777b88:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 777b88: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.esp + R.eax * 4 + 0x110) | 0)) | 0; // 777b8c: lea edx, [esp + eax*4 + 0x110]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 777b93: mov ecx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 777b95: mov eax, dword ptr [edx]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 777b97: lea edi, [ecx + ecx*8]
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 777b9a: lea ebp, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 777b9d: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 777ba0: add edi, ecx
        R.ebx = (((R.esi + R.ecx) | 0)) | 0; // 777ba2: lea ebx, [esi + ecx]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 777ba5: shl ebp, 4
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777ba8: mov di, word ptr [ebx + edi*4 + 0x80]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 777bb0: add ebp, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 777bb2: add esi, eax
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0x80) | 0) >>> 0), 16); // 777bb4: cmp di, word ptr [esi + ebp*4 + 0x80]
        if (!R.cL) { pc = 0x777bc6; continue; } // 777bbc: jge 0x777bc6
        pc = 0x777bbe; continue;
      case 0x777bbe:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 777bbe: mov esi, dword ptr [esp + 0x14]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 777bc2: mov dword ptr [esi], eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 777bc4: mov dword ptr [edx], ecx
        pc = 0x777bc6; continue;
      case 0x777bc6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777bc6: mov al, byte ptr [esp + 0x12]
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 777bca: mov ebp, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777bce: inc al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 777bd0: mov byte ptr [esp + 0x12], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777bd4: movsx eax, al
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 777bd7: cmp eax, ebp
        if (R.cL) { pc = 0x777b82; continue; } // 777bd9: jl 0x777b82
        pc = 0x777bdb; continue;
      case 0x777bdb:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 777bdb: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 777bdf: mov esi, dword ptr [0xae23b4]
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 777be5: mov ebx, dword ptr [esp + 0x2c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777be9: mov dl, byte ptr [esp + 0x13]
        pc = 0x777bed; continue;
      case 0x777bed:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 777bed: mov cl, dl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777bef: movsx edx, cl
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 777bf2: cmp edx, ebx
        if (R.cL) { pc = 0x777b5f; continue; } // 777bf4: jl 0x777b5f
        pc = 0x777bfa; continue;
      case 0x777bfa:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 777bfa: mov ebp, dword ptr [esp + 0x28]
        pc = 0x777bfe; continue;
      case 0x777bfe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777bfe: mov al, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777c02: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 777c04: test al, al
        if (R.cLE) { pc = 0x777c2e; continue; } // 777c06: jle 0x777c2e
        pc = 0x777c08; continue;
      case 0x777c08:
        R.esi = (((R.esp + 0x110) | 0)) | 0; // 777c08: lea esi, [esp + 0x110]
        pc = 0x777c0f; continue;
      case 0x777c0f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 777c0f: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 777c11: mov cl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 777c13: add cl, 7
        R.push((R.eax >>> 0)); // 777c16: push eax
        R.push((R.ecx >>> 0)); // 777c17: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 777c18: lea ecx, [esp + 0x38]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 777c1c: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777c21: mov al, byte ptr [esp + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777c25: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 777c27: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 777c2a: cmp bl, al
        if (R.cL) { pc = 0x777c0f; continue; } // 777c2c: jl 0x777c0f
        pc = 0x777c2e; continue;
      case 0x777c2e:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777c2e: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 777c30: mov eax, dword ptr [0x9cf7a4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 777c35: cmp edx, eax
        if (!R.zf) { pc = 0x777c68; continue; } // 777c37: jne 0x777c68
        pc = 0x777c39; continue;
      case 0x777c39:
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 777c39: mov ecx, dword ptr [0x9cfa10]
        R.eax = ((R.ecx >>> 0)) | 0; // 777c3f: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 777c41: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 777c44: add eax, ecx
        R.ecx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 777c46: mov ecx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 777c4c: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 777c4f: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 777c52: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 777c58: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 777c5c: push edx
        R.push((R.eax >>> 0)); // 777c5d: push eax
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 777c5e: call 0x786640
        pc = 0x777a2b; continue; // 777c63: jmp 0x777a2b
      case 0x777c68:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 777c68: lea ecx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 777c6c: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 777c6d: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 777c73: call 0x786780
        pc = 0x777a2b; continue; // 777c78: jmp 0x777a2b
      case 0x777c7d:
        R.ecx = ((R.ebp >>> 0)) | 0; // 777c7d: mov ecx, ebp
        R.call(0x68d080, { n: 167, thisEcx: true, calleeClean: false }); // 777c7f: call 0x68d080
        R.edi = (R.pop()) | 0; // 777c84: pop edi
        R.esi = (R.pop()) | 0; // 777c85: pop esi
        R.ebx = (R.pop()) | 0; // 777c86: pop ebx
        pc = 0x777c87; continue;
      case 0x777c87:
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 777c87: mov ecx, dword ptr [esp + 0x294]
        R.ebp = (R.pop()) | 0; // 777c8e: pop ebp
        /* fs */ // 777c8f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x29c, 32)) | 0; // 777c96: add esp, 0x29c
        return R.ret(0); // 777c9c: ret 
      default: throw new Error(`f_7779e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
