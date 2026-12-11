// 0x7dd010 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 549f70=4tc, 54a110=0t, 54a3f0=0t, 54c5b0=2tc, 556940=2tc, 557280=3c, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7dd010(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7dd010;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7dd010:
        R.push(0xffffffff); // 7dd010: push -1
        R.push(0x95ffa0); // 7dd012: push 0x95ffa0
        R.eax = (0) | 0; // 7dd017: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7dd01d: push eax
        /* fs */ // 7dd01e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40, 32)) | 0; // 7dd025: sub esp, 0x40
        R.push((R.ebx >>> 0)); // 7dd028: push ebx
        R.push((R.ebp >>> 0)); // 7dd029: push ebp
        R.push((R.esi >>> 0)); // 7dd02a: push esi
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 7dd02b: mov esi, dword ptr [esp + 0x5c]
        R.push((R.edi >>> 0)); // 7dd02f: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7dd030: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd032: mov al, byte ptr [esi + 0x2c]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 7dd035: mov byte ptr [esp + 0x12], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd03a: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xff); // 7dd03c: mov byte ptr [esp + 0x13], 0xff
        if (!R.zf) { pc = 0x7dd04e; continue; } // 7dd041: jne 0x7dd04e
        pc = 0x7dd043; continue;
      case 0x7dd043:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd043: mov al, byte ptr [esi + 0x2d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd046: test al, al
        if (R.zf) { pc = 0x7dd2c8; continue; } // 7dd048: je 0x7dd2c8
        pc = 0x7dd04e; continue;
      case 0x7dd04e:
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7dd04e: mov ebp, dword ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd052: mov ax, word ptr [ebp + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd056: mov cx, word ptr [ebp + 0x2a]
        R.push((R.eax >>> 0)); // 7dd05a: push eax
        R.push((R.ecx >>> 0)); // 7dd05b: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7dd05c: lea ecx, [esp + 0x24]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7dd060: call 0x549ef0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd065: mov dx, word ptr [ebp + 0x2c]
        R.push(0xffffffff); // 7dd069: push -1
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7dd06b: inc dx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7dd06d: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 7dd071: push edx
        R.push(0x3); // 7dd072: push 3
        R.push(0x1); // 7dd074: push 1
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x0); // 7dd076: mov dword ptr [esp + 0x68], 0
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7dd07e: call 0x549f70
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x1); // 7dd083: mov byte ptr [esp + 0x58], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd088: xor bl, bl
        pc = 0x7dd08a; continue;
      case 0x7dd08a:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7dd08a: lea ecx, [esp + 0x14]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 7dd08e: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 7dd093: cmp ax, 6
        if (!R.zf) { pc = 0x7dd09b; continue; } // 7dd097: jne 0x7dd09b
        pc = 0x7dd099; continue;
      case 0x7dd099:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd099: inc bl
        pc = 0x7dd09b; continue;
      case 0x7dd09b:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 7dd09b: lea eax, [esp + 0x2c]
        R.push(0x1); // 7dd09f: push 1
        R.push((R.eax >>> 0)); // 7dd0a1: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7dd0a2: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7dd0a6: call 0x54c5b0
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7dd0ab: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 7dd0af: push eax
        R.push((R.ecx >>> 0)); // 7dd0b0: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7dd0b1: lea ecx, [esp + 0x1c]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x2); // 7dd0b5: mov byte ptr [esp + 0x60], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7dd0ba: call 0x417c10
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 7dd0bf: cmp bl, 2
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x1); // 7dd0c2: mov byte ptr [esp + 0x58], 1
        if (R.cL) { pc = 0x7dd08a; continue; } // 7dd0c7: jl 0x7dd08a
        pc = 0x7dd0c9; continue;
      case 0x7dd0c9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd0c9: mov dx, word ptr [ebp + 0x2c]
        R.push(0xffffffff); // 7dd0cd: push -1
        R.edx = ((R.edx & 0xffff0000) | (((R.incdec(((R.edx >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 7dd0cf: inc dx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7dd0d1: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 7dd0d5: push edx
        R.push(0x2); // 7dd0d6: push 2
        R.push(0x1); // 7dd0d8: push 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7dd0da: call 0x549f70
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd0df: mov eax, dword ptr [esi]
        R.push(0x1); // 7dd0e1: push 1
        R.push((R.eax >>> 0)); // 7dd0e3: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7dd0e4: mov ecx, edi
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x3); // 7dd0e6: mov byte ptr [esp + 0x60], 3
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 7dd0eb: call 0x7e82e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd0f0: mov bl, byte ptr [esi + 0x2c]
        R.edi = ((R.eax >>> 0)) | 0; // 7dd0f3: mov edi, eax
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7dd0f5: test bl, bl
        if (R.zf) { pc = 0x7dd190; continue; } // 7dd0f7: je 0x7dd190
        pc = 0x7dd0fd; continue;
      case 0x7dd0fd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd0fd: mov cl, byte ptr [edi + 4]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 7dd100: cmp cl, 5
        if (!R.cf) { pc = 0x7dd109; continue; } // 7dd103: jae 0x7dd109
        pc = 0x7dd105; continue;
      case 0x7dd105:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7dd105: mov al, 5
        pc = 0x7dd136; continue; // 7dd107: jmp 0x7dd136
      case 0x7dd109:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7dd109: cmp cl, 0xa
        if (!R.cf) { pc = 0x7dd112; continue; } // 7dd10c: jae 0x7dd112
        pc = 0x7dd10e; continue;
      case 0x7dd10e:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 7dd10e: mov al, 0xa
        pc = 0x7dd136; continue; // 7dd110: jmp 0x7dd136
      case 0x7dd112:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 7dd112: cmp cl, 0xf
        if (!R.cf) { pc = 0x7dd11b; continue; } // 7dd115: jae 0x7dd11b
        pc = 0x7dd117; continue;
      case 0x7dd117:
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 7dd117: mov al, 0xf
        pc = 0x7dd136; continue; // 7dd119: jmp 0x7dd136
      case 0x7dd11b:
        R.eax = ((R.ecx >>> 0)) | 0; // 7dd11b: mov eax, ecx
        R.ebp = (0x5) | 0; // 7dd11d: mov ebp, 5
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7dd122: and eax, 0xff
        R.edx = R.eax < 0 ? -1 : 0; // 7dd127: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7dd128: idiv ebp
        R.ebp = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7dd12a: mov ebp, dword ptr [esp + 0x64]
        R.eax = ((R.edx >>> 0)) | 0; // 7dd12e: mov eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7dd130: mov dl, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd132: inc al
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 7dd134: imul dl
        pc = 0x7dd136; continue;
      case 0x7dd136:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd136: add cl, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7dd138: movsx edx, al
        R.ebx = ((R.ecx >>> 0)) | 0; // 7dd13b: mov ebx, ecx
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7dd13d: mov byte ptr [edi + 4], cl
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 7dd140: and ebx, 0xff
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 7dd146: cmp ebx, edx
        if (R.cL) { pc = 0x7dd190; continue; } // 7dd148: jl 0x7dd190
        pc = 0x7dd14a; continue;
      case 0x7dd14a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7dd14a: cmp al, 5
        if (!R.zf) { pc = 0x7dd168; continue; } // 7dd14c: jne 0x7dd168
        pc = 0x7dd14e; continue;
      case 0x7dd14e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd14e: mov ax, word ptr [esp + 0x26]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd153: mov bx, word ptr [esp + 0x1e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7dd158: cmp ax, bx
        if (!R.cBE) { pc = 0x7dd1a9; continue; } // 7dd15b: ja 0x7dd1a9
        pc = 0x7dd15d; continue;
      case 0x7dd15d:
        if (R.cf) { pc = 0x7dd190; continue; } // 7dd15d: jb 0x7dd190
        pc = 0x7dd15f; continue;
      case 0x7dd15f:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd15f: mov bx, word ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7dd164: xor eax, eax
        pc = 0x7dd184; continue; // 7dd166: jmp 0x7dd184
      case 0x7dd168:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7dd168: cmp al, 0xa
        if (!R.zf) { pc = 0x7dd1a7; continue; } // 7dd16a: jne 0x7dd1a7
        pc = 0x7dd16c; continue;
      case 0x7dd16c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd16c: mov ax, word ptr [esp + 0x16]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd171: mov bx, word ptr [esp + 0x1e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 7dd176: cmp ax, bx
        if (!R.cBE) { pc = 0x7dd1a9; continue; } // 7dd179: ja 0x7dd1a9
        pc = 0x7dd17b; continue;
      case 0x7dd17b:
        if (R.cf) { pc = 0x7dd190; continue; } // 7dd17b: jb 0x7dd190
        pc = 0x7dd17d; continue;
      case 0x7dd17d:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7dd17d: mov bx, word ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7dd182: xor eax, eax
        pc = 0x7dd184; continue;
      case 0x7dd184:
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 7dd184: cmp bx, word ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7dd189: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7dd18c: test eax, eax
        if (!R.zf) { pc = 0x7dd1a9; continue; } // 7dd18e: jne 0x7dd1a9
        pc = 0x7dd190; continue;
      case 0x7dd190:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd190: mov bl, byte ptr [esp + 0x12]
        pc = 0x7dd194; continue;
      case 0x7dd194:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd194: mov al, byte ptr [esi + 0x2d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd197: test al, al
        if (R.zf) { pc = 0x7dd1fd; continue; } // 7dd199: je 0x7dd1fd
        pc = 0x7dd19b; continue;
      case 0x7dd19b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd19b: mov al, byte ptr [esi + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7dd19e: test al, al
        if (!R.zf) { pc = 0x7dd1c6; continue; } // 7dd1a0: jne 0x7dd1c6
        pc = 0x7dd1a2; continue;
      case 0x7dd1a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd1a2: mov al, byte ptr [esi + 0x2e]
        pc = 0x7dd1d1; continue; // 7dd1a5: jmp 0x7dd1d1
      case 0x7dd1a7:
        if (R.cLE) { pc = 0x7dd190; continue; } // 7dd1a7: jle 0x7dd190
        pc = 0x7dd1a9; continue;
      case 0x7dd1a9:
        R.eax = (0x66666667) | 0; // 7dd1a9: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 7dd1ae: mov byte ptr [esp + 0x13], 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7dd1b3: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7dd1b5: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 7dd1b7: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 7dd1b9: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7dd1bb: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 7dd1be: add ebx, eax
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7dd1c0: mov byte ptr [esp + 0x64], cl
        pc = 0x7dd194; continue; // 7dd1c4: jmp 0x7dd194
      case 0x7dd1c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7dd1c6: cmp al, 1
        if (!R.zf) { pc = 0x7dd1cf; continue; } // 7dd1c8: jne 0x7dd1cf
        pc = 0x7dd1ca; continue;
      case 0x7dd1ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd1ca: mov al, byte ptr [esi + 0x2f]
        pc = 0x7dd1d1; continue; // 7dd1cd: jmp 0x7dd1d1
      case 0x7dd1cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 7dd1cf: or al, 0xff
        pc = 0x7dd1d1; continue;
      case 0x7dd1d1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd1d1: inc bl
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7dd1d3: cmp al, 0xff
        if (R.zf) { pc = 0x7dd1e7; continue; } // 7dd1d5: je 0x7dd1e7
        pc = 0x7dd1d7; continue;
      case 0x7dd1d7:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 7dd1d7: cmp al, 0xc
        if (!R.zf) { pc = 0x7dd1e0; continue; } // 7dd1d9: jne 0x7dd1e0
        pc = 0x7dd1db; continue;
      case 0x7dd1db:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7dd1db: add bl, 3
        pc = 0x7dd1e7; continue; // 7dd1de: jmp 0x7dd1e7
      case 0x7dd1e0:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 7dd1e0: cmp al, 9
        if (R.cL) { pc = 0x7dd1e7; continue; } // 7dd1e2: jl 0x7dd1e7
        pc = 0x7dd1e4; continue;
      case 0x7dd1e4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7dd1e4: add bl, 2
        pc = 0x7dd1e7; continue;
      case 0x7dd1e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd1e7: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 7dd1ea: mov byte ptr [esp + 0x13], 2
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7dd1ef: inc al
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x1); // 7dd1f1: mov byte ptr [esp + 0x64], 1
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dd1f6: mov byte ptr [edi + 5], al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 7dd1f9: dec al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd1fb: add bl, al
        pc = 0x7dd1fd; continue;
      case 0x7dd1fd:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7dd1fd: test bl, bl
        if (R.zf) { pc = 0x7dd2c8; continue; } // 7dd1ff: je 0x7dd2c8
        pc = 0x7dd205; continue;
      case 0x7dd205:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7dd205: lea ecx, [esp + 0x40]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7dd209: call 0x54a110
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7dd20e: lea ecx, [esp + 0x34]
        R.push(0xe); // 7dd212: push 0xe
        R.push((R.ecx >>> 0)); // 7dd214: push ecx
        R.ecx = (0xae2c90) | 0; // 7dd215: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x4); // 7dd21a: mov byte ptr [esp + 0x60], 4
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7dd21f: mov byte ptr [esp + 0x44], bl
        R.m.w16(((R.esp + 0x46) | 0) >>> 0, 0xffff); // 7dd223: mov word ptr [esp + 0x46], 0xffff
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, 0x0); // 7dd22a: mov byte ptr [esp + 0x45], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7dd22f: call 0x54c5b0
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 7dd234: lea edx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 7dd238: push eax
        R.push((R.edx >>> 0)); // 7dd239: push edx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 7dd23a: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x5); // 7dd23e: mov byte ptr [esp + 0x60], 5
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7dd243: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd248: mov al, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd24c: mov dl, byte ptr [esi + 0x48]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7dd24f: mov byte ptr [esp + 0x4c], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7dd253: mov al, byte ptr [esp + 0x4f]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x64) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7dd257: movsx cx, byte ptr [esp + 0x64]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 7dd25d: and al, 0xfd
        R.m.w16(((R.esp + 0x4d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7dd25f: mov word ptr [esp + 0x4d], cx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7dd264: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7dd266: sete dl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd269: mov ecx, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 7dd26b: and dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.shl(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7dd26e: shl dl, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfb, 8)) & 0xff) << 0)) | 0; // 7dd271: and al, 0xfb
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, 0x4); // 7dd273: mov byte ptr [esp + 0x58], 4
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7dd278: or dl, al
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 7dd27a: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 7dd27e: push eax
        R.push((R.ecx >>> 0)); // 7dd27f: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7dd280: mov ecx, dword ptr [0xae28f0]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x9); // 7dd286: mov byte ptr [esp + 0x50], 9
        R.m.w8(((R.esp + 0x51) | 0) >>> 0, 0xff); // 7dd28b: mov byte ptr [esp + 0x51], 0xff
        R.m.w8(((R.esp + 0x52) | 0) >>> 0, 0xff); // 7dd290: mov byte ptr [esp + 0x52], 0xff
        R.m.w8(((R.esp + 0x53) | 0) >>> 0, 0xff); // 7dd295: mov byte ptr [esp + 0x53], 0xff
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7dd29a: mov byte ptr [esp + 0x57], dl
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7dd29e: call 0x556940
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7dd2a3: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 7dd2a5: lea edx, [esp + 0x3c]
        R.push((R.ebp >>> 0)); // 7dd2a9: push ebp
        R.push((R.edx >>> 0)); // 7dd2aa: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7dd2ab: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7dd2ae: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7dd2b1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7dd2b4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7dd2b9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7dd2bc: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7dd2bd: mov ecx, dword ptr [0xae28f0]
        R.call(0x557280, { n: 3, thisEcx: false, calleeClean: true }); // 7dd2c3: call 0x557280
        pc = 0x7dd2c8; continue;
      case 0x7dd2c8:
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 7dd2c8: mov ecx, dword ptr [esp + 0x50]
        R.edi = (R.pop()) | 0; // 7dd2cc: pop edi
        R.esi = (R.pop()) | 0; // 7dd2cd: pop esi
        R.ebp = (R.pop()) | 0; // 7dd2ce: pop ebp
        R.ebx = (R.pop()) | 0; // 7dd2cf: pop ebx
        /* fs */ // 7dd2d0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 7dd2d7: add esp, 0x4c
        return R.ret(2); // 7dd2da: ret 8
      default: throw new Error(`f_7dd010: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
