// 0x7a79c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 4cf5f0=2tc, 54cdb0=2tc, 669340=1, 669360=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_7a7ea4_1u = [0x0, 0x0, 0x2, 0x0, 0x2, 0x2, 0x2, 0x1, 0x1, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x4, 0x8b, 0x15, 0xc, 0x2d, 0xae, 0x0, 0x8b, 0x0, 0x8d, 0xc, 0x80, 0xc1, 0xe1, 0x4, 0x2b, 0xc8, 0x8a, 0x44, 0x11, 0xb, 0xc0, 0xe8, 0x4, 0x24, 0x3, 0xc2, 0x4, 0x0, 0x8b, 0x41, 0x4, 0x8b, 0x49, 0x8, 0x33, 0xd2, 0x56, 0x85, 0xc9, 0x7e, 0x31, 0x8b, 0x74, 0x24, 0x8, 0x8b, 0x36, 0x3b, 0x30, 0x74, 0xe, 0x42, 0x83, 0xc0, 0x1a, 0x3b, 0xd1, 0x7c, 0xf4, 0x33, 0xc0, 0x5e, 0xc2, 0x8, 0x0, 0x8b, 0x4c, 0x24, 0xc, 0x85, 0xc9, 0x74, 0xa, 0x80, 0x78, 0x18, 0x8, 0x75, 0xb, 0x5e, 0xc2, 0x8, 0x0, 0x8a, 0x48, 0x19, 0x84, 0xc9, 0x75, 0x2, 0x33, 0xc0, 0x5e, 0xc2, 0x8, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x6a, 0xff, 0x68, 0xf0, 0xf1, 0x95, 0x0, 0x64, 0xa1, 0x0, 0x0, 0x0, 0x0, 0x50, 0x64, 0x89, 0x25, 0x0, 0x0, 0x0, 0x0, 0x83, 0xec, 0x2c, 0x53, 0x55, 0x8b, 0xe9, 0x56, 0x57, 0x8d, 0x4c, 0x24, 0x28, 0xe8, 0xc9, 0x21, 0xda, 0xff, 0x8d, 0x4c, 0x24, 0x30, 0xc7, 0x44, 0x24, 0x44, 0x0, 0x0, 0x0, 0x0, 0xe8, 0xb8, 0x21, 0xda, 0xff, 0x8b, 0x5c, 0x24, 0x4c, 0xc7, 0x44, 0x24, 0x44, 0x1, 0x0, 0x0, 0x0, 0x85, 0xdb, 0x74, 0x4d, 0x8b, 0x4d, 0x8, 0x85, 0xc9, 0x74, 0x46, 0x33, 0xd2, 0x85, 0xc9, 0x7e, 0x40, 0x8b, 0x7d, 0x4, 0x8b, 0x33, 0x8b, 0xc7, 0x39, 0x30, 0x74, 0xa, 0x42, 0x83, 0xc0, 0x1a, 0x3b, 0xd1, 0x7c, 0xf4, 0xeb, 0x2b, 0x85, 0xc9, 0x74, 0x27, 0x33, 0xc0, 0x85, 0xc9, 0x7e, 0x21, 0x8b, 0xd7, 0x39, 0x32, 0x74, 0xa, 0x40, 0x83, 0xc2, 0x1a, 0x3b, 0xc1, 0x7c, 0xf4, 0xeb, 0x11];

