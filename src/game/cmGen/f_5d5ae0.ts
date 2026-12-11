// 0x5d5ae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 447880=1tc, 4b0700=1, 549f70=4tc, 54a110=0t, 54c5b0=2tc, 556210=1tc, 59cdd0=1tc, 5d6280=1, 66f4e0=2, 7c1350=1tc, 802f80=4tc, 84b940=1tc, 84be10=0t, 86d6e0=1tc, 944c94=1, 944cf1=1, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d5ae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d5ae0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d5ae0:
        R.eax = (0) | 0; // 5d5ae0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5d5ae6: push -1
        R.push(0x95a4ae); // 5d5ae8: push 0x95a4ae
        R.push((R.eax >>> 0)); // 5d5aed: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2c89) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5aee: mov al, byte ptr [0xae2c89]
        /* fs */ // 5d5af3: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x110, 32)) | 0; // 5d5afa: sub esp, 0x110
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 5d5b00: test al, 1
        if (!R.zf) { pc = 0x5d5b26; continue; } // 5d5b02: jne 0x5d5b26
        pc = 0x5d5b04; continue;
      case 0x5d5b04:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5d5b04: mov dl, al
        R.ecx = (0xae2c80) | 0; // 5d5b06: mov ecx, 0xae2c80
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 5d5b0b: or dl, 1
        R.m.w8(((0xae2c89) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5d5b0e: mov byte ptr [0xae2c89], dl
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5d5b14: call 0x54a110
        R.push(0x5d5f10); // 5d5b19: push 0x5d5f10
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 5d5b1e: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5b23: add esp, 4
        pc = 0x5d5b26; continue;
      case 0x5d5b26:
        R.push((R.ebx >>> 0)); // 5d5b26: push ebx
        R.push((R.ebp >>> 0)); // 5d5b27: push ebp
        R.push((R.esi >>> 0)); // 5d5b28: push esi
        R.push((R.edi >>> 0)); // 5d5b29: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5d5b2a: xor edi, edi
        R.esi = (0xb63d75) | 0; // 5d5b2c: mov esi, 0xb63d75
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5d5b31: mov dword ptr [esp + 0x10], edi
        pc = 0x5d5b35; continue;
      case 0x5d5b35:
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d5b35: movsx ecx, word ptr [0xae2c90]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d5b3c: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5b3e: mov ax, word ptr [esi]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d5b41: cmp ecx, eax
        if (!R.zf) { pc = 0x5d5b4a; continue; } // 5d5b43: jne 0x5d5b4a
        pc = 0x5d5b45; continue;
      case 0x5d5b45:
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 5d5b45: add edi, 2
        pc = 0x5d5b72; continue; // 5d5b48: jmp 0x5d5b72
      case 0x5d5b4a:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5d5b4a: lea edx, [esp + 0x1c]
        R.push(0x1); // 5d5b4e: push 1
        R.push((R.edx >>> 0)); // 5d5b50: push edx
        R.ecx = (0xae2c90) | 0; // 5d5b51: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d5b56: call 0x54c5b0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5b5b: mov ax, word ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d5b5e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5b60: mov cx, word ptr [esi]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5d5b63: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5d5b66: cmp edx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5d5b68: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d5b6b: test al, al
        if (R.zf) { pc = 0x5d5b72; continue; } // 5d5b6d: je 0x5d5b72
        pc = 0x5d5b6f; continue;
      case 0x5d5b6f:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5d5b6f: add edi, 4
        pc = 0x5d5b72; continue;
      case 0x5d5b72:
        R.esi = (R.add((R.esi >>> 0), 0x48, 32)) | 0; // 5d5b72: add esi, 0x48
        R.sub((R.esi >>> 0), 0xb6474d, 32); // 5d5b75: cmp esi, 0xb6474d
        if (R.cL) { pc = 0x5d5b35; continue; } // 5d5b7b: jl 0x5d5b35
        pc = 0x5d5b7d; continue;
      case 0x5d5b7d:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5d5b7d: xor ebp, ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5b7f: cmp edi, 0xa
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5d5b82: mov dword ptr [esp + 0x10], edi
        if (R.cL) { pc = 0x5d5bb6; continue; } // 5d5b86: jl 0x5d5bb6
        pc = 0x5d5b88; continue;
      case 0x5d5b88:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5b88: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5b8d: test eax, eax
        if (R.zf) { pc = 0x5d5bb6; continue; } // 5d5b8f: je 0x5d5bb6
        pc = 0x5d5b91; continue;
      case 0x5d5b91:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 5d5b91: lea eax, [esp + 0x58]
        R.push(0x9a820c); // 5d5b95: push 0x9a820c
        R.push((R.eax >>> 0)); // 5d5b9a: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5d5b9b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d5ba0: add esp, 8
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5d5ba3: lea ecx, [esp + 0x58]
        R.push(0xffffffff); // 5d5ba7: push -1
        R.push((R.edi >>> 0)); // 5d5ba9: push edi
        R.push((R.ebp >>> 0)); // 5d5baa: push ebp
        R.push((R.ecx >>> 0)); // 5d5bab: push ecx
        R.ecx = (0xb74450) | 0; // 5d5bac: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5bb1: call 0x802f80
        pc = 0x5d5bb6; continue;
      case 0x5d5bb6:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5d5bb6: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5d5bb8: mov dword ptr [esp + 0x14], ebx
        pc = 0x5d5bbc; continue;
      case 0x5d5bbc:
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d5bbc: movsx ecx, word ptr [0xae2c90]
        R.edx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 5d5bc3: lea edx, [ebx + ebx*8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d5bc6: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx * 8 + 0xb63d75) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5bc8: mov ax, word ptr [edx*8 + 0xb63d75]
        R.esi = (((R.edx * 8 + 0xb63d60) | 0)) | 0; // 5d5bd0: lea esi, [edx*8 + 0xb63d60]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5d5bd7: cmp ecx, eax
        if (!R.zf) { pc = 0x5d5e21; continue; } // 5d5bd9: jne 0x5d5e21
        pc = 0x5d5bdf; continue;
      case 0x5d5bdf:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5d5bdf: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5be1: test eax, eax
        if (R.zf) { pc = 0x5d5bef; continue; } // 5d5be3: je 0x5d5bef
        pc = 0x5d5be5; continue;
      case 0x5d5be5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5be5: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5d5beb: test cl, cl
        if (R.zf) { pc = 0x5d5c5b; continue; } // 5d5bed: je 0x5d5c5b
        pc = 0x5d5bef; continue;
      case 0x5d5bef:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5bef: mov cx, word ptr [esi + 0x35]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 5d5bf3: cmp cx, word ptr [0xae2c92]
        if (R.zf) { pc = 0x5d5c5b; continue; } // 5d5bfa: je 0x5d5c5b
        pc = 0x5d5bfc; continue;
      case 0x5d5bfc:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5d5bfc: movsx ax, byte ptr [esi + 0x1d]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x37) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5c01: mov dx, word ptr [esi + 0x37]
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x44) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5d5c05: add word ptr [esi + 0x44], ax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d5c09: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5c0b: mov al, byte ptr [esi + 0x34]
        R.push((R.edx >>> 0)); // 5d5c0e: push edx
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5d5c0f: mov word ptr [esi + 0x35], cx
        R.push((R.ecx >>> 0)); // 5d5c13: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5c14: mov cx, word ptr [esi + 0x32]
        R.push((R.eax >>> 0)); // 5d5c18: push eax
        R.push((R.ecx >>> 0)); // 5d5c19: push ecx
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5d5c1a: lea ecx, [esp + 0x38]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5d5c1e: call 0x549f70
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5d5c23: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 5d5c27: push eax
        R.push((R.edx >>> 0)); // 5d5c28: push edx
        R.ecx = (((R.esi + 0x2a) | 0)) | 0; // 5d5c29: lea ecx, [esi + 0x2a]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5d5c2c: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x46) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5c31: mov ax, word ptr [esi + 0x46]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5c35: mov cx, word ptr [esi + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5d5c39: mov dl, byte ptr [esi + 0x43]
        R.push((R.eax >>> 0)); // 5d5c3c: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5c3d: mov ax, word ptr [esi + 0x41]
        R.push((R.ecx >>> 0)); // 5d5c41: push ecx
        R.push((R.edx >>> 0)); // 5d5c42: push edx
        R.push((R.eax >>> 0)); // 5d5c43: push eax
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5d5c44: lea ecx, [esp + 0x50]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5d5c48: call 0x549f70
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5d5c4d: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 5d5c51: push eax
        R.push((R.ecx >>> 0)); // 5d5c52: push ecx
        R.ecx = (((R.esi + 0x39) | 0)) | 0; // 5d5c53: lea ecx, [esi + 0x39]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5d5c56: call 0x417c10
        pc = 0x5d5c5b; continue;
      case 0x5d5c5b:
        R.sub((R.ebx >>> 0), 0x3, 32); // 5d5c5b: cmp ebx, 3
        if (!R.zf) { pc = 0x5d5c85; continue; } // 5d5c5e: jne 0x5d5c85
        pc = 0x5d5c60; continue;
      case 0x5d5c60:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5d5c60: mov eax, dword ptr [0xae2364]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d5c65: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5c67: test eax, eax
        if (R.cLE) { pc = 0x5d5c85; continue; } // 5d5c69: jle 0x5d5c85
        pc = 0x5d5c6b; continue;
      case 0x5d5c6b:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5d5c6b: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.edx + 0x6d) | 0)) | 0; // 5d5c71: lea eax, [edx + 0x6d]
        pc = 0x5d5c74; continue;
      case 0x5d5c74:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 5d5c74: mov byte ptr [eax], 0
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5d5c77: mov edx, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 5d5c7d: add eax, 0x6e
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5d5c80: inc ecx
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5d5c81: cmp ecx, edx
        if (R.cL) { pc = 0x5d5c74; continue; } // 5d5c83: jl 0x5d5c74
        pc = 0x5d5c85; continue;
      case 0x5d5c85:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5c85: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5c86: cmp edi, 0xa
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5d5c89: mov dword ptr [esp + 0x18], ebp
        if (R.cL) { pc = 0x5d5cab; continue; } // 5d5c8d: jl 0x5d5cab
        pc = 0x5d5c8f; continue;
      case 0x5d5c8f:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5c8f: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5c94: test eax, eax
        if (R.zf) { pc = 0x5d5cab; continue; } // 5d5c96: je 0x5d5cab
        pc = 0x5d5c98; continue;
      case 0x5d5c98:
        R.push(0xffffffff); // 5d5c98: push -1
        R.push((R.edi >>> 0)); // 5d5c9a: push edi
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 5d5c9b: lea eax, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5c9f: push ebp
        R.push((R.eax >>> 0)); // 5d5ca0: push eax
        R.ecx = (0xb74450) | 0; // 5d5ca1: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5ca6: call 0x802f80
        pc = 0x5d5cab; continue;
      case 0x5d5cab:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5d5cab: mov eax, dword ptr [esi + 0xc]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5d5cae: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5cb0: test eax, eax
        if (R.cLE) { pc = 0x5d5dd4; continue; } // 5d5cb2: jle 0x5d5dd4
        pc = 0x5d5cb8; continue;
      case 0x5d5cb8:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5d5cb8: mov ecx, dword ptr [esi + 0x10]
        R.ebp = (R.m.u32(((R.ecx + R.ebx * 4) | 0) >>> 0)) | 0; // 5d5cbb: mov ebp, dword ptr [ecx + ebx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5d5cbe: test ebp, ebp
        if (R.zf) { pc = 0x5d5dc4; continue; } // 5d5cc0: je 0x5d5dc4
        pc = 0x5d5cc6; continue;
      case 0x5d5cc6:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d5cc6: mov edx, dword ptr [ebp]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5d5cc9: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0xc) | 0) >>> 0)); // 5d5ccb: call dword ptr [edx + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5d5cce: test al, al
        if (R.zf) { pc = 0x5d5dc4; continue; } // 5d5cd0: je 0x5d5dc4
        pc = 0x5d5cd6; continue;
      case 0x5d5cd6:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d5cd6: mov eax, dword ptr [ebp]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5d5cd9: mov ecx, ebp
        R.callInd(R.m.u32(((R.eax + 0x2c) | 0) >>> 0)); // 5d5cdb: call dword ptr [eax + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5cde: test eax, eax
        if (!R.zf) { pc = 0x5d5dc4; continue; } // 5d5ce0: jne 0x5d5dc4
        pc = 0x5d5ce6; continue;
      case 0x5d5ce6:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5d5ce6: mov ecx, dword ptr [ebp + 4]
        R.edi = ((R.ebp >>> 0)) | 0; // 5d5ce9: mov edi, ebp
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5d5ceb: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 5d5ced: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 5d5cee: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5cf3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5cf6: test eax, eax
        if (R.zf) { pc = 0x5d5d17; continue; } // 5d5cf8: je 0x5d5d17
        pc = 0x5d5cfa; continue;
      case 0x5d5cfa:
        R.push((R.edi >>> 0)); // 5d5cfa: push edi
        R.call(0x5d6280, { n: 1, thisEcx: false, calleeClean: false }); // 5d5cfb: call 0x5d6280
        R.edi = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 5d5d00: mov edi, dword ptr [edi + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5d03: add esp, 4
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5d5d06: cmp edi, -1
        if (R.zf) { pc = 0x5d5d17; continue; } // 5d5d09: je 0x5d5d17
        pc = 0x5d5d0b; continue;
      case 0x5d5d0b:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5d5d0b: mov eax, dword ptr [0xadadfc]
        R.edi = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5d5d10: mov edi, dword ptr [eax + edi*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d5d13: test edi, edi
        if (!R.zf) { pc = 0x5d5cfa; continue; } // 5d5d15: jne 0x5d5cfa
        pc = 0x5d5d17; continue;
      case 0x5d5d17:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5d5d17: mov edx, dword ptr [ebp]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5d5d1a: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x8) | 0) >>> 0)); // 5d5d1c: call dword ptr [edx + 8]
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5d5d1f: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 5d5d22: mov ecx, dword ptr [0xae28f0]
        R.push((R.eax >>> 0)); // 5d5d28: push eax
        R.call(0x556210, { n: 1, thisEcx: true, calleeClean: true }); // 5d5d29: call 0x556210
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5d5d2e: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5d5d33: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5d5d39: mov dword ptr [esp + 0x1c], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5d3d: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((0xae2c82) | 0) >>> 0), 16); // 5d5d42: cmp dx, word ptr [0xae2c82]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5d5d49: mov dword ptr [esp + 0x20], ecx
        if (!R.zf) { pc = 0x5d5d58; continue; } // 5d5d4d: jne 0x5d5d58
        pc = 0x5d5d4f; continue;
      case 0x5d5d4f:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c80) | 0) >>> 0), 16); // 5d5d4f: cmp ax, word ptr [0xae2c80]
        if (R.zf) { pc = 0x5d5dc0; continue; } // 5d5d56: je 0x5d5dc0
        pc = 0x5d5d58; continue;
      case 0x5d5d58:
        R.edi = (R.m.u32(((0xdd7ee4) | 0) >>> 0)) | 0; // 5d5d58: mov edi, dword ptr [0xdd7ee4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d5d5e: test edi, edi
        if (R.zf) { pc = 0x5d5d72; continue; } // 5d5d60: je 0x5d5d72
        pc = 0x5d5d62; continue;
      case 0x5d5d62:
        R.ecx = ((R.edi >>> 0)) | 0; // 5d5d62: mov ecx, edi
        R.call(0x84be10, { n: 0, thisEcx: true, calleeClean: false }); // 5d5d64: call 0x84be10
        R.push((R.edi >>> 0)); // 5d5d69: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5d5d6a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5d6f: add esp, 4
        pc = 0x5d5d72; continue;
      case 0x5d5d72:
        R.push(0x8); // 5d5d72: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5d5d74: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d5d79: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5d5d7c: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5d80: test eax, eax
        R.m.w32(((R.esp + 0x128) | 0) >>> 0, 0x0); // 5d5d82: mov dword ptr [esp + 0x128], 0
        if (R.zf) { pc = 0x5d5d9a; continue; } // 5d5d8d: je 0x5d5d9a
        pc = 0x5d5d8f; continue;
      case 0x5d5d8f:
        R.push(0x0); // 5d5d8f: push 0
        R.ecx = ((R.eax >>> 0)) | 0; // 5d5d91: mov ecx, eax
        R.call(0x84b940, { n: 1, thisEcx: true, calleeClean: true }); // 5d5d93: call 0x84b940
        pc = 0x5d5d9c; continue; // 5d5d98: jmp 0x5d5d9c
      case 0x5d5d9a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d5d9a: xor eax, eax
        pc = 0x5d5d9c; continue;
      case 0x5d5d9c:
        R.m.w32(((0xdd7ee4) | 0) >>> 0, (R.eax >>> 0)); // 5d5d9c: mov dword ptr [0xdd7ee4], eax
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5d5da1: lea eax, [esp + 0x38]
        R.push(0xae2c90); // 5d5da5: push 0xae2c90
        R.push((R.eax >>> 0)); // 5d5daa: push eax
        R.ecx = (0xae2c80) | 0; // 5d5dab: mov ecx, 0xae2c80
        R.m.w32(((R.esp + 0x130) | 0) >>> 0, 0xffffffff); // 5d5db0: mov dword ptr [esp + 0x130], 0xffffffff
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5d5dbb: call 0x417c10
        pc = 0x5d5dc0; continue;
      case 0x5d5dc0:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5d5dc0: mov edi, dword ptr [esp + 0x10]
        pc = 0x5d5dc4; continue;
      case 0x5d5dc4:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5d5dc4: mov eax, dword ptr [esi + 0xc]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5d5dc7: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d5dc8: cmp ebx, eax
        if (R.cL) { pc = 0x5d5cb8; continue; } // 5d5dca: jl 0x5d5cb8
        pc = 0x5d5dd0; continue;
      case 0x5d5dd0:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5d5dd0: mov ebp, dword ptr [esp + 0x18]
        pc = 0x5d5dd4; continue;
      case 0x5d5dd4:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5dd4: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5dd5: cmp edi, 0xa
        if (R.cL) { pc = 0x5d5df6; continue; } // 5d5dd8: jl 0x5d5df6
        pc = 0x5d5dda; continue;
      case 0x5d5dda:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5dda: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5ddf: test eax, eax
        if (R.zf) { pc = 0x5d5df6; continue; } // 5d5de1: je 0x5d5df6
        pc = 0x5d5de3; continue;
      case 0x5d5de3:
        R.push(0xffffffff); // 5d5de3: push -1
        R.push((R.edi >>> 0)); // 5d5de5: push edi
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5d5de6: lea ecx, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5dea: push ebp
        R.push((R.ecx >>> 0)); // 5d5deb: push ecx
        R.ecx = (0xb74450) | 0; // 5d5dec: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5df1: call 0x802f80
        pc = 0x5d5df6; continue;
      case 0x5d5df6:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5d5df6: mov ebx, dword ptr [esp + 0x14]
        pc = 0x5d5dfa; continue;
      case 0x5d5dfa:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5d5dfa: inc ebx
        R.sub((R.ebx >>> 0), 0x23, 32); // 5d5dfb: cmp ebx, 0x23
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5d5dfe: mov dword ptr [esp + 0x14], ebx
        if (R.cL) { pc = 0x5d5bbc; continue; } // 5d5e02: jl 0x5d5bbc
        pc = 0x5d5e08; continue;
      case 0x5d5e08:
        R.ecx = (R.m.u32(((R.esp + 0x120) | 0) >>> 0)) | 0; // 5d5e08: mov ecx, dword ptr [esp + 0x120]
        R.edi = (R.pop()) | 0; // 5d5e0f: pop edi
        R.esi = (R.pop()) | 0; // 5d5e10: pop esi
        R.ebp = (R.pop()) | 0; // 5d5e11: pop ebp
        R.ebx = (R.pop()) | 0; // 5d5e12: pop ebx
        /* fs */ // 5d5e13: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x11c, 32)) | 0; // 5d5e1a: add esp, 0x11c
        return R.ret(0); // 5d5e20: ret 
      case 0x5d5e21:
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 5d5e21: lea edx, [esp + 0x48]
        R.push(0x1); // 5d5e25: push 1
        R.push((R.edx >>> 0)); // 5d5e27: push edx
        R.ecx = (0xae2c90) | 0; // 5d5e28: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5d5e2d: call 0x54c5b0
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d5e32: movsx edx, word ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5d5e35: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d5e37: mov cx, word ptr [esi + 0x15]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5d5e3b: cmp edx, ecx
        if (!R.zf) { pc = 0x5d5dfa; continue; } // 5d5e3d: jne 0x5d5dfa
        pc = 0x5d5e3f; continue;
      case 0x5d5e3f:
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 5d5e3f: mov ecx, dword ptr [0xad9dac]
        R.push((R.esi >>> 0)); // 5d5e45: push esi
        R.call(0x447880, { n: 1, thisEcx: true, calleeClean: true }); // 5d5e46: call 0x447880
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5e4b: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5e4c: cmp edi, 0xa
        if (R.cL) { pc = 0x5d5e6d; continue; } // 5d5e4f: jl 0x5d5e6d
        pc = 0x5d5e51; continue;
      case 0x5d5e51:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5e51: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5e56: test eax, eax
        if (R.zf) { pc = 0x5d5e6d; continue; } // 5d5e58: je 0x5d5e6d
        pc = 0x5d5e5a; continue;
      case 0x5d5e5a:
        R.push(0xffffffff); // 5d5e5a: push -1
        R.push((R.edi >>> 0)); // 5d5e5c: push edi
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 5d5e5d: lea eax, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5e61: push ebp
        R.push((R.eax >>> 0)); // 5d5e62: push eax
        R.ecx = (0xb74450) | 0; // 5d5e63: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5e68: call 0x802f80
        pc = 0x5d5e6d; continue;
      case 0x5d5e6d:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 5d5e6d: mov ecx, dword ptr [0xb74350]
        R.push((R.esi >>> 0)); // 5d5e73: push esi
        R.call(0x7c1350, { n: 1, thisEcx: true, calleeClean: true }); // 5d5e74: call 0x7c1350
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5e79: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5e7a: cmp edi, 0xa
        if (R.cL) { pc = 0x5d5e9b; continue; } // 5d5e7d: jl 0x5d5e9b
        pc = 0x5d5e7f; continue;
      case 0x5d5e7f:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5e7f: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5e84: test eax, eax
        if (R.zf) { pc = 0x5d5e9b; continue; } // 5d5e86: je 0x5d5e9b
        pc = 0x5d5e88; continue;
      case 0x5d5e88:
        R.push(0xffffffff); // 5d5e88: push -1
        R.push((R.edi >>> 0)); // 5d5e8a: push edi
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5d5e8b: lea ecx, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5e8f: push ebp
        R.push((R.ecx >>> 0)); // 5d5e90: push ecx
        R.ecx = (0xb74450) | 0; // 5d5e91: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5e96: call 0x802f80
        pc = 0x5d5e9b; continue;
      case 0x5d5e9b:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 5d5e9b: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 5d5ea1: push esi
        R.call(0x59cdd0, { n: 1, thisEcx: true, calleeClean: true }); // 5d5ea2: call 0x59cdd0
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5ea7: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5ea8: cmp edi, 0xa
        if (R.cL) { pc = 0x5d5ec9; continue; } // 5d5eab: jl 0x5d5ec9
        pc = 0x5d5ead; continue;
      case 0x5d5ead:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5ead: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5eb2: test eax, eax
        if (R.zf) { pc = 0x5d5ec9; continue; } // 5d5eb4: je 0x5d5ec9
        pc = 0x5d5eb6; continue;
      case 0x5d5eb6:
        R.push(0xffffffff); // 5d5eb6: push -1
        R.push((R.edi >>> 0)); // 5d5eb8: push edi
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 5d5eb9: lea edx, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5ebd: push ebp
        R.push((R.edx >>> 0)); // 5d5ebe: push edx
        R.ecx = (0xb74450) | 0; // 5d5ebf: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5ec4: call 0x802f80
        pc = 0x5d5ec9; continue;
      case 0x5d5ec9:
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 5d5ec9: mov ecx, dword ptr [0xdd7f00]
        R.push((R.esi >>> 0)); // 5d5ecf: push esi
        R.call(0x86d6e0, { n: 1, thisEcx: true, calleeClean: true }); // 5d5ed0: call 0x86d6e0
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5d5ed5: inc ebp
        R.sub((R.edi >>> 0), 0xa, 32); // 5d5ed6: cmp edi, 0xa
        if (R.cL) { pc = 0x5d5dfa; continue; } // 5d5ed9: jl 0x5d5dfa
        pc = 0x5d5edf; continue;
      case 0x5d5edf:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 5d5edf: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d5ee4: test eax, eax
        if (R.zf) { pc = 0x5d5dfa; continue; } // 5d5ee6: je 0x5d5dfa
        pc = 0x5d5eec; continue;
      case 0x5d5eec:
        R.push(0xffffffff); // 5d5eec: push -1
        R.push((R.edi >>> 0)); // 5d5eee: push edi
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 5d5eef: lea eax, [esp + 0x60]
        R.push((R.ebp >>> 0)); // 5d5ef3: push ebp
        R.push((R.eax >>> 0)); // 5d5ef4: push eax
        R.ecx = (0xb74450) | 0; // 5d5ef5: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 5d5efa: call 0x802f80
        pc = 0x5d5dfa; continue; // 5d5eff: jmp 0x5d5dfa
      default: throw new Error(`f_5d5ae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
