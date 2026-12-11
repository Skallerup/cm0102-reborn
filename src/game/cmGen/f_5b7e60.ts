// 0x5b7e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b73a0=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b7e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b7e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b7e60:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b7e60: mov al, byte ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5b7e64: sub esp, 0x210
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b7e6a: test al, al
        R.push((R.ebp >>> 0)); // 5b7e6c: push ebp
        R.push((R.esi >>> 0)); // 5b7e6d: push esi
        if (R.cL) { pc = 0x5b8588; continue; } // 5b7e6e: jl 0x5b8588
        pc = 0x5b7e74; continue;
      case 0x5b7e74:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5b7e74: cmp al, 1
        if (!R.cLE) { pc = 0x5b8588; continue; } // 5b7e76: jg 0x5b8588
        pc = 0x5b7e7c; continue;
      case 0x5b7e7c:
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5b7e7c: mov ebp, dword ptr [esp + 0x224]
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 5b7e83: test bp, bp
        if (R.cL) { pc = 0x5b8588; continue; } // 5b7e86: jl 0x5b8588
        pc = 0x5b7e8c; continue;
      case 0x5b7e8c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2, 16); // 5b7e8c: cmp bp, 2
        if (!R.cLE) { pc = 0x5b8588; continue; } // 5b7e90: jg 0x5b8588
        pc = 0x5b7e96; continue;
      case 0x5b7e96:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x226) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b7e96: mov si, word ptr [esp + 0x226]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b7e9e: test si, si
        if (R.cL) { pc = 0x5b8588; continue; } // 5b7ea1: jl 0x5b8588
        pc = 0x5b7ea7; continue;
      case 0x5b7ea7:
        R.sub(((R.esi >>> 0) & 0xffff), 0x3, 16); // 5b7ea7: cmp si, 3
        if (!R.cLE) { pc = 0x5b8588; continue; } // 5b7eab: jg 0x5b8588
        pc = 0x5b7eb1; continue;
      case 0x5b7eb1:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5b7eb1: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 5b7eb8: push ebx
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5b7eb9: lea eax, [esp + 0x14]
        R.push((R.edi >>> 0)); // 5b7ebd: push edi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5b7ebe: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5b7ec2: push eax
        R.push((R.ecx >>> 0)); // 5b7ec3: push ecx
        R.push((R.edx >>> 0)); // 5b7ec4: push edx
        R.call(0x5b73a0, { n: 3, thisEcx: false, calleeClean: false }); // 5b7ec5: call 0x5b73a0
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5b7eca: mov ebx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5b7ece: add esp, 0xc
        R.edi = ((R.ebx >>> 0)) | 0; // 5b7ed1: mov edi, ebx
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 5b7ed3: mov al, 9
        R.edi = (R.logic((R.edi >>> 0) & 0x1, 32)) | 0; // 5b7ed5: and edi, 1
        R.edx = ((R.edx & 0xffffff00) | (((0xd) & 0xff) << 0)) | 0; // 5b7ed8: mov dl, 0xd
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5b7eda: test di, di
        R.ecx = ((R.ecx & 0xffffff00) | (((0x11) & 0xff) << 0)) | 0; // 5b7edd: mov cl, 0x11
        if (R.zf) { pc = 0x5b7f3e; continue; } // 5b7edf: je 0x5b7f3e
        pc = 0x5b7ee1; continue;
      case 0x5b7ee1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b7ee1: mov al, byte ptr [esp + 0x228]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b7ee8: test al, al
        if (!R.zf) { pc = 0x5b7f15; continue; } // 5b7eea: jne 0x5b7f15
        pc = 0x5b7eec; continue;
      case 0x5b7eec:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b7eec: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5b7ef3: mov byte ptr [esp + 0x10], 0
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7ef8: movsx ecx, si
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x1); // 5b7efb: mov byte ptr [esp + 0x11], 1
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x2); // 5b7f00: mov byte ptr [esp + 0x12], 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x3); // 5b7f05: mov byte ptr [esp + 0x13], 3
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b7f0a: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b7f10: jmp 0x5b81cc
      case 0x5b7f15:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b7f15: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5b7f1c: mov byte ptr [esp + 0x10], 0
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7f21: movsx ecx, si
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2); // 5b7f24: mov byte ptr [esp + 0x11], 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x4); // 5b7f29: mov byte ptr [esp + 0x12], 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x6); // 5b7f2e: mov byte ptr [esp + 0x13], 6
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b7f33: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b7f39: jmp 0x5b81cc
      case 0x5b7f3e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 5b7f3e: test bl, 2
        if (R.zf) { pc = 0x5b7fd6; continue; } // 5b7f41: je 0x5b7fd6
        pc = 0x5b7f47; continue;
      case 0x5b7f47:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b7f47: mov cl, byte ptr [esp + 0x228]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b7f4e: test cl, cl
        if (!R.zf) { pc = 0x5b7f7a; continue; } // 5b7f50: jne 0x5b7f7a
        pc = 0x5b7f52; continue;
      case 0x5b7f52:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7f52: movsx ecx, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5b7f55: mov byte ptr [esp + 0x10], 1
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x3); // 5b7f5a: mov byte ptr [esp + 0x11], 3
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x5); // 5b7f5f: mov byte ptr [esp + 0x12], 5
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b7f64: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b7f68: mov eax, dword ptr [esp + 0x230]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b7f6f: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b7f75: jmp 0x5b81cc
      case 0x5b7f7a:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7f7a: movsx eax, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 5b7f7d: mov byte ptr [esp + 0x10], 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x4); // 5b7f82: mov byte ptr [esp + 0x11], 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b7f87: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b7f8b: mov byte ptr [esp + 0x13], 0xf
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b7f90: movsx cx, byte ptr [esp + eax + 0x10]
        pc = 0x5b7f96; continue;
      case 0x5b7f96:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b7f96: mov eax, dword ptr [esp + 0x230]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b7f9d: mov ebx, dword ptr [esp + 0x18]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 5b7fa1: test bl, 0x80
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b7fa4: mov word ptr [eax + 2], cx
        if (!R.zf) { pc = 0x5b7fb9; continue; } // 5b7fa8: jne 0x5b7fb9
        pc = 0x5b7faa; continue;
      case 0x5b7faa:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x800, 32)) | 0; // 5b7faa: and ebx, 0x800
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b7fb0: test bx, bx
        if (R.zf) { pc = 0x5b81d0; continue; } // 5b7fb3: je 0x5b81d0
        pc = 0x5b7fb9; continue;
      case 0x5b7fb9:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.esi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 5b7fb9: mov bx, si
        R.ebx = ((R.ebx & 0xffff0000) | (((R.sub(((R.ebx >>> 0) & 0xffff), 0x3, 16)) & 0xffff) << 0)) | 0; // 5b7fbc: sub bx, 3
        R.ebx = ((R.ebx & 0xffff0000) | (((R.neg(((R.ebx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b7fc0: neg bx
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5b7fc3: sbb ebx, ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0xfffffffd, 32)) | 0; // 5b7fc5: and ebx, 0xfffffffd
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 5b7fc8: add ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b7fcb: add ebx, ecx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5b7fcd: mov word ptr [eax + 2], bx
        pc = 0x5b81d0; continue; // 5b7fd1: jmp 0x5b81d0
      case 0x5b7fd6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 5b7fd6: test bl, 4
        if (R.zf) { pc = 0x5b802c; continue; } // 5b7fd9: je 0x5b802c
        pc = 0x5b7fdb; continue;
      case 0x5b7fdb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b7fdb: mov bl, byte ptr [esp + 0x228]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b7fe2: test bl, bl
        if (!R.zf) { pc = 0x5b800d; continue; } // 5b7fe4: jne 0x5b800d
        pc = 0x5b7fe6; continue;
      case 0x5b7fe6:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b7fe6: movsx ecx, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 5b7fe9: mov byte ptr [esp + 0x10], 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x7); // 5b7fee: mov byte ptr [esp + 0x11], 7
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b7ff3: mov byte ptr [esp + 0x12], al
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b7ff7: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b7ffe: mov byte ptr [esp + 0x13], dl
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8002: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b8008: jmp 0x5b81cc
      case 0x5b800d:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b800d: mov byte ptr [esp + 0x11], al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x4); // 5b8011: mov byte ptr [esp + 0x10], 4
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8016: movsx eax, si
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b8019: mov byte ptr [esp + 0x12], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b801d: mov byte ptr [esp + 0x13], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8021: movsx cx, byte ptr [esp + eax + 0x10]
        pc = 0x5b7f96; continue; // 5b8027: jmp 0x5b7f96
      case 0x5b802c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 5b802c: test bl, 8
        if (R.zf) { pc = 0x5b80ac; continue; } // 5b802f: je 0x5b80ac
        pc = 0x5b8031; continue;
      case 0x5b8031:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b8031: mov cl, byte ptr [esp + 0x228]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b8038: test cl, cl
        if (!R.zf) { pc = 0x5b8063; continue; } // 5b803a: jne 0x5b8063
        pc = 0x5b803c; continue;
      case 0x5b803c:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b803c: movsx ecx, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x4); // 5b803f: mov byte ptr [esp + 0x10], 4
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b8044: mov byte ptr [esp + 0x11], al
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b8048: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b804f: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x12); // 5b8053: mov byte ptr [esp + 0x13], 0x12
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8058: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b805e: jmp 0x5b81cc
      case 0x5b8063:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8063: movsx eax, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x7); // 5b8066: mov byte ptr [esp + 0x10], 7
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b806b: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x14); // 5b8070: mov byte ptr [esp + 0x12], 0x14
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x16); // 5b8075: mov byte ptr [esp + 0x13], 0x16
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b807a: movsx cx, byte ptr [esp + eax + 0x10]
        pc = 0x5b8080; continue;
      case 0x5b8080:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b8080: mov eax, dword ptr [esp + 0x230]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b8087: mov ebx, dword ptr [esp + 0x18]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 5b808b: test bl, 0x80
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b808e: mov word ptr [eax + 2], cx
        if (!R.zf) { pc = 0x5b81cb; continue; } // 5b8092: jne 0x5b81cb
        pc = 0x5b8098; continue;
      case 0x5b8098:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x800, 32)) | 0; // 5b8098: and ebx, 0x800
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b809e: test bx, bx
        if (R.zf) { pc = 0x5b81d0; continue; } // 5b80a1: je 0x5b81d0
        pc = 0x5b80a7; continue;
      case 0x5b80a7:
        pc = 0x5b81cb; continue; // 5b80a7: jmp 0x5b81cb
      case 0x5b80ac:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 5b80ac: test bl, 0x10
        if (R.zf) { pc = 0x5b8106; continue; } // 5b80af: je 0x5b8106
        pc = 0x5b80b1; continue;
      case 0x5b80b1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b80b1: mov cl, byte ptr [esp + 0x228]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b80b8: test cl, cl
        if (!R.zf) { pc = 0x5b80e5; continue; } // 5b80ba: jne 0x5b80e5
        pc = 0x5b80bc; continue;
      case 0x5b80bc:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b80bc: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x6); // 5b80c3: mov byte ptr [esp + 0x10], 6
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b80c8: movsx ecx, si
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b80cb: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x10); // 5b80d0: mov byte ptr [esp + 0x12], 0x10
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x16); // 5b80d5: mov byte ptr [esp + 0x13], 0x16
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b80da: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b80e0: jmp 0x5b81cc
      case 0x5b80e5:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b80e5: mov byte ptr [esp + 0x10], al
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xe); // 5b80e9: mov byte ptr [esp + 0x11], 0xe
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b80ee: movsx eax, si
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x17); // 5b80f1: mov byte ptr [esp + 0x12], 0x17
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1a); // 5b80f6: mov byte ptr [esp + 0x13], 0x1a
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b80fb: movsx cx, byte ptr [esp + eax + 0x10]
        pc = 0x5b8080; continue; // 5b8101: jmp 0x5b8080
      case 0x5b8106:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 5b8106: test bl, 0x20
        if (R.zf) { pc = 0x5b815f; continue; } // 5b8109: je 0x5b815f
        pc = 0x5b810b; continue;
      case 0x5b810b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b810b: mov cl, byte ptr [esp + 0x228]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b8112: test cl, cl
        if (!R.zf) { pc = 0x5b813d; continue; } // 5b8114: jne 0x5b813d
        pc = 0x5b8116; continue;
      case 0x5b8116:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8116: movsx ecx, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b8119: mov byte ptr [esp + 0x10], al
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b811d: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8124: mov byte ptr [esp + 0x11], dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x13); // 5b8128: mov byte ptr [esp + 0x12], 0x13
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1a); // 5b812d: mov byte ptr [esp + 0x13], 0x1a
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8132: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b8138: jmp 0x5b81cc
      case 0x5b813d:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b813d: movsx eax, si
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xc); // 5b8140: mov byte ptr [esp + 0x10], 0xc
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x13); // 5b8145: mov byte ptr [esp + 0x11], 0x13
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1b); // 5b814a: mov byte ptr [esp + 0x12], 0x1b
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1e); // 5b814f: mov byte ptr [esp + 0x13], 0x1e
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8154: movsx cx, byte ptr [esp + eax + 0x10]
        pc = 0x5b8080; continue; // 5b815a: jmp 0x5b8080
      case 0x5b815f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b815f: mov al, byte ptr [esp + 0x228]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b8166: test al, al
        if (!R.zf) { pc = 0x5b818f; continue; } // 5b8168: jne 0x5b818f
        pc = 0x5b816a; continue;
      case 0x5b816a:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b816a: mov eax, dword ptr [esp + 0x230]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8171: mov byte ptr [esp + 0x10], dl
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8175: movsx ecx, si
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xf); // 5b8178: mov byte ptr [esp + 0x11], 0xf
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x17); // 5b817d: mov byte ptr [esp + 0x12], 0x17
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1f); // 5b8182: mov byte ptr [esp + 0x13], 0x1f
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8187: movsx cx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b81cc; continue; // 5b818d: jmp 0x5b81cc
      case 0x5b818f:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b818f: mov ebx, dword ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xf); // 5b8193: mov byte ptr [esp + 0x10], 0xf
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8198: movsx eax, si
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x18); // 5b819b: mov byte ptr [esp + 0x11], 0x18
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1f); // 5b81a0: mov byte ptr [esp + 0x12], 0x1f
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x22); // 5b81a5: mov byte ptr [esp + 0x13], 0x22
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b81aa: movsx cx, byte ptr [esp + eax + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 5b81b0: mov eax, dword ptr [esp + 0x230]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 5b81b7: test bl, 0x80
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b81ba: mov word ptr [eax + 2], cx
        if (!R.zf) { pc = 0x5b81cb; continue; } // 5b81be: jne 0x5b81cb
        pc = 0x5b81c0; continue;
      case 0x5b81c0:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x800, 32)) | 0; // 5b81c0: and ebx, 0x800
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b81c6: test bx, bx
        if (R.zf) { pc = 0x5b81d0; continue; } // 5b81c9: je 0x5b81d0
        pc = 0x5b81cb; continue;
      case 0x5b81cb:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b81cb: inc ecx
        pc = 0x5b81cc; continue;
      case 0x5b81cc:
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b81cc: mov word ptr [eax + 2], cx
        pc = 0x5b81d0; continue;
      case 0x5b81d0:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b81d0: mov ecx, dword ptr [esp + 0x18]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x80, 8); // 5b81d4: test cl, 0x80
        if (R.zf) { pc = 0x5b81dd; continue; } // 5b81d7: je 0x5b81dd
        pc = 0x5b81d9; continue;
      case 0x5b81d9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5b81d9: xor cl, cl
        pc = 0x5b820c; continue; // 5b81db: jmp 0x5b820c
      case 0x5b81dd:
        R.ebx = ((R.ecx >>> 0)) | 0; // 5b81dd: mov ebx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x100, 32)) | 0; // 5b81df: and ebx, 0x100
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b81e5: test bx, bx
        if (R.zf) { pc = 0x5b81ee; continue; } // 5b81e8: je 0x5b81ee
        pc = 0x5b81ea; continue;
      case 0x5b81ea:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5b81ea: mov cl, 1
        pc = 0x5b820c; continue; // 5b81ec: jmp 0x5b820c
      case 0x5b81ee:
        R.ebx = ((R.ecx >>> 0)) | 0; // 5b81ee: mov ebx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x200, 32)) | 0; // 5b81f0: and ebx, 0x200
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5b81f6: test bx, bx
        if (R.zf) { pc = 0x5b81ff; continue; } // 5b81f9: je 0x5b81ff
        pc = 0x5b81fb; continue;
      case 0x5b81fb:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5b81fb: mov cl, 2
        pc = 0x5b820c; continue; // 5b81fd: jmp 0x5b820c
      case 0x5b81ff:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.logic(((R.ecx >>> 0) & 0xffff) & 0x400, 16)) & 0xffff) << 0)) | 0; // 5b81ff: and cx, 0x400
        R.ecx = ((R.ecx & 0xffff0000) | (((R.neg(((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5b8204: neg cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5b8207: sbb cl, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5b8209: add ecx, 4
        pc = 0x5b820c; continue;
      case 0x5b820c:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5b820c: test di, di
        if (R.zf) { pc = 0x5b8260; continue; } // 5b820f: je 0x5b8260
        pc = 0x5b8211; continue;
      case 0x5b8211:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b8211: mov bl, byte ptr [esp + 0x228]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b8218: test bl, bl
        if (!R.zf) { pc = 0x5b823e; continue; } // 5b821a: jne 0x5b823e
        pc = 0x5b821c; continue;
      case 0x5b821c:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b821c: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b821f: mov byte ptr [esp + 0x10], dl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8223: mov byte ptr [esp + 0x11], dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8227: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b822b: mov byte ptr [esp + 0x13], dl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b822f: mov byte ptr [esp + 0x14], dl
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8233: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b8239: jmp 0x5b8444
      case 0x5b823e:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b823e: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8241: mov byte ptr [esp + 0x10], dl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8245: mov byte ptr [esp + 0x11], dl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8249: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b824d: mov byte ptr [esp + 0x13], dl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8251: mov byte ptr [esp + 0x14], dl
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8255: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b825b: jmp 0x5b8444
      case 0x5b8260:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b8260: mov bl, byte ptr [esp + 0x1c]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x6, 8); // 5b8264: test bl, 6
        if (!R.zf) { pc = 0x5b83a5; continue; } // 5b8267: jne 0x5b83a5
        pc = 0x5b826d; continue;
      case 0x5b826d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x38, 8); // 5b826d: test bl, 0x38
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b8270: mov bl, byte ptr [esp + 0x228]
        if (!R.zf) { pc = 0x5b832a; continue; } // 5b8277: jne 0x5b832a
        pc = 0x5b827d; continue;
      case 0x5b827d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b827d: test bl, bl
        if (!R.zf) { pc = 0x5b82a7; continue; } // 5b827f: jne 0x5b82a7
        pc = 0x5b8281; continue;
      case 0x5b8281:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8281: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x7); // 5b8284: mov byte ptr [esp + 0x10], 7
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b8289: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b828e: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b8292: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x13); // 5b8297: mov byte ptr [esp + 0x14], 0x13
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b829c: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b82a2: jmp 0x5b8444
      case 0x5b82a7:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b82a7: test si, si
        if (R.zf) { pc = 0x5b8304; continue; } // 5b82aa: je 0x5b8304
        pc = 0x5b82ac; continue;
      case 0x5b82ac:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 5b82ac: cmp si, 1
        if (R.zf) { pc = 0x5b8304; continue; } // 5b82b0: je 0x5b8304
        pc = 0x5b82b2; continue;
      case 0x5b82b2:
        R.sub(((R.esi >>> 0) & 0xffff), 0x2, 16); // 5b82b2: cmp si, 2
        if (!R.zf) { pc = 0x5b82de; continue; } // 5b82b6: jne 0x5b82de
        pc = 0x5b82b8; continue;
      case 0x5b82b8:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b82b8: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x3); // 5b82bb: mov byte ptr [esp + 0x10], 3
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xa); // 5b82c0: mov byte ptr [esp + 0x11], 0xa
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b82c5: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x10); // 5b82c9: mov byte ptr [esp + 0x13], 0x10
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x17); // 5b82ce: mov byte ptr [esp + 0x14], 0x17
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b82d3: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b82d9: jmp 0x5b8444
      case 0x5b82de:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b82de: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x6); // 5b82e1: mov byte ptr [esp + 0x10], 6
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b82e6: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b82eb: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b82ef: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x14); // 5b82f4: mov byte ptr [esp + 0x14], 0x14
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b82f9: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b82ff: jmp 0x5b8444
      case 0x5b8304:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8304: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 5b8307: mov byte ptr [esp + 0x10], 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x8); // 5b830c: mov byte ptr [esp + 0x11], 8
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8311: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x12); // 5b8315: mov byte ptr [esp + 0x13], 0x12
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x18); // 5b831a: mov byte ptr [esp + 0x14], 0x18
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b831f: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b8325: jmp 0x5b8444
      case 0x5b832a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b832a: test bl, bl
        if (!R.zf) { pc = 0x5b837f; continue; } // 5b832c: jne 0x5b837f
        pc = 0x5b832e; continue;
      case 0x5b832e:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b832e: test si, si
        if (!R.zf) { pc = 0x5b8359; continue; } // 5b8331: jne 0x5b8359
        pc = 0x5b8333; continue;
      case 0x5b8333:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8333: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x9); // 5b8336: mov byte ptr [esp + 0x10], 9
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b833b: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8340: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b8344: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x11); // 5b8349: mov byte ptr [esp + 0x14], 0x11
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b834e: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b8354: jmp 0x5b8444
      case 0x5b8359:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8359: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x7); // 5b835c: mov byte ptr [esp + 0x10], 7
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b8361: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8366: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b836a: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x13); // 5b836f: mov byte ptr [esp + 0x14], 0x13
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b8374: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b837a: jmp 0x5b8444
      case 0x5b837f:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b837f: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x3); // 5b8382: mov byte ptr [esp + 0x10], 3
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xa); // 5b8387: mov byte ptr [esp + 0x11], 0xa
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b838c: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x10); // 5b8390: mov byte ptr [esp + 0x13], 0x10
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x17); // 5b8395: mov byte ptr [esp + 0x14], 0x17
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b839a: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b83a0: jmp 0x5b8444
      case 0x5b83a5:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b83a5: mov bl, byte ptr [esp + 0x228]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5b83ac: test bl, bl
        if (!R.zf) { pc = 0x5b83fb; continue; } // 5b83ae: jne 0x5b83fb
        pc = 0x5b83b0; continue;
      case 0x5b83b0:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b83b0: test si, si
        if (!R.zf) { pc = 0x5b83d8; continue; } // 5b83b3: jne 0x5b83d8
        pc = 0x5b83b5; continue;
      case 0x5b83b5:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b83b5: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x9); // 5b83b8: mov byte ptr [esp + 0x10], 9
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b83bd: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b83c2: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b83c6: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x11); // 5b83cb: mov byte ptr [esp + 0x14], 0x11
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b83d0: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b83d6: jmp 0x5b8444
      case 0x5b83d8:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b83d8: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x7); // 5b83db: mov byte ptr [esp + 0x10], 7
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b83e0: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b83e5: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b83e9: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x13); // 5b83ee: mov byte ptr [esp + 0x14], 0x13
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b83f3: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b83f9: jmp 0x5b8444
      case 0x5b83fb:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b83fb: test si, si
        if (!R.zf) { pc = 0x5b8423; continue; } // 5b83fe: jne 0x5b8423
        pc = 0x5b8400; continue;
      case 0x5b8400:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8400: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x6); // 5b8403: mov byte ptr [esp + 0x10], 6
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xb); // 5b8408: mov byte ptr [esp + 0x11], 0xb
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b840d: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xf); // 5b8411: mov byte ptr [esp + 0x13], 0xf
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x14); // 5b8416: mov byte ptr [esp + 0x14], 0x14
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b841b: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue; // 5b8421: jmp 0x5b8444
      case 0x5b8423:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b8423: movsx ecx, cl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x3); // 5b8426: mov byte ptr [esp + 0x10], 3
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0xa); // 5b842b: mov byte ptr [esp + 0x11], 0xa
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5b8430: mov byte ptr [esp + 0x12], dl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x10); // 5b8434: mov byte ptr [esp + 0x13], 0x10
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x17); // 5b8439: mov byte ptr [esp + 0x14], 0x17
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5b843e: movsx dx, byte ptr [esp + ecx + 0x10]
        pc = 0x5b8444; continue;
      case 0x5b8444:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5b8444: test di, di
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5b8447: mov word ptr [eax], dx
        if (R.zf) { pc = 0x5b8455; continue; } // 5b844a: je 0x5b8455
        pc = 0x5b844c; continue;
      case 0x5b844c:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b844c: test si, si
        if (!R.cLE) { pc = 0x5b84d7; continue; } // 5b844f: jg 0x5b84d7
        pc = 0x5b8455; continue;
      case 0x5b8455:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b8455: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x6, 8); // 5b8459: test cl, 6
        if (R.zf) { pc = 0x5b8463; continue; } // 5b845c: je 0x5b8463
        pc = 0x5b845e; continue;
      case 0x5b845e:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b845e: test si, si
        if (R.zf) { pc = 0x5b84d7; continue; } // 5b8461: je 0x5b84d7
        pc = 0x5b8463; continue;
      case 0x5b8463:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8); // 5b8463: test cl, 0x40
        if (R.zf) { pc = 0x5b849c; continue; } // 5b8466: je 0x5b849c
        pc = 0x5b8468; continue;
      case 0x5b8468:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5b8468: mov ecx, dword ptr [esp + 0x18]
        R.edx = ((R.ecx >>> 0)) | 0; // 5b846c: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x100, 32)) | 0; // 5b846e: and edx, 0x100
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b8474: test dx, dx
        if (!R.zf) { pc = 0x5b8491; continue; } // 5b8477: jne 0x5b8491
        pc = 0x5b8479; continue;
      case 0x5b8479:
        R.edx = ((R.ecx >>> 0)) | 0; // 5b8479: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 5b847b: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b8481: test dx, dx
        if (!R.zf) { pc = 0x5b8491; continue; } // 5b8484: jne 0x5b8491
        pc = 0x5b8486; continue;
      case 0x5b8486:
        R.ecx = (R.logic((R.ecx >>> 0) & 0x400, 32)) | 0; // 5b8486: and ecx, 0x400
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b848c: test cx, cx
        if (R.zf) { pc = 0x5b849c; continue; } // 5b848f: je 0x5b849c
        pc = 0x5b8491; continue;
      case 0x5b8491:
        R.sub(((R.esi >>> 0) & 0xffff), 0x3, 16); // 5b8491: cmp si, 3
        if (!R.zf) { pc = 0x5b849c; continue; } // 5b8495: jne 0x5b849c
        pc = 0x5b8497; continue;
      case 0x5b8497:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5b8497: cmp bl, 1
        if (R.zf) { pc = 0x5b84d7; continue; } // 5b849a: je 0x5b84d7
        pc = 0x5b849c; continue;
      case 0x5b849c:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5b849c: test di, di
        if (!R.zf) { pc = 0x5b850a; continue; } // 5b849f: jne 0x5b850a
        pc = 0x5b84a1; continue;
      case 0x5b84a1:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 5b84a1: test bp, bp
        if (!R.zf) { pc = 0x5b84c9; continue; } // 5b84a4: jne 0x5b84c9
        pc = 0x5b84a6; continue;
      case 0x5b84a6:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b84a6: movsx ecx, word ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffb, 32)) | 0; // 5b84a9: add ecx, -5
        pc = 0x5b84ac; continue;
      case 0x5b84ac:
        R.sub((R.ecx >>> 0), 0x2, 32); // 5b84ac: cmp ecx, 2
        if (R.cLE) { pc = 0x5b84bb; continue; } // 5b84af: jle 0x5b84bb
        pc = 0x5b84b1; continue;
      case 0x5b84b1:
        R.sub((R.ecx >>> 0), 0x11, 32); // 5b84b1: cmp ecx, 0x11
        if (!R.cL) { pc = 0x5b84c2; continue; } // 5b84b4: jge 0x5b84c2
        pc = 0x5b84b6; continue;
      case 0x5b84b6:
        R.sub((R.ecx >>> 0), 0x2, 32); // 5b84b6: cmp ecx, 2
        if (!R.cLE) { pc = 0x5b8507; continue; } // 5b84b9: jg 0x5b8507
        pc = 0x5b84bb; continue;
      case 0x5b84bb:
        R.ecx = (0x2) | 0; // 5b84bb: mov ecx, 2
        pc = 0x5b8507; continue; // 5b84c0: jmp 0x5b8507
      case 0x5b84c2:
        R.ecx = (0x11) | 0; // 5b84c2: mov ecx, 0x11
        pc = 0x5b8507; continue; // 5b84c7: jmp 0x5b8507
      case 0x5b84c9:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2, 16); // 5b84c9: cmp bp, 2
        if (!R.zf) { pc = 0x5b850a; continue; } // 5b84cd: jne 0x5b850a
        pc = 0x5b84cf; continue;
      case 0x5b84cf:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b84cf: movsx ecx, word ptr [eax]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5b84d2: add ecx, 5
        pc = 0x5b84ec; continue; // 5b84d5: jmp 0x5b84ec
      case 0x5b84d7:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 5b84d7: test bp, bp
        if (!R.zf) { pc = 0x5b84e2; continue; } // 5b84da: jne 0x5b84e2
        pc = 0x5b84dc; continue;
      case 0x5b84dc:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b84dc: movsx ecx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5b84df: dec ecx
        pc = 0x5b84ac; continue; // 5b84e0: jmp 0x5b84ac
      case 0x5b84e2:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2, 16); // 5b84e2: cmp bp, 2
        if (!R.zf) { pc = 0x5b850a; continue; } // 5b84e6: jne 0x5b850a
        pc = 0x5b84e8; continue;
      case 0x5b84e8:
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b84e8: movsx ecx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5b84eb: inc ecx
        pc = 0x5b84ec; continue;
      case 0x5b84ec:
        R.sub((R.ecx >>> 0), 0x9, 32); // 5b84ec: cmp ecx, 9
        if (R.cLE) { pc = 0x5b84fb; continue; } // 5b84ef: jle 0x5b84fb
        pc = 0x5b84f1; continue;
      case 0x5b84f1:
        R.sub((R.ecx >>> 0), 0x18, 32); // 5b84f1: cmp ecx, 0x18
        if (!R.cL) { pc = 0x5b8502; continue; } // 5b84f4: jge 0x5b8502
        pc = 0x5b84f6; continue;
      case 0x5b84f6:
        R.sub((R.ecx >>> 0), 0x9, 32); // 5b84f6: cmp ecx, 9
        if (!R.cLE) { pc = 0x5b8507; continue; } // 5b84f9: jg 0x5b8507
        pc = 0x5b84fb; continue;
      case 0x5b84fb:
        R.ecx = (0x9) | 0; // 5b84fb: mov ecx, 9
        pc = 0x5b8507; continue; // 5b8500: jmp 0x5b8507
      case 0x5b8502:
        R.ecx = (0x18) | 0; // 5b8502: mov ecx, 0x18
        pc = 0x5b8507; continue;
      case 0x5b8507:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b8507: mov word ptr [eax], cx
        pc = 0x5b850a; continue;
      case 0x5b850a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b850a: mov cx, word ptr [eax]
        R.edi = (R.pop()) | 0; // 5b850d: pop edi
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b850e: test cx, cx
        R.ebx = (R.pop()) | 0; // 5b8511: pop ebx
        if (R.cLE) { pc = 0x5b8526; continue; } // 5b8512: jle 0x5b8526
        pc = 0x5b8514; continue;
      case 0x5b8514:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8514: movsx edx, cx
        R.sub((R.edx >>> 0), 0x1a, 32); // 5b8517: cmp edx, 0x1a
        if (!R.cL) { pc = 0x5b852a; continue; } // 5b851a: jge 0x5b852a
        pc = 0x5b851c; continue;
      case 0x5b851c:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b851c: test cx, cx
        if (R.cLE) { pc = 0x5b8526; continue; } // 5b851f: jle 0x5b8526
        pc = 0x5b8521; continue;
      case 0x5b8521:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8521: movsx ecx, cx
        pc = 0x5b852f; continue; // 5b8524: jmp 0x5b852f
      case 0x5b8526:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b8526: xor ecx, ecx
        pc = 0x5b852f; continue; // 5b8528: jmp 0x5b852f
      case 0x5b852a:
        R.ecx = (0x1a) | 0; // 5b852a: mov ecx, 0x1a
        pc = 0x5b852f; continue;
      case 0x5b852f:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b852f: mov word ptr [eax], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b8532: mov cx, word ptr [eax + 2]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b8536: test cx, cx
        if (R.cLE) { pc = 0x5b855d; continue; } // 5b8539: jle 0x5b855d
        pc = 0x5b853b; continue;
      case 0x5b853b:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b853b: movsx edx, cx
        R.sub((R.edx >>> 0), 0x23, 32); // 5b853e: cmp edx, 0x23
        if (!R.cL) { pc = 0x5b8571; continue; } // 5b8541: jge 0x5b8571
        pc = 0x5b8543; continue;
      case 0x5b8543:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 5b8543: test cx, cx
        if (R.cLE) { pc = 0x5b855d; continue; } // 5b8546: jle 0x5b855d
        pc = 0x5b8548; continue;
      case 0x5b8548:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b8548: movsx ecx, cx
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b854b: mov word ptr [eax + 2], cx
        R.esi = (R.pop()) | 0; // 5b854f: pop esi
        R.eax = (0x1) | 0; // 5b8550: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5b8555: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5b8556: add esp, 0x210
        return R.ret(0); // 5b855c: ret 
      case 0x5b855d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b855d: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 5b855f: pop esi
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b8560: mov word ptr [eax + 2], cx
        R.eax = (0x1) | 0; // 5b8564: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5b8569: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5b856a: add esp, 0x210
        return R.ret(0); // 5b8570: ret 
      case 0x5b8571:
        R.ecx = (0x23) | 0; // 5b8571: mov ecx, 0x23
        R.esi = (R.pop()) | 0; // 5b8576: pop esi
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b8577: mov word ptr [eax + 2], cx
        R.eax = (0x1) | 0; // 5b857b: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5b8580: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5b8581: add esp, 0x210
        return R.ret(0); // 5b8587: ret 
      case 0x5b8588:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5b8588: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 5b858c: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 5b8593: push eax
        R.push((R.ecx >>> 0)); // 5b8594: push ecx
        R.push(0x0); // 5b8595: push 0
        R.push(0x0); // 5b8597: push 0
        R.push(0x9cc3dc); // 5b8599: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b859e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b85a3: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5b85a6: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 5b85aa: lea eax, [esp + 0x118]
        R.push(0xf19); // 5b85b1: push 0xf19
        R.push((R.edx >>> 0)); // 5b85b6: push edx
        R.push((R.eax >>> 0)); // 5b85b7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b85b8: call 0x90d130
        R.push((R.eax >>> 0)); // 5b85bd: push eax
        R.push(0x9870e8); // 5b85be: push 0x9870e8
        R.push(0xae24d0); // 5b85c3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b85c8: call 0x944c9f
        R.push(0x0); // 5b85cd: push 0
        R.push(0xae24d0); // 5b85cf: push 0xae24d0
        R.push(0x9870e0); // 5b85d4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b85d9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b85de: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b85e1: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b85eb: xor eax, eax
        R.esi = (R.pop()) | 0; // 5b85ed: pop esi
        R.ebp = (R.pop()) | 0; // 5b85ee: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5b85ef: add esp, 0x210
        return R.ret(0); // 5b85f5: ret 
      default: throw new Error(`f_5b7e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
