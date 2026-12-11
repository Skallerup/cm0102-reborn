// 0x923970 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_923970(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x923970;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x923970:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 923970: mov ecx, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 923974: push ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 923975: test ecx, ecx
        R.push((R.esi >>> 0)); // 923977: push esi
        if (R.zf) { pc = 0x923b50; continue; } // 923978: je 0x923b50
        pc = 0x92397e; continue;
      case 0x92397e:
        R.esi = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 92397e: mov esi, dword ptr [ecx + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 923981: test esi, esi
        if (R.zf) { pc = 0x923b50; continue; } // 923983: je 0x923b50
        pc = 0x923989; continue;
      case 0x923989:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923989: mov al, byte ptr [esi + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 92398c: test al, al
        if (!R.zf) { pc = 0x923b50; continue; } // 92398e: jne 0x923b50
        pc = 0x923994; continue;
      case 0x923994:
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 923994: mov edx, dword ptr [ecx + 0x10]
        R.ebx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 923997: mov ebx, dword ptr [ecx + 0xc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92399a: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92399c: mov ax, word ptr [ecx + 0x2a]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9239a0: add eax, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9239a2: mov edx, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 9239a4: add eax, ebx
        R.ecx = (0x14) | 0; // 9239a6: mov ecx, 0x14
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9239ab: add eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 9239ad: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 9239ae: idiv ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9239b0: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9239b4: mov al, byte ptr [ecx + 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 9239b7: cmp al, 5
        if (!R.zf) { pc = 0x9239f8; continue; } // 9239b9: jne 0x9239f8
        pc = 0x9239bb; continue;
      case 0x9239bb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9239bb: mov bl, byte ptr [ecx + 2]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 9239be: cmp bl, 1
        if (R.cL) { pc = 0x9239f8; continue; } // 9239c1: jl 0x9239f8
        pc = 0x9239c3; continue;
      case 0x9239c3:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 9239c3: cmp bl, 0x1d
        if (!R.cL) { pc = 0x9239f8; continue; } // 9239c6: jge 0x9239f8
        pc = 0x9239c8; continue;
      case 0x9239c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9239c8: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9239cb: test al, al
        if (R.zf) { pc = 0x9239e1; continue; } // 9239cd: je 0x9239e1
        pc = 0x9239cf; continue;
      case 0x9239cf:
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 9239cf: mov edx, dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 9239d2: pop esi
        R.sub((R.edx >>> 0), 0x6b6c, 32); // 9239d3: cmp edx, 0x6b6c
        R.ebx = (R.pop()) | 0; // 9239d9: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 9239da: setg al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9239dd: inc eax
        return R.ret(2); // 9239de: ret 8
      case 0x9239e1:
        R.ebx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 9239e1: mov ebx, dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 9239e4: pop esi
        R.sub((R.ebx >>> 0), 0x445c, 32); // 9239e5: cmp ebx, 0x445c
        R.ebx = (R.pop()) | 0; // 9239eb: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 9239ec: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9239ef: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf9, 8)) & 0xff) << 0)) | 0; // 9239f0: and al, 0xf9
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 9239f2: add eax, 8
        return R.ret(2); // 9239f5: ret 8
      case 0x9239f8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 9239f8: cmp al, 1
        if (!R.zf) { pc = 0x923a3a; continue; } // 9239fa: jne 0x923a3a
        pc = 0x9239fc; continue;
      case 0x9239fc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9239fc: mov bl, byte ptr [ecx + 2]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 9239ff: cmp bl, al
        if (R.cL) { pc = 0x923a3a; continue; } // 923a01: jl 0x923a3a
        pc = 0x923a03; continue;
      case 0x923a03:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 923a03: cmp bl, 0x1d
        if (!R.cL) { pc = 0x923a3a; continue; } // 923a06: jge 0x923a3a
        pc = 0x923a08; continue;
      case 0x923a08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923a08: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923a0b: test al, al
        if (R.zf) { pc = 0x923b07; continue; } // 923a0d: je 0x923b07
        pc = 0x923a13; continue;
      case 0x923a13:
        R.sub(R.m.u32(((R.esi + 0x3c) | 0) >>> 0), 0x6b6c, 32); // 923a13: cmp dword ptr [esi + 0x3c], 0x6b6c
        if (R.cLE) { pc = 0x923a2b; continue; } // 923a1a: jle 0x923a2b
        pc = 0x923a1c; continue;
      case 0x923a1c:
        R.sub((R.edx >>> 0), 0x4, 32); // 923a1c: cmp edx, 4
        R.esi = (R.pop()) | 0; // 923a1f: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 923a20: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923a23: dec eax
        R.ebx = (R.pop()) | 0; // 923a24: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 923a25: and eax, 2
        return R.ret(2); // 923a28: ret 8
      case 0x923a2b:
        R.sub((R.edx >>> 0), 0x6, 32); // 923a2b: cmp edx, 6
        R.esi = (R.pop()) | 0; // 923a2e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 923a2f: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923a32: dec eax
        R.ebx = (R.pop()) | 0; // 923a33: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 923a34: and eax, 2
        return R.ret(2); // 923a37: ret 8
      case 0x923a3a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 923a3a: cmp al, 2
        if (R.zf) { pc = 0x923a42; continue; } // 923a3c: je 0x923a42
        pc = 0x923a3e; continue;
      case 0x923a3e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 923a3e: cmp al, 3
        if (!R.zf) { pc = 0x923a6d; continue; } // 923a40: jne 0x923a6d
        pc = 0x923a42; continue;
      case 0x923a42:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923a42: mov bl, byte ptr [ecx + 2]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 923a45: cmp bl, 1
        if (R.cL) { pc = 0x923a6d; continue; } // 923a48: jl 0x923a6d
        pc = 0x923a4a; continue;
      case 0x923a4a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 923a4a: cmp bl, 0x1d
        if (!R.cL) { pc = 0x923a6d; continue; } // 923a4d: jge 0x923a6d
        pc = 0x923a4f; continue;
      case 0x923a4f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923a4f: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923a52: test al, al
        if (R.zf) { pc = 0x923a8e; continue; } // 923a54: je 0x923a8e
        pc = 0x923a56; continue;
      case 0x923a56:
        R.sub(R.m.u32(((R.esi + 0x3c) | 0) >>> 0), 0x6b6c, 32); // 923a56: cmp dword ptr [esi + 0x3c], 0x6b6c
        if (R.cLE) { pc = 0x923a1c; continue; } // 923a5d: jle 0x923a1c
        pc = 0x923a5f; continue;
      case 0x923a5f:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 923a5f: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 923a61: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923a64: dec eax
        R.esi = (R.pop()) | 0; // 923a65: pop esi
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 923a66: and eax, 2
        R.ebx = (R.pop()) | 0; // 923a69: pop ebx
        return R.ret(2); // 923a6a: ret 8
      case 0x923a6d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 923a6d: cmp al, 4
        if (!R.zf) { pc = 0x923aaf; continue; } // 923a6f: jne 0x923aaf
        pc = 0x923a71; continue;
      case 0x923a71:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923a71: mov bl, byte ptr [ecx + 2]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 923a74: cmp bl, 1
        if (R.cL) { pc = 0x923aaf; continue; } // 923a77: jl 0x923aaf
        pc = 0x923a79; continue;
      case 0x923a79:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1d, 8); // 923a79: cmp bl, 0x1d
        if (!R.cL) { pc = 0x923aaf; continue; } // 923a7c: jge 0x923aaf
        pc = 0x923a7e; continue;
      case 0x923a7e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923a7e: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923a81: test al, al
        if (R.zf) { pc = 0x923a9d; continue; } // 923a83: je 0x923a9d
        pc = 0x923a85; continue;
      case 0x923a85:
        R.sub(R.m.u32(((R.esi + 0x3c) | 0) >>> 0), 0x6b6c, 32); // 923a85: cmp dword ptr [esi + 0x3c], 0x6b6c
        if (R.cLE) { pc = 0x923b07; continue; } // 923a8c: jle 0x923b07
        pc = 0x923a8e; continue;
      case 0x923a8e:
        R.sub((R.edx >>> 0), 0x3, 32); // 923a8e: cmp edx, 3
        R.esi = (R.pop()) | 0; // 923a91: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 923a92: setge al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923a95: dec eax
        R.ebx = (R.pop()) | 0; // 923a96: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 923a97: and eax, 2
        return R.ret(2); // 923a9a: ret 8
      case 0x923a9d:
        R.edx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 923a9d: mov edx, dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 923aa0: pop esi
        R.sub((R.edx >>> 0), 0x445c, 32); // 923aa1: cmp edx, 0x445c
        R.ebx = (R.pop()) | 0; // 923aa7: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 923aa8: setg al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 923aab: inc eax
        return R.ret(2); // 923aac: ret 8
      case 0x923aaf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923aaf: mov cl, byte ptr [ecx + 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 923ab2: cmp cl, 1
        if (!R.cL) { pc = 0x923af3; continue; } // 923ab5: jge 0x923af3
        pc = 0x923ab7; continue;
      case 0x923ab7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 923ab7: cmp al, 1
        if (R.zf) { pc = 0x923abf; continue; } // 923ab9: je 0x923abf
        pc = 0x923abb; continue;
      case 0x923abb:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 923abb: cmp al, 8
        if (!R.zf) { pc = 0x923af3; continue; } // 923abd: jne 0x923af3
        pc = 0x923abf; continue;
      case 0x923abf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923abf: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923ac2: test al, al
        if (R.zf) { pc = 0x923acd; continue; } // 923ac4: je 0x923acd
        pc = 0x923ac6; continue;
      case 0x923ac6:
        R.esi = (R.pop()) | 0; // 923ac6: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 923ac7: mov al, 2
        R.ebx = (R.pop()) | 0; // 923ac9: pop ebx
        return R.ret(2); // 923aca: ret 8
      case 0x923acd:
        R.esi = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 923acd: mov esi, dword ptr [esi + 0x3c]
        R.sub((R.esi >>> 0), 0xafc8, 32); // 923ad0: cmp esi, 0xafc8
        if (R.cLE) { pc = 0x923adf; continue; } // 923ad6: jle 0x923adf
        pc = 0x923ad8; continue;
      case 0x923ad8:
        R.esi = (R.pop()) | 0; // 923ad8: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 923ad9: mov al, 2
        R.ebx = (R.pop()) | 0; // 923adb: pop ebx
        return R.ret(2); // 923adc: ret 8
      case 0x923adf:
        R.sub((R.esi >>> 0), 0x30d4, 32); // 923adf: cmp esi, 0x30d4
        R.esi = (R.pop()) | 0; // 923ae5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 923ae6: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923ae9: dec eax
        R.ebx = (R.pop()) | 0; // 923aea: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf1, 8)) & 0xff) << 0)) | 0; // 923aeb: and al, 0xf1
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 923aed: add eax, 0x10
        return R.ret(2); // 923af0: ret 8
      case 0x923af3:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 923af3: cmp al, 9
        if (!R.zf) { pc = 0x923b30; continue; } // 923af5: jne 0x923b30
        pc = 0x923af7; continue;
      case 0x923af7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923af7: mov al, byte ptr [esi + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923afa: test al, al
        if (R.zf) { pc = 0x923b19; continue; } // 923afc: je 0x923b19
        pc = 0x923afe; continue;
      case 0x923afe:
        R.sub(R.m.u32(((R.esi + 0x3c) | 0) >>> 0), 0x7530, 32); // 923afe: cmp dword ptr [esi + 0x3c], 0x7530
        if (R.cLE) { pc = 0x923b0e; continue; } // 923b05: jle 0x923b0e
        pc = 0x923b07; continue;
      case 0x923b07:
        R.esi = (R.pop()) | 0; // 923b07: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 923b08: mov al, 2
        R.ebx = (R.pop()) | 0; // 923b0a: pop ebx
        return R.ret(2); // 923b0b: ret 8
      case 0x923b0e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923b0e: test al, al
        if (R.zf) { pc = 0x923b19; continue; } // 923b10: je 0x923b19
        pc = 0x923b12; continue;
      case 0x923b12:
        R.esi = (R.pop()) | 0; // 923b12: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 923b13: mov al, 1
        R.ebx = (R.pop()) | 0; // 923b15: pop ebx
        return R.ret(2); // 923b16: ret 8
      case 0x923b19:
        R.ebx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 923b19: mov ebx, dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 923b1c: pop esi
        R.sub((R.ebx >>> 0), 0x4e20, 32); // 923b1d: cmp ebx, 0x4e20
        R.ebx = (R.pop()) | 0; // 923b23: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 923b24: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923b27: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe1, 8)) & 0xff) << 0)) | 0; // 923b28: and al, 0xe1
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 923b2a: add eax, 0x20
        return R.ret(2); // 923b2d: ret 8
      case 0x923b30:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923b30: test al, al
        if (!R.zf) { pc = 0x923b50; continue; } // 923b32: jne 0x923b50
        pc = 0x923b34; continue;
      case 0x923b34:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1d, 8); // 923b34: cmp cl, 0x1d
        if (R.cL) { pc = 0x923b50; continue; } // 923b37: jl 0x923b50
        pc = 0x923b39; continue;
      case 0x923b39:
        R.ebx = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 923b39: mov ebx, dword ptr [esi + 0x3c]
        R.esi = (R.pop()) | 0; // 923b3c: pop esi
        R.sub((R.ebx >>> 0), 0x88b8, 32); // 923b3d: cmp ebx, 0x88b8
        R.ebx = (R.pop()) | 0; // 923b43: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 923b44: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 923b47: dec eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc4, 8)) & 0xff) << 0)) | 0; // 923b48: and al, 0xc4
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 923b4a: add eax, 0x40
        return R.ret(2); // 923b4d: ret 8
      case 0x923b50:
        R.esi = (R.pop()) | 0; // 923b50: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 923b51: xor al, al
        R.ebx = (R.pop()) | 0; // 923b53: pop ebx
        return R.ret(2); // 923b54: ret 8
      default: throw new Error(`f_923970: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
