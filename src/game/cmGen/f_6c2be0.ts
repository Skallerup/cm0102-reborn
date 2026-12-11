// 0x6c2be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 714d30=0t, 716270=0t, 716310=0t, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2be0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2be0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6c2be0: sub esp, 8
        R.push((R.ebx >>> 0)); // 6c2be3: push ebx
        R.push((R.ebp >>> 0)); // 6c2be4: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6c2be5: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6c2be7: push esi
        R.push((R.edi >>> 0)); // 6c2be8: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2be9: mov al, byte ptr [ebp + 0x8ea7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2bef: mov cl, byte ptr [ebp + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2bf5: test al, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2bf7: mov byte ptr [esp + 0x12], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c2bfb: mov byte ptr [esp + 0x13], cl
        if (!R.cL) { pc = 0x6c2c08; continue; } // 6c2bff: jge 0x6c2c08
        pc = 0x6c2c01; continue;
      case 0x6c2c01:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6c2c01: mov byte ptr [esp + 0x12], 0
        pc = 0x6c2c11; continue; // 6c2c06: jmp 0x6c2c11
      case 0x6c2c08:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c2c08: cmp al, 9
        if (R.cL) { pc = 0x6c2c11; continue; } // 6c2c0a: jl 0x6c2c11
        pc = 0x6c2c0c; continue;
      case 0x6c2c0c:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x8); // 6c2c0c: mov byte ptr [esp + 0x12], 8
        pc = 0x6c2c11; continue;
      case 0x6c2c11:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c2c11: test cl, cl
        if (!R.cL) { pc = 0x6c2c1c; continue; } // 6c2c13: jge 0x6c2c1c
        pc = 0x6c2c15; continue;
      case 0x6c2c15:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6c2c15: mov byte ptr [esp + 0x13], 0
        pc = 0x6c2c26; continue; // 6c2c1a: jmp 0x6c2c26
      case 0x6c2c1c:
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 6c2c1c: cmp cl, 0xc
        if (R.cL) { pc = 0x6c2c26; continue; } // 6c2c1f: jl 0x6c2c26
        pc = 0x6c2c21; continue;
      case 0x6c2c21:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0xb); // 6c2c21: mov byte ptr [esp + 0x13], 0xb
        pc = 0x6c2c26; continue;
      case 0x6c2c26:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c2c26: mov esi, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6c2c2a: mov bl, 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6c2c2c: mov ecx, esi
        R.sub(R.m.u8(((R.esi + 0x27) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6c2c2e: cmp byte ptr [esi + 0x27], bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, R.zf ? 1 : 0); // 6c2c31: sete byte ptr [esp + 0x11]
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6c2c36: call 0x714d30
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2c3b: mov cl, byte ptr [ebp + 0x8eae]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6c2c41: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2c43: test al, al
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2c45: movsx edi, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c2c48: sete dl
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6c2c4b: cmp edi, edx
        if (R.zf) { pc = 0x6c2ca3; continue; } // 6c2c4d: je 0x6c2ca3
        pc = 0x6c2c4f; continue;
      case 0x6c2c4f:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6c2c4f: cmp al, cl
        if (R.zf) { pc = 0x6c2ca5; continue; } // 6c2c51: je 0x6c2ca5
        pc = 0x6c2c53; continue;
      case 0x6c2c53:
        R.ecx = (R.m.u32(((R.ebp + 0xf57a) | 0) >>> 0)) | 0; // 6c2c53: mov ecx, dword ptr [ebp + 0xf57a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c2c59: test ecx, ecx
        if (R.zf) { pc = 0x6c2c62; continue; } // 6c2c5b: je 0x6c2c62
        pc = 0x6c2c5d; continue;
      case 0x6c2c5d:
        R.sub(R.m.u8(((R.ecx + 0x27) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6c2c5d: cmp byte ptr [ecx + 0x27], al
        if (R.zf) { pc = 0x6c2ca5; continue; } // 6c2c60: je 0x6c2ca5
        pc = 0x6c2c62; continue;
      case 0x6c2c62:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2c62: mov dl, byte ptr [ebp + 0x8ea8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2c68: mov cl, byte ptr [ebp + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2c6e: test al, al
        if (!R.zf) { pc = 0x6c2c88; continue; } // 6c2c70: jne 0x6c2c88
        pc = 0x6c2c72; continue;
      case 0x6c2c72:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6c2c72: cmp cl, 2
        if (R.cL) { pc = 0x6c2ca3; continue; } // 6c2c75: jl 0x6c2ca3
        pc = 0x6c2c77; continue;
      case 0x6c2c77:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c2c77: cmp cl, 6
        if (!R.cLE) { pc = 0x6c2ca3; continue; } // 6c2c7a: jg 0x6c2ca3
        pc = 0x6c2c7c; continue;
      case 0x6c2c7c:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6c2c7c: cmp dl, 0xa
        if (R.cL) { pc = 0x6c2ca3; continue; } // 6c2c7f: jl 0x6c2ca3
        pc = 0x6c2c81; continue;
      case 0x6c2c81:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6c2c81: cmp dl, 0xb
        if (R.cLE) { pc = 0x6c2c9a; continue; } // 6c2c84: jle 0x6c2c9a
        pc = 0x6c2c86; continue;
      case 0x6c2c86:
        pc = 0x6c2ca3; continue; // 6c2c86: jmp 0x6c2ca3
      case 0x6c2c88:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6c2c88: cmp cl, 2
        if (R.cL) { pc = 0x6c2ca3; continue; } // 6c2c8b: jl 0x6c2ca3
        pc = 0x6c2c8d; continue;
      case 0x6c2c8d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6c2c8d: cmp cl, 6
        if (!R.cLE) { pc = 0x6c2ca3; continue; } // 6c2c90: jg 0x6c2ca3
        pc = 0x6c2c92; continue;
      case 0x6c2c92:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2c92: test dl, dl
        if (R.cL) { pc = 0x6c2ca3; continue; } // 6c2c94: jl 0x6c2ca3
        pc = 0x6c2c96; continue;
      case 0x6c2c96:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6c2c96: cmp dl, bl
        if (!R.cLE) { pc = 0x6c2ca3; continue; } // 6c2c98: jg 0x6c2ca3
        pc = 0x6c2c9a; continue;
      case 0x6c2c9a:
        R.sub(R.m.u8(((R.ebp + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6c2c9a: cmp byte ptr [ebp + 0x8ea9], 0xff
        if (!R.zf) { pc = 0x6c2ca5; continue; } // 6c2ca1: jne 0x6c2ca5
        pc = 0x6c2ca3; continue;
      case 0x6c2ca3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c2ca3: xor bl, bl
        pc = 0x6c2ca5; continue;
      case 0x6c2ca5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ca5: mov al, byte ptr [ebp + 0x8eb1]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c2cab: mov byte ptr [esp + 0x1c], bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2caf: test al, al
        if (R.cLE) { pc = 0x6c2d8b; continue; } // 6c2cb1: jle 0x6c2d8b
        pc = 0x6c2cb7; continue;
      case 0x6c2cb7:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6c2cb7: test bl, bl
        R.ecx = ((R.esi >>> 0)) | 0; // 6c2cb9: mov ecx, esi
        if (R.zf) { pc = 0x6c2ce0; continue; } // 6c2cbb: je 0x6c2ce0
        pc = 0x6c2cbd; continue;
      case 0x6c2cbd:
        R.call(0x716270, { n: 0, thisEcx: true, calleeClean: false }); // 6c2cbd: call 0x716270
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2cc2: test al, al
        if (R.zf) { pc = 0x6c2d03; continue; } // 6c2cc4: je 0x6c2d03
        pc = 0x6c2cc6; continue;
      case 0x6c2cc6:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c2cc6: mov ebx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2cca: mov al, byte ptr [esi + 0x102]
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2cd0: mov byte ptr [ebx], al
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c2cd2: mov eax, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2cd6: mov cl, byte ptr [esi + 0x103]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c2cdc: mov byte ptr [eax], cl
        pc = 0x6c2d5d; continue; // 6c2cde: jmp 0x6c2d5d
      case 0x6c2ce0:
        R.call(0x716310, { n: 0, thisEcx: true, calleeClean: false }); // 6c2ce0: call 0x716310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2ce5: test al, al
        if (R.zf) { pc = 0x6c2d03; continue; } // 6c2ce7: je 0x6c2d03
        pc = 0x6c2ce9; continue;
      case 0x6c2ce9:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c2ce9: mov ebx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ced: mov dl, byte ptr [esi + 0x102]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c2cf3: mov eax, dword ptr [esp + 0x24]
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2cf7: mov byte ptr [ebx], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2cf9: mov cl, byte ptr [esi + 0x103]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c2cff: mov byte ptr [eax], cl
        pc = 0x6c2d5d; continue; // 6c2d01: jmp 0x6c2d5d
      case 0x6c2d03:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d03: movsx eax, byte ptr [esp + 0x11]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d08: movsx edx, byte ptr [esp + 0x12]
        R.ebp = (((R.ebp + R.eax * 4 + 0xf56e) | 0)) | 0; // 6c2d0d: lea ebp, [ebp + eax*4 + 0xf56e]
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d14: movsx eax, byte ptr [esi + 0x19]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2d18: movsx ecx, bl
        R.edi = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d1b: movsx edi, byte ptr [esp + 0x13]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c2d20: lea eax, [ecx + eax*2]
        R.ebx = (((R.edx + R.eax * 8) | 0)) | 0; // 6c2d23: lea ebx, [edx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c2d26: add eax, ebx
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6c2d28: mov ebx, dword ptr [ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2d2b: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 4) | 0)) | 0; // 6c2d2e: lea eax, [ebx + eax*4]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c2d31: mov ebx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2d35: mov al, byte ptr [eax + edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2d38: and al, 0xf
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2d3a: mov byte ptr [ebx], al
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d3c: movsx eax, byte ptr [esi + 0x19]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c2d40: lea eax, [ecx + eax*2]
        R.ecx = (((R.edx + R.eax * 8) | 0)) | 0; // 6c2d43: lea ecx, [edx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c2d46: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2d48: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6c2d4b: mov eax, dword ptr [ebp]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6c2d4e: lea ecx, [eax + edx*4]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c2d51: mov eax, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2d55: mov dl, byte ptr [ecx + edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2d58: shr dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2d5b: mov byte ptr [eax], dl
        pc = 0x6c2d5d; continue;
      case 0x6c2d5d:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 6c2d5d: cmp byte ptr [eax], 0
        if (!R.cL) { pc = 0x6c2d65; continue; } // 6c2d60: jge 0x6c2d65
        pc = 0x6c2d62; continue;
      case 0x6c2d62:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6c2d62: mov byte ptr [eax], 0
        pc = 0x6c2d65; continue;
      case 0x6c2d65:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0xc, 8); // 6c2d65: cmp byte ptr [eax], 0xc
        if (R.cL) { pc = 0x6c2d6d; continue; } // 6c2d68: jl 0x6c2d6d
        pc = 0x6c2d6a; continue;
      case 0x6c2d6a:
        R.m.w8(((R.eax) | 0) >>> 0, 0xb); // 6c2d6a: mov byte ptr [eax], 0xb
        pc = 0x6c2d6d; continue;
      case 0x6c2d6d:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6c2d6d: cmp byte ptr [ebx], 0
        if (!R.cL) { pc = 0x6c2d75; continue; } // 6c2d70: jge 0x6c2d75
        pc = 0x6c2d72; continue;
      case 0x6c2d72:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x0); // 6c2d72: mov byte ptr [ebx], 0
        pc = 0x6c2d75; continue;
      case 0x6c2d75:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x9, 8); // 6c2d75: cmp byte ptr [ebx], 9
        if (R.cL) { pc = 0x6c2fce; continue; } // 6c2d78: jl 0x6c2fce
        pc = 0x6c2d7e; continue;
      case 0x6c2d7e:
        R.edi = (R.pop()) | 0; // 6c2d7e: pop edi
        R.esi = (R.pop()) | 0; // 6c2d7f: pop esi
        R.m.w8(((R.ebx) | 0) >>> 0, 0x8); // 6c2d80: mov byte ptr [ebx], 8
        R.ebp = (R.pop()) | 0; // 6c2d83: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2d84: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2d85: add esp, 8
        return R.ret(4); // 6c2d88: ret 0x10
      case 0x6c2d8b:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d8b: movsx eax, byte ptr [esp + 0x11]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d90: movsx edx, byte ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c2d95: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2d99: movsx eax, byte ptr [esi + 0x19]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2d9d: movsx ecx, bl
        R.edi = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2da0: movsx edi, byte ptr [esp + 0x13]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c2da5: lea eax, [ecx + eax*2]
        R.ebx = (((R.edx + R.eax * 8) | 0)) | 0; // 6c2da8: lea ebx, [edx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6c2dab: add eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c2dad: mov ebx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.ebp + R.ebx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2db1: mov ebx, dword ptr [ebp + ebx*4 + 0xf56e]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2db8: lea eax, [eax + eax*2]
        R.eax = (((R.ebx + R.eax * 4) | 0)) | 0; // 6c2dbb: lea eax, [ebx + eax*4]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6c2dbe: mov ebx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2dc2: mov al, byte ptr [eax + edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c2dc5: and al, 0xf
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2dc7: mov byte ptr [ebx], al
        R.eax = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2dc9: movsx eax, byte ptr [esi + 0x19]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6c2dcd: lea eax, [ecx + eax*2]
        R.ecx = (((R.edx + R.eax * 8) | 0)) | 0; // 6c2dd0: lea ecx, [edx + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6c2dd3: add eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6c2dd5: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c2dd8: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebp + R.eax * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c2ddc: mov ecx, dword ptr [ebp + eax*4 + 0xf56e]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 6c2de3: lea edx, [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c2de6: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2de8: mov al, byte ptr [edx + edi]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6c2deb: mov edi, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c2def: shr al, 4
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2df2: mov byte ptr [edi], al
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c2df4: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c2df9: cmp ax, 1
        if (R.zf) { pc = 0x6c2fce; continue; } // 6c2dfd: je 0x6c2fce
        pc = 0x6c2e03; continue;
      case 0x6c2e03:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c2e03: mov esi, dword ptr [esp + 0x14]
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6c2e07: lea ecx, [esi + esi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6c2e0a: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6c2e0d: sub ecx, esi
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 6c2e0f: lea eax, [esi + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2e12: lea edx, [eax + eax*4]
        R.eax = (((R.esi + R.ebp) | 0)) | 0; // 6c2e15: lea eax, [esi + ebp]
        R.ecx = (((R.eax + R.edx * 2 + 0x9766) | 0)) | 0; // 6c2e18: lea ecx, [eax + edx*2 + 0x9766]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x9766) | 0) >>> 0)) | 0; // 6c2e1f: mov eax, dword ptr [eax + edx*2 + 0x9766]
        R.logic(((R.eax >>> 8) & 0xff) & 0x10, 8); // 6c2e26: test ah, 0x10
        if (R.zf) { pc = 0x6c2e5b; continue; } // 6c2e29: je 0x6c2e5b
        pc = 0x6c2e2b; continue;
      case 0x6c2e2b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e2b: mov dl, byte ptr [esi + ebp + 6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2e2f: test dl, dl
        if (!R.zf) { pc = 0x6c2e5b; continue; } // 6c2e31: jne 0x6c2e5b
        pc = 0x6c2e33; continue;
      case 0x6c2e33:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e33: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e37: mov dl, byte ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2e39: test al, al
        if (R.zf) { pc = 0x6c2e41; continue; } // 6c2e3b: je 0x6c2e41
        pc = 0x6c2e3d; continue;
      case 0x6c2e3d:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c2e3d: inc dl
        pc = 0x6c2e43; continue; // 6c2e3f: jmp 0x6c2e43
      case 0x6c2e41:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c2e41: dec dl
        pc = 0x6c2e43; continue;
      case 0x6c2e43:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2e43: test dl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2e45: mov byte ptr [edi], dl
        if (!R.cL) { pc = 0x6c2e4c; continue; } // 6c2e47: jge 0x6c2e4c
        pc = 0x6c2e49; continue;
      case 0x6c2e49:
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6c2e49: mov byte ptr [edi], 0
        pc = 0x6c2e4c; continue;
      case 0x6c2e4c:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xc, 8); // 6c2e4c: cmp byte ptr [edi], 0xc
        if (R.cL) { pc = 0x6c2e54; continue; } // 6c2e4f: jl 0x6c2e54
        pc = 0x6c2e51; continue;
      case 0x6c2e51:
        R.m.w8(((R.edi) | 0) >>> 0, 0xb); // 6c2e51: mov byte ptr [edi], 0xb
        pc = 0x6c2e54; continue;
      case 0x6c2e54:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6c2e54: cmp byte ptr [ebx], 0
        if (!R.cL) { pc = 0x6c2ec8; continue; } // 6c2e57: jge 0x6c2ec8
        pc = 0x6c2e59; continue;
      case 0x6c2e59:
        pc = 0x6c2ec5; continue; // 6c2e59: jmp 0x6c2ec5
      case 0x6c2e5b:
        R.logic((R.eax >>> 0) & 0x10000, 32); // 6c2e5b: test eax, 0x10000
        if (R.zf) { pc = 0x6c2e92; continue; } // 6c2e60: je 0x6c2e92
        pc = 0x6c2e62; continue;
      case 0x6c2e62:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e62: mov dl, byte ptr [esp + 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2e66: test dl, dl
        if (R.zf) { pc = 0x6c2e92; continue; } // 6c2e68: je 0x6c2e92
        pc = 0x6c2e6a; continue;
      case 0x6c2e6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e6a: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e6e: mov dl, byte ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2e70: test al, al
        if (R.zf) { pc = 0x6c2e78; continue; } // 6c2e72: je 0x6c2e78
        pc = 0x6c2e74; continue;
      case 0x6c2e74:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c2e74: dec dl
        pc = 0x6c2e7a; continue; // 6c2e76: jmp 0x6c2e7a
      case 0x6c2e78:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c2e78: inc dl
        pc = 0x6c2e7a; continue;
      case 0x6c2e7a:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2e7a: test dl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2e7c: mov byte ptr [edi], dl
        if (!R.cL) { pc = 0x6c2e83; continue; } // 6c2e7e: jge 0x6c2e83
        pc = 0x6c2e80; continue;
      case 0x6c2e80:
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6c2e80: mov byte ptr [edi], 0
        pc = 0x6c2e83; continue;
      case 0x6c2e83:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xc, 8); // 6c2e83: cmp byte ptr [edi], 0xc
        if (R.cL) { pc = 0x6c2e8b; continue; } // 6c2e86: jl 0x6c2e8b
        pc = 0x6c2e88; continue;
      case 0x6c2e88:
        R.m.w8(((R.edi) | 0) >>> 0, 0xb); // 6c2e88: mov byte ptr [edi], 0xb
        pc = 0x6c2e8b; continue;
      case 0x6c2e8b:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6c2e8b: cmp byte ptr [ebx], 0
        if (!R.cL) { pc = 0x6c2ec8; continue; } // 6c2e8e: jge 0x6c2ec8
        pc = 0x6c2e90; continue;
      case 0x6c2e90:
        pc = 0x6c2ec5; continue; // 6c2e90: jmp 0x6c2ec5
      case 0x6c2e92:
        R.logic(((R.eax >>> 8) & 0xff) & 0x80, 8); // 6c2e92: test ah, 0x80
        if (R.zf) { pc = 0x6c2ed2; continue; } // 6c2e95: je 0x6c2ed2
        pc = 0x6c2e97; continue;
      case 0x6c2e97:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e97: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2e9b: test al, al
        if (!R.zf) { pc = 0x6c2ed2; continue; } // 6c2e9d: jne 0x6c2ed2
        pc = 0x6c2e9f; continue;
      case 0x6c2e9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2e9f: mov al, byte ptr [esp + 0x11]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ea3: mov dl, byte ptr [edi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2ea5: test al, al
        if (R.zf) { pc = 0x6c2ead; continue; } // 6c2ea7: je 0x6c2ead
        pc = 0x6c2ea9; continue;
      case 0x6c2ea9:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c2ea9: inc dl
        pc = 0x6c2eaf; continue; // 6c2eab: jmp 0x6c2eaf
      case 0x6c2ead:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6c2ead: dec dl
        pc = 0x6c2eaf; continue;
      case 0x6c2eaf:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6c2eaf: test dl, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2eb1: mov byte ptr [edi], dl
        if (!R.cL) { pc = 0x6c2eb8; continue; } // 6c2eb3: jge 0x6c2eb8
        pc = 0x6c2eb5; continue;
      case 0x6c2eb5:
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6c2eb5: mov byte ptr [edi], 0
        pc = 0x6c2eb8; continue;
      case 0x6c2eb8:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0xc, 8); // 6c2eb8: cmp byte ptr [edi], 0xc
        if (R.cL) { pc = 0x6c2ec0; continue; } // 6c2ebb: jl 0x6c2ec0
        pc = 0x6c2ebd; continue;
      case 0x6c2ebd:
        R.m.w8(((R.edi) | 0) >>> 0, 0xb); // 6c2ebd: mov byte ptr [edi], 0xb
        pc = 0x6c2ec0; continue;
      case 0x6c2ec0:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6c2ec0: cmp byte ptr [ebx], 0
        if (!R.cL) { pc = 0x6c2ec8; continue; } // 6c2ec3: jge 0x6c2ec8
        pc = 0x6c2ec5; continue;
      case 0x6c2ec5:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x0); // 6c2ec5: mov byte ptr [ebx], 0
        pc = 0x6c2ec8; continue;
      case 0x6c2ec8:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x9, 8); // 6c2ec8: cmp byte ptr [ebx], 9
        if (R.cL) { pc = 0x6c2ed6; continue; } // 6c2ecb: jl 0x6c2ed6
        pc = 0x6c2ecd; continue;
      case 0x6c2ecd:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x8); // 6c2ecd: mov byte ptr [ebx], 8
        pc = 0x6c2ed6; continue; // 6c2ed0: jmp 0x6c2ed6
      case 0x6c2ed2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ed2: mov al, byte ptr [esp + 0x11]
        pc = 0x6c2ed6; continue;
      case 0x6c2ed6:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6c2ed6: mov edx, dword ptr [ecx]
        R.logic(((R.edx >>> 8) & 0xff) & 0x40, 8); // 6c2ed8: test dh, 0x40
        if (R.zf) { pc = 0x6c2fce; continue; } // 6c2edb: je 0x6c2fce
        pc = 0x6c2ee1; continue;
      case 0x6c2ee1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ee1: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c2ee5: test cl, cl
        if (R.zf) { pc = 0x6c2f31; continue; } // 6c2ee7: je 0x6c2f31
        pc = 0x6c2ee9; continue;
      case 0x6c2ee9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ebp + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ee9: mov cl, byte ptr [esi + ebp + 6]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6c2eed: test cl, cl
        if (!R.zf) { pc = 0x6c2f31; continue; } // 6c2eef: jne 0x6c2f31
        pc = 0x6c2ef1; continue;
      case 0x6c2ef1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2ef1: test al, al
        if (R.zf) { pc = 0x6c2f17; continue; } // 6c2ef3: je 0x6c2f17
        pc = 0x6c2ef5; continue;
      case 0x6c2ef5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2ef5: mov dl, byte ptr [edi]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6c2ef7: add dl, 2
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c2efa: mov al, dl
        R.m.w8(((R.edi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6c2efc: mov byte ptr [edi], dl
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c2efe: cmp al, 0xb
        if (R.cLE) { pc = 0x6c2fc9; continue; } // 6c2f00: jle 0x6c2fc9
        pc = 0x6c2f06; continue;
      case 0x6c2f06:
        R.eax = (0xb) | 0; // 6c2f06: mov eax, 0xb
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f0b: mov byte ptr [edi], al
        R.edi = (R.pop()) | 0; // 6c2f0d: pop edi
        R.esi = (R.pop()) | 0; // 6c2f0e: pop esi
        R.ebp = (R.pop()) | 0; // 6c2f0f: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2f10: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2f11: add esp, 8
        return R.ret(4); // 6c2f14: ret 0x10
      case 0x6c2f17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2f17: mov al, byte ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6c2f19: add al, 0xfe
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f1b: mov byte ptr [edi], al
        if (!R.sf) { pc = 0x6c2fc9; continue; } // 6c2f1d: jns 0x6c2fc9
        pc = 0x6c2f23; continue;
      case 0x6c2f23:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c2f23: xor eax, eax
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f25: mov byte ptr [edi], al
        R.edi = (R.pop()) | 0; // 6c2f27: pop edi
        R.esi = (R.pop()) | 0; // 6c2f28: pop esi
        R.ebp = (R.pop()) | 0; // 6c2f29: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2f2a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2f2b: add esp, 8
        return R.ret(4); // 6c2f2e: ret 0x10
      case 0x6c2f31:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2f31: test al, al
        R.eax = (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2f33: movsx eax, byte ptr [ebp + 0x8ea8]
        if (R.zf) { pc = 0x6c2f84; continue; } // 6c2f3a: je 0x6c2f84
        pc = 0x6c2f3c; continue;
      case 0x6c2f3c:
        R.ecx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2f3c: movsx ecx, byte ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6c2f3f: add eax, 2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c2f42: cmp eax, ecx
        if (!R.cLE) { pc = 0x6c2f48; continue; } // 6c2f44: jg 0x6c2f48
        pc = 0x6c2f46; continue;
      case 0x6c2f46:
        R.eax = ((R.ecx >>> 0)) | 0; // 6c2f46: mov eax, ecx
        pc = 0x6c2f48; continue;
      case 0x6c2f48:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c2f48: cmp al, 9
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f4a: mov byte ptr [edi], al
        if (!R.cL) { pc = 0x6c2f55; continue; } // 6c2f4c: jge 0x6c2f55
        pc = 0x6c2f4e; continue;
      case 0x6c2f4e:
        R.eax = (0x9) | 0; // 6c2f4e: mov eax, 9
        pc = 0x6c2f58; continue; // 6c2f53: jmp 0x6c2f58
      case 0x6c2f55:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2f55: movsx eax, al
        pc = 0x6c2f58; continue;
      case 0x6c2f58:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f58: mov byte ptr [edi], al
        R.ecx = (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2f5a: movsx ecx, byte ptr [ebp + 0x8ea8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2f61: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6c2f64: add ecx, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c2f67: cmp ecx, eax
        if (!R.cL) { pc = 0x6c2f6d; continue; } // 6c2f69: jge 0x6c2f6d
        pc = 0x6c2f6b; continue;
      case 0x6c2f6b:
        R.eax = ((R.ecx >>> 0)) | 0; // 6c2f6b: mov eax, ecx
        pc = 0x6c2f6d; continue;
      case 0x6c2f6d:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c2f6d: cmp al, 0xb
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f6f: mov byte ptr [edi], al
        if (R.cLE) { pc = 0x6c2fc9; continue; } // 6c2f71: jle 0x6c2fc9
        pc = 0x6c2f73; continue;
      case 0x6c2f73:
        R.eax = (0xb) | 0; // 6c2f73: mov eax, 0xb
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f78: mov byte ptr [edi], al
        R.edi = (R.pop()) | 0; // 6c2f7a: pop edi
        R.esi = (R.pop()) | 0; // 6c2f7b: pop esi
        R.ebp = (R.pop()) | 0; // 6c2f7c: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2f7d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2f7e: add esp, 8
        return R.ret(4); // 6c2f81: ret 0x10
      case 0x6c2f84:
        R.ecx = (((R.m.u8(((R.edi) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2f84: movsx ecx, byte ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6c2f87: add eax, -2
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6c2f8a: cmp eax, ecx
        if (R.cL) { pc = 0x6c2f90; continue; } // 6c2f8c: jl 0x6c2f90
        pc = 0x6c2f8e; continue;
      case 0x6c2f8e:
        R.eax = ((R.ecx >>> 0)) | 0; // 6c2f8e: mov eax, ecx
        pc = 0x6c2f90; continue;
      case 0x6c2f90:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c2f90: cmp al, 2
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2f92: mov byte ptr [edi], al
        if (R.cLE) { pc = 0x6c2f9d; continue; } // 6c2f94: jle 0x6c2f9d
        pc = 0x6c2f96; continue;
      case 0x6c2f96:
        R.eax = (0x2) | 0; // 6c2f96: mov eax, 2
        pc = 0x6c2fa0; continue; // 6c2f9b: jmp 0x6c2fa0
      case 0x6c2f9d:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2f9d: movsx eax, al
        pc = 0x6c2fa0; continue;
      case 0x6c2fa0:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2fa0: mov byte ptr [edi], al
        R.ecx = (((R.m.u8(((R.ebp + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2fa2: movsx ecx, byte ptr [ebp + 0x8ea8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2fa9: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffc, 32)) | 0; // 6c2fac: add ecx, -4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6c2faf: cmp ecx, eax
        if (R.cLE) { pc = 0x6c2fb5; continue; } // 6c2fb1: jle 0x6c2fb5
        pc = 0x6c2fb3; continue;
      case 0x6c2fb3:
        R.eax = ((R.ecx >>> 0)) | 0; // 6c2fb3: mov eax, ecx
        pc = 0x6c2fb5; continue;
      case 0x6c2fb5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2fb5: test al, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2fb7: mov byte ptr [edi], al
        if (!R.cL) { pc = 0x6c2fc9; continue; } // 6c2fb9: jge 0x6c2fc9
        pc = 0x6c2fbb; continue;
      case 0x6c2fbb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6c2fbb: xor eax, eax
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2fbd: mov byte ptr [edi], al
        R.edi = (R.pop()) | 0; // 6c2fbf: pop edi
        R.esi = (R.pop()) | 0; // 6c2fc0: pop esi
        R.ebp = (R.pop()) | 0; // 6c2fc1: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2fc2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2fc3: add esp, 8
        return R.ret(4); // 6c2fc6: ret 0x10
      case 0x6c2fc9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2fc9: movsx eax, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c2fcc: mov byte ptr [edi], al
        pc = 0x6c2fce; continue;
      case 0x6c2fce:
        R.edi = (R.pop()) | 0; // 6c2fce: pop edi
        R.esi = (R.pop()) | 0; // 6c2fcf: pop esi
        R.ebp = (R.pop()) | 0; // 6c2fd0: pop ebp
        R.ebx = (R.pop()) | 0; // 6c2fd1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6c2fd2: add esp, 8
        return R.ret(4); // 6c2fd5: ret 0x10
      default: throw new Error(`f_6c2be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
