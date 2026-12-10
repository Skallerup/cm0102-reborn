// 0x8c6bc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a7d0=2tc, 417c10=2tc, 54a110=0t, 54c770=2tc, 54c8e0=2tc, 54cfb0=0t, 8c4e10=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6bc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6bc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c6bc0:
        R.push(0xffffffff); // 8c6bc0: push -1
        R.push(0x963d48); // 8c6bc2: push 0x963d48
        R.eax = (0) | 0; // 8c6bc7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c6bcd: push eax
        /* fs */ // 8c6bce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 8c6bd5: sub esp, 0x3c
        R.push((R.ebx >>> 0)); // 8c6bd8: push ebx
        R.push((R.ebp >>> 0)); // 8c6bd9: push ebp
        R.push((R.esi >>> 0)); // 8c6bda: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c6bdb: mov ebp, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c6bdd: xor esi, esi
        R.push((R.edi >>> 0)); // 8c6bdf: push edi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8c6be0: lea ecx, [esp + 0x1c]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 8c6be4: mov word ptr [esp + 0x14], si
        R.m.w16(((R.esp + 0x16) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 8c6be9: mov word ptr [esp + 0x16], si
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 8c6bee: mov word ptr [esp + 0x18], si
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c6bf3: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 8c6bf8: mov edi, dword ptr [esp + 0x5c]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.esi >>> 0)); // 8c6bfc: mov dword ptr [esp + 0x54], esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6c00: mov ecx, edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6c02: call 0x54cfb0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c6c07: dec al
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c6c09: mov byte ptr [esp + 0x5c], al
        if (!R.sf) { pc = 0x8c6c1b; continue; } // 8c6c0d: jns 0x8c6c1b
        pc = 0x8c6c0f; continue;
      case 0x8c6c0f:
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, 0xb); // 8c6c0f: mov byte ptr [esp + 0x5c], 0xb
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, 0xffff); // 8c6c14: mov word ptr [esp + 0x14], 0xffff
        pc = 0x8c6c1b; continue;
      case 0x8c6c1b:
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6c1b: mov ecx, edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6c1d: call 0x54cfb0
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6c22: mov ecx, edi
        R.m.w8(((R.esp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c6c24: mov byte ptr [esp + 0x5d], al
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 8c6c28: call 0x54cfb0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c6c2d: inc al
        R.ebx = (0x1) | 0; // 8c6c2f: mov ebx, 1
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 8c6c34: cmp al, 0xb
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c6c36: mov byte ptr [esp + 0x5e], al
        if (R.cLE) { pc = 0x8c6c46; continue; } // 8c6c3a: jle 0x8c6c46
        pc = 0x8c6c3c; continue;
      case 0x8c6c3c:
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, 0x0); // 8c6c3c: mov byte ptr [esp + 0x5e], 0
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 8c6c41: mov word ptr [esp + 0x18], bx
        pc = 0x8c6c46; continue;
      case 0x8c6c46:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 8c6c46: lea eax, [esp + 0x34]
        R.push((R.ebx >>> 0)); // 8c6c4a: push ebx
        R.push((R.eax >>> 0)); // 8c6c4b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6c4c: mov ecx, edi
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 8c6c4e: call 0x54c770
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c6c53: lea ecx, [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 8c6c57: push ebx
        R.push((R.ecx >>> 0)); // 8c6c58: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c6c59: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c6c5b: mov byte ptr [esp + 0x5c], bl
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6c5f: call 0x54c8e0
        R.eax = (R.m.u32(((R.ebp + 0x8a8) | 0) >>> 0)) | 0; // 8c6c64: mov eax, dword ptr [ebp + 0x8a8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 8c6c6a: mov dword ptr [esp + 0x10], esi
        R.esi = (R.m.u32(((R.ebp + 0x8a4) | 0) >>> 0)) | 0; // 8c6c6e: mov esi, dword ptr [ebp + 0x8a4]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x2); // 8c6c74: mov byte ptr [esp + 0x54], 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6c79: test eax, eax
        if (R.cLE) { pc = 0x8c6d8f; continue; } // 8c6c7b: jle 0x8c6d8f
        pc = 0x8c6c81; continue;
      case 0x8c6c81:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c6c81: xor bl, bl
        pc = 0x8c6c83; continue;
      case 0x8c6c83:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6c83: mov ecx, dword ptr [esi]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8c6c85: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6c88: mov al, byte ptr [ecx + 4]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + R.edx + 0x5c) | 0) >>> 0), 8); // 8c6c8b: cmp al, byte ptr [esp + edx + 0x5c]
        if (!R.zf) { pc = 0x8c6d05; continue; } // 8c6c8f: jne 0x8c6d05
        pc = 0x8c6c91; continue;
      case 0x8c6c91:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6c91: mov ax, word ptr [edi + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.edx * 2 + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6c95: mov dx, word ptr [esp + edx*2 + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 8c6c9a: add dx, ax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 8c6c9d: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 8c6ca1: push edx
        R.push((R.eax >>> 0)); // 8c6ca2: push eax
        R.call(0x40a7d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c6ca3: call 0x40a7d0
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8c6ca8: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 8c6cac: push eax
        R.push((R.ecx >>> 0)); // 8c6cad: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8c6cae: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c6cb2: call 0x417c10
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c6cb7: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8c6cb9: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 8c6cbc: mov eax, dword ptr [esp + 0x1e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8c6cc0: mov dword ptr [esp + 0x24], ecx
        R.sub(R.m.u16(((R.esp + 0x26) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 8c6cc4: cmp word ptr [esp + 0x26], ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 8c6cc9: mov dword ptr [esp + 0x28], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c6ccd: mov edx, dword ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x8c6cd8; continue; } // 8c6cd1: jne 0x8c6cd8
        pc = 0x8c6cd3; continue;
      case 0x8c6cd3:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8c6cd3: cmp cx, dx
        if (R.zf) { pc = 0x8c6d11; continue; } // 8c6cd6: je 0x8c6d11
        pc = 0x8c6cd8; continue;
      case 0x8c6cd8:
        R.sub(R.m.u16(((R.esp + 0x2e) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 8c6cd8: cmp word ptr [esp + 0x2e], ax
        if (!R.zf) { pc = 0x8c6cee; continue; } // 8c6cdd: jne 0x8c6cee
        pc = 0x8c6cdf; continue;
      case 0x8c6cdf:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 8c6cdf: cmp word ptr [esp + 0x2c], dx
        if (!R.zf) { pc = 0x8c6cee; continue; } // 8c6ce4: jne 0x8c6cee
        pc = 0x8c6ce6; continue;
      case 0x8c6ce6:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6ce6: mov ecx, dword ptr [esi]
        R.sub(R.m.u8(((R.ecx + 0x5) | 0) >>> 0), 0x0, 8); // 8c6ce8: cmp byte ptr [ecx + 5], 0
        if (R.zf) { pc = 0x8c6d2e; continue; } // 8c6cec: je 0x8c6d2e
        pc = 0x8c6cee; continue;
      case 0x8c6cee:
        R.sub(R.m.u16(((R.esp + 0x36) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 8c6cee: cmp word ptr [esp + 0x36], ax
        if (!R.zf) { pc = 0x8c6d05; continue; } // 8c6cf3: jne 0x8c6d05
        pc = 0x8c6cf5; continue;
      case 0x8c6cf5:
        R.sub(R.m.u16(((R.esp + 0x34) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 8c6cf5: cmp word ptr [esp + 0x34], dx
        if (!R.zf) { pc = 0x8c6d05; continue; } // 8c6cfa: jne 0x8c6d05
        pc = 0x8c6cfc; continue;
      case 0x8c6cfc:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6cfc: mov edx, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6cfe: mov cl, byte ptr [edx + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8c6d01: test cl, cl
        if (R.zf) { pc = 0x8c6d60; continue; } // 8c6d03: je 0x8c6d60
        pc = 0x8c6d05; continue;
      case 0x8c6d05:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c6d05: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8c6d07: cmp bl, 3
        if (!R.cL) { pc = 0x8c6d75; continue; } // 8c6d0a: jge 0x8c6d75
        pc = 0x8c6d0c; continue;
      case 0x8c6d0c:
        pc = 0x8c6c83; continue; // 8c6d0c: jmp 0x8c6c83
      case 0x8c6d11:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6d11: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8c6d13: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6d14: mov al, byte ptr [edx + 5]
        R.ecx = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c6d17: movsx ecx, byte ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c6d1a: neg al
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ac) | 0) >>> 0)) | 0; // 8c6d1c: mov ecx, dword ptr [ebp + ecx*4 + 0x8ac]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 8c6d23: sbb al, al
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c6d25: mov ebx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 8c6d27: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c6d29: inc al
        R.push((R.eax >>> 0)); // 8c6d2b: push eax
        pc = 0x8c6d71; continue; // 8c6d2c: jmp 0x8c6d71
      case 0x8c6d2e:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6d2e: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8c6d30: push eax
        R.push(0x0); // 8c6d31: push 0
        R.push((R.edx >>> 0)); // 8c6d33: push edx
        R.ecx = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c6d34: movsx ecx, byte ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ac) | 0) >>> 0)) | 0; // 8c6d37: mov ecx, dword ptr [ebp + ecx*4 + 0x8ac]
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c6d3e: mov ebx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)); // 8c6d40: call dword ptr [ebx + 0x2c]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6d43: mov edx, dword ptr [esi]
        R.eax = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c6d45: movsx eax, byte ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + R.eax * 4 + 0x8ac) | 0) >>> 0)) | 0; // 8c6d48: mov ecx, dword ptr [ebp + eax*4 + 0x8ac]
        R.eax = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 8c6d4f: mov eax, dword ptr [ecx + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6d52: test eax, eax
        if (R.zf) { pc = 0x8c6d75; continue; } // 8c6d54: je 0x8c6d75
        pc = 0x8c6d56; continue;
      case 0x8c6d56:
        R.push((R.eax >>> 0)); // 8c6d56: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c6d57: mov ecx, ebp
        R.call(0x8c4e10, { n: 1, thisEcx: true, calleeClean: true }); // 8c6d59: call 0x8c4e10
        pc = 0x8c6d75; continue; // 8c6d5e: jmp 0x8c6d75
      case 0x8c6d60:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c6d60: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8c6d62: push eax
        R.push(0x2); // 8c6d63: push 2
        R.ecx = (((R.m.u8(((R.edx) | 0) >>> 0)) << 24 >> 24)) | 0; // 8c6d65: movsx ecx, byte ptr [edx]
        R.ecx = (R.m.u32(((R.ebp + R.ecx * 4 + 0x8ac) | 0) >>> 0)) | 0; // 8c6d68: mov ecx, dword ptr [ebp + ecx*4 + 0x8ac]
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c6d6f: mov ebx, dword ptr [ecx]
        pc = 0x8c6d71; continue;
      case 0x8c6d71:
        R.push((R.edx >>> 0)); // 8c6d71: push edx
        R.callInd(R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)); // 8c6d72: call dword ptr [ebx + 0x2c]
        pc = 0x8c6d75; continue;
      case 0x8c6d75:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6d75: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x8a8) | 0) >>> 0)) | 0; // 8c6d79: mov ecx, dword ptr [ebp + 0x8a8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8c6d7f: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8c6d80: add esi, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c6d83: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c6d85: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x8c6c81; continue; } // 8c6d89: jl 0x8c6c81
        pc = 0x8c6d8f; continue;
      case 0x8c6d8f:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 8c6d8f: mov ecx, dword ptr [esp + 0x4c]
        R.edi = (R.pop()) | 0; // 8c6d93: pop edi
        R.esi = (R.pop()) | 0; // 8c6d94: pop esi
        R.ebp = (R.pop()) | 0; // 8c6d95: pop ebp
        R.ebx = (R.pop()) | 0; // 8c6d96: pop ebx
        /* fs */ // 8c6d97: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 8c6d9e: add esp, 0x48
        return R.ret(1); // 8c6da1: ret 4
      default: throw new Error(`f_8c6bc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
