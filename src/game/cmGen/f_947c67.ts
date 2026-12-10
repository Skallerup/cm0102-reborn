// 0x947c67 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9483a8=3, 9483dd=4, 94840e=4, 948446=0, 948453=0, 948463=0, 9488e0=0, 94dac0=4c, 94eca1=0, 94ed10=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_971434_1u = [0x2e, 0x65, 0x78, 0x65, 0x0, 0x0, 0x0, 0x0, 0x2e, 0x2f, 0x5c, 0x0, 0x3f, 0x2a, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0xea, 0x7a, 0x94, 0x0, 0xfe, 0x7a, 0x94, 0x0, 0x6, 0x0, 0x0, 0x6, 0x0, 0x1, 0x0, 0x0, 0x10, 0x0, 0x3, 0x6, 0x0, 0x6, 0x2, 0x10, 0x4, 0x45, 0x45, 0x45, 0x5, 0x5, 0x5, 0x5, 0x5, 0x35, 0x30, 0x0, 0x50, 0x0, 0x0, 0x0, 0x0, 0x20, 0x28, 0x38, 0x50, 0x58, 0x7, 0x8, 0x0, 0x37, 0x30, 0x30, 0x57, 0x50, 0x7, 0x0, 0x0, 0x20, 0x20, 0x8, 0x0, 0x0, 0x0, 0x0, 0x8, 0x60, 0x68, 0x60, 0x60, 0x60, 0x60, 0x0, 0x0, 0x70, 0x70, 0x78, 0x78, 0x78, 0x78, 0x8, 0x7, 0x8, 0x0, 0x0, 0x7, 0x0, 0x8, 0x8, 0x8, 0x0, 0x0, 0x8, 0x0, 0x8, 0x0, 0x7, 0x8, 0x0, 0x0, 0x0, 0x28, 0x0, 0x6e, 0x0, 0x75, 0x0, 0x6c, 0x0, 0x6c, 0x0, 0x29, 0x0, 0x0, 0x0, 0x0, 0x0, 0x28, 0x6e, 0x75, 0x6c, 0x6c, 0x29, 0x0, 0x0, 0x5f, 0x5f, 0x47, 0x4c, 0x4f, 0x42, 0x41, 0x4c, 0x5f, 0x48, 0x45, 0x41, 0x50, 0x5f, 0x53, 0x45, 0x4c, 0x45, 0x43, 0x54, 0x45, 0x44, 0x0, 0x0, 0x5f, 0x5f, 0x4d, 0x53, 0x56, 0x43, 0x52, 0x54, 0x5f, 0x48, 0x45, 0x41, 0x50, 0x5f, 0x53, 0x45, 0x4c, 0x45, 0x43, 0x54, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0xa, 0xa1, 0x94, 0x0, 0x14, 0xa1, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0x0, 0x0, 0x0, 0x0, 0x7a, 0xa2, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0x58, 0xa2, 0x94, 0x0, 0x62, 0xa2, 0x94, 0x0, 0xff, 0xff, 0xff, 0xff, 0xaa, 0xa4, 0x94, 0x0, 0xae, 0xa4, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff];
const RO_971454_1u = [0x6, 0x0, 0x0, 0x6, 0x0, 0x1, 0x0, 0x0, 0x10, 0x0, 0x3, 0x6, 0x0, 0x6, 0x2, 0x10, 0x4, 0x45, 0x45, 0x45, 0x5, 0x5, 0x5, 0x5, 0x5, 0x35, 0x30, 0x0, 0x50, 0x0, 0x0, 0x0, 0x0, 0x20, 0x28, 0x38, 0x50, 0x58, 0x7, 0x8, 0x0, 0x37, 0x30, 0x30, 0x57, 0x50, 0x7, 0x0, 0x0, 0x20, 0x20, 0x8, 0x0, 0x0, 0x0, 0x0, 0x8, 0x60, 0x68, 0x60, 0x60, 0x60, 0x60, 0x0, 0x0, 0x70, 0x70, 0x78, 0x78, 0x78, 0x78, 0x8, 0x7, 0x8, 0x0, 0x0, 0x7, 0x0, 0x8, 0x8, 0x8, 0x0, 0x0, 0x8, 0x0, 0x8, 0x0, 0x7, 0x8, 0x0, 0x0, 0x0, 0x28, 0x0, 0x6e, 0x0, 0x75, 0x0, 0x6c, 0x0, 0x6c, 0x0, 0x29, 0x0, 0x0, 0x0, 0x0, 0x0, 0x28, 0x6e, 0x75, 0x6c, 0x6c, 0x29, 0x0, 0x0, 0x5f, 0x5f, 0x47, 0x4c, 0x4f, 0x42, 0x41, 0x4c, 0x5f, 0x48, 0x45, 0x41, 0x50, 0x5f, 0x53, 0x45, 0x4c, 0x45, 0x43, 0x54, 0x45, 0x44, 0x0, 0x0, 0x5f, 0x5f, 0x4d, 0x53, 0x56, 0x43, 0x52, 0x54, 0x5f, 0x48, 0x45, 0x41, 0x50, 0x5f, 0x53, 0x45, 0x4c, 0x45, 0x43, 0x54, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0xa, 0xa1, 0x94, 0x0, 0x14, 0xa1, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0x0, 0x0, 0x0, 0x0, 0x7a, 0xa2, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0x58, 0xa2, 0x94, 0x0, 0x62, 0xa2, 0x94, 0x0, 0xff, 0xff, 0xff, 0xff, 0xaa, 0xa4, 0x94, 0x0, 0xae, 0xa4, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0xc, 0xa5, 0x94, 0x0, 0x15, 0xa5, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xff, 0xff, 0xff, 0xff, 0x0, 0x0, 0x0, 0x0, 0xdd, 0xa5, 0x94, 0x0, 0x0, 0x0, 0x0, 0x0, 0xc9, 0xa5, 0x94, 0x0];

