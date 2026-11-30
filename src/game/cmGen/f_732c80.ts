// 0x732c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 62ed70=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';
import { ROT } from './x86';

const RO_732fcc_1u = [0x0, 0x5, 0x1, 0x5, 0x2, 0x3, 0x0, 0x3, 0x5, 0x2, 0x5, 0x5, 0x5, 0x4, 0x0, 0x5, 0x5, 0x0, 0x4, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x2, 0x2, 0x4, 0x5, 0x2, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x8, 0x81, 0xec, 0x8, 0x8, 0x0, 0x0, 0x85, 0xc0, 0x53, 0x55, 0x56, 0x8b, 0xb4, 0x24, 0x18, 0x8, 0x0, 0x0, 0x57, 0x6a, 0x0, 0x8b, 0xce, 0xf, 0x84, 0x53, 0x7, 0x0, 0x0, 0xe8, 0xa, 0x28, 0x5, 0x0, 0x6a, 0x1, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x48, 0xe8, 0xfd, 0x27, 0x5, 0x0, 0x6a, 0x2, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x38, 0xe8, 0xf0, 0x27, 0x5, 0x0, 0x6a, 0x3, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x2c, 0xe8, 0xe3, 0x27, 0x5, 0x0, 0x6a, 0x4, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x30, 0xe8, 0xd6, 0x27, 0x5, 0x0, 0x6a, 0x5, 0x8b, 0xce, 0x8b, 0xd8, 0xe8, 0xcb, 0x27, 0x5, 0x0, 0x6a, 0x6, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x24, 0xe8, 0xbe, 0x27, 0x5, 0x0, 0x6a, 0x7, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x34, 0xe8, 0xb1, 0x27, 0x5, 0x0, 0x6a, 0x8, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x14, 0xe8, 0xa4, 0x27, 0x5, 0x0, 0x6a, 0x9, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x1c, 0xe8, 0x97, 0x27, 0x5, 0x0, 0x6a, 0xa, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x18, 0xe8, 0x8a, 0x27, 0x5, 0x0, 0x6a, 0xb, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x20, 0xe8, 0x7d, 0x27, 0x5, 0x0, 0x6a, 0xc, 0x8b, 0xce, 0x89, 0x44, 0x24, 0x28, 0xe8, 0x70, 0x27, 0x5, 0x0, 0x3d, 0xe9, 0x20, 0x4, 0x0, 0x74, 0xa, 0xc7, 0x44, 0x24, 0x38, 0xff];

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x732c80, 0x732cb0, 0x732cbb, 0x732cca, 0x732cd8, 0x732cf3, 0x732d47, 0x732d4d, 0x732d4f, 0x732d71, 0x732d78, 0x732d7d, 0x732d82, 0x732d8a, 0x732d8e, 0x732d96, 0x732d9a, 0x732da7, 0x732dac, 0x732db2, 0x732db8, 0x732dbe, 0x732dc4, 0x732dca, 0x732dea, 0x732df1, 0x732e01, 0x732e06, 0x732e2e, 0x732e3d, 0x732e49, 0x732e55, 0x732e61, 0x732e68, 0x732e6e, 0x732e7f, 0x732e8d, 0x732e92, 0x732e99, 0x732ea1, 0x732ea8, 0x732eaa, 0x732f2c, 0x732f7b, 0x732f7f, 0x732f99]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 6, 6, 6, 6]);
function f_732c80_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 732c80
        R.eax = (0) | 0; // 732c80: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 732c86: push -1
        R.push(0x95d6bb); // 732c88: push 0x95d6bb
        R.push((R.eax >>> 0)); // 732c8d: push eax
        /* fs */ // 732c8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 732c95: sub esp, 0xe4
        R.push((R.ebx >>> 0)); // 732c9b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 732c9c: mov ebx, dword ptr [esp + 0xf8]
        R.push((R.ebp >>> 0)); // 732ca3: push ebp
        R.push((R.esi >>> 0)); // 732ca4: push esi
        R.push((R.edi >>> 0)); // 732ca5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 732ca6: mov edi, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 732ca8: test ebx, ebx
        if (R.zf) { pc = 45; continue; } // 732caa: je 0x732f99
        pc = 1; continue;
      case 1: // 732cb0
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 732cb0: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732cb3: test eax, eax
        if (R.zf) { pc = 45; continue; } // 732cb5: je 0x732f99
        pc = 2; continue;
      case 2: // 732cbb
        R.esi = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 732cbb: mov esi, dword ptr [esp + 0x108]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 732cc2: test esi, esi
        if (R.zf) { pc = 45; continue; } // 732cc4: je 0x732f99
        pc = 3; continue;
      case 3: // 732cca
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 732cca: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732cd0: test eax, eax
        if (R.zf) { pc = 45; continue; } // 732cd2: je 0x732f99
        pc = 4; continue;
      case 4: // 732cd8
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 732cd8: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 732cde: push esi
        R.push((R.ebx >>> 0)); // 732cdf: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 732ce0: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 732ce5: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 732ce7: test ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 732ce9: mov dword ptr [esp + 0x10], ebp
        if (R.zf) { pc = 45; continue; } // 732ced: je 0x732f99
        pc = 5; continue;
      default: return pc;
    }
  }
}
function f_732c80_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 5: // 732cf3
        R.push(0x0); // 732cf3: push 0
        R.push(0xbda); // 732cf5: push 0xbda
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732cfa: lea ecx, [esp + 0x1c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 732cfe: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 732d03: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732d05: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 732d09: push eax
        R.push(0x0); // 732d0a: push 0
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, 0x0); // 732d0c: mov dword ptr [esp + 0x104], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732d17: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 732d1c: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 732d1f: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732d22: lea ecx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 732d26: push edx
        R.push(0x1); // 732d27: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732d29: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 732d2e: mov eax, dword ptr [ebx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 732d31: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 732d34: push ecx
        R.push(0x2); // 732d35: push 2
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732d37: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732d3b: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 732d40: mov eax, dword ptr [ebx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732d43: test eax, eax
        if (R.zf) { pc = 7; continue; } // 732d45: je 0x732d4d
        pc = 6; continue;
      case 6: // 732d47
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 732d47: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 732d4a: push edx
        pc = 8; continue; // 732d4b: jmp 0x732d4f
      case 7: // 732d4d
        R.push(0xffffffff); // 732d4d: push -1
        pc = 8; continue;
      case 8: // 732d4f
        R.push(0x3); // 732d4f: push 3
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732d51: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732d55: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 732d5a: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732d5c: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 732d60: push eax
        R.push(0x4); // 732d61: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732d63: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 732d68: mov ecx, dword ptr [edi + 8]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 732d6b: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 732d6d: test ecx, ecx
        if (R.cLE) { pc = 14; continue; } // 732d6f: jle 0x732d8e
        pc = 9; continue;
      case 9: // 732d71
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 732d71: mov eax, dword ptr [edi]
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 732d73: mov ebp, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 732d75: add eax, 0x10
        pc = 10; continue;
      case 10: // 732d78
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.ebp >>> 0), 32); // 732d78: cmp dword ptr [eax - 8], ebp
        if (!R.zf) { pc = 12; continue; } // 732d7b: jne 0x732d82
        pc = 11; continue;
      default: return pc;
    }
  }
}
function f_732c80_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 11: // 732d7d
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x2, 8); // 732d7d: cmp byte ptr [eax], 2
        if (R.zf) { pc = 16; continue; } // 732d80: je 0x732d9a
        pc = 12; continue;
      case 12: // 732d82
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 732d82: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x17, 32)) | 0; // 732d83: add eax, 0x17
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 732d86: cmp edx, ecx
        if (R.cL) { pc = 10; continue; } // 732d88: jl 0x732d78
        pc = 13; continue;
      case 13: // 732d8a
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 732d8a: mov ebp, dword ptr [esp + 0x10]
        pc = 14; continue;
      case 14: // 732d8e
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 732d8e: mov eax, dword ptr [ebp + 0x45]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 732d91: test ah, 0x20
        if (!R.zf) { pc = 16; continue; } // 732d94: jne 0x732d9a
        pc = 15; continue;
      case 15: // 732d96
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 732d96: test al, 8
        if (R.zf) { pc = 24; continue; } // 732d98: je 0x732dea
        pc = 16; continue;
      case 16: // 732d9a
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 732d9a: mov edi, dword ptr [esp + 0x10c]
        R.sub(((R.edi >>> 0) & 0xffff), 0xe, 16); // 732da1: cmp di, 0xe
        if (R.zf) { pc = 23; continue; } // 732da5: je 0x732dca
        pc = 17; continue;
      case 17: // 732da7
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 732da7: test di, di
        if (R.zf) { pc = 23; continue; } // 732daa: je 0x732dca
        pc = 18; continue;
      case 18: // 732dac
        R.sub(((R.edi >>> 0) & 0xffff), 0x2, 16); // 732dac: cmp di, 2
        if (R.zf) { pc = 23; continue; } // 732db0: je 0x732dca
        pc = 19; continue;
      case 19: // 732db2
        R.sub(((R.edi >>> 0) & 0xffff), 0x9, 16); // 732db2: cmp di, 9
        if (R.zf) { pc = 23; continue; } // 732db6: je 0x732dca
        pc = 20; continue;
      case 20: // 732db8
        R.sub(((R.edi >>> 0) & 0xffff), 0x23, 16); // 732db8: cmp di, 0x23
        if (R.zf) { pc = 23; continue; } // 732dbc: je 0x732dca
        pc = 21; continue;
      case 21: // 732dbe
        R.sub(((R.edi >>> 0) & 0xffff), 0x4, 16); // 732dbe: cmp di, 4
        if (R.zf) { pc = 23; continue; } // 732dc2: je 0x732dca
        pc = 22; continue;
      case 22: // 732dc4
        R.sub(((R.edi >>> 0) & 0xffff), 0x7, 16); // 732dc4: cmp di, 7
        if (!R.zf) { pc = 25; continue; } // 732dc8: jne 0x732df1
        pc = 23; continue;
      default: return pc;
    }
  }
}
function f_732c80_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 23: // 732dca
        R.push(0xa); // 732dca: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732dcc: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebx + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 732dd1: movsx ecx, byte ptr [ebx + 0x5d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732dd5: add esp, 4
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 732dd8: xor edx, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 732dda: cmp ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 732ddc: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 732ddf: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 732de0: and edx, 0xf
        R.edx = (R.add((R.edx >>> 0), 0x12, 32)) | 0; // 732de3: add edx, 0x12
        R.edi = ((R.edx >>> 0)) | 0; // 732de6: mov edi, edx
        pc = 25; continue; // 732de8: jmp 0x732df1
      case 24: // 732dea
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 732dea: mov edi, dword ptr [esp + 0x10c]
        pc = 25; continue;
      case 25: // 732df1
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 732df1: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebx >>> 0)); // 732df7: push ebx
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 732df8: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732dfd: test eax, eax
        if (R.zf) { pc = 27; continue; } // 732dff: je 0x732e06
        pc = 26; continue;
      case 26: // 732e01
        R.edi = (0xc) | 0; // 732e01: mov edi, 0xc
        pc = 27; continue;
      case 27: // 732e06
        R.edi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 732e06: movsx edi, di
        R.push((R.edi >>> 0)); // 732e09: push edi
        R.push(0x5); // 732e0a: push 5
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732e0c: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732e10: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 732e15: movsx eax, byte ptr [esp + 0x110]
        R.push((R.eax >>> 0)); // 732e1d: push eax
        R.push(0x6); // 732e1e: push 6
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732e20: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732e24: call 0x785790
        R.sub((R.edi >>> 0), 0x25, 32); // 732e29: cmp edi, 0x25
        if (!R.cBE) { pc = 40; continue; } // 732e2c: ja 0x732ea8
        pc = 28; continue;
      case 28: // 732e2e
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 732e2e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_732fcc_1u, 0x732fcc, 1, ((R.edi + 0x732fcc) | 0))) & 0xff) << 0)) | 0; // 732e30: mov cl, byte ptr [edi + 0x732fcc]
        pc = [32, 30, 31, 29, 40, 40][R.ecx >>> 0] ?? -2; continue; // 732e36: jmp dword ptr [ecx*4 + 0x732fb4]
      case 29: // 732e3d
        R.push(0x4); // 732e3d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732e3f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732e44: add esp, 4
        pc = 41; continue; // 732e47: jmp 0x732eaa
      case 30: // 732e49
        R.push(0x2); // 732e49: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732e4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732e50: add esp, 4
        pc = 41; continue; // 732e53: jmp 0x732eaa
      case 31: // 732e55
        R.push(0x3); // 732e55: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732e57: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732e5c: add esp, 4
        pc = 41; continue; // 732e5f: jmp 0x732eaa
      default: return pc;
    }
  }
}
function f_732c80_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 32: // 732e61
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 732e61: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732e64: test eax, eax
        if (R.zf) { pc = 35; continue; } // 732e66: je 0x732e7f
        pc = 33; continue;
      case 33: // 732e68
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xa, 8); // 732e68: cmp byte ptr [eax + 0x44], 0xa
        if (!R.cL) { pc = 35; continue; } // 732e6c: jge 0x732e7f
        pc = 34; continue;
      case 34: // 732e6e
        R.push(0x3); // 732e6e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732e70: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732e75: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 732e78: add al, 2
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 732e7a: movsx eax, al
        pc = 41; continue; // 732e7d: jmp 0x732eaa
      case 35: // 732e7f
        R.push(0x5); // 732e7f: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 732e81: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 732e86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732e89: test eax, eax
        if (R.zf) { pc = 37; continue; } // 732e8b: je 0x732e92
        pc = 36; continue;
      case 36: // 732e8d
        R.sub((R.eax >>> 0), 0x1, 32); // 732e8d: cmp eax, 1
        if (!R.zf) { pc = 41; continue; } // 732e90: jne 0x732eaa
        pc = 37; continue;
      case 37: // 732e92
        R.ebx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 732e92: mov ebx, dword ptr [ebx + 0x61]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 732e95: test ebx, ebx
        if (R.zf) { pc = 41; continue; } // 732e97: je 0x732eaa
        pc = 38; continue;
      case 38: // 732e99
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 732e99: mov cl, byte ptr [ebx + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 732e9c: cmp cl, 0x14
        if (!R.cL) { pc = 41; continue; } // 732e9f: jge 0x732eaa
        pc = 39; continue;
      case 39: // 732ea1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 732ea1: inc cl
        R.m.w8(((R.ebx + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 732ea3: mov byte ptr [ebx + 0x44], cl
        pc = 41; continue; // 732ea6: jmp 0x732eaa
      case 40: // 732ea8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 732ea8: xor eax, eax
        pc = 41; continue;
      default: return pc;
    }
  }
}
function f_732c80_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 41: // 732eaa
        R.push((R.eax >>> 0)); // 732eaa: push eax
        R.push(0x7); // 732eab: push 7
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732ead: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732eb1: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 732eb6: mov edx, dword ptr [esi + 0xcf]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732ebc: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 732ec0: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 732ec2: push eax
        R.push(0x8); // 732ec3: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732ec5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 732eca: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 732ed0: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732ed3: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 732ed7: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 732eda: push eax
        R.push(0x9); // 732edb: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732edd: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 732ee2: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 732ee8: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732eeb: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 732eef: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 732ef2: push eax
        R.push(0xa); // 732ef3: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732ef5: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 732efa: mov ecx, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 732f00: mov edx, dword ptr [ecx + 0xc]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 732f03: lea ecx, [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 732f07: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 732f0a: push eax
        R.push(0xb); // 732f0b: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f0d: call 0x785790
        R.push(0x420e9); // 732f12: push 0x420e9
        R.push(0xc); // 732f17: push 0xc
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732f19: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f1d: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 732f22: mov eax, dword ptr [esi + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 732f28: test eax, eax
        if (R.zf) { pc = 43; continue; } // 732f2a: je 0x732f7b
        pc = 42; continue;
      default: return pc;
    }
  }
}
function f_732c80_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 42: // 732f2c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 732f2c: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 732f2e: push ecx
        R.push(0xd); // 732f2f: push 0xd
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732f31: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f35: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 732f3a: mov edx, dword ptr [esi + 0xd3]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 732f40: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 732f43: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 732f46: push ecx
        R.push(0xe); // 732f47: push 0xe
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732f49: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f4d: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 732f52: mov edx, dword ptr [esi + 0xd3]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 732f58: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 732f5b: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 732f5e: push ecx
        R.push(0xf); // 732f5f: push 0xf
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732f61: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f65: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xd3) | 0) >>> 0)) | 0; // 732f6a: mov edx, dword ptr [esi + 0xd3]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 732f70: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 732f73: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 732f76: push ecx
        R.push(0x10); // 732f77: push 0x10
        pc = 44; continue; // 732f79: jmp 0x732f7f
      case 43: // 732f7b
        R.push(0xffffffff); // 732f7b: push -1
        R.push(0xd); // 732f7d: push 0xd
        pc = 44; continue;
      case 44: // 732f7f
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 732f7f: lea ecx, [esp + 0x1c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 732f83: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 732f88: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 732f8e: lea edx, [esp + 0x14]
        R.push((R.esi >>> 0)); // 732f92: push esi
        R.push((R.edx >>> 0)); // 732f93: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 732f94: call 0x7861e0
        pc = 45; continue;
      case 45: // 732f99
        R.ecx = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 732f99: mov ecx, dword ptr [esp + 0xf4]
        R.edi = (R.pop()) | 0; // 732fa0: pop edi
        R.esi = (R.pop()) | 0; // 732fa1: pop esi
        R.ebp = (R.pop()) | 0; // 732fa2: pop ebp
        R.ebx = (R.pop()) | 0; // 732fa3: pop ebx
        /* fs */ // 732fa4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 732fab: add esp, 0xf0
        R.rv = R.ret(4); return -1; // 732fb1: ret 0x10
      default: return pc;
    }
  }
}
export function f_732c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 46) throw new Error(`f_732c80: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_732c80_0(R, pc); break;
      case 1: np = f_732c80_1(R, pc); break;
      case 2: np = f_732c80_2(R, pc); break;
      case 3: np = f_732c80_3(R, pc); break;
      case 4: np = f_732c80_4(R, pc); break;
      case 5: np = f_732c80_5(R, pc); break;
      case 6: np = f_732c80_6(R, pc); break;
      default: throw new Error(`f_732c80: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_732c80: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_732c80.shared = true;
