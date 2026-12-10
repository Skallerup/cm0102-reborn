// 0x93fd10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 940160=1, 940290=5, 940820=7, 944250=3, 9443a0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93fd10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93fd10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93fd10:
        R.push((R.ecx >>> 0)); // 93fd10: push ecx
        R.push((R.ebx >>> 0)); // 93fd11: push ebx
        R.push((R.ebp >>> 0)); // 93fd12: push ebp
        R.push((R.esi >>> 0)); // 93fd13: push esi
        R.push((R.edi >>> 0)); // 93fd14: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93fd15: mov edi, dword ptr [esp + 0x18]
        R.push(0x4); // 93fd19: push 4
        R.push(0x2226); // 93fd1b: push 0x2226
        R.push((R.edi >>> 0)); // 93fd20: push edi
        R.call(0x944250, { n: 3, thisEcx: false, calleeClean: false }); // 93fd21: call 0x944250
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fd26: mov cl, byte ptr [esp + 0x40]
        R.esi = ((R.eax >>> 0)) | 0; // 93fd2a: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93fd2c: mov eax, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93fd30: add esp, 0xc
        R.sub((R.eax >>> 0), 0x4, 32); // 93fd33: cmp eax, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 93fd36: mov dword ptr [esp + 0x10], esi
        R.m.w32(((R.esi + 0x2222) | 0) >>> 0, (R.edi >>> 0)); // 93fd3a: mov dword ptr [esi + 0x2222], edi
        R.m.w8(((R.esi + 0x2200) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 93fd40: mov byte ptr [esi + 0x2200], cl
        R.m.w32(((R.esi + 0x21fc) | 0) >>> 0, 0x4); // 93fd46: mov dword ptr [esi + 0x21fc], 4
        if (R.cLE) { pc = 0x93fd58; continue; } // 93fd50: jle 0x93fd58
        pc = 0x93fd52; continue;
      case 0x93fd52:
        R.m.w32(((R.esi + 0x21fc) | 0) >>> 0, (R.eax >>> 0)); // 93fd52: mov dword ptr [esi + 0x21fc], eax
        pc = 0x93fd58; continue;
      case 0x93fd58:
        R.edx = (R.m.u32(((R.esi + 0x21fc) | 0) >>> 0)) | 0; // 93fd58: mov edx, dword ptr [esi + 0x21fc]
        R.eax = (0x10) | 0; // 93fd5e: mov eax, 0x10
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 93fd63: cmp edx, eax
        if (R.cLE) { pc = 0x93fd6d; continue; } // 93fd65: jle 0x93fd6d
        pc = 0x93fd67; continue;
      case 0x93fd67:
        R.m.w32(((R.esi + 0x21fc) | 0) >>> 0, (R.eax >>> 0)); // 93fd67: mov dword ptr [esi + 0x21fc], eax
        pc = 0x93fd6d; continue;
      case 0x93fd6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fd6d: mov al, byte ptr [esp + 0x3c]
        R.m.w8(((R.esi + 0x2201) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93fd71: mov byte ptr [esi + 0x2201], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fd77: mov al, byte ptr [esp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 93fd7b: test al, al
        R.m.w8(((R.esi + 0x2202) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93fd7d: mov byte ptr [esi + 0x2202], al
        if (!R.zf) { pc = 0x93fd8f; continue; } // 93fd83: jne 0x93fd8f
        pc = 0x93fd85; continue;
      case 0x93fd85:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 93fd85: test cl, cl
        if (!R.cBE) { pc = 0x93fd8f; continue; } // 93fd87: ja 0x93fd8f
        pc = 0x93fd89; continue;
      case 0x93fd89:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93fd89: xor ebx, ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93fd8b: xor eax, eax
        pc = 0x93fd96; continue; // 93fd8d: jmp 0x93fd96
      case 0x93fd8f:
        R.eax = (0x1) | 0; // 93fd8f: mov eax, 1
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93fd94: xor ebx, ebx
        pc = 0x93fd96; continue;
      case 0x93fd96:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93fd96: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93fd9a: mov edi, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93fd9e: mov edx, dword ptr [esp + 0x28]
        R.m.w8(((R.esi + 0x2203) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93fda2: mov byte ptr [esi + 0x2203], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93fda8: mov ax, word ptr [esp + 0x1c]
        R.m.w32(((R.esi + 0x220c) | 0) >>> 0, (R.ecx >>> 0)); // 93fdad: mov dword ptr [esi + 0x220c], ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93fdb3: mov ecx, dword ptr [esp + 0x24]
        R.m.w16(((R.esi + 0x2214) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93fdb7: mov word ptr [esi + 0x2214], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93fdbe: movsx eax, ax
        R.m.w32(((R.esi + 0x221a) | 0) >>> 0, (R.edi >>> 0)); // 93fdc1: mov dword ptr [esi + 0x221a], edi
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93fdc7: mov edi, dword ptr [esp + 0x30]
        R.m.w32(((R.esi + 0x2204) | 0) >>> 0, (R.ebx >>> 0)); // 93fdcb: mov dword ptr [esi + 0x2204], ebx
        R.m.w32(((R.esi + 0x2208) | 0) >>> 0, (R.ebx >>> 0)); // 93fdd1: mov dword ptr [esi + 0x2208], ebx
        R.m.w32(((R.esi + 0x2210) | 0) >>> 0, (R.ecx >>> 0)); // 93fdd7: mov dword ptr [esi + 0x2210], ecx
        R.m.w32(((R.esi + 0x2216) | 0) >>> 0, (R.edx >>> 0)); // 93fddd: mov dword ptr [esi + 0x2216], edx
        R.m.w32(((R.esi + 0x221e) | 0) >>> 0, (R.edi >>> 0)); // 93fde3: mov dword ptr [esi + 0x221e], edi
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 93fde9: mov dword ptr [esi + 0x20], ebx
        R.edi = (((R.m.u16(((R.ecx + R.eax * 2 + -0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93fdec: movsx edi, word ptr [ecx + eax*2 - 2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93fdf1: xor eax, eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 93fdf3: mov dword ptr [esp + 0x3c], edi
        R.ebp = ((R.edx >>> 0)) | 0; // 93fdf7: mov ebp, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93fdf9: mov dword ptr [esp + 0x34], eax
        pc = 0x93fdfd; continue;
      case 0x93fdfd:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 93fdfd: mov ecx, dword ptr [ebp]
        R.sub((R.edi >>> 0), 0x1, 32); // 93fe00: cmp edi, 1
        R.ebx = ((R.ecx >>> 0)) | 0; // 93fe03: mov ebx, ecx
        if (R.cL) { pc = 0x93fe28; continue; } // 93fe05: jl 0x93fe28
        pc = 0x93fe07; continue;
      case 0x93fe07:
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 93fe07: lea edx, [ebp + 4]
        pc = 0x93fe0a; continue;
      case 0x93fe0a:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 93fe0a: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93fe0c: cmp eax, ecx
        if (R.cLE) { pc = 0x93fe14; continue; } // 93fe0e: jle 0x93fe14
        pc = 0x93fe10; continue;
      case 0x93fe10:
        R.ecx = ((R.eax >>> 0)) | 0; // 93fe10: mov ecx, eax
        pc = 0x93fe1a; continue; // 93fe12: jmp 0x93fe1a
      case 0x93fe14:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 93fe14: cmp eax, ebx
        if (!R.cL) { pc = 0x93fe1a; continue; } // 93fe16: jge 0x93fe1a
        pc = 0x93fe18; continue;
      case 0x93fe18:
        R.ebx = ((R.eax >>> 0)) | 0; // 93fe18: mov ebx, eax
        pc = 0x93fe1a; continue;
      case 0x93fe1a:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93fe1a: add edx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 93fe1d: dec edi
        if (!R.zf) { pc = 0x93fe0a; continue; } // 93fe1e: jne 0x93fe0a
        pc = 0x93fe20; continue;
      case 0x93fe20:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93fe20: mov eax, dword ptr [esp + 0x34]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93fe24: mov edi, dword ptr [esp + 0x3c]
        pc = 0x93fe28; continue;
      case 0x93fe28:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93fe28: test eax, eax
        if (!R.zf) { pc = 0x93fe38; continue; } // 93fe2a: jne 0x93fe38
        pc = 0x93fe2c; continue;
      case 0x93fe2c:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93fe2c: mov ebp, dword ptr [esp + 0x2c]
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 93fe30: mov dword ptr [esi + 0x34], ebx
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 93fe33: mov dword ptr [esi + 0x38], ecx
        pc = 0x93fe3e; continue; // 93fe36: jmp 0x93fe3e
      case 0x93fe38:
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 93fe38: mov dword ptr [esi + 0x3c], ebx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 93fe3b: mov dword ptr [esi + 0x40], ecx
        pc = 0x93fe3e; continue;
      case 0x93fe3e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93fe3e: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 93fe3f: cmp eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93fe42: mov dword ptr [esp + 0x34], eax
        if (R.cL) { pc = 0x93fdfd; continue; } // 93fe46: jl 0x93fdfd
        pc = 0x93fe48; continue;
      case 0x93fe48:
        R.ebp = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 93fe48: mov ebp, dword ptr [esi + 0x38]
        R.ebx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 93fe4b: mov ebx, dword ptr [esi + 0x34]
        R.ecx = ((R.ebp >>> 0)) | 0; // 93fe4e: mov ecx, ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93fe50: xor eax, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 93fe52: sub ecx, ebx
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 93fe54: mov dword ptr [esi + 0x44], eax
        R.sub((R.ecx >>> 0), 0xb504, 32); // 93fe57: cmp ecx, 0xb504
        if (!R.cL) { pc = 0x93fe6f; continue; } // 93fe5d: jge 0x93fe6f
        pc = 0x93fe5f; continue;
      case 0x93fe5f:
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 93fe5f: mov edx, dword ptr [esi + 0x40]
        R.edi = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93fe62: mov edi, dword ptr [esi + 0x3c]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 93fe65: sub edx, edi
        R.sub((R.edx >>> 0), 0xb504, 32); // 93fe67: cmp edx, 0xb504
        if (R.cL) { pc = 0x93fe76; continue; } // 93fe6d: jl 0x93fe76
        pc = 0x93fe6f; continue;
      case 0x93fe6f:
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, 0x1); // 93fe6f: mov dword ptr [esi + 0x44], 1
        pc = 0x93fe76; continue;
      case 0x93fe76:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93fe76: mov dword ptr [esp + 0x34], eax
        pc = 0x93fe7a; continue;
      case 0x93fe7a:
        R.ebp = (R.add((R.ebp >>> 0), 0x40, 32)) | 0; // 93fe7a: add ebp, 0x40
        R.ebx = (R.add((R.ebx >>> 0), 0xffffffc0, 32)) | 0; // 93fe7d: add ebx, -0x40
        R.ebp = (R.sar((R.ebp >>> 0), 0x6, 32)) | 0; // 93fe80: sar ebp, 6
        R.ebx = (R.sar((R.ebx >>> 0), 0x6, 32)) | 0; // 93fe83: sar ebx, 6
        R.edi = ((R.ebp >>> 0)) | 0; // 93fe86: mov edi, ebp
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 93fe88: sub edi, ebx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93fe8a: inc edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93fe8b: test eax, eax
        if (!R.zf) { pc = 0x93fe9d; continue; } // 93fe8d: jne 0x93fe9d
        pc = 0x93fe8f; continue;
      case 0x93fe8f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2203) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fe8f: mov cl, byte ptr [esi + 0x2203]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 93fe95: test cl, cl
        if (!R.zf) { pc = 0x93fe9d; continue; } // 93fe97: jne 0x93fe9d
        pc = 0x93fe99; continue;
      case 0x93fe99:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93fe99: xor edx, edx
        pc = 0x93fee2; continue; // 93fe9b: jmp 0x93fee2
      case 0x93fe9d:
        R.sub((R.edi >>> 0), 0x20, 32); // 93fe9d: cmp edi, 0x20
        if (!R.cLE) { pc = 0x93feb3; continue; } // 93fea0: jg 0x93feb3
        pc = 0x93fea2; continue;
      case 0x93fea2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93fea2: test eax, eax
        if (!R.zf) { pc = 0x93feae; continue; } // 93fea4: jne 0x93feae
        pc = 0x93fea6; continue;
      case 0x93fea6:
        R.edx = (((R.esi + 0xd8) | 0)) | 0; // 93fea6: lea edx, [esi + 0xd8]
        pc = 0x93fece; continue; // 93feac: jmp 0x93fece
      case 0x93feae:
        R.edx = (((R.esi + 0x48) | 0)) | 0; // 93feae: lea edx, [esi + 0x48]
        pc = 0x93fece; continue; // 93feb1: jmp 0x93fece
      case 0x93feb3:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93feb3: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.edi * 4) | 0)) | 0; // 93feb7: lea eax, [edi*4]
        R.push((R.eax >>> 0)); // 93febe: push eax
        R.push((R.ecx >>> 0)); // 93febf: push ecx
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93fec0: call 0x9443a0
        R.edx = ((R.eax >>> 0)) | 0; // 93fec5: mov edx, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93fec7: mov eax, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93fecb: add esp, 8
        pc = 0x93fece; continue;
      case 0x93fece:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93fece: test edi, edi
        if (R.cLE) { pc = 0x93fede; continue; } // 93fed0: jle 0x93fede
        pc = 0x93fed2; continue;
      case 0x93fed2:
        R.ecx = ((R.edi >>> 0)) | 0; // 93fed2: mov ecx, edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93fed4: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 93fed6: mov edi, edx
        R.str('rep stosd'); // 93fed8: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93feda: mov eax, dword ptr [esp + 0x34]
        pc = 0x93fede; continue;
      case 0x93fede:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93fede: test eax, eax
        if (!R.zf) { pc = 0x93ff0b; continue; } // 93fee0: jne 0x93ff0b
        pc = 0x93fee2; continue;
      case 0x93fee2:
        R.ecx = (((R.ebx * 4) | 0)) | 0; // 93fee2: lea ecx, [ebx*4]
        R.m.w32(((R.esi + 0x15c) | 0) >>> 0, (R.edx >>> 0)); // 93fee9: mov dword ptr [esi + 0x15c], edx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 93feef: sub edx, ecx
        R.m.w32(((R.esi + 0x160) | 0) >>> 0, (R.ebx >>> 0)); // 93fef1: mov dword ptr [esi + 0x160], ebx
        R.ebx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 93fef7: mov ebx, dword ptr [esi + 0x3c]
        R.m.w32(((R.esi + 0x164) | 0) >>> 0, (R.ebp >>> 0)); // 93fefa: mov dword ptr [esi + 0x164], ebp
        R.ebp = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 93ff00: mov ebp, dword ptr [esi + 0x40]
        R.m.w32(((R.esi + 0x158) | 0) >>> 0, (R.edx >>> 0)); // 93ff03: mov dword ptr [esi + 0x158], edx
        pc = 0x93ff2c; continue; // 93ff09: jmp 0x93ff2c
      case 0x93ff0b:
        R.ecx = (((R.ebx * 4) | 0)) | 0; // 93ff0b: lea ecx, [ebx*4]
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.edx >>> 0)); // 93ff12: mov dword ptr [esi + 0xcc], edx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 93ff18: sub edx, ecx
        R.m.w32(((R.esi + 0xd0) | 0) >>> 0, (R.ebx >>> 0)); // 93ff1a: mov dword ptr [esi + 0xd0], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.edx >>> 0)); // 93ff20: mov dword ptr [esi + 0xc8], edx
        R.m.w32(((R.esi + 0xd4) | 0) >>> 0, (R.ebp >>> 0)); // 93ff26: mov dword ptr [esi + 0xd4], ebp
        pc = 0x93ff2c; continue;
      case 0x93ff2c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93ff2c: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 93ff2d: cmp eax, 2
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93ff30: mov dword ptr [esp + 0x34], eax
        if (R.cL) { pc = 0x93fe7a; continue; } // 93ff34: jl 0x93fe7a
        pc = 0x93ff3a; continue;
      case 0x93ff3a:
        R.push((R.esi >>> 0)); // 93ff3a: push esi
        R.m.w32(((R.esi + 0x21f4) | 0) >>> 0, 0x0); // 93ff3b: mov dword ptr [esi + 0x21f4], 0
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 93ff45: call 0x940160
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93ff4a: mov cl, byte ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93ff4e: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93ff51: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 93ff53: cmp cl, 3
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 93ff56: mov dword ptr [esi + 0x1c], eax
        if (R.zf) { pc = 0x94014b; continue; } // 93ff59: je 0x94014b
        pc = 0x93ff5f; continue;
      case 0x93ff5f:
        R.edx = (R.m.u32(((R.esi + 0x2216) | 0) >>> 0)) | 0; // 93ff5f: mov edx, dword ptr [esi + 0x2216]
        R.ecx = (R.m.u32(((R.esi + 0x221a) | 0) >>> 0)) | 0; // 93ff65: mov ecx, dword ptr [esi + 0x221a]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 93ff6b: mov dword ptr [esp + 0x2c], edx
        R.edx = (R.m.u32(((R.esi + 0x221e) | 0) >>> 0)) | 0; // 93ff6f: mov edx, dword ptr [esi + 0x221e]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93ff75: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 93ff79: mov dword ptr [esp + 0x44], edx
        pc = 0x93ff7d; continue;
      case 0x93ff7d:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 93ff7d: mov dword ptr [esp + 0x34], eax
        pc = 0x93ff81; continue;
      case 0x93ff81:
        R.ecx = (((R.m.u16(((R.esi + 0x2214) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ff81: movsx ecx, word ptr [esi + 0x2214]
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93ff88: mov eax, dword ptr [esp + 0x34]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 93ff8c: cmp eax, ecx
        if (!R.cL) { pc = 0x94014b; continue; } // 93ff8e: jge 0x94014b
        pc = 0x93ff94; continue;
      case 0x93ff94:
        R.edx = (R.m.u32(((R.esi + 0x220c) | 0) >>> 0)) | 0; // 93ff94: mov edx, dword ptr [esi + 0x220c]
        R.ecx = (R.m.u32(((R.esi + 0x2210) | 0) >>> 0)) | 0; // 93ff9a: mov ecx, dword ptr [esi + 0x2210]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ffa0: movsx edx, word ptr [edx + eax*2]
        R.edi = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93ffa4: movsx edi, word ptr [ecx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93ffa8: mov eax, dword ptr [esp + 0x44]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 93ffac: mov dword ptr [esp + 0x3c], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 93ffb0: mov dword ptr [esp + 0x40], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 93ffb4: mov dword ptr [esp + 0x20], edi
        R.sub(R.m.u8(((R.edx + R.eax) | 0) >>> 0), 0x0, 8); // 93ffb8: cmp byte ptr [edx + eax], 0
        if (R.zf) { pc = 0x93ffd5; continue; } // 93ffbc: je 0x93ffd5
        pc = 0x93ffbe; continue;
      case 0x93ffbe:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93ffbe: mov ecx, dword ptr [esp + 0x2c]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 93ffc2: or edi, 0xffffffff
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93ffc5: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 93ffc7: xor ebp, ebp
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 93ffc9: mov eax, dword ptr [ecx + edx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93ffcc: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 93ffd0: mov ecx, dword ptr [ecx + edx*4]
        pc = 0x94000b; continue; // 93ffd3: jmp 0x94000b
      case 0x93ffd5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93ffd5: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93ffd9: mov ecx, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 93ffdd: mov ebp, dword ptr [eax + edx*4]
        R.ebx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 93ffe0: mov ebx, dword ptr [ecx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93ffe3: mov edx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 93ffe7: mov eax, dword ptr [eax + edi*4]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 93ffea: mov ecx, dword ptr [ecx + edi*4]
        R.sub(R.m.u8(((R.edi + R.edx) | 0) >>> 0), 0x0, 8); // 93ffed: cmp byte ptr [edi + edx], 0
        if (!R.zf) { pc = 0x93ffff; continue; } // 93fff1: jne 0x93ffff
        pc = 0x93fff3; continue;
      case 0x93fff3:
        R.eax = (((R.eax + R.ebp + 0x1) | 0)) | 0; // 93fff3: lea eax, [eax + ebp + 1]
        R.ecx = (((R.ebx + R.ecx + 0x1) | 0)) | 0; // 93fff7: lea ecx, [ebx + ecx + 1]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93fffb: sar eax, 1
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 93fffd: sar ecx, 1
        pc = 0x93ffff; continue;
      case 0x93ffff:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93ffff: mov edx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 940003: mov edi, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 940007: mov dword ptr [esp + 0x40], edx
        pc = 0x94000b; continue;
      case 0x94000b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 94000b: test edi, edi
        if (R.cL) { pc = 0x9400d8; continue; } // 94000d: jl 0x9400d8
        pc = 0x940013; continue;
      case 0x940013:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940013: mov edx, dword ptr [esp + 0x20]
        R.esi = (((R.edi + 0x1) | 0)) | 0; // 940017: lea esi, [edi + 1]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 94001a: cmp esi, edx
        if (R.cLE) { pc = 0x940022; continue; } // 94001c: jle 0x940022
        pc = 0x94001e; continue;
      case 0x94001e:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 94001e: mov esi, dword ptr [esp + 0x3c]
        pc = 0x940022; continue;
      case 0x940022:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940022: mov edx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 940026: mov edx, dword ptr [edx + esi*4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 940029: mov dword ptr [esp + 0x38], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 94002d: mov edx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 940031: mov edx, dword ptr [edx + esi*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 940034: mov dword ptr [esp + 0x1c], edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 940038: mov edx, dword ptr [esp + 0x44]
        R.sub(R.m.u8(((R.esi + R.edx) | 0) >>> 0), 0x0, 8); // 94003c: cmp byte ptr [esi + edx], 0
        if (!R.zf) { pc = 0x9400a3; continue; } // 940040: jne 0x9400a3
        pc = 0x940042; continue;
      case 0x940042:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940042: mov edx, dword ptr [esp + 0x38]
        R.edx = (((R.edx + R.ebp + 0x1) | 0)) | 0; // 940046: lea edx, [edx + ebp + 1]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 94004a: sar edx, 1
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 94004c: mov dword ptr [esp + 0x40], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 940050: mov edx, dword ptr [esp + 0x1c]
        R.edx = (((R.edx + R.ebx + 0x1) | 0)) | 0; // 940054: lea edx, [edx + ebx + 1]
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 940058: sar edx, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 94005a: mov dword ptr [esp + 0x24], edx
        R.push((R.edx >>> 0)); // 94005e: push edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 94005f: mov edx, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 940063: push edx
        R.push((R.ebx >>> 0)); // 940064: push ebx
        R.push((R.ebp >>> 0)); // 940065: push ebp
        R.push((R.ecx >>> 0)); // 940066: push ecx
        R.push((R.eax >>> 0)); // 940067: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940068: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 94006c: push eax
        R.call(0x940820, { n: 7, thisEcx: false, calleeClean: false }); // 94006d: call 0x940820
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 940072: mov eax, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 940076: add esp, 0x1c
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 940079: cmp esi, eax
        if (R.zf) { pc = 0x94012f; continue; } // 94007b: je 0x94012f
        pc = 0x940081; continue;
      case 0x940081:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940081: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940085: mov ecx, dword ptr [esp + 0x24]
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940089: mov ebp, dword ptr [esp + 0x38]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 94008d: mov ebx, dword ptr [esp + 0x1c]
        R.edx = ((R.edi >>> 0)) | 0; // 940091: mov edx, edi
        R.edi = ((R.esi >>> 0)) | 0; // 940093: mov edi, esi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 940095: test esi, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 940097: mov dword ptr [esp + 0x40], edx
        if (!R.cL) { pc = 0x940013; continue; } // 94009b: jge 0x940013
        pc = 0x9400a1; continue;
      case 0x9400a1:
        pc = 0x9400d4; continue; // 9400a1: jmp 0x9400d4
      case 0x9400a3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9400a3: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 9400a7: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9400a8: mov edx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 9400ac: push edx
        R.push((R.ebx >>> 0)); // 9400ad: push ebx
        R.push((R.ebp >>> 0)); // 9400ae: push ebp
        R.push((R.ecx >>> 0)); // 9400af: push ecx
        R.push((R.eax >>> 0)); // 9400b0: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9400b1: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 9400b5: push eax
        R.call(0x940820, { n: 7, thisEcx: false, calleeClean: false }); // 9400b6: call 0x940820
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 9400bb: mov eax, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 9400bf: add esp, 0x1c
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 9400c2: cmp esi, eax
        if (R.zf) { pc = 0x94012f; continue; } // 9400c4: je 0x94012f
        pc = 0x9400c6; continue;
      case 0x9400c6:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9400c6: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9400ca: mov ecx, dword ptr [esp + 0x1c]
        R.edx = ((R.esi >>> 0)) | 0; // 9400ce: mov edx, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 9400d0: mov dword ptr [esp + 0x40], edx
        pc = 0x9400d4; continue;
      case 0x9400d4:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9400d4: mov esi, dword ptr [esp + 0x10]
        pc = 0x9400d8; continue;
      case 0x9400d8:
        R.edi = (((R.edx + 0x1) | 0)) | 0; // 9400d8: lea edi, [edx + 1]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9400db: mov edx, dword ptr [esp + 0x20]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 9400df: cmp edi, edx
        if (R.cLE) { pc = 0x9400e7; continue; } // 9400e1: jle 0x9400e7
        pc = 0x9400e3; continue;
      case 0x9400e3:
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9400e3: mov edi, dword ptr [esp + 0x3c]
        pc = 0x9400e7; continue;
      case 0x9400e7:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9400e7: mov edx, dword ptr [esp + 0x2c]
        R.ebp = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 9400eb: mov ebp, dword ptr [edx + edi*4]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9400ee: mov edx, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 9400f2: mov ebx, dword ptr [edx + edi*4]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 9400f5: mov edx, dword ptr [esp + 0x44]
        R.sub(R.m.u8(((R.edi + R.edx) | 0) >>> 0), 0x0, 8); // 9400f9: cmp byte ptr [edi + edx], 0
        if (R.zf) { pc = 0x940120; continue; } // 9400fd: je 0x940120
        pc = 0x9400ff; continue;
      case 0x9400ff:
        R.push((R.ebx >>> 0)); // 9400ff: push ebx
        R.push((R.ebp >>> 0)); // 940100: push ebp
        R.push((R.ecx >>> 0)); // 940101: push ecx
        R.push((R.eax >>> 0)); // 940102: push eax
        R.push((R.esi >>> 0)); // 940103: push esi
        R.call(0x940290, { n: 5, thisEcx: false, calleeClean: false }); // 940104: call 0x940290
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 940109: mov eax, dword ptr [esp + 0x50]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 94010d: add esp, 0x14
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 940110: cmp edi, eax
        if (R.zf) { pc = 0x940141; continue; } // 940112: je 0x940141
        pc = 0x940114; continue;
      case 0x940114:
        R.edx = ((R.edi >>> 0)) | 0; // 940114: mov edx, edi
        R.eax = ((R.ebp >>> 0)) | 0; // 940116: mov eax, ebp
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 940118: mov dword ptr [esp + 0x40], edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 94011c: mov ecx, ebx
        pc = 0x9400d8; continue; // 94011e: jmp 0x9400d8
      case 0x940120:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 940120: cmp edi, dword ptr [esp + 0x3c]
        if (R.zf) { pc = 0x940141; continue; } // 940124: je 0x940141
        pc = 0x940126; continue;
      case 0x940126:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940126: mov edx, dword ptr [esp + 0x40]
        pc = 0x94000b; continue; // 94012a: jmp 0x94000b
      case 0x94012f:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 94012f: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 940133: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 940137: inc eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 940138: mov dword ptr [esp + 0x34], eax
        pc = 0x93ff81; continue; // 94013c: jmp 0x93ff81
      case 0x940141:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940141: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 940145: inc eax
        pc = 0x93ff7d; continue; // 940146: jmp 0x93ff7d
      case 0x94014b:
        R.eax = ((R.esi >>> 0)) | 0; // 94014b: mov eax, esi
        R.edi = (R.pop()) | 0; // 94014d: pop edi
        R.esi = (R.pop()) | 0; // 94014e: pop esi
        R.ebp = (R.pop()) | 0; // 94014f: pop ebp
        R.ebx = (R.pop()) | 0; // 940150: pop ebx
        R.ecx = (R.pop()) | 0; // 940151: pop ecx
        return R.ret(0); // 940152: ret 
      default: throw new Error(`f_93fd10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