export function f_947c67(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x947c67;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x947c67:
        R.push((R.ebp >>> 0)); // 947c67: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 947c68: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x248, 32)) | 0; // 947c6a: sub esp, 0x248
        R.push((R.ebx >>> 0)); // 947c70: push ebx
        R.push((R.esi >>> 0)); // 947c71: push esi
        R.push((R.edi >>> 0)); // 947c72: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 947c73: mov edi, dword ptr [ebp + 0xc]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 947c76: xor esi, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 947c78: mov bl, byte ptr [edi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 947c7a: inc edi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 947c7b: test bl, bl
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.esi >>> 0)); // 947c7d: mov dword ptr [ebp - 0xc], esi
        R.m.w32(((R.ebp + -0x14) | 0) >>> 0, (R.esi >>> 0)); // 947c80: mov dword ptr [ebp - 0x14], esi
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 947c83: mov dword ptr [ebp + 0xc], edi
        if (R.zf) { pc = 0x948380; continue; } // 947c86: je 0x948380
        pc = 0x947c8c; continue;
      case 0x947c8c:
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 947c8c: mov ecx, dword ptr [ebp - 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 947c8f: xor edx, edx
        pc = 0x947c9b; continue; // 947c91: jmp 0x947c9b
      case 0x947c93:
        R.ecx = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 947c93: mov ecx, dword ptr [ebp - 0x10]
        R.esi = (R.m.u32(((R.ebp + -0x30) | 0) >>> 0)) | 0; // 947c96: mov esi, dword ptr [ebp - 0x30]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 947c99: xor edx, edx
        pc = 0x947c9b; continue;
      case 0x947c9b:
        R.sub(R.m.u32(((R.ebp + -0x14) | 0) >>> 0), (R.edx >>> 0), 32); // 947c9b: cmp dword ptr [ebp - 0x14], edx
        if (R.cL) { pc = 0x948380; continue; } // 947c9e: jl 0x948380
        pc = 0x947ca4; continue;
      case 0x947ca4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x20, 8); // 947ca4: cmp bl, 0x20
        if (R.cL) { pc = 0x947cbc; continue; } // 947ca7: jl 0x947cbc
        pc = 0x947ca9; continue;
      case 0x947ca9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x78, 8); // 947ca9: cmp bl, 0x78
        if (!R.cLE) { pc = 0x947cbc; continue; } // 947cac: jg 0x947cbc
        pc = 0x947cae; continue;
      case 0x947cae:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947cae: movsx eax, bl
        R.eax = ((R.eax & 0xffffff00) | (((ROT(RO_971434_1u, 0x971434, 1, ((R.eax + 0x971434) | 0))) & 0xff) << 0)) | 0; // 947cb1: mov al, byte ptr [eax + 0x971434]
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 947cb7: and eax, 0xf
        pc = 0x947cbe; continue; // 947cba: jmp 0x947cbe
      case 0x947cbc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 947cbc: xor eax, eax
        pc = 0x947cbe; continue;
      case 0x947cbe:
        R.eax = (((ROT(RO_971454_1u, 0x971454, 1, ((R.esi + R.eax * 8 + 0x971454) | 0))) << 24 >> 24)) | 0; // 947cbe: movsx eax, byte ptr [esi + eax*8 + 0x971454]
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 947cc6: sar eax, 4
        R.sub((R.eax >>> 0), 0x7, 32); // 947cc9: cmp eax, 7
        R.m.w32(((R.ebp + -0x30) | 0) >>> 0, (R.eax >>> 0)); // 947ccc: mov dword ptr [ebp - 0x30], eax
        if (!R.cBE) { pc = 0x94836f; continue; } // 947ccf: ja 0x94836f
        pc = 0x947cd5; continue;
      case 0x947cd5:
        pc = [0x947e06, 0x947cdc, 0x947cf7, 0x947d43, 0x947d7a, 0x947d82, 0x947db7, 0x947e4a][R.eax >>> 0]; continue; // 947cd5: jmp dword ptr [eax*4 + 0x948388]
      case 0x947cdc:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x10) | 0) >>> 0) | 0xffffffff, 32)); // 947cdc: or dword ptr [ebp - 0x10], 0xffffffff
        R.m.w32(((R.ebp + -0x34) | 0) >>> 0, (R.edx >>> 0)); // 947ce0: mov dword ptr [ebp - 0x34], edx
        R.m.w32(((R.ebp + -0x28) | 0) >>> 0, (R.edx >>> 0)); // 947ce3: mov dword ptr [ebp - 0x28], edx
        R.m.w32(((R.ebp + -0x20) | 0) >>> 0, (R.edx >>> 0)); // 947ce6: mov dword ptr [ebp - 0x20], edx
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, (R.edx >>> 0)); // 947ce9: mov dword ptr [ebp - 0x1c], edx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 947cec: mov dword ptr [ebp - 4], edx
        R.m.w32(((R.ebp + -0x24) | 0) >>> 0, (R.edx >>> 0)); // 947cef: mov dword ptr [ebp - 0x24], edx
        pc = 0x94836f; continue; // 947cf2: jmp 0x94836f
      case 0x947cf7:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947cf7: movsx eax, bl
        R.eax = (R.sub((R.eax >>> 0), 0x20, 32)) | 0; // 947cfa: sub eax, 0x20
        if (R.zf) { pc = 0x947d3a; continue; } // 947cfd: je 0x947d3a
        pc = 0x947cff; continue;
      case 0x947cff:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 947cff: sub eax, 3
        if (R.zf) { pc = 0x947d31; continue; } // 947d02: je 0x947d31
        pc = 0x947d04; continue;
      case 0x947d04:
        R.eax = (R.sub((R.eax >>> 0), 0x8, 32)) | 0; // 947d04: sub eax, 8
        if (R.zf) { pc = 0x947d28; continue; } // 947d07: je 0x947d28
        pc = 0x947d09; continue;
      case 0x947d09:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947d09: dec eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947d0a: dec eax
        if (R.zf) { pc = 0x947d1f; continue; } // 947d0b: je 0x947d1f
        pc = 0x947d0d; continue;
      case 0x947d0d:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 947d0d: sub eax, 3
        if (!R.zf) { pc = 0x94836f; continue; } // 947d10: jne 0x94836f
        pc = 0x947d16; continue;
      case 0x947d16:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x8, 32)); // 947d16: or dword ptr [ebp - 4], 8
        pc = 0x94836f; continue; // 947d1a: jmp 0x94836f
      case 0x947d1f:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x4, 32)); // 947d1f: or dword ptr [ebp - 4], 4
        pc = 0x94836f; continue; // 947d23: jmp 0x94836f
      case 0x947d28:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x1, 32)); // 947d28: or dword ptr [ebp - 4], 1
        pc = 0x94836f; continue; // 947d2c: jmp 0x94836f
      case 0x947d31:
        R.m.w8(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) | 0x80, 8)); // 947d31: or byte ptr [ebp - 4], 0x80
        pc = 0x94836f; continue; // 947d35: jmp 0x94836f
      case 0x947d3a:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x2, 32)); // 947d3a: or dword ptr [ebp - 4], 2
        pc = 0x94836f; continue; // 947d3e: jmp 0x94836f
      case 0x947d43:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2a, 8); // 947d43: cmp bl, 0x2a
        if (!R.zf) { pc = 0x947d6b; continue; } // 947d46: jne 0x947d6b
        pc = 0x947d48; continue;
      case 0x947d48:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 947d48: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 947d4b: push eax
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 947d4c: call 0x948446
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 947d51: test eax, eax
        R.ecx = (R.pop()) | 0; // 947d53: pop ecx
        R.m.w32(((R.ebp + -0x20) | 0) >>> 0, (R.eax >>> 0)); // 947d54: mov dword ptr [ebp - 0x20], eax
        if (!R.cL) { pc = 0x94836f; continue; } // 947d57: jge 0x94836f
        pc = 0x947d5d; continue;
      case 0x947d5d:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x4, 32)); // 947d5d: or dword ptr [ebp - 4], 4
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 947d61: neg eax
        pc = 0x947d63; continue;
      case 0x947d63:
        R.m.w32(((R.ebp + -0x20) | 0) >>> 0, (R.eax >>> 0)); // 947d63: mov dword ptr [ebp - 0x20], eax
        pc = 0x94836f; continue; // 947d66: jmp 0x94836f
      case 0x947d6b:
        R.eax = (R.m.u32(((R.ebp + -0x20) | 0) >>> 0)) | 0; // 947d6b: mov eax, dword ptr [ebp - 0x20]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947d6e: movsx ecx, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 947d71: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2 + -0x30) | 0)) | 0; // 947d74: lea eax, [ecx + eax*2 - 0x30]
        pc = 0x947d63; continue; // 947d78: jmp 0x947d63
      case 0x947d7a:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.edx >>> 0)); // 947d7a: mov dword ptr [ebp - 0x10], edx
        pc = 0x94836f; continue; // 947d7d: jmp 0x94836f
      case 0x947d82:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2a, 8); // 947d82: cmp bl, 0x2a
        if (!R.zf) { pc = 0x947da5; continue; } // 947d85: jne 0x947da5
        pc = 0x947d87; continue;
      case 0x947d87:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 947d87: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 947d8a: push eax
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 947d8b: call 0x948446
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 947d90: test eax, eax
        R.ecx = (R.pop()) | 0; // 947d92: pop ecx
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 947d93: mov dword ptr [ebp - 0x10], eax
        if (!R.cL) { pc = 0x94836f; continue; } // 947d96: jge 0x94836f
        pc = 0x947d9c; continue;
      case 0x947d9c:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x10) | 0) >>> 0) | 0xffffffff, 32)); // 947d9c: or dword ptr [ebp - 0x10], 0xffffffff
        pc = 0x94836f; continue; // 947da0: jmp 0x94836f
      case 0x947da5:
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 947da5: lea eax, [ecx + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947da8: movsx ecx, bl
        R.eax = (((R.ecx + R.eax * 2 + -0x30) | 0)) | 0; // 947dab: lea eax, [ecx + eax*2 - 0x30]
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.eax >>> 0)); // 947daf: mov dword ptr [ebp - 0x10], eax
        pc = 0x94836f; continue; // 947db2: jmp 0x94836f
      case 0x947db7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x49, 8); // 947db7: cmp bl, 0x49
        if (R.zf) { pc = 0x947dea; continue; } // 947dba: je 0x947dea
        pc = 0x947dbc; continue;
      case 0x947dbc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x68, 8); // 947dbc: cmp bl, 0x68
        if (R.zf) { pc = 0x947de1; continue; } // 947dbf: je 0x947de1
        pc = 0x947dc1; continue;
      case 0x947dc1:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6c, 8); // 947dc1: cmp bl, 0x6c
        if (R.zf) { pc = 0x947dd8; continue; } // 947dc4: je 0x947dd8
        pc = 0x947dc6; continue;
      case 0x947dc6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x77, 8); // 947dc6: cmp bl, 0x77
        if (!R.zf) { pc = 0x94836f; continue; } // 947dc9: jne 0x94836f
        pc = 0x947dcf; continue;
      case 0x947dcf:
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x8, 8)); // 947dcf: or byte ptr [ebp - 3], 8
        pc = 0x94836f; continue; // 947dd3: jmp 0x94836f
      case 0x947dd8:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x10, 32)); // 947dd8: or dword ptr [ebp - 4], 0x10
        pc = 0x94836f; continue; // 947ddc: jmp 0x94836f
      case 0x947de1:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x20, 32)); // 947de1: or dword ptr [ebp - 4], 0x20
        pc = 0x94836f; continue; // 947de5: jmp 0x94836f
      case 0x947dea:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x36, 8); // 947dea: cmp byte ptr [edi], 0x36
        if (!R.zf) { pc = 0x947e03; continue; } // 947ded: jne 0x947e03
        pc = 0x947def; continue;
      case 0x947def:
        R.sub(R.m.u8(((R.edi + 0x1) | 0) >>> 0), 0x34, 8); // 947def: cmp byte ptr [edi + 1], 0x34
        if (!R.zf) { pc = 0x947e03; continue; } // 947df3: jne 0x947e03
        pc = 0x947df5; continue;
      case 0x947df5:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 947df5: inc edi
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 947df6: inc edi
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x80, 8)); // 947df7: or byte ptr [ebp - 3], 0x80
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 947dfb: mov dword ptr [ebp + 0xc], edi
        pc = 0x94836f; continue; // 947dfe: jmp 0x94836f
      case 0x947e03:
        R.m.w32(((R.ebp + -0x30) | 0) >>> 0, (R.edx >>> 0)); // 947e03: mov dword ptr [ebp - 0x30], edx
        pc = 0x947e06; continue;
      case 0x947e06:
        R.ecx = (R.m.u32(((0xad8fd0) | 0) >>> 0)) | 0; // 947e06: mov ecx, dword ptr [0xad8fd0]
        R.m.w32(((R.ebp + -0x24) | 0) >>> 0, (R.edx >>> 0)); // 947e0c: mov dword ptr [ebp - 0x24], edx
        R.eax = (((R.ebx >>> 0) & 0xff)) | 0; // 947e0f: movzx eax, bl
        R.logic(R.m.u8(((R.ecx + R.eax * 2 + 0x1) | 0) >>> 0) & 0x80, 8); // 947e12: test byte ptr [ecx + eax*2 + 1], 0x80
        if (R.zf) { pc = 0x947e32; continue; } // 947e17: je 0x947e32
        pc = 0x947e19; continue;
      case 0x947e19:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 947e19: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 947e1c: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 947e1d: push dword ptr [ebp + 8]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947e20: movsx eax, bl
        R.push((R.eax >>> 0)); // 947e23: push eax
        R.call(0x9483a8, { n: 3, thisEcx: false, calleeClean: false }); // 947e24: call 0x9483a8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 947e29: mov bl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947e2b: add esp, 0xc
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 947e2e: inc edi
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 947e2f: mov dword ptr [ebp + 0xc], edi
        pc = 0x947e32; continue;
      case 0x947e32:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 947e32: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 947e35: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 947e36: push dword ptr [ebp + 8]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947e39: movsx eax, bl
        R.push((R.eax >>> 0)); // 947e3c: push eax
        R.call(0x9483a8, { n: 3, thisEcx: false, calleeClean: false }); // 947e3d: call 0x9483a8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947e42: add esp, 0xc
        pc = 0x94836f; continue; // 947e45: jmp 0x94836f
      case 0x947e4a:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 947e4a: movsx eax, bl
        R.sub((R.eax >>> 0), 0x67, 32); // 947e4d: cmp eax, 0x67
        if (!R.cLE) { pc = 0x948072; continue; } // 947e50: jg 0x948072
        pc = 0x947e56; continue;
      case 0x947e56:
        R.sub((R.eax >>> 0), 0x65, 32); // 947e56: cmp eax, 0x65
        if (!R.cL) { pc = 0x947ef5; continue; } // 947e59: jge 0x947ef5
        pc = 0x947e5f; continue;
      case 0x947e5f:
        R.sub((R.eax >>> 0), 0x58, 32); // 947e5f: cmp eax, 0x58
        if (!R.cLE) { pc = 0x947f53; continue; } // 947e62: jg 0x947f53
        pc = 0x947e68; continue;
      case 0x947e68:
        if (R.zf) { pc = 0x9480e6; continue; } // 947e68: je 0x9480e6
        pc = 0x947e6e; continue;
      case 0x947e6e:
        R.eax = (R.sub((R.eax >>> 0), 0x43, 32)) | 0; // 947e6e: sub eax, 0x43
        if (R.zf) { pc = 0x947f16; continue; } // 947e71: je 0x947f16
        pc = 0x947e77; continue;
      case 0x947e77:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947e77: dec eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947e78: dec eax
        if (R.zf) { pc = 0x947eeb; continue; } // 947e79: je 0x947eeb
        pc = 0x947e7b; continue;
      case 0x947e7b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947e7b: dec eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947e7c: dec eax
        if (R.zf) { pc = 0x947eeb; continue; } // 947e7d: je 0x947eeb
        pc = 0x947e7f; continue;
      case 0x947e7f:
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 947e7f: sub eax, 0xc
        if (!R.zf) { pc = 0x948271; continue; } // 947e82: jne 0x948271
        pc = 0x947e88; continue;
      case 0x947e88:
        R.logic(R.m.u16(((R.ebp + -0x4) | 0) >>> 0) & 0x830, 16); // 947e88: test word ptr [ebp - 4], 0x830
        if (!R.zf) { pc = 0x947e94; continue; } // 947e8e: jne 0x947e94
        pc = 0x947e90; continue;
      case 0x947e90:
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x8, 8)); // 947e90: or byte ptr [ebp - 3], 8
        pc = 0x947e94; continue;
      case 0x947e94:
        R.esi = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 947e94: mov esi, dword ptr [ebp - 0x10]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 947e97: cmp esi, -1
        if (!R.zf) { pc = 0x947ea1; continue; } // 947e9a: jne 0x947ea1
        pc = 0x947e9c; continue;
      case 0x947e9c:
        R.esi = (0x7fffffff) | 0; // 947e9c: mov esi, 0x7fffffff
        pc = 0x947ea1; continue;
      case 0x947ea1:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 947ea1: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 947ea4: push eax
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 947ea5: call 0x948446
        R.logic(R.m.u16(((R.ebp + -0x4) | 0) >>> 0) & 0x810, 16); // 947eaa: test word ptr [ebp - 4], 0x810
        R.ecx = (R.pop()) | 0; // 947eb0: pop ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 947eb1: mov ecx, eax
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 947eb3: mov dword ptr [ebp - 8], ecx
        if (R.zf) { pc = 0x9480ba; continue; } // 947eb6: je 0x9480ba
        pc = 0x947ebc; continue;
      case 0x947ebc:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 947ebc: test ecx, ecx
        if (!R.zf) { pc = 0x947ec9; continue; } // 947ebe: jne 0x947ec9
        pc = 0x947ec0; continue;
      case 0x947ec0:
        R.ecx = (R.m.u32(((0xad6c4c) | 0) >>> 0)) | 0; // 947ec0: mov ecx, dword ptr [0xad6c4c]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 947ec6: mov dword ptr [ebp - 8], ecx
        pc = 0x947ec9; continue;
      case 0x947ec9:
        R.m.w32(((R.ebp + -0x24) | 0) >>> 0, 0x1); // 947ec9: mov dword ptr [ebp - 0x24], 1
        R.eax = ((R.ecx >>> 0)) | 0; // 947ed0: mov eax, ecx
        pc = 0x947ed2; continue;
      case 0x947ed2:
        R.edx = ((R.esi >>> 0)) | 0; // 947ed2: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 947ed4: dec esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 947ed5: test edx, edx
        if (R.zf) { pc = 0x9480b1; continue; } // 947ed7: je 0x9480b1
        pc = 0x947edd; continue;
      case 0x947edd:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x0, 16); // 947edd: cmp word ptr [eax], 0
        if (R.zf) { pc = 0x9480b1; continue; } // 947ee1: je 0x9480b1
        pc = 0x947ee7; continue;
      case 0x947ee7:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 947ee7: inc eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 947ee8: inc eax
        pc = 0x947ed2; continue; // 947ee9: jmp 0x947ed2
      case 0x947eeb:
        R.m.w32(((R.ebp + -0x34) | 0) >>> 0, 0x1); // 947eeb: mov dword ptr [ebp - 0x34], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x20, 8)) & 0xff) << 0)) | 0; // 947ef2: add bl, 0x20
        pc = 0x947ef5; continue;
      case 0x947ef5:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x40, 32)); // 947ef5: or dword ptr [ebp - 4], 0x40
        R.edi = (((R.ebp + -0x248) | 0)) | 0; // 947ef9: lea edi, [ebp - 0x248]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 947eff: cmp ecx, edx
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.edi >>> 0)); // 947f01: mov dword ptr [ebp - 8], edi
        if (!R.cL) { pc = 0x947fd9; continue; } // 947f04: jge 0x947fd9
        pc = 0x947f0a; continue;
      case 0x947f0a:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x6); // 947f0a: mov dword ptr [ebp - 0x10], 6
        pc = 0x947fe7; continue; // 947f11: jmp 0x947fe7
      case 0x947f16:
        R.logic(R.m.u16(((R.ebp + -0x4) | 0) >>> 0) & 0x830, 16); // 947f16: test word ptr [ebp - 4], 0x830
        if (!R.zf) { pc = 0x947f22; continue; } // 947f1c: jne 0x947f22
        pc = 0x947f1e; continue;
      case 0x947f1e:
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x8, 8)); // 947f1e: or byte ptr [ebp - 3], 8
        pc = 0x947f22; continue;
      case 0x947f22:
        R.logic(R.m.u16(((R.ebp + -0x4) | 0) >>> 0) & 0x810, 16); // 947f22: test word ptr [ebp - 4], 0x810
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 947f28: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 947f2b: push eax
        if (R.zf) { pc = 0x947f69; continue; } // 947f2c: je 0x947f69
        pc = 0x947f2e; continue;
      case 0x947f2e:
        R.call(0x948463, { n: 0, thisEcx: false, calleeClean: false }); // 947f2e: call 0x948463
        R.push((R.eax >>> 0)); // 947f33: push eax
        R.eax = (((R.ebp + -0x248) | 0)) | 0; // 947f34: lea eax, [ebp - 0x248]
        R.push((R.eax >>> 0)); // 947f3a: push eax
        R.call(0x94eca1, { n: 3, thisEcx: false, calleeClean: false }); // 947f3b: call 0x94eca1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 947f40: add esp, 0xc
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 947f43: mov dword ptr [ebp - 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 947f46: test eax, eax
        if (!R.cL) { pc = 0x947f7c; continue; } // 947f48: jge 0x947f7c
        pc = 0x947f4a; continue;
      case 0x947f4a:
        R.m.w32(((R.ebp + -0x28) | 0) >>> 0, 0x1); // 947f4a: mov dword ptr [ebp - 0x28], 1
        pc = 0x947f7c; continue; // 947f51: jmp 0x947f7c
      case 0x947f53:
        R.eax = (R.sub((R.eax >>> 0), 0x5a, 32)) | 0; // 947f53: sub eax, 0x5a
        if (R.zf) { pc = 0x947f8a; continue; } // 947f56: je 0x947f8a
        pc = 0x947f58; continue;
      case 0x947f58:
        R.eax = (R.sub((R.eax >>> 0), 0x9, 32)) | 0; // 947f58: sub eax, 9
        if (R.zf) { pc = 0x947f22; continue; } // 947f5b: je 0x947f22
        pc = 0x947f5d; continue;
      case 0x947f5d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 947f5d: dec eax
        if (R.zf) { pc = 0x94814c; continue; } // 947f5e: je 0x94814c
        pc = 0x947f64; continue;
      case 0x947f64:
        pc = 0x948271; continue; // 947f64: jmp 0x948271
      case 0x947f69:
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 947f69: call 0x948446
        R.ecx = (R.pop()) | 0; // 947f6e: pop ecx
        R.m.w8(((R.ebp + -0x248) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 947f6f: mov byte ptr [ebp - 0x248], al
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0x1); // 947f75: mov dword ptr [ebp - 0xc], 1
        pc = 0x947f7c; continue;
      case 0x947f7c:
        R.eax = (((R.ebp + -0x248) | 0)) | 0; // 947f7c: lea eax, [ebp - 0x248]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 947f82: mov dword ptr [ebp - 8], eax
        pc = 0x948271; continue; // 947f85: jmp 0x948271
      case 0x947f8a:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 947f8a: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 947f8d: push eax
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 947f8e: call 0x948446
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 947f93: test eax, eax
        R.ecx = (R.pop()) | 0; // 947f95: pop ecx
        if (R.zf) { pc = 0x947fcb; continue; } // 947f96: je 0x947fcb
        pc = 0x947f98; continue;
      case 0x947f98:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 947f98: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 947f9b: test ecx, ecx
        if (R.zf) { pc = 0x947fcb; continue; } // 947f9d: je 0x947fcb
        pc = 0x947f9f; continue;
      case 0x947f9f:
        R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) & 0x8, 8); // 947f9f: test byte ptr [ebp - 3], 8
        if (R.zf) { pc = 0x947fbc; continue; } // 947fa3: je 0x947fbc
        pc = 0x947fa5; continue;
      case 0x947fa5:
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 947fa5: movsx eax, word ptr [eax]
        R.eax = (R.shr((R.eax >>> 0), 0x1, 32)) | 0; // 947fa8: shr eax, 1
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 947faa: mov dword ptr [ebp - 8], ecx
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 947fad: mov dword ptr [ebp - 0xc], eax
        R.m.w32(((R.ebp + -0x24) | 0) >>> 0, 0x1); // 947fb0: mov dword ptr [ebp - 0x24], 1
        pc = 0x948271; continue; // 947fb7: jmp 0x948271
      case 0x947fbc:
        R.m.w32(((R.ebp + -0x24) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x24) | 0) >>> 0) & 0x0, 32)); // 947fbc: and dword ptr [ebp - 0x24], 0
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 947fc0: mov dword ptr [ebp - 8], ecx
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 947fc3: movsx eax, word ptr [eax]
        pc = 0x94826e; continue; // 947fc6: jmp 0x94826e
      case 0x947fcb:
        R.eax = (R.m.u32(((0xad6c48) | 0) >>> 0)) | 0; // 947fcb: mov eax, dword ptr [0xad6c48]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 947fd0: mov dword ptr [ebp - 8], eax
        R.push((R.eax >>> 0)); // 947fd3: push eax
        pc = 0x948067; continue; // 947fd4: jmp 0x948067
      case 0x947fd9:
        if (!R.zf) { pc = 0x947fe7; continue; } // 947fd9: jne 0x947fe7
        pc = 0x947fdb; continue;
      case 0x947fdb:
        R.sub(((R.ebx >>> 0) & 0xff), 0x67, 8); // 947fdb: cmp bl, 0x67
        if (!R.zf) { pc = 0x947fe7; continue; } // 947fde: jne 0x947fe7
        pc = 0x947fe0; continue;
      case 0x947fe0:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x1); // 947fe0: mov dword ptr [ebp - 0x10], 1
        pc = 0x947fe7; continue;
      case 0x947fe7:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 947fe7: mov eax, dword ptr [ebp + 0x10]
        R.push(R.m.u32(((R.ebp + -0x34) | 0) >>> 0)); // 947fea: push dword ptr [ebp - 0x34]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 947fed: add eax, 8
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 947ff0: mov dword ptr [ebp + 0x10], eax
        R.push(R.m.u32(((R.ebp + -0x10) | 0) >>> 0)); // 947ff3: push dword ptr [ebp - 0x10]
        R.ecx = (R.m.u32(((R.eax + -0x8) | 0) >>> 0)) | 0; // 947ff6: mov ecx, dword ptr [eax - 8]
        R.m.w32(((R.ebp + -0x48) | 0) >>> 0, (R.ecx >>> 0)); // 947ff9: mov dword ptr [ebp - 0x48], ecx
        R.eax = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 947ffc: mov eax, dword ptr [eax - 4]
        R.m.w32(((R.ebp + -0x44) | 0) >>> 0, (R.eax >>> 0)); // 947fff: mov dword ptr [ebp - 0x44], eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 948002: movsx eax, bl
        R.push((R.eax >>> 0)); // 948005: push eax
        R.eax = (((R.ebp + -0x248) | 0)) | 0; // 948006: lea eax, [ebp - 0x248]
        R.push((R.eax >>> 0)); // 94800c: push eax
        R.eax = (((R.ebp + -0x48) | 0)) | 0; // 94800d: lea eax, [ebp - 0x48]
        R.push((R.eax >>> 0)); // 948010: push eax
        R.callInd(R.m.u32(((0xad8da0) | 0) >>> 0)); // 948011: call dword ptr [0xad8da0]
        R.esi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 948017: mov esi, dword ptr [ebp - 4]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 94801a: add esp, 0x14
        R.esi = (R.logic((R.esi >>> 0) & 0x80, 32)) | 0; // 94801d: and esi, 0x80
        if (R.zf) { pc = 0x948039; continue; } // 948023: je 0x948039
        pc = 0x948025; continue;
      case 0x948025:
        R.sub(R.m.u32(((R.ebp + -0x10) | 0) >>> 0), 0x0, 32); // 948025: cmp dword ptr [ebp - 0x10], 0
        if (!R.zf) { pc = 0x948039; continue; } // 948029: jne 0x948039
        pc = 0x94802b; continue;
      case 0x94802b:
        R.eax = (((R.ebp + -0x248) | 0)) | 0; // 94802b: lea eax, [ebp - 0x248]
        R.push((R.eax >>> 0)); // 948031: push eax
        R.callInd(R.m.u32(((0xad8dac) | 0) >>> 0)); // 948032: call dword ptr [0xad8dac]
        R.ecx = (R.pop()) | 0; // 948038: pop ecx
        pc = 0x948039; continue;
      case 0x948039:
        R.sub(((R.ebx >>> 0) & 0xff), 0x67, 8); // 948039: cmp bl, 0x67
        if (!R.zf) { pc = 0x948050; continue; } // 94803c: jne 0x948050
        pc = 0x94803e; continue;
      case 0x94803e:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 94803e: test esi, esi
        if (!R.zf) { pc = 0x948050; continue; } // 948040: jne 0x948050
        pc = 0x948042; continue;
      case 0x948042:
        R.eax = (((R.ebp + -0x248) | 0)) | 0; // 948042: lea eax, [ebp - 0x248]
        R.push((R.eax >>> 0)); // 948048: push eax
        R.callInd(R.m.u32(((0xad8da4) | 0) >>> 0)); // 948049: call dword ptr [0xad8da4]
        R.ecx = (R.pop()) | 0; // 94804f: pop ecx
        pc = 0x948050; continue;
      case 0x948050:
        R.sub(R.m.u8(((R.ebp + -0x248) | 0) >>> 0), 0x2d, 8); // 948050: cmp byte ptr [ebp - 0x248], 0x2d
        if (!R.zf) { pc = 0x948066; continue; } // 948057: jne 0x948066
        pc = 0x948059; continue;
      case 0x948059:
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x1, 8)); // 948059: or byte ptr [ebp - 3], 1
        R.edi = (((R.ebp + -0x247) | 0)) | 0; // 94805d: lea edi, [ebp - 0x247]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.edi >>> 0)); // 948063: mov dword ptr [ebp - 8], edi
        pc = 0x948066; continue;
      case 0x948066:
        R.push((R.edi >>> 0)); // 948066: push edi
        pc = 0x948067; continue;
      case 0x948067:
        R.call(0x9488e0, { n: 0, thisEcx: false, calleeClean: false }); // 948067: call 0x9488e0
        R.ecx = (R.pop()) | 0; // 94806c: pop ecx
        pc = 0x94826e; continue; // 94806d: jmp 0x94826e
      case 0x948072:
        R.eax = (R.sub((R.eax >>> 0), 0x69, 32)) | 0; // 948072: sub eax, 0x69
        if (R.zf) { pc = 0x94814c; continue; } // 948075: je 0x94814c
        pc = 0x94807b; continue;
      case 0x94807b:
        R.eax = (R.sub((R.eax >>> 0), 0x5, 32)) | 0; // 94807b: sub eax, 5
        if (R.zf) { pc = 0x948122; continue; } // 94807e: je 0x948122
        pc = 0x948084; continue;
      case 0x948084:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 948084: dec eax
        if (R.zf) { pc = 0x94810f; continue; } // 948085: je 0x94810f
        pc = 0x94808b; continue;
      case 0x94808b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 94808b: dec eax
        if (R.zf) { pc = 0x9480df; continue; } // 94808c: je 0x9480df
        pc = 0x94808e; continue;
      case 0x94808e:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 94808e: sub eax, 3
        if (R.zf) { pc = 0x947e94; continue; } // 948091: je 0x947e94
        pc = 0x948097; continue;
      case 0x948097:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 948097: dec eax
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 948098: dec eax
        if (R.zf) { pc = 0x948150; continue; } // 948099: je 0x948150
        pc = 0x94809f; continue;
      case 0x94809f:
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 94809f: sub eax, 3
        if (!R.zf) { pc = 0x948271; continue; } // 9480a2: jne 0x948271
        pc = 0x9480a8; continue;
      case 0x9480a8:
        R.m.w32(((R.ebp + -0x2c) | 0) >>> 0, 0x27); // 9480a8: mov dword ptr [ebp - 0x2c], 0x27
        pc = 0x9480ed; continue; // 9480af: jmp 0x9480ed
      case 0x9480b1:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9480b1: sub eax, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 9480b3: sar eax, 1
        pc = 0x94826e; continue; // 9480b5: jmp 0x94826e
      case 0x9480ba:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9480ba: test ecx, ecx
        if (!R.zf) { pc = 0x9480c7; continue; } // 9480bc: jne 0x9480c7
        pc = 0x9480be; continue;
      case 0x9480be:
        R.ecx = (R.m.u32(((0xad6c48) | 0) >>> 0)) | 0; // 9480be: mov ecx, dword ptr [0xad6c48]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 9480c4: mov dword ptr [ebp - 8], ecx
        pc = 0x9480c7; continue;
      case 0x9480c7:
        R.eax = ((R.ecx >>> 0)) | 0; // 9480c7: mov eax, ecx
        pc = 0x9480c9; continue;
      case 0x9480c9:
        R.edx = ((R.esi >>> 0)) | 0; // 9480c9: mov edx, esi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 9480cb: dec esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9480cc: test edx, edx
        if (R.zf) { pc = 0x9480d8; continue; } // 9480ce: je 0x9480d8
        pc = 0x9480d0; continue;
      case 0x9480d0:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 9480d0: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x9480d8; continue; } // 9480d3: je 0x9480d8
        pc = 0x9480d5; continue;
      case 0x9480d5:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9480d5: inc eax
        pc = 0x9480c9; continue; // 9480d6: jmp 0x9480c9
      case 0x9480d8:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9480d8: sub eax, ecx
        pc = 0x94826e; continue; // 9480da: jmp 0x94826e
      case 0x9480df:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x8); // 9480df: mov dword ptr [ebp - 0x10], 8
        pc = 0x9480e6; continue;
      case 0x9480e6:
        R.m.w32(((R.ebp + -0x2c) | 0) >>> 0, 0x7); // 9480e6: mov dword ptr [ebp - 0x2c], 7
        pc = 0x9480ed; continue;
      case 0x9480ed:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x80, 8); // 9480ed: test byte ptr [ebp - 4], 0x80
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0x10); // 9480f1: mov dword ptr [ebp - 0xc], 0x10
        if (R.zf) { pc = 0x948157; continue; } // 9480f8: je 0x948157
        pc = 0x9480fa; continue;
      case 0x9480fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + -0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9480fa: mov al, byte ptr [ebp - 0x2c]
        R.m.w8(((R.ebp + -0x16) | 0) >>> 0, 0x30); // 9480fd: mov byte ptr [ebp - 0x16], 0x30
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x51, 8)) & 0xff) << 0)) | 0; // 948101: add al, 0x51
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, 0x2); // 948103: mov dword ptr [ebp - 0x1c], 2
        R.m.w8(((R.ebp + -0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94810a: mov byte ptr [ebp - 0x15], al
        pc = 0x948157; continue; // 94810d: jmp 0x948157
      case 0x94810f:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x80, 8); // 94810f: test byte ptr [ebp - 4], 0x80
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0x8); // 948113: mov dword ptr [ebp - 0xc], 8
        if (R.zf) { pc = 0x948157; continue; } // 94811a: je 0x948157
        pc = 0x94811c; continue;
      case 0x94811c:
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x2, 8)); // 94811c: or byte ptr [ebp - 3], 2
        pc = 0x948157; continue; // 948120: jmp 0x948157
      case 0x948122:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 948122: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 948125: push eax
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 948126: call 0x948446
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x20, 8); // 94812b: test byte ptr [ebp - 4], 0x20
        R.ecx = (R.pop()) | 0; // 94812f: pop ecx
        if (R.zf) { pc = 0x94813b; continue; } // 948130: je 0x94813b
        pc = 0x948132; continue;
      case 0x948132:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + -0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 948132: mov cx, word ptr [ebp - 0x14]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 948136: mov word ptr [eax], cx
        pc = 0x948140; continue; // 948139: jmp 0x948140
      case 0x94813b:
        R.ecx = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 94813b: mov ecx, dword ptr [ebp - 0x14]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 94813e: mov dword ptr [eax], ecx
        pc = 0x948140; continue;
      case 0x948140:
        R.m.w32(((R.ebp + -0x28) | 0) >>> 0, 0x1); // 948140: mov dword ptr [ebp - 0x28], 1
        pc = 0x94836f; continue; // 948147: jmp 0x94836f
      case 0x94814c:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) | 0x40, 32)); // 94814c: or dword ptr [ebp - 4], 0x40
        pc = 0x948150; continue;
      case 0x948150:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, 0xa); // 948150: mov dword ptr [ebp - 0xc], 0xa
        pc = 0x948157; continue;
      case 0x948157:
        R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) & 0x80, 8); // 948157: test byte ptr [ebp - 3], 0x80
        if (R.zf) { pc = 0x948169; continue; } // 94815b: je 0x948169
        pc = 0x94815d; continue;
      case 0x94815d:
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 94815d: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 948160: push eax
        R.call(0x948453, { n: 0, thisEcx: false, calleeClean: false }); // 948161: call 0x948453
        R.ecx = (R.pop()) | 0; // 948166: pop ecx
        pc = 0x9481aa; continue; // 948167: jmp 0x9481aa
      case 0x948169:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x20, 8); // 948169: test byte ptr [ebp - 4], 0x20
        if (R.zf) { pc = 0x948190; continue; } // 94816d: je 0x948190
        pc = 0x94816f; continue;
      case 0x94816f:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x40, 8); // 94816f: test byte ptr [ebp - 4], 0x40
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 948173: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 948176: push eax
        if (R.zf) { pc = 0x948185; continue; } // 948177: je 0x948185
        pc = 0x948179; continue;
      case 0x948179:
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 948179: call 0x948446
        R.ecx = (R.pop()) | 0; // 94817e: pop ecx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 94817f: movsx eax, ax
        pc = 0x948182; continue;
      case 0x948182:
        R.edx = R.eax < 0 ? -1 : 0; // 948182: cdq 
        pc = 0x9481aa; continue; // 948183: jmp 0x9481aa
      case 0x948185:
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 948185: call 0x948446
        R.ecx = (R.pop()) | 0; // 94818a: pop ecx
        R.eax = (((R.eax >>> 0) & 0xffff)) | 0; // 94818b: movzx eax, ax
        pc = 0x948182; continue; // 94818e: jmp 0x948182
      case 0x948190:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x40, 8); // 948190: test byte ptr [ebp - 4], 0x40
        R.eax = (((R.ebp + 0x10) | 0)) | 0; // 948194: lea eax, [ebp + 0x10]
        R.push((R.eax >>> 0)); // 948197: push eax
        if (R.zf) { pc = 0x9481a2; continue; } // 948198: je 0x9481a2
        pc = 0x94819a; continue;
      case 0x94819a:
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 94819a: call 0x948446
        R.ecx = (R.pop()) | 0; // 94819f: pop ecx
        pc = 0x948182; continue; // 9481a0: jmp 0x948182
      case 0x9481a2:
        R.call(0x948446, { n: 0, thisEcx: false, calleeClean: false }); // 9481a2: call 0x948446
        R.ecx = (R.pop()) | 0; // 9481a7: pop ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9481a8: xor edx, edx
        pc = 0x9481aa; continue;
      case 0x9481aa:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x40, 8); // 9481aa: test byte ptr [ebp - 4], 0x40
        if (R.zf) { pc = 0x9481cb; continue; } // 9481ae: je 0x9481cb
        pc = 0x9481b0; continue;
      case 0x9481b0:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9481b0: test edx, edx
        if (!R.cLE) { pc = 0x9481cb; continue; } // 9481b2: jg 0x9481cb
        pc = 0x9481b4; continue;
      case 0x9481b4:
        if (R.cL) { pc = 0x9481ba; continue; } // 9481b4: jl 0x9481ba
        pc = 0x9481b6; continue;
      case 0x9481b6:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9481b6: test eax, eax
        if (!R.cf) { pc = 0x9481cb; continue; } // 9481b8: jae 0x9481cb
        pc = 0x9481ba; continue;
      case 0x9481ba:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 9481ba: neg eax
        R.edx = (R.add((R.edx >>> 0), 0x0, 32, R.cf ? 1 : 0)) | 0; // 9481bc: adc edx, 0
        R.esi = ((R.eax >>> 0)) | 0; // 9481bf: mov esi, eax
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 9481c1: neg edx
        R.m.w8(((R.ebp + -0x3) | 0) >>> 0, R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) | 0x1, 8)); // 9481c3: or byte ptr [ebp - 3], 1
        R.edi = ((R.edx >>> 0)) | 0; // 9481c7: mov edi, edx
        pc = 0x9481cf; continue; // 9481c9: jmp 0x9481cf
      case 0x9481cb:
        R.esi = ((R.eax >>> 0)) | 0; // 9481cb: mov esi, eax
        R.edi = ((R.edx >>> 0)) | 0; // 9481cd: mov edi, edx
        pc = 0x9481cf; continue;
      case 0x9481cf:
        R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) & 0x80, 8); // 9481cf: test byte ptr [ebp - 3], 0x80
        if (!R.zf) { pc = 0x9481d8; continue; } // 9481d3: jne 0x9481d8
        pc = 0x9481d5; continue;
      case 0x9481d5:
        R.edi = (R.logic((R.edi >>> 0) & 0x0, 32)) | 0; // 9481d5: and edi, 0
        pc = 0x9481d8; continue;
      case 0x9481d8:
        R.sub(R.m.u32(((R.ebp + -0x10) | 0) >>> 0), 0x0, 32); // 9481d8: cmp dword ptr [ebp - 0x10], 0
        if (!R.cL) { pc = 0x9481e7; continue; } // 9481dc: jge 0x9481e7
        pc = 0x9481de; continue;
      case 0x9481de:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, 0x1); // 9481de: mov dword ptr [ebp - 0x10], 1
        pc = 0x9481eb; continue; // 9481e5: jmp 0x9481eb
      case 0x9481e7:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0xfffffff7, 32)); // 9481e7: and dword ptr [ebp - 4], 0xfffffff7
        pc = 0x9481eb; continue;
      case 0x9481eb:
        R.eax = ((R.esi >>> 0)) | 0; // 9481eb: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) | (R.edi >>> 0), 32)) | 0; // 9481ed: or eax, edi
        if (!R.zf) { pc = 0x9481f5; continue; } // 9481ef: jne 0x9481f5
        pc = 0x9481f1; continue;
      case 0x9481f1:
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x1c) | 0) >>> 0) & 0x0, 32)); // 9481f1: and dword ptr [ebp - 0x1c], 0
        pc = 0x9481f5; continue;
      case 0x9481f5:
        R.eax = (((R.ebp + -0x49) | 0)) | 0; // 9481f5: lea eax, [ebp - 0x49]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 9481f8: mov dword ptr [ebp - 8], eax
        pc = 0x9481fb; continue;
      case 0x9481fb:
        R.eax = (R.m.u32(((R.ebp + -0x10) | 0) >>> 0)) | 0; // 9481fb: mov eax, dword ptr [ebp - 0x10]
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x10) | 0) >>> 0), -1, 32)); // 9481fe: dec dword ptr [ebp - 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948201: test eax, eax
        if (!R.cLE) { pc = 0x94820b; continue; } // 948203: jg 0x94820b
        pc = 0x948205; continue;
      case 0x948205:
        R.eax = ((R.esi >>> 0)) | 0; // 948205: mov eax, esi
        R.eax = (R.logic((R.eax >>> 0) | (R.edi >>> 0), 32)) | 0; // 948207: or eax, edi
        if (R.zf) { pc = 0x948246; continue; } // 948209: je 0x948246
        pc = 0x94820b; continue;
      case 0x94820b:
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 94820b: mov eax, dword ptr [ebp - 0xc]
        R.edx = R.eax < 0 ? -1 : 0; // 94820e: cdq 
        R.push((R.edx >>> 0)); // 94820f: push edx
        R.push((R.eax >>> 0)); // 948210: push eax
        R.push((R.edi >>> 0)); // 948211: push edi
        R.push((R.esi >>> 0)); // 948212: push esi
        R.m.w32(((R.ebp + -0x40) | 0) >>> 0, (R.eax >>> 0)); // 948213: mov dword ptr [ebp - 0x40], eax
        R.m.w32(((R.ebp + -0x3c) | 0) >>> 0, (R.edx >>> 0)); // 948216: mov dword ptr [ebp - 0x3c], edx
        R.call(0x94ed10, { n: 4, thisEcx: false, calleeClean: true }); // 948219: call 0x94ed10
        R.push(R.m.u32(((R.ebp + -0x3c) | 0) >>> 0)); // 94821e: push dword ptr [ebp - 0x3c]
        R.ebx = ((R.eax >>> 0)) | 0; // 948221: mov ebx, eax
        R.ebx = (R.add((R.ebx >>> 0), 0x30, 32)) | 0; // 948223: add ebx, 0x30
        R.push(R.m.u32(((R.ebp + -0x40) | 0) >>> 0)); // 948226: push dword ptr [ebp - 0x40]
        R.push((R.edi >>> 0)); // 948229: push edi
        R.push((R.esi >>> 0)); // 94822a: push esi
        R.call(0x94dac0, { n: 4, thisEcx: false, calleeClean: true }); // 94822b: call 0x94dac0
        R.sub((R.ebx >>> 0), 0x39, 32); // 948230: cmp ebx, 0x39
        R.esi = ((R.eax >>> 0)) | 0; // 948233: mov esi, eax
        R.edi = ((R.edx >>> 0)) | 0; // 948235: mov edi, edx
        if (R.cLE) { pc = 0x94823c; continue; } // 948237: jle 0x94823c
        pc = 0x948239; continue;
      case 0x948239:
        R.ebx = (R.add((R.ebx >>> 0), R.m.u32(((R.ebp + -0x2c) | 0) >>> 0), 32)) | 0; // 948239: add ebx, dword ptr [ebp - 0x2c]
        pc = 0x94823c; continue;
      case 0x94823c:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94823c: mov eax, dword ptr [ebp - 8]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), -1, 32)); // 94823f: dec dword ptr [ebp - 8]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 948242: mov byte ptr [eax], bl
        pc = 0x9481fb; continue; // 948244: jmp 0x9481fb
      case 0x948246:
        R.eax = (((R.ebp + -0x49) | 0)) | 0; // 948246: lea eax, [ebp - 0x49]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 32)) | 0; // 948249: sub eax, dword ptr [ebp - 8]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), 1, 32)); // 94824c: inc dword ptr [ebp - 8]
        R.logic(R.m.u8(((R.ebp + -0x3) | 0) >>> 0) & 0x2, 8); // 94824f: test byte ptr [ebp - 3], 2
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 948253: mov dword ptr [ebp - 0xc], eax
        if (R.zf) { pc = 0x948271; continue; } // 948256: je 0x948271
        pc = 0x948258; continue;
      case 0x948258:
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 948258: mov ecx, dword ptr [ebp - 8]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x30, 8); // 94825b: cmp byte ptr [ecx], 0x30
        if (!R.zf) { pc = 0x948264; continue; } // 94825e: jne 0x948264
        pc = 0x948260; continue;
      case 0x948260:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948260: test eax, eax
        if (!R.zf) { pc = 0x948271; continue; } // 948262: jne 0x948271
        pc = 0x948264; continue;
      case 0x948264:
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), -1, 32)); // 948264: dec dword ptr [ebp - 8]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 948267: inc eax
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 948268: mov ecx, dword ptr [ebp - 8]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x30); // 94826b: mov byte ptr [ecx], 0x30
        pc = 0x94826e; continue;
      case 0x94826e:
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.eax >>> 0)); // 94826e: mov dword ptr [ebp - 0xc], eax
        pc = 0x948271; continue;
      case 0x948271:
        R.sub(R.m.u32(((R.ebp + -0x28) | 0) >>> 0), 0x0, 32); // 948271: cmp dword ptr [ebp - 0x28], 0
        if (!R.zf) { pc = 0x94836f; continue; } // 948275: jne 0x94836f
        pc = 0x94827b; continue;
      case 0x94827b:
        R.ebx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94827b: mov ebx, dword ptr [ebp - 4]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 94827e: test bl, 0x40
        if (R.zf) { pc = 0x9482a9; continue; } // 948281: je 0x9482a9
        pc = 0x948283; continue;
      case 0x948283:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 948283: test bh, 1
        if (R.zf) { pc = 0x94828e; continue; } // 948286: je 0x94828e
        pc = 0x948288; continue;
      case 0x948288:
        R.m.w8(((R.ebp + -0x16) | 0) >>> 0, 0x2d); // 948288: mov byte ptr [ebp - 0x16], 0x2d
        pc = 0x9482a2; continue; // 94828c: jmp 0x9482a2
      case 0x94828e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 94828e: test bl, 1
        if (R.zf) { pc = 0x948299; continue; } // 948291: je 0x948299
        pc = 0x948293; continue;
      case 0x948293:
        R.m.w8(((R.ebp + -0x16) | 0) >>> 0, 0x2b); // 948293: mov byte ptr [ebp - 0x16], 0x2b
        pc = 0x9482a2; continue; // 948297: jmp 0x9482a2
      case 0x948299:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 948299: test bl, 2
        if (R.zf) { pc = 0x9482a9; continue; } // 94829c: je 0x9482a9
        pc = 0x94829e; continue;
      case 0x94829e:
        R.m.w8(((R.ebp + -0x16) | 0) >>> 0, 0x20); // 94829e: mov byte ptr [ebp - 0x16], 0x20
        pc = 0x9482a2; continue;
      case 0x9482a2:
        R.m.w32(((R.ebp + -0x1c) | 0) >>> 0, 0x1); // 9482a2: mov dword ptr [ebp - 0x1c], 1
        pc = 0x9482a9; continue;
      case 0x9482a9:
        R.esi = (R.m.u32(((R.ebp + -0x20) | 0) >>> 0)) | 0; // 9482a9: mov esi, dword ptr [ebp - 0x20]
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.ebp + -0x1c) | 0) >>> 0), 32)) | 0; // 9482ac: sub esi, dword ptr [ebp - 0x1c]
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 32)) | 0; // 9482af: sub esi, dword ptr [ebp - 0xc]
        R.logic(((R.ebx >>> 0) & 0xff) & 0xc, 8); // 9482b2: test bl, 0xc
        if (!R.zf) { pc = 0x9482c9; continue; } // 9482b5: jne 0x9482c9
        pc = 0x9482b7; continue;
      case 0x9482b7:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 9482b7: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 9482ba: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9482bb: push dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 9482be: push esi
        R.push(0x20); // 9482bf: push 0x20
        R.call(0x9483dd, { n: 4, thisEcx: false, calleeClean: false }); // 9482c1: call 0x9483dd
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9482c6: add esp, 0x10
        pc = 0x9482c9; continue;
      case 0x9482c9:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 9482c9: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 9482cc: push eax
        R.eax = (((R.ebp + -0x16) | 0)) | 0; // 9482cd: lea eax, [ebp - 0x16]
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9482d0: push dword ptr [ebp + 8]
        R.push(R.m.u32(((R.ebp + -0x1c) | 0) >>> 0)); // 9482d3: push dword ptr [ebp - 0x1c]
        R.push((R.eax >>> 0)); // 9482d6: push eax
        R.call(0x94840e, { n: 4, thisEcx: false, calleeClean: false }); // 9482d7: call 0x94840e
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9482dc: add esp, 0x10
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 9482df: test bl, 8
        if (R.zf) { pc = 0x9482fb; continue; } // 9482e2: je 0x9482fb
        pc = 0x9482e4; continue;
      case 0x9482e4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 9482e4: test bl, 4
        if (!R.zf) { pc = 0x9482fb; continue; } // 9482e7: jne 0x9482fb
        pc = 0x9482e9; continue;
      case 0x9482e9:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 9482e9: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 9482ec: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 9482ed: push dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 9482f0: push esi
        R.push(0x30); // 9482f1: push 0x30
        R.call(0x9483dd, { n: 4, thisEcx: false, calleeClean: false }); // 9482f3: call 0x9483dd
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9482f8: add esp, 0x10
        pc = 0x9482fb; continue;
      case 0x9482fb:
        R.sub(R.m.u32(((R.ebp + -0x24) | 0) >>> 0), 0x0, 32); // 9482fb: cmp dword ptr [ebp - 0x24], 0
        if (R.zf) { pc = 0x948342; continue; } // 9482ff: je 0x948342
        pc = 0x948301; continue;
      case 0x948301:
        R.sub(R.m.u32(((R.ebp + -0xc) | 0) >>> 0), 0x0, 32); // 948301: cmp dword ptr [ebp - 0xc], 0
        if (R.cLE) { pc = 0x948342; continue; } // 948305: jle 0x948342
        pc = 0x948307; continue;
      case 0x948307:
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 948307: mov eax, dword ptr [ebp - 0xc]
        R.ebx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94830a: mov ebx, dword ptr [ebp - 8]
        R.edi = (((R.eax + -0x1) | 0)) | 0; // 94830d: lea edi, [eax - 1]
        pc = 0x948310; continue;
      case 0x948310:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 948310: mov ax, word ptr [ebx]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 948313: inc ebx
        R.push((R.eax >>> 0)); // 948314: push eax
        R.eax = (((R.ebp + -0x38) | 0)) | 0; // 948315: lea eax, [ebp - 0x38]
        R.push((R.eax >>> 0)); // 948318: push eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 948319: inc ebx
        R.call(0x94eca1, { n: 0, thisEcx: false, calleeClean: false }); // 94831a: call 0x94eca1
        R.ecx = (R.pop()) | 0; // 94831f: pop ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948320: test eax, eax
        R.ecx = (R.pop()) | 0; // 948322: pop ecx
        if (R.cLE) { pc = 0x948357; continue; } // 948323: jle 0x948357
        pc = 0x948325; continue;
      case 0x948325:
        R.ecx = (((R.ebp + -0x14) | 0)) | 0; // 948325: lea ecx, [ebp - 0x14]
        R.push((R.ecx >>> 0)); // 948328: push ecx
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 948329: push dword ptr [ebp + 8]
        R.push((R.eax >>> 0)); // 94832c: push eax
        R.eax = (((R.ebp + -0x38) | 0)) | 0; // 94832d: lea eax, [ebp - 0x38]
        R.push((R.eax >>> 0)); // 948330: push eax
        R.call(0x94840e, { n: 4, thisEcx: false, calleeClean: false }); // 948331: call 0x94840e
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 948336: add esp, 0x10
        R.eax = ((R.edi >>> 0)) | 0; // 948339: mov eax, edi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 94833b: dec edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94833c: test eax, eax
        if (!R.zf) { pc = 0x948310; continue; } // 94833e: jne 0x948310
        pc = 0x948340; continue;
      case 0x948340:
        pc = 0x948357; continue; // 948340: jmp 0x948357
      case 0x948342:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 948342: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 948345: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 948346: push dword ptr [ebp + 8]
        R.push(R.m.u32(((R.ebp + -0xc) | 0) >>> 0)); // 948349: push dword ptr [ebp - 0xc]
        R.push(R.m.u32(((R.ebp + -0x8) | 0) >>> 0)); // 94834c: push dword ptr [ebp - 8]
        R.call(0x94840e, { n: 4, thisEcx: false, calleeClean: false }); // 94834f: call 0x94840e
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 948354: add esp, 0x10
        pc = 0x948357; continue;
      case 0x948357:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x4, 8); // 948357: test byte ptr [ebp - 4], 4
        if (R.zf) { pc = 0x94836f; continue; } // 94835b: je 0x94836f
        pc = 0x94835d; continue;
      case 0x94835d:
        R.eax = (((R.ebp + -0x14) | 0)) | 0; // 94835d: lea eax, [ebp - 0x14]
        R.push((R.eax >>> 0)); // 948360: push eax
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 948361: push dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 948364: push esi
        R.push(0x20); // 948365: push 0x20
        R.call(0x9483dd, { n: 4, thisEcx: false, calleeClean: false }); // 948367: call 0x9483dd
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94836c: add esp, 0x10
        pc = 0x94836f; continue;
      case 0x94836f:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94836f: mov edi, dword ptr [ebp + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 948372: mov bl, byte ptr [edi]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 948374: inc edi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 948375: test bl, bl
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 948377: mov dword ptr [ebp + 0xc], edi
        if (!R.zf) { pc = 0x947c93; continue; } // 94837a: jne 0x947c93
        pc = 0x948380; continue;
      case 0x948380:
        R.eax = (R.m.u32(((R.ebp + -0x14) | 0) >>> 0)) | 0; // 948380: mov eax, dword ptr [ebp - 0x14]
        R.edi = (R.pop()) | 0; // 948383: pop edi
        R.esi = (R.pop()) | 0; // 948384: pop esi
        R.ebx = (R.pop()) | 0; // 948385: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 948386: leave 
        return R.ret(0); // 948387: ret 
      default: throw new Error(`f_947c67: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
