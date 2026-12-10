// 0x5acbe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 48dee0=0t, 53b900=1, 5abf10=4tc, 5af5b0=2, 5e8290=9, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5acbe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5acbe0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5acbe0:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 5acbe0: sub esp, 0x224
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5acbe6: mov eax, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 5acbed: mov edx, dword ptr [esp + 0x22c]
        R.push((R.ebx >>> 0)); // 5acbf4: push ebx
        R.push((R.ebp >>> 0)); // 5acbf5: push ebp
        R.push((R.esi >>> 0)); // 5acbf6: push esi
        R.push((R.edi >>> 0)); // 5acbf7: push edi
        R.edi = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 5acbf8: mov edi, dword ptr [esp + 0x248]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5acbff: mov dword ptr [esp + 0x30], ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5acc03: xor ecx, ecx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5acc05: cmp edi, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5acc08: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5acc0c: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5acc10: mov dword ptr [esp + 0x20], edx
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5acc14: mov byte ptr [esp + 0x2c], cl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5acc18: mov dword ptr [esp + 0x24], ecx
        if (R.zf) { pc = 0x5acce0; continue; } // 5acc1c: je 0x5acce0
        pc = 0x5acc22; continue;
      case 0x5acc22:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5acc22: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 5acc28: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5acc2b: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5acc2e: add eax, edi
        R.esi = (((R.edi + R.eax * 4) | 0)) | 0; // 5acc30: lea esi, [edi + eax*4]
        R.edx = (((R.esi + R.ecx) | 0)) | 0; // 5acc33: lea edx, [esi + ecx]
        R.push((R.edx >>> 0)); // 5acc36: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5acc37: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5acc3c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acc3f: test eax, eax
        if (R.zf) { pc = 0x5acc5a; continue; } // 5acc41: je 0x5acc5a
        pc = 0x5acc43; continue;
      case 0x5acc43:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5acc43: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x1); // 5acc48: mov byte ptr [esp + 0x19], 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 5acc4d: mov dword ptr [esp + 0x14], 2
        pc = 0x5acd15; continue; // 5acc55: jmp 0x5acd15
      case 0x5acc5a:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5acc5a: mov eax, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x2); // 5acc5f: mov byte ptr [esp + 0x18], 2
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x3); // 5acc64: mov byte ptr [esp + 0x19], 3
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x4); // 5acc69: mov byte ptr [esp + 0x1a], 4
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 5acc6e: lea ecx, [esi + eax]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x5); // 5acc71: mov byte ptr [esp + 0x1b], 5
        R.push((R.ecx >>> 0)); // 5acc76: push ecx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x6); // 5acc77: mov byte ptr [esp + 0x20], 6
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x7); // 5acc7c: mov byte ptr [esp + 0x21], 7
        R.call(0x48dee0, { n: 0, thisEcx: true, calleeClean: false }); // 5acc81: call 0x48dee0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5acc86: mov edx, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acc8c: mov byte ptr [esp + 0x22], al
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5acc90: add esi, edx
        R.push((R.esi >>> 0)); // 5acc92: push esi
        R.call(0x5af5b0, { n: 2, thisEcx: false, calleeClean: false }); // 5acc93: call 0x5af5b0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5acc98: add esp, 8
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acc9b: mov byte ptr [esp + 0x1f], al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x8); // 5acc9f: mov dword ptr [esp + 0x14], 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5acca7: xor cl, cl
        pc = 0x5acca9; continue;
      case 0x5acca9:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5acca9: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5accab: inc dl
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5accad: movsx eax, dl
        R.sub((R.eax >>> 0), 0x8, 32); // 5accb0: cmp eax, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5accb3: mov bl, dl
        if (!R.cL) { pc = 0x5accd7; continue; } // 5accb5: jge 0x5accd7
        pc = 0x5accb7; continue;
      case 0x5accb7:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5accb7: movsx ecx, cl
        R.esi = (((R.esp + R.ecx + 0x18) | 0)) | 0; // 5accba: lea esi, [esp + ecx + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5accbe: mov cl, byte ptr [esp + ecx + 0x18]
        pc = 0x5accc2; continue;
      case 0x5accc2:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0), 8); // 5accc2: cmp cl, byte ptr [esp + eax + 0x18]
        if (R.zf) { pc = 0x5accd4; continue; } // 5accc6: je 0x5accd4
        pc = 0x5accc8; continue;
      case 0x5accc8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5accc8: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5accca: movsx eax, bl
        R.sub((R.eax >>> 0), 0x8, 32); // 5acccd: cmp eax, 8
        if (R.cL) { pc = 0x5accc2; continue; } // 5accd0: jl 0x5accc2
        pc = 0x5accd2; continue;
      case 0x5accd2:
        pc = 0x5accd7; continue; // 5accd2: jmp 0x5accd7
      case 0x5accd4:
        R.m.w8(((R.esi) | 0) >>> 0, 0xff); // 5accd4: mov byte ptr [esi], 0xff
        pc = 0x5accd7; continue;
      case 0x5accd7:
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5accd7: mov cl, dl
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 5accd9: cmp cl, 7
        if (R.cL) { pc = 0x5acca9; continue; } // 5accdc: jl 0x5acca9
        pc = 0x5accde; continue;
      case 0x5accde:
        pc = 0x5acd15; continue; // 5accde: jmp 0x5acd15
      case 0x5acce0:
        R.edx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5acce0: mov edx, dword ptr [esp + 0x250]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5acce7: cmp edx, -1
        if (R.cLE) { pc = 0x5acd19; continue; } // 5accea: jle 0x5acd19
        pc = 0x5accec; continue;
      case 0x5accec:
        R.ebx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5accec: mov ebx, dword ptr [0xae23d0]
        R.eax = (((R.edx + R.edx * 2) | 0)) | 0; // 5accf2: lea eax, [edx + edx*2]
        R.push((R.ecx >>> 0)); // 5accf5: push ecx
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5accf6: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5accf9: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5accfc: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5accfe: add eax, ebx
        R.push((R.eax >>> 0)); // 5acd00: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5acd01: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5acd06: add esp, 8
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5acd09: mov byte ptr [esp + 0x18], al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 5acd0d: mov dword ptr [esp + 0x14], 1
        pc = 0x5acd15; continue;
      case 0x5acd15:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5acd15: mov ecx, dword ptr [esp + 0x14]
        pc = 0x5acd19; continue;
      case 0x5acd19:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x258) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acd19: mov bl, byte ptr [esp + 0x258]
        R.ebp = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 5acd20: mov ebp, dword ptr [esp + 0x24c]
        pc = 0x5acd27; continue;
      case 0x5acd27:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5acd27: mov esi, dword ptr [esp + 0x28]
        R.sub(((R.esi >>> 0) & 0xffff), 0x16e, 16); // 5acd2b: cmp si, 0x16e
        if (!R.cf) { pc = 0x5ace4e; continue; } // 5acd30: jae 0x5ace4e
        pc = 0x5acd36; continue;
      case 0x5acd36:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5acd36: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x244) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acd3a: mov ax, word ptr [esp + 0x244]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5acd42: cmp dx, ax
        if (!R.cBE) { pc = 0x5acec7; continue; } // 5acd45: ja 0x5acec7
        pc = 0x5acd4b; continue;
      case 0x5acd4b:
        if (!R.zf) { pc = 0x5acd5b; continue; } // 5acd4b: jne 0x5acd5b
        pc = 0x5acd4d; continue;
      case 0x5acd4d:
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x240) | 0) >>> 0), 16); // 5acd4d: cmp si, word ptr [esp + 0x240]
        if (!R.cBE) { pc = 0x5acec7; continue; } // 5acd55: ja 0x5acec7
        pc = 0x5acd5b; continue;
      case 0x5acd5b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5acd5b: test ecx, ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5acd5d: mov byte ptr [esp + 0x13], 0
        if (R.cLE) { pc = 0x5ace27; continue; } // 5acd62: jle 0x5ace27
        pc = 0x5acd68; continue;
      case 0x5acd68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5acd68: xor eax, eax
        pc = 0x5acd6a; continue;
      case 0x5acd6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acd6a: mov al, byte ptr [esp + eax + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5acd6e: cmp al, 0xff
        if (R.zf) { pc = 0x5ace12; continue; } // 5acd70: je 0x5ace12
        pc = 0x5acd76; continue;
      case 0x5acd76:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5acd76: mov ecx, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 5acd7a: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5acd7b: mov eax, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 5acd7f: push eax
        R.push((R.esi >>> 0)); // 5acd80: push esi
        R.push((R.edx >>> 0)); // 5acd81: push edx
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5acd82: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5acd87: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5acd89: test esi, esi
        if (R.zf) { pc = 0x5ace06; continue; } // 5acd8b: je 0x5ace06
        pc = 0x5acd8d; continue;
      case 0x5acd8d:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5acd8d: mov ecx, dword ptr [esi + 2]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5acd90: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5acd93: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5acd95: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acd9a: test eax, eax
        if (R.zf) { pc = 0x5ace06; continue; } // 5acd9c: je 0x5ace06
        pc = 0x5acd9e; continue;
      case 0x5acd9e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5acd9e: mov cl, byte ptr [esp + 0x254]
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 5acda5: cmp cl, 0xfe
        if (R.zf) { pc = 0x5acdaf; continue; } // 5acda8: je 0x5acdaf
        pc = 0x5acdaa; continue;
      case 0x5acdaa:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.eax + 0x42) | 0) >>> 0), 8); // 5acdaa: cmp cl, byte ptr [eax + 0x42]
        if (!R.zf) { pc = 0x5acdfb; continue; } // 5acdad: jne 0x5acdfb
        pc = 0x5acdaf; continue;
      case 0x5acdaf:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5acdaf: cmp edi, -1
        if (R.zf) { pc = 0x5acdd5; continue; } // 5acdb2: je 0x5acdd5
        pc = 0x5acdb4; continue;
      case 0x5acdb4:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5acdb4: mov ecx, dword ptr [eax + 0xc]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5acdb7: cmp edi, ecx
        if (R.zf) { pc = 0x5acdc0; continue; } // 5acdb9: je 0x5acdc0
        pc = 0x5acdbb; continue;
      case 0x5acdbb:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax + 0x10) | 0) >>> 0), 32); // 5acdbb: cmp edi, dword ptr [eax + 0x10]
        if (!R.zf) { pc = 0x5acdfb; continue; } // 5acdbe: jne 0x5acdfb
        pc = 0x5acdc0; continue;
      case 0x5acdc0:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 5acdc0: cmp bl, 0xff
        if (R.zf) { pc = 0x5acdd5; continue; } // 5acdc3: je 0x5acdd5
        pc = 0x5acdc5; continue;
      case 0x5acdc5:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5acdc5: cmp edi, ecx
        if (!R.zf) { pc = 0x5acdd0; continue; } // 5acdc7: jne 0x5acdd0
        pc = 0x5acdc9; continue;
      case 0x5acdc9:
        R.sub(R.m.u8(((R.eax + 0x40) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5acdc9: cmp byte ptr [eax + 0x40], bl
        if (!R.zf) { pc = 0x5acdfb; continue; } // 5acdcc: jne 0x5acdfb
        pc = 0x5acdce; continue;
      case 0x5acdce:
        pc = 0x5acdd5; continue; // 5acdce: jmp 0x5acdd5
      case 0x5acdd0:
        R.sub(R.m.u8(((R.eax + 0x41) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5acdd0: cmp byte ptr [eax + 0x41], bl
        if (!R.zf) { pc = 0x5acdfb; continue; } // 5acdd3: jne 0x5acdfb
        pc = 0x5acdd5; continue;
      case 0x5acdd5:
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5acdd5: mov ecx, dword ptr [esp + 0x250]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5acddc: cmp ecx, -1
        if (R.zf) { pc = 0x5acde5; continue; } // 5acddf: je 0x5acde5
        pc = 0x5acde1; continue;
      case 0x5acde1:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5acde1: cmp ecx, dword ptr [eax]
        if (!R.zf) { pc = 0x5acdfb; continue; } // 5acde3: jne 0x5acdfb
        pc = 0x5acde5; continue;
      case 0x5acde5:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5acde5: test ebp, ebp
        if (R.zf) { pc = 0x5acdf7; continue; } // 5acde7: je 0x5acdf7
        pc = 0x5acde9; continue;
      case 0x5acde9:
        R.push(0x4f); // 5acde9: push 0x4f
        R.push((R.eax >>> 0)); // 5acdeb: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5acdec: mov ecx, ebp
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5acdee: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5acdf3: test eax, eax
        if (R.zf) { pc = 0x5ace64; continue; } // 5acdf5: je 0x5ace64
        pc = 0x5acdf7; continue;
      case 0x5acdf7:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 1, 32)); // 5acdf7: inc dword ptr [esp + 0x24]
        pc = 0x5acdfb; continue;
      case 0x5acdfb:
        R.ecx = ((R.esi >>> 0)) | 0; // 5acdfb: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5acdfd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ace02: test eax, eax
        if (!R.zf) { pc = 0x5acd9e; continue; } // 5ace04: jne 0x5acd9e
        pc = 0x5ace06; continue;
      case 0x5ace06:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ace06: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ace0a: mov edx, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ace0e: mov esi, dword ptr [esp + 0x28]
        pc = 0x5ace12; continue;
      case 0x5ace12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ace12: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ace16: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ace18: mov byte ptr [esp + 0x13], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ace1c: movsx eax, al
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ace1f: cmp eax, ecx
        if (R.cL) { pc = 0x5acd6a; continue; } // 5ace21: jl 0x5acd6a
        pc = 0x5ace27; continue;
      case 0x5ace27:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ace27: mov al, byte ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ace2b: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5ace2d: cmp al, 3
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ace2f: mov byte ptr [esp + 0x2c], al
        if (R.cf) { pc = 0x5acd5b; continue; } // 5ace33: jb 0x5acd5b
        pc = 0x5ace39; continue;
      case 0x5ace39:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5ace39: inc esi
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 5ace3a: mov byte ptr [esp + 0x2c], 0
        R.sub(((R.esi >>> 0) & 0xffff), 0x16e, 16); // 5ace3f: cmp si, 0x16e
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 5ace44: mov dword ptr [esp + 0x28], esi
        if (R.cf) { pc = 0x5acd36; continue; } // 5ace48: jb 0x5acd36
        pc = 0x5ace4e; continue;
      case 0x5ace4e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ace4e: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5ace52: mov dword ptr [esp + 0x28], 0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ace5a: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5ace5b: mov dword ptr [esp + 0x20], eax
        pc = 0x5acd27; continue; // 5ace5f: jmp 0x5acd27
      case 0x5ace64:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5ace64: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 5ace68: lea eax, [esp + 0x134]
        R.push((R.edx >>> 0)); // 5ace6f: push edx
        R.push((R.eax >>> 0)); // 5ace70: push eax
        R.push(0x0); // 5ace71: push 0
        R.push(0x0); // 5ace73: push 0
        R.push(0x9cc208); // 5ace75: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ace7a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ace7f: add esp, 0x14
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5ace82: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 5ace86: lea edx, [esp + 0x134]
        R.push(0x93b); // 5ace8d: push 0x93b
        R.push((R.ecx >>> 0)); // 5ace92: push ecx
        R.push((R.edx >>> 0)); // 5ace93: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ace94: call 0x90d130
        R.push((R.eax >>> 0)); // 5ace99: push eax
        R.push(0x9870e8); // 5ace9a: push 0x9870e8
        R.push(0xae24d0); // 5ace9f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5acea4: call 0x944c9f
        R.push(0x0); // 5acea9: push 0
        R.push(0xae24d0); // 5aceab: push 0xae24d0
        R.push(0x9870e0); // 5aceb0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aceb5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aceba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5acebd: mov dword ptr [0xb67a34], 0
        pc = 0x5acec7; continue;
      case 0x5acec7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5acec7: mov ax, word ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 5acecc: pop edi
        R.esi = (R.pop()) | 0; // 5acecd: pop esi
        R.ebp = (R.pop()) | 0; // 5acece: pop ebp
        R.ebx = (R.pop()) | 0; // 5acecf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 5aced0: add esp, 0x224
        return R.ret(9); // 5aced6: ret 0x24
      default: throw new Error(`f_5acbe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
