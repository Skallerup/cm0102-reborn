// 0x733a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 600a50=5, 735870=3tc, 741020=4tc, 755340=5c, 757a50=5tc, 757da0=5tc, 757fa0=1, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7dab90=3c, 7e4750=3, 7e4de0=3, 8d1da0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_733a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x733a60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x733a60:
        R.push(0xffffffff); // 733a60: push -1
        R.push(0x95d6e6); // 733a62: push 0x95d6e6
        R.eax = (0) | 0; // 733a67: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 733a6d: push eax
        /* fs */ // 733a6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x184, 32)) | 0; // 733a75: sub esp, 0x184
        R.push((R.ebx >>> 0)); // 733a7b: push ebx
        R.push((R.ebp >>> 0)); // 733a7c: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 733a7d: mov ebx, ecx
        R.push((R.esi >>> 0)); // 733a7f: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 733a80: xor ebp, ebp
        R.push((R.edi >>> 0)); // 733a82: push edi
        R.ecx = (((R.esp + 0xfc) | 0)) | 0; // 733a83: lea ecx, [esp + 0xfc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 733a8a: mov dword ptr [esp + 0x18], ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 733a8e: mov byte ptr [esp + 0x13], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 733a93: mov dword ptr [esp + 0x14], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 733a97: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x1a4) | 0) >>> 0)) | 0; // 733a9c: mov esi, dword ptr [esp + 0x1a4]
        R.m.w32(((R.esp + 0x19c) | 0) >>> 0, (R.ebp >>> 0)); // 733aa3: mov dword ptr [esp + 0x19c], ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 733aaa: cmp esi, ebp
        if (R.zf) { pc = 0x733f9c; continue; } // 733aac: je 0x733f9c
        pc = 0x733ab2; continue;
      case 0x733ab2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 733ab2: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 733ab4: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 733ab7: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 733aba: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 733ac0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 733ac3: mov eax, dword ptr [ecx + edx*2 + 0x61]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 733ac7: cmp eax, ebp
        R.edi = (((R.ecx + R.edx * 2) | 0)) | 0; // 733ac9: lea edi, [ecx + edx*2]
        if (R.zf) { pc = 0x733f9c; continue; } // 733acc: je 0x733f9c
        pc = 0x733ad2; continue;
      case 0x733ad2:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0xdac, 16); // 733ad2: cmp word ptr [eax + 0xb], 0xdac
        if (R.cL) { pc = 0x733f9c; continue; } // 733ad8: jl 0x733f9c
        pc = 0x733ade; continue;
      case 0x733ade:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 733ade: mov eax, dword ptr [esi + 4]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 733ae1: cmp eax, ebp
        if (R.cL) { pc = 0x733f9c; continue; } // 733ae3: jl 0x733f9c
        pc = 0x733ae9; continue;
      case 0x733ae9:
        R.sub((R.eax >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 733ae9: cmp eax, dword ptr [0xae235c]
        if (!R.cLE) { pc = 0x733f9c; continue; } // 733aef: jg 0x733f9c
        pc = 0x733af5; continue;
      case 0x733af5:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 733af5: mov ebp, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 733afb: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 733afe: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 733b01: add edx, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 733b03: add ebp, eax
        R.eax = (R.m.u32(((R.ebp + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 733b05: mov eax, dword ptr [ebp + edx*4 + 0x53]
        R.ebp = (((R.ebp + R.edx * 4) | 0)) | 0; // 733b09: lea ebp, [ebp + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733b0d: test eax, eax
        if (R.zf) { pc = 0x733f9c; continue; } // 733b0f: je 0x733f9c
        pc = 0x733b15; continue;
      case 0x733b15:
        R.eax = (R.m.u32(((R.esi + 0xf) | 0) >>> 0)) | 0; // 733b15: mov eax, dword ptr [esi + 0xf]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 733b18: cmp eax, -1
        if (R.cLE) { pc = 0x733b2d; continue; } // 733b1b: jle 0x733b2d
        pc = 0x733b1d; continue;
      case 0x733b1d:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 733b1d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 733b20: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 733b23: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 733b26: lea ecx, [ecx + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 733b29: mov dword ptr [esp + 0x14], ecx
        pc = 0x733b2d; continue;
      case 0x733b2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733b2d: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733b30: test al, al
        if (!R.zf) { pc = 0x733b58; continue; } // 733b32: jne 0x733b58
        pc = 0x733b34; continue;
      case 0x733b34:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 733b34: mov dx, word ptr [esi + 0x13]
        R.push(0x0); // 733b38: push 0
        R.push((R.edx >>> 0)); // 733b3a: push edx
        R.push(0xbd9); // 733b3b: push 0xbd9
        R.push((R.ebp >>> 0)); // 733b40: push ebp
        R.push((R.edi >>> 0)); // 733b41: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 733b42: mov ecx, ebx
        R.call(0x757da0, { n: 5, thisEcx: true, calleeClean: true }); // 733b44: call 0x757da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733b49: test eax, eax
        if (!R.zf) { pc = 0x733f9c; continue; } // 733b4b: jne 0x733f9c
        pc = 0x733b51; continue;
      case 0x733b51:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733b51: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733b54: test al, al
        if (R.zf) { pc = 0x733b64; continue; } // 733b56: je 0x733b64
        pc = 0x733b58; continue;
      case 0x733b58:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 733b58: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733b5c: test eax, eax
        if (R.zf) { pc = 0x733f9c; continue; } // 733b5e: je 0x733f9c
        pc = 0x733b64; continue;
      case 0x733b64:
        R.push(0x0); // 733b64: push 0
        R.push(0xbd9); // 733b66: push 0xbd9
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733b6b: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 733b6f: call 0x77bbe0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733b74: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + 0x19c) | 0) >>> 0, 0x1); // 733b78: mov byte ptr [esp + 0x19c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733b80: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733b82: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733b84: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 733b88: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 733b8a: push eax
        R.push((R.ecx >>> 0)); // 733b8b: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733b8c: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733b90: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733b95: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733b99: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733b9b: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733b9d: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 733ba1: mov edx, dword ptr [edi + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 733ba4: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 733ba7: push eax
        R.push((R.ecx >>> 0)); // 733ba8: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733ba9: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733bad: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733bb2: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733bb6: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733bb8: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733bba: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 733bbe: mov edx, dword ptr [edi + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 733bc1: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 733bc4: push eax
        R.push((R.ecx >>> 0)); // 733bc5: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733bc6: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733bca: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733bcf: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733bd3: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733bd5: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733bd7: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 733bdb: mov edx, dword ptr [edi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 733bde: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 733be1: push eax
        R.push((R.ecx >>> 0)); // 733be2: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733be3: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733be7: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733bec: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 733bf0: mov edx, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733bf3: mov cl, al
        R.push((R.edx >>> 0)); // 733bf5: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733bf6: inc al
        R.push((R.ecx >>> 0)); // 733bf8: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733bf9: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733bfd: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c01: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733c06: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733c0a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733c0c: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733c0e: mov byte ptr [esp + 0x13], al
        R.eax = (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 733c12: movsx eax, byte ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 733c16: push eax
        R.push((R.ecx >>> 0)); // 733c17: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733c18: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c1c: call 0x785790
        R.edx = (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) << 16 >> 16)) | 0; // 733c21: movsx edx, word ptr [esi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733c25: mov al, byte ptr [esp + 0x13]
        R.push((R.edx >>> 0)); // 733c29: push edx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733c2a: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733c2c: inc al
        R.push((R.ecx >>> 0)); // 733c2e: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733c2f: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733c33: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c37: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733c3c: mov al, byte ptr [esp + 0x13]
        R.push(0x2); // 733c40: push 2
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733c42: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733c44: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733c46: mov byte ptr [esp + 0x17], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 733c4a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 733c4f: add esp, 4
        R.push((R.eax >>> 0)); // 733c52: push eax
        R.push((R.ebx >>> 0)); // 733c53: push ebx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733c54: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c58: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733c5d: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733c61: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733c63: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733c65: mov byte ptr [esp + 0x13], al
        R.eax = (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) << 24 >> 24)) | 0; // 733c69: movsx eax, byte ptr [esi + 0xe]
        R.push((R.eax >>> 0)); // 733c6d: push eax
        R.push((R.ecx >>> 0)); // 733c6e: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733c6f: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c73: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733c78: mov al, byte ptr [esp + 0x13]
        R.push(0x1e); // 733c7c: push 0x1e
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733c7e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733c80: inc al
        R.push((R.ecx >>> 0)); // 733c82: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733c83: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733c87: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733c8b: call 0x785790
        R.push(0x0); // 733c90: push 0
        R.push(0x0); // 733c92: push 0
        R.push(0x1); // 733c94: push 1
        R.push(0x0); // 733c96: push 0
        R.push((R.ebp >>> 0)); // 733c98: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 733c99: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 733c9e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733ca1: test eax, eax
        if (!R.zf) { pc = 0x733cd2; continue; } // 733ca3: jne 0x733cd2
        pc = 0x733ca5; continue;
      case 0x733ca5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733ca5: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733ca8: test al, al
        if (!R.zf) { pc = 0x733cd2; continue; } // 733caa: jne 0x733cd2
        pc = 0x733cac; continue;
      case 0x733cac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733cac: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 733cb0: mov cx, word ptr [esi + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733cb4: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733cb6: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733cb8: mov byte ptr [esp + 0x13], al
        R.edx = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 733cbc: mov edx, dword ptr [ebp + 0xcf]
        R.push((R.ecx >>> 0)); // 733cc2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 733cc3: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 733cc7: push edi
        R.push((R.edx >>> 0)); // 733cc8: push edx
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 733cc9: call 0x735870
        R.push((R.eax >>> 0)); // 733cce: push eax
        R.push((R.ebx >>> 0)); // 733ccf: push ebx
        pc = 0x733ce1; continue; // 733cd0: jmp 0x733ce1
      case 0x733cd2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733cd2: mov al, byte ptr [esp + 0x13]
        R.push(0x0); // 733cd6: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733cd8: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733cda: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733cdc: mov byte ptr [esp + 0x17], al
        R.push((R.ecx >>> 0)); // 733ce0: push ecx
        pc = 0x733ce1; continue;
      case 0x733ce1:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733ce1: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733ce5: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xf) | 0) >>> 0)) | 0; // 733cea: mov edx, dword ptr [esi + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733ced: mov al, byte ptr [esp + 0x13]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 733cf1: cmp edx, -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733cf4: mov cl, al
        if (R.cLE) { pc = 0x733d5c; continue; } // 733cf6: jle 0x733d5c
        pc = 0x733cf8; continue;
      case 0x733cf8:
        R.push((R.edx >>> 0)); // 733cf8: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733cf9: inc al
        R.push((R.ecx >>> 0)); // 733cfb: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733cfc: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d00: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d04: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d09: mov al, byte ptr [esp + 0x13]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 733d0d: mov ebx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733d11: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d13: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d15: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 733d19: mov eax, dword ptr [ebx + 4]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 733d1c: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 733d1f: push edx
        R.push((R.ecx >>> 0)); // 733d20: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733d21: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d25: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d2a: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733d2e: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d30: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d32: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 733d36: mov eax, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 733d39: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 733d3c: push edx
        R.push((R.ecx >>> 0)); // 733d3d: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733d3e: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d42: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d47: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733d4b: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d4d: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d4f: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 733d53: mov eax, dword ptr [ebx + 0xc]
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 733d56: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 733d59: push edx
        pc = 0x733dac; continue; // 733d5a: jmp 0x733dac
      case 0x733d5c:
        R.push(0xffffffff); // 733d5c: push -1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d5e: inc al
        R.push((R.ecx >>> 0)); // 733d60: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733d61: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d65: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d69: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d6e: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 733d72: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733d74: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d76: inc al
        R.push((R.ecx >>> 0)); // 733d78: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733d79: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d7d: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d81: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d86: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 733d8a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733d8c: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733d8e: inc al
        R.push((R.ecx >>> 0)); // 733d90: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733d91: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733d95: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733d99: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733d9e: mov al, byte ptr [esp + 0x13]
        R.push(0xffffffff); // 733da2: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733da4: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733da6: inc al
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733da8: mov byte ptr [esp + 0x17], al
        pc = 0x733dac; continue;
      case 0x733dac:
        R.push((R.ecx >>> 0)); // 733dac: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733dad: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733db1: call 0x785790
        R.ebx = (R.m.u32(((R.esp + 0x1a8) | 0) >>> 0)) | 0; // 733db6: mov ebx, dword ptr [esp + 0x1a8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733dbd: mov al, byte ptr [esp + 0x13]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 733dc1: test ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733dc3: mov cl, al
        if (R.zf) { pc = 0x733e0f; continue; } // 733dc5: je 0x733e0f
        pc = 0x733dc7; continue;
      case 0x733dc7:
        R.push(0x1); // 733dc7: push 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733dc9: inc al
        R.push((R.ecx >>> 0)); // 733dcb: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733dcc: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733dd0: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733dd4: call 0x785790
        R.eax = (((R.esp + 0xfc) | 0)) | 0; // 733dd9: lea eax, [esp + 0xfc]
        R.push((R.eax >>> 0)); // 733de0: push eax
        R.push((R.ebp >>> 0)); // 733de1: push ebp
        R.push((R.ebx >>> 0)); // 733de2: push ebx
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 733de3: call 0x7e4750
        R.ecx = (((R.esp + 0x1f) | 0)) | 0; // 733de8: lea ecx, [esp + 0x1f]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 733dec: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 733df0: push ecx
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 733df1: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 733df8: push edx
        R.push((R.eax >>> 0)); // 733df9: push eax
        R.call(0x7e4de0, { n: 3, thisEcx: false, calleeClean: false }); // 733dfa: call 0x7e4de0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733dff: mov al, byte ptr [ebx + 0x49]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 733e02: add esp, 0x18
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 733e05: cmp al, 0xff
        if (!R.zf) { pc = 0x733e4f; continue; } // 733e07: jne 0x733e4f
        pc = 0x733e09; continue;
      case 0x733e09:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e09: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733e0d: mov cl, al
        pc = 0x733e0f; continue;
      case 0x733e0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733e0f: inc al
        R.push(0x0); // 733e11: push 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733e13: mov byte ptr [esp + 0x17], al
        pc = 0x733e17; continue;
      case 0x733e17:
        R.push((R.ecx >>> 0)); // 733e17: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733e18: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733e1c: call 0x785790
        pc = 0x733e21; continue;
      case 0x733e21:
        R.push((R.edi >>> 0)); // 733e21: push edi
        R.call(0x757fa0, { n: 1, thisEcx: false, calleeClean: false }); // 733e22: call 0x757fa0
        R.ebx = ((R.eax >>> 0)) | 0; // 733e27: mov ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e29: mov al, byte ptr [esp + 0x17]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 733e2d: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733e30: mov cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733e32: inc al
        R.push((R.ebx >>> 0)); // 733e34: push ebx
        R.push((R.ecx >>> 0)); // 733e35: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733e36: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733e3a: mov byte ptr [esp + 0x1b], al
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733e3e: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 733e43: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733e46: test eax, eax
        if (R.zf) { pc = 0x733e90; continue; } // 733e48: je 0x733e90
        pc = 0x733e4a; continue;
      case 0x733e4a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 733e4a: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 733e4c: push ecx
        pc = 0x733e92; continue; // 733e4d: jmp 0x733e92
      case 0x733e4f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e4f: mov cl, byte ptr [ebx + 0x4a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 733e52: cmp al, cl
        if (R.cLE) { pc = 0x733e6d; continue; } // 733e54: jle 0x733e6d
        pc = 0x733e56; continue;
      case 0x733e56:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 733e56: mov eax, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 733e59: cmp eax, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e5b: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733e5f: mov cl, al
        if (!R.zf) { pc = 0x733e86; continue; } // 733e61: jne 0x733e86
        pc = 0x733e63; continue;
      case 0x733e63:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733e63: inc al
        R.push(0x1); // 733e65: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733e67: mov byte ptr [esp + 0x17], al
        pc = 0x733e17; continue; // 733e6b: jmp 0x733e17
      case 0x733e6d:
        if (!R.cL) { pc = 0x733e21; continue; } // 733e6d: jge 0x733e21
        pc = 0x733e6f; continue;
      case 0x733e6f:
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 733e6f: mov eax, dword ptr [ebx + 0x20]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 733e72: cmp eax, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e74: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733e78: mov cl, al
        if (!R.zf) { pc = 0x733e86; continue; } // 733e7a: jne 0x733e86
        pc = 0x733e7c; continue;
      case 0x733e7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733e7c: inc al
        R.push(0x1); // 733e7e: push 1
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733e80: mov byte ptr [esp + 0x17], al
        pc = 0x733e17; continue; // 733e84: jmp 0x733e17
      case 0x733e86:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733e86: inc al
        R.push(0x2); // 733e88: push 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 733e8a: mov byte ptr [esp + 0x17], al
        pc = 0x733e17; continue; // 733e8e: jmp 0x733e17
      case 0x733e90:
        R.push(0xffffffff); // 733e90: push -1
        pc = 0x733e92; continue;
      case 0x733e92:
        R.ecx = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 733e92: mov ecx, dword ptr [0xb74430]
        R.push((R.ebx >>> 0)); // 733e98: push ebx
        R.push((R.ebp >>> 0)); // 733e99: push ebp
        R.call(0x7dab90, { n: 3, thisEcx: false, calleeClean: true }); // 733e9a: call 0x7dab90
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733e9f: mov cl, byte ptr [esp + 0x13]
        R.push((R.eax >>> 0)); // 733ea3: push eax
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 733ea4: mov dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 733ea6: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 733ea8: mov byte ptr [esp + 0x17], cl
        R.push((R.edx >>> 0)); // 733eac: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 733ead: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 733eb1: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733eb6: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733eb9: test al, al
        if (R.zf) { pc = 0x733ee6; continue; } // 733ebb: je 0x733ee6
        pc = 0x733ebd; continue;
      case 0x733ebd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 733ebd: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 733ec0: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 733ec6: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 733ec8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 733ecb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 733ece: add edx, eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 733ed0: lea eax, [esp + 0x1c]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 733ed4: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 733ed7: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 733edd: push edx
        R.push((R.eax >>> 0)); // 733ede: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 733edf: call 0x7861e0
        pc = 0x733f39; continue; // 733ee4: jmp 0x733f39
      case 0x733ee6:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 733ee6: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 733eec: test ecx, ecx
        if (R.zf) { pc = 0x733f04; continue; } // 733eee: je 0x733f04
        pc = 0x733ef0; continue;
      case 0x733ef0:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 733ef0: lea edx, [esp + 0x11c]
        R.push(0x1e); // 733ef7: push 0x1e
        R.push((R.edx >>> 0)); // 733ef9: push edx
        R.push(0x1a); // 733efa: push 0x1a
        R.push((R.edi >>> 0)); // 733efc: push edi
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 733efd: call 0x8d1da0
        pc = 0x733f06; continue; // 733f02: jmp 0x733f06
      case 0x733f04:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 733f04: xor al, al
        pc = 0x733f06; continue;
      case 0x733f06:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733f06: test al, al
        if (R.cLE) { pc = 0x733f39; continue; } // 733f08: jle 0x733f39
        pc = 0x733f0a; continue;
      case 0x733f0a:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 733f0a: movsx eax, al
        R.ebx = (((R.esp + 0x11c) | 0)) | 0; // 733f0d: lea ebx, [esp + 0x11c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 733f14: mov dword ptr [esp + 0x14], eax
        pc = 0x733f18; continue;
      case 0x733f18:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 733f18: mov ecx, dword ptr [ebx]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 733f1a: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 733f1e: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 733f1f: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 733f25: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 733f26: call 0x7861e0
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 733f2b: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 733f2f: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 733f32: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 733f33: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x733f18; continue; } // 733f37: jne 0x733f18
        pc = 0x733f39; continue;
      case 0x733f39:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733f39: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733f3c: test al, al
        if (!R.zf) { pc = 0x733f6c; continue; } // 733f3e: jne 0x733f6c
        pc = 0x733f40; continue;
      case 0x733f40:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 733f40: mov ax, word ptr [esi + 0x13]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 733f44: mov ebx, dword ptr [esp + 0x18]
        R.push(0xffffffff); // 733f48: push -1
        R.push(0x0); // 733f4a: push 0
        R.push((R.ebp >>> 0)); // 733f4c: push ebp
        R.push((R.edi >>> 0)); // 733f4d: push edi
        R.push((R.eax >>> 0)); // 733f4e: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 733f4f: mov ecx, ebx
        R.call(0x755340, { n: 5, thisEcx: false, calleeClean: true }); // 733f51: call 0x755340
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733f56: mov cl, byte ptr [esi + 0x13]
        R.push(0x0); // 733f59: push 0
        R.push((R.ecx >>> 0)); // 733f5b: push ecx
        R.push(0xbd9); // 733f5c: push 0xbd9
        R.push((R.ebp >>> 0)); // 733f61: push ebp
        R.push((R.edi >>> 0)); // 733f62: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 733f63: mov ecx, ebx
        R.call(0x757a50, { n: 5, thisEcx: true, calleeClean: true }); // 733f65: call 0x757a50
        pc = 0x733f70; continue; // 733f6a: jmp 0x733f70
      case 0x733f6c:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 733f6c: mov ebx, dword ptr [esp + 0x18]
        pc = 0x733f70; continue;
      case 0x733f70:
        R.push(0x0); // 733f70: push 0
        R.push(0x0); // 733f72: push 0
        R.push(0x1); // 733f74: push 1
        R.push(0x0); // 733f76: push 0
        R.push((R.ebp >>> 0)); // 733f78: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 733f79: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 733f7e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 733f81: test eax, eax
        if (!R.zf) { pc = 0x733f9c; continue; } // 733f83: jne 0x733f9c
        pc = 0x733f85; continue;
      case 0x733f85:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 733f85: mov al, byte ptr [esi + 0xe]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 733f88: test al, al
        if (!R.zf) { pc = 0x733f9c; continue; } // 733f8a: jne 0x733f9c
        pc = 0x733f8c; continue;
      case 0x733f8c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 733f8c: mov dx, word ptr [esi + 0x13]
        R.push(0x0); // 733f90: push 0
        R.push((R.edx >>> 0)); // 733f92: push edx
        R.push((R.ebp >>> 0)); // 733f93: push ebp
        R.push((R.edi >>> 0)); // 733f94: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 733f95: mov ecx, ebx
        R.call(0x741020, { n: 4, thisEcx: true, calleeClean: true }); // 733f97: call 0x741020
        pc = 0x733f9c; continue;
      case 0x733f9c:
        R.ecx = (R.m.u32(((R.esp + 0x194) | 0) >>> 0)) | 0; // 733f9c: mov ecx, dword ptr [esp + 0x194]
        R.edi = (R.pop()) | 0; // 733fa3: pop edi
        R.esi = (R.pop()) | 0; // 733fa4: pop esi
        R.ebp = (R.pop()) | 0; // 733fa5: pop ebp
        R.ebx = (R.pop()) | 0; // 733fa6: pop ebx
        /* fs */ // 733fa7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x190, 32)) | 0; // 733fae: add esp, 0x190
        return R.ret(2); // 733fb4: ret 8
      default: throw new Error(`f_733a60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
