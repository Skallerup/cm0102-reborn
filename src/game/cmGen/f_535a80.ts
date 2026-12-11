// 0x535a80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 538bc0=5, 538ec0=0, 539490=4, 539c60=1, 53a1b0=1t, 53a610=6, 53a8b0=4, 53a980=0, 53aa10=0, 53d740=2, 549ef0=2tc, 54a130=4tc, 54cab0=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=2, 802f80=4tc, 84b8b0=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_538ba0_1u = [0x0, 0x1, 0x1, 0x2, 0x2, 0x2, 0x2, 0x2, 0x2, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x4, 0x4, 0x5, 0x5, 0x5, 0x6, 0x6, 0x6, 0x7, 0x7, 0x8, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x74, 0x2, 0x0, 0x0, 0x53, 0x56, 0x8b, 0xb4, 0x24, 0x80, 0x2, 0x0, 0x0, 0x33, 0xdb, 0x3b, 0xf3, 0x57, 0xf, 0x84, 0xd2, 0x2, 0x0, 0x0, 0x8b, 0x7e, 0x61, 0x3b, 0xfb, 0x89, 0x7c, 0x24, 0x2c, 0xf, 0x84, 0xc3, 0x2, 0x0, 0x0, 0x8b, 0xd, 0x44, 0x1f, 0xde, 0x0, 0x3b, 0xcb, 0x74, 0x7, 0x53, 0x56, 0xe8, 0x46, 0xaa, 0x37, 0x0, 0x8d, 0x44, 0x24, 0xf, 0x55, 0x8d, 0x4c, 0x24, 0x27, 0x50, 0x8d, 0x54, 0x24, 0x1b, 0x51, 0x8d, 0x44, 0x24, 0x3c, 0x52, 0x50, 0x56, 0x57, 0xe8, 0xfa, 0x19, 0x0, 0x0, 0x8a, 0x44, 0x24, 0x2f, 0x83, 0xc4, 0x18, 0x4, 0x2, 0xc6, 0x44, 0x24, 0x15, 0x0, 0x88, 0x44, 0x24, 0x16, 0xeb, 0x2, 0x33, 0xdb, 0x89, 0x5c, 0x24, 0x1c, 0x89, 0x5c, 0x24, 0x18, 0xc7, 0x44, 0x24, 0x2c, 0x1e, 0x0, 0x0, 0x0, 0x8a, 0x4c, 0x24, 0x16, 0x8a, 0x44, 0x24, 0x13, 0x3a, 0xc8, 0x89, 0x5c, 0x24, 0x20, 0xc6, 0x44, 0x24, 0x12, 0x0, 0xc6, 0x44, 0x24, 0x14, 0xff, 0x7d, 0x7d, 0xf, 0xbe, 0xc1, 0x8d, 0x54, 0x4, 0x34, 0x8d, 0xb4, 0x84, 0xf4, 0x0, 0x0, 0x0, 0x8d, 0x1c, 0x42, 0x66, 0x8b, 0x2b, 0xf, 0xbf, 0xfd, 0x8b, 0xc7, 0x99, 0x33, 0xc2, 0x2b, 0xc2, 0x8b, 0xd0, 0xf, 0xbf, 0x44, 0x24, 0x2c, 0x3b, 0xd0, 0x7f, 0x1c, 0x8b, 0x54, 0x24, 0x20, 0x8a, 0x44, 0x24, 0x12, 0x3, 0xd7, 0xfe, 0xc0, 0x89, 0x54, 0x24, 0x20, 0x88, 0x44, 0x24, 0x12, 0xc7, 0x6, 0x1, 0x0, 0x0, 0x0, 0xeb, 0x1f, 0x8a, 0x44, 0x24, 0x14, 0xc7];

