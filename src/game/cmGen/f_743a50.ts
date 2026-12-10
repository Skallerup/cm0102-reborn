// 0x743a50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ca470=2c, 4cf5f0=2tc, 54cdb0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_743a50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x743a50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x743a50:
        R.eax = (0) | 0; // 743a50: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 743a56: push -1
        R.push(0x95d7db); // 743a58: push 0x95d7db
        R.push((R.eax >>> 0)); // 743a5d: push eax
        /* fs */ // 743a5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x15c, 32)) | 0; // 743a65: sub esp, 0x15c
        R.push((R.ebp >>> 0)); // 743a6b: push ebp
        R.push((R.esi >>> 0)); // 743a6c: push esi
        R.push((R.edi >>> 0)); // 743a6d: push edi
        R.edi = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 743a6e: mov edi, dword ptr [esp + 0x178]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 743a75: test edi, edi
        if (R.zf) { pc = 0x743d14; continue; } // 743a77: je 0x743d14
        pc = 0x743a7d; continue;
      case 0x743a7d:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 743a7d: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 743a80: test eax, eax
        if (R.zf) { pc = 0x743d14; continue; } // 743a82: je 0x743d14
        pc = 0x743a88; continue;
      case 0x743a88:
        R.esi = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 743a88: mov esi, dword ptr [esp + 0x17c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 743a8f: test esi, esi
        if (R.zf) { pc = 0x743d14; continue; } // 743a91: je 0x743d14
        pc = 0x743a97; continue;
      case 0x743a97:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 743a97: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 743a9d: test eax, eax
        if (R.zf) { pc = 0x743d14; continue; } // 743a9f: je 0x743d14
        pc = 0x743aa5; continue;
      case 0x743aa5:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 743aa5: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 743aab: push esi
        R.push((R.edi >>> 0)); // 743aac: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 743aad: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 743ab2: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 743ab4: test ebp, ebp
        if (R.zf) { pc = 0x743d14; continue; } // 743ab6: je 0x743d14
        pc = 0x743abc; continue;
      case 0x743abc:
        R.push(0x0); // 743abc: push 0
        R.push(0xbdc); // 743abe: push 0xbdc
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 743ac3: lea ecx, [esp + 0x18]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 743ac7: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 743acc: mov eax, dword ptr [ebp + 0x45]
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x0); // 743acf: mov dword ptr [esp + 0x170], 0
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 743ada: test ah, 0x20
        if (!R.zf) { pc = 0x743ae3; continue; } // 743add: jne 0x743ae3
        pc = 0x743adf; continue;
      case 0x743adf:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 743adf: test al, 8
        if (R.zf) { pc = 0x743b01; continue; } // 743ae1: je 0x743b01
        pc = 0x743ae3; continue;
      case 0x743ae3:
        R.sub(R.m.u8(((R.edi + 0x5b) | 0) >>> 0), 0xa, 8); // 743ae3: cmp byte ptr [edi + 0x5b], 0xa
        if (!R.cL) { pc = 0x743b01; continue; } // 743ae7: jge 0x743b01
        pc = 0x743ae9; continue;
      case 0x743ae9:
        R.sub(R.m.u8(((R.edi + 0x5d) | 0) >>> 0), 0xa, 8); // 743ae9: cmp byte ptr [edi + 0x5d], 0xa
        if (R.cLE) { pc = 0x743b01; continue; } // 743aed: jle 0x743b01
        pc = 0x743aef; continue;
      case 0x743aef:
        R.sub(R.m.u8(((R.edi + 0x59) | 0) >>> 0), 0xf, 8); // 743aef: cmp byte ptr [edi + 0x59], 0xf
        if (!R.cL) { pc = 0x743b01; continue; } // 743af3: jge 0x743b01
        pc = 0x743af5; continue;
      case 0x743af5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743af5: mov al, byte ptr [edi + 0x18]
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x1); // 743af8: mov byte ptr [esp + 0xf], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x17, 8); // 743afd: cmp al, 0x17
        if (!R.cLE) { pc = 0x743b06; continue; } // 743aff: jg 0x743b06
        pc = 0x743b01; continue;
      case 0x743b01:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 743b01: mov byte ptr [esp + 0xf], 0
        pc = 0x743b06; continue;
      case 0x743b06:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 743b06: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 743b08: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 743b0c: push eax
        R.push(0x0); // 743b0d: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743b0f: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 743b14: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 743b17: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 743b1a: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 743b1e: push edx
        R.push(0x1); // 743b1f: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743b21: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 743b26: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 743b29: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 743b2c: push ecx
        R.push(0x2); // 743b2d: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 743b2f: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743b33: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 743b38: mov eax, dword ptr [edi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 743b3b: test eax, eax
        if (R.zf) { pc = 0x743b45; continue; } // 743b3d: je 0x743b45
        pc = 0x743b3f; continue;
      case 0x743b3f:
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 743b3f: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 743b42: push edx
        pc = 0x743b47; continue; // 743b43: jmp 0x743b47
      case 0x743b45:
        R.push(0xffffffff); // 743b45: push -1
        pc = 0x743b47; continue;
      case 0x743b47:
        R.push(0x3); // 743b47: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 743b49: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743b4d: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 743b52: mov eax, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 743b54: push ebx
        R.push((R.eax >>> 0)); // 743b55: push eax
        R.push(0x4); // 743b56: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 743b58: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743b5c: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 743b61: mov ecx, dword ptr [edi + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x188) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743b64: mov bl, byte ptr [esp + 0x188]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 743b6b: mov ax, word ptr [ecx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 743b6f: cmp ax, 0x109a
        if (R.cLE) { pc = 0x743c12; continue; } // 743b73: jle 0x743c12
        pc = 0x743b79; continue;
      case 0x743b79:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x80) | 0) >>> 0), 16); // 743b79: cmp ax, word ptr [esi + 0x80]
        if (R.cLE) { pc = 0x743c12; continue; } // 743b80: jle 0x743c12
        pc = 0x743b86; continue;
      case 0x743b86:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 743b86: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 743b8c: push ebp
        R.push((R.edi >>> 0)); // 743b8d: push edi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 743b8e: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 743b93: cmp al, 1
        if (R.zf) { pc = 0x743ba8; continue; } // 743b95: je 0x743ba8
        pc = 0x743b97; continue;
      case 0x743b97:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 743b97: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 743b9d: push ebp
        R.push((R.edi >>> 0)); // 743b9e: push edi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 743b9f: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 743ba4: cmp al, 2
        if (!R.zf) { pc = 0x743c12; continue; } // 743ba6: jne 0x743c12
        pc = 0x743ba8; continue;
      case 0x743ba8:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x16, 8); // 743ba8: cmp byte ptr [edi + 0x18], 0x16
        if (R.cLE) { pc = 0x743c12; continue; } // 743bac: jle 0x743c12
        pc = 0x743bae; continue;
      case 0x743bae:
        R.sub(R.m.u8(((R.edi + 0x59) | 0) >>> 0), 0xa, 8); // 743bae: cmp byte ptr [edi + 0x59], 0xa
        if (!R.cL) { pc = 0x743bd5; continue; } // 743bb2: jge 0x743bd5
        pc = 0x743bb4; continue;
      case 0x743bb4:
        R.sub(R.m.u8(((R.edi + 0x57) | 0) >>> 0), 0xf, 8); // 743bb4: cmp byte ptr [edi + 0x57], 0xf
        if (R.cLE) { pc = 0x743bd5; continue; } // 743bb8: jle 0x743bd5
        pc = 0x743bba; continue;
      case 0x743bba:
        R.sub(R.m.u8(((R.edi + 0x5d) | 0) >>> 0), 0x6, 8); // 743bba: cmp byte ptr [edi + 0x5d], 6
        if (!R.cL) { pc = 0x743bd5; continue; } // 743bbe: jge 0x743bd5
        pc = 0x743bc0; continue;
      case 0x743bc0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743bc0: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 743bc4: test al, al
        if (R.zf) { pc = 0x743bd1; continue; } // 743bc6: je 0x743bd1
        pc = 0x743bc8; continue;
      case 0x743bc8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 743bc8: cmp bl, 2
        if (!R.zf) { pc = 0x743bd1; continue; } // 743bcb: jne 0x743bd1
        pc = 0x743bcd; continue;
      case 0x743bcd:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 743bcd: mov al, 3
        pc = 0x743c14; continue; // 743bcf: jmp 0x743c14
      case 0x743bd1:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 743bd1: mov al, 1
        pc = 0x743c14; continue; // 743bd3: jmp 0x743c14
      case 0x743bd5:
        R.edx = (R.m.u32(((R.edi + 0x42) | 0) >>> 0)) | 0; // 743bd5: mov edx, dword ptr [edi + 0x42]
        R.eax = (R.m.u32(((R.edi + 0x3e) | 0) >>> 0)) | 0; // 743bd8: mov eax, dword ptr [edi + 0x3e]
        R.push((R.edx >>> 0)); // 743bdb: push edx
        R.push((R.eax >>> 0)); // 743bdc: push eax
        R.ecx = (0xae2c90) | 0; // 743bdd: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 743be2: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x3e8, 32); // 743be7: cmp eax, 0x3e8
        if (R.cLE) { pc = 0x743c12; continue; } // 743bec: jle 0x743c12
        pc = 0x743bee; continue;
      case 0x743bee:
        R.sub(R.m.u8(((R.edi + 0x59) | 0) >>> 0), 0xf, 8); // 743bee: cmp byte ptr [edi + 0x59], 0xf
        if (R.cLE) { pc = 0x743c12; continue; } // 743bf2: jle 0x743c12
        pc = 0x743bf4; continue;
      case 0x743bf4:
        R.logic(R.m.u32(((R.ebp + 0x45) | 0) >>> 0) & 0x181, 32); // 743bf4: test dword ptr [ebp + 0x45], 0x181
        if (!R.zf) { pc = 0x743c12; continue; } // 743bfb: jne 0x743c12
        pc = 0x743bfd; continue;
      case 0x743bfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743bfd: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 743c01: test al, al
        if (R.zf) { pc = 0x743c0e; continue; } // 743c03: je 0x743c0e
        pc = 0x743c05; continue;
      case 0x743c05:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 743c05: cmp bl, 2
        if (!R.zf) { pc = 0x743c0e; continue; } // 743c08: jne 0x743c0e
        pc = 0x743c0a; continue;
      case 0x743c0a:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 743c0a: mov al, 4
        pc = 0x743c14; continue; // 743c0c: jmp 0x743c14
      case 0x743c0e:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 743c0e: mov al, 2
        pc = 0x743c14; continue; // 743c10: jmp 0x743c14
      case 0x743c12:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 743c12: xor al, al
        pc = 0x743c14; continue;
      case 0x743c14:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 743c14: movsx ecx, al
        R.push((R.ecx >>> 0)); // 743c17: push ecx
        R.push(0x5); // 743c18: push 5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 743c1a: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c1e: call 0x785790
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 743c23: movsx edx, bl
        R.push((R.edx >>> 0)); // 743c26: push edx
        R.push(0x6); // 743c27: push 6
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 743c29: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c2d: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 743c32: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 743c34: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 743c37: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 743c3a: mov eax, dword ptr [0xb67a44]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 743c3f: mov ecx, dword ptr [eax]
        R.sub(R.m.u16(((R.edx + R.ecx + 0x6) | 0) >>> 0), 0xfa0, 16); // 743c41: cmp word ptr [edx + ecx + 6], 0xfa0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743c48: lea ecx, [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 743c4c: setl al
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 743c4f: movsx edx, al
        R.push((R.edx >>> 0)); // 743c52: push edx
        R.push(0x7); // 743c53: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c55: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x184) | 0) >>> 0)) | 0; // 743c5a: mov eax, dword ptr [esp + 0x184]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743c61: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 743c65: push eax
        R.push(0x8); // 743c66: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c68: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 743c6d: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 743c73: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743c75: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 743c79: push edx
        R.push(0x9); // 743c7a: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c7c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 743c81: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 743c87: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 743c8a: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743c8d: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 743c91: push edx
        R.push(0xa); // 743c92: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743c94: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 743c99: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 743c9f: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 743ca2: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743ca5: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 743ca9: push edx
        R.push(0xb); // 743caa: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743cac: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 743cb1: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 743cb7: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 743cba: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743cbd: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 743cc1: push edx
        R.push(0xc); // 743cc2: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743cc4: call 0x785790
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 743cc9: mov ecx, dword ptr [0xde1f54]
        R.ebx = (R.pop()) | 0; // 743ccf: pop ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 743cd0: test ecx, ecx
        if (R.zf) { pc = 0x743ceb; continue; } // 743cd2: je 0x743ceb
        pc = 0x743cd4; continue;
      case 0x743cd4:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 743cd4: lea eax, [esp + 0xf0]
        R.push(0x1e); // 743cdb: push 0x1e
        R.push((R.eax >>> 0)); // 743cdd: push eax
        R.push(0x21a); // 743cde: push 0x21a
        R.push((R.edi >>> 0)); // 743ce3: push edi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 743ce4: call 0x8d1da0
        pc = 0x743ced; continue; // 743ce9: jmp 0x743ced
      case 0x743ceb:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 743ceb: xor al, al
        pc = 0x743ced; continue;
      case 0x743ced:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 743ced: test al, al
        if (R.cLE) { pc = 0x743d14; continue; } // 743cef: jle 0x743d14
        pc = 0x743cf1; continue;
      case 0x743cf1:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 743cf1: lea esi, [esp + 0xf0]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 743cf8: movsx edi, al
        pc = 0x743cfb; continue;
      case 0x743cfb:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 743cfb: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 743cfd: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 743d01: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 743d02: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 743d08: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 743d09: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 743d0e: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 743d11: dec edi
        if (!R.zf) { pc = 0x743cfb; continue; } // 743d12: jne 0x743cfb
        pc = 0x743d14; continue;
      case 0x743d14:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 743d14: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 743d1b: pop edi
        R.esi = (R.pop()) | 0; // 743d1c: pop esi
        R.ebp = (R.pop()) | 0; // 743d1d: pop ebp
        /* fs */ // 743d1e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x168, 32)) | 0; // 743d25: add esp, 0x168
        return R.ret(4); // 743d2b: ret 0x10
      default: throw new Error(`f_743a50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
