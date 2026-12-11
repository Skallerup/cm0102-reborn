// 0x5b2ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b59a0=0t, 5b73a0=6, 5b7e60=8, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b2ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b2ba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b2ba0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b2ba0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 5b2ba4: sub esp, 0x21c
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b2baa: test al, al
        R.push((R.esi >>> 0)); // 5b2bac: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5b2bad: mov esi, ecx
        if (R.cL) { pc = 0x5b2e0e; continue; } // 5b2baf: jl 0x5b2e0e
        pc = 0x5b2bb5; continue;
      case 0x5b2bb5:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5b2bb5: cmp al, 0xa
        if (!R.cLE) { pc = 0x5b2e0e; continue; } // 5b2bb7: jg 0x5b2e0e
        pc = 0x5b2bbd; continue;
      case 0x5b2bbd:
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 5b2bbd: mov ecx, dword ptr [esp + 0x22c]
        R.push((R.ebx >>> 0)); // 5b2bc4: push ebx
        R.push((R.ebp >>> 0)); // 5b2bc5: push ebp
        R.push((R.edi >>> 0)); // 5b2bc6: push edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5b2bc7: test ecx, ecx
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b2bc9: movsx edi, al
        if (R.zf) { pc = 0x5b2bea; continue; } // 5b2bcc: je 0x5b2bea
        pc = 0x5b2bce; continue;
      case 0x5b2bce:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x234) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2bce: mov ax, word ptr [esp + 0x234]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5b2bd6: xor ebp, ebp
        R.m.w16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b2bd8: mov word ptr [esi + edi*2 + 0x14e], ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5b2be0: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5b2be4: mov dword ptr [esp + 0x18], ebp
        pc = 0x5b2c55; continue; // 5b2be8: jmp 0x5b2c55
      case 0x5b2bea:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x234) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2bea: mov bx, word ptr [esp + 0x234]
        R.sub(R.m.u16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5b2bf2: cmp word ptr [esi + edi*2 + 0x12d], bx
        if (R.zf) { pc = 0x5b2c3d; continue; } // 5b2bfa: je 0x5b2c3d
        pc = 0x5b2bfc; continue;
      case 0x5b2bfc:
        R.ecx = ((R.esi >>> 0)) | 0; // 5b2bfc: mov ecx, esi
        R.m.w16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5b2bfe: mov word ptr [esi + edi*2 + 0x12d], bx
        R.call(0x5b59a0, { n: 0, thisEcx: true, calleeClean: false }); // 5b2c06: call 0x5b59a0
        R.m.w8(((R.edi + R.esi + 0x143) | 0) >>> 0, 0x1); // 5b2c0b: mov byte ptr [edi + esi + 0x143], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b2c13: xor al, al
        R.ebp = (((R.esi + 0x143) | 0)) | 0; // 5b2c15: lea ebp, [esi + 0x143]
        R.ecx = (((R.esi + 0x12d) | 0)) | 0; // 5b2c1b: lea ecx, [esi + 0x12d]
        pc = 0x5b2c21; continue;
      case 0x5b2c21:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x230) | 0) >>> 0), 8); // 5b2c21: cmp al, byte ptr [esp + 0x230]
        if (R.zf) { pc = 0x5b2c33; continue; } // 5b2c28: je 0x5b2c33
        pc = 0x5b2c2a; continue;
      case 0x5b2c2a:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5b2c2a: cmp word ptr [ecx], bx
        if (!R.zf) { pc = 0x5b2c33; continue; } // 5b2c2d: jne 0x5b2c33
        pc = 0x5b2c2f; continue;
      case 0x5b2c2f:
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 5b2c2f: mov byte ptr [ebp], 0
        pc = 0x5b2c33; continue;
      case 0x5b2c33:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5b2c33: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5b2c35: add ecx, 2
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5b2c38: inc ebp
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 5b2c39: cmp al, 0xb
        if (R.cL) { pc = 0x5b2c21; continue; } // 5b2c3b: jl 0x5b2c21
        pc = 0x5b2c3d; continue;
      case 0x5b2c3d:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5b2c3d: xor ebp, ebp
        R.m.w16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5b2c3f: mov word ptr [esi + edi*2 + 0x14e], bx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5b2c47: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 5b2c4b: mov dword ptr [esp + 0x18], ebp
        pc = 0x5b2c55; continue; // 5b2c4f: jmp 0x5b2c55
      case 0x5b2c51:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b2c51: mov ebp, dword ptr [esp + 0x18]
        pc = 0x5b2c55; continue;
      case 0x5b2c55:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2c55: mov cx, word ptr [esp + 0x24]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5b2c5a: xor ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5b2c5c: mov dword ptr [esp + 0x1c], ebx
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b2c60: mov word ptr [esp + 0x14], cx
        pc = 0x5b2c6b; continue; // 5b2c65: jmp 0x5b2c6b
      case 0x5b2c67:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b2c67: mov ebp, dword ptr [esp + 0x18]
        pc = 0x5b2c6b; continue;
      case 0x5b2c6b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2c6b: mov ax, word ptr [esi + edi*2 + 0x12d]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2c73: mov dx, word ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0), 16); // 5b2c78: cmp ax, word ptr [esi + edi*2 + 0x14e]
        R.m.w16(((R.esp + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5b2c80: mov word ptr [esp + 0x16], dx
        if (!R.zf) { pc = 0x5b2cdb; continue; } // 5b2c85: jne 0x5b2cdb
        pc = 0x5b2c87; continue;
      case 0x5b2c87:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b2c87: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5b2c8b: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5b2c8f: push ecx
        R.push((R.edx >>> 0)); // 5b2c90: push edx
        R.push(0x0); // 5b2c91: push 0
        R.push((R.eax >>> 0)); // 5b2c93: push eax
        R.call(0x5b7e60, { n: 0, thisEcx: false, calleeClean: false }); // 5b2c94: call 0x5b7e60
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b2c99: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 5b2c9d: lea eax, [edi + edi*2]
        R.ecx = (((R.ebp + R.eax * 2) | 0)) | 0; // 5b2ca0: lea ecx, [ebp + eax*2]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5b2ca4: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5b2ca8: push eax
        R.ebp = (((R.ebx + R.ecx * 4) | 0)) | 0; // 5b2ca9: lea ebp, [ebx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b2cac: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b2cb0: push ecx
        R.push(0x1); // 5b2cb1: push 1
        R.m.w32(((R.esi + R.ebp * 4 + 0x164) | 0) >>> 0, (R.edx >>> 0)); // 5b2cb3: mov dword ptr [esi + ebp*4 + 0x164], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2cba: mov dx, word ptr [esi + edi*2 + 0x12d]
        R.push((R.edx >>> 0)); // 5b2cc2: push edx
        R.call(0x5b7e60, { n: 8, thisEcx: false, calleeClean: false }); // 5b2cc3: call 0x5b7e60
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b2cc8: mov eax, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b2ccc: add esp, 0x20
        R.m.w32(((R.esi + R.ebp * 4 + 0x194) | 0) >>> 0, (R.eax >>> 0)); // 5b2ccf: mov dword ptr [esi + ebp*4 + 0x194], eax
        pc = 0x5b2dc2; continue; // 5b2cd6: jmp 0x5b2dc2
      case 0x5b2cdb:
        R.ecx = (((R.esp + 0x2a) | 0)) | 0; // 5b2cdb: lea ecx, [esp + 0x2a]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5b2cdf: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 5b2ce3: push ecx
        R.push((R.edx >>> 0)); // 5b2ce4: push edx
        R.push((R.eax >>> 0)); // 5b2ce5: push eax
        R.call(0x5b73a0, { n: 0, thisEcx: false, calleeClean: false }); // 5b2ce6: call 0x5b73a0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2ceb: mov dx, word ptr [esi + edi*2 + 0x14e]
        R.eax = (((R.esp + 0x36) | 0)) | 0; // 5b2cf3: lea eax, [esp + 0x36]
        R.ecx = (((R.esp + 0x2e) | 0)) | 0; // 5b2cf7: lea ecx, [esp + 0x2e]
        R.push((R.eax >>> 0)); // 5b2cfb: push eax
        R.push((R.ecx >>> 0)); // 5b2cfc: push ecx
        R.push((R.edx >>> 0)); // 5b2cfd: push edx
        R.call(0x5b73a0, { n: 6, thisEcx: false, calleeClean: false }); // 5b2cfe: call 0x5b73a0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2d03: mov ax, word ptr [esp + 0x3a]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5b2d08: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x28) | 0) >>> 0), 16); // 5b2d0b: cmp ax, word ptr [esp + 0x28]
        if (R.cL) { pc = 0x5b2d6b; continue; } // 5b2d10: jl 0x5b2d6b
        pc = 0x5b2d12; continue;
      case 0x5b2d12:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b2d12: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2d16: mov ax, word ptr [esi + edi*2 + 0x12d]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5b2d1e: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5b2d22: push ecx
        R.push((R.edx >>> 0)); // 5b2d23: push edx
        R.push(0x0); // 5b2d24: push 0
        R.push((R.eax >>> 0)); // 5b2d26: push eax
        R.call(0x5b7e60, { n: 0, thisEcx: false, calleeClean: false }); // 5b2d27: call 0x5b7e60
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b2d2c: mov eax, dword ptr [esp + 0x20]
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 5b2d30: lea ecx, [edi + edi*2]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 5b2d33: lea edx, [ebp + ecx*2]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5b2d37: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5b2d3b: push ecx
        R.ebp = (((R.ebx + R.edx * 4) | 0)) | 0; // 5b2d3c: lea ebp, [ebx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b2d3f: mov edx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 5b2d43: push edx
        R.push(0x1); // 5b2d44: push 1
        R.m.w32(((R.esi + R.ebp * 4 + 0x164) | 0) >>> 0, (R.eax >>> 0)); // 5b2d46: mov dword ptr [esi + ebp*4 + 0x164], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2d4d: mov ax, word ptr [esi + edi*2 + 0x14e]
        R.push((R.eax >>> 0)); // 5b2d55: push eax
        R.call(0x5b7e60, { n: 8, thisEcx: false, calleeClean: false }); // 5b2d56: call 0x5b7e60
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b2d5b: mov ecx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b2d5f: add esp, 0x20
        R.m.w32(((R.esi + R.ebp * 4 + 0x194) | 0) >>> 0, (R.ecx >>> 0)); // 5b2d62: mov dword ptr [esi + ebp*4 + 0x194], ecx
        pc = 0x5b2dc2; continue; // 5b2d69: jmp 0x5b2dc2
      case 0x5b2d6b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5b2d6b: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x14e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2d6f: mov cx, word ptr [esi + edi*2 + 0x14e]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5b2d77: lea edx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5b2d7b: push edx
        R.push((R.eax >>> 0)); // 5b2d7c: push eax
        R.push(0x0); // 5b2d7d: push 0
        R.push((R.ecx >>> 0)); // 5b2d7f: push ecx
        R.call(0x5b7e60, { n: 0, thisEcx: false, calleeClean: false }); // 5b2d80: call 0x5b7e60
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5b2d85: mov ecx, dword ptr [esp + 0x20]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 5b2d89: lea edx, [edi + edi*2]
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 5b2d8c: lea eax, [ebp + edx*2]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5b2d90: lea edx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 5b2d94: push edx
        R.ebp = (((R.ebx + R.eax * 4) | 0)) | 0; // 5b2d95: lea ebp, [ebx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b2d98: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 5b2d9c: push eax
        R.push(0x1); // 5b2d9d: push 1
        R.m.w32(((R.esi + R.ebp * 4 + 0x164) | 0) >>> 0, (R.ecx >>> 0)); // 5b2d9f: mov dword ptr [esi + ebp*4 + 0x164], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2 + 0x12d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b2da6: mov cx, word ptr [esi + edi*2 + 0x12d]
        R.push((R.ecx >>> 0)); // 5b2dae: push ecx
        R.call(0x5b7e60, { n: 8, thisEcx: false, calleeClean: false }); // 5b2daf: call 0x5b7e60
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5b2db4: mov edx, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5b2db8: add esp, 0x20
        R.m.w32(((R.esi + R.ebp * 4 + 0x194) | 0) >>> 0, (R.edx >>> 0)); // 5b2dbb: mov dword ptr [esi + ebp*4 + 0x194], edx
        pc = 0x5b2dc2; continue;
      case 0x5b2dc2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5b2dc2: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b2dc6: inc eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5b2dc7: inc ebx
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 5b2dc8: cmp ax, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5b2dcc: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x5b2c67; continue; } // 5b2dd0: jl 0x5b2c67
        pc = 0x5b2dd6; continue;
      case 0x5b2dd6:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5b2dd6: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b2dda: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5b2dde: inc eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5b2ddf: inc edx
        R.sub(((R.eax >>> 0) & 0xffff), 0x3, 16); // 5b2de0: cmp ax, 3
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5b2de4: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5b2de8: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x5b2c51; continue; } // 5b2dec: jl 0x5b2c51
        pc = 0x5b2df2; continue;
      case 0x5b2df2:
        R.edi = (R.pop()) | 0; // 5b2df2: pop edi
        R.ebp = (R.pop()) | 0; // 5b2df3: pop ebp
        R.m.w32(((R.esi + 0x187f) | 0) >>> 0, 0x0); // 5b2df4: mov dword ptr [esi + 0x187f], 0
        R.ebx = (R.pop()) | 0; // 5b2dfe: pop ebx
        R.eax = (0x1) | 0; // 5b2dff: mov eax, 1
        R.esi = (R.pop()) | 0; // 5b2e04: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 5b2e05: add esp, 0x21c
        return R.ret(3); // 5b2e0b: ret 0xc
      case 0x5b2e0e:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5b2e0e: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5b2e12: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5b2e19: push eax
        R.push((R.ecx >>> 0)); // 5b2e1a: push ecx
        R.push(0x0); // 5b2e1b: push 0
        R.push(0x0); // 5b2e1d: push 0
        R.push(0x9cc3dc); // 5b2e1f: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b2e24: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b2e29: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5b2e2c: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5b2e30: lea eax, [esp + 0x120]
        R.push(0x11f); // 5b2e37: push 0x11f
        R.push((R.edx >>> 0)); // 5b2e3c: push edx
        R.push((R.eax >>> 0)); // 5b2e3d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b2e3e: call 0x90d130
        R.push((R.eax >>> 0)); // 5b2e43: push eax
        R.push(0x9870e8); // 5b2e44: push 0x9870e8
        R.push(0xae24d0); // 5b2e49: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b2e4e: call 0x944c9f
        R.push(0x0); // 5b2e53: push 0
        R.push(0xae24d0); // 5b2e55: push 0xae24d0
        R.push(0x9870e0); // 5b2e5a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b2e5f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b2e64: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b2e67: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b2e71: xor eax, eax
        R.esi = (R.pop()) | 0; // 5b2e73: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 5b2e74: add esp, 0x21c
        return R.ret(3); // 5b2e7a: ret 0xc
      default: throw new Error(`f_5b2ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
