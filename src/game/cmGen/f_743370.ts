// 0x743370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544520=2, 54cdb0=2tc, 600a50=5, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x743370, 0x74339c, 0x7433a7, 0x7433b6, 0x7433cf, 0x743423, 0x743429, 0x74342b, 0x743450, 0x743459, 0x74345f, 0x743468, 0x743473, 0x743477, 0x74347b, 0x743480, 0x743486, 0x74349f, 0x7434a5, 0x7434a9, 0x7434b0, 0x7434b6, 0x7434bc, 0x7434c8, 0x7434cd, 0x7434d2, 0x7434d8, 0x7434dc, 0x7434f5, 0x7434fb, 0x7434fd, 0x7434ff, 0x743556, 0x743558, 0x743579]);
const CH = new Uint8Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4]);
function f_743370_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 743370
        R.eax = (0) | 0; // 743370: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 743376: push -1
        R.push(0x95d7bb); // 743378: push 0x95d7bb
        R.push((R.eax >>> 0)); // 74337d: push eax
        /* fs */ // 74337e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 743385: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 74338b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 74338c: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 743393: test esi, esi
        R.push((R.edi >>> 0)); // 743395: push edi
        if (R.zf) { pc = 34; continue; } // 743396: je 0x743579
        pc = 1; continue;
      case 1: // 74339c
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 74339c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74339f: test eax, eax
        if (R.zf) { pc = 34; continue; } // 7433a1: je 0x743579
        pc = 2; continue;
      case 2: // 7433a7
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 7433a7: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7433ae: test edi, edi
        if (R.zf) { pc = 34; continue; } // 7433b0: je 0x743579
        pc = 3; continue;
      case 3: // 7433b6
        R.push(0x0); // 7433b6: push 0
        R.push(0x0); // 7433b8: push 0
        R.push(0x1); // 7433ba: push 1
        R.push(0x0); // 7433bc: push 0
        R.push((R.edi >>> 0)); // 7433be: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7433bf: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7433c4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7433c7: test eax, eax
        if (R.zf) { pc = 34; continue; } // 7433c9: je 0x743579
        pc = 4; continue;
      default: return pc;
    }
  }
}
function f_743370_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 4: // 7433cf
        R.push(0x0); // 7433cf: push 0
        R.push(0xbcf); // 7433d1: push 0xbcf
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7433d6: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 7433da: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7433df: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7433e1: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 7433e5: push eax
        R.push(0x0); // 7433e6: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 7433e8: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7433f3: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7433f8: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 7433fb: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 7433fe: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 743402: push edx
        R.push(0x1); // 743403: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743405: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 74340a: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 74340d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 743410: push ecx
        R.push(0x2); // 743411: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 743413: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743417: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 74341c: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 74341f: test eax, eax
        if (R.zf) { pc = 6; continue; } // 743421: je 0x743429
        pc = 5; continue;
      case 5: // 743423
        R.edx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 743423: mov edx, dword ptr [eax + 0x33]
        R.push((R.edx >>> 0)); // 743426: push edx
        pc = 7; continue; // 743427: jmp 0x74342b
      case 6: // 743429
        R.push(0xffffffff); // 743429: push -1
        pc = 7; continue;
      case 7: // 74342b
        R.push(0x3); // 74342b: push 3
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 74342d: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743431: call 0x785790
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 743436: mov eax, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 743438: push ebx
        R.push((R.eax >>> 0)); // 743439: push eax
        R.push(0x4); // 74343a: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 74343c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743440: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 743445: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x109a, 16); // 743448: cmp word ptr [ecx + 0xb], 0x109a
        if (R.cLE) { pc = 19; continue; } // 74344e: jle 0x7434a9
        pc = 8; continue;
      case 8: // 743450
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743450: mov al, byte ptr [esi + 0x57]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 743453: mov cl, 0xf
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 743455: cmp al, cl
        if (R.cLE) { pc = 11; continue; } // 743457: jle 0x743468
        pc = 9; continue;
      case 9: // 743459
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0x6, 8); // 743459: cmp byte ptr [esi + 0x5d], 6
        if (!R.cL) { pc = 11; continue; } // 74345d: jge 0x743468
        pc = 10; continue;
      default: return pc;
    }
  }
}
function f_743370_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 10: // 74345f
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 74345f: mov al, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 743461: mov bl, al
        pc = 31; continue; // 743463: jmp 0x7434ff
      case 11: // 743468
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 743468: mov al, byte ptr [esp + 0x104]
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 74346f: cmp al, 0x20
        if (R.zf) { pc = 14; continue; } // 743471: je 0x74347b
        pc = 12; continue;
      case 12: // 743473
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 743473: cmp al, 1
        if (R.zf) { pc = 14; continue; } // 743475: je 0x74347b
        pc = 13; continue;
      case 13: // 743477
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 743477: cmp al, 0x1e
        if (!R.zf) { pc = 18; continue; } // 743479: jne 0x7434a5
        pc = 14; continue;
      case 14: // 74347b
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 74347b: cmp byte ptr [esi + 0x59], cl
        if (R.cLE) { pc = 18; continue; } // 74347e: jle 0x7434a5
        pc = 15; continue;
      case 15: // 743480
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0xa, 8); // 743480: cmp byte ptr [esi + 0x5b], 0xa
        if (R.cLE) { pc = 18; continue; } // 743484: jle 0x7434a5
        pc = 16; continue;
      case 16: // 743486
        R.edx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 743486: mov edx, dword ptr [esi + 0x42]
        R.eax = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 743489: mov eax, dword ptr [esi + 0x3e]
        R.push((R.edx >>> 0)); // 74348c: push edx
        R.push((R.eax >>> 0)); // 74348d: push eax
        R.ecx = (0xae2c90) | 0; // 74348e: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 743493: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xd2, 32); // 743498: cmp eax, 0xd2
        if (R.cLE) { pc = 18; continue; } // 74349d: jle 0x7434a5
        pc = 17; continue;
      case 17: // 74349f
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 74349f: mov al, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7434a1: mov bl, 3
        pc = 31; continue; // 7434a3: jmp 0x7434ff
      case 18: // 7434a5
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7434a5: mov al, 1
        pc = 30; continue; // 7434a7: jmp 0x7434fd
      case 19: // 7434a9
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7434a9: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7434ac: cmp al, 0xa
        if (!R.cL) { pc = 22; continue; } // 7434ae: jge 0x7434bc
        pc = 20; continue;
      case 20: // 7434b0
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x6, 8); // 7434b0: cmp byte ptr [esi + 0x59], 6
        if (!R.cL) { pc = 22; continue; } // 7434b4: jge 0x7434bc
        pc = 21; continue;
      case 21: // 7434b6
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7434b6: mov al, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7434b8: mov bl, 1
        pc = 31; continue; // 7434ba: jmp 0x7434ff
      case 22: // 7434bc
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7434bc: mov cl, byte ptr [esp + 0x104]
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 7434c3: cmp cl, 0x20
        if (R.zf) { pc = 25; continue; } // 7434c6: je 0x7434d2
        pc = 23; continue;
      default: return pc;
    }
  }
}
function f_743370_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 23: // 7434c8
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7434c8: cmp cl, 1
        if (R.zf) { pc = 25; continue; } // 7434cb: je 0x7434d2
        pc = 24; continue;
      case 24: // 7434cd
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 7434cd: cmp cl, 0x1e
        if (!R.zf) { pc = 29; continue; } // 7434d0: jne 0x7434fb
        pc = 25; continue;
      case 25: // 7434d2
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 7434d2: cmp byte ptr [esi + 0x59], 0xf
        if (R.cLE) { pc = 29; continue; } // 7434d6: jle 0x7434fb
        pc = 26; continue;
      case 26: // 7434d8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7434d8: cmp al, 0xa
        if (R.cLE) { pc = 29; continue; } // 7434da: jle 0x7434fb
        pc = 27; continue;
      case 27: // 7434dc
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 7434dc: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 7434df: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 7434e2: push ecx
        R.push((R.edx >>> 0)); // 7434e3: push edx
        R.ecx = (0xae2c90) | 0; // 7434e4: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7434e9: call 0x54cdb0
        R.sub((R.eax >>> 0), 0xd2, 32); // 7434ee: cmp eax, 0xd2
        if (R.cLE) { pc = 29; continue; } // 7434f3: jle 0x7434fb
        pc = 28; continue;
      case 28: // 7434f5
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7434f5: mov al, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7434f7: mov bl, 3
        pc = 31; continue; // 7434f9: jmp 0x7434ff
      case 29: // 7434fb
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7434fb: mov al, 2
        pc = 30; continue;
      case 30: // 7434fd
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7434fd: mov bl, 2
        pc = 31; continue;
      default: return pc;
    }
  }
}
function f_743370_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 31: // 7434ff
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7434ff: movsx eax, al
        R.push((R.eax >>> 0)); // 743502: push eax
        R.push(0x5); // 743503: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743505: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743509: call 0x785790
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 74350e: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 743511: push ecx
        R.push(0x6); // 743512: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743514: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743518: call 0x785790
        R.edx = (((R.m.u8(((R.esp + 0x104) | 0) >>> 0)) << 24 >> 24)) | 0; // 74351d: movsx edx, byte ptr [esp + 0x104]
        R.push((R.edx >>> 0)); // 743525: push edx
        R.push(0x7); // 743526: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 743528: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 74352c: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x108) | 0) >>> 0)) << 16 >> 16)) | 0; // 743531: movsx eax, word ptr [esp + 0x108]
        R.push((R.eax >>> 0)); // 743539: push eax
        R.push(0x8); // 74353a: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 74353c: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743540: call 0x785790
        R.push(0x0); // 743545: push 0
        R.push((R.esi >>> 0)); // 743547: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 743548: xor bl, bl
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 74354a: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 74354f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 743552: test eax, eax
        if (R.zf) { pc = 33; continue; } // 743554: je 0x743558
        pc = 32; continue;
      case 32: // 743556
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 743556: mov bl, 1
        pc = 33; continue;
      case 33: // 743558
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 743558: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 74355b: push ecx
        R.push(0x9); // 74355c: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 74355e: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 743562: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 743567: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 74356d: lea edx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 743571: push edi
        R.push((R.edx >>> 0)); // 743572: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 743573: call 0x7861e0
        R.ebx = (R.pop()) | 0; // 743578: pop ebx
        pc = 34; continue;
      case 34: // 743579
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 743579: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 743580: pop edi
        R.esi = (R.pop()) | 0; // 743581: pop esi
        /* fs */ // 743582: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 743589: add esp, 0xec
        R.rv = R.ret(4); return -1; // 74358f: ret 0x10
      default: return pc;
    }
  }
}
export function f_743370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 35) throw new Error(`f_743370: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_743370_0(R, pc); break;
      case 1: np = f_743370_1(R, pc); break;
      case 2: np = f_743370_2(R, pc); break;
      case 3: np = f_743370_3(R, pc); break;
      case 4: np = f_743370_4(R, pc); break;
      default: throw new Error(`f_743370: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_743370: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_743370.shared = true;
