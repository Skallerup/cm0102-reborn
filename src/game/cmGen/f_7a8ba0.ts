// 0x7a8ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e86d0=11t, 77bbe0=2tc, 785790=2tc, 786090=6c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a8ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a8ba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a8ba0:
        R.push(0xffffffff); // 7a8ba0: push -1
        R.push(0x95f20b); // 7a8ba2: push 0x95f20b
        R.eax = (0) | 0; // 7a8ba7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a8bad: push eax
        /* fs */ // 7a8bae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xf0, 32)) | 0; // 7a8bb5: sub esp, 0xf0
        R.push((R.ebx >>> 0)); // 7a8bbb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 7a8bbc: mov ebx, dword ptr [esp + 0x104]
        R.push((R.ebp >>> 0)); // 7a8bc3: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a8bc4: xor ebp, ebp
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 7a8bc6: cmp ebx, ebp
        R.push((R.esi >>> 0)); // 7a8bc8: push esi
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x0); // 7a8bc9: mov byte ptr [esp + 0xe], 0
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x0); // 7a8bce: mov byte ptr [esp + 0xd], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7a8bd3: mov dword ptr [esp + 0x10], ebp
        if (R.zf) { pc = 0x7a8e8c; continue; } // 7a8bd7: je 0x7a8e8c
        pc = 0x7a8bdd; continue;
      case 0x7a8bdd:
        R.esi = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7a8bdd: mov esi, dword ptr [esp + 0x110]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 7a8be4: cmp esi, ebp
        if (R.zf) { pc = 0x7a8e8c; continue; } // 7a8be6: je 0x7a8e8c
        pc = 0x7a8bec; continue;
      case 0x7a8bec:
        R.push((R.edi >>> 0)); // 7a8bec: push edi
        R.push((R.ebp >>> 0)); // 7a8bed: push ebp
        R.push(0xbce); // 7a8bee: push 0xbce
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8bf3: lea ecx, [esp + 0x28]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7a8bf7: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7a8bfc: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8bfe: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 7a8c02: push eax
        R.push((R.ebp >>> 0)); // 7a8c03: push ebp
        R.m.w32(((R.esp + 0x110) | 0) >>> 0, (R.ebp >>> 0)); // 7a8c04: mov dword ptr [esp + 0x110], ebp
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c0b: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7a8c10: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 7a8c13: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8c16: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 7a8c1a: push edx
        R.push(0x1); // 7a8c1b: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c1d: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 7a8c22: mov eax, dword ptr [ebx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 7a8c25: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 7a8c28: push ecx
        R.push(0x2); // 7a8c29: push 2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8c2b: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c2f: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 7a8c34: mov edx, dword ptr [ebx + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8c37: lea ecx, [esp + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7a8c3b: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7a8c3e: push eax
        R.push(0x3); // 7a8c3f: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c41: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a8c46: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 7a8c48: push ecx
        R.push(0x4); // 7a8c49: push 4
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8c4b: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c4f: call 0x785790
        R.edx = (((R.m.u8(((R.ebx + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a8c54: movsx edx, byte ptr [ebx + 0x18]
        R.push((R.edx >>> 0)); // 7a8c58: push edx
        R.push(0x5); // 7a8c59: push 5
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8c5b: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c5f: call 0x785790
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a8c64: mov dl, byte ptr [esi + 0x7f]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a8c67: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 7a8c69: cmp dl, 0xf
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8c6c: lea ecx, [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7a8c70: setg al
        R.push((R.eax >>> 0)); // 7a8c73: push eax
        R.push(0x6); // 7a8c74: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8c76: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 7a8c7b: or al, 0xff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a8c7d: mov byte ptr [esp + 0x13], al
        pc = 0x7a8c81; continue;
      case 0x7a8c81:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a8c81: test ebp, ebp
        if (!R.zf) { pc = 0x7a8da0; continue; } // 7a8c83: jne 0x7a8da0
        pc = 0x7a8c89; continue;
      case 0x7a8c89:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7a8c89: cmp al, 0xff
        if (!R.zf) { pc = 0x7a8c95; continue; } // 7a8c8b: jne 0x7a8c95
        pc = 0x7a8c8d; continue;
      case 0x7a8c8d:
        R.edi = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 7a8c8d: mov edi, dword ptr [esi + 0xd3]
        pc = 0x7a8c9f; continue; // 7a8c93: jmp 0x7a8c9f
      case 0x7a8c95:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a8c95: movsx ecx, al
        R.edi = (R.m.u32(((R.esi + R.ecx * 4 + 0x19f) | 0) >>> 0)) | 0; // 7a8c98: mov edi, dword ptr [esi + ecx*4 + 0x19f]
        pc = 0x7a8c9f; continue;
      case 0x7a8c9f:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7a8c9f: test edi, edi
        if (R.zf) { pc = 0x7a8d8a; continue; } // 7a8ca1: je 0x7a8d8a
        pc = 0x7a8ca7; continue;
      case 0x7a8ca7:
        R.push(0x9c4); // 7a8ca7: push 0x9c4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a8cac: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 7a8cb1: mov ecx, eax
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a8cb3: movsx eax, word ptr [esi + 0x80]
        R.edx = R.eax < 0 ? -1 : 0; // 7a8cba: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7a8cbb: sub eax, edx
        R.edx = (((R.m.u8(((R.esi + 0x7f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a8cbd: movsx edx, byte ptr [esi + 0x7f]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7a8cc1: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a8cc3: add ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7a8cc5: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7a8cc9: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7a8ccd: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7a8cd1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 12.5; // 7a8cd5: fmul qword ptr [0x96afc8]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7a8cdb: faddp st(1)
        R.ftol(); // 7a8cdd: call 0x945640
        R.push((R.eax >>> 0)); // 7a8ce2: push eax
        R.push(0x2); // 7a8ce3: push 2
        R.push((R.esi >>> 0)); // 7a8ce5: push esi
        R.push((R.ebx >>> 0)); // 7a8ce6: push ebx
        R.push((R.edi >>> 0)); // 7a8ce7: push edi
        R.call(0x6e86d0, { n: 0, thisEcx: true, calleeClean: false }); // 7a8ce8: call 0x6e86d0
        R.ebp = ((R.eax >>> 0)) | 0; // 7a8ced: mov ebp, eax
        R.push((R.ebp >>> 0)); // 7a8cef: push ebp
        R.push(0x1); // 7a8cf0: push 1
        R.push((R.esi >>> 0)); // 7a8cf2: push esi
        R.push((R.ebx >>> 0)); // 7a8cf3: push ebx
        R.push((R.edi >>> 0)); // 7a8cf4: push edi
        R.call(0x6e86d0, { n: 11, thisEcx: true, calleeClean: false }); // 7a8cf5: call 0x6e86d0
        R.ebx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a8cfa: movsx ebx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 7a8d01: mov dword ptr [esp + 0x44], eax
        R.eax = (0x51eb851f) | 0; // 7a8d05: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7a8d0a: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 7a8d0c: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 7a8d0f: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7a8d11: add esp, 0x2c
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7a8d14: shr eax, 0x1f
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a8d17: movsx ecx, bp
        R.edx = (((R.edx + R.eax + 0x4b) | 0)) | 0; // 7a8d1a: lea edx, [edx + eax + 0x4b]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7a8d1e: cmp ecx, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 7a8d20: mov dword ptr [esp + 0x1c], edx
        if (R.cLE) { pc = 0x7a8d2d; continue; } // 7a8d24: jle 0x7a8d2d
        pc = 0x7a8d26; continue;
      case 0x7a8d26:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2); // 7a8d26: mov byte ptr [esp + 0x12], 2
        pc = 0x7a8d49; continue; // 7a8d2b: jmp 0x7a8d49
      case 0x7a8d2d:
        R.eax = (0x51eb851f) | 0; // 7a8d2d: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7a8d32: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 7a8d34: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 7a8d37: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7a8d39: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x32) | 0)) | 0; // 7a8d3c: lea edx, [edx + eax + 0x32]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7a8d40: cmp ecx, edx
        if (R.cLE) { pc = 0x7a8d4d; continue; } // 7a8d42: jle 0x7a8d4d
        pc = 0x7a8d44; continue;
      case 0x7a8d44:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 7a8d44: mov byte ptr [esp + 0x12], 1
        pc = 0x7a8d49; continue;
      case 0x7a8d49:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7a8d49: mov dword ptr [esp + 0x14], edi
        pc = 0x7a8d4d; continue;
      case 0x7a8d4d:
        R.ecx = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a8d4d: movsx ecx, word ptr [esp + 0x18]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 7a8d52: cmp ecx, dword ptr [esp + 0x1c]
        if (R.cLE) { pc = 0x7a8d5f; continue; } // 7a8d56: jle 0x7a8d5f
        pc = 0x7a8d58; continue;
      case 0x7a8d58:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2); // 7a8d58: mov byte ptr [esp + 0x11], 2
        pc = 0x7a8d7b; continue; // 7a8d5d: jmp 0x7a8d7b
      case 0x7a8d5f:
        R.eax = (0x51eb851f) | 0; // 7a8d5f: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7a8d64: imul ebx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 7a8d66: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 7a8d69: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7a8d6b: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x32) | 0)) | 0; // 7a8d6e: lea edx, [edx + eax + 0x32]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7a8d72: cmp ecx, edx
        if (R.cLE) { pc = 0x7a8d7f; continue; } // 7a8d74: jle 0x7a8d7f
        pc = 0x7a8d76; continue;
      case 0x7a8d76:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 7a8d76: mov byte ptr [esp + 0x11], 1
        pc = 0x7a8d7b; continue;
      case 0x7a8d7b:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7a8d7b: mov dword ptr [esp + 0x14], edi
        pc = 0x7a8d7f; continue;
      case 0x7a8d7f:
        R.ebx = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 7a8d7f: mov ebx, dword ptr [esp + 0x110]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a8d86: mov ebp, dword ptr [esp + 0x14]
        pc = 0x7a8d8a; continue;
      case 0x7a8d8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a8d8a: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7a8d8e: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7a8d90: cmp al, 5
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a8d92: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x7a8c81; continue; } // 7a8d96: jl 0x7a8c81
        pc = 0x7a8d9c; continue;
      case 0x7a8d9c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a8d9c: test ebp, ebp
        if (R.zf) { pc = 0x7a8e17; continue; } // 7a8d9e: je 0x7a8e17
        pc = 0x7a8da0; continue;
      case 0x7a8da0:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esi + 0xd3) | 0) >>> 0), 32); // 7a8da0: cmp ebp, dword ptr [esi + 0xd3]
        if (!R.zf) { pc = 0x7a8dac; continue; } // 7a8da6: jne 0x7a8dac
        pc = 0x7a8da8; continue;
      case 0x7a8da8:
        R.push(0x1); // 7a8da8: push 1
        pc = 0x7a8dae; continue; // 7a8daa: jmp 0x7a8dae
      case 0x7a8dac:
        R.push(0x0); // 7a8dac: push 0
        pc = 0x7a8dae; continue;
      case 0x7a8dae:
        R.push(0x7); // 7a8dae: push 7
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8db0: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8db4: call 0x785790
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7a8db9: mov eax, dword ptr [ebp]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8dbc: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 7a8dc0: push eax
        R.push(0x8); // 7a8dc1: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8dc3: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7a8dc8: mov ecx, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 7a8dcb: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8dce: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 7a8dd2: push edx
        R.push(0x9); // 7a8dd3: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8dd5: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7a8dda: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 7a8ddd: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 7a8de0: push ecx
        R.push(0xa); // 7a8de1: push 0xa
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8de3: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8de7: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7a8dec: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8def: lea ecx, [esp + 0x20]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 7a8df3: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 7a8df6: push eax
        R.push(0xb); // 7a8df7: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8df9: call 0x785790
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a8dfe: movsx ecx, byte ptr [esp + 0x12]
        R.push((R.ecx >>> 0)); // 7a8e03: push ecx
        R.push(0xc); // 7a8e04: push 0xc
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e06: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e0a: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a8e0f: movsx edx, byte ptr [esp + 0x11]
        R.push((R.edx >>> 0)); // 7a8e14: push edx
        pc = 0x7a8e67; continue; // 7a8e15: jmp 0x7a8e67
      case 0x7a8e17:
        R.push(0xffffffff); // 7a8e17: push -1
        R.push(0x7); // 7a8e19: push 7
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e1b: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e1f: call 0x785790
        R.push(0xffffffff); // 7a8e24: push -1
        R.push(0x8); // 7a8e26: push 8
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e28: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e2c: call 0x785790
        R.push(0xffffffff); // 7a8e31: push -1
        R.push(0x9); // 7a8e33: push 9
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e35: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e39: call 0x785790
        R.push(0xffffffff); // 7a8e3e: push -1
        R.push(0xa); // 7a8e40: push 0xa
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e42: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e46: call 0x785790
        R.push(0xffffffff); // 7a8e4b: push -1
        R.push(0xb); // 7a8e4d: push 0xb
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e4f: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e53: call 0x785790
        R.push(0xffffffff); // 7a8e58: push -1
        R.push(0xc); // 7a8e5a: push 0xc
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e5c: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e60: call 0x785790
        R.push(0xffffffff); // 7a8e65: push -1
        pc = 0x7a8e67; continue;
      case 0x7a8e67:
        R.push(0xd); // 7a8e67: push 0xd
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a8e69: lea ecx, [esp + 0x28]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7a8e6d: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7a8e72: mov ecx, dword ptr [0xb7431c]
        R.push(0x0); // 7a8e78: push 0
        R.push(0x0); // 7a8e7a: push 0
        R.push(0x0); // 7a8e7c: push 0
        R.push(0x0); // 7a8e7e: push 0
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 7a8e80: lea eax, [esp + 0x30]
        R.push((R.esi >>> 0)); // 7a8e84: push esi
        R.push((R.eax >>> 0)); // 7a8e85: push eax
        R.call(0x786090, { n: 6, thisEcx: false, calleeClean: true }); // 7a8e86: call 0x786090
        R.edi = (R.pop()) | 0; // 7a8e8b: pop edi
        pc = 0x7a8e8c; continue;
      case 0x7a8e8c:
        R.ecx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 7a8e8c: mov ecx, dword ptr [esp + 0xfc]
        R.esi = (R.pop()) | 0; // 7a8e93: pop esi
        R.ebp = (R.pop()) | 0; // 7a8e94: pop ebp
        R.ebx = (R.pop()) | 0; // 7a8e95: pop ebx
        /* fs */ // 7a8e96: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xfc, 32)) | 0; // 7a8e9d: add esp, 0xfc
        return R.ret(2); // 7a8ea3: ret 8
      default: throw new Error(`f_7a8ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