export function f_535a80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x535a80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x535a80:
        R.esp = (R.sub((R.esp >>> 0), 0xe40, 32)) | 0; // 535a80: sub esp, 0xe40
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 535a86: mov ecx, dword ptr [0xae2364]
        R.push((R.ebx >>> 0)); // 535a8c: push ebx
        R.push((R.ebp >>> 0)); // 535a8d: push ebp
        R.push((R.esi >>> 0)); // 535a8e: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 535a8f: xor esi, esi
        R.push((R.edi >>> 0)); // 535a91: push edi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 535a92: cmp ecx, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0xffff869f); // 535a94: mov dword ptr [esp + 0x40], 0xffff869f
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 535a9c: mov byte ptr [esp + 0x2b], 0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 535aa1: mov dword ptr [esp + 0x44], esi
        R.m.w32(((R.esp + 0x114) | 0) >>> 0, 0x1); // 535aa5: mov dword ptr [esp + 0x114], 1
        if (!R.zf) { pc = 0x535b25; continue; } // 535ab0: jne 0x535b25
        pc = 0x535ab2; continue;
      case 0x535ab2:
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 535ab2: lea eax, [esp + 0x190]
        R.ecx = (((R.esp + 0x350) | 0)) | 0; // 535ab9: lea ecx, [esp + 0x350]
        R.push((R.eax >>> 0)); // 535ac0: push eax
        R.push((R.ecx >>> 0)); // 535ac1: push ecx
        R.push((R.esi >>> 0)); // 535ac2: push esi
        R.push((R.esi >>> 0)); // 535ac3: push esi
        R.push(0x9b5ac8); // 535ac4: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 535ac9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 535ace: add esp, 0x14
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 535ad1: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x350) | 0)) | 0; // 535ad8: lea eax, [esp + 0x350]
        R.push(0x21ea); // 535adf: push 0x21ea
        R.push((R.edx >>> 0)); // 535ae4: push edx
        R.push((R.eax >>> 0)); // 535ae5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 535ae6: call 0x90d130
        R.push((R.eax >>> 0)); // 535aeb: push eax
        R.push(0x9870e8); // 535aec: push 0x9870e8
        R.push(0xae24d0); // 535af1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 535af6: call 0x944c9f
        R.push((R.esi >>> 0)); // 535afb: push esi
        R.push(0xae24d0); // 535afc: push 0xae24d0
        R.push(0x9870e0); // 535b01: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 535b06: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 535b0b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 535b0e: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 535b14: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 535b19: call 0x5a8f60
        R.push(0xffffffff); // 535b1e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 535b20: call 0x945934
        pc = 0x535b25; continue;
      case 0x535b25:
        R.eax = (0x51eb851f) | 0; // 535b25: mov eax, 0x51eb851f
        R.push(0x9b6414); // 535b2a: push 0x9b6414
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 535b2f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 535b31: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 535b34: mov ecx, edx
        R.push(0xde1f64); // 535b36: push 0xde1f64
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 535b3b: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 535b3e: add edx, ecx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 535b40: mov dword ptr [esp + 0x58], edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 535b44: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535b49: add esp, 8
        R.ecx = (0xb74450) | 0; // 535b4c: mov ecx, 0xb74450
        R.push(0xffffffff); // 535b51: push -1
        R.push(0x64); // 535b53: push 0x64
        R.push((R.esi >>> 0)); // 535b55: push esi
        R.push(0xde1f64); // 535b56: push 0xde1f64
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 535b5b: call 0x802f80
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 535b60: xor eax, eax
        R.ecx = (0xffffff81) | 0; // 535b62: mov ecx, 0xffffff81
        pc = 0x535b67; continue;
      case 0x535b67:
        R.m.w16(((R.esp + R.eax + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 535b67: mov word ptr [esp + eax + 0x54], cx
        R.m.w16(((R.esp + R.eax + 0x290) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 535b6c: mov word ptr [esp + eax + 0x290], cx
        R.m.w8(((R.esp + R.eax + 0x56) | 0) >>> 0, 0x81); // 535b74: mov byte ptr [esp + eax + 0x56], 0x81
        R.m.w8(((R.esp + R.eax + 0x292) | 0) >>> 0, 0x81); // 535b79: mov byte ptr [esp + eax + 0x292], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 535b81: add eax, 3
        R.sub((R.eax >>> 0), 0xbd, 32); // 535b84: cmp eax, 0xbd
        if (R.cL) { pc = 0x535b67; continue; } // 535b89: jl 0x535b67
        pc = 0x535b8b; continue;
      case 0x535b8b:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 535b8b: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 535b91: mov edx, dword ptr [0xae23bc]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 535b97: cmp ecx, esi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 535b99: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 535b9d: mov dword ptr [esp + 0x4c], esi
        if (R.cLE) { pc = 0x53898b; continue; } // 535ba1: jle 0x53898b
        pc = 0x535ba7; continue;
      case 0x535ba7:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 535ba7: mov ebp, dword ptr [esp + 0x14]
        R.edi = (0xfffffffe) | 0; // 535bab: mov edi, 0xfffffffe
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.edi >>> 0), 32); // 535bb0: cmp dword ptr [ebp + 0xc], edi
        if (!R.zf) { pc = 0x535c0b; continue; } // 535bb3: jne 0x535c0b
        pc = 0x535bb5; continue;
      case 0x535bb5:
        R.eax = (R.m.u32(((0x9b59b4) | 0) >>> 0)) | 0; // 535bb5: mov eax, dword ptr [0x9b59b4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 535bba: cmp eax, -1
        if (!R.zf) { pc = 0x535bf9; continue; } // 535bbd: jne 0x535bf9
        pc = 0x535bbf; continue;
      case 0x535bbf:
        R.edx = (R.m.u32(((0xae23a0) | 0) >>> 0)) | 0; // 535bbf: mov edx, dword ptr [0xae23a0]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 535bc5: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 535bc7: test edx, edx
        if (R.cLE) { pc = 0x535bf0; continue; } // 535bc9: jle 0x535bf0
        pc = 0x535bcb; continue;
      case 0x535bcb:
        R.esi = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 535bcb: mov esi, dword ptr [0xae23f8]
        R.ecx = ((R.esi >>> 0)) | 0; // 535bd1: mov ecx, esi
        pc = 0x535bd3; continue;
      case 0x535bd3:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 535bd3: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x535be2; continue; } // 535bd6: je 0x535be2
        pc = 0x535bd8; continue;
      case 0x535bd8:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 535bd8: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 535bd9: add ecx, 0x3c
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 535bdc: cmp eax, edx
        if (R.cL) { pc = 0x535bd3; continue; } // 535bde: jl 0x535bd3
        pc = 0x535be0; continue;
      case 0x535be0:
        pc = 0x535bf0; continue; // 535be0: jmp 0x535bf0
      case 0x535be2:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 535be2: cmp eax, -1
        R.m.w32(((0x9b59b4) | 0) >>> 0, (R.eax >>> 0)); // 535be5: mov dword ptr [0x9b59b4], eax
        if (!R.zf) { pc = 0x535c7a; continue; } // 535bea: jne 0x535c7a
        pc = 0x535bf0; continue;
      case 0x535bf0:
        R.push((R.edx >>> 0)); // 535bf0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535bf1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535bf6: add esp, 4
        pc = 0x535bf9; continue;
      case 0x535bf9:
        R.ecx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 535bf9: mov ecx, dword ptr [0xae23f8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 535bff: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 535c02: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 535c05: lea eax, [ecx + eax*4]
        pc = 0x535c08; continue;
      case 0x535c08:
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 535c08: mov dword ptr [ebp + 0xc], eax
        pc = 0x535c0b; continue;
      case 0x535c0b:
        R.sub(R.m.u32(((R.ebp + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 535c0b: cmp dword ptr [ebp + 4], edi
        if (!R.zf) { pc = 0x535c1f; continue; } // 535c0e: jne 0x535c1f
        pc = 0x535c10; continue;
      case 0x535c10:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 535c10: mov edx, dword ptr [ebp + 0x1a]
        R.push((R.edx >>> 0)); // 535c13: push edx
        R.call(0x539c60, { n: 1, thisEcx: false, calleeClean: false }); // 535c14: call 0x539c60
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535c19: add esp, 4
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 535c1c: mov dword ptr [ebp + 4], eax
        pc = 0x535c1f; continue;
      case 0x535c1f:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 535c1f: cmp dword ptr [ebp + 8], edi
        if (!R.zf) { pc = 0x535c33; continue; } // 535c22: jne 0x535c33
        pc = 0x535c24; continue;
      case 0x535c24:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 535c24: mov eax, dword ptr [ebp + 0x1a]
        R.push((R.eax >>> 0)); // 535c27: push eax
        R.call(0x53a1b0, { n: 1, thisEcx: true, calleeClean: false }); // 535c28: call 0x53a1b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535c2d: add esp, 4
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 535c30: mov dword ptr [ebp + 8], eax
        pc = 0x535c33; continue;
      case 0x535c33:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 535c33: mov eax, dword ptr [ebp + 0x39]
        R.esi = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 535c36: mov esi, dword ptr [esp + 0xe54]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 535c3d: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 535c3f: cmp eax, ebx
        if (!R.zf) { pc = 0x535c54; continue; } // 535c41: jne 0x535c54
        pc = 0x535c43; continue;
      case 0x535c43:
        R.ecx = (((R.esp + 0x188) | 0)) | 0; // 535c43: lea ecx, [esp + 0x188]
        R.push((R.esi >>> 0)); // 535c4a: push esi
        R.push((R.ecx >>> 0)); // 535c4b: push ecx
        R.ecx = (((R.ebp + 0x3e) | 0)) | 0; // 535c4c: lea ecx, [ebp + 0x3e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 535c4f: call 0x417c10
        pc = 0x535c54; continue;
      case 0x535c54:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535c54: mov ax, word ptr [ebp + 0x40]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7b2, 16); // 535c58: cmp ax, 0x7b2
        if (!R.cf) { pc = 0x535c96; continue; } // 535c5c: jae 0x535c96
        pc = 0x535c5e; continue;
      case 0x535c5e:
        R.sub(R.m.u32(((R.ebp + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 535c5e: cmp dword ptr [ebp + 0x39], ebx
        if (R.zf) { pc = 0x535c85; continue; } // 535c61: je 0x535c85
        pc = 0x535c63; continue;
      case 0x535c63:
        R.push(0xffffffff); // 535c63: push -1
        R.push(0x7cc); // 535c65: push 0x7cc
        R.push((R.ebx >>> 0)); // 535c6a: push ebx
        R.push(0x1); // 535c6b: push 1
        R.ecx = (((R.ebp + 0x3e) | 0)) | 0; // 535c6d: lea ecx, [ebp + 0x3e]
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 535c70: call 0x54a130
        pc = 0x535d01; continue; // 535c75: jmp 0x535d01
      case 0x535c7a:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 535c7a: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 535c7d: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 535c80: lea eax, [esi + edx*4]
        pc = 0x535c08; continue; // 535c83: jmp 0x535c08
      case 0x535c85:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535c85: mov dx, word ptr [esi]
        R.m.w16(((R.ebp + 0x3e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 535c88: mov word ptr [ebp + 0x3e], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535c8c: mov ax, word ptr [esi + 2]
        R.m.w16(((R.ebp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 535c90: mov word ptr [ebp + 0x40], ax
        pc = 0x535d01; continue; // 535c94: jmp 0x535d01
      case 0x535c96:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7cc, 16); // 535c96: cmp ax, 0x7cc
        if (!R.zf) { pc = 0x535d01; continue; } // 535c9a: jne 0x535d01
        pc = 0x535c9c; continue;
      case 0x535c9c:
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 0x1, 16); // 535c9c: cmp word ptr [ebp + 0x3e], 1
        R.edi = (((R.ebp + 0x3e) | 0)) | 0; // 535ca1: lea edi, [ebp + 0x3e]
        if (!R.zf) { pc = 0x535d01; continue; } // 535ca4: jne 0x535d01
        pc = 0x535ca6; continue;
      case 0x535ca6:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 535ca6: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 535ca9: cmp eax, ebx
        if (R.zf) { pc = 0x535d01; continue; } // 535cab: je 0x535d01
        pc = 0x535cad; continue;
      case 0x535cad:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 535cad: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 535cb0: cmp eax, ebx
        if (R.zf) { pc = 0x535d01; continue; } // 535cb2: je 0x535d01
        pc = 0x535cb4; continue;
      case 0x535cb4:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 535cb4: mov ecx, dword ptr [eax + 0x71]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 535cb7: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 535cb9: mov ecx, dword ptr [0x9cfa10]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 535cbf: cmp edx, ecx
        if (!R.zf) { pc = 0x535d01; continue; } // 535cc1: jne 0x535d01
        pc = 0x535cc3; continue;
      case 0x535cc3:
        R.push((R.eax >>> 0)); // 535cc3: push eax
        R.push((R.ebp >>> 0)); // 535cc4: push ebp
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 535cc5: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535cca: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 535ccd: test eax, eax
        if (!R.zf) { pc = 0x535d01; continue; } // 535ccf: jne 0x535d01
        pc = 0x535cd1; continue;
      case 0x535cd1:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535cd1: mov si, word ptr [esi + 2]
        R.push(0x2); // 535cd5: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535cd7: call 0x90cfc0
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 535cdc: sub esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535cde: add esp, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 535ce1: dec esi
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 535ce2: lea ecx, [esp + 0x130]
        R.push((R.esi >>> 0)); // 535ce9: push esi
        R.push(0x1); // 535cea: push 1
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 535cec: call 0x549ef0
        R.push((R.eax >>> 0)); // 535cf1: push eax
        R.eax = (((R.esp + 0x174) | 0)) | 0; // 535cf2: lea eax, [esp + 0x174]
        R.push((R.eax >>> 0)); // 535cf9: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 535cfa: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 535cfc: call 0x417c10
        pc = 0x535d01; continue;
      case 0x535d01:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 535d01: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 535d04: cmp eax, ebx
        if (R.zf) { pc = 0x535d10; continue; } // 535d06: je 0x535d10
        pc = 0x535d08; continue;
      case 0x535d08:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 535d08: cmp dword ptr [eax + 0x53], ebx
        if (!R.zf) { pc = 0x535d10; continue; } // 535d0b: jne 0x535d10
        pc = 0x535d0d; continue;
      case 0x535d0d:
        R.m.w32(((R.ebp + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 535d0d: mov dword ptr [ebp + 0x39], ebx
        pc = 0x535d10; continue;
      case 0x535d10:
        R.ecx = (((R.esp + 0x148) | 0)) | 0; // 535d10: lea ecx, [esp + 0x148]
        R.push(0x5); // 535d17: push 5
        R.push((R.ecx >>> 0)); // 535d19: push ecx
        R.ecx = (0xdd6ec8) | 0; // 535d1a: mov ecx, 0xdd6ec8
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 535d1f: call 0x54cab0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 535d24: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 535d26: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535d29: mov ax, word ptr [ebp + 0x40]
        R.esi = (((R.ebp + 0x3e) | 0)) | 0; // 535d2d: lea esi, [ebp + 0x3e]
        R.m.w32(((R.esp + 0x118) | 0) >>> 0, (R.ecx >>> 0)); // 535d30: mov dword ptr [esp + 0x118], ecx
        R.m.w32(((R.esp + 0x11c) | 0) >>> 0, (R.edx >>> 0)); // 535d37: mov dword ptr [esp + 0x11c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535d3e: mov dx, word ptr [esp + 0x11a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 535d46: cmp dx, ax
        if (R.cf) { pc = 0x535d59; continue; } // 535d49: jb 0x535d59
        pc = 0x535d4b; continue;
      case 0x535d4b:
        if (!R.cBE) { pc = 0x535d7d; continue; } // 535d4b: ja 0x535d7d
        pc = 0x535d4d; continue;
      case 0x535d4d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 535d4d: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 535d4f: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 535d52: setl al
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 535d55: cmp eax, ebx
        if (R.zf) { pc = 0x535d7d; continue; } // 535d57: je 0x535d7d
        pc = 0x535d59; continue;
      case 0x535d59:
        R.eax = (((R.esp + 0x168) | 0)) | 0; // 535d59: lea eax, [esp + 0x168]
        R.push(0x5); // 535d60: push 5
        R.push((R.eax >>> 0)); // 535d62: push eax
        R.ecx = (0xdd6ec8) | 0; // 535d63: mov ecx, 0xdd6ec8
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 535d68: call 0x54cab0
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 535d6d: lea ecx, [esp + 0x158]
        R.push((R.eax >>> 0)); // 535d74: push eax
        R.push((R.ecx >>> 0)); // 535d75: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 535d76: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 535d78: call 0x417c10
        pc = 0x535d7d; continue;
      case 0x535d7d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535d7d: mov ax, word ptr [ebp + 0x48]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7cf, 16); // 535d81: cmp ax, 0x7cf
        if (R.cf) { pc = 0x535d8d; continue; } // 535d85: jb 0x535d8d
        pc = 0x535d87; continue;
      case 0x535d87:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 535d87: cmp ax, 0x7da
        if (R.cBE) { pc = 0x535dec; continue; } // 535d8b: jbe 0x535dec
        pc = 0x535d8d; continue;
      case 0x535d8d:
        R.push(0x76c); // 535d8d: push 0x76c
        R.push(0x1f); // 535d92: push 0x1f
        R.ecx = (((R.esp + 0x188) | 0)) | 0; // 535d94: lea ecx, [esp + 0x188]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 535d9b: call 0x549ef0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 535da0: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 535da2: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x128) | 0) >>> 0, (R.ecx >>> 0)); // 535da5: mov dword ptr [esp + 0x128], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535dac: mov ax, word ptr [esp + 0x12a]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x48) | 0) >>> 0), 16); // 535db4: cmp ax, word ptr [ebp + 0x48]
        R.esi = (((R.ebp + 0x46) | 0)) | 0; // 535db8: lea esi, [ebp + 0x46]
        R.m.w32(((R.esp + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 535dbb: mov dword ptr [esp + 0x12c], edx
        if (!R.zf) { pc = 0x535dc9; continue; } // 535dc2: jne 0x535dc9
        pc = 0x535dc4; continue;
      case 0x535dc4:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 535dc4: cmp cx, word ptr [esi]
        if (R.zf) { pc = 0x535dec; continue; } // 535dc7: je 0x535dec
        pc = 0x535dc9; continue;
      case 0x535dc9:
        R.push(0x76c); // 535dc9: push 0x76c
        R.push(0x1f); // 535dce: push 0x1f
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 535dd0: lea ecx, [esp + 0x140]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 535dd7: call 0x549ef0
        R.ecx = (((R.esp + 0x140) | 0)) | 0; // 535ddc: lea ecx, [esp + 0x140]
        R.push((R.eax >>> 0)); // 535de3: push eax
        R.push((R.ecx >>> 0)); // 535de4: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 535de5: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 535de7: call 0x417c10
        pc = 0x535dec; continue;
      case 0x535dec:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535dec: mov ax, word ptr [ebp + 0x33]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7cf, 16); // 535df0: cmp ax, 0x7cf
        if (R.cf) { pc = 0x535dfc; continue; } // 535df4: jb 0x535dfc
        pc = 0x535df6; continue;
      case 0x535df6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 535df6: cmp ax, 0x7da
        if (R.cBE) { pc = 0x535e5b; continue; } // 535dfa: jbe 0x535e5b
        pc = 0x535dfc; continue;
      case 0x535dfc:
        R.push(0x76c); // 535dfc: push 0x76c
        R.push(0x1f); // 535e01: push 0x1f
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 535e03: lea ecx, [esp + 0x158]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 535e0a: call 0x549ef0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 535e0f: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 535e11: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x120) | 0) >>> 0, (R.ecx >>> 0)); // 535e14: mov dword ptr [esp + 0x120], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x122) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 535e1b: mov ax, word ptr [esp + 0x122]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x33) | 0) >>> 0), 16); // 535e23: cmp ax, word ptr [ebp + 0x33]
        R.esi = (((R.ebp + 0x31) | 0)) | 0; // 535e27: lea esi, [ebp + 0x31]
        R.m.w32(((R.esp + 0x124) | 0) >>> 0, (R.edx >>> 0)); // 535e2a: mov dword ptr [esp + 0x124], edx
        if (!R.zf) { pc = 0x535e38; continue; } // 535e31: jne 0x535e38
        pc = 0x535e33; continue;
      case 0x535e33:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 535e33: cmp cx, word ptr [esi]
        if (R.zf) { pc = 0x535e5b; continue; } // 535e36: je 0x535e5b
        pc = 0x535e38; continue;
      case 0x535e38:
        R.push(0x76c); // 535e38: push 0x76c
        R.push(0x1f); // 535e3d: push 0x1f
        R.ecx = (((R.esp + 0x168) | 0)) | 0; // 535e3f: lea ecx, [esp + 0x168]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 535e46: call 0x549ef0
        R.ecx = (((R.esp + 0x178) | 0)) | 0; // 535e4b: lea ecx, [esp + 0x178]
        R.push((R.eax >>> 0)); // 535e52: push eax
        R.push((R.ecx >>> 0)); // 535e53: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 535e54: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 535e56: call 0x417c10
        pc = 0x535e5b; continue;
      case 0x535e5b:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 535e5b: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 535e5f: mov eax, dword ptr [esp + 0x50]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 535e63: cmp edx, eax
        if (R.cL) { pc = 0x535ea0; continue; } // 535e65: jl 0x535ea0
        pc = 0x535e67; continue;
      case 0x535e67:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 535e67: mov dword ptr [esp + 0x44], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535e6b: mov bl, byte ptr [esp + 0x2b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535e6f: inc bl
        R.push(0x9b6414); // 535e71: push 0x9b6414
        R.push(0xde1f64); // 535e76: push 0xde1f64
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 535e7b: mov byte ptr [esp + 0x33], bl
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 535e7f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535e84: add esp, 8
        R.ecx = (0xb74450) | 0; // 535e87: mov ecx, 0xb74450
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535e8c: movsx eax, bl
        R.push(0xffffffff); // 535e8f: push -1
        R.push(0x64); // 535e91: push 0x64
        R.push((R.eax >>> 0)); // 535e93: push eax
        R.push(0xde1f64); // 535e94: push 0xde1f64
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 535e99: call 0x802f80
        pc = 0x535ea4; continue; // 535e9e: jmp 0x535ea4
      case 0x535ea0:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x44) | 0) >>> 0), 1, 32)); // 535ea0: inc dword ptr [esp + 0x44]
        pc = 0x535ea4; continue;
      case 0x535ea4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535ea4: mov al, byte ptr [ebp + 0x56]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535ea7: cmp al, 1
        if (R.cL) { pc = 0x535eaf; continue; } // 535ea9: jl 0x535eaf
        pc = 0x535eab; continue;
      case 0x535eab:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535eab: cmp al, 0x14
        if (R.cLE) { pc = 0x535ee7; continue; } // 535ead: jle 0x535ee7
        pc = 0x535eaf; continue;
      case 0x535eaf:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 535eaf: cmp al, 0xff
        if (!R.zf) { pc = 0x535ec4; continue; } // 535eb1: jne 0x535ec4
        pc = 0x535eb3; continue;
      case 0x535eb3:
        R.push(0x10); // 535eb3: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535eb5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535eba: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 535ebd: add al, 5
        R.m.w8(((R.ebp + 0x56) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535ebf: mov byte ptr [ebp + 0x56], al
        pc = 0x535ee7; continue; // 535ec2: jmp 0x535ee7
      case 0x535ec4:
        R.push(0x14); // 535ec4: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535ec6: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 535ecb: mov ebx, eax
        R.push(0x14); // 535ecd: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535ecf: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535ed1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535ed6: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535ed9: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 535edb: cmp bl, al
        if (R.cLE) { pc = 0x535ee4; continue; } // 535edd: jle 0x535ee4
        pc = 0x535edf; continue;
      case 0x535edf:
        R.m.w8(((R.ebp + 0x56) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535edf: mov byte ptr [ebp + 0x56], al
        pc = 0x535ee7; continue; // 535ee2: jmp 0x535ee7
      case 0x535ee4:
        R.m.w8(((R.ebp + 0x56) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 535ee4: mov byte ptr [ebp + 0x56], bl
        pc = 0x535ee7; continue;
      case 0x535ee7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535ee7: mov al, byte ptr [ebp + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535eea: cmp al, 1
        if (R.cL) { pc = 0x535ef2; continue; } // 535eec: jl 0x535ef2
        pc = 0x535eee; continue;
      case 0x535eee:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535eee: cmp al, 0x14
        if (R.cLE) { pc = 0x535f2b; continue; } // 535ef0: jle 0x535f2b
        pc = 0x535ef2; continue;
      case 0x535ef2:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 535ef2: cmp al, 0xff
        if (!R.zf) { pc = 0x535f04; continue; } // 535ef4: jne 0x535f04
        pc = 0x535ef6; continue;
      case 0x535ef6:
        R.push(0x10); // 535ef6: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535ef8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535efd: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 535f00: add al, 5
        pc = 0x535f28; continue; // 535f02: jmp 0x535f28
      case 0x535f04:
        R.push(0x14); // 535f04: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f06: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 535f0b: mov ebx, eax
        R.push(0x14); // 535f0d: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535f0f: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535f16: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535f19: inc al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535f1b: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535f1e: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 535f21: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 535f23: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 535f24: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 535f26: sar eax, 1
        pc = 0x535f28; continue;
      case 0x535f28:
        R.m.w8(((R.ebp + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535f28: mov byte ptr [ebp + 0x57], al
        pc = 0x535f2b; continue;
      case 0x535f2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535f2b: mov al, byte ptr [ebp + 0x58]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535f2e: cmp al, 1
        if (R.cL) { pc = 0x535f36; continue; } // 535f30: jl 0x535f36
        pc = 0x535f32; continue;
      case 0x535f32:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535f32: cmp al, 0x14
        if (R.cLE) { pc = 0x535f6f; continue; } // 535f34: jle 0x535f6f
        pc = 0x535f36; continue;
      case 0x535f36:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 535f36: cmp al, 0xff
        if (!R.zf) { pc = 0x535f48; continue; } // 535f38: jne 0x535f48
        pc = 0x535f3a; continue;
      case 0x535f3a:
        R.push(0x10); // 535f3a: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535f41: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 535f44: add al, 5
        pc = 0x535f6c; continue; // 535f46: jmp 0x535f6c
      case 0x535f48:
        R.push(0x14); // 535f48: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f4a: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 535f4f: mov ebx, eax
        R.push(0x14); // 535f51: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535f53: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535f5a: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535f5d: inc al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535f5f: movsx eax, al
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535f62: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 535f65: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 535f67: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 535f68: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 535f6a: sar eax, 1
        pc = 0x535f6c; continue;
      case 0x535f6c:
        R.m.w8(((R.ebp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535f6c: mov byte ptr [ebp + 0x58], al
        pc = 0x535f6f; continue;
      case 0x535f6f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535f6f: mov al, byte ptr [ebp + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535f72: cmp al, 1
        if (R.cL) { pc = 0x535f7a; continue; } // 535f74: jl 0x535f7a
        pc = 0x535f76; continue;
      case 0x535f76:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535f76: cmp al, 0x14
        if (R.cLE) { pc = 0x535fb2; continue; } // 535f78: jle 0x535fb2
        pc = 0x535f7a; continue;
      case 0x535f7a:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 535f7a: cmp al, 0xff
        if (!R.zf) { pc = 0x535f8f; continue; } // 535f7c: jne 0x535f8f
        pc = 0x535f7e; continue;
      case 0x535f7e:
        R.push(0x10); // 535f7e: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f80: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535f85: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 535f88: add al, 5
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535f8a: mov byte ptr [ebp + 0x59], al
        pc = 0x535fb2; continue; // 535f8d: jmp 0x535fb2
      case 0x535f8f:
        R.push(0x14); // 535f8f: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f91: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 535f96: mov ebx, eax
        R.push(0x14); // 535f98: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535f9a: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535f9c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535fa1: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535fa4: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 535fa6: cmp bl, al
        if (R.cLE) { pc = 0x535faf; continue; } // 535fa8: jle 0x535faf
        pc = 0x535faa; continue;
      case 0x535faa:
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535faa: mov byte ptr [ebp + 0x59], al
        pc = 0x535fb2; continue; // 535fad: jmp 0x535fb2
      case 0x535faf:
        R.m.w8(((R.ebp + 0x59) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 535faf: mov byte ptr [ebp + 0x59], bl
        pc = 0x535fb2; continue;
      case 0x535fb2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535fb2: mov al, byte ptr [ebp + 0x5a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535fb5: cmp al, 1
        if (R.cL) { pc = 0x535fbd; continue; } // 535fb7: jl 0x535fbd
        pc = 0x535fb9; continue;
      case 0x535fb9:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535fb9: cmp al, 0x14
        if (R.cLE) { pc = 0x535ff6; continue; } // 535fbb: jle 0x535ff6
        pc = 0x535fbd; continue;
      case 0x535fbd:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 535fbd: cmp al, 0xff
        if (!R.zf) { pc = 0x535fcf; continue; } // 535fbf: jne 0x535fcf
        pc = 0x535fc1; continue;
      case 0x535fc1:
        R.push(0x10); // 535fc1: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535fc3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 535fc8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 535fcb: add al, 5
        pc = 0x535ff3; continue; // 535fcd: jmp 0x535ff3
      case 0x535fcf:
        R.push(0x14); // 535fcf: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535fd1: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 535fd6: mov ebx, eax
        R.push(0x14); // 535fd8: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535fda: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 535fdc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 535fe1: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 535fe4: inc al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535fe6: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 535fe9: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 535fec: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 535fee: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 535fef: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 535ff1: sar eax, 1
        pc = 0x535ff3; continue;
      case 0x535ff3:
        R.m.w8(((R.ebp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 535ff3: mov byte ptr [ebp + 0x5a], al
        pc = 0x535ff6; continue;
      case 0x535ff6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 535ff6: mov al, byte ptr [ebp + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 535ff9: cmp al, 1
        if (R.cL) { pc = 0x536001; continue; } // 535ffb: jl 0x536001
        pc = 0x535ffd; continue;
      case 0x535ffd:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 535ffd: cmp al, 0x14
        if (R.cLE) { pc = 0x53603a; continue; } // 535fff: jle 0x53603a
        pc = 0x536001; continue;
      case 0x536001:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 536001: cmp al, 0xff
        if (!R.zf) { pc = 0x536013; continue; } // 536003: jne 0x536013
        pc = 0x536005; continue;
      case 0x536005:
        R.push(0x10); // 536005: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536007: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53600c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 53600f: add al, 5
        pc = 0x536037; continue; // 536011: jmp 0x536037
      case 0x536013:
        R.push(0x14); // 536013: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536015: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 53601a: mov ebx, eax
        R.push(0x14); // 53601c: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53601e: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536020: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 536025: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 536028: inc al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53602a: movsx eax, al
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53602d: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536030: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 536032: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536033: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 536035: sar eax, 1
        pc = 0x536037; continue;
      case 0x536037:
        R.m.w8(((R.ebp + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536037: mov byte ptr [ebp + 0x5b], al
        pc = 0x53603a; continue;
      case 0x53603a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53603a: mov al, byte ptr [ebp + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 53603d: cmp al, 1
        if (R.cL) { pc = 0x536045; continue; } // 53603f: jl 0x536045
        pc = 0x536041; continue;
      case 0x536041:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 536041: cmp al, 0x14
        if (R.cLE) { pc = 0x53607d; continue; } // 536043: jle 0x53607d
        pc = 0x536045; continue;
      case 0x536045:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 536045: cmp al, 0xff
        if (!R.zf) { pc = 0x53605a; continue; } // 536047: jne 0x53605a
        pc = 0x536049; continue;
      case 0x536049:
        R.push(0x10); // 536049: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53604b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536050: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 536053: add al, 5
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536055: mov byte ptr [ebp + 0x5c], al
        pc = 0x53607d; continue; // 536058: jmp 0x53607d
      case 0x53605a:
        R.push(0x14); // 53605a: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53605c: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 536061: mov ebx, eax
        R.push(0x14); // 536063: push 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 536065: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536067: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53606c: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53606f: inc al
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 536071: cmp bl, al
        if (R.cLE) { pc = 0x53607a; continue; } // 536073: jle 0x53607a
        pc = 0x536075; continue;
      case 0x536075:
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536075: mov byte ptr [ebp + 0x5c], al
        pc = 0x53607d; continue; // 536078: jmp 0x53607d
      case 0x53607a:
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 53607a: mov byte ptr [ebp + 0x5c], bl
        pc = 0x53607d; continue;
      case 0x53607d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53607d: mov al, byte ptr [ebp + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 536080: cmp al, 1
        if (R.cL) { pc = 0x536088; continue; } // 536082: jl 0x536088
        pc = 0x536084; continue;
      case 0x536084:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 536084: cmp al, 0x14
        if (R.cLE) { pc = 0x5360c0; continue; } // 536086: jle 0x5360c0
        pc = 0x536088; continue;
      case 0x536088:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 536088: cmp al, 0xff
        R.push(0xb); // 53608a: push 0xb
        if (!R.zf) { pc = 0x53609a; continue; } // 53608c: jne 0x53609a
        pc = 0x53608e; continue;
      case 0x53608e:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53608e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536093: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 536096: add al, 0xa
        pc = 0x5360bd; continue; // 536098: jmp 0x5360bd
      case 0x53609a:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53609a: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 53609f: mov ebx, eax
        R.push(0xb); // 5360a1: push 0xb
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5360a3: add bl, 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5360a6: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5360ab: add al, 5
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5360ad: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5360b0: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5360b3: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5360b6: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5360b8: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5360b9: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5360bb: sar eax, 1
        pc = 0x5360bd; continue;
      case 0x5360bd:
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5360bd: mov byte ptr [ebp + 0x5d], al
        pc = 0x5360c0; continue;
      case 0x5360c0:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5360c0: mov eax, dword ptr [ebp + 0x1a]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5360c3: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5360c5: cmp eax, ebx
        if (R.zf) { pc = 0x536198; continue; } // 5360c7: je 0x536198
        pc = 0x5360cd; continue;
      case 0x5360cd:
        R.eax = (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) << 24 >> 24)) | 0; // 5360cd: movsx eax, byte ptr [eax + 0x76]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffc, 32)) | 0; // 5360d1: add eax, -4
        R.sub((R.eax >>> 0), 0x9, 32); // 5360d4: cmp eax, 9
        if (!R.cBE) { pc = 0x536157; continue; } // 5360d7: ja 0x536157
        pc = 0x5360d9; continue;
      case 0x5360d9:
        pc = [0x5360f4, 0x536157, 0x5360e0, 0x536157, 0x5360e0, 0x536157, 0x536157, 0x536115, 0x5360f4, 0x536136][R.eax >>> 0]; continue; // 5360d9: jmp dword ptr [eax*4 + 0x538b54]
      case 0x5360e0:
        R.push(0xa); // 5360e0: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5360e2: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5360e7: mov cl, byte ptr [ebp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5360ea: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5360ed: sub cl, al
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5360ef: mov byte ptr [ebp + 0x5c], cl
        pc = 0x536157; continue; // 5360f2: jmp 0x536157
      case 0x5360f4:
        R.push(0xf); // 5360f4: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5360f6: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5360fb: mov cl, byte ptr [ebp + 0x5c]
        R.push(0xf); // 5360fe: push 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536100: sub cl, al
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536102: mov byte ptr [ebp + 0x5c], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536105: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53610a: mov cl, byte ptr [ebp + 0x5d]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53610d: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536110: sub cl, al
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536112: mov byte ptr [ebp + 0x5d], cl
        pc = 0x536115; continue;
      case 0x536115:
        R.push(0x8); // 536115: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536117: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53611c: mov cl, byte ptr [ebp + 0x5c]
        R.push(0x8); // 53611f: push 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536121: add cl, al
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536123: mov byte ptr [ebp + 0x5c], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536126: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53612b: mov cl, byte ptr [ebp + 0x5d]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53612e: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536131: add cl, al
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536133: mov byte ptr [ebp + 0x5d], cl
        pc = 0x536136; continue;
      case 0x536136:
        R.push(0x5); // 536136: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536138: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53613d: mov cl, byte ptr [ebp + 0x5c]
        R.push(0x5); // 536140: push 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536142: sub cl, al
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536144: mov byte ptr [ebp + 0x5c], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536147: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53614c: mov cl, byte ptr [ebp + 0x5d]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53614f: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536152: sub cl, al
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 536154: mov byte ptr [ebp + 0x5d], cl
        pc = 0x536157; continue;
      case 0x536157:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536157: mov al, byte ptr [ebp + 0x5c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 53615a: cmp al, 1
        if (!R.cL) { pc = 0x536165; continue; } // 53615c: jge 0x536165
        pc = 0x53615e; continue;
      case 0x53615e:
        R.eax = (0x1) | 0; // 53615e: mov eax, 1
        pc = 0x536173; continue; // 536163: jmp 0x536173
      case 0x536165:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 536165: cmp al, 0x14
        if (R.cLE) { pc = 0x536170; continue; } // 536167: jle 0x536170
        pc = 0x536169; continue;
      case 0x536169:
        R.eax = (0x14) | 0; // 536169: mov eax, 0x14
        pc = 0x536173; continue; // 53616e: jmp 0x536173
      case 0x536170:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536170: movsx eax, al
        pc = 0x536173; continue;
      case 0x536173:
        R.m.w8(((R.ebp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536173: mov byte ptr [ebp + 0x5c], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536176: mov al, byte ptr [ebp + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 536179: cmp al, 1
        if (!R.cL) { pc = 0x536184; continue; } // 53617b: jge 0x536184
        pc = 0x53617d; continue;
      case 0x53617d:
        R.eax = (0x1) | 0; // 53617d: mov eax, 1
        pc = 0x536195; continue; // 536182: jmp 0x536195
      case 0x536184:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536184: mov al, byte ptr [ebp + 0x5d]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 536187: cmp al, 0x14
        if (R.cLE) { pc = 0x536192; continue; } // 536189: jle 0x536192
        pc = 0x53618b; continue;
      case 0x53618b:
        R.eax = (0x14) | 0; // 53618b: mov eax, 0x14
        pc = 0x536195; continue; // 536190: jmp 0x536195
      case 0x536192:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536192: movsx eax, al
        pc = 0x536195; continue;
      case 0x536195:
        R.m.w8(((R.ebp + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536195: mov byte ptr [ebp + 0x5d], al
        pc = 0x536198; continue;
      case 0x536198:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 536198: mov eax, dword ptr [esp + 0x4c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 53619c: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 53619f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5361a2: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5361a4: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5361a9: mov cl, byte ptr [edx + eax + 0xb]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 5361ad: lea eax, [edx + eax + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 5361b1: and cl, 0xf0
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5361b4: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5361b6: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5361b9: cmp eax, ebx
        if (!R.zf) { pc = 0x53620a; continue; } // 5361bb: jne 0x53620a
        pc = 0x5361bd; continue;
      case 0x5361bd:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5361bd: mov eax, dword ptr [ebp + 0x24]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5361c0: cmp eax, ebx
        if (R.zf) { pc = 0x5361d3; continue; } // 5361c2: je 0x5361d3
        pc = 0x5361c4; continue;
      case 0x5361c4:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 5361c4: cmp dword ptr [eax + 0x53], ebx
        if (R.zf) { pc = 0x5361d3; continue; } // 5361c7: je 0x5361d3
        pc = 0x5361c9; continue;
      case 0x5361c9:
        R.ecx = ((R.eax >>> 0)) | 0; // 5361c9: mov ecx, eax
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5361cb: mov edx, dword ptr [ecx + 0x53]
        R.m.w32(((R.ebp + 0x1a) | 0) >>> 0, (R.edx >>> 0)); // 5361ce: mov dword ptr [ebp + 0x1a], edx
        pc = 0x53620a; continue; // 5361d1: jmp 0x53620a
      case 0x5361d3:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5361d3: mov eax, dword ptr [ebp + 0x39]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5361d6: cmp eax, ebx
        if (R.zf) { pc = 0x5361e7; continue; } // 5361d8: je 0x5361e7
        pc = 0x5361da; continue;
      case 0x5361da:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ebx >>> 0), 32); // 5361da: cmp dword ptr [eax + 0x53], ebx
        if (R.zf) { pc = 0x5361e7; continue; } // 5361dd: je 0x5361e7
        pc = 0x5361df; continue;
      case 0x5361df:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5361df: mov ecx, dword ptr [eax + 0x53]
        R.m.w32(((R.ebp + 0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 5361e2: mov dword ptr [ebp + 0x1a], ecx
        pc = 0x53620a; continue; // 5361e5: jmp 0x53620a
      case 0x5361e7:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5361e7: mov edx, dword ptr [0xae2350]
        R.push((R.edx >>> 0)); // 5361ed: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5361ee: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5361f3: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5361f9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5361fc: shl ecx, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5361ff: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 536202: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 536204: lea eax, [edx + ecx*2]
        R.m.w32(((R.ebp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 536207: mov dword ptr [ebp + 0x1a], eax
        pc = 0x53620a; continue;
      case 0x53620a:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 53620a: mov eax, dword ptr [ebp + 0x61]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 53620d: cmp eax, ebx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 53620f: mov dword ptr [esp + 0x38], eax
        if (R.zf) { pc = 0x537bd8; continue; } // 536213: je 0x537bd8
        pc = 0x536219; continue;
      case 0x536219:
        R.edi = ((R.eax >>> 0)) | 0; // 536219: mov edi, eax
        R.push(0x7d0); // 53621b: push 0x7d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536220: mov cx, word ptr [edi + 7]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536224: mov bp, word ptr [edi + 5]
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 536228: mov word ptr [esp + 0x30], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53622d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536232: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536235: test eax, eax
        if (!R.zf) { pc = 0x536243; continue; } // 536237: jne 0x536243
        pc = 0x536239; continue;
      case 0x536239:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xfffffffe); // 536239: mov dword ptr [esp + 0x2c], 0xfffffffe
        pc = 0x536270; continue; // 536241: jmp 0x536270
      case 0x536243:
        R.push(0x2ee); // 536243: push 0x2ee
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536248: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53624d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536250: test eax, eax
        if (!R.zf) { pc = 0x53625e; continue; } // 536252: jne 0x53625e
        pc = 0x536254; continue;
      case 0x536254:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 536254: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x536270; continue; // 53625c: jmp 0x536270
      case 0x53625e:
        R.push(0x64); // 53625e: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536260: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536265: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536268: test eax, eax
        if (!R.zf) { pc = 0x536270; continue; } // 53626a: jne 0x536270
        pc = 0x53626c; continue;
      case 0x53626c:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 53626c: mov dword ptr [esp + 0x2c], eax
        pc = 0x536270; continue;
      case 0x536270:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536270: mov ax, word ptr [edi + 0xd]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536274: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536278: mov dx, word ptr [edi + 9]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53627c: mov si, word ptr [edi + 0xb]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 536280: mov word ptr [esp + 0x1c], ax
        R.m.w8(((R.edi + 0x45) | 0) >>> 0, 0xa); // 536285: mov byte ptr [edi + 0x45], 0xa
        R.eax = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 536289: mov eax, dword ptr [ecx + 0x1a]
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53628c: mov word ptr [esp + 0x24], dx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 536291: mov dword ptr [esp + 0x30], esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536295: mov bl, byte ptr [eax + 0x8e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 53629b: test bl, bl
        if (!R.zf) { pc = 0x5362c4; continue; } // 53629d: jne 0x5362c4
        pc = 0x53629f; continue;
      case 0x53629f:
        R.edx = (((R.m.u16(((R.eax + 0x8e) | 0) >>> 0)) << 16 >> 16)) | 0; // 53629f: movsx edx, word ptr [eax + 0x8e]
        R.push((R.edx >>> 0)); // 5362a6: push edx
        R.push(0x9b63f0); // 5362a7: push 0x9b63f0
        R.push(0xde1f64); // 5362ac: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5362b1: call 0x944c9f
        R.push(0xa); // 5362b6: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5362b8: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5362bd: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5362bf: add esp, 0x10
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5362c2: inc bl
        pc = 0x5362c4; continue;
      case 0x5362c4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5362c4: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 5362c8: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5362cb: test eax, eax
        if (R.zf) { pc = 0x5362f3; continue; } // 5362cd: je 0x5362f3
        pc = 0x5362cf; continue;
      case 0x5362cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x80) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5362cf: mov al, byte ptr [eax + 0x80]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5362d5: test al, al
        if (!R.zf) { pc = 0x5362ff; continue; } // 5362d7: jne 0x5362ff
        pc = 0x5362d9; continue;
      case 0x5362d9:
        R.eax = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 5362d9: mov eax, dword ptr [esp + 0x114]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5362e0: test eax, eax
        if (R.zf) { pc = 0x5362ef; continue; } // 5362e2: je 0x5362ef
        pc = 0x5362e4; continue;
      case 0x5362e4:
        R.m.w32(((R.esp + 0x114) | 0) >>> 0, 0x0); // 5362e4: mov dword ptr [esp + 0x114], 0
        pc = 0x5362ef; continue;
      case 0x5362ef:
        R.push(0x4); // 5362ef: push 4
        pc = 0x5362f5; continue; // 5362f1: jmp 0x5362f5
      case 0x5362f3:
        R.push(0x2); // 5362f3: push 2
        pc = 0x5362f5; continue;
      case 0x5362f5:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5362f5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5362fa: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5362fd: inc al
        pc = 0x5362ff; continue;
      case 0x5362ff:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5362ff: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536302: movsx ecx, bl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 536305: mov dword ptr [esp + 0x20], eax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 536309: lea eax, [eax + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 53630c: add eax, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 53630e: sar eax, 2
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 536311: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 536314: shl edi, 1
        R.sub(((R.edi >>> 0) & 0xffff), 0x50, 16); // 536316: cmp di, 0x50
        if (R.cLE) { pc = 0x536321; continue; } // 53631a: jle 0x536321
        pc = 0x53631c; continue;
      case 0x53631c:
        R.edi = (0x50) | 0; // 53631c: mov edi, 0x50
        pc = 0x536321; continue;
      case 0x536321:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 536321: cmp si, 1
        if (R.cL) { pc = 0x536332; continue; } // 536325: jl 0x536332
        pc = 0x536327; continue;
      case 0x536327:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 536327: cmp si, 0xc8
        if (R.cLE) { pc = 0x5364a1; continue; } // 53632c: jle 0x5364a1
        pc = 0x536332; continue;
      case 0x536332:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 536332: mov eax, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536336: cmp ax, 1
        if (R.cL) { pc = 0x536395; continue; } // 53633a: jl 0x536395
        pc = 0x53633c; continue;
      case 0x53633c:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 53633c: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x536395; continue; } // 536340: jg 0x536395
        pc = 0x536342; continue;
      case 0x536342:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536342: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 536346: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536349: test eax, eax
        if (R.zf) { pc = 0x536395; continue; } // 53634b: je 0x536395
        pc = 0x53634d; continue;
      case 0x53634d:
        R.edx = (R.m.u32(((R.ecx + 0x1a) | 0) >>> 0)) | 0; // 53634d: mov edx, dword ptr [ecx + 0x1a]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 536350: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 536353: cmp edx, ecx
        if (!R.zf) { pc = 0x536395; continue; } // 536355: jne 0x536395
        pc = 0x536357; continue;
      case 0x536357:
        R.push(0xa); // 536357: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536359: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 53635e: mov esi, dword ptr [esp + 0x28]
        R.push(0xa); // 536362: push 0xa
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 536364: sub esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536366: call 0x90cfc0
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 53636b: add esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53636d: add esp, 8
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 536370: cmp si, 1
        if (!R.cL) { pc = 0x536382; continue; } // 536374: jge 0x536382
        pc = 0x536376; continue;
      case 0x536376:
        R.esi = (0x1) | 0; // 536376: mov esi, 1
        R.ecx = ((R.esi >>> 0)) | 0; // 53637b: mov ecx, esi
        pc = 0x53643d; continue; // 53637d: jmp 0x53643d
      case 0x536382:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 536382: cmp si, 0xc8
        if (R.cLE) { pc = 0x53638e; continue; } // 536387: jle 0x53638e
        pc = 0x536389; continue;
      case 0x536389:
        R.esi = (0xc8) | 0; // 536389: mov esi, 0xc8
        pc = 0x53638e; continue;
      case 0x53638e:
        R.ecx = ((R.esi >>> 0)) | 0; // 53638e: mov ecx, esi
        pc = 0x53643d; continue; // 536390: jmp 0x53643d
      case 0x536395:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 536395: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536399: cmp ax, 1
        if (R.cL) { pc = 0x5363d2; continue; } // 53639d: jl 0x5363d2
        pc = 0x53639f; continue;
      case 0x53639f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 53639f: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x5363d2; continue; } // 5363a3: jg 0x5363d2
        pc = 0x5363a5; continue;
      case 0x5363a5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 5363a5: cmp ax, 0xb4
        R.push(0xa); // 5363a9: push 0xa
        if (!R.cL) { pc = 0x5363c0; continue; } // 5363ab: jge 0x5363c0
        pc = 0x5363ad; continue;
      case 0x5363ad:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5363ad: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5363b2: mov ecx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5363b6: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5363b9: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 5363bb: add ecx, 0x14
        pc = 0x53643d; continue; // 5363be: jmp 0x53643d
      case 0x5363c0:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5363c0: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5363c5: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5363c7: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0xaa, 32)) | 0; // 5363ca: add ecx, 0xaa
        pc = 0x53643d; continue; // 5363d0: jmp 0x53643d
      case 0x5363d2:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0xffff, 16); // 5363d2: cmp word ptr [esp + 0x2c], -1
        if (!R.zf) { pc = 0x5363f1; continue; } // 5363d8: jne 0x5363f1
        pc = 0x5363da; continue;
      case 0x5363da:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x64, 16); // 5363da: cmp bp, 0x64
        if (R.cLE) { pc = 0x5363f1; continue; } // 5363de: jle 0x5363f1
        pc = 0x5363e0; continue;
      case 0x5363e0:
        R.push(0x28); // 5363e0: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5363e2: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 5363e7: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5363e9: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x3c, 32)) | 0; // 5363ec: add ecx, 0x3c
        pc = 0x53643d; continue; // 5363ef: jmp 0x53643d
      case 0x5363f1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 5363f1: cmp bp, 1
        if (R.cL) { pc = 0x536423; continue; } // 5363f5: jl 0x536423
        pc = 0x5363f7; continue;
      case 0x5363f7:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 5363f7: cmp bp, 0xc8
        if (!R.cLE) { pc = 0x536423; continue; } // 5363fc: jg 0x536423
        pc = 0x5363fe; continue;
      case 0x5363fe:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x4b, 16); // 5363fe: cmp bp, 0x4b
        if (R.cLE) { pc = 0x536414; continue; } // 536402: jle 0x536414
        pc = 0x536404; continue;
      case 0x536404:
        R.push(0x32); // 536404: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536406: call 0x90cfc0
        R.ecx = ((R.ebp >>> 0)) | 0; // 53640b: mov ecx, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53640d: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 536410: sub ecx, eax
        pc = 0x53643d; continue; // 536412: jmp 0x53643d
      case 0x536414:
        R.push(0x19); // 536414: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536416: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 53641b: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53641d: add esp, 4
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 536420: inc ecx
        pc = 0x53643d; continue; // 536421: jmp 0x53643d
      case 0x536423:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536423: movsx eax, di
        R.push((R.eax >>> 0)); // 536426: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536427: call 0x90cfc0
        R.ecx = ((R.eax >>> 0)) | 0; // 53642c: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53642e: add esp, 4
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 536431: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x19, 16); // 536432: cmp cx, 0x19
        if (R.cLE) { pc = 0x53643d; continue; } // 536436: jle 0x53643d
        pc = 0x536438; continue;
      case 0x536438:
        R.ecx = (0x19) | 0; // 536438: mov ecx, 0x19
        pc = 0x53643d; continue;
      case 0x53643d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53643d: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 536441: mov edx, dword ptr [eax + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 536444: test edx, edx
        if (!R.zf) { pc = 0x536482; continue; } // 536446: jne 0x536482
        pc = 0x536448; continue;
      case 0x536448:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536448: mov dl, byte ptr [eax + 0x22]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 53644b: test dl, dl
        if (R.zf) { pc = 0x536464; continue; } // 53644d: je 0x536464
        pc = 0x53644f; continue;
      case 0x53644f:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53644f: movsx ecx, cx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 536452: mov dword ptr [esp + 0x30], ecx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 536456: fild dword ptr [esp + 0x30]
        R.fpush(R.st[0]); // 53645a: fld st(0)
        R.st[0] = R.st[0] * 0.25; // 53645c: fmul qword ptr [0x9689e0]
        pc = 0x536477; continue; // 536462: jmp 0x536477
      case 0x536464:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536464: movsx edx, cx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 536467: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 53646b: fild dword ptr [esp + 0x30]
        R.fpush(R.st[0]); // 53646f: fld st(0)
        R.st[0] = R.st[0] * 0.6; // 536471: fmul qword ptr [0x968e48]
        pc = 0x536477; continue;
      case 0x536477:
        R.st[0] = R.st[1] - R.st[0]; // 536477: fsubr st(1)
        R.ftol(); // 536479: call 0x945640
        R.fpop(); // 53647e: fstp st(0)
        R.ecx = ((R.eax >>> 0)) | 0; // 536480: mov ecx, eax
        pc = 0x536482; continue;
      case 0x536482:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 536482: cmp cx, 1
        if (!R.cL) { pc = 0x53648f; continue; } // 536486: jge 0x53648f
        pc = 0x536488; continue;
      case 0x536488:
        R.ecx = (0x1) | 0; // 536488: mov ecx, 1
        pc = 0x53649b; continue; // 53648d: jmp 0x53649b
      case 0x53648f:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xc8, 16); // 53648f: cmp cx, 0xc8
        R.esi = (0xc8) | 0; // 536494: mov esi, 0xc8
        if (!R.cLE) { pc = 0x53649d; continue; } // 536499: jg 0x53649d
        pc = 0x53649b; continue;
      case 0x53649b:
        R.esi = ((R.ecx >>> 0)) | 0; // 53649b: mov esi, ecx
        pc = 0x53649d; continue;
      case 0x53649d:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 53649d: mov dword ptr [esp + 0x30], esi
        pc = 0x5364a1; continue;
      case 0x5364a1:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5364a1: mov eax, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5364a5: cmp ax, 1
        if (R.cL) { pc = 0x5364b9; continue; } // 5364a9: jl 0x5364b9
        pc = 0x5364ab; continue;
      case 0x5364ab:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 5364ab: cmp ax, 0xc8
        if (R.cLE) { pc = 0x53661f; continue; } // 5364af: jle 0x53661f
        pc = 0x5364b5; continue;
      case 0x5364b5:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5364b5: mov esi, dword ptr [esp + 0x30]
        pc = 0x5364b9; continue;
      case 0x5364b9:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 5364b9: cmp si, 1
        if (R.cL) { pc = 0x536518; continue; } // 5364bd: jl 0x536518
        pc = 0x5364bf; continue;
      case 0x5364bf:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 5364bf: cmp si, 0xc8
        if (!R.cLE) { pc = 0x536518; continue; } // 5364c4: jg 0x536518
        pc = 0x5364c6; continue;
      case 0x5364c6:
        R.sub(((R.esi >>> 0) & 0xffff), 0xa, 16); // 5364c6: cmp si, 0xa
        if (!R.cL) { pc = 0x5364de; continue; } // 5364ca: jge 0x5364de
        pc = 0x5364cc; continue;
      case 0x5364cc:
        R.push(0x5); // 5364cc: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5364ce: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 5364d3: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5364d5: add esp, 4
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5364d8: inc esi
        pc = 0x5365ba; continue; // 5364d9: jmp 0x5365ba
      case 0x5364de:
        R.sub(((R.esi >>> 0) & 0xffff), 0xbe, 16); // 5364de: cmp si, 0xbe
        R.push(0xa); // 5364e3: push 0xa
        if (R.cLE) { pc = 0x5364fc; continue; } // 5364e5: jle 0x5364fc
        pc = 0x5364e7; continue;
      case 0x5364e7:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5364e7: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 5364ec: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5364ee: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0xb9, 32)) | 0; // 5364f1: add esi, 0xb9
        pc = 0x5365ba; continue; // 5364f7: jmp 0x5365ba
      case 0x5364fc:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5364fc: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 536501: mov esi, dword ptr [esp + 0x34]
        R.push(0xa); // 536505: push 0xa
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 536507: sub esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536509: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53650e: add esp, 8
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 536511: add esi, eax
        pc = 0x5365ba; continue; // 536513: jmp 0x5365ba
      case 0x536518:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 536518: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 53651c: cmp ax, 1
        if (R.cL) { pc = 0x536555; continue; } // 536520: jl 0x536555
        pc = 0x536522; continue;
      case 0x536522:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 536522: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x536555; continue; } // 536526: jg 0x536555
        pc = 0x536528; continue;
      case 0x536528:
        R.sub(((R.eax >>> 0) & 0xffff), 0xb4, 16); // 536528: cmp ax, 0xb4
        R.push(0xa); // 53652c: push 0xa
        if (R.cLE) { pc = 0x536542; continue; } // 53652e: jle 0x536542
        pc = 0x536530; continue;
      case 0x536530:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536530: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536535: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536537: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0xb4, 32)) | 0; // 53653a: add esi, 0xb4
        pc = 0x5365ba; continue; // 536540: jmp 0x5365ba
      case 0x536542:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536542: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 536547: mov esi, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53654b: add esp, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 53654e: sub esi, eax
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 536550: add esi, 0x14
        pc = 0x5365ba; continue; // 536553: jmp 0x5365ba
      case 0x536555:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0xffff, 16); // 536555: cmp word ptr [esp + 0x2c], -1
        if (!R.zf) { pc = 0x53656e; continue; } // 53655b: jne 0x53656e
        pc = 0x53655d; continue;
      case 0x53655d:
        R.push(0x14); // 53655d: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53655f: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536564: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536566: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0x50, 32)) | 0; // 536569: add esi, 0x50
        pc = 0x5365ba; continue; // 53656c: jmp 0x5365ba
      case 0x53656e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 53656e: cmp bp, 1
        if (R.cL) { pc = 0x5365a0; continue; } // 536572: jl 0x5365a0
        pc = 0x536574; continue;
      case 0x536574:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 536574: cmp bp, 0xc8
        if (!R.cLE) { pc = 0x5365a0; continue; } // 536579: jg 0x5365a0
        pc = 0x53657b; continue;
      case 0x53657b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x32, 16); // 53657b: cmp bp, 0x32
        if (R.cLE) { pc = 0x536591; continue; } // 53657f: jle 0x536591
        pc = 0x536581; continue;
      case 0x536581:
        R.push(0x32); // 536581: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536583: call 0x90cfc0
        R.esi = ((R.ebp >>> 0)) | 0; // 536588: mov esi, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53658a: add esp, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 53658d: sub esi, eax
        pc = 0x5365ba; continue; // 53658f: jmp 0x5365ba
      case 0x536591:
        R.push(0x19); // 536591: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536593: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536598: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53659a: add esp, 4
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 53659d: inc esi
        pc = 0x5365ba; continue; // 53659e: jmp 0x5365ba
      case 0x5365a0:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5365a0: movsx eax, di
        R.push((R.eax >>> 0)); // 5365a3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5365a4: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 5365a9: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5365ab: add esp, 4
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5365ae: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x19, 16); // 5365af: cmp si, 0x19
        if (R.cLE) { pc = 0x5365ba; continue; } // 5365b3: jle 0x5365ba
        pc = 0x5365b5; continue;
      case 0x5365b5:
        R.esi = (0x19) | 0; // 5365b5: mov esi, 0x19
        pc = 0x5365ba; continue;
      case 0x5365ba:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5365ba: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 5365be: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5365c1: test ecx, ecx
        if (!R.zf) { pc = 0x5365ff; continue; } // 5365c3: jne 0x5365ff
        pc = 0x5365c5; continue;
      case 0x5365c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5365c5: mov cl, byte ptr [eax + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5365c8: test cl, cl
        if (R.zf) { pc = 0x5365e1; continue; } // 5365ca: je 0x5365e1
        pc = 0x5365cc; continue;
      case 0x5365cc:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5365cc: movsx ecx, si
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5365cf: mov dword ptr [esp + 0x24], ecx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5365d3: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 5365d7: fld st(0)
        R.st[0] = R.st[0] * 0.25; // 5365d9: fmul qword ptr [0x9689e0]
        pc = 0x5365f4; continue; // 5365df: jmp 0x5365f4
      case 0x5365e1:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5365e1: movsx edx, si
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5365e4: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 5365e8: fild dword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 5365ec: fld st(0)
        R.st[0] = R.st[0] * 0.6; // 5365ee: fmul qword ptr [0x968e48]
        pc = 0x5365f4; continue;
      case 0x5365f4:
        R.st[0] = R.st[1] - R.st[0]; // 5365f4: fsubr st(1)
        R.ftol(); // 5365f6: call 0x945640
        R.fpop(); // 5365fb: fstp st(0)
        R.esi = ((R.eax >>> 0)) | 0; // 5365fd: mov esi, eax
        pc = 0x5365ff; continue;
      case 0x5365ff:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 5365ff: cmp si, 1
        if (!R.cL) { pc = 0x53660c; continue; } // 536603: jge 0x53660c
        pc = 0x536605; continue;
      case 0x536605:
        R.esi = (0x1) | 0; // 536605: mov esi, 1
        pc = 0x53661b; continue; // 53660a: jmp 0x53661b
      case 0x53660c:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 53660c: cmp si, 0xc8
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xc8); // 536611: mov dword ptr [esp + 0x24], 0xc8
        if (!R.cLE) { pc = 0x53661f; continue; } // 536619: jg 0x53661f
        pc = 0x53661b; continue;
      case 0x53661b:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 53661b: mov dword ptr [esp + 0x24], esi
        pc = 0x53661f; continue;
      case 0x53661f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 53661f: mov eax, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536623: cmp ax, 1
        if (R.cL) { pc = 0x536633; continue; } // 536627: jl 0x536633
        pc = 0x536629; continue;
      case 0x536629:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 536629: cmp ax, 0xc8
        if (R.cLE) { pc = 0x53677b; continue; } // 53662d: jle 0x53677b
        pc = 0x536633; continue;
      case 0x536633:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 536633: mov eax, dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536637: cmp ax, 1
        if (R.cL) { pc = 0x53667c; continue; } // 53663b: jl 0x53667c
        pc = 0x53663d; continue;
      case 0x53663d:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 53663d: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x53667c; continue; } // 536641: jg 0x53667c
        pc = 0x536643; continue;
      case 0x536643:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 536643: cmp ax, 0x64
        if (R.cLE) { pc = 0x536668; continue; } // 536647: jle 0x536668
        pc = 0x536649; continue;
      case 0x536649:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536649: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 53664c: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 536650: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.25; // 536654: fmul qword ptr [0x9689e0]
        R.ftol(); // 53665a: call 0x945640
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 53665f: mov esi, dword ptr [esp + 0x30]
        pc = 0x536717; continue; // 536663: jmp 0x536717
      case 0x536668:
        R.push(0x3); // 536668: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53666a: call 0x90cfc0
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 53666f: mov esi, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536673: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 536676: inc eax
        pc = 0x536717; continue; // 536677: jmp 0x536717
      case 0x53667c:
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 53667c: mov esi, dword ptr [esp + 0x30]
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 536680: cmp si, 1
        if (R.cL) { pc = 0x5366c4; continue; } // 536684: jl 0x5366c4
        pc = 0x536686; continue;
      case 0x536686:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 536686: cmp si, 0xc8
        if (!R.cLE) { pc = 0x5366c4; continue; } // 53668b: jg 0x5366c4
        pc = 0x53668d; continue;
      case 0x53668d:
        R.sub(((R.esi >>> 0) & 0xffff), 0xaf, 16); // 53668d: cmp si, 0xaf
        if (!R.cL) { pc = 0x5366ac; continue; } // 536692: jge 0x5366ac
        pc = 0x536694; continue;
      case 0x536694:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536694: movsx ecx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 536697: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 53669b: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.15; // 53669f: fmul qword ptr [0x968f20]
        R.ftol(); // 5366a5: call 0x945640
        pc = 0x536717; continue; // 5366aa: jmp 0x536717
      case 0x5366ac:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5366ac: movsx edx, si
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5366af: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5366b3: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.25; // 5366b7: fmul qword ptr [0x9689e0]
        R.ftol(); // 5366bd: call 0x945640
        pc = 0x536717; continue; // 5366c2: jmp 0x536717
      case 0x5366c4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 5366c4: cmp bp, 1
        if (R.cL) { pc = 0x5366f9; continue; } // 5366c8: jl 0x5366f9
        pc = 0x5366ca; continue;
      case 0x5366ca:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 5366ca: cmp bp, 0xc8
        if (!R.cLE) { pc = 0x5366f9; continue; } // 5366cf: jg 0x5366f9
        pc = 0x5366d1; continue;
      case 0x5366d1:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5366d1: movsx eax, bp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5366d4: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5366d8: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.25; // 5366dc: fmul qword ptr [0x9689e0]
        R.ftol(); // 5366e2: call 0x945640
        R.push((R.eax >>> 0)); // 5366e7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5366e8: call 0x90cfc0
        R.push((R.eax >>> 0)); // 5366ed: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5366ee: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5366f3: add esp, 8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5366f6: inc eax
        pc = 0x536717; continue; // 5366f7: jmp 0x536717
      case 0x5366f9:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5366f9: movsx ecx, di
        R.eax = (0x55555556) | 0; // 5366fc: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 536701: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 536703: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 536705: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 536708: add edx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 53670a: mov eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 53670c: cmp ax, 5
        if (R.cLE) { pc = 0x536717; continue; } // 536710: jle 0x536717
        pc = 0x536712; continue;
      case 0x536712:
        R.eax = (0x5) | 0; // 536712: mov eax, 5
        pc = 0x536717; continue;
      case 0x536717:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536717: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 53671b: mov ecx, dword ptr [edi + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53671e: test ecx, ecx
        if (!R.zf) { pc = 0x53675a; continue; } // 536720: jne 0x53675a
        pc = 0x536722; continue;
      case 0x536722:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536722: mov cl, byte ptr [edi + 0x22]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 536725: test cl, cl
        if (R.zf) { pc = 0x53673e; continue; } // 536727: je 0x53673e
        pc = 0x536729; continue;
      case 0x536729:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536729: movsx edx, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 53672c: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 536730: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 536734: fld st(0)
        R.st[0] = R.st[0] * 0.25; // 536736: fmul qword ptr [0x9689e0]
        pc = 0x536751; continue; // 53673c: jmp 0x536751
      case 0x53673e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 53673e: movsx eax, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 536741: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 536745: fild dword ptr [esp + 0x1c]
        R.fpush(R.st[0]); // 536749: fld st(0)
        R.st[0] = R.st[0] * 0.6; // 53674b: fmul qword ptr [0x968e48]
        pc = 0x536751; continue;
      case 0x536751:
        R.st[0] = R.st[1] - R.st[0]; // 536751: fsubr st(1)
        R.ftol(); // 536753: call 0x945640
        R.fpop(); // 536758: fstp st(0)
        pc = 0x53675a; continue;
      case 0x53675a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 53675a: cmp ax, 1
        if (!R.cL) { pc = 0x53676b; continue; } // 53675e: jge 0x53676b
        pc = 0x536760; continue;
      case 0x536760:
        R.eax = (0x1) | 0; // 536760: mov eax, 1
        pc = 0x536765; continue;
      case 0x536765:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 536765: mov dword ptr [esp + 0x1c], eax
        pc = 0x536783; continue; // 536769: jmp 0x536783
      case 0x53676b:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 53676b: cmp ax, 0xc8
        if (R.cLE) { pc = 0x536765; continue; } // 53676f: jle 0x536765
        pc = 0x536771; continue;
      case 0x536771:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xc8); // 536771: mov dword ptr [esp + 0x1c], 0xc8
        pc = 0x536783; continue; // 536779: jmp 0x536783
      case 0x53677b:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53677b: mov edi, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 53677f: mov esi, dword ptr [esp + 0x30]
        pc = 0x536783; continue;
      case 0x536783:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 536783: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536786: test eax, eax
        if (R.zf) { pc = 0x536794; continue; } // 536788: je 0x536794
        pc = 0x53678a; continue;
      case 0x53678a:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 53678a: mov ecx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 53678d: mov eax, dword ptr [edi + 0x1a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 536790: cmp ecx, eax
        if (!R.zf) { pc = 0x536798; continue; } // 536792: jne 0x536798
        pc = 0x536794; continue;
      case 0x536794:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 536794: mov dword ptr [esp + 0x24], esi
        pc = 0x536798; continue;
      case 0x536798:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 536798: test edi, edi
        if (!R.zf) { pc = 0x536804; continue; } // 53679a: jne 0x536804
        pc = 0x53679c; continue;
      case 0x53679c:
        R.edx = (((R.esp + 0x350) | 0)) | 0; // 53679c: lea edx, [esp + 0x350]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 5367a3: lea eax, [esp + 0x190]
        R.push((R.edx >>> 0)); // 5367aa: push edx
        R.push((R.eax >>> 0)); // 5367ab: push eax
        R.push((R.edi >>> 0)); // 5367ac: push edi
        R.push((R.edi >>> 0)); // 5367ad: push edi
        R.push(0x9b5ac8); // 5367ae: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5367b3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5367b8: add esp, 0x14
        R.ecx = (((R.esp + 0x350) | 0)) | 0; // 5367bb: lea ecx, [esp + 0x350]
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 5367c2: lea edx, [esp + 0x190]
        R.push(0x312e); // 5367c9: push 0x312e
        R.push((R.ecx >>> 0)); // 5367ce: push ecx
        R.push((R.edx >>> 0)); // 5367cf: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5367d0: call 0x90d130
        R.push((R.eax >>> 0)); // 5367d5: push eax
        R.push(0x9870e8); // 5367d6: push 0x9870e8
        R.push(0xae24d0); // 5367db: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5367e0: call 0x944c9f
        R.push((R.edi >>> 0)); // 5367e5: push edi
        R.push(0xae24d0); // 5367e6: push 0xae24d0
        R.push(0x9870e0); // 5367eb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5367f0: call 0x5e8290
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5367f5: mov esi, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5367f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5367fc: mov dword ptr [0xb67a34], edi
        pc = 0x536859; continue; // 536802: jmp 0x536859
      case 0x536804:
        R.ecx = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 536804: mov ecx, dword ptr [esp + 0xe54]
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 53680b: add edi, 0x10
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 53680e: movsx eax, word ptr [edi]
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 536811: movsx edx, word ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536814: sub eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536816: test eax, eax
        if (R.cLE) { pc = 0x53682e; continue; } // 536818: jle 0x53682e
        pc = 0x53681a; continue;
      case 0x53681a:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53681a: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53681e: mov bl, byte ptr [ecx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536821: mov al, byte ptr [esi + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536824: sub bl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 536826: dec bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 536828: mov byte ptr [esp + 0x13], bl
        pc = 0x53684b; continue; // 53682c: jmp 0x53684b
      case 0x53682e:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53682e: mov edx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536832: mov esi, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536836: mov cl, byte ptr [edx + 0x12]
        R.edx = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 536839: mov edx, dword ptr [esp + 0xe54]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536840: mov al, byte ptr [edx + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536843: sub al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 536845: mov byte ptr [esp + 0x13], al
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 536849: mov bl, al
        pc = 0x53684b; continue;
      case 0x53684b:
        R.sub(((R.ebx >>> 0) & 0xff), 0xe, 8); // 53684b: cmp bl, 0xe
        if (R.cL) { pc = 0x536859; continue; } // 53684e: jl 0x536859
        pc = 0x536850; continue;
      case 0x536850:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 536850: cmp bl, 0x32
        if (R.cLE) { pc = 0x536937; continue; } // 536853: jle 0x536937
        pc = 0x536859; continue;
      case 0x536859:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536859: mov ax, word ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xffff), 0x76c, 16); // 53685d: cmp ax, 0x76c
        if (R.cLE) { pc = 0x53686b; continue; } // 536861: jle 0x53686b
        pc = 0x536863; continue;
      case 0x536863:
        R.push(0xffffffff); // 536863: push -1
        R.edi = (((R.esi + 0x10) | 0)) | 0; // 536865: lea edi, [esi + 0x10]
        R.push((R.eax >>> 0)); // 536868: push eax
        pc = 0x536883; continue; // 536869: jmp 0x536883
      case 0x53686b:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 53686b: mov eax, dword ptr [esi + 0x69]
        R.edi = (((R.esi + 0x10) | 0)) | 0; // 53686e: lea edi, [esi + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536871: test eax, eax
        R.push(0xffffffff); // 536873: push -1
        if (R.zf) { pc = 0x53687e; continue; } // 536875: je 0x53687e
        pc = 0x536877; continue;
      case 0x536877:
        R.push(0x7af); // 536877: push 0x7af
        pc = 0x536883; continue; // 53687c: jmp 0x536883
      case 0x53687e:
        R.push(0x7bc); // 53687e: push 0x7bc
        pc = 0x536883; continue;
      case 0x536883:
        R.push(0xb); // 536883: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536885: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53688a: add esp, 4
        R.push((R.eax >>> 0)); // 53688d: push eax
        R.push(0x1b); // 53688e: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536890: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536895: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 536898: inc eax
        R.ecx = ((R.edi >>> 0)) | 0; // 536899: mov ecx, edi
        R.push((R.eax >>> 0)); // 53689b: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 53689c: call 0x54a130
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5368a1: test esi, esi
        if (!R.zf) { pc = 0x53690e; continue; } // 5368a3: jne 0x53690e
        pc = 0x5368a5; continue;
      case 0x5368a5:
        R.eax = (((R.esp + 0xc50) | 0)) | 0; // 5368a5: lea eax, [esp + 0xc50]
        R.ecx = (((R.esp + 0x650) | 0)) | 0; // 5368ac: lea ecx, [esp + 0x650]
        R.push((R.eax >>> 0)); // 5368b3: push eax
        R.push((R.ecx >>> 0)); // 5368b4: push ecx
        R.push((R.esi >>> 0)); // 5368b5: push esi
        R.push((R.esi >>> 0)); // 5368b6: push esi
        R.push(0x9b5ac8); // 5368b7: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5368bc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5368c1: add esp, 0x14
        R.edx = (((R.esp + 0xc50) | 0)) | 0; // 5368c4: lea edx, [esp + 0xc50]
        R.eax = (((R.esp + 0x650) | 0)) | 0; // 5368cb: lea eax, [esp + 0x650]
        R.push(0x312e); // 5368d2: push 0x312e
        R.push((R.edx >>> 0)); // 5368d7: push edx
        R.push((R.eax >>> 0)); // 5368d8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5368d9: call 0x90d130
        R.push((R.eax >>> 0)); // 5368de: push eax
        R.push(0x9870e8); // 5368df: push 0x9870e8
        R.push(0xae24d0); // 5368e4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5368e9: call 0x944c9f
        R.push((R.esi >>> 0)); // 5368ee: push esi
        R.push(0xae24d0); // 5368ef: push 0xae24d0
        R.push(0x9870e0); // 5368f4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5368f9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5368fe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 536901: mov dword ptr [0xb67a34], esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 536907: mov byte ptr [esp + 0x13], 0xff
        pc = 0x536933; continue; // 53690c: jmp 0x536933
      case 0x53690e:
        R.edx = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 53690e: mov edx, dword ptr [esp + 0xe54]
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 536915: movsx ecx, word ptr [edi]
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 536918: movsx eax, word ptr [edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 53691b: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53691d: mov al, byte ptr [edx + 2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 536920: test ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536922: mov cl, byte ptr [esi + 0x12]
        if (R.cLE) { pc = 0x53692d; continue; } // 536925: jle 0x53692d
        pc = 0x536927; continue;
      case 0x536927:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536927: sub al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 536929: dec al
        pc = 0x53692f; continue; // 53692b: jmp 0x53692f
      case 0x53692d:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53692d: sub al, cl
        pc = 0x53692f; continue;
      case 0x53692f:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53692f: mov byte ptr [esp + 0x13], al
        pc = 0x536933; continue;
      case 0x536933:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536933: mov bl, byte ptr [esp + 0x13]
        pc = 0x536937; continue;
      case 0x536937:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 536937: movsx ax, bl
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53693b: mov word ptr [esi + 0x18], ax
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 53693f: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536942: test eax, eax
        if (R.zf) { pc = 0x536a19; continue; } // 536944: je 0x536a19
        pc = 0x53694a; continue;
      case 0x53694a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53694a: test eax, eax
        if (!R.zf) { pc = 0x536a19; continue; } // 53694c: jne 0x536a19
        pc = 0x536952; continue;
      case 0x536952:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536952: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 536955: test al, al
        if (!R.zf) { pc = 0x536a19; continue; } // 536957: jne 0x536a19
        pc = 0x53695d; continue;
      case 0x53695d:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 53695d: mov eax, dword ptr [esi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536960: test eax, eax
        if (R.zf) { pc = 0x5369a8; continue; } // 536962: je 0x5369a8
        pc = 0x536964; continue;
      case 0x536964:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 536964: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 536966: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53696c: cmp eax, ecx
        if (R.zf) { pc = 0x536a19; continue; } // 53696e: je 0x536a19
        pc = 0x536974; continue;
      case 0x536974:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 536974: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x536a19; continue; } // 53697a: je 0x536a19
        pc = 0x536980; continue;
      case 0x536980:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 536980: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x536a19; continue; } // 536986: je 0x536a19
        pc = 0x53698c; continue;
      case 0x53698c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 53698c: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x536a19; continue; } // 536992: je 0x536a19
        pc = 0x536998; continue;
      case 0x536998:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 536998: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x536a19; continue; } // 53699e: je 0x536a19
        pc = 0x5369a0; continue;
      case 0x5369a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 5369a0: cmp eax, dword ptr [0x9cf338]
        if (R.zf) { pc = 0x536a19; continue; } // 5369a6: je 0x536a19
        pc = 0x5369a8; continue;
      case 0x5369a8:
        R.sub(R.m.u16(((R.esp + 0x30) | 0) >>> 0), 0x78, 16); // 5369a8: cmp word ptr [esp + 0x30], 0x78
        if (!R.cL) { pc = 0x5369e3; continue; } // 5369ae: jge 0x5369e3
        pc = 0x5369b0; continue;
      case 0x5369b0:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x64, 16); // 5369b0: cmp bp, 0x64
        if (!R.cL) { pc = 0x5369e3; continue; } // 5369b4: jge 0x5369e3
        pc = 0x5369b6; continue;
      case 0x5369b6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x15, 8); // 5369b6: cmp bl, 0x15
        if (!R.cL) { pc = 0x5369ce; continue; } // 5369b9: jge 0x5369ce
        pc = 0x5369bb; continue;
      case 0x5369bb:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0x8c, 16); // 5369bb: cmp word ptr [esp + 0x2c], 0x8c
        if (!R.cL) { pc = 0x5369ce; continue; } // 5369c2: jge 0x5369ce
        pc = 0x5369c4; continue;
      case 0x5369c4:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 5369c4: mov dword ptr [esp + 0x1c], 1
        pc = 0x536a19; continue; // 5369cc: jmp 0x536a19
      case 0x5369ce:
        R.ecx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5369ce: movsx ecx, word ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5369d3: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5369d7: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.5; // 5369db: fmul qword ptr [0x968968]
        pc = 0x536a10; continue; // 5369e1: jmp 0x536a10
      case 0x5369e3:
        R.sub(((R.ebx >>> 0) & 0xff), 0x18, 8); // 5369e3: cmp bl, 0x18
        if (!R.cL) { pc = 0x5369fd; continue; } // 5369e6: jge 0x5369fd
        pc = 0x5369e8; continue;
      case 0x5369e8:
        R.edx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5369e8: movsx edx, word ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5369ed: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5369f1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.75; // 5369f5: fmul qword ptr [0x969040]
        pc = 0x536a10; continue; // 5369fb: jmp 0x536a10
      case 0x5369fd:
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5369fd: movsx eax, word ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 536a02: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 536a06: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.85; // 536a0a: fmul qword ptr [0x969520]
        pc = 0x536a10; continue;
      case 0x536a10:
        R.ftol(); // 536a10: call 0x945640
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 536a15: mov dword ptr [esp + 0x1c], eax
        pc = 0x536a19; continue;
      case 0x536a19:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 536a19: mov eax, dword ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 536a1d: cmp ax, 0xfffe
        if (!R.zf) { pc = 0x536aac; continue; } // 536a21: jne 0x536aac
        pc = 0x536a27; continue;
      case 0x536a27:
        R.push(0xa); // 536a27: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536a29: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536a2e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536a31: test eax, eax
        if (R.zf) { pc = 0x536a46; continue; } // 536a33: je 0x536a46
        pc = 0x536a35; continue;
      case 0x536a35:
        R.push(0x51); // 536a35: push 0x51
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536a37: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536a3c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536a3e: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0x78, 32)) | 0; // 536a41: add esi, 0x78
        pc = 0x536a58; continue; // 536a44: jmp 0x536a58
      case 0x536a46:
        R.push(0x29); // 536a46: push 0x29
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536a48: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536a4d: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536a4f: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0xa0, 32)) | 0; // 536a52: add esi, 0xa0
        pc = 0x536a58; continue;
      case 0x536a58:
        R.push(0x14); // 536a58: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536a5a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536a5f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536a62: test eax, eax
        if (!R.zf) { pc = 0x536a6a; continue; } // 536a64: jne 0x536a6a
        pc = 0x536a66; continue;
      case 0x536a66:
        R.push(0x32); // 536a66: push 0x32
        pc = 0x536a73; continue; // 536a68: jmp 0x536a73
      case 0x536a6a:
        R.sub(((R.esi >>> 0) & 0xffff), 0xa5, 16); // 536a6a: cmp si, 0xa5
        if (R.cLE) { pc = 0x536a7d; continue; } // 536a6f: jle 0x536a7d
        pc = 0x536a71; continue;
      case 0x536a71:
        R.push(0x1e); // 536a71: push 0x1e
        pc = 0x536a73; continue;
      case 0x536a73:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536a73: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536a78: add esp, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 536a7b: sub esi, eax
        pc = 0x536a7d; continue;
      case 0x536a7d:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 536a7d: cmp bp, si
        if (R.cLE) { pc = 0x536a84; continue; } // 536a80: jle 0x536a84
        pc = 0x536a82; continue;
      case 0x536a82:
        R.esi = ((R.ebp >>> 0)) | 0; // 536a82: mov esi, ebp
        pc = 0x536a84; continue;
      case 0x536a84:
        R.sub(((R.esi >>> 0) & 0xffff), 0xa, 16); // 536a84: cmp si, 0xa
        if (!R.cL) { pc = 0x536a94; continue; } // 536a88: jge 0x536a94
        pc = 0x536a8a; continue;
      case 0x536a8a:
        R.esi = (0xa) | 0; // 536a8a: mov esi, 0xa
        pc = 0x536c59; continue; // 536a8f: jmp 0x536c59
      case 0x536a94:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 536a94: cmp si, 0xc8
        if (R.cLE) { pc = 0x536c59; continue; } // 536a99: jle 0x536c59
        pc = 0x536a9f; continue;
      case 0x536a9f:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xc8); // 536a9f: mov dword ptr [esp + 0x2c], 0xc8
        pc = 0x536c5d; continue; // 536aa7: jmp 0x536c5d
      case 0x536aac:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 536aac: cmp ax, 0xffff
        if (R.zf) { pc = 0x536be5; continue; } // 536ab0: je 0x536be5
        pc = 0x536ab6; continue;
      case 0x536ab6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 536ab6: cmp ax, 0x8c
        if (R.cLE) { pc = 0x536af0; continue; } // 536aba: jle 0x536af0
        pc = 0x536abc; continue;
      case 0x536abc:
        R.push(0x1e); // 536abc: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536abe: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536ac3: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536ac6: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 536ac9: cmp ecx, eax
        if (!R.cL) { pc = 0x536af0; continue; } // 536acb: jge 0x536af0
        pc = 0x536acd; continue;
      case 0x536acd:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xaa, 16); // 536acd: cmp bp, 0xaa
        if (!R.cL) { pc = 0x536af0; continue; } // 536ad2: jge 0x536af0
        pc = 0x536ad4; continue;
      case 0x536ad4:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 536ad4: mov ecx, dword ptr [esp + 0x20]
        R.edx = (0x271a) | 0; // 536ad8: mov edx, 0x271a
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 536add: sub edx, ecx
        R.push((R.edx >>> 0)); // 536adf: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536ae0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536ae5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536ae8: test eax, eax
        if (R.zf) { pc = 0x536be5; continue; } // 536aea: je 0x536be5
        pc = 0x536af0; continue;
      case 0x536af0:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 536af0: mov eax, dword ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536af4: cmp ax, 1
        if (R.cL) { pc = 0x536b1b; continue; } // 536af8: jl 0x536b1b
        pc = 0x536afa; continue;
      case 0x536afa:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 536afa: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x536b1b; continue; } // 536afe: jg 0x536b1b
        pc = 0x536b00; continue;
      case 0x536b00:
        R.sub(((R.ebx >>> 0) & 0xff), 0x19, 8); // 536b00: cmp bl, 0x19
        if (!R.cL) { pc = 0x536c61; continue; } // 536b03: jge 0x536c61
        pc = 0x536b09; continue;
      case 0x536b09:
        R.push(0x19); // 536b09: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b0b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b10: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536b13: test eax, eax
        if (!R.zf) { pc = 0x536c61; continue; } // 536b15: jne 0x536c61
        pc = 0x536b1b; continue;
      case 0x536b1b:
        R.push(0x64); // 536b1b: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b1d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b22: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536b25: test eax, eax
        if (!R.zf) { pc = 0x536b37; continue; } // 536b27: jne 0x536b37
        pc = 0x536b29; continue;
      case 0x536b29:
        R.push(0x15); // 536b29: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b30: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 536b33: mov bl, al
        pc = 0x536b86; continue; // 536b35: jmp 0x536b86
      case 0x536b37:
        R.push(0x2); // 536b37: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b39: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b3e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536b41: test eax, eax
        if (!R.zf) { pc = 0x536b56; continue; } // 536b43: jne 0x536b56
        pc = 0x536b45; continue;
      case 0x536b45:
        R.push(0x6); // 536b45: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b47: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 536b4c: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b4e: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 536b51: add bl, 6
        pc = 0x536b86; continue; // 536b54: jmp 0x536b86
      case 0x536b56:
        R.push(0x7d0); // 536b56: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b5b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b60: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536b63: test eax, eax
        if (!R.zf) { pc = 0x536b77; continue; } // 536b65: jne 0x536b77
        pc = 0x536b67; continue;
      case 0x536b67:
        R.push(0x14); // 536b67: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b69: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 536b6e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b70: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 536b73: inc bl
        pc = 0x536b86; continue; // 536b75: jmp 0x536b86
      case 0x536b77:
        R.push(0x7); // 536b77: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b79: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 536b7e: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b80: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 536b83: add bl, 4
        pc = 0x536b86; continue;
      case 0x536b86:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 536b86: cmp bl, 1
        if (R.cL) { pc = 0x536b90; continue; } // 536b89: jl 0x536b90
        pc = 0x536b8b; continue;
      case 0x536b8b:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 536b8b: cmp bl, 0x14
        if (R.cLE) { pc = 0x536b9f; continue; } // 536b8e: jle 0x536b9f
        pc = 0x536b90; continue;
      case 0x536b90:
        R.push(0xa); // 536b90: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536b92: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 536b97: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536b99: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 536b9c: add bl, 3
        pc = 0x536b9f; continue;
      case 0x536b9f:
        R.push(0x3c); // 536b9f: push 0x3c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536ba1: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536ba6: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536ba9: add esp, 4
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx * 2 + 0x9b5988) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536bac: mov dx, word ptr [ecx*2 + 0x9b5988]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), 0x1e, 16)) & 0xffff) << 0)) | 0; // 536bb4: sub dx, 0x1e
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536bb8: add eax, edx
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 536bba: cmp bp, ax
        if (R.cLE) { pc = 0x536bc1; continue; } // 536bbd: jle 0x536bc1
        pc = 0x536bbf; continue;
      case 0x536bbf:
        R.eax = ((R.ebp >>> 0)) | 0; // 536bbf: mov eax, ebp
        pc = 0x536bc1; continue;
      case 0x536bc1:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 536bc1: cmp ax, 0xa
        if (!R.cL) { pc = 0x536bd5; continue; } // 536bc5: jge 0x536bd5
        pc = 0x536bc7; continue;
      case 0x536bc7:
        R.eax = (0xa) | 0; // 536bc7: mov eax, 0xa
        pc = 0x536bcc; continue;
      case 0x536bcc:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 536bcc: mov dword ptr [esp + 0x2c], eax
        pc = 0x536c61; continue; // 536bd0: jmp 0x536c61
      case 0x536bd5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 536bd5: cmp ax, 0xc8
        if (R.cLE) { pc = 0x536bcc; continue; } // 536bd9: jle 0x536bcc
        pc = 0x536bdb; continue;
      case 0x536bdb:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xc8); // 536bdb: mov dword ptr [esp + 0x2c], 0xc8
        pc = 0x536c61; continue; // 536be3: jmp 0x536c61
      case 0x536be5:
        R.push(0xa); // 536be5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536be7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536bec: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536bef: test eax, eax
        R.push(0x51); // 536bf1: push 0x51
        if (R.zf) { pc = 0x536c04; continue; } // 536bf3: je 0x536c04
        pc = 0x536bf5; continue;
      case 0x536bf5:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536bf5: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536bfa: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536bfc: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0x50, 32)) | 0; // 536bff: add esi, 0x50
        pc = 0x536c11; continue; // 536c02: jmp 0x536c11
      case 0x536c04:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536c04: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 536c09: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536c0b: add esp, 4
        R.esi = (R.add((R.esi >>> 0), 0x78, 32)) | 0; // 536c0e: add esi, 0x78
        pc = 0x536c11; continue;
      case 0x536c11:
        R.push(0x14); // 536c11: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536c13: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536c18: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536c1b: test eax, eax
        if (!R.zf) { pc = 0x536c23; continue; } // 536c1d: jne 0x536c23
        pc = 0x536c1f; continue;
      case 0x536c1f:
        R.push(0x32); // 536c1f: push 0x32
        pc = 0x536c2c; continue; // 536c21: jmp 0x536c2c
      case 0x536c23:
        R.sub(((R.esi >>> 0) & 0xffff), 0x8c, 16); // 536c23: cmp si, 0x8c
        if (R.cLE) { pc = 0x536c36; continue; } // 536c28: jle 0x536c36
        pc = 0x536c2a; continue;
      case 0x536c2a:
        R.push(0x1e); // 536c2a: push 0x1e
        pc = 0x536c2c; continue;
      case 0x536c2c:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536c2c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536c31: add esp, 4
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 536c34: sub esi, eax
        pc = 0x536c36; continue;
      case 0x536c36:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 536c36: cmp bp, si
        if (R.cLE) { pc = 0x536c3d; continue; } // 536c39: jle 0x536c3d
        pc = 0x536c3b; continue;
      case 0x536c3b:
        R.esi = ((R.ebp >>> 0)) | 0; // 536c3b: mov esi, ebp
        pc = 0x536c3d; continue;
      case 0x536c3d:
        R.sub(((R.esi >>> 0) & 0xffff), 0xa, 16); // 536c3d: cmp si, 0xa
        if (!R.cL) { pc = 0x536c4a; continue; } // 536c41: jge 0x536c4a
        pc = 0x536c43; continue;
      case 0x536c43:
        R.esi = (0xa) | 0; // 536c43: mov esi, 0xa
        pc = 0x536c59; continue; // 536c48: jmp 0x536c59
      case 0x536c4a:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 536c4a: cmp si, 0xc8
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xc8); // 536c4f: mov dword ptr [esp + 0x2c], 0xc8
        if (!R.cLE) { pc = 0x536c5d; continue; } // 536c57: jg 0x536c5d
        pc = 0x536c59; continue;
      case 0x536c59:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 536c59: mov dword ptr [esp + 0x2c], esi
        pc = 0x536c5d; continue;
      case 0x536c5d:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536c5d: mov esi, dword ptr [esp + 0x14]
        pc = 0x536c61; continue;
      case 0x536c61:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 536c61: cmp bp, 1
        if (R.cL) { pc = 0x536c72; continue; } // 536c65: jl 0x536c72
        pc = 0x536c67; continue;
      case 0x536c67:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 536c67: cmp bp, 0xc8
        if (R.cLE) { pc = 0x536d5c; continue; } // 536c6c: jle 0x536d5c
        pc = 0x536c72; continue;
      case 0x536c72:
        R.push(0xa); // 536c72: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536c74: call 0x90cfc0
        R.esi = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 536c79: movsx esi, word ptr [esp + 0x30]
        R.ebx = ((R.eax >>> 0)) | 0; // 536c7e: mov ebx, eax
        R.push((R.esi >>> 0)); // 536c80: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x14, 8)) & 0xff) << 0)) | 0; // 536c81: add bl, 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536c84: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 536c89: add esp, 8
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 536c8c: cmp ax, 5
        if (!R.cL) { pc = 0x536c99; continue; } // 536c90: jge 0x536c99
        pc = 0x536c92; continue;
      case 0x536c92:
        R.eax = (0x5) | 0; // 536c92: mov eax, 5
        pc = 0x536c9c; continue; // 536c97: jmp 0x536c9c
      case 0x536c99:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536c99: movsx eax, ax
        pc = 0x536c9c; continue;
      case 0x536c9c:
        R.ecx = ((R.esi >>> 0)) | 0; // 536c9c: mov ecx, esi
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 536c9e: sar ecx, 2
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 536ca1: imul ecx, eax
        R.eax = (0x51eb851f) | 0; // 536ca4: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 536ca9: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 536cab: sar edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 536cae: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 536cb0: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 536cb3: add edx, eax
        R.push((R.edx >>> 0)); // 536cb5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536cb6: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 536cbb: mov edx, dword ptr [esp + 0x24]
        R.ecx = (0x2710) | 0; // 536cbf: mov ecx, 0x2710
        R.ebp = ((R.eax >>> 0)) | 0; // 536cc4: mov ebp, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 536cc6: sub ecx, edx
        R.eax = (0x51eb851f) | 0; // 536cc8: mov eax, 0x51eb851f
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536ccd: add esp, 4
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 536cd0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x6, 32)) | 0; // 536cd2: sar edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 536cd5: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 536cd7: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 536cda: add edx, ecx
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536cdc: movsx eax, bl
        R.ecx = (((R.ebp + R.edx * 2 + 0x3) | 0)) | 0; // 536cdf: lea ecx, [ebp + edx*2 + 3]
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 536ce3: movsx edx, byte ptr [esp + 0x13]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536ce8: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 536cea: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 536ceb: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 536ced: sub eax, edx
        R.sub((R.eax >>> 0), 0x3, 32); // 536cef: cmp eax, 3
        if (!R.cL) { pc = 0x536cf9; continue; } // 536cf2: jge 0x536cf9
        pc = 0x536cf4; continue;
      case 0x536cf4:
        R.eax = (0x3) | 0; // 536cf4: mov eax, 3
        pc = 0x536cf9; continue;
      case 0x536cf9:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536cf9: movsx ecx, cx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 536cfc: imul ecx, eax
        R.eax = (0x66666667) | 0; // 536cff: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 536d04: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 536d06: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 536d08: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 536d0a: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 536d0d: add edx, eax
        R.eax = ((R.esi >>> 0)) | 0; // 536d0f: mov eax, esi
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536d11: movsx ecx, dx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 536d14: sub eax, ecx
        R.sub((R.eax >>> 0), 0xc8, 32); // 536d16: cmp eax, 0xc8
        if (R.cLE) { pc = 0x536dda; continue; } // 536d1b: jle 0x536dda
        pc = 0x536d21; continue;
      case 0x536d21:
        R.eax = (0xc8) | 0; // 536d21: mov eax, 0xc8
        pc = 0x536d26; continue;
      case 0x536d26:
        R.ebp = ((R.eax >>> 0)) | 0; // 536d26: mov ebp, eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 536d28: cmp bp, 1
        if (!R.zf) { pc = 0x536d58; continue; } // 536d2c: jne 0x536d58
        pc = 0x536d2e; continue;
      case 0x536d2e:
        R.push(0xa); // 536d2e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536d30: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536d35: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536d38: test eax, eax
        if (R.zf) { pc = 0x536d58; continue; } // 536d3a: je 0x536d58
        pc = 0x536d3c; continue;
      case 0x536d3c:
        R.eax = (0x66666667) | 0; // 536d3c: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 536d41: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 536d43: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 536d45: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 536d47: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 536d4a: add edx, ecx
        R.push((R.edx >>> 0)); // 536d4c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536d4d: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 536d52: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536d54: add esp, 4
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 536d57: inc ebp
        pc = 0x536d58; continue;
      case 0x536d58:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 536d58: mov esi, dword ptr [esp + 0x14]
        pc = 0x536d5c; continue;
      case 0x536d5c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 536d5c: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536d5f: test eax, eax
        if (!R.zf) { pc = 0x536e59; continue; } // 536d61: jne 0x536e59
        pc = 0x536d67; continue;
      case 0x536d67:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536d67: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 536d6a: test al, al
        if (R.zf) { pc = 0x536e19; continue; } // 536d6c: je 0x536e19
        pc = 0x536d72; continue;
      case 0x536d72:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 536d72: test esi, esi
        if (!R.zf) { pc = 0x536dee; continue; } // 536d74: jne 0x536dee
        pc = 0x536d76; continue;
      case 0x536d76:
        R.edx = (((R.esp + 0xa50) | 0)) | 0; // 536d76: lea edx, [esp + 0xa50]
        R.eax = (((R.esp + 0x850) | 0)) | 0; // 536d7d: lea eax, [esp + 0x850]
        R.push((R.edx >>> 0)); // 536d84: push edx
        R.push((R.eax >>> 0)); // 536d85: push eax
        R.push((R.esi >>> 0)); // 536d86: push esi
        R.push((R.esi >>> 0)); // 536d87: push esi
        R.push(0x9b5ac8); // 536d88: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 536d8d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 536d92: add esp, 0x14
        R.ecx = (((R.esp + 0xa50) | 0)) | 0; // 536d95: lea ecx, [esp + 0xa50]
        R.edx = (((R.esp + 0x850) | 0)) | 0; // 536d9c: lea edx, [esp + 0x850]
        R.push(0x312e); // 536da3: push 0x312e
        R.push((R.ecx >>> 0)); // 536da8: push ecx
        R.push((R.edx >>> 0)); // 536da9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 536daa: call 0x90d130
        R.push((R.eax >>> 0)); // 536daf: push eax
        R.push(0x9870e8); // 536db0: push 0x9870e8
        R.push(0xae24d0); // 536db5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 536dba: call 0x944c9f
        R.push((R.esi >>> 0)); // 536dbf: push esi
        R.push(0xae24d0); // 536dc0: push 0xae24d0
        R.push(0x9870e0); // 536dc5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 536dca: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 536dcf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 536dd2: mov dword ptr [0xb67a34], esi
        pc = 0x536e59; continue; // 536dd8: jmp 0x536e59
      case 0x536dda:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 536dda: cmp ax, 1
        if (!R.cL) { pc = 0x536d26; continue; } // 536dde: jge 0x536d26
        pc = 0x536de4; continue;
      case 0x536de4:
        R.ebp = (0x1) | 0; // 536de4: mov ebp, 1
        pc = 0x536d2e; continue; // 536de9: jmp 0x536d2e
      case 0x536dee:
        R.eax = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 536dee: mov eax, dword ptr [esp + 0xe54]
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 536df5: movsx ecx, word ptr [edi]
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 536df8: movsx edx, word ptr [eax]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 536dfb: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 536dfd: test ecx, ecx
        if (R.cLE) { pc = 0x536e0d; continue; } // 536dff: jle 0x536e0d
        pc = 0x536e01; continue;
      case 0x536e01:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536e01: mov cl, byte ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536e04: mov al, byte ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536e07: sub al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 536e09: dec al
        pc = 0x536e15; continue; // 536e0b: jmp 0x536e15
      case 0x536e0d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536e0d: mov dl, byte ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 536e10: mov al, byte ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 536e13: sub al, dl
        pc = 0x536e15; continue;
      case 0x536e15:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 536e15: cmp al, 0x20
        if (R.cLE) { pc = 0x536e59; continue; } // 536e17: jle 0x536e59
        pc = 0x536e19; continue;
      case 0x536e19:
        R.push(0x6); // 536e19: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536e1b: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 536e20: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536e22: add esp, 4
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 536e25: movsx eax, bp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 536e28: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 536e2c: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * -0.1; // 536e30: fmul qword ptr [0x969518]
        R.ftol(); // 536e36: call 0x945640
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 536e3b: imul edi, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 536e3e: add ebp, edi
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 536e40: cmp bp, 1
        if (!R.cL) { pc = 0x536e4d; continue; } // 536e44: jge 0x536e4d
        pc = 0x536e46; continue;
      case 0x536e46:
        R.ebp = (0x1) | 0; // 536e46: mov ebp, 1
        pc = 0x536e59; continue; // 536e4b: jmp 0x536e59
      case 0x536e4d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 536e4d: cmp bp, 0xc8
        if (R.cLE) { pc = 0x536e59; continue; } // 536e52: jle 0x536e59
        pc = 0x536e54; continue;
      case 0x536e54:
        R.ebp = (0xc8) | 0; // 536e54: mov ebp, 0xc8
        pc = 0x536e59; continue;
      case 0x536e59:
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 536e59: mov edi, dword ptr [esp + 0x2c]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 536e5d: cmp bp, di
        if (R.cLE) { pc = 0x536e89; continue; } // 536e60: jle 0x536e89
        pc = 0x536e62; continue;
      case 0x536e62:
        R.push(0x28); // 536e62: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536e64: call 0x90cfc0
        R.ebp = ((R.edi >>> 0)) | 0; // 536e69: mov ebp, edi
        R.ebx = (0x1) | 0; // 536e6b: mov ebx, 1
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 536e70: sub ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536e72: add esp, 4
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 536e75: cmp bp, bx
        if (!R.cL) { pc = 0x536e8e; continue; } // 536e78: jge 0x536e8e
        pc = 0x536e7a; continue;
      case 0x536e7a:
        R.push(0x5); // 536e7a: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536e7c: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 536e81: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536e83: add esp, 4
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 536e86: inc ebp
        pc = 0x536e8e; continue; // 536e87: jmp 0x536e8e
      case 0x536e89:
        R.ebx = (0x1) | 0; // 536e89: mov ebx, 1
        pc = 0x536e8e; continue;
      case 0x536e8e:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 536e8e: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 536e92: mov ecx, dword ptr [esp + 0x38]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 536e96: lea eax, [eax + eax*4]
        R.m.w16(((R.ecx + 0x5) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536e99: mov word ptr [ecx + 5], bp
        R.m.w16(((R.ecx + 0x7) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 536e9d: mov word ptr [ecx + 7], di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 536ea1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 536ea4: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 536ea8: shl edx, 1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 536eaa: lea eax, [eax + eax*4]
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 536ead: mov word ptr [ecx + 0xb], dx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 536eb1: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 536eb4: shl eax, 1
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 536eb6: mov word ptr [ecx + 9], ax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 536eba: mov eax, dword ptr [esp + 0x1c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 536ebe: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 536ec1: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 536ec4: shl edx, 1
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 536ec6: mov word ptr [ecx + 0xd], dx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 536eca: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 536ecc: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 536ecf: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 536ed2: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 536ed4: mov eax, dword ptr [0xae2d0c]
        R.m.w8(((R.edx + R.eax + 0x9) | 0) >>> 0, 0x9c); // 536ed9: mov byte ptr [edx + eax + 9], 0x9c
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 536ede: lea edx, [esp + 0x3f]
        R.eax = (((R.esp + 0x4b) | 0)) | 0; // 536ee2: lea eax, [esp + 0x4b]
        R.push((R.edx >>> 0)); // 536ee6: push edx
        R.push((R.eax >>> 0)); // 536ee7: push eax
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 536ee8: lea edx, [esp + 0x3f]
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 536eec: lea eax, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 536ef0: push edx
        R.push((R.eax >>> 0)); // 536ef1: push eax
        R.push((R.esi >>> 0)); // 536ef2: push esi
        R.push((R.ecx >>> 0)); // 536ef3: push ecx
        R.call(0x53a610, { n: 6, thisEcx: false, calleeClean: false }); // 536ef4: call 0x53a610
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x6c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536ef9: mov ax, word ptr [esp + 0x6c]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 536efe: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 536f01: cmp ax, 0xf
        if (R.cLE) { pc = 0x536f41; continue; } // 536f05: jle 0x536f41
        pc = 0x536f07; continue;
      case 0x536f07:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 536f07: cmp ax, 0x14
        if (!R.cL) { pc = 0x536f41; continue; } // 536f0b: jge 0x536f41
        pc = 0x536f0d; continue;
      case 0x536f0d:
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, 0x14); // 536f0d: mov word ptr [esp + 0x54], 0x14
        R.m.w16(((R.esp + 0x57) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f14: mov word ptr [esp + 0x57], bx
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f19: mov word ptr [esp + 0x5a], bx
        R.m.w16(((R.esp + 0x5d) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f1e: mov word ptr [esp + 0x5d], bx
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f23: mov word ptr [esp + 0x60], bx
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f28: mov word ptr [esp + 0x63], bx
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f2d: mov word ptr [esp + 0x66], bx
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f32: mov word ptr [esp + 0x72], bx
        R.m.w16(((R.esp + 0x75) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f37: mov word ptr [esp + 0x75], bx
        R.m.w16(((R.esp + 0x6f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 536f3c: mov word ptr [esp + 0x6f], bx
        pc = 0x536f41; continue;
      case 0x536f41:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 536f41: or cl, 0xff
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 536f44: xor ebx, ebx
        R.esi = (((R.esp + 0x54) | 0)) | 0; // 536f46: lea esi, [esp + 0x54]
        R.edi = (0x14) | 0; // 536f4a: mov edi, 0x14
        pc = 0x536f4f; continue;
      case 0x536f4f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 536f4f: mov ax, word ptr [esi]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 536f52: cmp ax, di
        if (R.zf) { pc = 0x536f90; continue; } // 536f55: je 0x536f90
        pc = 0x536f57; continue;
      case 0x536f57:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 536f57: cmp ax, 5
        if (R.cLE) { pc = 0x536f77; continue; } // 536f5b: jle 0x536f77
        pc = 0x536f5d; continue;
      case 0x536f5d:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 536f5d: cmp ax, di
        if (!R.cL) { pc = 0x536f77; continue; } // 536f60: jge 0x536f77
        pc = 0x536f62; continue;
      case 0x536f62:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 536f62: cmp cl, 0xff
        if (R.zf) { pc = 0x536f75; continue; } // 536f65: je 0x536f75
        pc = 0x536f67; continue;
      case 0x536f67:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536f67: movsx edx, cl
        R.ebp = (((R.esp + R.edx + 0x54) | 0)) | 0; // 536f6a: lea ebp, [esp + edx + 0x54]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + R.edx * 2) | 0) >>> 0), 16); // 536f6e: cmp ax, word ptr [ebp + edx*2]
        if (R.cLE) { pc = 0x536f77; continue; } // 536f73: jle 0x536f77
        pc = 0x536f75; continue;
      case 0x536f75:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 536f75: mov cl, bl
        pc = 0x536f77; continue;
      case 0x536f77:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 536f77: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x3, 32)) | 0; // 536f78: add esi, 3
        R.sub((R.ebx >>> 0), 0x7, 32); // 536f7b: cmp ebx, 7
        if (R.cLE) { pc = 0x536f4f; continue; } // 536f7e: jle 0x536f4f
        pc = 0x536f80; continue;
      case 0x536f80:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 536f80: cmp cl, 0xff
        if (R.cLE) { pc = 0x536fba; continue; } // 536f83: jle 0x536fba
        pc = 0x536f85; continue;
      case 0x536f85:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 536f85: movsx eax, cl
        R.ecx = (((R.esp + R.eax + 0x54) | 0)) | 0; // 536f88: lea ecx, [esp + eax + 0x54]
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 536f8c: mov word ptr [ecx + eax*2], di
        pc = 0x536f90; continue;
      case 0x536f90:
        R.ebp = (0x1) | 0; // 536f90: mov ebp, 1
        pc = 0x536f95; continue;
      case 0x536f95:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 536f95: cmp word ptr [esp + 0x54], di
        R.esi = (0xf) | 0; // 536f9a: mov esi, 0xf
        if (R.zf) { pc = 0x537443; continue; } // 536f9f: je 0x537443
        pc = 0x536fa5; continue;
      case 0x536fa5:
        R.sub(R.m.u16(((R.esp + 0x57) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 536fa5: cmp word ptr [esp + 0x57], si
        if (R.cL) { pc = 0x537374; continue; } // 536faa: jl 0x537374
        pc = 0x536fb0; continue;
      case 0x536fb0:
        R.m.w16(((R.esp + 0x75) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 536fb0: mov word ptr [esp + 0x75], di
        pc = 0x5373a1; continue; // 536fb5: jmp 0x5373a1
      case 0x536fba:
        R.push((R.edi >>> 0)); // 536fba: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 536fbb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 536fc0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 536fc3: test eax, eax
        if (!R.zf) { pc = 0x537004; continue; } // 536fc5: jne 0x537004
        pc = 0x536fc7; continue;
      case 0x536fc7:
        R.ebp = (0x1) | 0; // 536fc7: mov ebp, 1
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 536fcc: mov word ptr [esp + 0x54], di
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 536fd1: mov ax, bp
        R.m.w16(((R.esp + 0x57) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536fd4: mov word ptr [esp + 0x57], bp
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536fd9: mov word ptr [esp + 0x5a], bp
        R.m.w16(((R.esp + 0x5d) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536fde: mov word ptr [esp + 0x5d], bp
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 536fe3: mov cx, bp
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 536fe6: mov word ptr [esp + 0x63], ax
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536feb: mov word ptr [esp + 0x66], bp
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536ff0: mov word ptr [esp + 0x72], bp
        R.m.w16(((R.esp + 0x75) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536ff5: mov word ptr [esp + 0x75], bp
        R.m.w16(((R.esp + 0x6f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 536ffa: mov word ptr [esp + 0x6f], bp
        pc = 0x537461; continue; // 536fff: jmp 0x537461
      case 0x537004:
        R.push(0xb6); // 537004: push 0xb6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537009: call 0x90cfc0
        R.ebp = (0x1) | 0; // 53700e: mov ebp, 1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537013: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 537016: cmp ax, bp
        if (!R.cL) { pc = 0x537025; continue; } // 537019: jge 0x537025
        pc = 0x53701b; continue;
      case 0x53701b:
        R.m.w16(((R.esp + 0x57) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53701b: mov word ptr [esp + 0x57], di
        pc = 0x536f95; continue; // 537020: jmp 0x536f95
      case 0x537025:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7, 16); // 537025: cmp ax, 7
        if (!R.cL) { pc = 0x53704a; continue; } // 537029: jge 0x53704a
        pc = 0x53702b; continue;
      case 0x53702b:
        R.push(0x6); // 53702b: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53702d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537032: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537035: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537037: movsx dx, al
        R.m.w16(((R.esp + 0x57) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53703b: mov word ptr [esp + 0x57], dx
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537040: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 537045: jmp 0x536f95
      case 0x53704a:
        R.sub(((R.eax >>> 0) & 0xffff), 0xb, 16); // 53704a: cmp ax, 0xb
        if (!R.cL) { pc = 0x537081; continue; } // 53704e: jge 0x537081
        pc = 0x537050; continue;
      case 0x537050:
        R.push(0x6); // 537050: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537052: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537057: add al, 0xf
        R.push(0x6); // 537059: push 6
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53705b: movsx ax, al
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53705f: mov word ptr [esp + 0x5f], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537064: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 537069: add esp, 8
        pc = 0x53706c; continue;
      case 0x53706c:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53706c: add al, 0xf
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53706e: mov word ptr [esp + 0x5a], di
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537073: movsx cx, al
        R.m.w16(((R.esp + 0x5d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537077: mov word ptr [esp + 0x5d], cx
        pc = 0x536f95; continue; // 53707c: jmp 0x536f95
      case 0x537081:
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 537081: cmp ax, 0xf
        if (!R.cL) { pc = 0x5370b8; continue; } // 537085: jge 0x5370b8
        pc = 0x537087; continue;
      case 0x537087:
        R.push(0x6); // 537087: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537089: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53708e: add al, 0xf
        R.push(0x6); // 537090: push 6
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537092: movsx dx, al
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537096: mov word ptr [esp + 0x5f], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53709b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5370a0: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5370a3: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5370a5: movsx ax, al
        R.m.w16(((R.esp + 0x69) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5370a9: mov word ptr [esp + 0x69], ax
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5370ae: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 5370b3: jmp 0x536f95
      case 0x5370b8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 5370b8: cmp ax, 0x10
        if (!R.cL) { pc = 0x537101; continue; } // 5370bc: jge 0x537101
        pc = 0x5370be; continue;
      case 0x5370be:
        R.push(0x6); // 5370be: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5370c0: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5370c5: add al, 0xf
        R.push(0x6); // 5370c7: push 6
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5370c9: movsx cx, al
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5370cd: mov word ptr [esp + 0x5f], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5370d2: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5370d7: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5370d9: movsx dx, al
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5370dd: mov word ptr [esp + 0x65], dx
        pc = 0x5370e2; continue;
      case 0x5370e2:
        R.push(0x6); // 5370e2: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5370e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5370e9: add esp, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5370ec: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5370ee: movsx ax, al
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5370f2: mov word ptr [esp + 0x60], ax
        pc = 0x5370f7; continue;
      case 0x5370f7:
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5370f7: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 5370fc: jmp 0x536f95
      case 0x537101:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 537101: cmp ax, 0x11
        if (!R.cL) { pc = 0x53712d; continue; } // 537105: jge 0x53712d
        pc = 0x537107; continue;
      case 0x537107:
        R.push(0x6); // 537107: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537109: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53710e: add al, 0xf
        R.push(0x6); // 537110: push 6
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537112: movsx cx, al
        R.m.w16(((R.esp + 0x5f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537116: mov word ptr [esp + 0x5f], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53711b: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537120: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537122: movsx dx, al
        R.m.w16(((R.esp + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537126: mov word ptr [esp + 0x71], dx
        pc = 0x5370e2; continue; // 53712b: jmp 0x5370e2
      case 0x53712d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x25, 16); // 53712d: cmp ax, 0x25
        if (R.cL) { pc = 0x5370f7; continue; } // 537131: jl 0x5370f7
        pc = 0x537133; continue;
      case 0x537133:
        R.sub(((R.eax >>> 0) & 0xffff), 0x31, 16); // 537133: cmp ax, 0x31
        if (!R.cL) { pc = 0x537148; continue; } // 537137: jge 0x537148
        pc = 0x537139; continue;
      case 0x537139:
        R.push(0x6); // 537139: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53713b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537140: add esp, 4
        pc = 0x53706c; continue; // 537143: jmp 0x53706c
      case 0x537148:
        R.sub(((R.eax >>> 0) & 0xffff), 0x3d, 16); // 537148: cmp ax, 0x3d
        if (!R.cL) { pc = 0x53716d; continue; } // 53714c: jge 0x53716d
        pc = 0x53714e; continue;
      case 0x53714e:
        R.push(0x6); // 53714e: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537150: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537155: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537158: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53715a: movsx dx, al
        R.m.w16(((R.esp + 0x69) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53715e: mov word ptr [esp + 0x69], dx
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537163: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 537168: jmp 0x536f95
      case 0x53716d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x49, 16); // 53716d: cmp ax, 0x49
        if (!R.cL) { pc = 0x5371a4; continue; } // 537171: jge 0x5371a4
        pc = 0x537173; continue;
      case 0x537173:
        R.push(0x6); // 537173: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537175: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53717a: add al, 0xf
        R.push(0x6); // 53717c: push 6
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53717e: movsx ax, al
        R.m.w16(((R.esp + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537182: mov word ptr [esp + 0x71], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537187: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53718c: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53718f: add al, 0xf
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537191: movsx cx, al
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537195: mov word ptr [esp + 0x60], cx
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53719a: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 53719f: jmp 0x536f95
      case 0x5371a4:
        R.sub(((R.eax >>> 0) & 0xffff), 0x55, 16); // 5371a4: cmp ax, 0x55
        if (!R.cL) { pc = 0x5371db; continue; } // 5371a8: jge 0x5371db
        pc = 0x5371aa; continue;
      case 0x5371aa:
        R.push(0x6); // 5371aa: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5371ac: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5371b1: add al, 0xf
        R.push(0x6); // 5371b3: push 6
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5371b5: movsx dx, al
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5371b9: mov word ptr [esp + 0x65], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5371be: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5371c3: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5371c6: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5371c8: movsx ax, al
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5371cc: mov word ptr [esp + 0x60], ax
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5371d1: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 5371d6: jmp 0x536f95
      case 0x5371db:
        R.sub(((R.eax >>> 0) & 0xffff), 0x56, 16); // 5371db: cmp ax, 0x56
        if (!R.cL) { pc = 0x537200; continue; } // 5371df: jge 0x537200
        pc = 0x5371e1; continue;
      case 0x5371e1:
        R.push(0x6); // 5371e1: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5371e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5371e8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5371eb: add al, 0xf
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5371ed: movsx cx, al
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5371f1: mov word ptr [esp + 0x66], cx
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5371f6: mov word ptr [esp + 0x5a], di
        pc = 0x536f95; continue; // 5371fb: jmp 0x536f95
      case 0x537200:
        R.sub(((R.eax >>> 0) & 0xffff), 0x65, 16); // 537200: cmp ax, 0x65
        if (!R.cL) { pc = 0x537225; continue; } // 537204: jge 0x537225
        pc = 0x537206; continue;
      case 0x537206:
        R.push(0x6); // 537206: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537208: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53720d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537210: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537212: movsx dx, al
        R.m.w16(((R.esp + 0x5d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537216: mov word ptr [esp + 0x5d], dx
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53721b: mov word ptr [esp + 0x60], di
        pc = 0x536f95; continue; // 537220: jmp 0x536f95
      case 0x537225:
        R.sub(((R.eax >>> 0) & 0xffff), 0x67, 16); // 537225: cmp ax, 0x67
        if (!R.cL) { pc = 0x53725c; continue; } // 537229: jge 0x53725c
        pc = 0x53722b; continue;
      case 0x53722b:
        R.push(0x6); // 53722b: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53722d: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537232: add al, 0xf
        R.push(0x6); // 537234: push 6
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537236: movsx ax, al
        R.m.w16(((R.esp + 0x65) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53723a: mov word ptr [esp + 0x65], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53723f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 537244: add esp, 8
        pc = 0x537247; continue;
      case 0x537247:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537247: add al, 0xf
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537249: mov word ptr [esp + 0x60], di
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53724e: movsx cx, al
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537252: mov word ptr [esp + 0x63], cx
        pc = 0x536f95; continue; // 537257: jmp 0x536f95
      case 0x53725c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6a, 16); // 53725c: cmp ax, 0x6a
        if (!R.cL) { pc = 0x537293; continue; } // 537260: jge 0x537293
        pc = 0x537262; continue;
      case 0x537262:
        R.push(0x6); // 537262: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537264: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537269: add al, 0xf
        R.push(0x6); // 53726b: push 6
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53726d: movsx dx, al
        R.m.w16(((R.esp + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537271: mov word ptr [esp + 0x71], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537276: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53727b: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53727e: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537280: movsx ax, al
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537284: mov word ptr [esp + 0x63], ax
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537289: mov word ptr [esp + 0x60], di
        pc = 0x536f95; continue; // 53728e: jmp 0x536f95
      case 0x537293:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7e, 16); // 537293: cmp ax, 0x7e
        if (!R.cL) { pc = 0x5372a3; continue; } // 537297: jge 0x5372a3
        pc = 0x537299; continue;
      case 0x537299:
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537299: mov word ptr [esp + 0x60], di
        pc = 0x536f95; continue; // 53729e: jmp 0x536f95
      case 0x5372a3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 5372a3: cmp ax, 0x8c
        if (!R.cL) { pc = 0x5372b5; continue; } // 5372a7: jge 0x5372b5
        pc = 0x5372a9; continue;
      case 0x5372a9:
        R.push(0x6); // 5372a9: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5372ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5372b0: add esp, 4
        pc = 0x537247; continue; // 5372b3: jmp 0x537247
      case 0x5372b5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8e, 16); // 5372b5: cmp ax, 0x8e
        if (!R.cL) { pc = 0x5372ec; continue; } // 5372b9: jge 0x5372ec
        pc = 0x5372bb; continue;
      case 0x5372bb:
        R.push(0x6); // 5372bb: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5372bd: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5372c2: add al, 0xf
        R.push(0x6); // 5372c4: push 6
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5372c6: movsx dx, al
        R.m.w16(((R.esp + 0x6e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5372ca: mov word ptr [esp + 0x6e], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5372cf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5372d4: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5372d7: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5372d9: movsx ax, al
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5372dd: mov word ptr [esp + 0x63], ax
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5372e2: mov word ptr [esp + 0x60], di
        pc = 0x536f95; continue; // 5372e7: jmp 0x536f95
      case 0x5372ec:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8f, 16); // 5372ec: cmp ax, 0x8f
        if (!R.cL) { pc = 0x537311; continue; } // 5372f0: jge 0x537311
        pc = 0x5372f2; continue;
      case 0x5372f2:
        R.push(0x6); // 5372f2: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5372f4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5372f9: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 5372fc: add al, 0xf
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5372fe: movsx cx, al
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537302: mov word ptr [esp + 0x66], cx
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537307: mov word ptr [esp + 0x60], di
        pc = 0x536f95; continue; // 53730c: jmp 0x536f95
      case 0x537311:
        R.sub(((R.eax >>> 0) & 0xffff), 0x95, 16); // 537311: cmp ax, 0x95
        if (!R.cL) { pc = 0x537326; continue; } // 537315: jge 0x537326
        pc = 0x537317; continue;
      case 0x537317:
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537317: mov word ptr [esp + 0x60], di
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53731c: mov word ptr [esp + 0x63], di
        pc = 0x536f95; continue; // 537321: jmp 0x536f95
      case 0x537326:
        R.sub(((R.eax >>> 0) & 0xffff), 0x9b, 16); // 537326: cmp ax, 0x9b
        if (!R.cL) { pc = 0x53734b; continue; } // 53732a: jge 0x53734b
        pc = 0x53732c; continue;
      case 0x53732c:
        R.push(0x6); // 53732c: push 6
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53732e: mov word ptr [esp + 0x67], di
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537333: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537338: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 53733b: add al, 0xf
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53733d: movsx dx, al
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537341: mov word ptr [esp + 0x66], dx
        pc = 0x536f95; continue; // 537346: jmp 0x536f95
      case 0x53734b:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa1, 16); // 53734b: cmp ax, 0xa1
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53734f: mov word ptr [esp + 0x66], di
        if (!R.cL) { pc = 0x536f95; continue; } // 537354: jge 0x536f95
        pc = 0x53735a; continue;
      case 0x53735a:
        R.push(0x6); // 53735a: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53735c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537361: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 537364: add al, 0xf
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537366: movsx ax, al
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 53736a: mov word ptr [esp + 0x63], ax
        pc = 0x536f95; continue; // 53736f: jmp 0x536f95
      case 0x537374:
        R.sub(R.m.u16(((R.esp + 0x69) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 537374: cmp word ptr [esp + 0x69], si
        if (R.cL) { pc = 0x5373a1; continue; } // 537379: jl 0x5373a1
        pc = 0x53737b; continue;
      case 0x53737b:
        R.sub(R.m.u16(((R.esp + 0x6f) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 53737b: cmp word ptr [esp + 0x6f], si
        if (!R.cL) { pc = 0x5373a1; continue; } // 537380: jge 0x5373a1
        pc = 0x537382; continue;
      case 0x537382:
        R.sub(R.m.u16(((R.esp + 0x72) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 537382: cmp word ptr [esp + 0x72], si
        if (!R.cL) { pc = 0x5373a1; continue; } // 537387: jge 0x5373a1
        pc = 0x537389; continue;
      case 0x537389:
        R.push(0xa); // 537389: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53738b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537390: add esp, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 537393: cmp eax, 3
        if (!R.cL) { pc = 0x53743e; continue; } // 537396: jge 0x53743e
        pc = 0x53739c; continue;
      case 0x53739c:
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53739c: mov word ptr [esp + 0x72], di
        pc = 0x5373a1; continue;
      case 0x5373a1:
        R.sub(R.m.u16(((R.esp + 0x6f) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5373a1: cmp word ptr [esp + 0x6f], di
        if (!R.cL) { pc = 0x537443; continue; } // 5373a6: jge 0x537443
        pc = 0x5373ac; continue;
      case 0x5373ac:
        R.sub(R.m.u16(((R.esp + 0x72) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5373ac: cmp word ptr [esp + 0x72], di
        if (!R.cL) { pc = 0x537443; continue; } // 5373b1: jge 0x537443
        pc = 0x5373b7; continue;
      case 0x5373b7:
        R.sub(R.m.u16(((R.esp + 0x75) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5373b7: cmp word ptr [esp + 0x75], di
        if (!R.cL) { pc = 0x537443; continue; } // 5373bc: jge 0x537443
        pc = 0x5373c2; continue;
      case 0x5373c2:
        R.push(0xb); // 5373c2: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5373c4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5373c9: add esp, 4
        R.sub((R.eax >>> 0), 0x4, 32); // 5373cc: cmp eax, 4
        if (R.cL) { pc = 0x5373e4; continue; } // 5373cf: jl 0x5373e4
        pc = 0x5373d1; continue;
      case 0x5373d1:
        R.ecx = (((R.m.u16(((R.esp + 0x75) | 0) >>> 0)) << 16 >> 16)) | 0; // 5373d1: movsx ecx, word ptr [esp + 0x75]
        R.push((R.ecx >>> 0)); // 5373d6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5373d7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5373dc: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 5373df: cmp eax, 5
        if (R.cLE) { pc = 0x5373e9; continue; } // 5373e2: jle 0x5373e9
        pc = 0x5373e4; continue;
      case 0x5373e4:
        R.m.w16(((R.esp + 0x75) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5373e4: mov word ptr [esp + 0x75], di
        pc = 0x5373e9; continue;
      case 0x5373e9:
        R.push(0xb); // 5373e9: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5373eb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5373f0: add esp, 4
        R.sub((R.eax >>> 0), 0x8, 32); // 5373f3: cmp eax, 8
        if (!R.cLE) { pc = 0x53740b; continue; } // 5373f6: jg 0x53740b
        pc = 0x5373f8; continue;
      case 0x5373f8:
        R.edx = (((R.m.u16(((R.esp + 0x72) | 0) >>> 0)) << 16 >> 16)) | 0; // 5373f8: movsx edx, word ptr [esp + 0x72]
        R.push((R.edx >>> 0)); // 5373fd: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5373fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537403: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 537406: cmp eax, 5
        if (R.cLE) { pc = 0x537410; continue; } // 537409: jle 0x537410
        pc = 0x53740b; continue;
      case 0x53740b:
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53740b: mov word ptr [esp + 0x72], di
        pc = 0x537410; continue;
      case 0x537410:
        R.push(0xb); // 537410: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537412: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537417: add esp, 4
        R.sub((R.eax >>> 0), 0x4, 32); // 53741a: cmp eax, 4
        if (R.cL) { pc = 0x53743e; continue; } // 53741d: jl 0x53743e
        pc = 0x53741f; continue;
      case 0x53741f:
        R.eax = (((R.m.u16(((R.esp + 0x6f) | 0) >>> 0)) << 16 >> 16)) | 0; // 53741f: movsx eax, word ptr [esp + 0x6f]
        R.push((R.eax >>> 0)); // 537424: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537425: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53742a: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 53742d: cmp eax, 5
        if (!R.cLE) { pc = 0x53743e; continue; } // 537430: jg 0x53743e
        pc = 0x537432; continue;
      case 0x537432:
        R.sub(R.m.u16(((R.esp + 0x6f) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 537432: cmp word ptr [esp + 0x6f], di
        if (!R.cL) { pc = 0x537443; continue; } // 537437: jge 0x537443
        pc = 0x537439; continue;
      case 0x537439:
        pc = 0x5373ac; continue; // 537439: jmp 0x5373ac
      case 0x53743e:
        R.m.w16(((R.esp + 0x6f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53743e: mov word ptr [esp + 0x6f], di
        pc = 0x537443; continue;
      case 0x537443:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x63) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537443: mov ax, word ptr [esp + 0x63]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537448: mov cx, word ptr [esp + 0x60]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 53744d: cmp ax, si
        if (R.cL) { pc = 0x537461; continue; } // 537450: jl 0x537461
        pc = 0x537452; continue;
      case 0x537452:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 537452: cmp cx, si
        if (!R.cL) { pc = 0x537461; continue; } // 537455: jge 0x537461
        pc = 0x537457; continue;
      case 0x537457:
        R.sub(R.m.u16(((R.esp + 0x75) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 537457: cmp word ptr [esp + 0x75], si
        if (!R.cL) { pc = 0x537461; continue; } // 53745c: jge 0x537461
        pc = 0x53745e; continue;
      case 0x53745e:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.eax >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 53745e: mov cx, ax
        pc = 0x537461; continue;
      case 0x537461:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537461: movsx eax, ax
        R.edx = R.eax < 0 ? -1 : 0; // 537464: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 537465: sub eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537467: movsx ecx, cx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 53746a: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 53746c: cmp ecx, eax
        if (R.cLE) { pc = 0x537472; continue; } // 53746e: jle 0x537472
        pc = 0x537470; continue;
      case 0x537470:
        R.eax = ((R.ecx >>> 0)) | 0; // 537470: mov eax, ecx
        pc = 0x537472; continue;
      case 0x537472:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537472: movsx cx, al
        R.eax = (((R.m.u16(((R.esp + 0x57) | 0) >>> 0)) << 16 >> 16)) | 0; // 537476: movsx eax, word ptr [esp + 0x57]
        R.edx = R.eax < 0 ? -1 : 0; // 53747b: cdq 
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53747c: mov word ptr [esp + 0x60], cx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 537481: sub eax, edx
        R.ecx = (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) << 16 >> 16)) | 0; // 537483: movsx ecx, word ptr [esp + 0x5a]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 537488: sar eax, 1
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 53748a: cmp ecx, eax
        if (R.cLE) { pc = 0x537490; continue; } // 53748c: jle 0x537490
        pc = 0x53748e; continue;
      case 0x53748e:
        R.eax = ((R.ecx >>> 0)) | 0; // 53748e: mov eax, ecx
        pc = 0x537490; continue;
      case 0x537490:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537490: movsx dx, al
        R.eax = (0xf) | 0; // 537494: mov eax, 0xf
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537499: mov word ptr [esp + 0x5a], dx
        R.sub(R.m.u16(((R.esp + 0x66) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 53749e: cmp word ptr [esp + 0x66], ax
        if (R.cL) { pc = 0x5374f4; continue; } // 5374a3: jl 0x5374f4
        pc = 0x5374a5; continue;
      case 0x5374a5:
        R.sub(R.m.u16(((R.esp + 0x75) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5374a5: cmp word ptr [esp + 0x75], ax
        if (!R.cL) { pc = 0x5374f4; continue; } // 5374aa: jge 0x5374f4
        pc = 0x5374ac; continue;
      case 0x5374ac:
        R.push(0xb); // 5374ac: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5374ae: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 5374b3: mov ebx, eax
        R.push(0x7); // 5374b5: push 7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5374b7: add bl, 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5374ba: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 5374bf: add al, 0xe
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5374c1: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5374c4: movsx ax, al
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x63) | 0) >>> 0), 16); // 5374c8: cmp ax, word ptr [esp + 0x63]
        if (!R.cLE) { pc = 0x5374d3; continue; } // 5374cd: jg 0x5374d3
        pc = 0x5374cf; continue;
      case 0x5374cf:
        R.eax = (R.m.u32(((R.esp + 0x63) | 0) >>> 0)) | 0; // 5374cf: mov eax, dword ptr [esp + 0x63]
        pc = 0x5374d3; continue;
      case 0x5374d3:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5374d3: movsx ax, al
        R.m.w16(((R.esp + 0x63) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5374d7: mov word ptr [esp + 0x63], ax
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5374dc: movsx ax, bl
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x60) | 0) >>> 0), 16); // 5374e0: cmp ax, word ptr [esp + 0x60]
        if (!R.cLE) { pc = 0x5374eb; continue; } // 5374e5: jg 0x5374eb
        pc = 0x5374e7; continue;
      case 0x5374e7:
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5374e7: mov eax, dword ptr [esp + 0x60]
        pc = 0x5374eb; continue;
      case 0x5374eb:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5374eb: movsx cx, al
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5374ef: mov word ptr [esp + 0x60], cx
        pc = 0x5374f4; continue;
      case 0x5374f4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5374f4: mov ax, word ptr [esp + 0x78]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x7b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5374f9: mov cx, word ptr [esp + 0x7b]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5374fe: cmp ax, di
        if (R.zf) { pc = 0x5375b5; continue; } // 537501: je 0x5375b5
        pc = 0x537507; continue;
      case 0x537507:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 537507: cmp cx, di
        if (R.zf) { pc = 0x5375b5; continue; } // 53750a: je 0x5375b5
        pc = 0x537510; continue;
      case 0x537510:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 537510: cmp ax, bp
        if (R.cL) { pc = 0x537548; continue; } // 537513: jl 0x537548
        pc = 0x537515; continue;
      case 0x537515:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 537515: cmp ax, di
        if (!R.cLE) { pc = 0x537548; continue; } // 537518: jg 0x537548
        pc = 0x53751a; continue;
      case 0x53751a:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 53751a: cmp cx, bp
        if (R.cL) { pc = 0x537536; continue; } // 53751d: jl 0x537536
        pc = 0x53751f; continue;
      case 0x53751f:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 53751f: cmp cx, di
        if (!R.cLE) { pc = 0x537536; continue; } // 537522: jg 0x537536
        pc = 0x537524; continue;
      case 0x537524:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 537524: cmp cx, ax
        if (R.cLE) { pc = 0x537552; continue; } // 537527: jle 0x537552
        pc = 0x537529; continue;
      case 0x537529:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 537529: mov cx, di
        R.m.w16(((R.esp + 0x7b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53752c: mov word ptr [esp + 0x7b], cx
        pc = 0x5375de; continue; // 537531: jmp 0x5375de
      case 0x537536:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 537536: cmp ax, di
        if (!R.cLE) { pc = 0x537548; continue; } // 537539: jg 0x537548
        pc = 0x53753b; continue;
      case 0x53753b:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 53753b: mov cx, di
        R.m.w16(((R.esp + 0x7b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53753e: mov word ptr [esp + 0x7b], cx
        pc = 0x5375de; continue; // 537543: jmp 0x5375de
      case 0x537548:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 537548: cmp cx, bp
        if (R.cL) { pc = 0x53755c; continue; } // 53754b: jl 0x53755c
        pc = 0x53754d; continue;
      case 0x53754d:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 53754d: cmp cx, di
        if (!R.cLE) { pc = 0x53755c; continue; } // 537550: jg 0x53755c
        pc = 0x537552; continue;
      case 0x537552:
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 537552: mov ax, di
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537555: mov word ptr [esp + 0x78], ax
        pc = 0x5375b5; continue; // 53755a: jmp 0x5375b5
      case 0x53755c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53755c: mov dx, word ptr [esp + 0x6f]
        R.sub(R.m.u16(((R.esp + 0x72) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 537561: cmp word ptr [esp + 0x72], dx
        if (R.cLE) { pc = 0x53758e; continue; } // 537566: jle 0x53758e
        pc = 0x537568; continue;
      case 0x537568:
        R.push((R.edi >>> 0)); // 537568: push edi
        R.m.w16(((R.esp + 0x7c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537569: mov word ptr [esp + 0x7c], di
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53756e: call 0x90cfc0
        R.push((R.eax >>> 0)); // 537573: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537574: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 537579: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53757c: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53757e: movsx cx, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537582: mov ax, word ptr [esp + 0x78]
        R.m.w16(((R.esp + 0x7b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537587: mov word ptr [esp + 0x7b], cx
        pc = 0x5375b5; continue; // 53758c: jmp 0x5375b5
      case 0x53758e:
        R.push((R.edi >>> 0)); // 53758e: push edi
        R.m.w16(((R.esp + 0x7f) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 53758f: mov word ptr [esp + 0x7f], di
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537594: call 0x90cfc0
        R.push((R.eax >>> 0)); // 537599: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53759a: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x83) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53759f: mov cx, word ptr [esp + 0x83]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5375a7: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5375aa: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5375ac: movsx ax, al
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5375b0: mov word ptr [esp + 0x78], ax
        pc = 0x5375b5; continue;
      case 0x5375b5:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5375b5: cmp cx, bp
        if (R.cL) { pc = 0x5375bf; continue; } // 5375b8: jl 0x5375bf
        pc = 0x5375ba; continue;
      case 0x5375ba:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5375ba: cmp cx, di
        if (R.cLE) { pc = 0x5375de; continue; } // 5375bd: jle 0x5375de
        pc = 0x5375bf; continue;
      case 0x5375bf:
        R.push((R.edi >>> 0)); // 5375bf: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5375c0: call 0x90cfc0
        R.push((R.eax >>> 0)); // 5375c5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5375c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5375cb: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5375ce: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5375d0: movsx cx, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5375d4: mov ax, word ptr [esp + 0x78]
        R.m.w16(((R.esp + 0x7b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5375d9: mov word ptr [esp + 0x7b], cx
        pc = 0x5375de; continue;
      case 0x5375de:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5375de: cmp ax, bp
        if (R.cL) { pc = 0x5375e8; continue; } // 5375e1: jl 0x5375e8
        pc = 0x5375e3; continue;
      case 0x5375e3:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5375e3: cmp ax, di
        if (R.cLE) { pc = 0x53760d; continue; } // 5375e6: jle 0x53760d
        pc = 0x5375e8; continue;
      case 0x5375e8:
        R.push((R.edi >>> 0)); // 5375e8: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5375e9: call 0x90cfc0
        R.push((R.eax >>> 0)); // 5375ee: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5375ef: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x83) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5375f4: mov cx, word ptr [esp + 0x83]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5375fc: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5375ff: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537601: movsx ax, al
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537605: mov word ptr [esp + 0x78], ax
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 53760a: cmp ax, di
        pc = 0x53760d; continue;
      case 0x53760d:
        if (R.zf) { pc = 0x537636; continue; } // 53760d: je 0x537636
        pc = 0x53760f; continue;
      case 0x53760f:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 53760f: cmp cx, di
        if (R.zf) { pc = 0x537636; continue; } // 537612: je 0x537636
        pc = 0x537614; continue;
      case 0x537614:
        R.push(0x4); // 537614: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537616: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53761b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53761e: test eax, eax
        if (R.zf) { pc = 0x53762e; continue; } // 537620: je 0x53762e
        pc = 0x537622; continue;
      case 0x537622:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537622: mov ax, word ptr [esp + 0x78]
        R.m.w16(((R.esp + 0x7b) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537627: mov word ptr [esp + 0x7b], di
        pc = 0x537636; continue; // 53762c: jmp 0x537636
      case 0x53762e:
        R.eax = ((R.eax & 0xffff0000) | (((((R.edi >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 53762e: mov ax, di
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537631: mov word ptr [esp + 0x78], ax
        pc = 0x537636; continue;
      case 0x537636:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff81, 16); // 537636: cmp ax, 0xff81
        if (R.zf) { pc = 0x537b95; continue; } // 53763a: je 0x537b95
        pc = 0x537640; continue;
      case 0x537640:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 537640: mov eax, dword ptr [esp + 0x78]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 537644: lea ecx, [esp + 0x78]
        pc = 0x537648; continue;
      case 0x537648:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 537648: cmp ax, bp
        if (R.cL) { pc = 0x537665; continue; } // 53764b: jl 0x537665
        pc = 0x53764d; continue;
      case 0x53764d:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 53764d: cmp word ptr [ecx], di
        if (!R.cLE) { pc = 0x537665; continue; } // 537650: jg 0x537665
        pc = 0x537652; continue;
      case 0x537652:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537652: mov ax, word ptr [ecx + 3]
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 537656: add ecx, 3
        R.sub(((R.eax >>> 0) & 0xffff), 0xff81, 16); // 537659: cmp ax, 0xff81
        if (R.zf) { pc = 0x537b95; continue; } // 53765d: je 0x537b95
        pc = 0x537663; continue;
      case 0x537663:
        pc = 0x537648; continue; // 537663: jmp 0x537648
      case 0x537665:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 537665: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xfa); // 53766d: mov dword ptr [esp + 0x20], 0xfa
        pc = 0x537675; continue;
      case 0x537675:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 537675: mov eax, dword ptr [0xae2364]
        R.push((R.eax >>> 0)); // 53767a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53767b: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 537680: lea ecx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537683: add esp, 4
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 537686: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 537689: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 53768c: mov eax, dword ptr [0xae23bc]
        R.ebx = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 537691: mov ebx, dword ptr [eax + edx*2 + 0x61]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 537695: lea esi, [eax + edx*2]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 537698: test ebx, ebx
        if (R.zf) { pc = 0x537828; continue; } // 53769a: je 0x537828
        pc = 0x5376a0; continue;
      case 0x5376a0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5376a0: mov ax, word ptr [ebx + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5376a4: cmp ax, 1
        if (R.cL) { pc = 0x537828; continue; } // 5376a8: jl 0x537828
        pc = 0x5376ae; continue;
      case 0x5376ae:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 5376ae: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x537828; continue; } // 5376b2: jg 0x537828
        pc = 0x5376b8; continue;
      case 0x5376b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9b59b8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5376b8: mov al, byte ptr [0x9b59b8]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 5376bd: mov byte ptr [esp + 0x1b], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5376c2: test al, al
        if (R.zf) { pc = 0x5376fa; continue; } // 5376c4: je 0x5376fa
        pc = 0x5376c6; continue;
      case 0x5376c6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5376c6: xor eax, eax
        R.ecx = (0xffffff81) | 0; // 5376c8: mov ecx, 0xffffff81
        pc = 0x5376cd; continue;
      case 0x5376cd:
        R.m.w16(((R.eax + 0xae2044) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5376cd: mov word ptr [eax + 0xae2044], cx
        R.m.w16(((R.eax + 0xae2114) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5376d4: mov word ptr [eax + 0xae2114], cx
        R.m.w8(((R.eax + 0xae2046) | 0) >>> 0, 0x81); // 5376db: mov byte ptr [eax + 0xae2046], 0x81
        R.m.w8(((R.eax + 0xae2116) | 0) >>> 0, 0x81); // 5376e2: mov byte ptr [eax + 0xae2116], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5376e9: add eax, 3
        R.sub((R.eax >>> 0), 0xbd, 32); // 5376ec: cmp eax, 0xbd
        if (R.cL) { pc = 0x5376cd; continue; } // 5376f1: jl 0x5376cd
        pc = 0x5376f3; continue;
      case 0x5376f3:
        R.m.w8(((0x9b59b8) | 0) >>> 0, 0x0); // 5376f3: mov byte ptr [0x9b59b8], 0
        pc = 0x5376fa; continue;
      case 0x5376fa:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5376fa: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5376fe: mov edi, dword ptr [esp + 0x38]
        R.push(0x0); // 537702: push 0
        R.ecx = (((R.esp + 0x3a) | 0)) | 0; // 537704: lea ecx, [esp + 0x3a]
        R.push(0x0); // 537708: push 0
        R.push((R.ecx >>> 0)); // 53770a: push ecx
        R.push(0xae2044); // 53770b: push 0xae2044
        R.push((R.edx >>> 0)); // 537710: push edx
        R.push((R.edi >>> 0)); // 537711: push edi
        R.call(0x53a610, { n: 0, thisEcx: false, calleeClean: false }); // 537712: call 0x53a610
        R.push(0x0); // 537717: push 0
        R.push(0x0); // 537719: push 0
        R.push(0x0); // 53771b: push 0
        R.push(0xae2114); // 53771d: push 0xae2114
        R.push((R.esi >>> 0)); // 537722: push esi
        R.push((R.ebx >>> 0)); // 537723: push ebx
        R.call(0x53a610, { n: 12, thisEcx: false, calleeClean: false }); // 537724: call 0x53a610
        R.ecx = (((R.m.u16(((R.ebx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 537729: movsx ecx, word ptr [ebx + 5]
        R.eax = (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 53772d: movsx eax, word ptr [edi + 5]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 537731: sub eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 537733: add esp, 0x30
        R.edx = R.eax < 0 ? -1 : 0; // 537736: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 537737: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 537739: sub eax, edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 53773b: mov dword ptr [esp + 0x30], eax
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 53773f: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 2.5; // 537743: fmul qword ptr [0x968e18]
        R.ftol(); // 537749: call 0x945640
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((0xae2044) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53774e: mov bp, word ptr [0xae2044]
        R.ecx = ((R.eax >>> 0)) | 0; // 537755: mov ecx, eax
        R.sub(((R.ebp >>> 0) & 0xffff), 0x14, 16); // 537757: cmp bp, 0x14
        if (!R.zf) { pc = 0x53776d; continue; } // 53775b: jne 0x53776d
        pc = 0x53775d; continue;
      case 0x53775d:
        R.sub(R.m.u16(((0xae2114) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 53775d: cmp word ptr [0xae2114], bp
        if (!R.zf) { pc = 0x537777; continue; } // 537764: jne 0x537777
        pc = 0x537766; continue;
      case 0x537766:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 537766: xor ecx, ecx
        pc = 0x537812; continue; // 537768: jmp 0x537812
      case 0x53776d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xff81, 16); // 53776d: cmp bp, -0x7f
        if (R.zf) { pc = 0x537812; continue; } // 537771: je 0x537812
        pc = 0x537777; continue;
      case 0x537777:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 537777: xor eax, eax
        pc = 0x537779; continue;
      case 0x537779:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0xae2114) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537779: mov di, word ptr [eax + 0xae2114]
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 537780: cmp di, 1
        if (R.cL) { pc = 0x53778c; continue; } // 537784: jl 0x53778c
        pc = 0x537786; continue;
      case 0x537786:
        R.sub(((R.edi >>> 0) & 0xffff), 0x14, 16); // 537786: cmp di, 0x14
        if (R.cLE) { pc = 0x537791; continue; } // 53778a: jle 0x537791
        pc = 0x53778c; continue;
      case 0x53778c:
        R.ecx = (R.add((R.ecx >>> 0), 0x64, 32)) | 0; // 53778c: add ecx, 0x64
        pc = 0x5377f4; continue; // 53778f: jmp 0x5377f4
      case 0x537791:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xae2044) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537791: mov si, word ptr [eax + 0xae2044]
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 537798: cmp si, 1
        if (R.cL) { pc = 0x5377f4; continue; } // 53779c: jl 0x5377f4
        pc = 0x53779e; continue;
      case 0x53779e:
        R.sub(((R.esi >>> 0) & 0xffff), 0x14, 16); // 53779e: cmp si, 0x14
        if (!R.cLE) { pc = 0x5377f4; continue; } // 5377a2: jg 0x5377f4
        pc = 0x5377a4; continue;
      case 0x5377a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5377a4: mov al, byte ptr [esp + 0x1b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5377a8: test al, al
        if (!R.zf) { pc = 0x5377cb; continue; } // 5377aa: jne 0x5377cb
        pc = 0x5377ac; continue;
      case 0x5377ac:
        R.edx = (((R.m.u16(((0xae2114) | 0) >>> 0)) << 16 >> 16)) | 0; // 5377ac: movsx edx, word ptr [0xae2114]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5377b3: movsx eax, bp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377b6: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5377b8: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5377b9: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377bb: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5377bd: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5377c0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5377c3: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 8) | 0)) | 0; // 5377c6: lea ecx, [ecx + eax*8]
        pc = 0x5377f4; continue; // 5377c9: jmp 0x5377f4
      case 0x5377cb:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x36) | 0) >>> 0), 8); // 5377cb: cmp al, byte ptr [esp + 0x36]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5377cf: movsx edx, di
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5377d2: movsx eax, si
        if (!R.cL) { pc = 0x5377e8; continue; } // 5377d5: jge 0x5377e8
        pc = 0x5377d7; continue;
      case 0x5377d7:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377d7: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5377d9: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5377da: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377dc: sub eax, edx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5377de: lea eax, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5377e1: add ecx, eax
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 5377e3: lea ecx, [ecx + eax*4]
        pc = 0x5377f4; continue; // 5377e6: jmp 0x5377f4
      case 0x5377e8:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377e8: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 5377ea: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5377eb: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5377ed: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5377ef: shl eax, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5377f2: add ecx, eax
        pc = 0x5377f4; continue;
      case 0x5377f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5377f4: mov al, byte ptr [esp + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5377f8: inc al
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5377fa: mov byte ptr [esp + 0x1b], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5377fe: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 537801: lea eax, [eax + eax*2]
        R.sub(R.m.u16(((R.eax + 0xae2044) | 0) >>> 0), 0xff81, 16); // 537804: cmp word ptr [eax + 0xae2044], -0x7f
        if (!R.zf) { pc = 0x537779; continue; } // 53780c: jne 0x537779
        pc = 0x537812; continue;
      case 0x537812:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x40) | 0) >>> 0), 32); // 537812: cmp ecx, dword ptr [esp + 0x40]
        if (R.cL) { pc = 0x537820; continue; } // 537816: jl 0x537820
        pc = 0x537818; continue;
      case 0x537818:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 537818: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53781c: test eax, eax
        if (!R.zf) { pc = 0x537828; continue; } // 53781e: jne 0x537828
        pc = 0x537820; continue;
      case 0x537820:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 537820: mov dword ptr [esp + 0x24], ebx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 537824: mov dword ptr [esp + 0x40], ecx
        pc = 0x537828; continue;
      case 0x537828:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 537828: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 53782c: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 53782d: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x537675; continue; } // 537831: jne 0x537675
        pc = 0x537837; continue;
      case 0x537837:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 537837: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53783b: test eax, eax
        if (R.zf) { pc = 0x537ae7; continue; } // 53783d: je 0x537ae7
        pc = 0x537843; continue;
      case 0x537843:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537843: mov ecx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 537847: mov esi, dword ptr [esp + 0x24]
        R.push(0x0); // 53784b: push 0
        R.push(0x0); // 53784d: push 0
        R.eax = (((R.esp + 0x298) | 0)) | 0; // 53784f: lea eax, [esp + 0x298]
        R.push(0x0); // 537856: push 0
        R.push((R.eax >>> 0)); // 537858: push eax
        R.push((R.ecx >>> 0)); // 537859: push ecx
        R.push((R.esi >>> 0)); // 53785a: push esi
        R.call(0x53a610, { n: 6, thisEcx: false, calleeClean: false }); // 53785b: call 0x53a610
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 537860: mov edx, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 537864: add esp, 0x18
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537867: mov di, word ptr [edx + 5]
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 53786b: cmp di, 1
        if (R.cL) { pc = 0x537878; continue; } // 53786f: jl 0x537878
        pc = 0x537871; continue;
      case 0x537871:
        R.sub(((R.edi >>> 0) & 0xffff), 0xc8, 16); // 537871: cmp di, 0xc8
        if (R.cLE) { pc = 0x537885; continue; } // 537876: jle 0x537885
        pc = 0x537878; continue;
      case 0x537878:
        R.push(0x64); // 537878: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53787a: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 53787f: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537881: add esp, 4
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 537884: inc edi
        pc = 0x537885; continue;
      case 0x537885:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537885: mov si, word ptr [esi + 5]
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 537889: cmp si, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 53788d: mov dword ptr [esp + 0x20], esi
        if (R.cL) { pc = 0x53789a; continue; } // 537891: jl 0x53789a
        pc = 0x537893; continue;
      case 0x537893:
        R.sub(((R.esi >>> 0) & 0xffff), 0xc8, 16); // 537893: cmp si, 0xc8
        if (R.cLE) { pc = 0x53789e; continue; } // 537898: jle 0x53789e
        pc = 0x53789a; continue;
      case 0x53789a:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 53789a: mov dword ptr [esp + 0x20], edi
        pc = 0x53789e; continue;
      case 0x53789e:
        R.ebp = (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 53789e: movsx ebp, byte ptr [esp + 0x37]
        R.esi = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5378a3: lea esi, [ebp + ebp*2]
        R.sub(R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0), 0xff81, 16); // 5378a7: cmp word ptr [esp + esi + 0x54], -0x7f
        R.eax = (((R.esp + R.esi + 0x54) | 0)) | 0; // 5378ad: lea eax, [esp + esi + 0x54]
        if (R.zf) { pc = 0x537ad3; continue; } // 5378b1: je 0x537ad3
        pc = 0x5378b7; continue;
      case 0x5378b7:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x1, 16); // 5378b7: cmp word ptr [eax], 1
        if (R.cL) { pc = 0x53791d; continue; } // 5378bb: jl 0x53791d
        pc = 0x5378bd; continue;
      case 0x5378bd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5378bd: mov ax, word ptr [esp + esi + 0x54]
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 5378c2: cmp ax, 0x14
        if (!R.cLE) { pc = 0x53791d; continue; } // 5378c6: jg 0x53791d
        pc = 0x5378c8; continue;
      case 0x5378c8:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0xf, 16); // 5378c8: cmp word ptr [esp + 0x54], 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5378ce: mov cl, byte ptr [esp + esi + 0x56]
        if (R.cL) { pc = 0x5378f6; continue; } // 5378d2: jl 0x5378f6
        pc = 0x5378d4; continue;
      case 0x5378d4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5378d4: cmp cl, 2
        if (!R.zf) { pc = 0x537abf; continue; } // 5378d7: jne 0x537abf
        pc = 0x5378dd; continue;
      case 0x5378dd:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5378dd: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 5378e0: add eax, -0xa
        R.sub((R.eax >>> 0), 0x1, 32); // 5378e3: cmp eax, 1
        if (!R.cL) { pc = 0x5378ed; continue; } // 5378e6: jge 0x5378ed
        pc = 0x5378e8; continue;
      case 0x5378e8:
        R.eax = (0x1) | 0; // 5378e8: mov eax, 1
        pc = 0x5378ed; continue;
      case 0x5378ed:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5378ed: movsx ax, al
        pc = 0x537aba; continue; // 5378f1: jmp 0x537aba
      case 0x5378f6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5378f6: cmp cl, 1
        if (!R.zf) { pc = 0x537abf; continue; } // 5378f9: jne 0x537abf
        pc = 0x5378ff; continue;
      case 0x5378ff:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5378ff: movsx eax, ax
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 537902: add eax, -0xa
        R.sub((R.eax >>> 0), 0x1, 32); // 537905: cmp eax, 1
        if (!R.cL) { pc = 0x53790f; continue; } // 537908: jge 0x53790f
        pc = 0x53790a; continue;
      case 0x53790a:
        R.eax = (0x1) | 0; // 53790a: mov eax, 1
        pc = 0x53790f; continue;
      case 0x53790f:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53790f: movsx cx, al
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537913: mov word ptr [esp + esi + 0x54], cx
        pc = 0x537abf; continue; // 537918: jmp 0x537abf
      case 0x53791d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi + 0x290) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 53791d: mov ax, word ptr [esp + esi + 0x290]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 537925: test ax, ax
        if (R.cLE) { pc = 0x5379d2; continue; } // 537928: jle 0x5379d2
        pc = 0x53792e; continue;
      case 0x53792e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x15, 16); // 53792e: cmp ax, 0x15
        if (!R.cL) { pc = 0x5379d2; continue; } // 537932: jge 0x5379d2
        pc = 0x537938; continue;
      case 0x537938:
        R.edx = (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) << 24 >> 24)) | 0; // 537938: movsx edx, byte ptr [esp + 0x3f]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 53793d: cmp ebp, edx
        if (!R.cL) { pc = 0x537969; continue; } // 53793f: jge 0x537969
        pc = 0x537941; continue;
      case 0x537941:
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 537941: movsx eax, word ptr [esp + 0x20]
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537946: movsx ecx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 537949: sub ecx, eax
        R.eax = (0x66666667) | 0; // 53794b: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 537950: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 537952: sar edx, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x290) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537955: mov al, byte ptr [esp + esi + 0x290]
        R.ecx = ((R.edx >>> 0)) | 0; // 53795c: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 53795e: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 537961: add edx, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 537963: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537965: add bl, al
        pc = 0x537994; continue; // 537967: jmp 0x537994
      case 0x537969:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x290) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537969: mov bl, byte ptr [esp + esi + 0x290]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 537970: cmp bl, 5
        if (!R.cLE) { pc = 0x537983; continue; } // 537973: jg 0x537983
        pc = 0x537975; continue;
      case 0x537975:
        R.push(0x5); // 537975: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537977: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53797c: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53797f: add bl, al
        pc = 0x537994; continue; // 537981: jmp 0x537994
      case 0x537983:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 537983: cmp bl, 0xf
        if (R.cL) { pc = 0x537994; continue; } // 537986: jl 0x537994
        pc = 0x537988; continue;
      case 0x537988:
        R.push(0x4); // 537988: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53798a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53798f: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537992: sub bl, al
        pc = 0x537994; continue;
      case 0x537994:
        R.push(0x6); // 537994: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537996: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 53799b: sub al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53799d: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5379a0: add bl, al
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5379a2: cmp bl, 1
        if (!R.cL) { pc = 0x5379b9; continue; } // 5379a5: jge 0x5379b9
        pc = 0x5379a7; continue;
      case 0x5379a7:
        R.push(0x8); // 5379a7: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5379a9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5379ae: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5379b1: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5379b3: movsx dx, al
        pc = 0x537a2a; continue; // 5379b7: jmp 0x537a2a
      case 0x5379b9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 5379b9: cmp bl, 0x14
        if (R.cLE) { pc = 0x5379c7; continue; } // 5379bc: jle 0x5379c7
        pc = 0x5379be; continue;
      case 0x5379be:
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, 0x14); // 5379be: mov word ptr [esp + esi + 0x54], 0x14
        pc = 0x537a2f; continue; // 5379c5: jmp 0x537a2f
      case 0x5379c7:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5379c7: movsx ax, bl
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5379cb: mov word ptr [esp + esi + 0x54], ax
        pc = 0x537a2f; continue; // 5379d0: jmp 0x537a2f
      case 0x5379d2:
        R.push(0xb); // 5379d2: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5379d4: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5379d9: mov edx, dword ptr [esp + 0x3c]
        R.ecx = ((R.eax >>> 0)) | 0; // 5379dd: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5379df: mov eax, 0x66666667
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5379e4: add esp, 4
        R.edx = (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 5379e7: movsx edx, word ptr [edx + 5]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5379eb: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5379ed: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5379f0: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5379f2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5379f5: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5379f7: sub dl, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5379fa: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5379fc: cmp cl, 1
        if (!R.cL) { pc = 0x537a18; continue; } // 5379ff: jge 0x537a18
        pc = 0x537a01; continue;
      case 0x537a01:
        R.push(0x8); // 537a01: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537a03: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537a08: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 537a0b: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537a0d: movsx cx, al
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537a11: mov word ptr [esp + esi + 0x54], cx
        pc = 0x537a2f; continue; // 537a16: jmp 0x537a2f
      case 0x537a18:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 537a18: cmp cl, 0x14
        if (R.cLE) { pc = 0x537a26; continue; } // 537a1b: jle 0x537a26
        pc = 0x537a1d; continue;
      case 0x537a1d:
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, 0x14); // 537a1d: mov word ptr [esp + esi + 0x54], 0x14
        pc = 0x537a2f; continue; // 537a24: jmp 0x537a2f
      case 0x537a26:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537a26: movsx dx, cl
        pc = 0x537a2a; continue;
      case 0x537a2a:
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537a2a: mov word ptr [esp + esi + 0x54], dx
        pc = 0x537a2f; continue;
      case 0x537a2f:
        R.sub((R.esi >>> 0), 0x9c, 32); // 537a2f: cmp esi, 0x9c
        if (R.zf) { pc = 0x537a72; continue; } // 537a35: je 0x537a72
        pc = 0x537a37; continue;
      case 0x537a37:
        R.sub((R.esi >>> 0), 0x9f, 32); // 537a37: cmp esi, 0x9f
        if (R.zf) { pc = 0x537a72; continue; } // 537a3d: je 0x537a72
        pc = 0x537a3f; continue;
      case 0x537a3f:
        R.sub((R.esi >>> 0), 0x6c, 32); // 537a3f: cmp esi, 0x6c
        if (R.zf) { pc = 0x537a4e; continue; } // 537a42: je 0x537a4e
        pc = 0x537a44; continue;
      case 0x537a44:
        R.sub((R.esi >>> 0), 0x6f, 32); // 537a44: cmp esi, 0x6f
        if (R.zf) { pc = 0x537a4e; continue; } // 537a47: je 0x537a4e
        pc = 0x537a49; continue;
      case 0x537a49:
        R.sub((R.esi >>> 0), 0x78, 32); // 537a49: cmp esi, 0x78
        if (!R.zf) { pc = 0x537a99; continue; } // 537a4c: jne 0x537a99
        pc = 0x537a4e; continue;
      case 0x537a4e:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x16, 8); // 537a4e: cmp byte ptr [esp + 0x13], 0x16
        if (!R.cL) { pc = 0x537a99; continue; } // 537a53: jge 0x537a99
        pc = 0x537a55; continue;
      case 0x537a55:
        R.sub(R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0), 0xf, 16); // 537a55: cmp word ptr [esp + esi + 0x54], 0xf
        if (R.cLE) { pc = 0x537a99; continue; } // 537a5b: jle 0x537a99
        pc = 0x537a5d; continue;
      case 0x537a5d:
        R.push(0x5); // 537a5d: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537a5f: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537a64: movsx ax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537a68: add esp, 4
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, R.sub(R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 537a6b: sub word ptr [esp + esi + 0x54], ax
        pc = 0x537a99; continue; // 537a70: jmp 0x537a99
      case 0x537a72:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537a72: mov ax, word ptr [esp + esi + 0x54]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc, 16); // 537a77: cmp ax, 0xc
        if (!R.cL) { pc = 0x537a99; continue; } // 537a7b: jge 0x537a99
        pc = 0x537a7d; continue;
      case 0x537a7d:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537a7d: movsx ecx, ax
        R.edx = (0xd) | 0; // 537a80: mov edx, 0xd
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 537a85: sub edx, ecx
        R.push((R.edx >>> 0)); // 537a87: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537a88: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537a8d: movsx ax, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537a91: add esp, 4
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, R.add(R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 537a94: add word ptr [esp + esi + 0x54], ax
        pc = 0x537a99; continue;
      case 0x537a99:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0xf, 16); // 537a99: cmp word ptr [esp + 0x54], 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537a9f: mov al, byte ptr [esp + esi + 0x56]
        if (R.cL) { pc = 0x537aab; continue; } // 537aa3: jl 0x537aab
        pc = 0x537aa5; continue;
      case 0x537aa5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 537aa5: cmp al, 2
        if (!R.zf) { pc = 0x537abf; continue; } // 537aa7: jne 0x537abf
        pc = 0x537aa9; continue;
      case 0x537aa9:
        pc = 0x537aaf; continue; // 537aa9: jmp 0x537aaf
      case 0x537aab:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 537aab: cmp al, 1
        if (!R.zf) { pc = 0x537abf; continue; } // 537aad: jne 0x537abf
        pc = 0x537aaf; continue;
      case 0x537aaf:
        R.push(0xa); // 537aaf: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537ab1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537ab6: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 537ab9: inc eax
        pc = 0x537aba; continue;
      case 0x537aba:
        R.m.w16(((R.esp + R.esi + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537aba: mov word ptr [esp + esi + 0x54], ax
        pc = 0x537abf; continue;
      case 0x537abf:
        R.esi = (R.add((R.esi >>> 0), 0x3, 32)) | 0; // 537abf: add esi, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 537ac2: inc ebp
        R.sub(R.m.u16(((R.esp + R.esi + 0x54) | 0) >>> 0), 0xff81, 16); // 537ac3: cmp word ptr [esp + esi + 0x54], -0x7f
        R.eax = (((R.esp + R.esi + 0x54) | 0)) | 0; // 537ac9: lea eax, [esp + esi + 0x54]
        if (!R.zf) { pc = 0x5378b7; continue; } // 537acd: jne 0x5378b7
        pc = 0x537ad3; continue;
      case 0x537ad3:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537ad3: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 537ad7: mov eax, dword ptr [esp + 0x38]
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 537adb: lea ecx, [esp + 0x54]
        R.push((R.ecx >>> 0)); // 537adf: push ecx
        R.push((R.edx >>> 0)); // 537ae0: push edx
        R.push((R.eax >>> 0)); // 537ae1: push eax
        pc = 0x537ba4; continue; // 537ae2: jmp 0x537ba4
      case 0x537ae7:
        R.eax = (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 537ae7: movsx eax, byte ptr [esp + 0x37]
        R.ecx = (((R.esp + R.eax + 0x54) | 0)) | 0; // 537aec: lea ecx, [esp + eax + 0x54]
        R.sub(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 0xff81, 16); // 537af0: cmp word ptr [ecx + eax*2], -0x7f
        R.esi = (((R.ecx + R.eax * 2) | 0)) | 0; // 537af5: lea esi, [ecx + eax*2]
        if (R.zf) { pc = 0x537b95; continue; } // 537af8: je 0x537b95
        pc = 0x537afe; continue;
      case 0x537afe:
        R.edi = (0xf) | 0; // 537afe: mov edi, 0xf
        pc = 0x537b03; continue;
      case 0x537b03:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x1, 16); // 537b03: cmp word ptr [esi], 1
        if (R.cL) { pc = 0x537b0f; continue; } // 537b07: jl 0x537b0f
        pc = 0x537b09; continue;
      case 0x537b09:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x14, 16); // 537b09: cmp word ptr [esi], 0x14
        if (R.cLE) { pc = 0x537b88; continue; } // 537b0d: jle 0x537b88
        pc = 0x537b0f; continue;
      case 0x537b0f:
        R.push(0x7); // 537b0f: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537b11: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 537b16: mov edx, dword ptr [esp + 0x3c]
        R.ecx = ((R.eax >>> 0)) | 0; // 537b1a: mov ecx, eax
        R.eax = (0x66666667) | 0; // 537b1c: mov eax, 0x66666667
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537b21: add esp, 4
        R.edx = (((R.m.u16(((R.edx + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 537b24: movsx edx, word ptr [edx + 5]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 537b28: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 537b2a: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 537b2d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 537b2f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 537b32: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 537b34: sub dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537b37: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 537b39: cmp cl, 1
        if (!R.cL) { pc = 0x537b53; continue; } // 537b3c: jge 0x537b53
        pc = 0x537b3e; continue;
      case 0x537b3e:
        R.push(0x8); // 537b3e: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537b40: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537b45: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 537b48: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537b4a: movsx cx, al
        R.m.w16(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537b4e: mov word ptr [esi], cx
        pc = 0x537b66; continue; // 537b51: jmp 0x537b66
      case 0x537b53:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 537b53: cmp cl, 0x14
        if (R.cLE) { pc = 0x537b5f; continue; } // 537b56: jle 0x537b5f
        pc = 0x537b58; continue;
      case 0x537b58:
        R.m.w16(((R.esi) | 0) >>> 0, 0x14); // 537b58: mov word ptr [esi], 0x14
        pc = 0x537b66; continue; // 537b5d: jmp 0x537b66
      case 0x537b5f:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537b5f: movsx dx, cl
        R.m.w16(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537b63: mov word ptr [esi], dx
        pc = 0x537b66; continue;
      case 0x537b66:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 537b66: cmp word ptr [esp + 0x54], di
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537b6b: mov al, byte ptr [esi + 2]
        if (R.cL) { pc = 0x537b76; continue; } // 537b6e: jl 0x537b76
        pc = 0x537b70; continue;
      case 0x537b70:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 537b70: cmp al, 2
        if (!R.zf) { pc = 0x537b88; continue; } // 537b72: jne 0x537b88
        pc = 0x537b74; continue;
      case 0x537b74:
        pc = 0x537b7a; continue; // 537b74: jmp 0x537b7a
      case 0x537b76:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 537b76: cmp al, 1
        if (!R.zf) { pc = 0x537b88; continue; } // 537b78: jne 0x537b88
        pc = 0x537b7a; continue;
      case 0x537b7a:
        R.push(0x5); // 537b7a: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537b7c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537b81: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 537b84: inc eax
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537b85: mov word ptr [esi], ax
        pc = 0x537b88; continue;
      case 0x537b88:
        R.esi = (R.add((R.esi >>> 0), 0x3, 32)) | 0; // 537b88: add esi, 3
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0xff81, 16); // 537b8b: cmp word ptr [esi], -0x7f
        if (!R.zf) { pc = 0x537b03; continue; } // 537b8f: jne 0x537b03
        pc = 0x537b95; continue;
      case 0x537b95:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537b95: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 537b99: mov edx, dword ptr [esp + 0x38]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 537b9d: lea eax, [esp + 0x54]
        R.push((R.eax >>> 0)); // 537ba1: push eax
        R.push((R.ecx >>> 0)); // 537ba2: push ecx
        R.push((R.edx >>> 0)); // 537ba3: push edx
        pc = 0x537ba4; continue;
      case 0x537ba4:
        R.call(0x53aa10, { n: 3, thisEcx: false, calleeClean: false }); // 537ba4: call 0x53aa10
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 537ba9: mov esi, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 537bad: add esp, 0xc
        R.sub(R.m.u8(((R.esi + 0xf) | 0) >>> 0), 0x14, 8); // 537bb0: cmp byte ptr [esi + 0xf], 0x14
        if (!R.zf) { pc = 0x537d55; continue; } // 537bb4: jne 0x537d55
        pc = 0x537bba; continue;
      case 0x537bba:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x8, 8); // 537bba: cmp byte ptr [esi + 0x2e], 8
        if (!R.cL) { pc = 0x537d55; continue; } // 537bbe: jge 0x537d55
        pc = 0x537bc4; continue;
      case 0x537bc4:
        R.push(0x6); // 537bc4: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537bc6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537bcb: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 537bce: add al, 5
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 537bd0: mov byte ptr [esi + 0x2e], al
        pc = 0x537d55; continue; // 537bd3: jmp 0x537d55
      case 0x537bd8:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 537bd8: cmp ebp, ebx
        if (!R.zf) { pc = 0x537c47; continue; } // 537bda: jne 0x537c47
        pc = 0x537bdc; continue;
      case 0x537bdc:
        R.eax = (((R.esp + 0x450) | 0)) | 0; // 537bdc: lea eax, [esp + 0x450]
        R.ecx = (((R.esp + 0x550) | 0)) | 0; // 537be3: lea ecx, [esp + 0x550]
        R.push((R.eax >>> 0)); // 537bea: push eax
        R.push((R.ecx >>> 0)); // 537beb: push ecx
        R.push((R.ebx >>> 0)); // 537bec: push ebx
        R.push((R.ebx >>> 0)); // 537bed: push ebx
        R.push(0x9b5ac8); // 537bee: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 537bf3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 537bf8: add esp, 0x14
        R.edx = (((R.esp + 0x450) | 0)) | 0; // 537bfb: lea edx, [esp + 0x450]
        R.eax = (((R.esp + 0x550) | 0)) | 0; // 537c02: lea eax, [esp + 0x550]
        R.push(0x312e); // 537c09: push 0x312e
        R.push((R.edx >>> 0)); // 537c0e: push edx
        R.push((R.eax >>> 0)); // 537c0f: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 537c10: call 0x90d130
        R.push((R.eax >>> 0)); // 537c15: push eax
        R.push(0x9870e8); // 537c16: push 0x9870e8
        R.push(0xae24d0); // 537c1b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 537c20: call 0x944c9f
        R.push((R.ebx >>> 0)); // 537c25: push ebx
        R.push(0xae24d0); // 537c26: push 0xae24d0
        R.push(0x9870e0); // 537c2b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 537c30: call 0x5e8290
        R.edi = (R.m.u32(((R.esp + 0xe78) | 0) >>> 0)) | 0; // 537c35: mov edi, dword ptr [esp + 0xe78]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 537c3c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 537c3f: mov dword ptr [0xb67a34], ebx
        pc = 0x537c79; continue; // 537c45: jmp 0x537c79
      case 0x537c47:
        R.edi = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 537c47: mov edi, dword ptr [esp + 0xe54]
        R.esi = (((R.ebp + 0x10) | 0)) | 0; // 537c4e: lea esi, [ebp + 0x10]
        R.ecx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 537c51: movsx ecx, word ptr [esi]
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 537c54: movsx edx, word ptr [edi]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 537c57: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 537c59: test ecx, ecx
        if (R.cLE) { pc = 0x537c69; continue; } // 537c5b: jle 0x537c69
        pc = 0x537c5d; continue;
      case 0x537c5d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537c5d: mov cl, byte ptr [ebp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537c60: mov al, byte ptr [edi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537c63: sub al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 537c65: dec al
        pc = 0x537c71; continue; // 537c67: jmp 0x537c71
      case 0x537c69:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537c69: mov dl, byte ptr [ebp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537c6c: mov al, byte ptr [edi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537c6f: sub al, dl
        pc = 0x537c71; continue;
      case 0x537c71:
        R.sub(((R.eax >>> 0) & 0xff), 0x1d, 8); // 537c71: cmp al, 0x1d
        if (R.cL) { pc = 0x537c79; continue; } // 537c73: jl 0x537c79
        pc = 0x537c75; continue;
      case 0x537c75:
        R.sub(((R.eax >>> 0) & 0xff), 0x4b, 8); // 537c75: cmp al, 0x4b
        if (R.cLE) { pc = 0x537cc3; continue; } // 537c77: jle 0x537cc3
        pc = 0x537c79; continue;
      case 0x537c79:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537c79: mov ax, word ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xffff), 0x76c, 16); // 537c7d: cmp ax, 0x76c
        if (R.cLE) { pc = 0x537c90; continue; } // 537c81: jle 0x537c90
        pc = 0x537c83; continue;
      case 0x537c83:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7af, 16); // 537c83: cmp ax, 0x7af
        if (!R.cL) { pc = 0x537c90; continue; } // 537c87: jge 0x537c90
        pc = 0x537c89; continue;
      case 0x537c89:
        R.esi = (((R.ebp + 0x10) | 0)) | 0; // 537c89: lea esi, [ebp + 0x10]
        R.push(0xffffffff); // 537c8c: push -1
        pc = 0x537ca4; continue; // 537c8e: jmp 0x537ca4
      case 0x537c90:
        R.push(0xffffffff); // 537c90: push -1
        R.push(0x1a); // 537c92: push 0x1a
        R.esi = (((R.ebp + 0x10) | 0)) | 0; // 537c94: lea esi, [ebp + 0x10]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537c97: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537c9c: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x794, 32)) | 0; // 537c9f: add eax, 0x794
        pc = 0x537ca4; continue;
      case 0x537ca4:
        R.push((R.eax >>> 0)); // 537ca4: push eax
        R.push(0xb); // 537ca5: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537ca7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537cac: add esp, 4
        R.push((R.eax >>> 0)); // 537caf: push eax
        R.push(0x1b); // 537cb0: push 0x1b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537cb2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537cb7: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 537cba: inc eax
        R.ecx = ((R.esi >>> 0)) | 0; // 537cbb: mov ecx, esi
        R.push((R.eax >>> 0)); // 537cbd: push eax
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 537cbe: call 0x54a130
        pc = 0x537cc3; continue;
      case 0x537cc3:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 537cc3: cmp ebp, ebx
        if (!R.zf) { pc = 0x537d2d; continue; } // 537cc5: jne 0x537d2d
        pc = 0x537cc7; continue;
      case 0x537cc7:
        R.eax = (((R.esp + 0x750) | 0)) | 0; // 537cc7: lea eax, [esp + 0x750]
        R.ecx = (((R.esp + 0x950) | 0)) | 0; // 537cce: lea ecx, [esp + 0x950]
        R.push((R.eax >>> 0)); // 537cd5: push eax
        R.push((R.ecx >>> 0)); // 537cd6: push ecx
        R.push((R.ebx >>> 0)); // 537cd7: push ebx
        R.push((R.ebx >>> 0)); // 537cd8: push ebx
        R.push(0x9b5ac8); // 537cd9: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 537cde: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 537ce3: add esp, 0x14
        R.edx = (((R.esp + 0x750) | 0)) | 0; // 537ce6: lea edx, [esp + 0x750]
        R.eax = (((R.esp + 0x950) | 0)) | 0; // 537ced: lea eax, [esp + 0x950]
        R.push(0x312e); // 537cf4: push 0x312e
        R.push((R.edx >>> 0)); // 537cf9: push edx
        R.push((R.eax >>> 0)); // 537cfa: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 537cfb: call 0x90d130
        R.push((R.eax >>> 0)); // 537d00: push eax
        R.push(0x9870e8); // 537d01: push 0x9870e8
        R.push(0xae24d0); // 537d06: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 537d0b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 537d10: push ebx
        R.push(0xae24d0); // 537d11: push 0xae24d0
        R.push(0x9870e0); // 537d16: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 537d1b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 537d20: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 537d23: mov dword ptr [0xb67a34], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 537d29: or al, 0xff
        pc = 0x537d4d; continue; // 537d2b: jmp 0x537d4d
      case 0x537d2d:
        R.ecx = (((R.m.u16(((R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 537d2d: movsx ecx, word ptr [esi]
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 537d30: movsx edx, word ptr [edi]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 537d33: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 537d35: test ecx, ecx
        if (R.cLE) { pc = 0x537d45; continue; } // 537d37: jle 0x537d45
        pc = 0x537d39; continue;
      case 0x537d39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537d39: mov cl, byte ptr [ebp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537d3c: mov al, byte ptr [edi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537d3f: sub al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 537d41: dec al
        pc = 0x537d4d; continue; // 537d43: jmp 0x537d4d
      case 0x537d45:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537d45: mov dl, byte ptr [ebp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 537d48: mov al, byte ptr [edi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 537d4b: sub al, dl
        pc = 0x537d4d; continue;
      case 0x537d4d:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 537d4d: movsx ax, al
        R.m.w16(((R.ebp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537d51: mov word ptr [ebp + 0x18], ax
        pc = 0x537d55; continue;
      case 0x537d55:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537d55: mov ecx, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 537d59: mov esi, dword ptr [ecx + 0x69]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 537d5c: test esi, esi
        if (R.zf) { pc = 0x5388cf; continue; } // 537d5e: je 0x5388cf
        pc = 0x537d64; continue;
      case 0x537d64:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537d64: mov ax, word ptr [esi + 0xc]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537d68: mov di, word ptr [esi + 0xa]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537d6c: mov bp, word ptr [esi + 8]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(50); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 537d70: imul ax, ax, 0x32
        { const p = BigInt(((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(50); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = ((R.edi & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 537d74: imul di, di, 0x32
        { const p = BigInt(((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(50); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = ((R.ebp & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 537d78: imul bp, bp, 0x32
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 537d7c: test ax, ax
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537d7f: mov word ptr [esi + 0xa], di
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537d83: mov word ptr [esi + 0xc], ax
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 537d87: mov word ptr [esi + 8], bp
        if (R.cLE) { pc = 0x537d93; continue; } // 537d8b: jle 0x537d93
        pc = 0x537d8d; continue;
      case 0x537d8d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 537d8d: cmp ax, 0x2710
        if (R.cLE) { pc = 0x537df4; continue; } // 537d91: jle 0x537df4
        pc = 0x537d93; continue;
      case 0x537d93:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537d93: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 537d97: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537d9a: test eax, eax
        if (R.zf) { pc = 0x537dc7; continue; } // 537d9c: je 0x537dc7
        pc = 0x537d9e; continue;
      case 0x537d9e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537d9e: mov ax, word ptr [eax + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 537da5: cmp ax, 0x1676
        if (R.cLE) { pc = 0x537dc7; continue; } // 537da9: jle 0x537dc7
        pc = 0x537dab; continue;
      case 0x537dab:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537dab: movsx edx, ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 537dae: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 537db2: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.35; // 537db6: fmul qword ptr [0x969510]
        R.ftol(); // 537dbc: call 0x945640
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537dc1: mov word ptr [esi + 0xc], ax
        pc = 0x537df4; continue; // 537dc5: jmp 0x537df4
      case 0x537dc7:
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 537dc7: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537dca: test eax, eax
        if (R.zf) { pc = 0x537dee; continue; } // 537dcc: je 0x537dee
        pc = 0x537dce; continue;
      case 0x537dce:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537dce: movsx eax, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 537dd5: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 537dd9: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.5; // 537ddd: fmul qword ptr [0x968968]
        R.ftol(); // 537de3: call 0x945640
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537de8: mov word ptr [esi + 0xc], ax
        pc = 0x537df4; continue; // 537dec: jmp 0x537df4
      case 0x537dee:
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, 0x1); // 537dee: mov word ptr [esi + 0xc], 1
        pc = 0x537df4; continue;
      case 0x537df4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537df4: mov ax, word ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 537df8: cmp ax, 1
        if (!R.cL) { pc = 0x537e05; continue; } // 537dfc: jge 0x537e05
        pc = 0x537dfe; continue;
      case 0x537dfe:
        R.ebx = (0x1) | 0; // 537dfe: mov ebx, 1
        pc = 0x537e13; continue; // 537e03: jmp 0x537e13
      case 0x537e05:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 537e05: cmp ax, 0x2710
        R.ebx = (0x2710) | 0; // 537e09: mov ebx, 0x2710
        if (!R.cLE) { pc = 0x537e13; continue; } // 537e0e: jg 0x537e13
        pc = 0x537e10; continue;
      case 0x537e10:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537e10: movsx ebx, ax
        pc = 0x537e13; continue;
      case 0x537e13:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 537e13: test di, di
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 537e16: mov word ptr [esi + 0xc], bx
        if (R.cLE) { pc = 0x537e23; continue; } // 537e1a: jle 0x537e23
        pc = 0x537e1c; continue;
      case 0x537e1c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2710, 16); // 537e1c: cmp di, 0x2710
        if (R.cLE) { pc = 0x537e8c; continue; } // 537e21: jle 0x537e8c
        pc = 0x537e23; continue;
      case 0x537e23:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 537e23: test bp, bp
        if (R.cLE) { pc = 0x537e35; continue; } // 537e26: jle 0x537e35
        pc = 0x537e28; continue;
      case 0x537e28:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2710, 16); // 537e28: cmp bp, 0x2710
        if (!R.cLE) { pc = 0x537e35; continue; } // 537e2d: jg 0x537e35
        pc = 0x537e2f; continue;
      case 0x537e2f:
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 537e2f: mov word ptr [esi + 0xa], bp
        pc = 0x537e8c; continue; // 537e33: jmp 0x537e8c
      case 0x537e35:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 537e35: test bx, bx
        if (R.cLE) { pc = 0x537e47; continue; } // 537e38: jle 0x537e47
        pc = 0x537e3a; continue;
      case 0x537e3a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2710, 16); // 537e3a: cmp bx, 0x2710
        if (!R.cLE) { pc = 0x537e47; continue; } // 537e3f: jg 0x537e47
        pc = 0x537e41; continue;
      case 0x537e41:
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 537e41: mov word ptr [esi + 0xa], bx
        pc = 0x537e8c; continue; // 537e45: jmp 0x537e8c
      case 0x537e47:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537e47: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 537e4b: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537e4e: test eax, eax
        if (R.zf) { pc = 0x537e5f; continue; } // 537e50: je 0x537e5f
        pc = 0x537e52; continue;
      case 0x537e52:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537e52: mov cx, word ptr [eax + 0x80]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 537e59: mov word ptr [esi + 0xa], cx
        pc = 0x537e8c; continue; // 537e5d: jmp 0x537e8c
      case 0x537e5f:
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 537e5f: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537e62: test eax, eax
        if (R.zf) { pc = 0x537e86; continue; } // 537e64: je 0x537e86
        pc = 0x537e66; continue;
      case 0x537e66:
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537e66: movsx edx, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 537e6d: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 537e71: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.2; // 537e75: fmul qword ptr [0x968978]
        R.ftol(); // 537e7b: call 0x945640
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537e80: mov word ptr [esi + 0xa], ax
        pc = 0x537e8c; continue; // 537e84: jmp 0x537e8c
      case 0x537e86:
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, 0x1); // 537e86: mov word ptr [esi + 0xa], 1
        pc = 0x537e8c; continue;
      case 0x537e8c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537e8c: mov ax, word ptr [esi + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 537e90: cmp ax, 1
        if (!R.cL) { pc = 0x537e9d; continue; } // 537e94: jge 0x537e9d
        pc = 0x537e96; continue;
      case 0x537e96:
        R.edi = (0x1) | 0; // 537e96: mov edi, 1
        pc = 0x537eab; continue; // 537e9b: jmp 0x537eab
      case 0x537e9d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 537e9d: cmp ax, 0x2710
        R.edi = (0x2710) | 0; // 537ea1: mov edi, 0x2710
        if (!R.cLE) { pc = 0x537eab; continue; } // 537ea6: jg 0x537eab
        pc = 0x537ea8; continue;
      case 0x537ea8:
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537ea8: movsx edi, ax
        pc = 0x537eab; continue;
      case 0x537eab:
        R.logic(((R.ebp >>> 0) & 0xffff) & ((R.ebp >>> 0) & 0xffff), 16); // 537eab: test bp, bp
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537eae: mov word ptr [esi + 0xa], di
        if (R.cLE) { pc = 0x537ebb; continue; } // 537eb2: jle 0x537ebb
        pc = 0x537eb4; continue;
      case 0x537eb4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2710, 16); // 537eb4: cmp bp, 0x2710
        if (R.cLE) { pc = 0x537f37; continue; } // 537eb9: jle 0x537f37
        pc = 0x537ebb; continue;
      case 0x537ebb:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 537ebb: test di, di
        if (R.cLE) { pc = 0x537ecd; continue; } // 537ebe: jle 0x537ecd
        pc = 0x537ec0; continue;
      case 0x537ec0:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2710, 16); // 537ec0: cmp di, 0x2710
        if (!R.cLE) { pc = 0x537ecd; continue; } // 537ec5: jg 0x537ecd
        pc = 0x537ec7; continue;
      case 0x537ec7:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537ec7: mov word ptr [esi + 8], di
        pc = 0x537f37; continue; // 537ecb: jmp 0x537f37
      case 0x537ecd:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 537ecd: test bx, bx
        if (R.cLE) { pc = 0x537edf; continue; } // 537ed0: jle 0x537edf
        pc = 0x537ed2; continue;
      case 0x537ed2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2710, 16); // 537ed2: cmp bx, 0x2710
        if (!R.cLE) { pc = 0x537edf; continue; } // 537ed7: jg 0x537edf
        pc = 0x537ed9; continue;
      case 0x537ed9:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 537ed9: mov word ptr [esi + 8], bx
        pc = 0x537f37; continue; // 537edd: jmp 0x537f37
      case 0x537edf:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537edf: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 537ee3: mov eax, dword ptr [ecx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537ee6: test eax, eax
        if (R.zf) { pc = 0x537f0a; continue; } // 537ee8: je 0x537f0a
        pc = 0x537eea; continue;
      case 0x537eea:
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537eea: movsx eax, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 537ef1: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 537ef5: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.9; // 537ef9: fmul qword ptr [0x9689d8]
        R.ftol(); // 537eff: call 0x945640
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537f04: mov word ptr [esi + 8], ax
        pc = 0x537f37; continue; // 537f08: jmp 0x537f37
      case 0x537f0a:
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 537f0a: mov eax, dword ptr [ecx + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537f0d: test eax, eax
        if (R.zf) { pc = 0x537f31; continue; } // 537f0f: je 0x537f31
        pc = 0x537f11; continue;
      case 0x537f11:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537f11: movsx ecx, word ptr [eax + 0x80]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 537f18: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 537f1c: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 1.2; // 537f20: fmul qword ptr [0x968978]
        R.ftol(); // 537f26: call 0x945640
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537f2b: mov word ptr [esi + 8], ax
        pc = 0x537f37; continue; // 537f2f: jmp 0x537f37
      case 0x537f31:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, 0x1); // 537f31: mov word ptr [esi + 8], 1
        pc = 0x537f37; continue;
      case 0x537f37:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537f37: mov ax, word ptr [esi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 537f3b: cmp ax, 1
        if (!R.cL) { pc = 0x537f48; continue; } // 537f3f: jge 0x537f48
        pc = 0x537f41; continue;
      case 0x537f41:
        R.eax = (0x1) | 0; // 537f41: mov eax, 1
        pc = 0x537f58; continue; // 537f46: jmp 0x537f58
      case 0x537f48:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 537f48: cmp ax, 0x2710
        if (R.cLE) { pc = 0x537f55; continue; } // 537f4c: jle 0x537f55
        pc = 0x537f4e; continue;
      case 0x537f4e:
        R.eax = (0x2710) | 0; // 537f4e: mov eax, 0x2710
        pc = 0x537f58; continue; // 537f53: jmp 0x537f58
      case 0x537f55:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 537f55: movsx eax, ax
        pc = 0x537f58; continue;
      case 0x537f58:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 537f58: mov ebp, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537f5c: mov word ptr [esi + 8], ax
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 537f60: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537f63: test eax, eax
        if (R.zf) { pc = 0x537f71; continue; } // 537f65: je 0x537f71
        pc = 0x537f67; continue;
      case 0x537f67:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 537f67: mov edx, dword ptr [eax + 0x53]
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 537f6a: mov eax, dword ptr [ebp + 0x1a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 537f6d: cmp edx, eax
        if (!R.zf) { pc = 0x537f75; continue; } // 537f6f: jne 0x537f75
        pc = 0x537f71; continue;
      case 0x537f71:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 537f71: mov word ptr [esi + 8], di
        pc = 0x537f75; continue;
      case 0x537f75:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537f75: mov ax, word ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 537f79: test ax, ax
        if (R.cLE) { pc = 0x537f84; continue; } // 537f7c: jle 0x537f84
        pc = 0x537f7e; continue;
      case 0x537f7e:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 537f7e: cmp ax, 0xc8
        if (R.cLE) { pc = 0x537fdd; continue; } // 537f82: jle 0x537fdd
        pc = 0x537f84; continue;
      case 0x537f84:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 537f84: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537f87: test eax, eax
        if (R.zf) { pc = 0x537fa9; continue; } // 537f89: je 0x537fa9
        pc = 0x537f8b; continue;
      case 0x537f8b:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537f8b: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x51eb851f) | 0; // 537f92: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 537f97: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 537f99: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 537f9c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 537f9e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 537fa1: add edx, eax
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537fa3: mov word ptr [esi + 4], dx
        pc = 0x537fdd; continue; // 537fa7: jmp 0x537fdd
      case 0x537fa9:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 537fa9: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 537fac: test eax, eax
        if (R.zf) { pc = 0x537fce; continue; } // 537fae: je 0x537fce
        pc = 0x537fb0; continue;
      case 0x537fb0:
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 537fb0: movsx ecx, word ptr [eax + 0x80]
        R.eax = (0x51eb851f) | 0; // 537fb7: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 537fbc: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 537fbe: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 537fc1: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 537fc3: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 537fc6: add edx, ecx
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 537fc8: mov word ptr [esi + 4], dx
        pc = 0x537fdd; continue; // 537fcc: jmp 0x537fdd
      case 0x537fce:
        R.push(0x64); // 537fce: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537fd0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537fd5: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 537fd8: inc eax
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 537fd9: mov word ptr [esi + 4], ax
        pc = 0x537fdd; continue;
      case 0x537fdd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537fdd: mov ax, word ptr [esi + 6]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 537fe1: test ax, ax
        if (R.cLE) { pc = 0x537fec; continue; } // 537fe4: jle 0x537fec
        pc = 0x537fe6; continue;
      case 0x537fe6:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 537fe6: cmp ax, 0xc8
        if (R.cLE) { pc = 0x538009; continue; } // 537fea: jle 0x538009
        pc = 0x537fec; continue;
      case 0x537fec:
        R.push(0xc8); // 537fec: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 537ff1: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 537ff6: mov cx, word ptr [esi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 537ffa: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 537ffd: inc eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 537ffe: cmp cx, ax
        if (R.cLE) { pc = 0x538005; continue; } // 538001: jle 0x538005
        pc = 0x538003; continue;
      case 0x538003:
        R.eax = ((R.ecx >>> 0)) | 0; // 538003: mov eax, ecx
        pc = 0x538005; continue;
      case 0x538005:
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538005: mov word ptr [esi + 6], ax
        pc = 0x538009; continue;
      case 0x538009:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 538009: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53800c: test eax, eax
        if (R.zf) { pc = 0x538074; continue; } // 53800e: je 0x538074
        pc = 0x538010; continue;
      case 0x538010:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538010: mov cl, byte ptr [esi + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 538013: test cl, cl
        if (!R.zf) { pc = 0x538074; continue; } // 538015: jne 0x538074
        pc = 0x538017; continue;
      case 0x538017:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 538017: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2dc) | 0) >>> 0)) | 0; // 538019: mov ecx, dword ptr [0x9cf2dc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53801f: cmp eax, ecx
        if (R.zf) { pc = 0x53805a; continue; } // 538021: je 0x53805a
        pc = 0x538023; continue;
      case 0x538023:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 538023: cmp eax, dword ptr [0x9cf2e4]
        if (R.zf) { pc = 0x53805a; continue; } // 538029: je 0x53805a
        pc = 0x53802b; continue;
      case 0x53802b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf45c) | 0) >>> 0), 32); // 53802b: cmp eax, dword ptr [0x9cf45c]
        if (R.zf) { pc = 0x53805a; continue; } // 538031: je 0x53805a
        pc = 0x538033; continue;
      case 0x538033:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3e4) | 0) >>> 0), 32); // 538033: cmp eax, dword ptr [0x9cf3e4]
        if (R.zf) { pc = 0x53805a; continue; } // 538039: je 0x53805a
        pc = 0x53803b; continue;
      case 0x53803b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf510) | 0) >>> 0), 32); // 53803b: cmp eax, dword ptr [0x9cf510]
        if (R.zf) { pc = 0x53805a; continue; } // 538041: je 0x53805a
        pc = 0x538043; continue;
      case 0x538043:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf408) | 0) >>> 0), 32); // 538043: cmp eax, dword ptr [0x9cf408]
        if (R.zf) { pc = 0x53805a; continue; } // 538049: je 0x53805a
        pc = 0x53804b; continue;
      case 0x53804b:
        R.push(0x5); // 53804b: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53804d: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 538052: mov bl, 5
        R.push(0x7); // 538054: push 7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538056: sub bl, al
        pc = 0x538067; continue; // 538058: jmp 0x538067
      case 0x53805a:
        R.push(0xe); // 53805a: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53805c: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((0xd) & 0xff) << 0)) | 0; // 538061: mov bl, 0xd
        R.push(0x8); // 538063: push 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538065: sub bl, al
        pc = 0x538067; continue;
      case 0x538067:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538067: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53806c: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53806f: add bl, al
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 538071: mov byte ptr [esi + 0x13], bl
        pc = 0x538074; continue;
      case 0x538074:
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 538074: lea edx, [esp + 0x54]
        R.push(0x0); // 538078: push 0
        R.push((R.edx >>> 0)); // 53807a: push edx
        R.push((R.ebp >>> 0)); // 53807b: push ebp
        R.push((R.esi >>> 0)); // 53807c: push esi
        R.call(0x53a8b0, { n: 4, thisEcx: false, calleeClean: false }); // 53807d: call 0x53a8b0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 538082: add esp, 0x10
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0xff81, 16); // 538085: cmp word ptr [esp + 0x54], -0x7f
        if (R.zf) { pc = 0x53854e; continue; } // 53808b: je 0x53854e
        pc = 0x538091; continue;
      case 0x538091:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 538091: mov eax, dword ptr [esp + 0x54]
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 538095: lea ecx, [esp + 0x54]
        pc = 0x538099; continue;
      case 0x538099:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 538099: cmp ax, 1
        if (R.cL) { pc = 0x5380b8; continue; } // 53809d: jl 0x5380b8
        pc = 0x53809f; continue;
      case 0x53809f:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x14, 16); // 53809f: cmp word ptr [ecx], 0x14
        if (!R.cLE) { pc = 0x5380b8; continue; } // 5380a3: jg 0x5380b8
        pc = 0x5380a5; continue;
      case 0x5380a5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5380a5: mov ax, word ptr [ecx + 3]
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 5380a9: add ecx, 3
        R.sub(((R.eax >>> 0) & 0xffff), 0xff81, 16); // 5380ac: cmp ax, 0xff81
        if (R.zf) { pc = 0x53854e; continue; } // 5380b0: je 0x53854e
        pc = 0x5380b6; continue;
      case 0x5380b6:
        pc = 0x538099; continue; // 5380b6: jmp 0x538099
      case 0x5380b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5380b8: mov al, byte ptr [ebp + 0x3d]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5380bb: mov dword ptr [esp + 0x24], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5380c3: cmp al, 5
        if (!R.zf) { pc = 0x538200; continue; } // 5380c5: jne 0x538200
        pc = 0x5380cb; continue;
      case 0x5380cb:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5380cb: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5380ce: test eax, eax
        if (R.zf) { pc = 0x538200; continue; } // 5380d0: je 0x538200
        pc = 0x5380d6; continue;
      case 0x5380d6:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x186a, 16); // 5380d6: cmp word ptr [eax + 0x80], 0x186a
        if (R.cLE) { pc = 0x538200; continue; } // 5380df: jle 0x538200
        pc = 0x5380e5; continue;
      case 0x5380e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5380e5: mov al, byte ptr [esi + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5380e8: cmp al, 1
        if (R.cL) { pc = 0x5380f0; continue; } // 5380ea: jl 0x5380f0
        pc = 0x5380ec; continue;
      case 0x5380ec:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5380ec: cmp al, 0x14
        if (R.cLE) { pc = 0x538120; continue; } // 5380ee: jle 0x538120
        pc = 0x5380f0; continue;
      case 0x5380f0:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5380f0: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5380f3: test eax, eax
        if (R.zf) { pc = 0x538111; continue; } // 5380f5: je 0x538111
        pc = 0x5380f7; continue;
      case 0x5380f7:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5380f7: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5380f9: mov ecx, dword ptr [0x9cf360]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5380ff: cmp eax, ecx
        if (!R.zf) { pc = 0x538111; continue; } // 538101: jne 0x538111
        pc = 0x538103; continue;
      case 0x538103:
        R.push(0x10); // 538103: push 0x10
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538105: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53810a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53810d: inc al
        pc = 0x53811d; continue; // 53810f: jmp 0x53811d
      case 0x538111:
        R.push(0xe); // 538111: push 0xe
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538113: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538118: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 53811b: add al, 7
        pc = 0x53811d; continue;
      case 0x53811d:
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53811d: mov byte ptr [esi + 0x13], al
        pc = 0x538120; continue;
      case 0x538120:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538120: mov al, byte ptr [esi + 0xe]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 538123: cmp al, 1
        if (R.cL) { pc = 0x53812b; continue; } // 538125: jl 0x53812b
        pc = 0x538127; continue;
      case 0x538127:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 538127: cmp al, 0x14
        if (R.cLE) { pc = 0x538176; continue; } // 538129: jle 0x538176
        pc = 0x53812b; continue;
      case 0x53812b:
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 53812b: mov ecx, dword ptr [ebp + 0x39]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 0x1e46, 16); // 53812e: cmp word ptr [ecx + 0x80], 0x1e46
        if (R.cLE) { pc = 0x538167; continue; } // 538137: jle 0x538167
        pc = 0x538139; continue;
      case 0x538139:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 538139: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53813c: test eax, eax
        if (R.zf) { pc = 0x538159; continue; } // 53813e: je 0x538159
        pc = 0x538140; continue;
      case 0x538140:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 538140: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 538142: mov eax, dword ptr [0x9cf360]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 538147: cmp edx, eax
        if (!R.zf) { pc = 0x538159; continue; } // 538149: jne 0x538159
        pc = 0x53814b; continue;
      case 0x53814b:
        R.push(0x4); // 53814b: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53814d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538152: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xd, 8)) & 0xff) << 0)) | 0; // 538155: add al, 0xd
        pc = 0x538173; continue; // 538157: jmp 0x538173
      case 0x538159:
        R.push(0x8); // 538159: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53815b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538160: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xd, 8)) & 0xff) << 0)) | 0; // 538163: add al, 0xd
        pc = 0x538173; continue; // 538165: jmp 0x538173
      case 0x538167:
        R.push(0x9); // 538167: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538169: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53816e: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 538171: add al, 0xc
        pc = 0x538173; continue;
      case 0x538173:
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538173: mov byte ptr [esi + 0xe], al
        pc = 0x538176; continue;
      case 0x538176:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538176: mov al, byte ptr [esi + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 538179: cmp al, 1
        if (R.cL) { pc = 0x538181; continue; } // 53817b: jl 0x538181
        pc = 0x53817d; continue;
      case 0x53817d:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 53817d: cmp al, 0x14
        if (R.cLE) { pc = 0x538190; continue; } // 53817f: jle 0x538190
        pc = 0x538181; continue;
      case 0x538181:
        R.push(0xd); // 538181: push 0xd
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538183: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538188: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 53818b: add al, 8
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53818d: mov byte ptr [esi + 0x1b], al
        pc = 0x538190; continue;
      case 0x538190:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538190: mov al, byte ptr [esi + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 538193: cmp al, 1
        if (R.cL) { pc = 0x53819b; continue; } // 538195: jl 0x53819b
        pc = 0x538197; continue;
      case 0x538197:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 538197: cmp al, 0x14
        if (R.cLE) { pc = 0x5381aa; continue; } // 538199: jle 0x5381aa
        pc = 0x53819b; continue;
      case 0x53819b:
        R.push(0xd); // 53819b: push 0xd
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53819d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5381a2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 5381a5: add al, 8
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5381a7: mov byte ptr [esi + 0x1f], al
        pc = 0x5381aa; continue;
      case 0x5381aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5381aa: mov al, byte ptr [esi + 0x21]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5381ad: cmp al, 1
        if (R.cL) { pc = 0x5381b5; continue; } // 5381af: jl 0x5381b5
        pc = 0x5381b1; continue;
      case 0x5381b1:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5381b1: cmp al, 0x14
        if (R.cLE) { pc = 0x538200; continue; } // 5381b3: jle 0x538200
        pc = 0x5381b5; continue;
      case 0x5381b5:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5381b5: mov eax, dword ptr [ebp + 0x39]
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1e46, 16); // 5381b8: cmp word ptr [eax + 0x80], 0x1e46
        if (R.cLE) { pc = 0x5381f1; continue; } // 5381c1: jle 0x5381f1
        pc = 0x5381c3; continue;
      case 0x5381c3:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 5381c3: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5381c6: test eax, eax
        if (R.zf) { pc = 0x5381e3; continue; } // 5381c8: je 0x5381e3
        pc = 0x5381ca; continue;
      case 0x5381ca:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5381ca: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 5381cc: mov eax, dword ptr [0x9cf360]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5381d1: cmp ecx, eax
        if (!R.zf) { pc = 0x5381e3; continue; } // 5381d3: jne 0x5381e3
        pc = 0x5381d5; continue;
      case 0x5381d5:
        R.push(0x7); // 5381d5: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5381d7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5381dc: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xe, 8)) & 0xff) << 0)) | 0; // 5381df: add al, 0xe
        pc = 0x5381fd; continue; // 5381e1: jmp 0x5381fd
      case 0x5381e3:
        R.push(0x9); // 5381e3: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5381e5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5381ea: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xc, 8)) & 0xff) << 0)) | 0; // 5381ed: add al, 0xc
        pc = 0x5381fd; continue; // 5381ef: jmp 0x5381fd
      case 0x5381f1:
        R.push(0xb); // 5381f1: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5381f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5381f8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 5381fb: add al, 0xa
        pc = 0x5381fd; continue;
      case 0x5381fd:
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5381fd: mov byte ptr [esi + 0x21], al
        pc = 0x538200; continue;
      case 0x538200:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 538200: mov ebp, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xfa); // 538204: mov dword ptr [esp + 0x20], 0xfa
        pc = 0x53820c; continue;
      case 0x53820c:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 53820c: mov edx, dword ptr [0xae2364]
        R.push((R.edx >>> 0)); // 538212: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538213: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 538218: lea ecx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53821b: add esp, 4
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 53821e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 538221: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 538224: mov eax, dword ptr [0xae23bc]
        R.ebx = (R.m.u32(((R.eax + R.edx * 2 + 0x69) | 0) >>> 0)) | 0; // 538229: mov ebx, dword ptr [eax + edx*2 + 0x69]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 53822d: lea edi, [eax + edx*2]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 538230: test ebx, ebx
        if (R.zf) { pc = 0x53834e; continue; } // 538232: je 0x53834e
        pc = 0x538238; continue;
      case 0x538238:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538238: mov ax, word ptr [ebx + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 53823c: cmp ax, 1
        if (R.cL) { pc = 0x53834e; continue; } // 538240: jl 0x53834e
        pc = 0x538246; continue;
      case 0x538246:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 538246: cmp ax, 0xc8
        if (!R.cLE) { pc = 0x53834e; continue; } // 53824a: jg 0x53834e
        pc = 0x538250; continue;
      case 0x538250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9b59b9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538250: mov al, byte ptr [0x9b59b9]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 538255: mov byte ptr [esp + 0x1b], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 53825a: test al, al
        if (R.zf) { pc = 0x538292; continue; } // 53825c: je 0x538292
        pc = 0x53825e; continue;
      case 0x53825e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53825e: xor eax, eax
        R.ecx = (0xffffff81) | 0; // 538260: mov ecx, 0xffffff81
        pc = 0x538265; continue;
      case 0x538265:
        R.m.w16(((R.eax + 0xae18bc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 538265: mov word ptr [eax + 0xae18bc], cx
        R.m.w16(((R.eax + 0xae2238) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 53826c: mov word ptr [eax + 0xae2238], cx
        R.m.w8(((R.eax + 0xae18be) | 0) >>> 0, 0x81); // 538273: mov byte ptr [eax + 0xae18be], 0x81
        R.m.w8(((R.eax + 0xae223a) | 0) >>> 0, 0x81); // 53827a: mov byte ptr [eax + 0xae223a], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 538281: add eax, 3
        R.sub((R.eax >>> 0), 0xbd, 32); // 538284: cmp eax, 0xbd
        if (R.cL) { pc = 0x538265; continue; } // 538289: jl 0x538265
        pc = 0x53828b; continue;
      case 0x53828b:
        R.m.w8(((0x9b59b9) | 0) >>> 0, 0x0); // 53828b: mov byte ptr [0x9b59b9], 0
        pc = 0x538292; continue;
      case 0x538292:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 538292: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 538296: push 0
        R.push(0xae18bc); // 538298: push 0xae18bc
        R.push((R.ecx >>> 0)); // 53829d: push ecx
        R.push((R.esi >>> 0)); // 53829e: push esi
        R.call(0x53a8b0, { n: 0, thisEcx: false, calleeClean: false }); // 53829f: call 0x53a8b0
        R.push(0x0); // 5382a4: push 0
        R.push(0xae2238); // 5382a6: push 0xae2238
        R.push((R.edi >>> 0)); // 5382ab: push edi
        R.push((R.ebx >>> 0)); // 5382ac: push ebx
        R.call(0x53a8b0, { n: 8, thisEcx: false, calleeClean: false }); // 5382ad: call 0x53a8b0
        R.edx = (((R.m.u16(((R.ebx + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5382b2: movsx edx, word ptr [ebx + 4]
        R.eax = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5382b6: movsx eax, word ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5382ba: sub eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5382bc: add esp, 0x20
        R.edx = R.eax < 0 ? -1 : 0; // 5382bf: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5382c0: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5382c2: sub eax, edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 5382c4: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 5382c8: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 2.5; // 5382cc: fmul qword ptr [0x968e18]
        R.ftol(); // 5382d2: call 0x945640
        R.sub(R.m.u16(((0xae18bc) | 0) >>> 0), 0xff81, 16); // 5382d7: cmp word ptr [0xae18bc], -0x7f
        R.edi = ((R.eax >>> 0)) | 0; // 5382df: mov edi, eax
        if (R.zf) { pc = 0x53833c; continue; } // 5382e1: je 0x53833c
        pc = 0x5382e3; continue;
      case 0x5382e3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5382e3: xor eax, eax
        pc = 0x5382e5; continue;
      case 0x5382e5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xae2238) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5382e5: mov cx, word ptr [eax + 0xae2238]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5382ec: cmp cx, 1
        if (R.cL) { pc = 0x5382f8; continue; } // 5382f0: jl 0x5382f8
        pc = 0x5382f2; continue;
      case 0x5382f2:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x14, 16); // 5382f2: cmp cx, 0x14
        if (R.cLE) { pc = 0x5382fd; continue; } // 5382f6: jle 0x5382fd
        pc = 0x5382f8; continue;
      case 0x5382f8:
        R.edi = (R.add((R.edi >>> 0), 0x64, 32)) | 0; // 5382f8: add edi, 0x64
        pc = 0x538322; continue; // 5382fb: jmp 0x538322
      case 0x5382fd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xae18bc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5382fd: mov ax, word ptr [eax + 0xae18bc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 538304: cmp ax, 1
        if (R.cL) { pc = 0x538322; continue; } // 538308: jl 0x538322
        pc = 0x53830a; continue;
      case 0x53830a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 53830a: cmp ax, 0x14
        if (!R.cLE) { pc = 0x538322; continue; } // 53830e: jg 0x538322
        pc = 0x538310; continue;
      case 0x538310:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538310: movsx ecx, cx
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 538313: movsx eax, ax
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 538316: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 538318: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 538319: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 53831b: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 53831d: shl eax, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 538320: add edi, eax
        pc = 0x538322; continue;
      case 0x538322:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538322: mov al, byte ptr [esp + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538326: inc al
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538328: mov byte ptr [esp + 0x1b], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 53832c: movsx eax, al
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 53832f: lea eax, [eax + eax*2]
        R.sub(R.m.u16(((R.eax + 0xae18bc) | 0) >>> 0), 0xff81, 16); // 538332: cmp word ptr [eax + 0xae18bc], -0x7f
        if (!R.zf) { pc = 0x5382e5; continue; } // 53833a: jne 0x5382e5
        pc = 0x53833c; continue;
      case 0x53833c:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 53833c: cmp edi, ebp
        if (R.cL) { pc = 0x538348; continue; } // 53833e: jl 0x538348
        pc = 0x538340; continue;
      case 0x538340:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 538340: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538344: test eax, eax
        if (!R.zf) { pc = 0x53834e; continue; } // 538346: jne 0x53834e
        pc = 0x538348; continue;
      case 0x538348:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 538348: mov dword ptr [esp + 0x24], ebx
        R.ebp = ((R.edi >>> 0)) | 0; // 53834c: mov ebp, edi
        pc = 0x53834e; continue;
      case 0x53834e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 53834e: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 538352: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 538353: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x53820c; continue; } // 538357: jne 0x53820c
        pc = 0x53835d; continue;
      case 0x53835d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 53835d: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 538361: mov dword ptr [esp + 0x40], ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538365: test eax, eax
        if (R.zf) { pc = 0x5384bf; continue; } // 538367: je 0x5384bf
        pc = 0x53836d; continue;
      case 0x53836d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 53836d: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 538371: mov edi, dword ptr [esp + 0x24]
        R.edx = (((R.esp + 0x290) | 0)) | 0; // 538375: lea edx, [esp + 0x290]
        R.push(0x0); // 53837c: push 0
        R.push((R.edx >>> 0)); // 53837e: push edx
        R.push((R.eax >>> 0)); // 53837f: push eax
        R.push((R.edi >>> 0)); // 538380: push edi
        R.call(0x53a8b0, { n: 4, thisEcx: false, calleeClean: false }); // 538381: call 0x53a8b0
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538386: mov bp, word ptr [esi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 53838a: add esp, 0x10
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 53838d: cmp bp, 1
        if (R.cL) { pc = 0x53839a; continue; } // 538391: jl 0x53839a
        pc = 0x538393; continue;
      case 0x538393:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc8, 16); // 538393: cmp bp, 0xc8
        if (R.cLE) { pc = 0x5383a7; continue; } // 538398: jle 0x5383a7
        pc = 0x53839a; continue;
      case 0x53839a:
        R.push(0x64); // 53839a: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53839c: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 5383a1: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5383a3: add esp, 4
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5383a6: inc ebp
        pc = 0x5383a7; continue;
      case 0x5383a7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5383a7: mov ax, word ptr [edi + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5383ab: cmp ax, 1
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5383af: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x5383bb; continue; } // 5383b3: jl 0x5383bb
        pc = 0x5383b5; continue;
      case 0x5383b5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 5383b5: cmp ax, 0xc8
        if (R.cLE) { pc = 0x5383bf; continue; } // 5383b9: jle 0x5383bf
        pc = 0x5383bb; continue;
      case 0x5383bb:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 5383bb: mov dword ptr [esp + 0x20], ebp
        pc = 0x5383bf; continue;
      case 0x5383bf:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0xff81, 16); // 5383bf: cmp word ptr [esp + 0x54], -0x7f
        if (R.zf) { pc = 0x5384b0; continue; } // 5383c5: je 0x5384b0
        pc = 0x5383cb; continue;
      case 0x5383cb:
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 5383cb: lea eax, [esp + 0x54]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5383cf: xor edi, edi
        pc = 0x5383d1; continue;
      case 0x5383d1:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x1, 16); // 5383d1: cmp word ptr [eax], 1
        if (R.cL) { pc = 0x5383e3; continue; } // 5383d5: jl 0x5383e3
        pc = 0x5383d7; continue;
      case 0x5383d7:
        R.sub(R.m.u16(((R.esp + R.edi + 0x54) | 0) >>> 0), 0x14, 16); // 5383d7: cmp word ptr [esp + edi + 0x54], 0x14
        if (R.cLE) { pc = 0x53849d; continue; } // 5383dd: jle 0x53849d
        pc = 0x5383e3; continue;
      case 0x5383e3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.edi + 0x290) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5383e3: mov ax, word ptr [esp + edi + 0x290]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5383eb: cmp ax, 1
        if (R.cL) { pc = 0x53845b; continue; } // 5383ef: jl 0x53845b
        pc = 0x5383f1; continue;
      case 0x5383f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 5383f1: cmp ax, 0x14
        if (!R.cLE) { pc = 0x53845b; continue; } // 5383f5: jg 0x53845b
        pc = 0x5383f7; continue;
      case 0x5383f7:
        R.edx = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 5383f7: movsx edx, word ptr [esp + 0x20]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5383fc: movsx ecx, bp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5383ff: sub ecx, edx
        R.eax = (0x66666667) | 0; // 538401: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 538406: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 538408: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 53840b: mov eax, edx
        R.push(0x6); // 53840d: push 6
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 53840f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 538412: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538414: mov al, byte ptr [esp + edi + 0x294]
        R.ebx = ((R.edx >>> 0)) | 0; // 53841b: mov ebx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53841d: add bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53841f: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 538424: sub al, 3
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538426: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538429: add bl, al
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 53842b: cmp bl, 1
        if (!R.cL) { pc = 0x538447; continue; } // 53842e: jge 0x538447
        pc = 0x538430; continue;
      case 0x538430:
        R.push(0x8); // 538430: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538432: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538437: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53843a: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 53843c: movsx cx, al
        R.m.w16(((R.esp + R.edi + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 538440: mov word ptr [esp + edi + 0x54], cx
        pc = 0x53849d; continue; // 538445: jmp 0x53849d
      case 0x538447:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 538447: cmp bl, 0x14
        if (R.cLE) { pc = 0x538455; continue; } // 53844a: jle 0x538455
        pc = 0x53844c; continue;
      case 0x53844c:
        R.m.w16(((R.esp + R.edi + 0x54) | 0) >>> 0, 0x14); // 53844c: mov word ptr [esp + edi + 0x54], 0x14
        pc = 0x53849d; continue; // 538453: jmp 0x53849d
      case 0x538455:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 538455: movsx dx, bl
        pc = 0x538498; continue; // 538459: jmp 0x538498
      case 0x53845b:
        R.push(0x6); // 53845b: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53845d: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 538462: movsx edx, word ptr [esi + 4]
        R.ecx = ((R.eax >>> 0)) | 0; // 538466: mov ecx, eax
        R.eax = (0x66666667) | 0; // 538468: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 53846d: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 53846f: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 538472: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538474: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 538477: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 53847a: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 53847c: sub dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53847f: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 538481: cmp cl, 1
        if (R.cL) { pc = 0x538430; continue; } // 538484: jl 0x538430
        pc = 0x538486; continue;
      case 0x538486:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 538486: cmp cl, 0x14
        if (R.cLE) { pc = 0x538494; continue; } // 538489: jle 0x538494
        pc = 0x53848b; continue;
      case 0x53848b:
        R.m.w16(((R.esp + R.edi + 0x54) | 0) >>> 0, 0x14); // 53848b: mov word ptr [esp + edi + 0x54], 0x14
        pc = 0x53849d; continue; // 538492: jmp 0x53849d
      case 0x538494:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 538494: movsx dx, cl
        pc = 0x538498; continue;
      case 0x538498:
        R.m.w16(((R.esp + R.edi + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 538498: mov word ptr [esp + edi + 0x54], dx
        pc = 0x53849d; continue;
      case 0x53849d:
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 53849d: add edi, 3
        R.sub(R.m.u16(((R.esp + R.edi + 0x54) | 0) >>> 0), 0xff81, 16); // 5384a0: cmp word ptr [esp + edi + 0x54], -0x7f
        R.eax = (((R.esp + R.edi + 0x54) | 0)) | 0; // 5384a6: lea eax, [esp + edi + 0x54]
        if (!R.zf) { pc = 0x5383d1; continue; } // 5384aa: jne 0x5383d1
        pc = 0x5384b0; continue;
      case 0x5384b0:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5384b0: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 5384b4: lea eax, [esp + 0x54]
        R.push((R.eax >>> 0)); // 5384b8: push eax
        R.push((R.ecx >>> 0)); // 5384b9: push ecx
        pc = 0x538554; continue; // 5384ba: jmp 0x538554
      case 0x5384bf:
        R.sub(R.m.u16(((R.esp + 0x54) | 0) >>> 0), 0xff81, 16); // 5384bf: cmp word ptr [esp + 0x54], -0x7f
        if (R.zf) { pc = 0x538539; continue; } // 5384c5: je 0x538539
        pc = 0x5384c7; continue;
      case 0x5384c7:
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 5384c7: lea eax, [esp + 0x54]
        R.edi = (((R.esp + 0x54) | 0)) | 0; // 5384cb: lea edi, [esp + 0x54]
        pc = 0x5384cf; continue;
      case 0x5384cf:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x1, 16); // 5384cf: cmp word ptr [eax], 1
        if (R.cL) { pc = 0x5384db; continue; } // 5384d3: jl 0x5384db
        pc = 0x5384d5; continue;
      case 0x5384d5:
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x14, 16); // 5384d5: cmp word ptr [edi], 0x14
        if (R.cLE) { pc = 0x53852e; continue; } // 5384d9: jle 0x53852e
        pc = 0x5384db; continue;
      case 0x5384db:
        R.push(0x7); // 5384db: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5384dd: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5384e2: movsx edx, word ptr [esi + 4]
        R.ecx = ((R.eax >>> 0)) | 0; // 5384e6: mov ecx, eax
        R.eax = (0x66666667) | 0; // 5384e8: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5384ed: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 5384ef: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 5384f2: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5384f4: add esp, 4
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5384f7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5384fa: add edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5384fc: sub dl, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5384ff: add cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 538501: cmp cl, 1
        if (!R.cL) { pc = 0x53851b; continue; } // 538504: jge 0x53851b
        pc = 0x538506; continue;
      case 0x538506:
        R.push(0x8); // 538506: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538508: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53850d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538510: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 538512: movsx cx, al
        R.m.w16(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 538516: mov word ptr [edi], cx
        pc = 0x53852e; continue; // 538519: jmp 0x53852e
      case 0x53851b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 53851b: cmp cl, 0x14
        if (R.cLE) { pc = 0x538527; continue; } // 53851e: jle 0x538527
        pc = 0x538520; continue;
      case 0x538520:
        R.m.w16(((R.edi) | 0) >>> 0, 0x14); // 538520: mov word ptr [edi], 0x14
        pc = 0x53852e; continue; // 538525: jmp 0x53852e
      case 0x538527:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 538527: movsx dx, cl
        R.m.w16(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53852b: mov word ptr [edi], dx
        pc = 0x53852e; continue;
      case 0x53852e:
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 53852e: add edi, 3
        R.eax = ((R.edi >>> 0)) | 0; // 538531: mov eax, edi
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0xff81, 16); // 538533: cmp word ptr [edi], -0x7f
        if (!R.zf) { pc = 0x5384cf; continue; } // 538537: jne 0x5384cf
        pc = 0x538539; continue;
      case 0x538539:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 538539: mov edi, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 53853d: lea eax, [esp + 0x54]
        R.push((R.eax >>> 0)); // 538541: push eax
        R.push((R.edi >>> 0)); // 538542: push edi
        R.push((R.esi >>> 0)); // 538543: push esi
        R.call(0x53a980, { n: 3, thisEcx: false, calleeClean: false }); // 538544: call 0x53a980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 538549: add esp, 0xc
        pc = 0x538561; continue; // 53854c: jmp 0x538561
      case 0x53854e:
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 53854e: lea ecx, [esp + 0x54]
        R.push((R.ecx >>> 0)); // 538552: push ecx
        R.push((R.ebp >>> 0)); // 538553: push ebp
        pc = 0x538554; continue;
      case 0x538554:
        R.push((R.esi >>> 0)); // 538554: push esi
        R.call(0x53a980, { n: 3, thisEcx: false, calleeClean: false }); // 538555: call 0x53a980
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 53855a: mov edi, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 53855e: add esp, 0xc
        pc = 0x538561; continue;
      case 0x538561:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0x9, 8); // 538561: cmp byte ptr [edi + 0x3d], 9
        if (!R.zf) { pc = 0x538613; continue; } // 538565: jne 0x538613
        pc = 0x53856b; continue;
      case 0x53856b:
        R.push(0x64); // 53856b: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53856d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538572: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538575: test eax, eax
        if (R.zf) { pc = 0x538613; continue; } // 538577: je 0x538613
        pc = 0x53857d; continue;
      case 0x53857d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53857d: mov al, byte ptr [esi + 0x17]
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x1); // 538580: mov byte ptr [esi + 0xf], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 538584: cmp al, 5
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x1); // 538586: mov byte ptr [esi + 0x1e], 1
        if (!R.cL) { pc = 0x53859b; continue; } // 53858a: jge 0x53859b
        pc = 0x53858c; continue;
      case 0x53858c:
        R.push(0x5); // 53858c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53858e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538593: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 538596: add al, 4
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538598: mov byte ptr [esi + 0x17], al
        pc = 0x53859b; continue;
      case 0x53859b:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x4, 8); // 53859b: cmp byte ptr [esi + 0x18], 4
        if (!R.cL) { pc = 0x5385b0; continue; } // 53859f: jge 0x5385b0
        pc = 0x5385a1; continue;
      case 0x5385a1:
        R.push(0x5); // 5385a1: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5385a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5385a8: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5385ab: add al, 3
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5385ad: mov byte ptr [esi + 0x18], al
        pc = 0x5385b0; continue;
      case 0x5385b0:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0x8, 8); // 5385b0: cmp byte ptr [esi + 0x10], 8
        if (R.cLE) { pc = 0x5385c5; continue; } // 5385b4: jle 0x5385c5
        pc = 0x5385b6; continue;
      case 0x5385b6:
        R.push(0x8); // 5385b6: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5385b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5385bd: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5385c0: inc al
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5385c2: mov byte ptr [esi + 0x10], al
        pc = 0x5385c5; continue;
      case 0x5385c5:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x8, 8); // 5385c5: cmp byte ptr [esi + 0x11], 8
        if (R.cLE) { pc = 0x5385da; continue; } // 5385c9: jle 0x5385da
        pc = 0x5385cb; continue;
      case 0x5385cb:
        R.push(0x8); // 5385cb: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5385cd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5385d2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5385d5: inc al
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5385d7: mov byte ptr [esi + 0x11], al
        pc = 0x5385da; continue;
      case 0x5385da:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x5, 8); // 5385da: cmp byte ptr [esi + 0x12], 5
        if (R.cLE) { pc = 0x5385ef; continue; } // 5385de: jle 0x5385ef
        pc = 0x5385e0; continue;
      case 0x5385e0:
        R.push(0x5); // 5385e0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5385e2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5385e7: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5385ea: inc al
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5385ec: mov byte ptr [esi + 0x12], al
        pc = 0x5385ef; continue;
      case 0x5385ef:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x5, 8); // 5385ef: cmp byte ptr [esi + 0x13], 5
        if (R.cLE) { pc = 0x538604; continue; } // 5385f3: jle 0x538604
        pc = 0x5385f5; continue;
      case 0x5385f5:
        R.push(0x5); // 5385f5: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5385f7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5385fc: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5385ff: inc al
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538601: mov byte ptr [esi + 0x13], al
        pc = 0x538604; continue;
      case 0x538604:
        R.sub(R.m.u8(((R.esi + 0x1a) | 0) >>> 0), 0x5, 8); // 538604: cmp byte ptr [esi + 0x1a], 5
        if (R.cLE) { pc = 0x5386fd; continue; } // 538608: jle 0x5386fd
        pc = 0x53860e; continue;
      case 0x53860e:
        pc = 0x5386ee; continue; // 53860e: jmp 0x5386ee
      case 0x538613:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0x8, 8); // 538613: cmp byte ptr [edi + 0x3d], 8
        if (!R.zf) { pc = 0x538634; continue; } // 538617: jne 0x538634
        pc = 0x538619; continue;
      case 0x538619:
        R.push(0x64); // 538619: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53861b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538620: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538623: test eax, eax
        if (R.zf) { pc = 0x538634; continue; } // 538625: je 0x538634
        pc = 0x538627; continue;
      case 0x538627:
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x1); // 538627: mov byte ptr [esi + 0xf], 1
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x1); // 53862b: mov byte ptr [esi + 0x1e], 1
        pc = 0x5386fd; continue; // 53862f: jmp 0x5386fd
      case 0x538634:
        R.sub(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xa, 8); // 538634: cmp byte ptr [edi + 0x3d], 0xa
        if (!R.zf) { pc = 0x5386fd; continue; } // 538638: jne 0x5386fd
        pc = 0x53863e; continue;
      case 0x53863e:
        R.push(0x64); // 53863e: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538640: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538645: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538648: test eax, eax
        if (R.zf) { pc = 0x5386fd; continue; } // 53864a: je 0x5386fd
        pc = 0x538650; continue;
      case 0x538650:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538650: mov al, byte ptr [esi + 0x1e]
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x1); // 538653: mov byte ptr [esi + 0xf], 1
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 538657: cmp al, 5
        if (!R.cL) { pc = 0x53866a; continue; } // 538659: jge 0x53866a
        pc = 0x53865b; continue;
      case 0x53865b:
        R.push(0xa); // 53865b: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53865d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538662: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 538665: add al, 4
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538667: mov byte ptr [esi + 0x1e], al
        pc = 0x53866a; continue;
      case 0x53866a:
        R.sub(R.m.u8(((R.esi + 0x10) | 0) >>> 0), 0x5, 8); // 53866a: cmp byte ptr [esi + 0x10], 5
        if (R.cLE) { pc = 0x53867f; continue; } // 53866e: jle 0x53867f
        pc = 0x538670; continue;
      case 0x538670:
        R.push(0x5); // 538670: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538672: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538677: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53867a: inc al
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 53867c: mov byte ptr [esi + 0x10], al
        pc = 0x53867f; continue;
      case 0x53867f:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x5, 8); // 53867f: cmp byte ptr [esi + 0x11], 5
        if (R.cLE) { pc = 0x538694; continue; } // 538683: jle 0x538694
        pc = 0x538685; continue;
      case 0x538685:
        R.push(0x5); // 538685: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538687: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 53868c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 53868f: inc al
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 538691: mov byte ptr [esi + 0x11], al
        pc = 0x538694; continue;
      case 0x538694:
        R.sub(R.m.u8(((R.esi + 0x12) | 0) >>> 0), 0x5, 8); // 538694: cmp byte ptr [esi + 0x12], 5
        if (R.cLE) { pc = 0x5386a9; continue; } // 538698: jle 0x5386a9
        pc = 0x53869a; continue;
      case 0x53869a:
        R.push(0x5); // 53869a: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 53869c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5386a1: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5386a4: inc al
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5386a6: mov byte ptr [esi + 0x12], al
        pc = 0x5386a9; continue;
      case 0x5386a9:
        R.sub(R.m.u8(((R.esi + 0x13) | 0) >>> 0), 0x5, 8); // 5386a9: cmp byte ptr [esi + 0x13], 5
        if (R.cLE) { pc = 0x5386be; continue; } // 5386ad: jle 0x5386be
        pc = 0x5386af; continue;
      case 0x5386af:
        R.push(0x5); // 5386af: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5386b1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5386b6: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5386b9: inc al
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5386bb: mov byte ptr [esi + 0x13], al
        pc = 0x5386be; continue;
      case 0x5386be:
        R.sub(R.m.u8(((R.esi + 0x17) | 0) >>> 0), 0x5, 8); // 5386be: cmp byte ptr [esi + 0x17], 5
        if (R.cLE) { pc = 0x5386d3; continue; } // 5386c2: jle 0x5386d3
        pc = 0x5386c4; continue;
      case 0x5386c4:
        R.push(0x5); // 5386c4: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5386c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5386cb: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5386ce: inc al
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5386d0: mov byte ptr [esi + 0x17], al
        pc = 0x5386d3; continue;
      case 0x5386d3:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x5, 8); // 5386d3: cmp byte ptr [esi + 0x18], 5
        if (R.cLE) { pc = 0x5386e8; continue; } // 5386d7: jle 0x5386e8
        pc = 0x5386d9; continue;
      case 0x5386d9:
        R.push(0x5); // 5386d9: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5386db: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5386e0: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5386e3: inc al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5386e5: mov byte ptr [esi + 0x18], al
        pc = 0x5386e8; continue;
      case 0x5386e8:
        R.sub(R.m.u8(((R.esi + 0x1a) | 0) >>> 0), 0x5, 8); // 5386e8: cmp byte ptr [esi + 0x1a], 5
        if (R.cLE) { pc = 0x5386fd; continue; } // 5386ec: jle 0x5386fd
        pc = 0x5386ee; continue;
      case 0x5386ee:
        R.push(0x5); // 5386ee: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5386f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5386f5: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5386f8: inc al
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5386fa: mov byte ptr [esi + 0x1a], al
        pc = 0x5386fd; continue;
      case 0x5386fd:
        R.push(0x9b63e0); // 5386fd: push 0x9b63e0
        R.push((R.edi >>> 0)); // 538702: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 538703: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 538708: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53870b: test eax, eax
        if (R.zf) { pc = 0x538720; continue; } // 53870d: je 0x538720
        pc = 0x53870f; continue;
      case 0x53870f:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x3); // 53870f: mov byte ptr [esi + 0x43], 3
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x7); // 538713: mov byte ptr [esi + 0x13], 7
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x11); // 538717: mov byte ptr [esi + 0xe], 0x11
        pc = 0x53884d; continue; // 53871b: jmp 0x53884d
      case 0x538720:
        R.push(0x9b63d0); // 538720: push 0x9b63d0
        R.push((R.edi >>> 0)); // 538725: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 538726: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53872b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53872e: test eax, eax
        if (!R.zf) { pc = 0x538849; continue; } // 538730: jne 0x538849
        pc = 0x538736; continue;
      case 0x538736:
        R.push(0x9b63c4); // 538736: push 0x9b63c4
        R.push((R.edi >>> 0)); // 53873b: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 53873c: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 538741: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538744: test eax, eax
        if (!R.zf) { pc = 0x538849; continue; } // 538746: jne 0x538849
        pc = 0x53874c; continue;
      case 0x53874c:
        R.push(0x9b63b4); // 53874c: push 0x9b63b4
        R.push((R.edi >>> 0)); // 538751: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 538752: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 538757: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53875a: test eax, eax
        if (!R.zf) { pc = 0x538849; continue; } // 53875c: jne 0x538849
        pc = 0x538762; continue;
      case 0x538762:
        R.push(0x9b63a8); // 538762: push 0x9b63a8
        R.push((R.edi >>> 0)); // 538767: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 538768: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 53876d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538770: test eax, eax
        if (!R.zf) { pc = 0x538849; continue; } // 538772: jne 0x538849
        pc = 0x538778; continue;
      case 0x538778:
        R.push(0x9b6398); // 538778: push 0x9b6398
        R.push((R.edi >>> 0)); // 53877d: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 53877e: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 538783: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 538786: test eax, eax
        if (!R.zf) { pc = 0x538843; continue; } // 538788: jne 0x538843
        pc = 0x53878e; continue;
      case 0x53878e:
        R.push(0x9b6388); // 53878e: push 0x9b6388
        R.push((R.edi >>> 0)); // 538793: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 538794: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 538799: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53879c: test eax, eax
        if (!R.zf) { pc = 0x538843; continue; } // 53879e: jne 0x538843
        pc = 0x5387a4; continue;
      case 0x5387a4:
        R.push(0x9b6378); // 5387a4: push 0x9b6378
        R.push((R.edi >>> 0)); // 5387a9: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 5387aa: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5387af: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5387b2: test eax, eax
        if (!R.zf) { pc = 0x538843; continue; } // 5387b4: jne 0x538843
        pc = 0x5387ba; continue;
      case 0x5387ba:
        R.push(0x9b6368); // 5387ba: push 0x9b6368
        R.push((R.edi >>> 0)); // 5387bf: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 5387c0: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5387c5: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5387c8: test eax, eax
        if (!R.zf) { pc = 0x538843; continue; } // 5387ca: jne 0x538843
        pc = 0x5387cc; continue;
      case 0x5387cc:
        R.push(0x9b635c); // 5387cc: push 0x9b635c
        R.push((R.edi >>> 0)); // 5387d1: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 5387d2: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5387d7: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5387da: test eax, eax
        if (!R.zf) { pc = 0x538843; continue; } // 5387dc: jne 0x538843
        pc = 0x5387de; continue;
      case 0x5387de:
        R.push(0x9b634c); // 5387de: push 0x9b634c
        R.push((R.edi >>> 0)); // 5387e3: push edi
        R.call(0x84b8b0, { n: 2, thisEcx: false, calleeClean: false }); // 5387e4: call 0x84b8b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5387e9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5387ec: test eax, eax
        if (R.zf) { pc = 0x5387f6; continue; } // 5387ee: je 0x5387f6
        pc = 0x5387f0; continue;
      case 0x5387f0:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x6); // 5387f0: mov byte ptr [esi + 0x43], 6
        pc = 0x53884d; continue; // 5387f4: jmp 0x53884d
      case 0x5387f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5387f6: mov al, byte ptr [esi + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5387f9: test al, al
        if (R.zf) { pc = 0x538801; continue; } // 5387fb: je 0x538801
        pc = 0x5387fd; continue;
      case 0x5387fd:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 5387fd: cmp al, 0xa
        if (R.cL) { pc = 0x53884d; continue; } // 5387ff: jl 0x53884d
        pc = 0x538801; continue;
      case 0x538801:
        R.push(0x1a); // 538801: push 0x1a
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 538803: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 538808: add esp, 4
        R.sub((R.eax >>> 0), 0x19, 32); // 53880b: cmp eax, 0x19
        if (!R.cBE) { pc = 0x53884d; continue; } // 53880e: ja 0x53884d
        pc = 0x538810; continue;
      case 0x538810:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 538810: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_538ba0_1u, 0x538ba0, 1, ((R.eax + 0x538ba0) | 0))) & 0xff) << 0)) | 0; // 538812: mov dl, byte ptr [eax + 0x538ba0]
        pc = [0x53881f, 0x538825, 0x538843, 0x538849, 0x53882b, 0x538831, 0x5387f0, 0x538837, 0x53883d][R.edx >>> 0]; continue; // 538818: jmp dword ptr [edx*4 + 0x538b7c]
      case 0x53881f:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x0); // 53881f: mov byte ptr [esi + 0x43], 0
        pc = 0x53884d; continue; // 538823: jmp 0x53884d
      case 0x538825:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x1); // 538825: mov byte ptr [esi + 0x43], 1
        pc = 0x53884d; continue; // 538829: jmp 0x53884d
      case 0x53882b:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x4); // 53882b: mov byte ptr [esi + 0x43], 4
        pc = 0x53884d; continue; // 53882f: jmp 0x53884d
      case 0x538831:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x5); // 538831: mov byte ptr [esi + 0x43], 5
        pc = 0x53884d; continue; // 538835: jmp 0x53884d
      case 0x538837:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x7); // 538837: mov byte ptr [esi + 0x43], 7
        pc = 0x53884d; continue; // 53883b: jmp 0x53884d
      case 0x53883d:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x8); // 53883d: mov byte ptr [esi + 0x43], 8
        pc = 0x53884d; continue; // 538841: jmp 0x53884d
      case 0x538843:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x2); // 538843: mov byte ptr [esi + 0x43], 2
        pc = 0x53884d; continue; // 538847: jmp 0x53884d
      case 0x538849:
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x3); // 538849: mov byte ptr [esi + 0x43], 3
        pc = 0x53884d; continue;
      case 0x53884d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53884d: xor eax, eax
        R.m.w32(((R.esi + 0x23) | 0) >>> 0, (R.eax >>> 0)); // 53884f: mov dword ptr [esi + 0x23], eax
        R.m.w32(((R.esi + 0x27) | 0) >>> 0, (R.eax >>> 0)); // 538852: mov dword ptr [esi + 0x27], eax
        R.m.w32(((R.esi + 0x2b) | 0) >>> 0, (R.eax >>> 0)); // 538855: mov dword ptr [esi + 0x2b], eax
        R.m.w32(((R.esi + 0x2f) | 0) >>> 0, (R.eax >>> 0)); // 538858: mov dword ptr [esi + 0x2f], eax
        R.m.w32(((R.esi + 0x33) | 0) >>> 0, (R.eax >>> 0)); // 53885b: mov dword ptr [esi + 0x33], eax
        R.m.w32(((R.esi + 0x37) | 0) >>> 0, (R.eax >>> 0)); // 53885e: mov dword ptr [esi + 0x37], eax
        R.m.w32(((R.esi + 0x3b) | 0) >>> 0, (R.eax >>> 0)); // 538861: mov dword ptr [esi + 0x3b], eax
        R.m.w32(((R.esi + 0x3f) | 0) >>> 0, (R.eax >>> 0)); // 538864: mov dword ptr [esi + 0x3f], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538867: mov cl, byte ptr [edi + 0x3d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 53886a: test cl, cl
        if (!R.zf) { pc = 0x5388cf; continue; } // 53886c: jne 0x5388cf
        pc = 0x53886e; continue;
      case 0x53886e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53886e: mov cl, byte ptr [edi + 0x28]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 538871: test cl, cl
        if (!R.zf) { pc = 0x5388cf; continue; } // 538873: jne 0x5388cf
        pc = 0x538875; continue;
      case 0x538875:
        R.sub(R.m.u32(((R.edi + 0x61) | 0) >>> 0), (R.eax >>> 0), 32); // 538875: cmp dword ptr [edi + 0x61], eax
        if (R.zf) { pc = 0x538880; continue; } // 538878: je 0x538880
        pc = 0x53887a; continue;
      case 0x53887a:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0xb); // 53887a: mov byte ptr [edi + 0x3d], 0xb
        pc = 0x5388cf; continue; // 53887e: jmp 0x5388cf
      case 0x538880:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538880: mov cl, byte ptr [esi + 0x21]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 538883: cmp cl, 0xa
        if (R.cLE) { pc = 0x538894; continue; } // 538886: jle 0x538894
        pc = 0x538888; continue;
      case 0x538888:
        R.sub(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), 0xa, 8); // 538888: cmp byte ptr [esi + 0x1b], 0xa
        if (R.cLE) { pc = 0x538894; continue; } // 53888c: jle 0x538894
        pc = 0x53888e; continue;
      case 0x53888e:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x5); // 53888e: mov byte ptr [edi + 0x3d], 5
        pc = 0x5388cf; continue; // 538892: jmp 0x5388cf
      case 0x538894:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538894: mov al, byte ptr [esi + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 538897: cmp al, 6
        if (!R.cLE) { pc = 0x5388a1; continue; } // 538899: jg 0x5388a1
        pc = 0x53889b; continue;
      case 0x53889b:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x6, 8); // 53889b: cmp byte ptr [esi + 0x11], 6
        if (R.cLE) { pc = 0x5388b2; continue; } // 53889f: jle 0x5388b2
        pc = 0x5388a1; continue;
      case 0x5388a1:
        R.sub(R.m.u8(((R.esi + 0x1b) | 0) >>> 0), 0xa, 8); // 5388a1: cmp byte ptr [esi + 0x1b], 0xa
        if (R.cLE) { pc = 0x5388b2; continue; } // 5388a5: jle 0x5388b2
        pc = 0x5388a7; continue;
      case 0x5388a7:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5388a7: cmp cl, 0xa
        if (R.cLE) { pc = 0x5388b2; continue; } // 5388aa: jle 0x5388b2
        pc = 0x5388ac; continue;
      case 0x5388ac:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x6); // 5388ac: mov byte ptr [edi + 0x3d], 6
        pc = 0x5388cf; continue; // 5388b0: jmp 0x5388cf
      case 0x5388b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 5388b2: cmp al, 6
        if (!R.cLE) { pc = 0x5388cb; continue; } // 5388b4: jg 0x5388cb
        pc = 0x5388b6; continue;
      case 0x5388b6:
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0x6, 8); // 5388b6: cmp byte ptr [esi + 0x11], 6
        if (!R.cLE) { pc = 0x5388cb; continue; } // 5388ba: jg 0x5388cb
        pc = 0x5388bc; continue;
      case 0x5388bc:
        R.sub(R.m.u8(((R.esi + 0x1e) | 0) >>> 0), 0xa, 8); // 5388bc: cmp byte ptr [esi + 0x1e], 0xa
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5388c0: setg al
        R.eax = (R.add((R.eax >>> 0), 0x9, 32)) | 0; // 5388c3: add eax, 9
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5388c6: mov byte ptr [edi + 0x3d], al
        pc = 0x5388cf; continue; // 5388c9: jmp 0x5388cf
      case 0x5388cb:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x8); // 5388cb: mov byte ptr [edi + 0x3d], 8
        pc = 0x5388cf; continue;
      case 0x5388cf:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5388cf: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5388d3: test esi, esi
        if (!R.zf) { pc = 0x53893d; continue; } // 5388d5: jne 0x53893d
        pc = 0x5388d7; continue;
      case 0x5388d7:
        R.ecx = (((R.esp + 0xb50) | 0)) | 0; // 5388d7: lea ecx, [esp + 0xb50]
        R.edx = (((R.esp + 0xd50) | 0)) | 0; // 5388de: lea edx, [esp + 0xd50]
        R.push((R.ecx >>> 0)); // 5388e5: push ecx
        R.push((R.edx >>> 0)); // 5388e6: push edx
        R.push((R.esi >>> 0)); // 5388e7: push esi
        R.push((R.esi >>> 0)); // 5388e8: push esi
        R.push(0x9b5ac8); // 5388e9: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5388ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5388f3: add esp, 0x14
        R.eax = (((R.esp + 0xb50) | 0)) | 0; // 5388f6: lea eax, [esp + 0xb50]
        R.ecx = (((R.esp + 0xd50) | 0)) | 0; // 5388fd: lea ecx, [esp + 0xd50]
        R.push(0x312e); // 538904: push 0x312e
        R.push((R.eax >>> 0)); // 538909: push eax
        R.push((R.ecx >>> 0)); // 53890a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53890b: call 0x90d130
        R.push((R.eax >>> 0)); // 538910: push eax
        R.push(0x9870e8); // 538911: push 0x9870e8
        R.push(0xae24d0); // 538916: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53891b: call 0x944c9f
        R.push((R.esi >>> 0)); // 538920: push esi
        R.push(0xae24d0); // 538921: push 0xae24d0
        R.push(0x9870e0); // 538926: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53892b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 538930: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 538933: mov dword ptr [0xb67a34], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 538939: or al, 0xff
        pc = 0x538965; continue; // 53893b: jmp 0x538965
      case 0x53893d:
        R.eax = (R.m.u32(((R.esp + 0xe54) | 0) >>> 0)) | 0; // 53893d: mov eax, dword ptr [esp + 0xe54]
        R.edx = (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 538944: movsx edx, word ptr [esi + 0x10]
        R.ecx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 538948: movsx ecx, word ptr [eax]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 53894b: sub edx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53894d: test edx, edx
        if (R.cLE) { pc = 0x53895d; continue; } // 53894f: jle 0x53895d
        pc = 0x538951; continue;
      case 0x538951:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538951: mov dl, byte ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538954: mov al, byte ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538957: sub al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 538959: dec al
        pc = 0x538965; continue; // 53895b: jmp 0x538965
      case 0x53895d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53895d: mov cl, byte ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538960: mov al, byte ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 538963: sub al, cl
        pc = 0x538965; continue;
      case 0x538965:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 538965: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 538969: mov eax, dword ptr [esp + 0x4c]
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 53896d: mov word ptr [esi + 0x18], dx
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 538971: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 538977: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 538978: add esi, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53897b: cmp eax, ecx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 53897d: mov dword ptr [esp + 0x4c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 538981: mov dword ptr [esp + 0x14], esi
        if (R.cL) { pc = 0x535ba7; continue; } // 538985: jl 0x535ba7
        pc = 0x53898b; continue;
      case 0x53898b:
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 53898b: mov ebp, dword ptr [0xae23bc]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 538991: mov dword ptr [esp + 0x20], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 538999: test ecx, ecx
        if (R.cLE) { pc = 0x538b47; continue; } // 53899b: jle 0x538b47
        pc = 0x5389a1; continue;
      case 0x5389a1:
        R.esi = (0xffffff81) | 0; // 5389a1: mov esi, 0xffffff81
        pc = 0x5389a6; continue;
      case 0x5389a6:
        R.edi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5389a6: mov edi, dword ptr [ebp + 0x61]
        R.ebx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 5389a9: mov ebx, dword ptr [ebp + 0x69]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5389ac: test edi, edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 5389ae: mov dword ptr [esp + 0x50], ebx
        if (R.zf) { pc = 0x538a70; continue; } // 5389b2: je 0x538a70
        pc = 0x5389b8; continue;
      case 0x5389b8:
        R.eax = (((R.esp + 0x192) | 0)) | 0; // 5389b8: lea eax, [esp + 0x192]
        R.ecx = (0x3f) | 0; // 5389bf: mov ecx, 0x3f
        pc = 0x5389c4; continue;
      case 0x5389c4:
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5389c4: mov word ptr [eax - 2], si
        R.m.w8(((R.eax) | 0) >>> 0, 0x81); // 5389c8: mov byte ptr [eax], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 5389cb: add eax, 3
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5389ce: dec ecx
        if (!R.zf) { pc = 0x5389c4; continue; } // 5389cf: jne 0x5389c4
        pc = 0x5389d1; continue;
      case 0x5389d1:
        R.eax = (((R.esp + 0x2b) | 0)) | 0; // 5389d1: lea eax, [esp + 0x2b]
        R.ecx = (((R.esp + 0x13) | 0)) | 0; // 5389d5: lea ecx, [esp + 0x13]
        R.push((R.eax >>> 0)); // 5389d9: push eax
        R.edx = (((R.esp + 0x3a) | 0)) | 0; // 5389da: lea edx, [esp + 0x3a]
        R.push((R.ecx >>> 0)); // 5389de: push ecx
        R.eax = (((R.esp + 0x198) | 0)) | 0; // 5389df: lea eax, [esp + 0x198]
        R.push((R.edx >>> 0)); // 5389e6: push edx
        R.push((R.eax >>> 0)); // 5389e7: push eax
        R.push((R.ebp >>> 0)); // 5389e8: push ebp
        R.push((R.edi >>> 0)); // 5389e9: push edi
        R.call(0x53a610, { n: 6, thisEcx: false, calleeClean: false }); // 5389ea: call 0x53a610
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5389ef: mov al, byte ptr [esp + 0x4e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5389f3: mov dl, byte ptr [esp + 0x43]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5389f7: add al, 2
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5389f9: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5389fc: cmp al, dl
        if (!R.cL) { pc = 0x538a52; continue; } // 5389fe: jge 0x538a52
        pc = 0x538a00; continue;
      case 0x538a00:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538a00: movsx eax, al
        R.esi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538a03: movsx esi, dl
        R.ecx = (((R.esp + R.eax + 0x190) | 0)) | 0; // 538a06: lea ecx, [esp + eax + 0x190]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 538a0d: sub esi, eax
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 538a0f: lea ecx, [ecx + eax*2]
        pc = 0x538a12; continue;
      case 0x538a12:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538a12: mov ax, word ptr [ecx]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(10); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 538a15: imul ax, ax, 0xa
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538a19: mov word ptr [ecx], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x5) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 538a1c: sub ax, word ptr [edi + 5]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 538a20: cmp ax, 0xc8
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538a24: mov word ptr [ecx], ax
        if (R.cLE) { pc = 0x538a30; continue; } // 538a27: jle 0x538a30
        pc = 0x538a29; continue;
      case 0x538a29:
        R.m.w16(((R.ecx) | 0) >>> 0, 0xc8); // 538a29: mov word ptr [ecx], 0xc8
        pc = 0x538a3b; continue; // 538a2e: jmp 0x538a3b
      case 0x538a30:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 538a30: cmp ax, 0xff38
        if (!R.cL) { pc = 0x538a3b; continue; } // 538a34: jge 0x538a3b
        pc = 0x538a36; continue;
      case 0x538a36:
        R.m.w16(((R.ecx) | 0) >>> 0, 0xff38); // 538a36: mov word ptr [ecx], 0xff38
        pc = 0x538a3b; continue;
      case 0x538a3b:
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 538a3b: movsx eax, word ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 538a3e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538a3f: sub eax, edx
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 538a41: add ecx, 3
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 538a44: sar eax, 1
        R.m.w16(((R.ecx + -0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538a46: mov word ptr [ecx - 3], ax
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 538a4a: dec esi
        if (!R.zf) { pc = 0x538a12; continue; } // 538a4b: jne 0x538a12
        pc = 0x538a4d; continue;
      case 0x538a4d:
        R.esi = (0xffffff81) | 0; // 538a4d: mov esi, 0xffffff81
        pc = 0x538a52; continue;
      case 0x538a52:
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 538a52: lea edx, [esp + 0x190]
        R.push((R.edx >>> 0)); // 538a59: push edx
        R.push((R.ebp >>> 0)); // 538a5a: push ebp
        R.push((R.edi >>> 0)); // 538a5b: push edi
        R.call(0x53aa10, { n: 0, thisEcx: false, calleeClean: false }); // 538a5c: call 0x53aa10
        R.push((R.ebp >>> 0)); // 538a61: push ebp
        R.call(0x538ec0, { n: 0, thisEcx: false, calleeClean: false }); // 538a62: call 0x538ec0
        R.push((R.ebp >>> 0)); // 538a67: push ebp
        R.call(0x538bc0, { n: 5, thisEcx: false, calleeClean: false }); // 538a68: call 0x538bc0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 538a6d: add esp, 0x14
        pc = 0x538a70; continue;
      case 0x538a70:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 538a70: test ebx, ebx
        if (R.zf) { pc = 0x538b2d; continue; } // 538a72: je 0x538b2d
        pc = 0x538a78; continue;
      case 0x538a78:
        R.eax = (((R.esp + 0x192) | 0)) | 0; // 538a78: lea eax, [esp + 0x192]
        R.ecx = (0x3f) | 0; // 538a7f: mov ecx, 0x3f
        pc = 0x538a84; continue;
      case 0x538a84:
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 538a84: mov word ptr [eax - 2], si
        R.m.w8(((R.eax) | 0) >>> 0, 0x81); // 538a88: mov byte ptr [eax], 0x81
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 538a8b: add eax, 3
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 538a8e: dec ecx
        if (!R.zf) { pc = 0x538a84; continue; } // 538a8f: jne 0x538a84
        pc = 0x538a91; continue;
      case 0x538a91:
        R.esi = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 538a91: mov esi, dword ptr [esp + 0x50]
        R.eax = (((R.esp + 0x1b) | 0)) | 0; // 538a95: lea eax, [esp + 0x1b]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 538a99: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 538aa0: push eax
        R.push((R.ecx >>> 0)); // 538aa1: push ecx
        R.push((R.ebp >>> 0)); // 538aa2: push ebp
        R.push((R.esi >>> 0)); // 538aa3: push esi
        R.call(0x53a8b0, { n: 4, thisEcx: false, calleeClean: false }); // 538aa4: call 0x53a8b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 538aa9: mov al, byte ptr [esp + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 538aad: add esp, 0x10
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 538ab0: mov bl, al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538ab2: movsx eax, al
        R.edx = (((R.esp + R.eax + 0x190) | 0)) | 0; // 538ab5: lea edx, [esp + eax + 0x190]
        R.sub(R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0), 0xff81, 16); // 538abc: cmp word ptr [edx + eax*2], -0x7f
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 538ac1: lea ecx, [edx + eax*2]
        if (R.zf) { pc = 0x538b10; continue; } // 538ac4: je 0x538b10
        pc = 0x538ac6; continue;
      case 0x538ac6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 538ac6: mov ax, word ptr [ecx]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(10); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 538ac9: imul ax, ax, 0xa
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538acd: mov word ptr [ecx], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x4) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 538ad0: sub ax, word ptr [esi + 4]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 538ad4: cmp ax, 0xc8
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538ad8: mov word ptr [ecx], ax
        if (R.cLE) { pc = 0x538ae4; continue; } // 538adb: jle 0x538ae4
        pc = 0x538add; continue;
      case 0x538add:
        R.m.w16(((R.ecx) | 0) >>> 0, 0xc8); // 538add: mov word ptr [ecx], 0xc8
        pc = 0x538aef; continue; // 538ae2: jmp 0x538aef
      case 0x538ae4:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 538ae4: cmp ax, 0xff38
        if (!R.cL) { pc = 0x538aef; continue; } // 538ae8: jge 0x538aef
        pc = 0x538aea; continue;
      case 0x538aea:
        R.m.w16(((R.ecx) | 0) >>> 0, 0xff38); // 538aea: mov word ptr [ecx], 0xff38
        pc = 0x538aef; continue;
      case 0x538aef:
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 538aef: movsx eax, word ptr [ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 538af2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 538af3: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 538af5: sar eax, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 538af7: inc bl
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 538af9: mov word ptr [ecx], ax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 538afc: movsx eax, bl
        R.ecx = (((R.esp + R.eax + 0x190) | 0)) | 0; // 538aff: lea ecx, [esp + eax + 0x190]
        R.sub(R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0), 0xff81, 16); // 538b06: cmp word ptr [ecx + eax*2], -0x7f
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 538b0b: lea ecx, [ecx + eax*2]
        if (!R.zf) { pc = 0x538ac6; continue; } // 538b0e: jne 0x538ac6
        pc = 0x538b10; continue;
      case 0x538b10:
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 538b10: lea edx, [esp + 0x190]
        R.push((R.edx >>> 0)); // 538b17: push edx
        R.push((R.ebp >>> 0)); // 538b18: push ebp
        R.push((R.esi >>> 0)); // 538b19: push esi
        R.call(0x53a980, { n: 0, thisEcx: false, calleeClean: false }); // 538b1a: call 0x53a980
        R.push((R.ebp >>> 0)); // 538b1f: push ebp
        R.call(0x539490, { n: 4, thisEcx: false, calleeClean: false }); // 538b20: call 0x539490
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 538b25: add esp, 0x10
        R.esi = (0xffffff81) | 0; // 538b28: mov esi, 0xffffff81
        pc = 0x538b2d; continue;
      case 0x538b2d:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 538b2d: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 538b31: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 538b37: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 538b38: add ebp, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 538b3b: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 538b3d: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x5389a6; continue; } // 538b41: jl 0x5389a6
        pc = 0x538b47; continue;
      case 0x538b47:
        R.edi = (R.pop()) | 0; // 538b47: pop edi
        R.esi = (R.pop()) | 0; // 538b48: pop esi
        R.ebp = (R.pop()) | 0; // 538b49: pop ebp
        R.ebx = (R.pop()) | 0; // 538b4a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xe40, 32)) | 0; // 538b4b: add esp, 0xe40
        return R.ret(0); // 538b51: ret 
      default: throw new Error(`f_535a80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
