// 0x6a1b00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 544820=1, 77bbe0=2tc, 785790=2tc, 7858c0=3tc, 7863f0=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a1b00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a1b00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6a1b00:
        R.eax = (0) | 0; // 6a1b00: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6a1b06: push -1
        R.push(0x95cdeb); // 6a1b08: push 0x95cdeb
        R.push((R.eax >>> 0)); // 6a1b0d: push eax
        /* fs */ // 6a1b0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe8, 32)) | 0; // 6a1b15: sub esp, 0xe8
        R.push((R.ebx >>> 0)); // 6a1b1b: push ebx
        R.push((R.esi >>> 0)); // 6a1b1c: push esi
        R.esi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 6a1b1d: mov esi, dword ptr [esp + 0x100]
        R.push((R.edi >>> 0)); // 6a1b24: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6a1b25: test esi, esi
        if (R.zf) { pc = 0x6a1d40; continue; } // 6a1b27: je 0x6a1d40
        pc = 0x6a1b2d; continue;
      case 0x6a1b2d:
        R.edi = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 6a1b2d: mov edi, dword ptr [esp + 0x110]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a1b34: test edi, edi
        if (R.zf) { pc = 0x6a1d40; continue; } // 6a1b36: je 0x6a1d40
        pc = 0x6a1b3c; continue;
      case 0x6a1b3c:
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 6a1b3c: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 6a1b41: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a1b47: mov dx, word ptr [0xae2c92]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6a1b4e: mov dword ptr [esp + 0xc], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6a1b52: mov dword ptr [esp + 0x10], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6a1b56: mov cx, word ptr [esp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 6a1b5b: cmp cx, dx
        if (!R.cBE) { pc = 0x6a1d40; continue; } // 6a1b5e: ja 0x6a1d40
        pc = 0x6a1b64; continue;
      case 0x6a1b64:
        if (R.cf) { pc = 0x6a1b7c; continue; } // 6a1b64: jb 0x6a1b7c
        pc = 0x6a1b66; continue;
      case 0x6a1b66:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6a1b66: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c90) | 0) >>> 0), 16); // 6a1b68: cmp ax, word ptr [0xae2c90]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6a1b6f: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 6a1b72: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a1b74: test eax, eax
        if (!R.zf) { pc = 0x6a1d40; continue; } // 6a1b76: jne 0x6a1d40
        pc = 0x6a1b7c; continue;
      case 0x6a1b7c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x108) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a1b7c: mov bl, byte ptr [esp + 0x108]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6a1b83: cmp bl, 5
        if (R.zf) { pc = 0x6a1d40; continue; } // 6a1b86: je 0x6a1d40
        pc = 0x6a1b8c; continue;
      case 0x6a1b8c:
        R.push(0x0); // 6a1b8c: push 0
        R.push(0x1770); // 6a1b8e: push 0x1770
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1b93: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a1b97: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a1b9c: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1b9e: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 6a1ba2: push eax
        R.push(0x0); // 6a1ba3: push 0
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, 0x0); // 6a1ba5: mov dword ptr [esp + 0x104], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1bb0: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a1bb5: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a1bb8: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1bbb: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a1bbf: push edx
        R.push(0x1); // 6a1bc0: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1bc2: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a1bc7: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 6a1bca: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 6a1bcd: push ecx
        R.push(0x2); // 6a1bce: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1bd0: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1bd4: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 6a1bd9: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1bdc: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 6a1be0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 6a1be3: push eax
        R.push(0x3); // 6a1be4: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1be6: call 0x785790
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6a1beb: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 6a1bee: push ecx
        R.push(0x4); // 6a1bef: push 4
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1bf1: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1bf5: call 0x785790
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a1bfa: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1bfc: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a1c00: push edx
        R.push(0x5); // 6a1c01: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c03: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x114) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a1c08: movsx eax, byte ptr [esp + 0x114]
        R.push((R.eax >>> 0)); // 6a1c10: push eax
        R.push(0x7); // 6a1c11: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1c13: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c17: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 6a1c1c: mov eax, dword ptr [edi + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a1c22: test eax, eax
        if (R.zf) { pc = 0x6a1c5f; continue; } // 6a1c24: je 0x6a1c5f
        pc = 0x6a1c26; continue;
      case 0x6a1c26:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6a1c26: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a1c29: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1c2c: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a1c30: push edx
        R.push(0x8); // 6a1c31: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c33: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 6a1c38: mov eax, dword ptr [edi + 0xbf]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 6a1c3e: mov ecx, dword ptr [eax + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a1c41: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1c44: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a1c48: push edx
        R.push(0x9); // 6a1c49: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c4b: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xbf) | 0) >>> 0)) | 0; // 6a1c50: mov eax, dword ptr [edi + 0xbf]
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 6a1c56: mov ecx, dword ptr [eax + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 6a1c59: mov edx, dword ptr [ecx + 0x33]
        R.push((R.edx >>> 0)); // 6a1c5c: push edx
        pc = 0x6a1c7b; continue; // 6a1c5d: jmp 0x6a1c7b
      case 0x6a1c5f:
        R.push(0xffffffff); // 6a1c5f: push -1
        R.push(0x8); // 6a1c61: push 8
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1c63: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c67: call 0x785790
        R.push(0xffffffff); // 6a1c6c: push -1
        R.push(0x9); // 6a1c6e: push 9
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1c70: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c74: call 0x785790
        R.push(0xffffffff); // 6a1c79: push -1
        pc = 0x6a1c7b; continue;
      case 0x6a1c7b:
        R.push(0xa); // 6a1c7b: push 0xa
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1c7d: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c81: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a1c86: movsx eax, byte ptr [esp + 0x10c]
        R.push((R.eax >>> 0)); // 6a1c8e: push eax
        R.push(0xb); // 6a1c8f: push 0xb
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1c91: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1c95: call 0x785790
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6a1c9a: mov ecx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a1ca0: mov eax, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 6a1ca2: add ecx, -0x10
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6a1ca5: cmp eax, ecx
        if (R.cL) { pc = 0x6a1cf1; continue; } // 6a1ca7: jl 0x6a1cf1
        pc = 0x6a1ca9; continue;
      case 0x6a1ca9:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6a1ca9: mov eax, dword ptr [esi + 4]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 6a1cac: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 6a1cb0: push edx
        R.push((R.eax >>> 0)); // 6a1cb1: push eax
        R.push(0xd); // 6a1cb2: push 0xd
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a1cb4: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0xd); // 6a1cb8: mov byte ptr [esp + 0x18], 0xd
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 6a1cbd: call 0x7858c0
        R.ecx = (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 6a1cc2: movsx ecx, byte ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 6a1cc7: push ecx
        R.push(0xc); // 6a1cc8: push 0xc
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6a1cca: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a1cce: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 6a1cd3: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6a1cd6: mov ecx, dword ptr [esp + 0xc]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 6a1cda: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 6a1cde: push edx
        R.push((R.eax >>> 0)); // 6a1cdf: push eax
        R.push((R.ecx >>> 0)); // 6a1ce0: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6a1ce1: lea ecx, [esp + 0x20]
        R.call(0x7858c0, { n: 3, thisEcx: true, calleeClean: true }); // 6a1ce5: call 0x7858c0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6a1cea: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6a1cee: push edx
        pc = 0x6a1d35; continue; // 6a1cef: jmp 0x6a1d35
      case 0x6a1cf1:
        R.push((R.edi >>> 0)); // 6a1cf1: push edi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 6a1cf2: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a1cf7: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6a1cfa: test al, al
        if (R.zf) { pc = 0x6a1d40; continue; } // 6a1cfc: je 0x6a1d40
        pc = 0x6a1cfe; continue;
      case 0x6a1cfe:
        R.push((R.edi >>> 0)); // 6a1cfe: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a1cff: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a1d04: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a1d07: test eax, eax
        if (!R.zf) { pc = 0x6a1d30; continue; } // 6a1d09: jne 0x6a1d30
        pc = 0x6a1d0b; continue;
      case 0x6a1d0b:
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0x1c52, 16); // 6a1d0b: cmp word ptr [edi + 0x80], 0x1c52
        if (!R.cLE) { pc = 0x6a1d30; continue; } // 6a1d14: jg 0x6a1d30
        pc = 0x6a1d16; continue;
      case 0x6a1d16:
        R.edi = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 6a1d16: mov edi, dword ptr [edi + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6a1d19: test edi, edi
        if (R.zf) { pc = 0x6a1d40; continue; } // 6a1d1b: je 0x6a1d40
        pc = 0x6a1d1d; continue;
      case 0x6a1d1d:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a1d1d: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6a1d23: lea eax, [esp + 0x14]
        R.push((R.edi >>> 0)); // 6a1d27: push edi
        R.push((R.eax >>> 0)); // 6a1d28: push eax
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 6a1d29: call 0x7863f0
        pc = 0x6a1d40; continue; // 6a1d2e: jmp 0x6a1d40
      case 0x6a1d30:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a1d30: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6a1d34: push ecx
        pc = 0x6a1d35; continue;
      case 0x6a1d35:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a1d35: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 6a1d3b: call 0x786780
        pc = 0x6a1d40; continue;
      case 0x6a1d40:
        R.ecx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 6a1d40: mov ecx, dword ptr [esp + 0xf4]
        R.edi = (R.pop()) | 0; // 6a1d47: pop edi
        R.esi = (R.pop()) | 0; // 6a1d48: pop esi
        R.ebx = (R.pop()) | 0; // 6a1d49: pop ebx
        /* fs */ // 6a1d4a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf4, 32)) | 0; // 6a1d51: add esp, 0xf4
        return R.ret(5); // 6a1d57: ret 0x14
      default: throw new Error(`f_6a1b00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
