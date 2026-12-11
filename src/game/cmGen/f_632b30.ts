// 0x632b30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 92fe80=11tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632b30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632b30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632b30:
        R.push(0xffffffff); // 632b30: push -1
        R.push(0x95b2c4); // 632b32: push 0x95b2c4
        R.eax = (0) | 0; // 632b37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 632b3d: push eax
        /* fs */ // 632b3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 632b45: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 632b4b: push ebx
        R.push((R.esi >>> 0)); // 632b4c: push esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 632b4d: mov ebx, ecx
        R.push((R.edi >>> 0)); // 632b4f: push edi
        R.push(0x18); // 632b50: push 0x18
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 632b52: mov dword ptr [esp + 0x10], ebx
        R.edi = (R.m.u32(((R.ebx + 0x13) | 0) >>> 0)) | 0; // 632b56: mov edi, dword ptr [ebx + 0x13]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 632b59: xor esi, esi
        R.m.w16(((R.ebx + 0x8) | 0) >>> 0, 0x6); // 632b5b: mov word ptr [ebx + 8], 6
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 632b61: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632b66: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 632b69: cmp eax, esi
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 632b6b: mov dword ptr [ebx + 4], eax
        if (!R.zf) { pc = 0x632bce; continue; } // 632b6e: jne 0x632bce
        pc = 0x632b70; continue;
      case 0x632b70:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 632b70: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 632b74: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 632b7b: push eax
        R.push((R.ecx >>> 0)); // 632b7c: push ecx
        R.push((R.esi >>> 0)); // 632b7d: push esi
        R.push((R.esi >>> 0)); // 632b7e: push esi
        R.push(0x9e9dd4); // 632b7f: push 0x9e9dd4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 632b84: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 632b89: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 632b8c: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 632b90: lea eax, [esp + 0x124]
        R.push(0x63); // 632b97: push 0x63
        R.push((R.edx >>> 0)); // 632b99: push edx
        R.push((R.eax >>> 0)); // 632b9a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 632b9b: call 0x90d130
        R.push((R.eax >>> 0)); // 632ba0: push eax
        R.push(0x9870e8); // 632ba1: push 0x9870e8
        R.push(0xae24d0); // 632ba6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 632bab: call 0x944c9f
        R.push((R.esi >>> 0)); // 632bb0: push esi
        R.push(0xae24d0); // 632bb1: push 0xae24d0
        R.push(0x9870e0); // 632bb6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 632bbb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 632bc0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 632bc3: mov dword ptr [0xb67a34], esi
        pc = 0x632dfb; continue; // 632bc9: jmp 0x632dfb
      case 0x632bce:
        R.push((R.ebp >>> 0)); // 632bce: push ebp
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 632bcf: or ebx, 0xffffffff
        R.push(0x2b); // 632bd2: push 0x2b
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x5); // 632bd4: mov byte ptr [esp + 0x1c], 5
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.ebx >>> 0)); // 632bd9: mov dword ptr [esp + 0x1d], ebx
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ebx >>> 0)); // 632bdd: mov dword ptr [esp + 0x21], ebx
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.ebx >>> 0)); // 632be1: mov dword ptr [esp + 0x25], ebx
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0xa); // 632be5: mov byte ptr [esp + 0x29], 0xa
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632bea: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632bef: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632bf2: mov dword ptr [esp + 0x14], eax
        R.ebp = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 632bf6: mov ebp, dword ptr [esp + 0x238]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 632bfd: cmp eax, esi
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.esi >>> 0)); // 632bff: mov dword ptr [esp + 0x230], esi
        if (R.zf) { pc = 0x632c35; continue; } // 632c06: je 0x632c35
        pc = 0x632c08; continue;
      case 0x632c08:
        R.esi = (0x1) | 0; // 632c08: mov esi, 1
        R.edx = (R.m.u32(((0x9cfa20) | 0) >>> 0)) | 0; // 632c0d: mov edx, dword ptr [0x9cfa20]
        R.push((R.esi >>> 0)); // 632c13: push esi
        R.push((R.ebp >>> 0)); // 632c14: push ebp
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 632c15: lea ecx, [esp + 0x20]
        R.push(0x0); // 632c19: push 0
        R.push((R.ecx >>> 0)); // 632c1b: push ecx
        R.push((R.esi >>> 0)); // 632c1c: push esi
        R.push((R.ebx >>> 0)); // 632c1d: push ebx
        R.push(0x1f40); // 632c1e: push 0x1f40
        R.push(0x2328); // 632c23: push 0x2328
        R.push((R.edx >>> 0)); // 632c28: push edx
        R.push(0x0); // 632c29: push 0
        R.push((R.edi >>> 0)); // 632c2b: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632c2c: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632c2e: call 0x92fe80
        pc = 0x632c37; continue; // 632c33: jmp 0x632c37
      case 0x632c35:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632c35: xor eax, eax
        pc = 0x632c37; continue;
      case 0x632c37:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632c37: mov ecx, dword ptr [esp + 0x10]
        R.push(0x2b); // 632c3b: push 0x2b
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 632c3d: mov dword ptr [esp + 0x234], ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632c44: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 632c47: mov dword ptr [edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632c49: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632c4e: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632c51: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632c55: test eax, eax
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x1); // 632c57: mov dword ptr [esp + 0x230], 1
        if (R.zf) { pc = 0x632c8d; continue; } // 632c62: je 0x632c8d
        pc = 0x632c64; continue;
      case 0x632c64:
        R.edx = (R.m.u32(((0x9cfa24) | 0) >>> 0)) | 0; // 632c64: mov edx, dword ptr [0x9cfa24]
        R.push(0x1); // 632c6a: push 1
        R.push((R.ebp >>> 0)); // 632c6c: push ebp
        R.push(0x0); // 632c6d: push 0
        R.push(0x0); // 632c6f: push 0
        R.push(0x1); // 632c71: push 1
        R.push((R.ebx >>> 0)); // 632c73: push ebx
        R.push(0x1f40); // 632c74: push 0x1f40
        R.ecx = ((R.esi >>> 0)) | 0; // 632c79: mov ecx, esi
        R.push(0x2328); // 632c7b: push 0x2328
        R.push((R.edx >>> 0)); // 632c80: push edx
        R.push((R.ecx >>> 0)); // 632c81: push ecx
        R.push((R.edi >>> 0)); // 632c82: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632c83: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 632c85: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632c86: call 0x92fe80
        pc = 0x632c8f; continue; // 632c8b: jmp 0x632c8f
      case 0x632c8d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632c8d: xor eax, eax
        pc = 0x632c8f; continue;
      case 0x632c8f:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632c8f: mov ecx, dword ptr [esp + 0x10]
        R.push(0x2b); // 632c93: push 0x2b
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 632c95: mov dword ptr [esp + 0x234], ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632c9c: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 632c9f: mov dword ptr [edx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632ca2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632ca7: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632caa: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632cae: test eax, eax
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x2); // 632cb0: mov dword ptr [esp + 0x230], 2
        if (R.zf) { pc = 0x632ce6; continue; } // 632cbb: je 0x632ce6
        pc = 0x632cbd; continue;
      case 0x632cbd:
        R.edx = (R.m.u32(((0x9cfa30) | 0) >>> 0)) | 0; // 632cbd: mov edx, dword ptr [0x9cfa30]
        R.push(0x1); // 632cc3: push 1
        R.push((R.ebp >>> 0)); // 632cc5: push ebp
        R.push(0x0); // 632cc6: push 0
        R.push(0x0); // 632cc8: push 0
        R.push(0x1); // 632cca: push 1
        R.push((R.ebx >>> 0)); // 632ccc: push ebx
        R.push(0x1482); // 632ccd: push 0x1482
        R.ecx = ((R.esi >>> 0)) | 0; // 632cd2: mov ecx, esi
        R.push(0x1b58); // 632cd4: push 0x1b58
        R.push((R.edx >>> 0)); // 632cd9: push edx
        R.push((R.ecx >>> 0)); // 632cda: push ecx
        R.push((R.edi >>> 0)); // 632cdb: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632cdc: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 632cde: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632cdf: call 0x92fe80
        pc = 0x632ce8; continue; // 632ce4: jmp 0x632ce8
      case 0x632ce6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632ce6: xor eax, eax
        pc = 0x632ce8; continue;
      case 0x632ce8:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632ce8: mov ecx, dword ptr [esp + 0x10]
        R.push(0x2b); // 632cec: push 0x2b
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 632cee: mov dword ptr [esp + 0x234], ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632cf5: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 632cf8: mov dword ptr [edx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632cfb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632d00: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632d03: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632d07: test eax, eax
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x3); // 632d09: mov dword ptr [esp + 0x230], 3
        if (R.zf) { pc = 0x632d3f; continue; } // 632d14: je 0x632d3f
        pc = 0x632d16; continue;
      case 0x632d16:
        R.edx = (R.m.u32(((0x9cfa28) | 0) >>> 0)) | 0; // 632d16: mov edx, dword ptr [0x9cfa28]
        R.push(0x1); // 632d1c: push 1
        R.push((R.ebp >>> 0)); // 632d1e: push ebp
        R.push(0x0); // 632d1f: push 0
        R.push(0x0); // 632d21: push 0
        R.push(0x1); // 632d23: push 1
        R.push((R.ebx >>> 0)); // 632d25: push ebx
        R.push(0x1f40); // 632d26: push 0x1f40
        R.ecx = ((R.esi >>> 0)) | 0; // 632d2b: mov ecx, esi
        R.push(0x2328); // 632d2d: push 0x2328
        R.push((R.edx >>> 0)); // 632d32: push edx
        R.push((R.ecx >>> 0)); // 632d33: push ecx
        R.push((R.edi >>> 0)); // 632d34: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632d35: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 632d37: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632d38: call 0x92fe80
        pc = 0x632d41; continue; // 632d3d: jmp 0x632d41
      case 0x632d3f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632d3f: xor eax, eax
        pc = 0x632d41; continue;
      case 0x632d41:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632d41: mov ecx, dword ptr [esp + 0x10]
        R.push(0x2b); // 632d45: push 0x2b
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 632d47: mov dword ptr [esp + 0x234], ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632d4e: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 632d51: mov dword ptr [edx + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632d54: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632d59: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632d5c: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632d60: test eax, eax
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x4); // 632d62: mov dword ptr [esp + 0x230], 4
        if (R.zf) { pc = 0x632d98; continue; } // 632d6d: je 0x632d98
        pc = 0x632d6f; continue;
      case 0x632d6f:
        R.edx = (R.m.u32(((0x9cfa2c) | 0) >>> 0)) | 0; // 632d6f: mov edx, dword ptr [0x9cfa2c]
        R.push(0x1); // 632d75: push 1
        R.push((R.ebp >>> 0)); // 632d77: push ebp
        R.push(0x0); // 632d78: push 0
        R.push(0x0); // 632d7a: push 0
        R.push(0x1); // 632d7c: push 1
        R.push((R.ebx >>> 0)); // 632d7e: push ebx
        R.push(0x1770); // 632d7f: push 0x1770
        R.ecx = ((R.esi >>> 0)) | 0; // 632d84: mov ecx, esi
        R.push(0x1b58); // 632d86: push 0x1b58
        R.push((R.edx >>> 0)); // 632d8b: push edx
        R.push((R.ecx >>> 0)); // 632d8c: push ecx
        R.push((R.edi >>> 0)); // 632d8d: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632d8e: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 632d90: inc esi
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632d91: call 0x92fe80
        pc = 0x632d9a; continue; // 632d96: jmp 0x632d9a
      case 0x632d98:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632d98: xor eax, eax
        pc = 0x632d9a; continue;
      case 0x632d9a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632d9a: mov ecx, dword ptr [esp + 0x10]
        R.push(0x2b); // 632d9e: push 0x2b
        R.m.w32(((R.esp + 0x234) | 0) >>> 0, (R.ebx >>> 0)); // 632da0: mov dword ptr [esp + 0x234], ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632da7: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 632daa: mov dword ptr [edx + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 632dad: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632db2: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632db5: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632db9: test eax, eax
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x5); // 632dbb: mov dword ptr [esp + 0x230], 5
        if (R.zf) { pc = 0x632dee; continue; } // 632dc6: je 0x632dee
        pc = 0x632dc8; continue;
      case 0x632dc8:
        R.ecx = (R.m.u32(((0x9cff78) | 0) >>> 0)) | 0; // 632dc8: mov ecx, dword ptr [0x9cff78]
        R.push(0x1); // 632dce: push 1
        R.push((R.ebp >>> 0)); // 632dd0: push ebp
        R.push(0x0); // 632dd1: push 0
        R.push(0x0); // 632dd3: push 0
        R.push(0x1); // 632dd5: push 1
        R.push((R.ebx >>> 0)); // 632dd7: push ebx
        R.push(0xbb8); // 632dd8: push 0xbb8
        R.push(0x1388); // 632ddd: push 0x1388
        R.push((R.ecx >>> 0)); // 632de2: push ecx
        R.push((R.esi >>> 0)); // 632de3: push esi
        R.push((R.edi >>> 0)); // 632de4: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 632de5: mov ecx, eax
        R.call(0x92fe80, { n: 11, thisEcx: true, calleeClean: true }); // 632de7: call 0x92fe80
        pc = 0x632df0; continue; // 632dec: jmp 0x632df0
      case 0x632dee:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632dee: xor eax, eax
        pc = 0x632df0; continue;
      case 0x632df0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 632df0: mov edx, dword ptr [esp + 0x10]
        R.ebp = (R.pop()) | 0; // 632df4: pop ebp
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 632df5: mov ecx, dword ptr [edx + 4]
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632df8: mov dword ptr [ecx + 0x14], eax
        pc = 0x632dfb; continue;
      case 0x632dfb:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 632dfb: mov ecx, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 632e02: pop edi
        R.esi = (R.pop()) | 0; // 632e03: pop esi
        R.ebx = (R.pop()) | 0; // 632e04: pop ebx
        /* fs */ // 632e05: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 632e0c: add esp, 0x224
        return R.ret(1); // 632e12: ret 4
      default: throw new Error(`f_632b30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
