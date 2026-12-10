// 0x85aae0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 541f90=3, 6e2000=15
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85aae0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85aae0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85aae0:
        R.esp = (R.sub((R.esp >>> 0), 0x29c, 32)) | 0; // 85aae0: sub esp, 0x29c
        R.push((R.ebx >>> 0)); // 85aae6: push ebx
        R.push((R.ebp >>> 0)); // 85aae7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x2a8) | 0) >>> 0)) | 0; // 85aae8: mov ebp, dword ptr [esp + 0x2a8]
        R.push((R.edi >>> 0)); // 85aaef: push edi
        R.eax = (((R.esp + 0x1e0) | 0)) | 0; // 85aaf0: lea eax, [esp + 0x1e0]
        R.push(0x0); // 85aaf7: push 0
        R.push((R.eax >>> 0)); // 85aaf9: push eax
        R.push((R.ebp >>> 0)); // 85aafa: push ebp
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x0); // 85aafb: mov byte ptr [esp + 0x1a], 0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 85ab00: mov byte ptr [esp + 0x1b], 0
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 85ab05: mov byte ptr [esp + 0x1c], 0
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 85ab0a: call 0x541f90
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ab0f: mov bl, byte ptr [esp + 0x2bc]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 85ab16: add esp, 0xc
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 85ab19: cmp bl, 1
        if (!R.zf) { pc = 0x85ab33; continue; } // 85ab1c: jne 0x85ab33
        pc = 0x85ab1e; continue;
      case 0x85ab1e:
        R.eax = (R.m.u32(((R.esp + 0x2b4) | 0) >>> 0)) | 0; // 85ab1e: mov eax, dword ptr [esp + 0x2b4]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 85ab25: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 85ab27: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x5, 8)) & 0xff) << 0)) | 0; // 85ab29: and al, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x9, 8)) & 0xff) << 0)) | 0; // 85ab2b: add al, 9
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85ab2d: mov byte ptr [esp + 0x14], al
        pc = 0x85ab38; continue; // 85ab31: jmp 0x85ab38
      case 0x85ab33:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xe); // 85ab33: mov byte ptr [esp + 0x14], 0xe
        pc = 0x85ab38; continue;
      case 0x85ab38:
        R.ecx = (0x32) | 0; // 85ab38: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ab3d: xor eax, eax
        R.edi = (((R.esp + 0x50) | 0)) | 0; // 85ab3f: lea edi, [esp + 0x50]
        R.push((R.esi >>> 0)); // 85ab43: push esi
        R.str('rep stosd'); // 85ab44: rep stosd dword ptr es:[edi], eax
        R.edi = (((R.esp + 0x1e4) | 0)) | 0; // 85ab46: lea edi, [esp + 0x1e4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 85ab4d: mov dword ptr [esp + 0x1c], 0x32
        pc = 0x85ab55; continue;
      case 0x85ab55:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 85ab55: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85ab57: test esi, esi
        if (R.zf) { pc = 0x85abe3; continue; } // 85ab59: je 0x85abe3
        pc = 0x85ab5f; continue;
      case 0x85ab5f:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85ab5f: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85ab61: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 85ab66: cmp ecx, eax
        if (!R.cL) { pc = 0x85abe3; continue; } // 85ab68: jge 0x85abe3
        pc = 0x85ab6a; continue;
      case 0x85ab6a:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85ab6a: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 85ab70: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85ab71: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ab76: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 85ab78: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x85ab91; continue; } // 85ab7d: je 0x85ab91
        pc = 0x85ab7f; continue;
      case 0x85ab7f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ab7f: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ab82: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 85ab84: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 85ab87: cmp dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 85ab8a: sete al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ab8d: test eax, eax
        if (!R.zf) { pc = 0x85abe3; continue; } // 85ab8f: jne 0x85abe3
        pc = 0x85ab91; continue;
      case 0x85ab91:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 85ab91: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 85ab97: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 85ab98: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ab9d: test eax, eax
        if (!R.zf) { pc = 0x85abe3; continue; } // 85ab9f: jne 0x85abe3
        pc = 0x85aba1; continue;
      case 0x85aba1:
        R.logic(R.m.u8(((R.esi + 0x6d) | 0) >>> 0) & 0x18, 8); // 85aba1: test byte ptr [esi + 0x6d], 0x18
        if (!R.zf) { pc = 0x85abe3; continue; } // 85aba5: jne 0x85abe3
        pc = 0x85aba7; continue;
      case 0x85aba7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85aba7: mov al, byte ptr [esp + 0x14]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85abab: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85abae: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0x11c) | 0) >>> 0, (R.esi >>> 0)); // 85abb0: mov dword ptr [esp + ecx*4 + 0x11c], esi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85abb7: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85abbb: mov al, byte ptr [esi + 0x6d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85abbe: test al, al
        if (R.zf) { pc = 0x85abe3; continue; } // 85abc0: je 0x85abe3
        pc = 0x85abc2; continue;
      case 0x85abc2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 85abc2: cmp bl, 1
        if (R.zf) { pc = 0x85abe3; continue; } // 85abc5: je 0x85abe3
        pc = 0x85abc7; continue;
      case 0x85abc7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 85abc7: cmp al, 1
        if (!R.zf) { pc = 0x85abd1; continue; } // 85abc9: jne 0x85abd1
        pc = 0x85abcb; continue;
      case 0x85abcb:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x0); // 85abcb: mov byte ptr [esi + 0x6d], 0
        pc = 0x85abd9; continue; // 85abcf: jmp 0x85abd9
      case 0x85abd1:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 85abd1: cmp al, 4
        if (!R.zf) { pc = 0x85abd9; continue; } // 85abd3: jne 0x85abd9
        pc = 0x85abd5; continue;
      case 0x85abd5:
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x2); // 85abd5: mov byte ptr [esi + 0x6d], 2
        pc = 0x85abd9; continue;
      case 0x85abd9:
        R.sub(R.m.u8(((R.esi + 0x6d) | 0) >>> 0), 0x2, 8); // 85abd9: cmp byte ptr [esi + 0x6d], 2
        if (!R.zf) { pc = 0x85abe3; continue; } // 85abdd: jne 0x85abe3
        pc = 0x85abdf; continue;
      case 0x85abdf:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 85abdf: inc byte ptr [esp + 0x12]
        pc = 0x85abe3; continue;
      case 0x85abe3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85abe3: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 85abe7: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 85abea: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 85abeb: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x85ab55; continue; } // 85abef: jne 0x85ab55
        pc = 0x85abf5; continue;
      case 0x85abf5:
        R.eax = (0x204) | 0; // 85abf5: mov eax, 0x204
        R.push(0x0); // 85abfa: push 0
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85abfc: mov word ptr [esp + 0x2c], ax
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac01: mov word ptr [esp + 0x2e], ax
        R.push(0x0); // 85ac06: push 0
        R.eax = (0x240) | 0; // 85ac08: mov eax, 0x240
        R.push(0x0); // 85ac0d: push 0
        R.push(0x0); // 85ac0f: push 0
        R.edx = (0x1) | 0; // 85ac11: mov edx, 1
        R.ecx = (0x210) | 0; // 85ac16: mov ecx, 0x210
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac1b: mov word ptr [esp + 0x40], ax
        R.m.w16(((R.esp + 0x42) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac20: mov word ptr [esp + 0x42], ax
        R.push(0x0); // 85ac25: push 0
        R.eax = (0x40) | 0; // 85ac27: mov eax, 0x40
        R.push(0x0); // 85ac2c: push 0
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85ac2e: mov word ptr [esp + 0x38], dx
        R.m.w16(((R.esp + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ac33: mov word ptr [esp + 0x3e], cx
        R.m.w16(((R.esp + 0x46) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ac38: mov word ptr [esp + 0x46], cx
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85ac3d: mov word ptr [esp + 0x50], dx
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 85ac42: mov word ptr [esp + 0x5e], dx
        R.push(0x0); // 85ac47: push 0
        R.ecx = (0x10) | 0; // 85ac49: mov ecx, 0x10
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac4e: mov word ptr [esp + 0x58], ax
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac53: mov word ptr [esp + 0x5a], ax
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac58: mov word ptr [esp + 0x60], ax
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac5d: mov word ptr [esp + 0x66], ax
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85ac62: mov word ptr [esp + 0x68], ax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 85ac67: mov eax, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 85ac6b: push ebp
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 85ac6c: lea edx, [esp + 0x74]
        R.push(0x5840); // 85ac70: push 0x5840
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ac75: mov word ptr [esp + 0x5a], cx
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ac7a: mov word ptr [esp + 0x64], cx
        R.m.w16(((R.esp + 0x72) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 85ac7f: mov word ptr [esp + 0x72], cx
        R.push((R.edx >>> 0)); // 85ac84: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 85ac85: mov edx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 85ac89: push eax
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 85ac8a: lea ecx, [esp + 0x4c]
        R.push(0xb); // 85ac8e: push 0xb
        R.push((R.ecx >>> 0)); // 85ac90: push ecx
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 85ac91: lea eax, [esp + 0x150]
        R.esi = (0x4) | 0; // 85ac98: mov esi, 4
        R.push((R.edx >>> 0)); // 85ac9d: push edx
        R.push((R.eax >>> 0)); // 85ac9e: push eax
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, 0x804); // 85ac9f: mov word ptr [esp + 0x5e], 0x804
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, 0x84); // 85aca6: mov word ptr [esp + 0x60], 0x84
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, 0x810); // 85acad: mov word ptr [esp + 0x68], 0x810
        R.m.w16(((R.esp + 0x70) | 0) >>> 0, 0x90); // 85acb4: mov word ptr [esp + 0x70], 0x90
        R.m.w16(((R.esp + 0x76) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85acbb: mov word ptr [esp + 0x76], si
        R.m.w16(((R.esp + 0x7e) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85acc0: mov word ptr [esp + 0x7e], si
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85acc5: mov word ptr [esp + 0x84], si
        R.m.w16(((R.esp + 0x8c) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 85accd: mov word ptr [esp + 0x8c], si
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 85acd5: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 85acda: add esp, 0x3c
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 85acdd: cmp bl, 3
        if (!R.zf) { pc = 0x85ad4c; continue; } // 85ace0: jne 0x85ad4c
        pc = 0x85ace2; continue;
      case 0x85ace2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ace2: mov bl, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ace6: xor dl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 85ace8: test bl, bl
        if (R.cLE) { pc = 0x85ad4c; continue; } // 85acea: jle 0x85ad4c
        pc = 0x85acec; continue;
      case 0x85acec:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x2, 8); // 85acec: cmp byte ptr [esp + 0x13], 2
        if (!R.cL) { pc = 0x85ad4c; continue; } // 85acf1: jge 0x85ad4c
        pc = 0x85acf3; continue;
      case 0x85acf3:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85acf3: movsx ecx, dl
        R.eax = (R.m.u32(((R.esp + R.ecx * 4 + 0x11c) | 0) >>> 0)) | 0; // 85acf6: mov eax, dword ptr [esp + ecx*4 + 0x11c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85acfd: test eax, eax
        if (R.zf) { pc = 0x85ad46; continue; } // 85acff: je 0x85ad46
        pc = 0x85ad01; continue;
      case 0x85ad01:
        R.sub(R.m.u8(((R.eax + 0x6d) | 0) >>> 0), 0x2, 8); // 85ad01: cmp byte ptr [eax + 0x6d], 2
        if (!R.zf) { pc = 0x85ad46; continue; } // 85ad05: jne 0x85ad46
        pc = 0x85ad07; continue;
      case 0x85ad07:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ad07: xor cl, cl
        pc = 0x85ad09; continue;
      case 0x85ad09:
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85ad09: movsx edi, cl
        R.sub(R.m.u32(((R.esp + R.edi * 4 + 0x54) | 0) >>> 0), (R.eax >>> 0), 32); // 85ad0c: cmp dword ptr [esp + edi*4 + 0x54], eax
        if (R.zf) { pc = 0x85ad46; continue; } // 85ad10: je 0x85ad46
        pc = 0x85ad12; continue;
      case 0x85ad12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85ad12: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x19, 8); // 85ad14: cmp cl, 0x19
        if (R.cL) { pc = 0x85ad09; continue; } // 85ad17: jl 0x85ad09
        pc = 0x85ad19; continue;
      case 0x85ad19:
        R.ecx = (R.m.u32(((R.esp + 0x2b8) | 0) >>> 0)) | 0; // 85ad19: mov ecx, dword ptr [esp + 0x2b8]
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 85ad20: neg ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 85ad22: sbb cl, cl
        R.ecx = (R.logic((R.ecx >>> 0) & (R.esi >>> 0), 32)) | 0; // 85ad24: and ecx, esi
        R.m.w8(((R.eax + 0x6d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85ad26: mov byte ptr [eax + 0x6d], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ad29: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85ad2d: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85ad2f: mov byte ptr [esp + 0x13], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ad33: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 85ad37: dec al
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 85ad39: cmp al, 0x15
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 85ad3b: mov byte ptr [esp + 0x12], al
        if (!R.cLE) { pc = 0x85ad46; continue; } // 85ad3f: jg 0x85ad46
        pc = 0x85ad41; continue;
      case 0x85ad41:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x15); // 85ad41: mov byte ptr [esp + 0x12], 0x15
        pc = 0x85ad46; continue;
      case 0x85ad46:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85ad46: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 85ad48: cmp dl, bl
        if (R.cL) { pc = 0x85acec; continue; } // 85ad4a: jl 0x85acec
        pc = 0x85ad4c; continue;
      case 0x85ad4c:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ad4c: movsx eax, byte ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85ad51: xor bl, bl
        R.esi = (R.pop()) | 0; // 85ad53: pop esi
        R.edx = (((R.eax + 0xb) | 0)) | 0; // 85ad54: lea edx, [eax + 0xb]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 85ad57: test edx, edx
        if (R.cLE) { pc = 0x85adb9; continue; } // 85ad59: jle 0x85adb9
        pc = 0x85ad5b; continue;
      case 0x85ad5b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85ad5b: xor eax, eax
        pc = 0x85ad5d; continue;
      case 0x85ad5d:
        R.eax = (R.m.u32(((R.esp + R.eax * 4 + 0x50) | 0) >>> 0)) | 0; // 85ad5d: mov eax, dword ptr [esp + eax*4 + 0x50]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85ad61: test eax, eax
        if (R.zf) { pc = 0x85adb0; continue; } // 85ad63: je 0x85adb0
        pc = 0x85ad65; continue;
      case 0x85ad65:
        R.sub(R.m.u8(((R.esp + 0x2b0) | 0) >>> 0), 0x1, 8); // 85ad65: cmp byte ptr [esp + 0x2b0], 1
        if (!R.zf) { pc = 0x85ad86; continue; } // 85ad6d: jne 0x85ad86
        pc = 0x85ad6f; continue;
      case 0x85ad6f:
        R.ecx = (R.m.u32(((R.esp + 0x2b4) | 0) >>> 0)) | 0; // 85ad6f: mov ecx, dword ptr [esp + 0x2b4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85ad76: test ecx, ecx
        if (R.zf) { pc = 0x85ad80; continue; } // 85ad78: je 0x85ad80
        pc = 0x85ad7a; continue;
      case 0x85ad7a:
        R.m.w8(((R.eax + 0x6d) | 0) >>> 0, 0x1); // 85ad7a: mov byte ptr [eax + 0x6d], 1
        pc = 0x85adac; continue; // 85ad7e: jmp 0x85adac
      case 0x85ad80:
        R.m.w8(((R.eax + 0x6d) | 0) >>> 0, 0x2); // 85ad80: mov byte ptr [eax + 0x6d], 2
        pc = 0x85adac; continue; // 85ad84: jmp 0x85adac
      case 0x85ad86:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85ad86: mov cl, byte ptr [eax + 0x6d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 85ad89: cmp cl, 2
        if (R.zf) { pc = 0x85adb0; continue; } // 85ad8c: je 0x85adb0
        pc = 0x85ad8e; continue;
      case 0x85ad8e:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 85ad8e: test cl, 8
        if (!R.zf) { pc = 0x85adb0; continue; } // 85ad91: jne 0x85adb0
        pc = 0x85ad93; continue;
      case 0x85ad93:
        R.ecx = (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 85ad93: movsx ecx, byte ptr [esp + 0xe]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 85ad98: cmp ecx, edx
        if (!R.cL) { pc = 0x85adb0; continue; } // 85ad9a: jge 0x85adb0
        pc = 0x85ad9c; continue;
      case 0x85ad9c:
        R.edi = (R.m.u32(((R.esp + 0x2b4) | 0) >>> 0)) | 0; // 85ad9c: mov edi, dword ptr [esp + 0x2b4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 85ada3: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 85ada5: sete cl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 85ada8: inc ecx
        R.m.w8(((R.eax + 0x6d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 85ada9: mov byte ptr [eax + 0x6d], cl
        pc = 0x85adac; continue;
      case 0x85adac:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0xe) | 0) >>> 0), 1, 8)); // 85adac: inc byte ptr [esp + 0xe]
        pc = 0x85adb0; continue;
      case 0x85adb0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 85adb0: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85adb2: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 85adb5: cmp eax, edx
        if (R.cL) { pc = 0x85ad5d; continue; } // 85adb7: jl 0x85ad5d
        pc = 0x85adb9; continue;
      case 0x85adb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85adb9: mov al, byte ptr [esp + 0xe]
        R.edi = (R.pop()) | 0; // 85adbd: pop edi
        R.ebp = (R.pop()) | 0; // 85adbe: pop ebp
        R.ebx = (R.pop()) | 0; // 85adbf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x29c, 32)) | 0; // 85adc0: add esp, 0x29c
        return R.ret(3); // 85adc6: ret 0xc
      default: throw new Error(`f_85aae0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