export function f_7a79c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a79c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a79c0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 7a79c0: sub esp, 0xc
        R.push((R.edi >>> 0)); // 7a79c3: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a79c4: mov edi, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, 0x0); // 7a79c8: mov byte ptr [esp + 7], 0
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a79cd: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a79d0: test eax, eax
        if (!R.zf) { pc = 0x7a79dd; continue; } // 7a79d2: jne 0x7a79dd
        pc = 0x7a79d4; continue;
      case 0x7a79d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a79d4: xor al, al
        R.edi = (R.pop()) | 0; // 7a79d6: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a79d7: add esp, 0xc
        return R.ret(2); // 7a79da: ret 8
      case 0x7a79dd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a79dd: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 7a79e3: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7a79e4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a79e9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 7a79eb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x7a7a0a; continue; } // 7a79f0: je 0x7a7a0a
        pc = 0x7a79f2; continue;
      case 0x7a79f2:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a79f2: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a79f5: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7a79fb: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a79fe: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a7a01: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a7a03: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7a7a05: lea eax, [edx + ecx*4]
        pc = 0x7a7a0c; continue; // 7a7a08: jmp 0x7a7a0c
      case 0x7a7a0a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a7a0a: xor eax, eax
        pc = 0x7a7a0c; continue;
      case 0x7a7a0c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a7a0c: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 7a7a12: push eax
        R.push((R.edi >>> 0)); // 7a7a13: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7a7a14: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7a19: test eax, eax
        if (!R.zf) { pc = 0x7a7a24; continue; } // 7a7a1b: jne 0x7a7a24
        pc = 0x7a7a1d; continue;
      case 0x7a7a1d:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x9c); // 7a7a1d: mov byte ptr [esp + 0x14], 0x9c
        pc = 0x7a7a2b; continue; // 7a7a22: jmp 0x7a7a2b
      case 0x7a7a24:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7a24: mov al, byte ptr [eax + 0x3d]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7a27: mov byte ptr [esp + 0x14], al
        pc = 0x7a7a2b; continue;
      case 0x7a7a2b:
        R.push((R.ebx >>> 0)); // 7a7a2b: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7a2c: mov bl, byte ptr [edi + 0x18]
        R.push((R.ebp >>> 0)); // 7a7a2f: push ebp
        R.push((R.esi >>> 0)); // 7a7a30: push esi
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 7a7a31: mov esi, dword ptr [edi + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a7a34: test esi, esi
        if (!R.zf) { pc = 0x7a7afb; continue; } // 7a7a36: jne 0x7a7afb
        pc = 0x7a7a3c; continue;
      case 0x7a7a3c:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 7a7a3c: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7a3f: test eax, eax
        if (R.zf) { pc = 0x7a7af7; continue; } // 7a7a41: je 0x7a7af7
        pc = 0x7a7a47; continue;
      case 0x7a7a47:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7a47: mov al, byte ptr [edi + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7a4a: test al, al
        if (!R.zf) { pc = 0x7a7a59; continue; } // 7a7a4c: jne 0x7a7a59
        pc = 0x7a7a4e; continue;
      case 0x7a7a4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7a4e: mov al, byte ptr [edi + 0x28]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7a51: test al, al
        if (!R.zf) { pc = 0x7a7a59; continue; } // 7a7a53: jne 0x7a7a59
        pc = 0x7a7a55; continue;
      case 0x7a7a55:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7a55: mov al, byte ptr [esp + 0x24]
        pc = 0x7a7a59; continue;
      case 0x7a7a59:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a7a59: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a7a5c: dec eax
        R.sub((R.eax >>> 0), 0x8, 32); // 7a7a5d: cmp eax, 8
        if (!R.cBE) { pc = 0x7a7a9d; continue; } // 7a7a60: ja 0x7a7a9d
        pc = 0x7a7a62; continue;
      case 0x7a7a62:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a7a62: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_7a7ea4_1u, 0x7a7ea4, 1, ((R.eax + 0x7a7ea4) | 0))) & 0xff) << 0)) | 0; // 7a7a64: mov cl, byte ptr [eax + 0x7a7ea4]
        pc = [0x7a7a87, 0x7a7a71, 0x7a7a9d][R.ecx >>> 0]; continue; // 7a7a6a: jmp dword ptr [ecx*4 + 0x7a7e98]
      case 0x7a7a71:
        R.push(0x5); // 7a7a71: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7a73: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3c, 8)) & 0xff) << 0)) | 0; // 7a7a78: add al, 0x3c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7a7a: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7a7d: cmp bl, al
        if (R.cLE) { pc = 0x7a7e87; continue; } // 7a7a7f: jle 0x7a7e87
        pc = 0x7a7a85; continue;
      case 0x7a7a85:
        pc = 0x7a7abf; continue; // 7a7a85: jmp 0x7a7abf
      case 0x7a7a87:
        R.push(0xa); // 7a7a87: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7a89: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x46, 8)) & 0xff) << 0)) | 0; // 7a7a8e: add al, 0x46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7a90: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7a93: cmp bl, al
        if (R.cLE) { pc = 0x7a7e87; continue; } // 7a7a95: jle 0x7a7e87
        pc = 0x7a7a9b; continue;
      case 0x7a7a9b:
        pc = 0x7a7abf; continue; // 7a7a9b: jmp 0x7a7abf
      case 0x7a7a9d:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a7a9d: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7aa0: test eax, eax
        if (!R.zf) { pc = 0x7a7ae9; continue; } // 7a7aa2: jne 0x7a7ae9
        pc = 0x7a7aa4; continue;
      case 0x7a7aa4:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 7a7aa4: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7aa7: test eax, eax
        if (!R.zf) { pc = 0x7a7ae9; continue; } // 7a7aa9: jne 0x7a7ae9
        pc = 0x7a7aab; continue;
      case 0x7a7aab:
        R.push(0xa); // 7a7aab: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7aad: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7ab2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 7a7ab5: add al, 0x37
        pc = 0x7a7ab7; continue;
      case 0x7a7ab7:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7ab7: cmp bl, al
        if (R.cLE) { pc = 0x7a7e87; continue; } // 7a7ab9: jle 0x7a7e87
        pc = 0x7a7abf; continue;
      case 0x7a7abf:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7abf: mov esi, dword ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x20); // 7a7ac3: mov byte ptr [esi + 0x18], 0x20
        pc = 0x7a7ac7; continue;
      case 0x7a7ac7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 7a7ac7: mov byte ptr [esp + 0x13], 1
        pc = 0x7a7acc; continue;
      case 0x7a7acc:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a7acc: mov eax, dword ptr [edi]
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0x0); // 7a7ace: mov byte ptr [esi + 0x19], 0
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 7a7ad2: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a7ad4: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7ad7: test eax, eax
        if (R.zf) { pc = 0x7a7c9a; continue; } // 7a7ad9: je 0x7a7c9a
        pc = 0x7a7adf; continue;
      case 0x7a7adf:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a7adf: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 7a7ae1: mov dword ptr [esi + 4], ecx
        pc = 0x7a7ca1; continue; // 7a7ae4: jmp 0x7a7ca1
      case 0x7a7ae9:
        R.push(0x5); // 7a7ae9: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7aeb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7af0: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3d, 8)) & 0xff) << 0)) | 0; // 7a7af3: add al, 0x3d
        pc = 0x7a7ab7; continue; // 7a7af5: jmp 0x7a7ab7
      case 0x7a7af7:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a7af7: test esi, esi
        if (R.zf) { pc = 0x7a7abf; continue; } // 7a7af9: je 0x7a7abf
        pc = 0x7a7afb; continue;
      case 0x7a7afb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7afb: mov cl, byte ptr [esi + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 7a7afe: mov al, 0xf
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7b00: cmp cl, al
        if (R.cL) { pc = 0x7a7b08; continue; } // 7a7b02: jl 0x7a7b08
        pc = 0x7a7b04; continue;
      case 0x7a7b04:
        R.eax = ((R.eax & 0xffffff00) | (((0x22) & 0xff) << 0)) | 0; // 7a7b04: mov al, 0x22
        pc = 0x7a7b18; continue; // 7a7b06: jmp 0x7a7b18
      case 0x7a7b08:
        R.sub(R.m.u8(((R.esi + 0x15) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7a7b08: cmp byte ptr [esi + 0x15], al
        if (!R.cL) { pc = 0x7a7b16; continue; } // 7a7b0b: jge 0x7a7b16
        pc = 0x7a7b0d; continue;
      case 0x7a7b0d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7b0d: mov cl, byte ptr [esi + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7b10: cmp cl, al
        R.eax = ((R.eax & 0xffffff00) | (((0x1f) & 0xff) << 0)) | 0; // 7a7b12: mov al, 0x1f
        if (R.cL) { pc = 0x7a7b18; continue; } // 7a7b14: jl 0x7a7b18
        pc = 0x7a7b16; continue;
      case 0x7a7b16:
        R.eax = ((R.eax & 0xffffff00) | (((0x1e) & 0xff) << 0)) | 0; // 7a7b16: mov al, 0x1e
        pc = 0x7a7b18; continue;
      case 0x7a7b18:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7a7b18: cmp bl, al
        if (R.cLE) { pc = 0x7a7e87; continue; } // 7a7b1a: jle 0x7a7e87
        pc = 0x7a7b20; continue;
      case 0x7a7b20:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a7b20: movsx edx, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a7b23: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7a7b27: fild dword ptr [esp + 0x14]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7a7b2b: movsx eax, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7a7b2e: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 7a7b32: fisub dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.1; // 7a7b36: fmul qword ptr [0x967880]
        R.st[0] = 1.0 - R.st[0]; // 7a7b3c: fsubr qword ptr [0x967890]
        R.ftol(); // 7a7b42: call 0x945640
        R.edx = (((R.m.u16(((R.esi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a7b47: movsx edx, word ptr [esi + 0xb]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a7b4b: movsx ecx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7a7b4e: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7a7b52: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a7b56: mov dword ptr [esp + 0x14], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 7a7b5a: fimul dword ptr [esp + 0x14]
        R.ftol(); // 7a7b5e: call 0x945640
        R.sub(((R.ebx >>> 0) & 0xff), 0x2d, 8); // 7a7b63: cmp bl, 0x2d
        if (R.cLE) { pc = 0x7a7b7a; continue; } // 7a7b66: jle 0x7a7b7a
        pc = 0x7a7b68; continue;
      case 0x7a7b68:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7b68: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7b6c: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7b6e: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7b72: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7b75: jmp 0x7a7acc
      case 0x7a7b7a:
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a7b7a: mov edx, dword ptr [edi + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a7b7d: test edx, edx
        if (R.zf) { pc = 0x7a7b8c; continue; } // 7a7b7f: je 0x7a7b8c
        pc = 0x7a7b81; continue;
      case 0x7a7b81:
        R.ecx = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 7a7b81: mov ecx, dword ptr [edx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7b84: test ecx, ecx
        if (R.zf) { pc = 0x7a7b9d; continue; } // 7a7b86: je 0x7a7b9d
        pc = 0x7a7b88; continue;
      case 0x7a7b88:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a7b88: test edx, edx
        if (!R.zf) { pc = 0x7a7be6; continue; } // 7a7b8a: jne 0x7a7be6
        pc = 0x7a7b8c; continue;
      case 0x7a7b8c:
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 7a7b8c: mov ecx, dword ptr [edi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7b8f: test ecx, ecx
        if (R.zf) { pc = 0x7a7be6; continue; } // 7a7b91: je 0x7a7be6
        pc = 0x7a7b93; continue;
      case 0x7a7b93:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7b93: mov bl, byte ptr [ecx + 0x11c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7a7b99: test bl, bl
        if (!R.zf) { pc = 0x7a7be6; continue; } // 7a7b9b: jne 0x7a7be6
        pc = 0x7a7b9d; continue;
      case 0x7a7b9d:
        R.push(0x3); // 7a7b9d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7b9f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7ba4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7ba7: test eax, eax
        if (R.zf) { pc = 0x7a7bbd; continue; } // 7a7ba9: je 0x7a7bbd
        pc = 0x7a7bab; continue;
      case 0x7a7bab:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7bab: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7baf: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7bb1: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7bb5: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7bb8: jmp 0x7a7acc
      case 0x7a7bbd:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a7bbd: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7bc0: test eax, eax
        if (R.zf) { pc = 0x7a7e87; continue; } // 7a7bc2: je 0x7a7e87
        pc = 0x7a7bc8; continue;
      case 0x7a7bc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7bc8: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7bcc: test al, al
        if (!R.cL) { pc = 0x7a7e87; continue; } // 7a7bce: jge 0x7a7e87
        pc = 0x7a7bd4; continue;
      case 0x7a7bd4:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7bd4: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7bd8: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7bda: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7bde: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7be1: jmp 0x7a7acc
      case 0x7a7be6:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 7a7be6: cmp ax, 0x1388
        if (R.cL) { pc = 0x7a7bff; continue; } // 7a7bea: jl 0x7a7bff
        pc = 0x7a7bec; continue;
      case 0x7a7bec:
        R.esi = (R.pop()) | 0; // 7a7bec: pop esi
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 7a7bed: mov byte ptr [esp + 0xf], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7bf2: mov al, byte ptr [esp + 0xf]
        R.ebp = (R.pop()) | 0; // 7a7bf6: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7bf7: pop ebx
        R.edi = (R.pop()) | 0; // 7a7bf8: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7bf9: add esp, 0xc
        return R.ret(2); // 7a7bfc: ret 8
      case 0x7a7bff:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7bff: mov cx, word ptr [esi + 5]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x50, 16); // 7a7c03: cmp cx, 0x50
        if (R.cLE) { pc = 0x7a7c1c; continue; } // 7a7c07: jle 0x7a7c1c
        pc = 0x7a7c09; continue;
      case 0x7a7c09:
        R.esi = (R.pop()) | 0; // 7a7c09: pop esi
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 7a7c0a: mov byte ptr [esp + 0xf], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7c0f: mov al, byte ptr [esp + 0xf]
        R.ebp = (R.pop()) | 0; // 7a7c13: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7c14: pop ebx
        R.edi = (R.pop()) | 0; // 7a7c15: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7c16: add esp, 0xc
        return R.ret(2); // 7a7c19: ret 8
      case 0x7a7c1c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xa, 16); // 7a7c1c: cmp cx, 0xa
        if (!R.cL) { pc = 0x7a7c34; continue; } // 7a7c20: jge 0x7a7c34
        pc = 0x7a7c22; continue;
      case 0x7a7c22:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7c22: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7c26: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c28: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c2c: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7c2f: jmp 0x7a7acc
      case 0x7a7c34:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5dc, 16); // 7a7c34: cmp ax, 0x5dc
        if (!R.cL) { pc = 0x7a7c4c; continue; } // 7a7c38: jge 0x7a7c4c
        pc = 0x7a7c3a; continue;
      case 0x7a7c3a:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7c3a: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7c3e: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c40: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c44: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7c47: jmp 0x7a7acc
      case 0x7a7c4c:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a7c4c: test edx, edx
        if (R.zf) { pc = 0x7a7c72; continue; } // 7a7c4e: je 0x7a7c72
        pc = 0x7a7c50; continue;
      case 0x7a7c50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7c50: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7c54: test al, al
        if (!R.cL) { pc = 0x7a7c6a; continue; } // 7a7c56: jge 0x7a7c6a
        pc = 0x7a7c58; continue;
      case 0x7a7c58:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7c58: mov esi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a7c5c: mov al, 1
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c5e: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7c62: mov byte ptr [esi + 0x18], al
        pc = 0x7a7acc; continue; // 7a7c65: jmp 0x7a7acc
      case 0x7a7c6a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a7c6a: test edx, edx
        if (!R.zf) { pc = 0x7a7e87; continue; } // 7a7c6c: jne 0x7a7e87
        pc = 0x7a7c72; continue;
      case 0x7a7c72:
        R.eax = (((R.m.u8(((R.esi + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7c72: movsx eax, byte ptr [esi + 0x3c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a7c76: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7a7c79: lea edx, [eax + ecx*8]
        R.push((R.edx >>> 0)); // 7a7c7c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7c7d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7c82: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7c85: test eax, eax
        if (!R.zf) { pc = 0x7a7e87; continue; } // 7a7c87: jne 0x7a7e87
        pc = 0x7a7c8d; continue;
      case 0x7a7c8d:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7a7c8d: mov esi, dword ptr [esp + 0x24]
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x2); // 7a7c91: mov byte ptr [esi + 0x18], 2
        pc = 0x7a7ac7; continue; // 7a7c95: jmp 0x7a7ac7
      case 0x7a7c9a:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0xffffffff); // 7a7c9a: mov dword ptr [esi + 4], 0xffffffff
        pc = 0x7a7ca1; continue;
      case 0x7a7ca1:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 7a7ca1: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7ca4: test eax, eax
        if (!R.zf) { pc = 0x7a7cec; continue; } // 7a7ca6: jne 0x7a7cec
        pc = 0x7a7ca8; continue;
      case 0x7a7ca8:
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 7a7ca8: mov ecx, dword ptr [edi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7cab: test ecx, ecx
        if (!R.zf) { pc = 0x7a7ce8; continue; } // 7a7cad: jne 0x7a7ce8
        pc = 0x7a7caf; continue;
      case 0x7a7caf:
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a7caf: mov edx, dword ptr [0xae2c90]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7a7cb5: inc edx
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7a7cb6: mov word ptr [esi + 8], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7cba: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7cc0: mov word ptr [esi + 0xa], ax
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a7cc4: mov ecx, dword ptr [0xae2c90]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7a7cca: inc ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7ccb: mov al, byte ptr [esp + 0x13]
        R.m.w16(((R.esi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7ccf: mov word ptr [esi + 0x10], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7cd3: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7a7cda: mov word ptr [esi + 0x12], dx
        R.esi = (R.pop()) | 0; // 7a7cde: pop esi
        R.ebp = (R.pop()) | 0; // 7a7cdf: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7ce0: pop ebx
        R.edi = (R.pop()) | 0; // 7a7ce1: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7ce2: add esp, 0xc
        return R.ret(2); // 7a7ce5: ret 8
      case 0x7a7ce8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7ce8: test eax, eax
        if (R.zf) { pc = 0x7a7cfb; continue; } // 7a7cea: je 0x7a7cfb
        pc = 0x7a7cec; continue;
      case 0x7a7cec:
        R.push((R.eax >>> 0)); // 7a7cec: push eax
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 7a7ced: call 0x669360
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7cf2: add esp, 4
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7cf5: mov byte ptr [esp + 0x24], al
        pc = 0x7a7d13; continue; // 7a7cf9: jmp 0x7a7d13
      case 0x7a7cfb:
        R.edi = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 7a7cfb: mov edi, dword ptr [edi + 0x1a]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7a7cfe: test edi, edi
        if (R.zf) { pc = 0x7a7e5c; continue; } // 7a7d00: je 0x7a7e5c
        pc = 0x7a7d06; continue;
      case 0x7a7d06:
        R.push((R.edi >>> 0)); // 7a7d06: push edi
        R.call(0x669340, { n: 1, thisEcx: false, calleeClean: false }); // 7a7d07: call 0x669340
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7d0c: add esp, 4
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a7d0f: mov byte ptr [esp + 0x24], al
        pc = 0x7a7d13; continue;
      case 0x7a7d13:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7d13: test al, al
        if (R.cL) { pc = 0x7a7e5c; continue; } // 7a7d15: jl 0x7a7e5c
        pc = 0x7a7d1b; continue;
      case 0x7a7d1b:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 7a7d1b: cmp al, 0x23
        if (!R.cL) { pc = 0x7a7e5c; continue; } // 7a7d1d: jge 0x7a7e5c
        pc = 0x7a7d23; continue;
      case 0x7a7d23:
        R.push(0x5f); // 7a7d23: push 0x5f
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7d25: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a7d2a: mov ecx, dword ptr [0xae2c90]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7d30: add esp, 4
        R.eax = (((R.eax + R.ecx + 0x1) | 0)) | 0; // 7a7d33: lea eax, [eax + ecx + 1]
        R.sub(((R.eax >>> 0) & 0xffff), 0x16d, 16); // 7a7d37: cmp ax, 0x16d
        if (R.cLE) { pc = 0x7a7d59; continue; } // 7a7d3b: jle 0x7a7d59
        pc = 0x7a7d3d; continue;
      case 0x7a7d3d:
        R.push(0x3c); // 7a7d3d: push 0x3c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7d3f: call 0x90cfc0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7d44: mov dx, word ptr [0xae2c92]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7d4b: add esp, 4
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7a7d4e: inc dx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7a7d50: mov dword ptr [esp + 0x20], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.edx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7a7d54: mov cx, dx
        pc = 0x7a7d60; continue; // 7a7d57: jmp 0x7a7d60
      case 0x7a7d59:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7d59: mov cx, word ptr [0xae2c92]
        pc = 0x7a7d60; continue;
      case 0x7a7d60:
        R.ebx = (((R.esi + 0x8) | 0)) | 0; // 7a7d60: lea ebx, [esi + 8]
        R.push(0x1e); // 7a7d63: push 0x1e
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7d65: mov word ptr [esi + 0xa], cx
        R.m.w16(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7d69: mov word ptr [ebx], ax
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a7d6c: movsx eax, byte ptr [esp + 0x28]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 7a7d71: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 7a7d74: shl edi, 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7d77: call 0x90cfc0
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0xb63d75) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7a7d7c: add ax, word ptr [edi + 0xb63d75]
        R.ebp = (((R.esi + 0x10) | 0)) | 0; // 7a7d83: lea ebp, [esi + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7d86: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x16d, 16); // 7a7d89: cmp ax, 0x16d
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7d8d: mov word ptr [ebp], ax
        if (R.cLE) { pc = 0x7a7dc6; continue; } // 7a7d91: jle 0x7a7dc6
        pc = 0x7a7d93; continue;
      case 0x7a7d93:
        R.push(0x1e); // 7a7d93: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7d95: call 0x90cfc0
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7d9a: mov word ptr [ebp], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb63d7d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7d9e: mov al, byte ptr [edi + 0xb63d7d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7da4: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7da7: test al, al
        if (R.zf) { pc = 0x7a7db7; continue; } // 7a7da9: je 0x7a7db7
        pc = 0x7a7dab; continue;
      case 0x7a7dab:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7dab: mov ax, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 7a7db1: add ax, 2
        pc = 0x7a7de5; continue; // 7a7db5: jmp 0x7a7de5
      case 0x7a7db7:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7db7: mov cx, word ptr [0xae2c92]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.incdec(((R.ecx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7a7dbe: inc cx
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7dc0: mov word ptr [esi + 0x12], cx
        pc = 0x7a7de9; continue; // 7a7dc4: jmp 0x7a7de9
      case 0x7a7dc6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb63d7d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7dc6: mov al, byte ptr [edi + 0xb63d7d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7a7dcc: test al, al
        if (R.zf) { pc = 0x7a7ddf; continue; } // 7a7dce: je 0x7a7ddf
        pc = 0x7a7dd0; continue;
      case 0x7a7dd0:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7dd0: mov dx, word ptr [0xae2c92]
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7a7dd7: inc dx
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7a7dd9: mov word ptr [esi + 0x12], dx
        pc = 0x7a7de9; continue; // 7a7ddd: jmp 0x7a7de9
      case 0x7a7ddf:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7ddf: mov ax, word ptr [0xae2c92]
        pc = 0x7a7de5; continue;
      case 0x7a7de5:
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7de5: mov word ptr [esi + 0x12], ax
        pc = 0x7a7de9; continue;
      case 0x7a7de9:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7a7de9: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7a7dec: mov edx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7def: mov ax, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7a7df3: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7a7df7: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7dfb: mov dx, word ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7a7e00: cmp dx, ax
        if (R.cf) { pc = 0x7a7e13; continue; } // 7a7e03: jb 0x7a7e13
        pc = 0x7a7e05; continue;
      case 0x7a7e05:
        if (!R.cBE) { pc = 0x7a7e2e; continue; } // 7a7e05: ja 0x7a7e2e
        pc = 0x7a7e07; continue;
      case 0x7a7e07:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a7e07: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 7a7e09: cmp cx, word ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7a7e0c: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7e0f: test eax, eax
        if (R.zf) { pc = 0x7a7e2e; continue; } // 7a7e11: je 0x7a7e2e
        pc = 0x7a7e13; continue;
      case 0x7a7e13:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7a7e13: lea eax, [esp + 0x14]
        R.push((R.ebx >>> 0)); // 7a7e17: push ebx
        R.push((R.eax >>> 0)); // 7a7e18: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a7e19: mov ecx, ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a7e1b: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7e20: mov al, byte ptr [esp + 0x13]
        R.esi = (R.pop()) | 0; // 7a7e24: pop esi
        R.ebp = (R.pop()) | 0; // 7a7e25: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7e26: pop ebx
        R.edi = (R.pop()) | 0; // 7a7e27: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7e28: add esp, 0xc
        return R.ret(2); // 7a7e2b: ret 8
      case 0x7a7e2e:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 7a7e2e: mov ecx, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7a7e31: mov edx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 7a7e33: push ecx
        R.push((R.edx >>> 0)); // 7a7e34: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a7e35: mov ecx, ebp
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7a7e37: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x2d, 32); // 7a7e3c: cmp eax, 0x2d
        if (!R.cL) { pc = 0x7a7e87; continue; } // 7a7e3f: jge 0x7a7e87
        pc = 0x7a7e41; continue;
      case 0x7a7e41:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7a7e41: lea eax, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 7a7e45: push ebp
        R.push((R.eax >>> 0)); // 7a7e46: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 7a7e47: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a7e49: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7e4e: mov al, byte ptr [esp + 0x13]
        R.esi = (R.pop()) | 0; // 7a7e52: pop esi
        R.ebp = (R.pop()) | 0; // 7a7e53: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7e54: pop ebx
        R.edi = (R.pop()) | 0; // 7a7e55: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7e56: add esp, 0xc
        return R.ret(2); // 7a7e59: ret 8
      case 0x7a7e5c:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a7e5c: mov ecx, dword ptr [0xae2c90]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7a7e62: inc ecx
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7e63: mov word ptr [esi + 8], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7e67: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7a7e6e: mov word ptr [esi + 0xa], dx
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a7e72: mov eax, dword ptr [0xae2c90]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a7e77: inc eax
        R.m.w16(((R.esi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a7e78: mov word ptr [esi + 0x10], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a7e7c: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7e83: mov word ptr [esi + 0x12], cx
        pc = 0x7a7e87; continue;
      case 0x7a7e87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a7e87: mov al, byte ptr [esp + 0x13]
        R.esi = (R.pop()) | 0; // 7a7e8b: pop esi
        R.ebp = (R.pop()) | 0; // 7a7e8c: pop ebp
        R.ebx = (R.pop()) | 0; // 7a7e8d: pop ebx
        R.edi = (R.pop()) | 0; // 7a7e8e: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a7e8f: add esp, 0xc
        return R.ret(2); // 7a7e92: ret 8
      default: throw new Error(`f_7a79c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
