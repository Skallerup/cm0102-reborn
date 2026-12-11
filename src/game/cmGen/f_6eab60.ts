// 0x6eab60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6eab60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6eab60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6eab60:
        R.push((R.ebx >>> 0)); // 6eab60: push ebx
        R.push((R.esi >>> 0)); // 6eab61: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6eab62: mov esi, dword ptr [esp + 0xc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6eab66: xor eax, eax
        R.push((R.edi >>> 0)); // 6eab68: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6eab69: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eab6b: mov al, byte ptr [esi + 0x14]
        R.push((R.eax >>> 0)); // 6eab6e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eab6f: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6eab74: mov ecx, dword ptr [edi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eab77: add esp, 4
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6eab7a: test ecx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6eab7c: mov bl, al
        if (R.zf) { pc = 0x6eaba3; continue; } // 6eab7e: je 0x6eaba3
        pc = 0x6eab80; continue;
      case 0x6eab80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eab80: mov al, byte ptr [ecx + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 6eab83: cmp al, 0x12
        if (R.cLE) { pc = 0x6eab8c; continue; } // 6eab85: jle 0x6eab8c
        pc = 0x6eab87; continue;
      case 0x6eab87:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6eab87: add bl, 2
        pc = 0x6eaba3; continue; // 6eab8a: jmp 0x6eaba3
      case 0x6eab8c:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6eab8c: cmp al, 0xc
        if (R.cLE) { pc = 0x6eab94; continue; } // 6eab8e: jle 0x6eab94
        pc = 0x6eab90; continue;
      case 0x6eab90:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6eab90: inc bl
        pc = 0x6eaba3; continue; // 6eab92: jmp 0x6eaba3
      case 0x6eab94:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6eab94: cmp al, 6
        if (!R.cLE) { pc = 0x6eaba3; continue; } // 6eab96: jg 0x6eaba3
        pc = 0x6eab98; continue;
      case 0x6eab98:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6eab98: cmp al, 2
        if (R.cLE) { pc = 0x6eaba0; continue; } // 6eab9a: jle 0x6eaba0
        pc = 0x6eab9c; continue;
      case 0x6eab9c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6eab9c: dec bl
        pc = 0x6eaba3; continue; // 6eab9e: jmp 0x6eaba3
      case 0x6eaba0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6eaba0: add bl, 0xfe
        pc = 0x6eaba3; continue;
      case 0x6eaba3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eaba3: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6eaba7: cmp al, 1
        if (R.zf) { pc = 0x6eabe7; continue; } // 6eaba9: je 0x6eabe7
        pc = 0x6eabab; continue;
      case 0x6eabab:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6eabab: cmp al, 6
        if (R.zf) { pc = 0x6eabe7; continue; } // 6eabad: je 0x6eabe7
        pc = 0x6eabaf; continue;
      case 0x6eabaf:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6eabaf: cmp al, 2
        if (!R.zf) { pc = 0x6eabbd; continue; } // 6eabb1: jne 0x6eabbd
        pc = 0x6eabb3; continue;
      case 0x6eabb3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6eabb3: add bl, 0xa
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x8); // 6eabb6: mov byte ptr [esp + 0x10], 8
        pc = 0x6eabef; continue; // 6eabbb: jmp 0x6eabef
      case 0x6eabbd:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6eabbd: cmp al, 3
        if (!R.zf) { pc = 0x6eabcb; continue; } // 6eabbf: jne 0x6eabcb
        pc = 0x6eabc1; continue;
      case 0x6eabc1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 6eabc1: add bl, 7
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 6eabc4: mov byte ptr [esp + 0x10], 1
        pc = 0x6eabef; continue; // 6eabc9: jmp 0x6eabef
      case 0x6eabcb:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6eabcb: cmp al, 4
        if (!R.zf) { pc = 0x6eabd9; continue; } // 6eabcd: jne 0x6eabd9
        pc = 0x6eabcf; continue;
      case 0x6eabcf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 6eabcf: add bl, 0x64
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xc); // 6eabd2: mov byte ptr [esp + 0x10], 0xc
        pc = 0x6eabef; continue; // 6eabd7: jmp 0x6eabef
      case 0x6eabd9:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6eabd9: cmp al, 5
        if (!R.zf) { pc = 0x6eabef; continue; } // 6eabdb: jne 0x6eabef
        pc = 0x6eabdd; continue;
      case 0x6eabdd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x64, 8)) & 0xff) << 0)) | 0; // 6eabdd: add bl, 0x64
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0xc); // 6eabe0: mov byte ptr [esp + 0x10], 0xc
        pc = 0x6eabef; continue; // 6eabe5: jmp 0x6eabef
      case 0x6eabe7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6eabe7: add bl, 4
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x5); // 6eabea: mov byte ptr [esp + 0x10], 5
        pc = 0x6eabef; continue;
      case 0x6eabef:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eabef: mov dl, byte ptr [esi + 0x24]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6eabf2: test dl, dl
        if (R.zf) { pc = 0x6eac20; continue; } // 6eabf4: je 0x6eac20
        pc = 0x6eabf6; continue;
      case 0x6eabf6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6eabf6: cmp al, 1
        if (R.zf) { pc = 0x6eabfe; continue; } // 6eabf8: je 0x6eabfe
        pc = 0x6eabfa; continue;
      case 0x6eabfa:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6eabfa: cmp al, 6
        if (!R.zf) { pc = 0x6eac20; continue; } // 6eabfc: jne 0x6eac20
        pc = 0x6eabfe; continue;
      case 0x6eabfe:
        R.ecx = (((R.m.u8(((R.ecx + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eabfe: movsx ecx, byte ptr [ecx + 0x24]
        R.push((R.ecx >>> 0)); // 6eac02: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eac03: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eac08: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eac0b: test eax, eax
        if (R.zf) { pc = 0x6eac1c; continue; } // 6eac0d: je 0x6eac1c
        pc = 0x6eac0f; continue;
      case 0x6eac0f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6eac0f: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 6eac13: pop edi
        R.esi = (R.pop()) | 0; // 6eac14: pop esi
        R.ebx = (R.pop()) | 0; // 6eac15: pop ebx
        R.m.w8(((R.edx) | 0) >>> 0, 0x9); // 6eac16: mov byte ptr [edx], 9
        return R.ret(4); // 6eac19: ret 0x10
      case 0x6eac1c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac1c: mov al, byte ptr [esp + 0x18]
        pc = 0x6eac20; continue;
      case 0x6eac20:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6eac20: cmp al, 1
        if (R.zf) { pc = 0x6eacb9; continue; } // 6eac22: je 0x6eacb9
        pc = 0x6eac28; continue;
      case 0x6eac28:
        R.push(0xf); // 6eac28: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eac2a: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eac2f: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 6eac32: add eax, 7
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eac35: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6eac38: cmp ecx, eax
        if (R.cLE) { pc = 0x6eacb9; continue; } // 6eac3a: jle 0x6eacb9
        pc = 0x6eac3c; continue;
      case 0x6eac3c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac3c: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eac3f: test al, al
        if (R.cL) { pc = 0x6eac7e; continue; } // 6eac41: jl 0x6eac7e
        pc = 0x6eac43; continue;
      case 0x6eac43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac43: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eac47: test al, al
        if (!R.zf) { pc = 0x6eac7e; continue; } // 6eac49: jne 0x6eac7e
        pc = 0x6eac4b; continue;
      case 0x6eac4b:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6eac4b: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfc18, 16)); // 6eac4f: add word ptr [esi + 0x35], 0xfc18
        R.m.w8(((R.edx) | 0) >>> 0, 0x4); // 6eac55: mov byte ptr [edx], 4
        R.eax = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eac58: movsx eax, byte ptr [esi + 0x23]
        R.ecx = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eac5c: movsx ecx, byte ptr [esi + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6eac60: add eax, ecx
        if (!R.zf) { pc = 0x6eac71; continue; } // 6eac62: jne 0x6eac71
        pc = 0x6eac64; continue;
      case 0x6eac64:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac64: mov dl, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6eac68: pop edi
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6eac69: mov byte ptr [esi + 0x25], dl
        R.esi = (R.pop()) | 0; // 6eac6c: pop esi
        R.ebx = (R.pop()) | 0; // 6eac6d: pop ebx
        return R.ret(4); // 6eac6e: ret 0x10
      case 0x6eac71:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac71: mov al, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6eac75: pop edi
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6eac76: mov byte ptr [esi + 0x26], al
        R.esi = (R.pop()) | 0; // 6eac79: pop esi
        R.ebx = (R.pop()) | 0; // 6eac7a: pop ebx
        return R.ret(4); // 6eac7b: ret 0x10
      case 0x6eac7e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eac7e: mov cl, byte ptr [esp + 0x10]
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 6eac82: cmp cl, 0xc
        if (R.zf) { pc = 0x6eac90; continue; } // 6eac85: je 0x6eac90
        pc = 0x6eac87; continue;
      case 0x6eac87:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6eac87: cmp cl, 8
        if (!R.zf) { pc = 0x6ead96; continue; } // 6eac8a: jne 0x6ead96
        pc = 0x6eac90; continue;
      case 0x6eac90:
        R.edx = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eac90: movsx edx, byte ptr [esi + 0x23]
        R.eax = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eac94: movsx eax, byte ptr [esi + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6eac98: add eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 6eac9a: cmp eax, 1
        if (!R.cLE) { pc = 0x6eaca8; continue; } // 6eac9d: jg 0x6eaca8
        pc = 0x6eac9f; continue;
      case 0x6eac9f:
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eac9f: mov byte ptr [esi + 0x25], cl
        R.edi = (R.pop()) | 0; // 6eaca2: pop edi
        R.esi = (R.pop()) | 0; // 6eaca3: pop esi
        R.ebx = (R.pop()) | 0; // 6eaca4: pop ebx
        return R.ret(4); // 6eaca5: ret 0x10
      case 0x6eaca8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6eaca8: test eax, eax
        if (R.zf) { pc = 0x6ead96; continue; } // 6eacaa: je 0x6ead96
        pc = 0x6eacb0; continue;
      case 0x6eacb0:
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6eacb0: mov byte ptr [esi + 0x26], cl
        R.edi = (R.pop()) | 0; // 6eacb3: pop edi
        R.esi = (R.pop()) | 0; // 6eacb4: pop esi
        R.ebx = (R.pop()) | 0; // 6eacb5: pop ebx
        return R.ret(4); // 6eacb6: ret 0x10
      case 0x6eacb9:
        R.eax = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6eacb9: movsx eax, byte ptr [esi + 0x24]
        R.ecx = (((R.eax + R.eax * 2 + 0x5) | 0)) | 0; // 6eacbd: lea ecx, [eax + eax*2 + 5]
        R.push((R.ecx >>> 0)); // 6eacc1: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6eacc2: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6eacc7: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6eacca: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6eaccd: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6eacd0: cmp edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eacd2: mov al, byte ptr [esi + 0x19]
        if (R.cLE) { pc = 0x6ead83; continue; } // 6eacd5: jle 0x6ead83
        pc = 0x6eacdb; continue;
      case 0x6eacdb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eacdb: test al, al
        if (R.cL) { pc = 0x6ead96; continue; } // 6eacdd: jl 0x6ead96
        pc = 0x6eace3; continue;
      case 0x6eace3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6eace3: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6eace7: test al, al
        if (!R.zf) { pc = 0x6ead96; continue; } // 6eace9: jne 0x6ead96
        pc = 0x6eacef; continue;
      case 0x6eacef:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6eacef: mov eax, dword ptr [edi]
        R.fpush(1.0); // 6eacf1: fld dword ptr [0x968e70]
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6eacf7: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6eacfe: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6ead03: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6ead05: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6ead07: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6ead09: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6ead0c: add edx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), 0x2d, 16); // 6ead0e: cmp dx, 0x2d
        if (R.cLE) { pc = 0x6ead27; continue; } // 6ead12: jle 0x6ead27
        pc = 0x6ead14; continue;
      case 0x6ead14:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6ead14: movsx edx, dx
        R.fpop(); // 6ead17: fstp st(0)
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6ead19: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6ead1d: fild dword ptr [esp + 0x1c]
        R.st[0] = 45.0 / R.st[0]; // 6ead21: fdivr dword ptr [0x96d64c]
        pc = 0x6ead27; continue;
      case 0x6ead27:
        R.st[0] = R.st[0] * -225.0; // 6ead27: fmul dword ptr [0x96d648]
        R.ftol(); // 6ead2d: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6ead32: add word ptr [esi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ead36: mov al, byte ptr [esi + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ead39: test al, al
        if (R.zf) { pc = 0x6ead4b; continue; } // 6ead3b: je 0x6ead4b
        pc = 0x6ead3d; continue;
      case 0x6ead3d:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ead3d: inc al
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6ead3f: mov byte ptr [esi + 0x24], al
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ead42: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 6ead46: mov byte ptr [eax], 3
        pc = 0x6ead56; continue; // 6ead49: jmp 0x6ead56
      case 0x6ead4b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ead4b: mov ecx, dword ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x1); // 6ead4f: mov byte ptr [esi + 0x24], 1
        R.m.w8(((R.ecx) | 0) >>> 0, 0x2); // 6ead53: mov byte ptr [ecx], 2
        pc = 0x6ead56; continue;
      case 0x6ead56:
        R.edx = (((R.m.u8(((R.esi + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ead56: movsx edx, byte ptr [esi + 0x23]
        R.eax = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ead5a: movsx eax, byte ptr [esi + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6ead5e: add eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 6ead60: cmp eax, 1
        if (!R.zf) { pc = 0x6ead72; continue; } // 6ead63: jne 0x6ead72
        pc = 0x6ead65; continue;
      case 0x6ead65:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ead65: mov cl, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6ead69: pop edi
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6ead6a: mov byte ptr [esi + 0x25], cl
        R.esi = (R.pop()) | 0; // 6ead6d: pop esi
        R.ebx = (R.pop()) | 0; // 6ead6e: pop ebx
        return R.ret(4); // 6ead6f: ret 0x10
      case 0x6ead72:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ead72: test eax, eax
        if (R.zf) { pc = 0x6ead96; continue; } // 6ead74: je 0x6ead96
        pc = 0x6ead76; continue;
      case 0x6ead76:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ead76: mov dl, byte ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6ead7a: pop edi
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ead7b: mov byte ptr [esi + 0x26], dl
        R.esi = (R.pop()) | 0; // 6ead7e: pop esi
        R.ebx = (R.pop()) | 0; // 6ead7f: pop ebx
        return R.ret(4); // 6ead80: ret 0x10
      case 0x6ead83:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ead83: test al, al
        if (R.cL) { pc = 0x6ead96; continue; } // 6ead85: jl 0x6ead96
        pc = 0x6ead87; continue;
      case 0x6ead87:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ead87: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ead8b: test al, al
        if (!R.zf) { pc = 0x6ead96; continue; } // 6ead8d: jne 0x6ead96
        pc = 0x6ead8f; continue;
      case 0x6ead8f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6ead8f: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.eax) | 0) >>> 0, 0x9); // 6ead93: mov byte ptr [eax], 9
        pc = 0x6ead96; continue;
      case 0x6ead96:
        R.edi = (R.pop()) | 0; // 6ead96: pop edi
        R.esi = (R.pop()) | 0; // 6ead97: pop esi
        R.ebx = (R.pop()) | 0; // 6ead98: pop ebx
        return R.ret(4); // 6ead99: ret 0x10
      default: throw new Error(`f_6eab60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
