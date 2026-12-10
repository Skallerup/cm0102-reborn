// 0x562370 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5601e0=1tc, 5e8290=6, 5ee4a0=19tc, 66f4e0=0, 77ac30=3tc, 7fee80=0t, 90d130=0, 944c9f=6, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_562370(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x562370;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x562370:
        R.eax = (0x28a4) | 0; // 562370: mov eax, 0x28a4
        R.esp = (R.esp - R.eax) | 0; // 562375: call 0x945610
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 56237a: mov eax, dword ptr [0xae2900]
        R.push((R.ebx >>> 0)); // 56237f: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28b4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 562380: mov bl, byte ptr [esp + 0x28b4]
        R.push((R.ebp >>> 0)); // 562387: push ebp
        R.push((R.esi >>> 0)); // 562388: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 562389: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 56238b: xor ebp, ebp
        R.sub((R.eax >>> 0), 0x1, 32); // 56238d: cmp eax, 1
        R.push((R.edi >>> 0)); // 562390: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 562391: mov dword ptr [esp + 0x20], esi
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebp >>> 0)); // 562395: mov dword ptr [0xae28fc], ebp
        if (!R.cf) { pc = 0x562401; continue; } // 56239b: jae 0x562401
        pc = 0x56239d; continue;
      case 0x56239d:
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 56239d: lea eax, [esp + 0xb4]
        R.ecx = (((R.esp + 0x1b4) | 0)) | 0; // 5623a4: lea ecx, [esp + 0x1b4]
        R.push((R.eax >>> 0)); // 5623ab: push eax
        R.push((R.ecx >>> 0)); // 5623ac: push ecx
        R.push((R.ebp >>> 0)); // 5623ad: push ebp
        R.push((R.ebp >>> 0)); // 5623ae: push ebp
        R.push(0x9c3734); // 5623af: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5623b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5623b9: add esp, 0x14
        R.edx = (((R.esp + 0xb4) | 0)) | 0; // 5623bc: lea edx, [esp + 0xb4]
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 5623c3: lea eax, [esp + 0x1b4]
        R.push(0x85); // 5623ca: push 0x85
        R.push((R.edx >>> 0)); // 5623cf: push edx
        R.push((R.eax >>> 0)); // 5623d0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5623d1: call 0x90d130
        R.push((R.eax >>> 0)); // 5623d6: push eax
        R.push(0x9870e8); // 5623d7: push 0x9870e8
        R.push(0xae24d0); // 5623dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5623e1: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5623e6: push ebp
        R.push(0xae24d0); // 5623e7: push 0xae24d0
        R.push(0x9870e0); // 5623ec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5623f1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5623f6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5623f9: mov dword ptr [0xb67a34], ebp
        pc = 0x562414; continue; // 5623ff: jmp 0x562414
      case 0x562401:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 562401: mov ecx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 562407: mov byte ptr [ecx], bl
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562409: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56240e: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56240f: mov dword ptr [0xae28fc], eax
        pc = 0x562414; continue;
      case 0x562414:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 562414: test bl, bl
        if (!R.zf) { pc = 0x5627c8; continue; } // 562416: jne 0x5627c8
        pc = 0x56241c; continue;
      case 0x56241c:
        R.ecx = (0xb74450) | 0; // 56241c: mov ecx, 0xb74450
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 562421: call 0x7fee80
        R.edi = ((R.eax >>> 0)) | 0; // 562426: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 562428: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56242b: xor eax, eax
        R.str('repne scasb'); // 56242d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 56242f: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 562431: dec ecx
        R.edi = ((R.ecx >>> 0)) | 0; // 562432: mov edi, ecx
        R.ecx = (0xb74450) | 0; // 562434: mov ecx, 0xb74450
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 562439: inc edi
        R.call(0x7fee80, { n: 0, thisEcx: true, calleeClean: false }); // 56243a: call 0x7fee80
        R.push((R.edi >>> 0)); // 56243f: push edi
        R.ecx = (0xae28f8) | 0; // 562440: mov ecx, 0xae28f8
        R.esi = ((R.eax >>> 0)) | 0; // 562445: mov esi, eax
        R.call(0x5601e0, { n: 1, thisEcx: true, calleeClean: true }); // 562447: call 0x5601e0
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56244c: mov edx, dword ptr [0xae28f8]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 562452: movsx eax, di
        R.edi = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562455: mov edi, dword ptr [0xae28fc]
        R.ecx = ((R.eax >>> 0)) | 0; // 56245b: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 56245d: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 56245f: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 562461: shr ecx, 2
        R.str('rep movsd'); // 562464: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 562466: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 562468: and ecx, 3
        R.str('rep movsb'); // 56246b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56246d: mov ecx, dword ptr [0xae28fc]
        R.edi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 562473: mov edi, dword ptr [0xae316c]
        R.esi = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 562479: mov esi, dword ptr [0xae2900]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56247f: add ecx, eax
        R.sub((R.edi >>> 0), 0x7e0, 32); // 562481: cmp edi, 0x7e0
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ecx >>> 0)); // 562487: mov dword ptr [0xae28fc], ecx
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 56248d: lea edx, [ecx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 562490: sete al
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562493: cmp edx, esi
        if (R.cBE) { pc = 0x5624fb; continue; } // 562495: jbe 0x5624fb
        pc = 0x562497; continue;
      case 0x562497:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 562497: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 56249e: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 5624a5: push eax
        R.push((R.ecx >>> 0)); // 5624a6: push ecx
        R.push((R.ebp >>> 0)); // 5624a7: push ebp
        R.push((R.ebp >>> 0)); // 5624a8: push ebp
        R.push(0x9c3734); // 5624a9: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5624ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5624b3: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 5624b6: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 5624bd: lea eax, [esp + 0xb4]
        R.push(0x85); // 5624c4: push 0x85
        R.push((R.edx >>> 0)); // 5624c9: push edx
        R.push((R.eax >>> 0)); // 5624ca: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5624cb: call 0x90d130
        R.push((R.eax >>> 0)); // 5624d0: push eax
        R.push(0x9870e8); // 5624d1: push 0x9870e8
        R.push(0xae24d0); // 5624d6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5624db: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5624e0: push ebp
        R.push(0xae24d0); // 5624e1: push 0xae24d0
        R.push(0x9870e0); // 5624e6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5624eb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5624f0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5624f3: mov dword ptr [0xb67a34], ebp
        pc = 0x56250f; continue; // 5624f9: jmp 0x56250f
      case 0x5624fb:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5624fb: mov edx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 562501: mov byte ptr [ecx + edx], al
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562504: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 562509: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56250a: mov dword ptr [0xae28fc], eax
        pc = 0x56250f; continue;
      case 0x56250f:
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56250f: mov ecx, dword ptr [0xae28fc]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 562515: mov esi, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 562519: mov ebx, dword ptr [0xae2900]
        R.edi = (0x2) | 0; // 56251f: mov edi, 2
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e99e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562524: mov ax, word ptr [esi + 0x12e99e]
        R.edx = (((R.ecx + 0x2) | 0)) | 0; // 56252b: lea edx, [ecx + 2]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 56252e: cmp edx, ebx
        if (R.cBE) { pc = 0x562596; continue; } // 562530: jbe 0x562596
        pc = 0x562532; continue;
      case 0x562532:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 562532: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 562539: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 562540: push eax
        R.push((R.ecx >>> 0)); // 562541: push ecx
        R.push((R.ebp >>> 0)); // 562542: push ebp
        R.push((R.ebp >>> 0)); // 562543: push ebp
        R.push(0x9c3734); // 562544: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562549: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56254e: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 562551: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 562558: lea eax, [esp + 0xb4]
        R.push(0x86); // 56255f: push 0x86
        R.push((R.edx >>> 0)); // 562564: push edx
        R.push((R.eax >>> 0)); // 562565: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 562566: call 0x90d130
        R.push((R.eax >>> 0)); // 56256b: push eax
        R.push(0x9870e8); // 56256c: push 0x9870e8
        R.push(0xae24d0); // 562571: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 562576: call 0x944c9f
        R.push((R.ebp >>> 0)); // 56257b: push ebp
        R.push(0xae24d0); // 56257c: push 0xae24d0
        R.push(0x9870e0); // 562581: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 562586: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56258b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 56258e: mov dword ptr [0xb67a34], ebp
        pc = 0x5625ac; continue; // 562594: jmp 0x5625ac
      case 0x562596:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 562596: mov edx, dword ptr [0xae28f8]
        R.m.w16(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56259c: mov word ptr [ecx + edx], ax
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5625a0: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5625a5: add eax, edi
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5625a7: mov dword ptr [0xae28fc], eax
        pc = 0x5625ac; continue;
      case 0x5625ac:
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5625ac: mov ecx, dword ptr [0xae28fc]
        R.ebx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5625b2: mov ebx, dword ptr [0xae2900]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5625b8: mov ax, word ptr [esi + 0x12e9a0]
        R.edx = (((R.ecx + 0x2) | 0)) | 0; // 5625bf: lea edx, [ecx + 2]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5625c2: cmp edx, ebx
        if (R.cBE) { pc = 0x56262a; continue; } // 5625c4: jbe 0x56262a
        pc = 0x5625c6; continue;
      case 0x5625c6:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 5625c6: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 5625cd: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 5625d4: push eax
        R.push((R.ecx >>> 0)); // 5625d5: push ecx
        R.push((R.ebp >>> 0)); // 5625d6: push ebp
        R.push((R.ebp >>> 0)); // 5625d7: push ebp
        R.push(0x9c3734); // 5625d8: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5625dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5625e2: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 5625e5: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 5625ec: lea eax, [esp + 0xb4]
        R.push(0x86); // 5625f3: push 0x86
        R.push((R.edx >>> 0)); // 5625f8: push edx
        R.push((R.eax >>> 0)); // 5625f9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5625fa: call 0x90d130
        R.push((R.eax >>> 0)); // 5625ff: push eax
        R.push(0x9870e8); // 562600: push 0x9870e8
        R.push(0xae24d0); // 562605: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56260a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 56260f: push ebp
        R.push(0xae24d0); // 562610: push 0xae24d0
        R.push(0x9870e0); // 562615: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56261a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56261f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 562622: mov dword ptr [0xb67a34], ebp
        pc = 0x562640; continue; // 562628: jmp 0x562640
      case 0x56262a:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56262a: mov edx, dword ptr [0xae28f8]
        R.m.w16(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 562630: mov word ptr [ecx + edx], ax
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562634: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 562639: add eax, edi
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56263b: mov dword ptr [0xae28fc], eax
        pc = 0x562640; continue;
      case 0x562640:
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562640: mov ecx, dword ptr [0xae28fc]
        R.ebx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 562646: mov ebx, dword ptr [0xae2900]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12f4fe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56264c: mov al, byte ptr [esi + 0x12f4fe]
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 562652: lea edx, [ecx + 1]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 562655: cmp edx, ebx
        if (R.cBE) { pc = 0x5626bd; continue; } // 562657: jbe 0x5626bd
        pc = 0x562659; continue;
      case 0x562659:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 562659: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 562660: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 562667: push eax
        R.push((R.ecx >>> 0)); // 562668: push ecx
        R.push((R.ebp >>> 0)); // 562669: push ebp
        R.push((R.ebp >>> 0)); // 56266a: push ebp
        R.push(0x9c3734); // 56266b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562670: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 562675: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 562678: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 56267f: lea eax, [esp + 0xb4]
        R.push(0x85); // 562686: push 0x85
        R.push((R.edx >>> 0)); // 56268b: push edx
        R.push((R.eax >>> 0)); // 56268c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56268d: call 0x90d130
        R.push((R.eax >>> 0)); // 562692: push eax
        R.push(0x9870e8); // 562693: push 0x9870e8
        R.push(0xae24d0); // 562698: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56269d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5626a2: push ebp
        R.push(0xae24d0); // 5626a3: push 0xae24d0
        R.push(0x9870e0); // 5626a8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5626ad: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5626b2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5626b5: mov dword ptr [0xb67a34], ebp
        pc = 0x5626d1; continue; // 5626bb: jmp 0x5626d1
      case 0x5626bd:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5626bd: mov edx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5626c3: mov byte ptr [ecx + edx], al
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5626c6: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5626cb: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5626cc: mov dword ptr [0xae28fc], eax
        pc = 0x5626d1; continue;
      case 0x5626d1:
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5626d1: mov ecx, dword ptr [0xae28fc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12f4ff) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5626d7: mov ax, word ptr [esi + 0x12f4ff]
        R.esi = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5626de: mov esi, dword ptr [0xae2900]
        R.edx = (((R.ecx + 0x2) | 0)) | 0; // 5626e4: lea edx, [ecx + 2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5626e7: cmp edx, esi
        if (R.cBE) { pc = 0x56274f; continue; } // 5626e9: jbe 0x56274f
        pc = 0x5626eb; continue;
      case 0x5626eb:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 5626eb: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 5626f2: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 5626f9: push eax
        R.push((R.ecx >>> 0)); // 5626fa: push ecx
        R.push((R.ebp >>> 0)); // 5626fb: push ebp
        R.push((R.ebp >>> 0)); // 5626fc: push ebp
        R.push(0x9c3734); // 5626fd: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562702: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 562707: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 56270a: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 562711: lea eax, [esp + 0xb4]
        R.push(0x86); // 562718: push 0x86
        R.push((R.edx >>> 0)); // 56271d: push edx
        R.push((R.eax >>> 0)); // 56271e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56271f: call 0x90d130
        R.push((R.eax >>> 0)); // 562724: push eax
        R.push(0x9870e8); // 562725: push 0x9870e8
        R.push(0xae24d0); // 56272a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56272f: call 0x944c9f
        R.push((R.ebp >>> 0)); // 562734: push ebp
        R.push(0xae24d0); // 562735: push 0xae24d0
        R.push(0x9870e0); // 56273a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56273f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 562744: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 562747: mov dword ptr [0xb67a34], ebp
        pc = 0x562765; continue; // 56274d: jmp 0x562765
      case 0x56274f:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56274f: mov edx, dword ptr [0xae28f8]
        R.m.w16(((R.ecx + R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 562755: mov word ptr [ecx + edx], ax
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562759: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 56275e: add eax, edi
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 562760: mov dword ptr [0xae28fc], eax
        pc = 0x562765; continue;
      case 0x562765:
        R.eax = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 562765: mov eax, dword ptr [esp + 0x28bc]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56276c: mov ecx, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 562772: mov edx, dword ptr [0xae28f8]
        R.push((R.eax >>> 0)); // 562778: push eax
        R.push((R.ecx >>> 0)); // 562779: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28c0) | 0) >>> 0)) | 0; // 56277a: mov ecx, dword ptr [esp + 0x28c0]
        R.push((R.edx >>> 0)); // 562781: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 562782: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 562787: test eax, eax
        if (!R.zf) { pc = 0x563c87; continue; } // 562789: jne 0x563c87
        pc = 0x56278f; continue;
      case 0x56278f:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 56278f: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 562796: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 56279d: push eax
        R.push((R.ecx >>> 0)); // 56279e: push ecx
        R.push((R.ebp >>> 0)); // 56279f: push ebp
        R.push((R.ebp >>> 0)); // 5627a0: push ebp
        R.push(0x9c36ec); // 5627a1: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5627a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5627ab: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 5627ae: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 5627b5: lea eax, [esp + 0xb4]
        R.push(0x826); // 5627bc: push 0x826
        R.push((R.edx >>> 0)); // 5627c1: push edx
        R.push((R.eax >>> 0)); // 5627c2: push eax
        pc = 0x563fea; continue; // 5627c3: jmp 0x563fea
      case 0x5627c8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5627c8: cmp bl, 2
        if (!R.zf) { pc = 0x562840; continue; } // 5627cb: jne 0x562840
        pc = 0x5627cd; continue;
      case 0x5627cd:
        R.ecx = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 5627cd: mov ecx, dword ptr [esp + 0x28bc]
        R.eax = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 5627d4: mov eax, dword ptr [0xae290c]
        R.edx = (R.m.u32(((0xae2908) | 0) >>> 0)) | 0; // 5627d9: mov edx, dword ptr [0xae2908]
        R.push((R.ecx >>> 0)); // 5627df: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 5627e0: mov ecx, dword ptr [esp + 0x28bc]
        R.push((R.eax >>> 0)); // 5627e7: push eax
        R.push((R.edx >>> 0)); // 5627e8: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 5627e9: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5627ee: test eax, eax
        if (!R.zf) { pc = 0x56282b; continue; } // 5627f0: jne 0x56282b
        pc = 0x5627f2; continue;
      case 0x5627f2:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 5627f2: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 5627f9: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 562800: push eax
        R.push((R.ecx >>> 0)); // 562801: push ecx
        R.push((R.ebp >>> 0)); // 562802: push ebp
        R.push((R.ebp >>> 0)); // 562803: push ebp
        R.push(0x9c36ec); // 562804: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562809: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56280e: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 562811: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 562818: lea eax, [esp + 0xb4]
        R.push(0x835); // 56281f: push 0x835
        R.push((R.edx >>> 0)); // 562824: push edx
        R.push((R.eax >>> 0)); // 562825: push eax
        pc = 0x563fea; continue; // 562826: jmp 0x563fea
      case 0x56282b:
        R.edi = (R.m.u32(((0xae290c) | 0) >>> 0)) | 0; // 56282b: mov edi, dword ptr [0xae290c]
        R.eax = ((R.edi >>> 0)) | 0; // 562831: mov eax, edi
        R.edi = (R.pop()) | 0; // 562833: pop edi
        R.esi = (R.pop()) | 0; // 562834: pop esi
        R.ebp = (R.pop()) | 0; // 562835: pop ebp
        R.ebx = (R.pop()) | 0; // 562836: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28a4, 32)) | 0; // 562837: add esp, 0x28a4
        return R.ret(3); // 56283d: ret 0xc
      case 0x562840:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 562840: cmp bl, 1
        if (!R.zf) { pc = 0x563c9c; continue; } // 562843: jne 0x563c9c
        pc = 0x562849; continue;
      case 0x562849:
        R.sub(R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 562849: cmp word ptr [esi + 0x12e9a0], bp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 562850: mov dword ptr [esp + 0x28], ebp
        if (R.cLE) { pc = 0x563b52; continue; } // 562854: jle 0x563b52
        pc = 0x56285a; continue;
      case 0x56285a:
        R.ecx = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 56285a: movsx ecx, word ptr [esp + 0x28]
        R.eax = ((R.ecx >>> 0)) | 0; // 56285f: mov eax, ecx
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 562861: lea edx, [esp + 0x24]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 562865: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 562868: add eax, ecx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 56286a: lea ecx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 56286e: push ecx
        R.push((R.edx >>> 0)); // 56286f: push edx
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 562870: lea esi, [eax + eax*2]
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 562873: lea eax, [esp + 0x80]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 56287a: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 56287e: push eax
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 56287f: lea edx, [esp + 0x70]
        R.push((R.ecx >>> 0)); // 562883: push ecx
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 562884: lea eax, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 562888: push edx
        R.ecx = (((R.esp + 0x32) | 0)) | 0; // 562889: lea ecx, [esp + 0x32]
        R.push((R.eax >>> 0)); // 56288d: push eax
        R.edx = (((R.esp + 0x32) | 0)) | 0; // 56288e: lea edx, [esp + 0x32]
        R.push((R.ecx >>> 0)); // 562892: push ecx
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 562893: lea eax, [esp + 0x58]
        R.push((R.edx >>> 0)); // 562897: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 562898: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 56289c: push eax
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 56289d: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 5628a1: push ecx
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 5628a2: lea eax, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 5628a6: push edx
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 5628a7: lea ecx, [esp + 0x88]
        R.push((R.eax >>> 0)); // 5628ae: push eax
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 5628af: lea edx, [esp + 0x84]
        R.push((R.ecx >>> 0)); // 5628b6: push ecx
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 5628b7: lea eax, [esp + 0x80]
        R.push((R.edx >>> 0)); // 5628be: push edx
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 5628bf: lea ecx, [esp + 0x7c]
        R.push((R.eax >>> 0)); // 5628c3: push eax
        R.edx = (((R.esp + 0x9c) | 0)) | 0; // 5628c4: lea edx, [esp + 0x9c]
        R.push((R.ecx >>> 0)); // 5628cb: push ecx
        R.push((R.edx >>> 0)); // 5628cc: push edx
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5628cd: mov edx, dword ptr [esp + 0x64]
        R.eax = (((R.esp + 0xac) | 0)) | 0; // 5628d1: lea eax, [esp + 0xac]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 5628d8: lea ecx, [esp + 0x74]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 5628dc: shl esi, 2
        R.push((R.eax >>> 0)); // 5628df: push eax
        R.push((R.ecx >>> 0)); // 5628e0: push ecx
        R.ecx = (((R.esi + R.edx + 0xba95e) | 0)) | 0; // 5628e1: lea ecx, [esi + edx + 0xba95e]
        R.call(0x5ee4a0, { n: 19, thisEcx: true, calleeClean: true }); // 5628e8: call 0x5ee4a0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5628ed: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5628f1: xor edi, edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5628f3: xor ebp, ebp
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5628f5: xor ebx, ebx
        R.ecx = (R.m.u32(((R.eax + 0x12f541) | 0) >>> 0)) | 0; // 5628f7: mov ecx, dword ptr [eax + 0x12f541]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5628fd: mov dword ptr [esp + 0x10], edi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 562901: cmp ecx, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 562903: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x562cde; continue; } // 562907: je 0x562cde
        pc = 0x56290d; continue;
      case 0x56290d:
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 56290d: mov edx, dword ptr [0xae2918]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 562913: cmp edx, edi
        if (R.zf) { pc = 0x562cde; continue; } // 562915: je 0x562cde
        pc = 0x56291b; continue;
      case 0x56291b:
        R.ecx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 56291b: movsx ecx, word ptr [0xb77c7a]
        R.eax = ((R.ecx >>> 0)) | 0; // 562922: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 562924: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 562927: add eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 562929: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 56292c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 56292f: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 562932: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 562935: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562937: mov cx, word ptr [esp + 0x28]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56293c: shl eax, 1
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + R.edx + 0x74040) | 0) >>> 0), 16); // 56293e: cmp cx, word ptr [eax + edx + 0x74040]
        if (!R.cL) { pc = 0x562cde; continue; } // 562946: jge 0x562cde
        pc = 0x56294c; continue;
      case 0x56294c:
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 56294c: lea ecx, [esp + 0x9c]
        R.push((R.ecx >>> 0)); // 562953: push ecx
        R.ecx = (((R.esp + 0x56) | 0)) | 0; // 562954: lea ecx, [esp + 0x56]
        R.push((R.ecx >>> 0)); // 562958: push ecx
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 562959: lea ecx, [esp + 0x88]
        R.push((R.ecx >>> 0)); // 562960: push ecx
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 562961: lea ecx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 562968: push ecx
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 562969: lea ecx, [esp + 0xa8]
        R.push((R.ecx >>> 0)); // 562970: push ecx
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 562971: lea ecx, [esp + 0x90]
        R.push((R.ecx >>> 0)); // 562978: push ecx
        R.ecx = (((R.esp + 0x8e) | 0)) | 0; // 562979: lea ecx, [esp + 0x8e]
        R.push((R.ecx >>> 0)); // 562980: push ecx
        R.ecx = (((R.esp + 0x66) | 0)) | 0; // 562981: lea ecx, [esp + 0x66]
        R.push((R.ecx >>> 0)); // 562985: push ecx
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 562986: lea ecx, [esp + 0xc4]
        R.push((R.ecx >>> 0)); // 56298d: push ecx
        R.ecx = (((R.esp + 0x7e) | 0)) | 0; // 56298e: lea ecx, [esp + 0x7e]
        R.push((R.ecx >>> 0)); // 562992: push ecx
        R.ecx = (((R.esp + 0x96) | 0)) | 0; // 562993: lea ecx, [esp + 0x96]
        R.push((R.ecx >>> 0)); // 56299a: push ecx
        R.ecx = (((R.esp + 0xbc) | 0)) | 0; // 56299b: lea ecx, [esp + 0xbc]
        R.push((R.ecx >>> 0)); // 5629a2: push ecx
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 5629a3: lea ecx, [esp + 0xdc]
        R.push((R.ecx >>> 0)); // 5629aa: push ecx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 5629ab: lea ecx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 5629b2: push ecx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 5629b3: lea ecx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 5629ba: push ecx
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 5629bb: lea ecx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 5629c2: push ecx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 5629c3: lea ecx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 5629ca: push ecx
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 5629cb: lea ecx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 5629d2: push ecx
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 5629d3: lea ecx, [esp + 0xd0]
        R.push((R.ecx >>> 0)); // 5629da: push ecx
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 5629db: lea ecx, [eax + esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5629de: add ecx, edx
        R.call(0x5ee4a0, { n: 19, thisEcx: true, calleeClean: true }); // 5629e0: call 0x5ee4a0
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5629e5: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5629e9: mov eax, dword ptr [esp + 0x88]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5629f0: cmp edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x100000); // 5629f2: mov dword ptr [esp + 0x10], 0x100000
        R.ecx = (0x4) | 0; // 5629fa: mov ecx, 4
        if (R.zf) { pc = 0x562a0d; continue; } // 5629ff: je 0x562a0d
        pc = 0x562a01; continue;
      case 0x562a01:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 562a01: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x100001); // 562a05: mov dword ptr [esp + 0x10], 0x100001
        pc = 0x562a0d; continue;
      case 0x562a0d:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 562a0d: mov eax, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 562a11: mov edx, dword ptr [esp + 0x90]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 562a18: cmp eax, edx
        if (R.zf) { pc = 0x562a37; continue; } // 562a1a: je 0x562a37
        pc = 0x562a1c; continue;
      case 0x562a1c:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562a1c: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562a20: mov edx, dword ptr [esp + 0x10]
        R.eax = (0x2) | 0; // 562a24: mov eax, 2
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 562a29: add esi, ecx
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 562a2b: or edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562a2d: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562a31: mov dword ptr [esp + 0x10], edx
        pc = 0x562a3c; continue; // 562a35: jmp 0x562a3c
      case 0x562a37:
        R.eax = (0x2) | 0; // 562a37: mov eax, 2
        pc = 0x562a3c; continue;
      case 0x562a3c:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 562a3c: mov edx, dword ptr [esp + 0x40]
        R.esi = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 562a40: mov esi, dword ptr [esp + 0x9c]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562a47: cmp edx, esi
        if (R.zf) { pc = 0x562a5f; continue; } // 562a49: je 0x562a5f
        pc = 0x562a4b; continue;
      case 0x562a4b:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562a4b: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562a4f: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 562a53: add esi, ecx
        R.edx = (R.logic((R.edx >>> 0) | (R.ecx >>> 0), 32)) | 0; // 562a55: or edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562a57: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562a5b: mov dword ptr [esp + 0x10], edx
        pc = 0x562a5f; continue;
      case 0x562a5f:
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 562a5f: mov edx, dword ptr [esp + 0x68]
        R.esi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 562a63: mov esi, dword ptr [esp + 0x8c]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562a6a: cmp edx, esi
        if (R.zf) { pc = 0x562a83; continue; } // 562a6c: je 0x562a83
        pc = 0x562a6e; continue;
      case 0x562a6e:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562a6e: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562a72: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562a76: add esi, eax
        R.edx = (R.logic((R.edx >>> 0) | 0x8, 32)) | 0; // 562a78: or edx, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562a7b: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562a7f: mov dword ptr [esp + 0x10], edx
        pc = 0x562a83; continue;
      case 0x562a83:
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 562a83: mov edx, dword ptr [esp + 0x60]
        R.esi = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 562a87: mov esi, dword ptr [esp + 0xa0]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562a8e: cmp edx, esi
        if (R.zf) { pc = 0x562aa7; continue; } // 562a90: je 0x562aa7
        pc = 0x562a92; continue;
      case 0x562a92:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562a92: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562a96: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562a9a: add esi, eax
        R.edx = (R.logic((R.edx >>> 0) | 0x10, 32)) | 0; // 562a9c: or edx, 0x10
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562a9f: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562aa3: mov dword ptr [esp + 0x10], edx
        pc = 0x562aa7; continue;
      case 0x562aa7:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 562aa7: mov edx, dword ptr [esp + 0x44]
        R.esi = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 562aab: mov esi, dword ptr [esp + 0x94]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562ab2: cmp edx, esi
        if (R.zf) { pc = 0x562acb; continue; } // 562ab4: je 0x562acb
        pc = 0x562ab6; continue;
      case 0x562ab6:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562ab6: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562aba: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562abe: add esi, eax
        R.edx = (R.logic((R.edx >>> 0) | 0x20, 32)) | 0; // 562ac0: or edx, 0x20
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562ac3: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562ac7: mov dword ptr [esp + 0x10], edx
        pc = 0x562acb; continue;
      case 0x562acb:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 562acb: mov edx, dword ptr [esp + 0x4c]
        R.esi = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 562acf: mov esi, dword ptr [esp + 0xa8]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562ad6: cmp edx, esi
        if (R.zf) { pc = 0x562aef; continue; } // 562ad8: je 0x562aef
        pc = 0x562ada; continue;
      case 0x562ada:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562ada: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562ade: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562ae2: add esi, eax
        R.edx = (R.logic((R.edx >>> 0) | 0x40, 32)) | 0; // 562ae4: or edx, 0x40
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562ae7: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562aeb: mov dword ptr [esp + 0x10], edx
        pc = 0x562aef; continue;
      case 0x562aef:
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 562aef: mov edx, dword ptr [esp + 0x54]
        R.esi = (R.m.u32(((R.esp + 0xb0) | 0) >>> 0)) | 0; // 562af3: mov esi, dword ptr [esp + 0xb0]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562afa: cmp edx, esi
        if (R.zf) { pc = 0x562b12; continue; } // 562afc: je 0x562b12
        pc = 0x562afe; continue;
      case 0x562afe:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562afe: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562b02: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 562b06: inc esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 562b07: or dl, 0x80
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562b0a: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562b0e: mov dword ptr [esp + 0x10], edx
        pc = 0x562b12; continue;
      case 0x562b12:
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 562b12: mov edx, dword ptr [esp + 0x5c]
        R.esi = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 562b16: mov esi, dword ptr [esp + 0xac]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562b1d: cmp edx, esi
        if (R.zf) { pc = 0x562b36; continue; } // 562b1f: je 0x562b36
        pc = 0x562b21; continue;
      case 0x562b21:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562b21: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562b25: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562b29: add esi, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 562b2b: or dh, 1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562b2e: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562b32: mov dword ptr [esp + 0x10], edx
        pc = 0x562b36; continue;
      case 0x562b36:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562b36: mov dx, word ptr [esp + 0x18]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x6e) | 0) >>> 0), 16); // 562b3b: cmp dx, word ptr [esp + 0x6e]
        if (R.zf) { pc = 0x562b57; continue; } // 562b40: je 0x562b57
        pc = 0x562b42; continue;
      case 0x562b42:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562b42: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562b46: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562b4a: add esi, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 562b4c: or dh, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562b4f: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562b53: mov dword ptr [esp + 0x10], edx
        pc = 0x562b57; continue;
      case 0x562b57:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562b57: mov dx, word ptr [esp + 0x1c]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x5a) | 0) >>> 0), 16); // 562b5c: cmp dx, word ptr [esp + 0x5a]
        if (R.zf) { pc = 0x562b78; continue; } // 562b61: je 0x562b78
        pc = 0x562b63; continue;
      case 0x562b63:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562b63: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562b67: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562b6b: add esi, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x4, 8)) & 0xff) << 8)) | 0; // 562b6d: or dh, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562b70: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562b74: mov dword ptr [esp + 0x10], edx
        pc = 0x562b78; continue;
      case 0x562b78:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 562b78: mov edx, dword ptr [esp + 0x3c]
        R.esi = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 562b7c: mov esi, dword ptr [esp + 0xa4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562b83: cmp edx, esi
        if (R.zf) { pc = 0x562b9c; continue; } // 562b85: je 0x562b9c
        pc = 0x562b87; continue;
      case 0x562b87:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562b87: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562b8b: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 562b8f: add esi, ecx
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x8, 8)) & 0xff) << 8)) | 0; // 562b91: or dh, 8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562b94: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562b98: mov dword ptr [esp + 0x10], edx
        pc = 0x562b9c; continue;
      case 0x562b9c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562b9c: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x4a) | 0) >>> 0), 16); // 562ba1: cmp dx, word ptr [esp + 0x4a]
        if (R.zf) { pc = 0x562bbc; continue; } // 562ba6: je 0x562bbc
        pc = 0x562ba8; continue;
      case 0x562ba8:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562ba8: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562bac: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 562bb0: inc esi
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x10, 8)) & 0xff) << 8)) | 0; // 562bb1: or dh, 0x10
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562bb4: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562bb8: mov dword ptr [esp + 0x10], edx
        pc = 0x562bbc; continue;
      case 0x562bbc:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562bbc: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x76) | 0) >>> 0), 16); // 562bc1: cmp dx, word ptr [esp + 0x76]
        if (R.zf) { pc = 0x562bdd; continue; } // 562bc6: je 0x562bdd
        pc = 0x562bc8; continue;
      case 0x562bc8:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562bc8: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562bcc: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562bd0: add esi, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x20, 8)) & 0xff) << 8)) | 0; // 562bd2: or dh, 0x20
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562bd5: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562bd9: mov dword ptr [esp + 0x10], edx
        pc = 0x562bdd; continue;
      case 0x562bdd:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 562bdd: mov edx, dword ptr [esp + 0x64]
        R.esi = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 562be1: mov esi, dword ptr [esp + 0x98]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562be8: cmp edx, esi
        if (R.zf) { pc = 0x562c01; continue; } // 562bea: je 0x562c01
        pc = 0x562bec; continue;
      case 0x562bec:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562bec: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562bf0: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 562bf4: add esi, eax
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x80, 8)) & 0xff) << 8)) | 0; // 562bf6: or dh, 0x80
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562bf9: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562bfd: mov dword ptr [esp + 0x10], edx
        pc = 0x562c01; continue;
      case 0x562c01:
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 562c01: mov edx, dword ptr [esp + 0x70]
        R.esi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 562c05: mov esi, dword ptr [esp + 0x84]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562c0c: cmp edx, esi
        if (R.zf) { pc = 0x562c28; continue; } // 562c0e: je 0x562c28
        pc = 0x562c10; continue;
      case 0x562c10:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562c10: mov esi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562c14: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 562c18: add esi, ecx
        R.edx = (R.logic((R.edx >>> 0) | 0x10000, 32)) | 0; // 562c1a: or edx, 0x10000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562c20: mov dword ptr [esp + 0x14], esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 562c24: mov dword ptr [esp + 0x10], edx
        pc = 0x562c28; continue;
      case 0x562c28:
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 562c28: mov edx, dword ptr [esp + 0x78]
        R.esi = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 562c2c: mov esi, dword ptr [esp + 0x80]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 562c33: cmp edx, esi
        if (R.zf) { pc = 0x562c4f; continue; } // 562c35: je 0x562c4f
        pc = 0x562c37; continue;
      case 0x562c37:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562c37: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 562c3b: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562c3d: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) | 0x20000, 32)) | 0; // 562c41: or ecx, 0x20000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 562c47: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 562c4b: mov dword ptr [esp + 0x10], ecx
        pc = 0x562c4f; continue;
      case 0x562c4f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562c4f: mov cx, word ptr [esp + 0x24]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x52) | 0) >>> 0), 16); // 562c54: cmp cx, word ptr [esp + 0x52]
        if (R.zf) { pc = 0x562c72; continue; } // 562c59: je 0x562c72
        pc = 0x562c5b; continue;
      case 0x562c5b:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562c5b: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 562c5f: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562c61: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) | 0x40000, 32)) | 0; // 562c65: or eax, 0x40000
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 562c6a: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 562c6e: mov dword ptr [esp + 0x10], eax
        pc = 0x562c72; continue;
      case 0x562c72:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 562c72: mov edx, dword ptr [esp + 0x2c]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 562c76: cmp edx, edi
        if (R.zf) { pc = 0x562ce2; continue; } // 562c78: je 0x562ce2
        pc = 0x562c7a; continue;
      case 0x562c7a:
        R.esi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 562c7a: mov esi, dword ptr [esp + 0x7c]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 562c7e: cmp esi, edi
        if (R.zf) { pc = 0x562ce2; continue; } // 562c80: je 0x562ce2
        pc = 0x562c82; continue;
      case 0x562c82:
        R.eax = ((R.edx >>> 0)) | 0; // 562c82: mov eax, edx
        pc = 0x562c84; continue;
      case 0x562c84:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 562c84: mov dl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 562c86: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 562c88: cmp dl, byte ptr [esi]
        if (!R.zf) { pc = 0x562caa; continue; } // 562c8a: jne 0x562caa
        pc = 0x562c8c; continue;
      case 0x562c8c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 562c8c: test cl, cl
        if (R.zf) { pc = 0x562ca4; continue; } // 562c8e: je 0x562ca4
        pc = 0x562c90; continue;
      case 0x562c90:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 562c90: mov dl, byte ptr [eax + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 562c93: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 562c95: cmp dl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x562caa; continue; } // 562c98: jne 0x562caa
        pc = 0x562c9a; continue;
      case 0x562c9a:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 562c9a: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 562c9d: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 562ca0: test cl, cl
        if (!R.zf) { pc = 0x562c84; continue; } // 562ca2: jne 0x562c84
        pc = 0x562ca4; continue;
      case 0x562ca4:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 562ca4: xor edi, edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 562ca6: xor eax, eax
        pc = 0x562cb1; continue; // 562ca8: jmp 0x562cb1
      case 0x562caa:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 562caa: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 562cac: sbb eax, -1
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 562caf: xor edi, edi
        pc = 0x562cb1; continue;
      case 0x562cb1:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 562cb1: mov edx, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 562cb5: cmp eax, edi
        if (R.zf) { pc = 0x562ce2; continue; } // 562cb7: je 0x562ce2
        pc = 0x562cb9; continue;
      case 0x562cb9:
        R.edi = ((R.edx >>> 0)) | 0; // 562cb9: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 562cbb: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 562cbe: xor eax, eax
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562cc0: mov esi, dword ptr [esp + 0x14]
        R.str('repne scasb'); // 562cc4: repne scasb al, byte ptr es:[edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562cc6: mov eax, dword ptr [esp + 0x10]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 562cca: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 562ccc: dec ecx
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x40, 8)) & 0xff) << 8)) | 0; // 562ccd: or ah, 0x40
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 562cd0: add esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 562cd2: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 562cd6: mov dword ptr [esp + 0x14], esi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 562cda: xor edi, edi
        pc = 0x562ce2; continue; // 562cdc: jmp 0x562ce2
      case 0x562cde:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 562cde: mov edx, dword ptr [esp + 0x2c]
        pc = 0x562ce2; continue;
      case 0x562ce2:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), (R.edi >>> 0), 32); // 562ce2: cmp dword ptr [esp + 0x30], edi
        if (R.zf) { pc = 0x562cf2; continue; } // 562ce6: je 0x562cf2
        pc = 0x562ce8; continue;
      case 0x562ce8:
        R.ebx = (0x4) | 0; // 562ce8: mov ebx, 4
        R.ebp = (0x1) | 0; // 562ced: mov ebp, 1
        pc = 0x562cf2; continue;
      case 0x562cf2:
        R.sub(R.m.u32(((R.esp + 0x34) | 0) >>> 0), (R.edi >>> 0), 32); // 562cf2: cmp dword ptr [esp + 0x34], edi
        if (R.zf) { pc = 0x562cfe; continue; } // 562cf6: je 0x562cfe
        pc = 0x562cf8; continue;
      case 0x562cf8:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 562cf8: add ebx, 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0x2, 32)) | 0; // 562cfb: or ebp, 2
        pc = 0x562cfe; continue;
      case 0x562cfe:
        R.sub(R.m.u32(((R.esp + 0x40) | 0) >>> 0), (R.edi >>> 0), 32); // 562cfe: cmp dword ptr [esp + 0x40], edi
        if (R.zf) { pc = 0x562d0a; continue; } // 562d02: je 0x562d0a
        pc = 0x562d04; continue;
      case 0x562d04:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 562d04: add ebx, 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0x4, 32)) | 0; // 562d07: or ebp, 4
        pc = 0x562d0a; continue;
      case 0x562d0a:
        R.sub(R.m.u32(((R.esp + 0x68) | 0) >>> 0), (R.edi >>> 0), 32); // 562d0a: cmp dword ptr [esp + 0x68], edi
        if (R.zf) { pc = 0x562d16; continue; } // 562d0e: je 0x562d16
        pc = 0x562d10; continue;
      case 0x562d10:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d10: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x8, 32)) | 0; // 562d13: or ebp, 8
        pc = 0x562d16; continue;
      case 0x562d16:
        R.sub(R.m.u32(((R.esp + 0x60) | 0) >>> 0), (R.edi >>> 0), 32); // 562d16: cmp dword ptr [esp + 0x60], edi
        if (R.zf) { pc = 0x562d22; continue; } // 562d1a: je 0x562d22
        pc = 0x562d1c; continue;
      case 0x562d1c:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d1c: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x10, 32)) | 0; // 562d1f: or ebp, 0x10
        pc = 0x562d22; continue;
      case 0x562d22:
        R.sub(R.m.u32(((R.esp + 0x44) | 0) >>> 0), (R.edi >>> 0), 32); // 562d22: cmp dword ptr [esp + 0x44], edi
        if (R.zf) { pc = 0x562d2e; continue; } // 562d26: je 0x562d2e
        pc = 0x562d28; continue;
      case 0x562d28:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d28: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x20, 32)) | 0; // 562d2b: or ebp, 0x20
        pc = 0x562d2e; continue;
      case 0x562d2e:
        R.sub(R.m.u32(((R.esp + 0x4c) | 0) >>> 0), (R.edi >>> 0), 32); // 562d2e: cmp dword ptr [esp + 0x4c], edi
        if (R.zf) { pc = 0x562d3a; continue; } // 562d32: je 0x562d3a
        pc = 0x562d34; continue;
      case 0x562d34:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d34: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x40, 32)) | 0; // 562d37: or ebp, 0x40
        pc = 0x562d3a; continue;
      case 0x562d3a:
        R.sub(R.m.u32(((R.esp + 0x54) | 0) >>> 0), (R.edi >>> 0), 32); // 562d3a: cmp dword ptr [esp + 0x54], edi
        if (R.zf) { pc = 0x562d47; continue; } // 562d3e: je 0x562d47
        pc = 0x562d40; continue;
      case 0x562d40:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 562d40: inc ebx
        R.ebp = (R.logic((R.ebp >>> 0) | 0x80, 32)) | 0; // 562d41: or ebp, 0x80
        pc = 0x562d47; continue;
      case 0x562d47:
        R.sub(R.m.u32(((R.esp + 0x5c) | 0) >>> 0), (R.edi >>> 0), 32); // 562d47: cmp dword ptr [esp + 0x5c], edi
        if (R.zf) { pc = 0x562d56; continue; } // 562d4b: je 0x562d56
        pc = 0x562d4d; continue;
      case 0x562d4d:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d4d: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x100, 32)) | 0; // 562d50: or ebp, 0x100
        pc = 0x562d56; continue;
      case 0x562d56:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 562d56: cmp word ptr [esp + 0x18], di
        if (R.zf) { pc = 0x562d66; continue; } // 562d5b: je 0x562d66
        pc = 0x562d5d; continue;
      case 0x562d5d:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d5d: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x200, 32)) | 0; // 562d60: or ebp, 0x200
        pc = 0x562d66; continue;
      case 0x562d66:
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 562d66: cmp word ptr [esp + 0x1c], di
        if (R.zf) { pc = 0x562d76; continue; } // 562d6b: je 0x562d76
        pc = 0x562d6d; continue;
      case 0x562d6d:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d6d: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x400, 32)) | 0; // 562d70: or ebp, 0x400
        pc = 0x562d76; continue;
      case 0x562d76:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.edi >>> 0), 32); // 562d76: cmp dword ptr [esp + 0x3c], edi
        if (R.zf) { pc = 0x562d85; continue; } // 562d7a: je 0x562d85
        pc = 0x562d7c; continue;
      case 0x562d7c:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 562d7c: add ebx, 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0x800, 32)) | 0; // 562d7f: or ebp, 0x800
        pc = 0x562d85; continue;
      case 0x562d85:
        R.sub(R.m.u16(((R.esp + 0x1a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 562d85: cmp word ptr [esp + 0x1a], di
        if (R.zf) { pc = 0x562d93; continue; } // 562d8a: je 0x562d93
        pc = 0x562d8c; continue;
      case 0x562d8c:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 562d8c: inc ebx
        R.ebp = (R.logic((R.ebp >>> 0) | 0x1000, 32)) | 0; // 562d8d: or ebp, 0x1000
        pc = 0x562d93; continue;
      case 0x562d93:
        R.sub(R.m.u16(((R.esp + 0x1e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 562d93: cmp word ptr [esp + 0x1e], di
        if (R.zf) { pc = 0x562da3; continue; } // 562d98: je 0x562da3
        pc = 0x562d9a; continue;
      case 0x562d9a:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562d9a: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x2000, 32)) | 0; // 562d9d: or ebp, 0x2000
        pc = 0x562da3; continue;
      case 0x562da3:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 562da3: cmp edx, edi
        if (R.zf) { pc = 0x562dc2; continue; } // 562da5: je 0x562dc2
        pc = 0x562da7; continue;
      case 0x562da7:
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 562da7: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x562dc2; continue; } // 562daa: je 0x562dc2
        pc = 0x562dac; continue;
      case 0x562dac:
        R.edi = ((R.edx >>> 0)) | 0; // 562dac: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 562dae: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 562db1: xor eax, eax
        R.ebp = (R.logic((R.ebp >>> 0) | 0x4000, 32)) | 0; // 562db3: or ebp, 0x4000
        R.str('repne scasb'); // 562db9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 562dbb: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 562dbd: dec ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 562dbe: add ebx, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 562dc0: xor edi, edi
        pc = 0x562dc2; continue;
      case 0x562dc2:
        R.sub(R.m.u32(((R.esp + 0x64) | 0) >>> 0), (R.edi >>> 0), 32); // 562dc2: cmp dword ptr [esp + 0x64], edi
        if (R.zf) { pc = 0x562dd1; continue; } // 562dc6: je 0x562dd1
        pc = 0x562dc8; continue;
      case 0x562dc8:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562dc8: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x8000, 32)) | 0; // 562dcb: or ebp, 0x8000
        pc = 0x562dd1; continue;
      case 0x562dd1:
        R.sub(R.m.u32(((R.esp + 0x70) | 0) >>> 0), (R.edi >>> 0), 32); // 562dd1: cmp dword ptr [esp + 0x70], edi
        if (R.zf) { pc = 0x562de0; continue; } // 562dd5: je 0x562de0
        pc = 0x562dd7; continue;
      case 0x562dd7:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 562dd7: add ebx, 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0x10000, 32)) | 0; // 562dda: or ebp, 0x10000
        pc = 0x562de0; continue;
      case 0x562de0:
        R.sub(R.m.u32(((R.esp + 0x78) | 0) >>> 0), (R.edi >>> 0), 32); // 562de0: cmp dword ptr [esp + 0x78], edi
        if (R.zf) { pc = 0x562def; continue; } // 562de4: je 0x562def
        pc = 0x562de6; continue;
      case 0x562de6:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 562de6: add ebx, 4
        R.ebp = (R.logic((R.ebp >>> 0) | 0x20000, 32)) | 0; // 562de9: or ebp, 0x20000
        pc = 0x562def; continue;
      case 0x562def:
        R.sub(R.m.u16(((R.esp + 0x24) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 562def: cmp word ptr [esp + 0x24], di
        if (R.zf) { pc = 0x562dff; continue; } // 562df4: je 0x562dff
        pc = 0x562df6; continue;
      case 0x562df6:
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 562df6: add ebx, 2
        R.ebp = (R.logic((R.ebp >>> 0) | 0x40000, 32)) | 0; // 562df9: or ebp, 0x40000
        pc = 0x562dff; continue;
      case 0x562dff:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 562dff: mov eax, dword ptr [esp + 0x28]
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 562e03: or esi, 0xffffffff
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 562e06: mov dword ptr [esp + 0x38], esi
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 562e0a: lea edx, [eax - 1]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 562e0d: cmp dx, di
        if (R.cL) { pc = 0x562ebf; continue; } // 562e10: jl 0x562ebf
        pc = 0x562e16; continue;
      case 0x562e16:
        R.sub(((R.esi >>> 0) & 0xffff), 0xffff, 16); // 562e16: cmp si, -1
        if (!R.zf) { pc = 0x562ebb; continue; } // 562e1a: jne 0x562ebb
        pc = 0x562e20; continue;
      case 0x562e20:
        R.eax = (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 562e20: movsx eax, word ptr [esp + 0x28]
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 562e25: movsx ecx, dx
        R.eax = (R.add((R.eax >>> 0), 0xfffffff6, 32)) | 0; // 562e28: add eax, -0xa
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 562e2b: cmp ecx, eax
        if (R.cLE) { pc = 0x562ebb; continue; } // 562e2d: jle 0x562ebb
        pc = 0x562e33; continue;
      case 0x562e33:
        R.eax = ((R.ecx >>> 0)) | 0; // 562e33: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 562e35: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 562e38: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 562e3a: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 562e3d: mov eax, dword ptr [esp + 0x20]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 562e41: lea eax, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 562e44: mov ecx, dword ptr [esp + 0x30]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xba96a) | 0) >>> 0), 32); // 562e48: cmp ecx, dword ptr [eax + 0xba96a]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e4e: jne 0x562eb1
        pc = 0x562e50; continue;
      case 0x562e50:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 562e50: mov ecx, dword ptr [esp + 0x34]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xba996) | 0) >>> 0), 32); // 562e54: cmp ecx, dword ptr [eax + 0xba996]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e5a: jne 0x562eb1
        pc = 0x562e5c; continue;
      case 0x562e5c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562e5c: mov cx, word ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xba9d0) | 0) >>> 0), 16); // 562e61: cmp cx, word ptr [eax + 0xba9d0]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e68: jne 0x562eb1
        pc = 0x562e6a; continue;
      case 0x562e6a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562e6a: mov cx, word ptr [esp + 0x1c]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xba9d2) | 0) >>> 0), 16); // 562e6f: cmp cx, word ptr [eax + 0xba9d2]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e76: jne 0x562eb1
        pc = 0x562e78; continue;
      case 0x562e78:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 562e78: mov ecx, dword ptr [esp + 0x3c]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xba99a) | 0) >>> 0), 32); // 562e7c: cmp ecx, dword ptr [eax + 0xba99a]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e82: jne 0x562eb1
        pc = 0x562e84; continue;
      case 0x562e84:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562e84: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xba9d4) | 0) >>> 0), 16); // 562e89: cmp cx, word ptr [eax + 0xba9d4]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e90: jne 0x562eb1
        pc = 0x562e92; continue;
      case 0x562e92:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 562e92: mov cx, word ptr [esp + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax + 0xba9d6) | 0) >>> 0), 16); // 562e97: cmp cx, word ptr [eax + 0xba9d6]
        if (!R.zf) { pc = 0x562eb1; continue; } // 562e9e: jne 0x562eb1
        pc = 0x562ea0; continue;
      case 0x562ea0:
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffffc1fc, 32)) | 0; // 562ea0: and ebp, 0xffffc1fc
        R.esi = ((R.edx >>> 0)) | 0; // 562ea6: mov esi, edx
        R.ebp = (R.logic((R.ebp >>> 0) | 0x80000, 32)) | 0; // 562ea8: or ebp, 0x80000
        R.ebx = (R.sub((R.ebx >>> 0), 0x11, 32)) | 0; // 562eae: sub ebx, 0x11
        pc = 0x562eb1; continue;
      case 0x562eb1:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 562eb1: dec edx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 562eb2: cmp dx, di
        if (!R.cL) { pc = 0x562e16; continue; } // 562eb5: jge 0x562e16
        pc = 0x562ebb; continue;
      case 0x562ebb:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 562ebb: mov dword ptr [esp + 0x38], esi
        pc = 0x562ebf; continue;
      case 0x562ebf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 562ebf: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 562ec3: cmp eax, edi
        if (R.zf) { pc = 0x562ed1; continue; } // 562ec5: je 0x562ed1
        pc = 0x562ec7; continue;
      case 0x562ec7:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 562ec7: mov ecx, dword ptr [esp + 0x14]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 562ecb: cmp ecx, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 562ecd: mov ebx, eax
        if (R.cf) { pc = 0x562ed3; continue; } // 562ecf: jb 0x562ed3
        pc = 0x562ed1; continue;
      case 0x562ed1:
        R.ebx = ((R.ebp >>> 0)) | 0; // 562ed1: mov ebx, ebp
        pc = 0x562ed3; continue;
      case 0x562ed3:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562ed3: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 562ed8: mov ecx, dword ptr [0xae2900]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 562ede: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 562ee1: cmp edx, ecx
        if (R.cBE) { pc = 0x562f49; continue; } // 562ee3: jbe 0x562f49
        pc = 0x562ee5; continue;
      case 0x562ee5:
        R.eax = (((R.esp + 0x1b4) | 0)) | 0; // 562ee5: lea eax, [esp + 0x1b4]
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 562eec: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 562ef3: push eax
        R.push((R.ecx >>> 0)); // 562ef4: push ecx
        R.push((R.edi >>> 0)); // 562ef5: push edi
        R.push((R.edi >>> 0)); // 562ef6: push edi
        R.push(0x9c3734); // 562ef7: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562efc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 562f01: add esp, 0x14
        R.edx = (((R.esp + 0x1b4) | 0)) | 0; // 562f04: lea edx, [esp + 0x1b4]
        R.eax = (((R.esp + 0xb4) | 0)) | 0; // 562f0b: lea eax, [esp + 0xb4]
        R.push(0x8d); // 562f12: push 0x8d
        R.push((R.edx >>> 0)); // 562f17: push edx
        R.push((R.eax >>> 0)); // 562f18: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 562f19: call 0x90d130
        R.push((R.eax >>> 0)); // 562f1e: push eax
        R.push(0x9870e8); // 562f1f: push 0x9870e8
        R.push(0xae24d0); // 562f24: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 562f29: call 0x944c9f
        R.push((R.edi >>> 0)); // 562f2e: push edi
        R.push(0xae24d0); // 562f2f: push 0xae24d0
        R.push(0x9870e0); // 562f34: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 562f39: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 562f3e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 562f41: mov dword ptr [0xb67a34], edi
        pc = 0x562f5f; continue; // 562f47: jmp 0x562f5f
      case 0x562f49:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 562f49: mov ecx, dword ptr [0xae28f8]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 562f4f: mov dword ptr [eax + ecx], ebx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562f52: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 562f57: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 562f5a: mov dword ptr [0xae28fc], eax
        pc = 0x562f5f; continue;
      case 0x562f5f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 562f5f: test bl, 1
        if (R.zf) { pc = 0x562ff8; continue; } // 562f62: je 0x562ff8
        pc = 0x562f68; continue;
      case 0x562f68:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562f68: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 562f6d: mov ecx, dword ptr [0xae2900]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 562f73: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 562f76: cmp edx, ecx
        if (R.cBE) { pc = 0x562fde; continue; } // 562f78: jbe 0x562fde
        pc = 0x562f7a; continue;
      case 0x562f7a:
        R.eax = (((R.esp + 0xeb4) | 0)) | 0; // 562f7a: lea eax, [esp + 0xeb4]
        R.ecx = (((R.esp + 0x1db4) | 0)) | 0; // 562f81: lea ecx, [esp + 0x1db4]
        R.push((R.eax >>> 0)); // 562f88: push eax
        R.push((R.ecx >>> 0)); // 562f89: push ecx
        R.push((R.edi >>> 0)); // 562f8a: push edi
        R.push((R.edi >>> 0)); // 562f8b: push edi
        R.push(0x9c3734); // 562f8c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 562f91: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 562f96: add esp, 0x14
        R.edx = (((R.esp + 0xeb4) | 0)) | 0; // 562f99: lea edx, [esp + 0xeb4]
        R.eax = (((R.esp + 0x1db4) | 0)) | 0; // 562fa0: lea eax, [esp + 0x1db4]
        R.push(0x8d); // 562fa7: push 0x8d
        R.push((R.edx >>> 0)); // 562fac: push edx
        R.push((R.eax >>> 0)); // 562fad: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 562fae: call 0x90d130
        R.push((R.eax >>> 0)); // 562fb3: push eax
        R.push(0x9870e8); // 562fb4: push 0x9870e8
        R.push(0xae24d0); // 562fb9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 562fbe: call 0x944c9f
        R.push((R.edi >>> 0)); // 562fc3: push edi
        R.push(0xae24d0); // 562fc4: push 0xae24d0
        R.push(0x9870e0); // 562fc9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 562fce: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 562fd3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 562fd6: mov dword ptr [0xb67a34], edi
        pc = 0x562ff8; continue; // 562fdc: jmp 0x562ff8
      case 0x562fde:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 562fde: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 562fe4: mov ecx, dword ptr [esp + 0x30]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 562fe8: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 562feb: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 562ff0: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 562ff3: mov dword ptr [0xae28fc], eax
        pc = 0x562ff8; continue;
      case 0x562ff8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 562ff8: test bl, 2
        if (R.zf) { pc = 0x563091; continue; } // 562ffb: je 0x563091
        pc = 0x563001; continue;
      case 0x563001:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563001: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563006: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 56300c: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56300f: cmp ecx, edx
        if (R.cBE) { pc = 0x563077; continue; } // 563011: jbe 0x563077
        pc = 0x563013; continue;
      case 0x563013:
        R.edx = (((R.esp + 0x1fb4) | 0)) | 0; // 563013: lea edx, [esp + 0x1fb4]
        R.eax = (((R.esp + 0x21b4) | 0)) | 0; // 56301a: lea eax, [esp + 0x21b4]
        R.push((R.edx >>> 0)); // 563021: push edx
        R.push((R.eax >>> 0)); // 563022: push eax
        R.push((R.edi >>> 0)); // 563023: push edi
        R.push((R.edi >>> 0)); // 563024: push edi
        R.push(0x9c3734); // 563025: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56302a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56302f: add esp, 0x14
        R.ecx = (((R.esp + 0x1fb4) | 0)) | 0; // 563032: lea ecx, [esp + 0x1fb4]
        R.edx = (((R.esp + 0x21b4) | 0)) | 0; // 563039: lea edx, [esp + 0x21b4]
        R.push(0x8d); // 563040: push 0x8d
        R.push((R.ecx >>> 0)); // 563045: push ecx
        R.push((R.edx >>> 0)); // 563046: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563047: call 0x90d130
        R.push((R.eax >>> 0)); // 56304c: push eax
        R.push(0x9870e8); // 56304d: push 0x9870e8
        R.push(0xae24d0); // 563052: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563057: call 0x944c9f
        R.push((R.edi >>> 0)); // 56305c: push edi
        R.push(0xae24d0); // 56305d: push 0xae24d0
        R.push(0x9870e0); // 563062: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563067: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56306c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 56306f: mov dword ptr [0xb67a34], edi
        pc = 0x563091; continue; // 563075: jmp 0x563091
      case 0x563077:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563077: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 56307d: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 563081: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563084: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 563089: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56308c: mov dword ptr [0xae28fc], eax
        pc = 0x563091; continue;
      case 0x563091:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 563091: test bl, 4
        if (R.zf) { pc = 0x56312a; continue; } // 563094: je 0x56312a
        pc = 0x56309a; continue;
      case 0x56309a:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56309a: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 56309f: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5630a5: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5630a8: cmp ecx, edx
        if (R.cBE) { pc = 0x563110; continue; } // 5630aa: jbe 0x563110
        pc = 0x5630ac; continue;
      case 0x5630ac:
        R.edx = (((R.esp + 0x23b4) | 0)) | 0; // 5630ac: lea edx, [esp + 0x23b4]
        R.eax = (((R.esp + 0x25b4) | 0)) | 0; // 5630b3: lea eax, [esp + 0x25b4]
        R.push((R.edx >>> 0)); // 5630ba: push edx
        R.push((R.eax >>> 0)); // 5630bb: push eax
        R.push((R.edi >>> 0)); // 5630bc: push edi
        R.push((R.edi >>> 0)); // 5630bd: push edi
        R.push(0x9c3734); // 5630be: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5630c3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5630c8: add esp, 0x14
        R.ecx = (((R.esp + 0x23b4) | 0)) | 0; // 5630cb: lea ecx, [esp + 0x23b4]
        R.edx = (((R.esp + 0x25b4) | 0)) | 0; // 5630d2: lea edx, [esp + 0x25b4]
        R.push(0x89); // 5630d9: push 0x89
        R.push((R.ecx >>> 0)); // 5630de: push ecx
        R.push((R.edx >>> 0)); // 5630df: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5630e0: call 0x90d130
        R.push((R.eax >>> 0)); // 5630e5: push eax
        R.push(0x9870e8); // 5630e6: push 0x9870e8
        R.push(0xae24d0); // 5630eb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5630f0: call 0x944c9f
        R.push((R.edi >>> 0)); // 5630f5: push edi
        R.push(0xae24d0); // 5630f6: push 0xae24d0
        R.push(0x9870e0); // 5630fb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563100: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563105: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563108: mov dword ptr [0xb67a34], edi
        pc = 0x56312a; continue; // 56310e: jmp 0x56312a
      case 0x563110:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563110: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 563116: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 56311a: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56311d: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 563122: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563125: mov dword ptr [0xae28fc], eax
        pc = 0x56312a; continue;
      case 0x56312a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 56312a: test bl, 8
        if (R.zf) { pc = 0x5631a7; continue; } // 56312d: je 0x5631a7
        pc = 0x56312f; continue;
      case 0x56312f:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56312f: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563134: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56313a: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56313d: cmp ecx, edx
        if (R.cBE) { pc = 0x56322f; continue; } // 56313f: jbe 0x56322f
        pc = 0x563145; continue;
      case 0x563145:
        R.edx = (((R.esp + 0x27b4) | 0)) | 0; // 563145: lea edx, [esp + 0x27b4]
        R.eax = (((R.esp + 0xab4) | 0)) | 0; // 56314c: lea eax, [esp + 0xab4]
        R.push((R.edx >>> 0)); // 563153: push edx
        R.push((R.eax >>> 0)); // 563154: push eax
        R.push((R.edi >>> 0)); // 563155: push edi
        R.push((R.edi >>> 0)); // 563156: push edi
        R.push(0x9c3734); // 563157: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56315c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563161: add esp, 0x14
        R.ecx = (((R.esp + 0x27b4) | 0)) | 0; // 563164: lea ecx, [esp + 0x27b4]
        R.edx = (((R.esp + 0xab4) | 0)) | 0; // 56316b: lea edx, [esp + 0xab4]
        R.push(0x86); // 563172: push 0x86
        R.push((R.ecx >>> 0)); // 563177: push ecx
        R.push((R.edx >>> 0)); // 563178: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563179: call 0x90d130
        R.push((R.eax >>> 0)); // 56317e: push eax
        R.push(0x9870e8); // 56317f: push 0x9870e8
        R.push(0xae24d0); // 563184: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563189: call 0x944c9f
        R.push((R.edi >>> 0)); // 56318e: push edi
        R.push(0xae24d0); // 56318f: push 0xae24d0
        R.push(0x9870e0); // 563194: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563199: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56319e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5631a1: mov dword ptr [0xb67a34], edi
        pc = 0x5631a7; continue;
      case 0x5631a7:
        R.ebp = (0x2) | 0; // 5631a7: mov ebp, 2
        pc = 0x5631ac; continue;
      case 0x5631ac:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 5631ac: test bl, 0x10
        if (R.zf) { pc = 0x56326f; continue; } // 5631af: je 0x56326f
        pc = 0x5631b5; continue;
      case 0x5631b5:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5631b5: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5631ba: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5631c0: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5631c3: cmp ecx, edx
        if (R.cBE) { pc = 0x563254; continue; } // 5631c5: jbe 0x563254
        pc = 0x5631cb; continue;
      case 0x5631cb:
        R.edx = (((R.esp + 0x20b4) | 0)) | 0; // 5631cb: lea edx, [esp + 0x20b4]
        R.eax = (((R.esp + 0xcb4) | 0)) | 0; // 5631d2: lea eax, [esp + 0xcb4]
        R.push((R.edx >>> 0)); // 5631d9: push edx
        R.push((R.eax >>> 0)); // 5631da: push eax
        R.push((R.edi >>> 0)); // 5631db: push edi
        R.push((R.edi >>> 0)); // 5631dc: push edi
        R.push(0x9c3734); // 5631dd: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5631e2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5631e7: add esp, 0x14
        R.ecx = (((R.esp + 0x20b4) | 0)) | 0; // 5631ea: lea ecx, [esp + 0x20b4]
        R.edx = (((R.esp + 0xcb4) | 0)) | 0; // 5631f1: lea edx, [esp + 0xcb4]
        R.push(0x86); // 5631f8: push 0x86
        R.push((R.ecx >>> 0)); // 5631fd: push ecx
        R.push((R.edx >>> 0)); // 5631fe: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5631ff: call 0x90d130
        R.push((R.eax >>> 0)); // 563204: push eax
        R.push(0x9870e8); // 563205: push 0x9870e8
        R.push(0xae24d0); // 56320a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56320f: call 0x944c9f
        R.push((R.edi >>> 0)); // 563214: push edi
        R.push(0xae24d0); // 563215: push 0xae24d0
        R.push(0x9870e0); // 56321a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56321f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563224: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563227: mov dword ptr [0xb67a34], edi
        pc = 0x56326f; continue; // 56322d: jmp 0x56326f
      case 0x56322f:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56322f: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 563235: mov cx, word ptr [esp + 0x68]
        R.ebp = (0x2) | 0; // 56323a: mov ebp, 2
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56323f: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563243: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563248: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56324a: mov dword ptr [0xae28fc], eax
        pc = 0x5631ac; continue; // 56324f: jmp 0x5631ac
      case 0x563254:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563254: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56325a: mov cx, word ptr [esp + 0x60]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56325f: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563263: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563268: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56326a: mov dword ptr [0xae28fc], eax
        pc = 0x56326f; continue;
      case 0x56326f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 56326f: test bl, 0x20
        if (R.zf) { pc = 0x563309; continue; } // 563272: je 0x563309
        pc = 0x563278; continue;
      case 0x563278:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563278: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 56327d: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 563283: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563286: cmp ecx, edx
        if (R.cBE) { pc = 0x5632ee; continue; } // 563288: jbe 0x5632ee
        pc = 0x56328a; continue;
      case 0x56328a:
        R.edx = (((R.esp + 0x1ab4) | 0)) | 0; // 56328a: lea edx, [esp + 0x1ab4]
        R.eax = (((R.esp + 0x8b4) | 0)) | 0; // 563291: lea eax, [esp + 0x8b4]
        R.push((R.edx >>> 0)); // 563298: push edx
        R.push((R.eax >>> 0)); // 563299: push eax
        R.push((R.edi >>> 0)); // 56329a: push edi
        R.push((R.edi >>> 0)); // 56329b: push edi
        R.push(0x9c3734); // 56329c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5632a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5632a6: add esp, 0x14
        R.ecx = (((R.esp + 0x1ab4) | 0)) | 0; // 5632a9: lea ecx, [esp + 0x1ab4]
        R.edx = (((R.esp + 0x8b4) | 0)) | 0; // 5632b0: lea edx, [esp + 0x8b4]
        R.push(0x86); // 5632b7: push 0x86
        R.push((R.ecx >>> 0)); // 5632bc: push ecx
        R.push((R.edx >>> 0)); // 5632bd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5632be: call 0x90d130
        R.push((R.eax >>> 0)); // 5632c3: push eax
        R.push(0x9870e8); // 5632c4: push 0x9870e8
        R.push(0xae24d0); // 5632c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5632ce: call 0x944c9f
        R.push((R.edi >>> 0)); // 5632d3: push edi
        R.push(0xae24d0); // 5632d4: push 0xae24d0
        R.push(0x9870e0); // 5632d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5632de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5632e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5632e6: mov dword ptr [0xb67a34], edi
        pc = 0x563309; continue; // 5632ec: jmp 0x563309
      case 0x5632ee:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5632ee: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5632f4: mov cx, word ptr [esp + 0x44]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5632f9: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5632fd: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563302: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563304: mov dword ptr [0xae28fc], eax
        pc = 0x563309; continue;
      case 0x563309:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 563309: test bl, 0x40
        if (R.zf) { pc = 0x5633a3; continue; } // 56330c: je 0x5633a3
        pc = 0x563312; continue;
      case 0x563312:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563312: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563317: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56331d: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563320: cmp ecx, edx
        if (R.cBE) { pc = 0x563388; continue; } // 563322: jbe 0x563388
        pc = 0x563324; continue;
      case 0x563324:
        R.edx = (((R.esp + 0x24b4) | 0)) | 0; // 563324: lea edx, [esp + 0x24b4]
        R.eax = (((R.esp + 0x10b4) | 0)) | 0; // 56332b: lea eax, [esp + 0x10b4]
        R.push((R.edx >>> 0)); // 563332: push edx
        R.push((R.eax >>> 0)); // 563333: push eax
        R.push((R.edi >>> 0)); // 563334: push edi
        R.push((R.edi >>> 0)); // 563335: push edi
        R.push(0x9c3734); // 563336: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56333b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563340: add esp, 0x14
        R.ecx = (((R.esp + 0x24b4) | 0)) | 0; // 563343: lea ecx, [esp + 0x24b4]
        R.edx = (((R.esp + 0x10b4) | 0)) | 0; // 56334a: lea edx, [esp + 0x10b4]
        R.push(0x86); // 563351: push 0x86
        R.push((R.ecx >>> 0)); // 563356: push ecx
        R.push((R.edx >>> 0)); // 563357: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563358: call 0x90d130
        R.push((R.eax >>> 0)); // 56335d: push eax
        R.push(0x9870e8); // 56335e: push 0x9870e8
        R.push(0xae24d0); // 563363: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563368: call 0x944c9f
        R.push((R.edi >>> 0)); // 56336d: push edi
        R.push(0xae24d0); // 56336e: push 0xae24d0
        R.push(0x9870e0); // 563373: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563378: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56337d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563380: mov dword ptr [0xb67a34], edi
        pc = 0x5633a3; continue; // 563386: jmp 0x5633a3
      case 0x563388:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563388: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56338e: mov cx, word ptr [esp + 0x4c]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 563393: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563397: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 56339c: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56339e: mov dword ptr [0xae28fc], eax
        pc = 0x5633a3; continue;
      case 0x5633a3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 5633a3: test bl, 0x80
        if (R.zf) { pc = 0x56343a; continue; } // 5633a6: je 0x56343a
        pc = 0x5633ac; continue;
      case 0x5633ac:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5633ac: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5633b1: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5633b7: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5633ba: cmp ecx, edx
        if (R.cBE) { pc = 0x563422; continue; } // 5633bc: jbe 0x563422
        pc = 0x5633be; continue;
      case 0x5633be:
        R.edx = (((R.esp + 0x1cb4) | 0)) | 0; // 5633be: lea edx, [esp + 0x1cb4]
        R.eax = (((R.esp + 0x12b4) | 0)) | 0; // 5633c5: lea eax, [esp + 0x12b4]
        R.push((R.edx >>> 0)); // 5633cc: push edx
        R.push((R.eax >>> 0)); // 5633cd: push eax
        R.push((R.edi >>> 0)); // 5633ce: push edi
        R.push((R.edi >>> 0)); // 5633cf: push edi
        R.push(0x9c3734); // 5633d0: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5633d5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5633da: add esp, 0x14
        R.ecx = (((R.esp + 0x1cb4) | 0)) | 0; // 5633dd: lea ecx, [esp + 0x1cb4]
        R.edx = (((R.esp + 0x12b4) | 0)) | 0; // 5633e4: lea edx, [esp + 0x12b4]
        R.push(0x85); // 5633eb: push 0x85
        R.push((R.ecx >>> 0)); // 5633f0: push ecx
        R.push((R.edx >>> 0)); // 5633f1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5633f2: call 0x90d130
        R.push((R.eax >>> 0)); // 5633f7: push eax
        R.push(0x9870e8); // 5633f8: push 0x9870e8
        R.push(0xae24d0); // 5633fd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563402: call 0x944c9f
        R.push((R.edi >>> 0)); // 563407: push edi
        R.push(0xae24d0); // 563408: push 0xae24d0
        R.push(0x9870e0); // 56340d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563412: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563417: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 56341a: mov dword ptr [0xb67a34], edi
        pc = 0x56343a; continue; // 563420: jmp 0x56343a
      case 0x563422:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563422: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 563428: mov cl, byte ptr [esp + 0x54]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56342c: mov byte ptr [eax + edx], cl
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56342f: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 563434: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563435: mov dword ptr [0xae28fc], eax
        pc = 0x56343a; continue;
      case 0x56343a:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 56343a: test bh, 1
        if (R.zf) { pc = 0x5634d4; continue; } // 56343d: je 0x5634d4
        pc = 0x563443; continue;
      case 0x563443:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563443: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563448: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56344e: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563451: cmp ecx, edx
        if (R.cBE) { pc = 0x5634b9; continue; } // 563453: jbe 0x5634b9
        pc = 0x563455; continue;
      case 0x563455:
        R.edx = (((R.esp + 0x22b4) | 0)) | 0; // 563455: lea edx, [esp + 0x22b4]
        R.eax = (((R.esp + 0x14b4) | 0)) | 0; // 56345c: lea eax, [esp + 0x14b4]
        R.push((R.edx >>> 0)); // 563463: push edx
        R.push((R.eax >>> 0)); // 563464: push eax
        R.push((R.edi >>> 0)); // 563465: push edi
        R.push((R.edi >>> 0)); // 563466: push edi
        R.push(0x9c3734); // 563467: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56346c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563471: add esp, 0x14
        R.ecx = (((R.esp + 0x22b4) | 0)) | 0; // 563474: lea ecx, [esp + 0x22b4]
        R.edx = (((R.esp + 0x14b4) | 0)) | 0; // 56347b: lea edx, [esp + 0x14b4]
        R.push(0x86); // 563482: push 0x86
        R.push((R.ecx >>> 0)); // 563487: push ecx
        R.push((R.edx >>> 0)); // 563488: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563489: call 0x90d130
        R.push((R.eax >>> 0)); // 56348e: push eax
        R.push(0x9870e8); // 56348f: push 0x9870e8
        R.push(0xae24d0); // 563494: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563499: call 0x944c9f
        R.push((R.edi >>> 0)); // 56349e: push edi
        R.push(0xae24d0); // 56349f: push 0xae24d0
        R.push(0x9870e0); // 5634a4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5634a9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5634ae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5634b1: mov dword ptr [0xb67a34], edi
        pc = 0x5634d4; continue; // 5634b7: jmp 0x5634d4
      case 0x5634b9:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5634b9: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5634bf: mov cx, word ptr [esp + 0x5c]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5634c4: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5634c8: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5634cd: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5634cf: mov dword ptr [0xae28fc], eax
        pc = 0x5634d4; continue;
      case 0x5634d4:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x2, 8); // 5634d4: test bh, 2
        if (R.zf) { pc = 0x56356e; continue; } // 5634d7: je 0x56356e
        pc = 0x5634dd; continue;
      case 0x5634dd:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5634dd: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5634e2: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 5634e8: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5634eb: cmp ecx, edx
        if (R.cBE) { pc = 0x563553; continue; } // 5634ed: jbe 0x563553
        pc = 0x5634ef; continue;
      case 0x5634ef:
        R.edx = (((R.esp + 0x1eb4) | 0)) | 0; // 5634ef: lea edx, [esp + 0x1eb4]
        R.eax = (((R.esp + 0x16b4) | 0)) | 0; // 5634f6: lea eax, [esp + 0x16b4]
        R.push((R.edx >>> 0)); // 5634fd: push edx
        R.push((R.eax >>> 0)); // 5634fe: push eax
        R.push((R.edi >>> 0)); // 5634ff: push edi
        R.push((R.edi >>> 0)); // 563500: push edi
        R.push(0x9c3734); // 563501: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563506: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56350b: add esp, 0x14
        R.ecx = (((R.esp + 0x1eb4) | 0)) | 0; // 56350e: lea ecx, [esp + 0x1eb4]
        R.edx = (((R.esp + 0x16b4) | 0)) | 0; // 563515: lea edx, [esp + 0x16b4]
        R.push(0x8b); // 56351c: push 0x8b
        R.push((R.ecx >>> 0)); // 563521: push ecx
        R.push((R.edx >>> 0)); // 563522: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563523: call 0x90d130
        R.push((R.eax >>> 0)); // 563528: push eax
        R.push(0x9870e8); // 563529: push 0x9870e8
        R.push(0xae24d0); // 56352e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563533: call 0x944c9f
        R.push((R.edi >>> 0)); // 563538: push edi
        R.push(0xae24d0); // 563539: push 0xae24d0
        R.push(0x9870e0); // 56353e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563543: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563548: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 56354b: mov dword ptr [0xb67a34], edi
        pc = 0x56356e; continue; // 563551: jmp 0x56356e
      case 0x563553:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563553: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 563559: mov cx, word ptr [esp + 0x18]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56355e: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563562: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563567: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563569: mov dword ptr [0xae28fc], eax
        pc = 0x56356e; continue;
      case 0x56356e:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x4, 8); // 56356e: test bh, 4
        if (R.zf) { pc = 0x563608; continue; } // 563571: je 0x563608
        pc = 0x563577; continue;
      case 0x563577:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563577: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 56357c: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 563582: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563585: cmp ecx, edx
        if (R.cBE) { pc = 0x5635ed; continue; } // 563587: jbe 0x5635ed
        pc = 0x563589; continue;
      case 0x563589:
        R.edx = (((R.esp + 0x26b4) | 0)) | 0; // 563589: lea edx, [esp + 0x26b4]
        R.eax = (((R.esp + 0x18b4) | 0)) | 0; // 563590: lea eax, [esp + 0x18b4]
        R.push((R.edx >>> 0)); // 563597: push edx
        R.push((R.eax >>> 0)); // 563598: push eax
        R.push((R.edi >>> 0)); // 563599: push edi
        R.push((R.edi >>> 0)); // 56359a: push edi
        R.push(0x9c3734); // 56359b: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5635a0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5635a5: add esp, 0x14
        R.ecx = (((R.esp + 0x26b4) | 0)) | 0; // 5635a8: lea ecx, [esp + 0x26b4]
        R.edx = (((R.esp + 0x18b4) | 0)) | 0; // 5635af: lea edx, [esp + 0x18b4]
        R.push(0x8b); // 5635b6: push 0x8b
        R.push((R.ecx >>> 0)); // 5635bb: push ecx
        R.push((R.edx >>> 0)); // 5635bc: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5635bd: call 0x90d130
        R.push((R.eax >>> 0)); // 5635c2: push eax
        R.push(0x9870e8); // 5635c3: push 0x9870e8
        R.push(0xae24d0); // 5635c8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5635cd: call 0x944c9f
        R.push((R.edi >>> 0)); // 5635d2: push edi
        R.push(0xae24d0); // 5635d3: push 0xae24d0
        R.push(0x9870e0); // 5635d8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5635dd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5635e2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5635e5: mov dword ptr [0xb67a34], edi
        pc = 0x563608; continue; // 5635eb: jmp 0x563608
      case 0x5635ed:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5635ed: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5635f3: mov cx, word ptr [esp + 0x1c]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5635f8: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5635fc: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563601: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563603: mov dword ptr [0xae28fc], eax
        pc = 0x563608; continue;
      case 0x563608:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x8, 8); // 563608: test bh, 8
        if (R.zf) { pc = 0x5636a1; continue; } // 56360b: je 0x5636a1
        pc = 0x563611; continue;
      case 0x563611:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563611: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563616: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 56361c: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56361f: cmp ecx, edx
        if (R.cBE) { pc = 0x563687; continue; } // 563621: jbe 0x563687
        pc = 0x563623; continue;
      case 0x563623:
        R.edx = (((R.esp + 0x9b4) | 0)) | 0; // 563623: lea edx, [esp + 0x9b4]
        R.eax = (((R.esp + 0xbb4) | 0)) | 0; // 56362a: lea eax, [esp + 0xbb4]
        R.push((R.edx >>> 0)); // 563631: push edx
        R.push((R.eax >>> 0)); // 563632: push eax
        R.push((R.edi >>> 0)); // 563633: push edi
        R.push((R.edi >>> 0)); // 563634: push edi
        R.push(0x9c3734); // 563635: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56363a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56363f: add esp, 0x14
        R.ecx = (((R.esp + 0x9b4) | 0)) | 0; // 563642: lea ecx, [esp + 0x9b4]
        R.edx = (((R.esp + 0xbb4) | 0)) | 0; // 563649: lea edx, [esp + 0xbb4]
        R.push(0x8d); // 563650: push 0x8d
        R.push((R.ecx >>> 0)); // 563655: push ecx
        R.push((R.edx >>> 0)); // 563656: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563657: call 0x90d130
        R.push((R.eax >>> 0)); // 56365c: push eax
        R.push(0x9870e8); // 56365d: push 0x9870e8
        R.push(0xae24d0); // 563662: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563667: call 0x944c9f
        R.push((R.edi >>> 0)); // 56366c: push edi
        R.push(0xae24d0); // 56366d: push 0xae24d0
        R.push(0x9870e0); // 563672: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563677: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56367c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 56367f: mov dword ptr [0xb67a34], edi
        pc = 0x5636a1; continue; // 563685: jmp 0x5636a1
      case 0x563687:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563687: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 56368d: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 563691: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563694: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 563699: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 56369c: mov dword ptr [0xae28fc], eax
        pc = 0x5636a1; continue;
      case 0x5636a1:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x10, 8); // 5636a1: test bh, 0x10
        if (R.zf) { pc = 0x563738; continue; } // 5636a4: je 0x563738
        pc = 0x5636aa; continue;
      case 0x5636aa:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5636aa: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5636af: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 5636b5: lea ecx, [eax + 1]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5636b8: cmp ecx, edx
        if (R.cBE) { pc = 0x563720; continue; } // 5636ba: jbe 0x563720
        pc = 0x5636bc; continue;
      case 0x5636bc:
        R.edx = (((R.esp + 0xdb4) | 0)) | 0; // 5636bc: lea edx, [esp + 0xdb4]
        R.eax = (((R.esp + 0xfb4) | 0)) | 0; // 5636c3: lea eax, [esp + 0xfb4]
        R.push((R.edx >>> 0)); // 5636ca: push edx
        R.push((R.eax >>> 0)); // 5636cb: push eax
        R.push((R.edi >>> 0)); // 5636cc: push edi
        R.push((R.edi >>> 0)); // 5636cd: push edi
        R.push(0x9c3734); // 5636ce: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5636d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5636d8: add esp, 0x14
        R.ecx = (((R.esp + 0xdb4) | 0)) | 0; // 5636db: lea ecx, [esp + 0xdb4]
        R.edx = (((R.esp + 0xfb4) | 0)) | 0; // 5636e2: lea edx, [esp + 0xfb4]
        R.push(0x85); // 5636e9: push 0x85
        R.push((R.ecx >>> 0)); // 5636ee: push ecx
        R.push((R.edx >>> 0)); // 5636ef: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5636f0: call 0x90d130
        R.push((R.eax >>> 0)); // 5636f5: push eax
        R.push(0x9870e8); // 5636f6: push 0x9870e8
        R.push(0xae24d0); // 5636fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563700: call 0x944c9f
        R.push((R.edi >>> 0)); // 563705: push edi
        R.push(0xae24d0); // 563706: push 0xae24d0
        R.push(0x9870e0); // 56370b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563710: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563715: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563718: mov dword ptr [0xb67a34], edi
        pc = 0x563738; continue; // 56371e: jmp 0x563738
      case 0x563720:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563720: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 563726: mov cl, byte ptr [esp + 0x1a]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 56372a: mov byte ptr [eax + edx], cl
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56372d: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 563732: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563733: mov dword ptr [0xae28fc], eax
        pc = 0x563738; continue;
      case 0x563738:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x20, 8); // 563738: test bh, 0x20
        if (R.zf) { pc = 0x5637d2; continue; } // 56373b: je 0x5637d2
        pc = 0x563741; continue;
      case 0x563741:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563741: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563746: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 56374c: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 56374f: cmp ecx, edx
        if (R.cBE) { pc = 0x5637b7; continue; } // 563751: jbe 0x5637b7
        pc = 0x563753; continue;
      case 0x563753:
        R.edx = (((R.esp + 0x11b4) | 0)) | 0; // 563753: lea edx, [esp + 0x11b4]
        R.eax = (((R.esp + 0x13b4) | 0)) | 0; // 56375a: lea eax, [esp + 0x13b4]
        R.push((R.edx >>> 0)); // 563761: push edx
        R.push((R.eax >>> 0)); // 563762: push eax
        R.push((R.edi >>> 0)); // 563763: push edi
        R.push((R.edi >>> 0)); // 563764: push edi
        R.push(0x9c3734); // 563765: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56376a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56376f: add esp, 0x14
        R.ecx = (((R.esp + 0x11b4) | 0)) | 0; // 563772: lea ecx, [esp + 0x11b4]
        R.edx = (((R.esp + 0x13b4) | 0)) | 0; // 563779: lea edx, [esp + 0x13b4]
        R.push(0x8b); // 563780: push 0x8b
        R.push((R.ecx >>> 0)); // 563785: push ecx
        R.push((R.edx >>> 0)); // 563786: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563787: call 0x90d130
        R.push((R.eax >>> 0)); // 56378c: push eax
        R.push(0x9870e8); // 56378d: push 0x9870e8
        R.push(0xae24d0); // 563792: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563797: call 0x944c9f
        R.push((R.edi >>> 0)); // 56379c: push edi
        R.push(0xae24d0); // 56379d: push 0xae24d0
        R.push(0x9870e0); // 5637a2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5637a7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5637ac: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5637af: mov dword ptr [0xb67a34], edi
        pc = 0x5637d2; continue; // 5637b5: jmp 0x5637d2
      case 0x5637b7:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5637b7: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5637bd: mov cx, word ptr [esp + 0x1e]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5637c2: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5637c6: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5637cb: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5637cd: mov dword ptr [0xae28fc], eax
        pc = 0x5637d2; continue;
      case 0x5637d2:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x40, 8); // 5637d2: test bh, 0x40
        if (R.zf) { pc = 0x563831; continue; } // 5637d5: je 0x563831
        pc = 0x5637d7; continue;
      case 0x5637d7:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5637d7: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5637db: or ecx, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 5637de: mov edi, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5637e0: xor eax, eax
        R.str('repne scasb'); // 5637e2: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5637e4: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5637e6: dec ecx
        R.esi = ((R.edx >>> 0)) | 0; // 5637e7: mov esi, edx
        R.edi = ((R.ecx >>> 0)) | 0; // 5637e9: mov edi, ecx
        R.ecx = (0xae28f8) | 0; // 5637eb: mov ecx, 0xae28f8
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5637f0: inc edi
        R.push((R.edi >>> 0)); // 5637f1: push edi
        R.call(0x5601e0, { n: 1, thisEcx: true, calleeClean: true }); // 5637f2: call 0x5601e0
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5637f7: mov edx, dword ptr [0xae28f8]
        R.ebp = (0x2) | 0; // 5637fd: mov ebp, 2
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 563802: movsx eax, di
        R.edi = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563805: mov edi, dword ptr [0xae28fc]
        R.ecx = ((R.eax >>> 0)) | 0; // 56380b: mov ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 56380d: add edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 56380f: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 563811: shr ecx, 2
        R.str('rep movsd'); // 563814: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 563816: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 563818: and ecx, 3
        R.str('rep movsb'); // 56381b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56381d: mov ecx, dword ptr [0xae28fc]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 563823: mov esi, dword ptr [esp + 0x38]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 563827: add ecx, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 563829: xor edi, edi
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ecx >>> 0)); // 56382b: mov dword ptr [0xae28fc], ecx
        pc = 0x563831; continue;
      case 0x563831:
        R.logic(((R.ebx >>> 8) & 0xff) & 0x80, 8); // 563831: test bh, 0x80
        if (R.zf) { pc = 0x5638cb; continue; } // 563834: je 0x5638cb
        pc = 0x56383a; continue;
      case 0x56383a:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56383a: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 56383f: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 563845: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563848: cmp ecx, edx
        if (R.cBE) { pc = 0x5638b0; continue; } // 56384a: jbe 0x5638b0
        pc = 0x56384c; continue;
      case 0x56384c:
        R.edx = (((R.esp + 0x15b4) | 0)) | 0; // 56384c: lea edx, [esp + 0x15b4]
        R.eax = (((R.esp + 0x17b4) | 0)) | 0; // 563853: lea eax, [esp + 0x17b4]
        R.push((R.edx >>> 0)); // 56385a: push edx
        R.push((R.eax >>> 0)); // 56385b: push eax
        R.push((R.edi >>> 0)); // 56385c: push edi
        R.push((R.edi >>> 0)); // 56385d: push edi
        R.push(0x9c3734); // 56385e: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563863: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563868: add esp, 0x14
        R.ecx = (((R.esp + 0x15b4) | 0)) | 0; // 56386b: lea ecx, [esp + 0x15b4]
        R.edx = (((R.esp + 0x17b4) | 0)) | 0; // 563872: lea edx, [esp + 0x17b4]
        R.push(0x86); // 563879: push 0x86
        R.push((R.ecx >>> 0)); // 56387e: push ecx
        R.push((R.edx >>> 0)); // 56387f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563880: call 0x90d130
        R.push((R.eax >>> 0)); // 563885: push eax
        R.push(0x9870e8); // 563886: push 0x9870e8
        R.push(0xae24d0); // 56388b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563890: call 0x944c9f
        R.push((R.edi >>> 0)); // 563895: push edi
        R.push(0xae24d0); // 563896: push 0xae24d0
        R.push(0x9870e0); // 56389b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5638a0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5638a5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5638a8: mov dword ptr [0xb67a34], edi
        pc = 0x5638cb; continue; // 5638ae: jmp 0x5638cb
      case 0x5638b0:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5638b0: mov edx, dword ptr [0xae28f8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5638b6: mov cx, word ptr [esp + 0x64]
        R.m.w16(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5638bb: mov word ptr [eax + edx], cx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5638bf: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5638c4: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5638c6: mov dword ptr [0xae28fc], eax
        pc = 0x5638cb; continue;
      case 0x5638cb:
        R.logic((R.ebx >>> 0) & 0x10000, 32); // 5638cb: test ebx, 0x10000
        if (R.zf) { pc = 0x563967; continue; } // 5638d1: je 0x563967
        pc = 0x5638d7; continue;
      case 0x5638d7:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5638d7: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 5638dc: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 5638e2: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5638e5: cmp ecx, edx
        if (R.cBE) { pc = 0x56394d; continue; } // 5638e7: jbe 0x56394d
        pc = 0x5638e9; continue;
      case 0x5638e9:
        R.edx = (((R.esp + 0x19b4) | 0)) | 0; // 5638e9: lea edx, [esp + 0x19b4]
        R.eax = (((R.esp + 0x1bb4) | 0)) | 0; // 5638f0: lea eax, [esp + 0x1bb4]
        R.push((R.edx >>> 0)); // 5638f7: push edx
        R.push((R.eax >>> 0)); // 5638f8: push eax
        R.push((R.edi >>> 0)); // 5638f9: push edi
        R.push((R.edi >>> 0)); // 5638fa: push edi
        R.push(0x9c3734); // 5638fb: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563900: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563905: add esp, 0x14
        R.ecx = (((R.esp + 0x19b4) | 0)) | 0; // 563908: lea ecx, [esp + 0x19b4]
        R.edx = (((R.esp + 0x1bb4) | 0)) | 0; // 56390f: lea edx, [esp + 0x1bb4]
        R.push(0x88); // 563916: push 0x88
        R.push((R.ecx >>> 0)); // 56391b: push ecx
        R.push((R.edx >>> 0)); // 56391c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56391d: call 0x90d130
        R.push((R.eax >>> 0)); // 563922: push eax
        R.push(0x9870e8); // 563923: push 0x9870e8
        R.push(0xae24d0); // 563928: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56392d: call 0x944c9f
        R.push((R.edi >>> 0)); // 563932: push edi
        R.push(0xae24d0); // 563933: push 0xae24d0
        R.push(0x9870e0); // 563938: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56393d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563942: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563945: mov dword ptr [0xb67a34], edi
        pc = 0x563967; continue; // 56394b: jmp 0x563967
      case 0x56394d:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 56394d: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 563953: mov ecx, dword ptr [esp + 0x70]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 563957: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 56395a: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 56395f: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563962: mov dword ptr [0xae28fc], eax
        pc = 0x563967; continue;
      case 0x563967:
        R.logic((R.ebx >>> 0) & 0x20000, 32); // 563967: test ebx, 0x20000
        if (R.zf) { pc = 0x563a03; continue; } // 56396d: je 0x563a03
        pc = 0x563973; continue;
      case 0x563973:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563973: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563978: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 56397e: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563981: cmp ecx, edx
        if (R.cBE) { pc = 0x5639e9; continue; } // 563983: jbe 0x5639e9
        pc = 0x563985; continue;
      case 0x563985:
        R.edx = (((R.esp + 0x7b4) | 0)) | 0; // 563985: lea edx, [esp + 0x7b4]
        R.eax = (((R.esp + 0x4b4) | 0)) | 0; // 56398c: lea eax, [esp + 0x4b4]
        R.push((R.edx >>> 0)); // 563993: push edx
        R.push((R.eax >>> 0)); // 563994: push eax
        R.push((R.edi >>> 0)); // 563995: push edi
        R.push((R.edi >>> 0)); // 563996: push edi
        R.push(0x9c3734); // 563997: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56399c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5639a1: add esp, 0x14
        R.ecx = (((R.esp + 0x7b4) | 0)) | 0; // 5639a4: lea ecx, [esp + 0x7b4]
        R.edx = (((R.esp + 0x4b4) | 0)) | 0; // 5639ab: lea edx, [esp + 0x4b4]
        R.push(0x89); // 5639b2: push 0x89
        R.push((R.ecx >>> 0)); // 5639b7: push ecx
        R.push((R.edx >>> 0)); // 5639b8: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5639b9: call 0x90d130
        R.push((R.eax >>> 0)); // 5639be: push eax
        R.push(0x9870e8); // 5639bf: push 0x9870e8
        R.push(0xae24d0); // 5639c4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5639c9: call 0x944c9f
        R.push((R.edi >>> 0)); // 5639ce: push edi
        R.push(0xae24d0); // 5639cf: push 0xae24d0
        R.push(0x9870e0); // 5639d4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5639d9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5639de: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5639e1: mov dword ptr [0xb67a34], edi
        pc = 0x563a03; continue; // 5639e7: jmp 0x563a03
      case 0x5639e9:
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 5639e9: mov edx, dword ptr [0xae28f8]
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 5639ef: mov ecx, dword ptr [esp + 0x78]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5639f3: mov dword ptr [eax + edx], ecx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 5639f6: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5639fb: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 5639fe: mov dword ptr [0xae28fc], eax
        pc = 0x563a03; continue;
      case 0x563a03:
        R.logic((R.ebx >>> 0) & 0x40000, 32); // 563a03: test ebx, 0x40000
        if (R.zf) { pc = 0x563aa0; continue; } // 563a09: je 0x563aa0
        pc = 0x563a0f; continue;
      case 0x563a0f:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563a0f: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563a14: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 563a1a: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563a1d: cmp ecx, edx
        if (R.cBE) { pc = 0x563a85; continue; } // 563a1f: jbe 0x563a85
        pc = 0x563a21; continue;
      case 0x563a21:
        R.edx = (((R.esp + 0x6b4) | 0)) | 0; // 563a21: lea edx, [esp + 0x6b4]
        R.eax = (((R.esp + 0x5b4) | 0)) | 0; // 563a28: lea eax, [esp + 0x5b4]
        R.push((R.edx >>> 0)); // 563a2f: push edx
        R.push((R.eax >>> 0)); // 563a30: push eax
        R.push((R.edi >>> 0)); // 563a31: push edi
        R.push((R.edi >>> 0)); // 563a32: push edi
        R.push(0x9c3734); // 563a33: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563a38: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563a3d: add esp, 0x14
        R.ecx = (((R.esp + 0x6b4) | 0)) | 0; // 563a40: lea ecx, [esp + 0x6b4]
        R.edx = (((R.esp + 0x5b4) | 0)) | 0; // 563a47: lea edx, [esp + 0x5b4]
        R.push(0x86); // 563a4e: push 0x86
        R.push((R.ecx >>> 0)); // 563a53: push ecx
        R.push((R.edx >>> 0)); // 563a54: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563a55: call 0x90d130
        R.push((R.eax >>> 0)); // 563a5a: push eax
        R.push(0x9870e8); // 563a5b: push 0x9870e8
        R.push(0xae24d0); // 563a60: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563a65: call 0x944c9f
        R.push((R.edi >>> 0)); // 563a6a: push edi
        R.push(0xae24d0); // 563a6b: push 0xae24d0
        R.push(0x9870e0); // 563a70: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563a75: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563a7a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563a7d: mov dword ptr [0xb67a34], edi
        pc = 0x563aa0; continue; // 563a83: jmp 0x563aa0
      case 0x563a85:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563a85: mov ecx, dword ptr [0xae28f8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 563a8b: mov dx, word ptr [esp + 0x24]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 563a90: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563a94: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563a99: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563a9b: mov dword ptr [0xae28fc], eax
        pc = 0x563aa0; continue;
      case 0x563aa0:
        R.logic((R.ebx >>> 0) & 0x80000, 32); // 563aa0: test ebx, 0x80000
        if (R.zf) { pc = 0x563b38; continue; } // 563aa6: je 0x563b38
        pc = 0x563aac; continue;
      case 0x563aac:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563aac: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563ab1: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x2) | 0)) | 0; // 563ab7: lea ecx, [eax + 2]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563aba: cmp ecx, edx
        if (R.cBE) { pc = 0x563b22; continue; } // 563abc: jbe 0x563b22
        pc = 0x563abe; continue;
      case 0x563abe:
        R.edx = (((R.esp + 0x3b4) | 0)) | 0; // 563abe: lea edx, [esp + 0x3b4]
        R.eax = (((R.esp + 0x2b4) | 0)) | 0; // 563ac5: lea eax, [esp + 0x2b4]
        R.push((R.edx >>> 0)); // 563acc: push edx
        R.push((R.eax >>> 0)); // 563acd: push eax
        R.push((R.edi >>> 0)); // 563ace: push edi
        R.push((R.edi >>> 0)); // 563acf: push edi
        R.push(0x9c3734); // 563ad0: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563ad5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563ada: add esp, 0x14
        R.ecx = (((R.esp + 0x3b4) | 0)) | 0; // 563add: lea ecx, [esp + 0x3b4]
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563ae4: lea edx, [esp + 0x2b4]
        R.push(0x86); // 563aeb: push 0x86
        R.push((R.ecx >>> 0)); // 563af0: push ecx
        R.push((R.edx >>> 0)); // 563af1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563af2: call 0x90d130
        R.push((R.eax >>> 0)); // 563af7: push eax
        R.push(0x9870e8); // 563af8: push 0x9870e8
        R.push(0xae24d0); // 563afd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563b02: call 0x944c9f
        R.push((R.edi >>> 0)); // 563b07: push edi
        R.push(0xae24d0); // 563b08: push 0xae24d0
        R.push(0x9870e0); // 563b0d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563b12: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563b17: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 563b1a: mov dword ptr [0xb67a34], edi
        pc = 0x563b38; continue; // 563b20: jmp 0x563b38
      case 0x563b22:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563b22: mov ecx, dword ptr [0xae28f8]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 563b28: mov word ptr [eax + ecx], si
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563b2c: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 563b31: add eax, ebp
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563b33: mov dword ptr [0xae28fc], eax
        pc = 0x563b38; continue;
      case 0x563b38:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 563b38: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 563b3c: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 563b40: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x12e9a0) | 0) >>> 0), 16); // 563b41: cmp ax, word ptr [edx + 0x12e9a0]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 563b48: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x56285a; continue; } // 563b4c: jl 0x56285a
        pc = 0x563b52; continue;
      case 0x563b52:
        R.eax = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 563b52: mov eax, dword ptr [esp + 0x28bc]
        R.ecx = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563b59: mov ecx, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563b5f: mov edx, dword ptr [0xae28f8]
        R.push((R.eax >>> 0)); // 563b65: push eax
        R.push((R.ecx >>> 0)); // 563b66: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28c0) | 0) >>> 0)) | 0; // 563b67: mov ecx, dword ptr [esp + 0x28c0]
        R.push((R.edx >>> 0)); // 563b6e: push edx
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 563b6f: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 563b74: test eax, eax
        if (!R.zf) { pc = 0x563bf3; continue; } // 563b76: jne 0x563bf3
        pc = 0x563b78; continue;
      case 0x563b78:
        R.eax = (((R.esp + 0x2b4) | 0)) | 0; // 563b78: lea eax, [esp + 0x2b4]
        R.ecx = (((R.esp + 0x3b4) | 0)) | 0; // 563b7f: lea ecx, [esp + 0x3b4]
        R.push((R.eax >>> 0)); // 563b86: push eax
        R.push((R.ecx >>> 0)); // 563b87: push ecx
        R.push(0x0); // 563b88: push 0
        R.push(0x0); // 563b8a: push 0
        R.push(0x9c36ec); // 563b8c: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563b91: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563b96: add esp, 0x14
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563b99: lea edx, [esp + 0x2b4]
        R.eax = (((R.esp + 0x3b4) | 0)) | 0; // 563ba0: lea eax, [esp + 0x3b4]
        R.push(0x8cc); // 563ba7: push 0x8cc
        R.push((R.edx >>> 0)); // 563bac: push edx
        R.push((R.eax >>> 0)); // 563bad: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563bae: call 0x90d130
        R.push((R.eax >>> 0)); // 563bb3: push eax
        R.push(0x9870e8); // 563bb4: push 0x9870e8
        R.push(0xae24d0); // 563bb9: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 563bbe: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 563bc3: add esp, 0x18
        R.push(0x9c3814); // 563bc6: push 0x9c3814
        R.push(0xae28bc); // 563bcb: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 563bd0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 563bd5: add esp, 8
        R.push(0xae24d0); // 563bd8: push 0xae24d0
        R.push(0x9c37b0); // 563bdd: push 0x9c37b0
        R.push(0xae26c4); // 563be2: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 563be7: call 0x66f4e0
        R.push(0x0); // 563bec: push 0
        pc = 0x564029; continue; // 563bee: jmp 0x564029
      case 0x563bf3:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 563bf3: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esi + 0x12f541) | 0) >>> 0)) | 0; // 563bf7: mov eax, dword ptr [esi + 0x12f541]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 563bfd: test eax, eax
        if (R.zf) { pc = 0x563c87; continue; } // 563bff: je 0x563c87
        pc = 0x563c05; continue;
      case 0x563c05:
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 563c05: mov edx, dword ptr [0xae2918]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 563c0b: test edx, edx
        if (R.zf) { pc = 0x563c87; continue; } // 563c0d: je 0x563c87
        pc = 0x563c0f; continue;
      case 0x563c0f:
        R.ecx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 563c0f: movsx ecx, word ptr [0xb77c7a]
        R.eax = ((R.ecx >>> 0)) | 0; // 563c16: mov eax, ecx
        R.esi = (R.add((R.esi >>> 0), 0xba95e, 32)) | 0; // 563c18: add esi, 0xba95e
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 563c1e: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 563c21: add eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 563c23: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 563c26: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 563c29: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 563c2c: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 563c2f: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x74042) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 563c31: mov cx, word ptr [esi + 0x74042]
        R.m.w16(((R.edx + R.eax * 2 + 0x74040) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 563c38: mov word ptr [edx + eax*2 + 0x74040], cx
        R.ecx = (((R.m.u16(((R.esi + 0x74042) | 0) >>> 0)) << 16 >> 16)) | 0; // 563c40: movsx ecx, word ptr [esi + 0x74042]
        R.edx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 563c47: movsx edx, word ptr [0xb77c7a]
        R.eax = ((R.ecx >>> 0)) | 0; // 563c4e: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 563c50: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 563c53: add eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 563c55: lea ecx, [eax + eax*2]
        R.eax = ((R.edx >>> 0)) | 0; // 563c58: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 563c5a: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 563c5d: add eax, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 563c5f: shl ecx, 2
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 563c62: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 563c65: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 563c68: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 563c6b: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 563c6e: add eax, edx
        R.edx = (R.m.u32(((0xae2918) | 0) >>> 0)) | 0; // 563c70: mov edx, dword ptr [0xae2918]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 563c76: lea edi, [edx + eax*2]
        R.eax = ((R.ecx >>> 0)) | 0; // 563c79: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 563c7b: shr ecx, 2
        R.str('rep movsd'); // 563c7e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 563c80: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 563c82: and ecx, 3
        R.str('rep movsb'); // 563c85: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x563c87; continue;
      case 0x563c87:
        R.edi = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563c87: mov edi, dword ptr [0xae28fc]
        R.eax = ((R.edi >>> 0)) | 0; // 563c8d: mov eax, edi
        R.edi = (R.pop()) | 0; // 563c8f: pop edi
        R.esi = (R.pop()) | 0; // 563c90: pop esi
        R.ebp = (R.pop()) | 0; // 563c91: pop ebp
        R.ebx = (R.pop()) | 0; // 563c92: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28a4, 32)) | 0; // 563c93: add esp, 0x28a4
        return R.ret(3); // 563c99: ret 0xc
      case 0x563c9c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 563c9c: cmp bl, 3
        if (!R.zf) { pc = 0x56405f; continue; } // 563c9f: jne 0x56405f
        pc = 0x563ca5; continue;
      case 0x563ca5:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 563ca5: xor edi, edi
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 563ca7: xor ecx, ecx
        R.sub(R.m.u16(((R.esi + 0x12e99e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 563ca9: cmp word ptr [esi + 0x12e99e], bp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 563cb0: mov dword ptr [esp + 0x24], ecx
        if (R.cLE) { pc = 0x563ecc; continue; } // 563cb4: jle 0x563ecc
        pc = 0x563cba; continue;
      case 0x563cba:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 563cba: mov ebx, dword ptr [esp + 0x20]
        pc = 0x563cbe; continue;
      case 0x563cbe:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 563cbe: movsx eax, cx
        R.esi = ((R.ebx >>> 0)) | 0; // 563cc1: mov esi, ebx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 563cc3: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 563cc6: shl edx, 6
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 563cc9: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 563ccb: shl edx, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 563cce: add esi, edx
        R.esi = (R.m.u32(((R.eax + R.esi + 0x200) | 0) >>> 0)) | 0; // 563cd0: mov esi, dword ptr [eax + esi + 0x200]
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 563cd7: cmp esi, -1
        if (R.zf) { pc = 0x563eba; continue; } // 563cda: je 0x563eba
        pc = 0x563ce0; continue;
      case 0x563ce0:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563ce0: mov eax, dword ptr [0xae2900]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebp >>> 0)); // 563ce5: mov dword ptr [0xae28fc], ebp
        R.sub((R.eax >>> 0), 0x1, 32); // 563ceb: cmp eax, 1
        if (!R.cf) { pc = 0x563d54; continue; } // 563cee: jae 0x563d54
        pc = 0x563cf0; continue;
      case 0x563cf0:
        R.eax = (((R.esp + 0x2b4) | 0)) | 0; // 563cf0: lea eax, [esp + 0x2b4]
        R.ecx = (((R.esp + 0x3b4) | 0)) | 0; // 563cf7: lea ecx, [esp + 0x3b4]
        R.push((R.eax >>> 0)); // 563cfe: push eax
        R.push((R.ecx >>> 0)); // 563cff: push ecx
        R.push((R.ebp >>> 0)); // 563d00: push ebp
        R.push((R.ebp >>> 0)); // 563d01: push ebp
        R.push(0x9c3734); // 563d02: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563d07: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563d0c: add esp, 0x14
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563d0f: lea edx, [esp + 0x2b4]
        R.eax = (((R.esp + 0x3b4) | 0)) | 0; // 563d16: lea eax, [esp + 0x3b4]
        R.push(0x85); // 563d1d: push 0x85
        R.push((R.edx >>> 0)); // 563d22: push edx
        R.push((R.eax >>> 0)); // 563d23: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563d24: call 0x90d130
        R.push((R.eax >>> 0)); // 563d29: push eax
        R.push(0x9870e8); // 563d2a: push 0x9870e8
        R.push(0xae24d0); // 563d2f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563d34: call 0x944c9f
        R.push((R.ebp >>> 0)); // 563d39: push ebp
        R.push(0xae24d0); // 563d3a: push 0xae24d0
        R.push(0x9870e0); // 563d3f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563d44: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563d49: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 563d4c: mov dword ptr [0xb67a34], ebp
        pc = 0x563d68; continue; // 563d52: jmp 0x563d68
      case 0x563d54:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563d54: mov ecx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x10); // 563d5a: mov byte ptr [ecx], 0x10
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563d5d: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 563d62: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563d63: mov dword ptr [0xae28fc], eax
        pc = 0x563d68; continue;
      case 0x563d68:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563d68: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563d6d: mov ecx, dword ptr [0xae2900]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 563d73: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 563d76: cmp edx, ecx
        if (R.cBE) { pc = 0x563dde; continue; } // 563d78: jbe 0x563dde
        pc = 0x563d7a; continue;
      case 0x563d7a:
        R.eax = (((R.esp + 0x5b4) | 0)) | 0; // 563d7a: lea eax, [esp + 0x5b4]
        R.ecx = (((R.esp + 0x6b4) | 0)) | 0; // 563d81: lea ecx, [esp + 0x6b4]
        R.push((R.eax >>> 0)); // 563d88: push eax
        R.push((R.ecx >>> 0)); // 563d89: push ecx
        R.push((R.ebp >>> 0)); // 563d8a: push ebp
        R.push((R.ebp >>> 0)); // 563d8b: push ebp
        R.push(0x9c3734); // 563d8c: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563d91: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563d96: add esp, 0x14
        R.edx = (((R.esp + 0x5b4) | 0)) | 0; // 563d99: lea edx, [esp + 0x5b4]
        R.eax = (((R.esp + 0x6b4) | 0)) | 0; // 563da0: lea eax, [esp + 0x6b4]
        R.push(0x86); // 563da7: push 0x86
        R.push((R.edx >>> 0)); // 563dac: push edx
        R.push((R.eax >>> 0)); // 563dad: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563dae: call 0x90d130
        R.push((R.eax >>> 0)); // 563db3: push eax
        R.push(0x9870e8); // 563db4: push 0x9870e8
        R.push(0xae24d0); // 563db9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563dbe: call 0x944c9f
        R.push((R.ebp >>> 0)); // 563dc3: push ebp
        R.push(0xae24d0); // 563dc4: push 0xae24d0
        R.push(0x9870e0); // 563dc9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563dce: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563dd3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 563dd6: mov dword ptr [0xb67a34], ebp
        pc = 0x563dfa; continue; // 563ddc: jmp 0x563dfa
      case 0x563dde:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563dde: mov ecx, dword ptr [0xae28f8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 563de4: mov dx, word ptr [esp + 0x24]
        R.m.w16(((R.eax + R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 563de9: mov word ptr [eax + ecx], dx
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563ded: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 563df2: add eax, 2
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563df5: mov dword ptr [0xae28fc], eax
        pc = 0x563dfa; continue;
      case 0x563dfa:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563dfa: mov eax, dword ptr [0xae28fc]
        R.edx = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563dff: mov edx, dword ptr [0xae2900]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 563e05: lea ecx, [eax + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 563e08: cmp ecx, edx
        if (R.cBE) { pc = 0x563e70; continue; } // 563e0a: jbe 0x563e70
        pc = 0x563e0c; continue;
      case 0x563e0c:
        R.edx = (((R.esp + 0x4b4) | 0)) | 0; // 563e0c: lea edx, [esp + 0x4b4]
        R.eax = (((R.esp + 0x7b4) | 0)) | 0; // 563e13: lea eax, [esp + 0x7b4]
        R.push((R.edx >>> 0)); // 563e1a: push edx
        R.push((R.eax >>> 0)); // 563e1b: push eax
        R.push((R.ebp >>> 0)); // 563e1c: push ebp
        R.push((R.ebp >>> 0)); // 563e1d: push ebp
        R.push(0x9c3734); // 563e1e: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563e23: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563e28: add esp, 0x14
        R.ecx = (((R.esp + 0x4b4) | 0)) | 0; // 563e2b: lea ecx, [esp + 0x4b4]
        R.edx = (((R.esp + 0x7b4) | 0)) | 0; // 563e32: lea edx, [esp + 0x7b4]
        R.push(0x88); // 563e39: push 0x88
        R.push((R.ecx >>> 0)); // 563e3e: push ecx
        R.push((R.edx >>> 0)); // 563e3f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563e40: call 0x90d130
        R.push((R.eax >>> 0)); // 563e45: push eax
        R.push(0x9870e8); // 563e46: push 0x9870e8
        R.push(0xae24d0); // 563e4b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563e50: call 0x944c9f
        R.push((R.ebp >>> 0)); // 563e55: push ebp
        R.push(0xae24d0); // 563e56: push 0xae24d0
        R.push(0x9870e0); // 563e5b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563e60: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563e65: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 563e68: mov dword ptr [0xb67a34], ebp
        pc = 0x563e86; continue; // 563e6e: jmp 0x563e86
      case 0x563e70:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563e70: mov ecx, dword ptr [0xae28f8]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 563e76: mov dword ptr [eax + ecx], esi
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563e79: mov eax, dword ptr [0xae28fc]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 563e7e: add eax, 4
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563e81: mov dword ptr [0xae28fc], eax
        pc = 0x563e86; continue;
      case 0x563e86:
        R.edx = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 563e86: mov edx, dword ptr [esp + 0x28bc]
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563e8d: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563e92: mov ecx, dword ptr [0xae28f8]
        R.push((R.edx >>> 0)); // 563e98: push edx
        R.push((R.eax >>> 0)); // 563e99: push eax
        R.push((R.ecx >>> 0)); // 563e9a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28c4) | 0) >>> 0)) | 0; // 563e9b: mov ecx, dword ptr [esp + 0x28c4]
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 563ea2: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 563ea7: test eax, eax
        if (R.zf) { pc = 0x563f44; continue; } // 563ea9: je 0x563f44
        pc = 0x563eaf; continue;
      case 0x563eaf:
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563eaf: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 563eb4: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 563eb8: add edi, eax
        pc = 0x563eba; continue;
      case 0x563eba:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 563eba: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x12e99e) | 0) >>> 0), 16); // 563ebb: cmp cx, word ptr [ebx + 0x12e99e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 563ec2: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x563cbe; continue; } // 563ec6: jl 0x563cbe
        pc = 0x563ecc; continue;
      case 0x563ecc:
        R.eax = (R.m.u32(((0xae2900) | 0) >>> 0)) | 0; // 563ecc: mov eax, dword ptr [0xae2900]
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.ebp >>> 0)); // 563ed1: mov dword ptr [0xae28fc], ebp
        R.sub((R.eax >>> 0), 0x1, 32); // 563ed7: cmp eax, 1
        if (!R.cf) { pc = 0x563f79; continue; } // 563eda: jae 0x563f79
        pc = 0x563ee0; continue;
      case 0x563ee0:
        R.eax = (((R.esp + 0x2b4) | 0)) | 0; // 563ee0: lea eax, [esp + 0x2b4]
        R.ecx = (((R.esp + 0x3b4) | 0)) | 0; // 563ee7: lea ecx, [esp + 0x3b4]
        R.push((R.eax >>> 0)); // 563eee: push eax
        R.push((R.ecx >>> 0)); // 563eef: push ecx
        R.push((R.ebp >>> 0)); // 563ef0: push ebp
        R.push((R.ebp >>> 0)); // 563ef1: push ebp
        R.push(0x9c3734); // 563ef2: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563ef7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563efc: add esp, 0x14
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563eff: lea edx, [esp + 0x2b4]
        R.eax = (((R.esp + 0x3b4) | 0)) | 0; // 563f06: lea eax, [esp + 0x3b4]
        R.push(0x85); // 563f0d: push 0x85
        R.push((R.edx >>> 0)); // 563f12: push edx
        R.push((R.eax >>> 0)); // 563f13: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563f14: call 0x90d130
        R.push((R.eax >>> 0)); // 563f19: push eax
        R.push(0x9870e8); // 563f1a: push 0x9870e8
        R.push(0xae24d0); // 563f1f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 563f24: call 0x944c9f
        R.push((R.ebp >>> 0)); // 563f29: push ebp
        R.push(0xae24d0); // 563f2a: push 0xae24d0
        R.push(0x9870e0); // 563f2f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 563f34: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 563f39: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 563f3c: mov dword ptr [0xb67a34], ebp
        pc = 0x563f8d; continue; // 563f42: jmp 0x563f8d
      case 0x563f44:
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563f44: lea edx, [esp + 0x2b4]
        R.eax = (((R.esp + 0x3b4) | 0)) | 0; // 563f4b: lea eax, [esp + 0x3b4]
        R.push((R.edx >>> 0)); // 563f52: push edx
        R.push((R.eax >>> 0)); // 563f53: push eax
        R.push((R.ebp >>> 0)); // 563f54: push ebp
        R.push((R.ebp >>> 0)); // 563f55: push ebp
        R.push(0x9c36ec); // 563f56: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563f5b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563f60: add esp, 0x14
        R.ecx = (((R.esp + 0x2b4) | 0)) | 0; // 563f63: lea ecx, [esp + 0x2b4]
        R.edx = (((R.esp + 0x3b4) | 0)) | 0; // 563f6a: lea edx, [esp + 0x3b4]
        R.push(0x8ef); // 563f71: push 0x8ef
        R.push((R.ecx >>> 0)); // 563f76: push ecx
        pc = 0x563fe9; continue; // 563f77: jmp 0x563fe9
      case 0x563f79:
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563f79: mov ecx, dword ptr [0xae28f8]
        R.m.w8(((R.ecx) | 0) >>> 0, 0x3); // 563f7f: mov byte ptr [ecx], 3
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563f82: mov eax, dword ptr [0xae28fc]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 563f87: inc eax
        R.m.w32(((0xae28fc) | 0) >>> 0, (R.eax >>> 0)); // 563f88: mov dword ptr [0xae28fc], eax
        pc = 0x563f8d; continue;
      case 0x563f8d:
        R.edx = (R.m.u32(((R.esp + 0x28bc) | 0) >>> 0)) | 0; // 563f8d: mov edx, dword ptr [esp + 0x28bc]
        R.eax = (R.m.u32(((0xae28fc) | 0) >>> 0)) | 0; // 563f94: mov eax, dword ptr [0xae28fc]
        R.ecx = (R.m.u32(((0xae28f8) | 0) >>> 0)) | 0; // 563f99: mov ecx, dword ptr [0xae28f8]
        R.push((R.edx >>> 0)); // 563f9f: push edx
        R.push((R.eax >>> 0)); // 563fa0: push eax
        R.push((R.ecx >>> 0)); // 563fa1: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28c4) | 0) >>> 0)) | 0; // 563fa2: mov ecx, dword ptr [esp + 0x28c4]
        R.call(0x77ac30, { n: 3, thisEcx: true, calleeClean: true }); // 563fa9: call 0x77ac30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 563fae: test eax, eax
        if (!R.zf) { pc = 0x56404a; continue; } // 563fb0: jne 0x56404a
        pc = 0x563fb6; continue;
      case 0x563fb6:
        R.edx = (((R.esp + 0x2b4) | 0)) | 0; // 563fb6: lea edx, [esp + 0x2b4]
        R.eax = (((R.esp + 0x3b4) | 0)) | 0; // 563fbd: lea eax, [esp + 0x3b4]
        R.push((R.edx >>> 0)); // 563fc4: push edx
        R.push((R.eax >>> 0)); // 563fc5: push eax
        R.push((R.ebp >>> 0)); // 563fc6: push ebp
        R.push((R.ebp >>> 0)); // 563fc7: push ebp
        R.push(0x9c36ec); // 563fc8: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 563fcd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 563fd2: add esp, 0x14
        R.ecx = (((R.esp + 0x2b4) | 0)) | 0; // 563fd5: lea ecx, [esp + 0x2b4]
        R.edx = (((R.esp + 0x3b4) | 0)) | 0; // 563fdc: lea edx, [esp + 0x3b4]
        R.push(0x900); // 563fe3: push 0x900
        R.push((R.ecx >>> 0)); // 563fe8: push ecx
        pc = 0x563fe9; continue;
      case 0x563fe9:
        R.push((R.edx >>> 0)); // 563fe9: push edx
        pc = 0x563fea; continue;
      case 0x563fea:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 563fea: call 0x90d130
        R.push((R.eax >>> 0)); // 563fef: push eax
        R.push(0x9870e8); // 563ff0: push 0x9870e8
        R.push(0xae24d0); // 563ff5: push 0xae24d0
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 563ffa: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 563fff: add esp, 0x18
        R.push(0x9c3814); // 564002: push 0x9c3814
        R.push(0xae28bc); // 564007: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 56400c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 564011: add esp, 8
        R.push(0xae24d0); // 564014: push 0xae24d0
        R.push(0x9c37b0); // 564019: push 0x9c37b0
        R.push(0xae26c4); // 56401e: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 564023: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 564028: push ebp
        pc = 0x564029; continue;
      case 0x564029:
        R.push(0xae26c4); // 564029: push 0xae26c4
        R.push(0xae28bc); // 56402e: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 564033: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 564038: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56403b: xor eax, eax
        R.edi = (R.pop()) | 0; // 56403d: pop edi
        R.esi = (R.pop()) | 0; // 56403e: pop esi
        R.ebp = (R.pop()) | 0; // 56403f: pop ebp
        R.ebx = (R.pop()) | 0; // 564040: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28a4, 32)) | 0; // 564041: add esp, 0x28a4
        return R.ret(3); // 564047: ret 0xc
      case 0x56404a:
        R.edi = (R.add((R.edi >>> 0), R.m.u32(((0xae28fc) | 0) >>> 0), 32)) | 0; // 56404a: add edi, dword ptr [0xae28fc]
        R.eax = ((R.edi >>> 0)) | 0; // 564050: mov eax, edi
        R.edi = (R.pop()) | 0; // 564052: pop edi
        R.esi = (R.pop()) | 0; // 564053: pop esi
        R.ebp = (R.pop()) | 0; // 564054: pop ebp
        R.ebx = (R.pop()) | 0; // 564055: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28a4, 32)) | 0; // 564056: add esp, 0x28a4
        return R.ret(3); // 56405c: ret 0xc
      case 0x56405f:
        R.edi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 56405f: mov edi, dword ptr [esp + 0x7c]
        R.eax = ((R.edi >>> 0)) | 0; // 564063: mov eax, edi
        R.edi = (R.pop()) | 0; // 564065: pop edi
        R.esi = (R.pop()) | 0; // 564066: pop esi
        R.ebp = (R.pop()) | 0; // 564067: pop ebp
        R.ebx = (R.pop()) | 0; // 564068: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28a4, 32)) | 0; // 564069: add esp, 0x28a4
        return R.ret(3); // 56406f: ret 0xc
      default: throw new Error(`f_562370: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
