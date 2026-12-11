// 0x7a65d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456770=2tc, 539490=1, 53c8d0=1, 53cb80=1, 5e8290=9, 600a50=5, 7a6e60=1tc, 7a82b0=1tc, 7a8b70=1tc, 7abac0=1tc, 90d130=0, 944c9f=0, 944cff=8t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a65d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a65d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a65d0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7a65d0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 7a65d6: push ebx
        R.push((R.ebp >>> 0)); // 7a65d7: push ebp
        R.push((R.esi >>> 0)); // 7a65d8: push esi
        R.push((R.edi >>> 0)); // 7a65d9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7a65da: mov edi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a65dc: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a65de: xor ebp, ebp
        R.esi = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a65e0: mov esi, dword ptr [edi + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 7a65e3: mov eax, dword ptr [edi + 0x10]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7a65e6: cmp esi, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7a65e8: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7a65ec: mov dword ptr [esp + 0x10], esi
        if (R.cLE) { pc = 0x7a66bd; continue; } // 7a65f0: jle 0x7a66bd
        pc = 0x7a65f6; continue;
      case 0x7a65f6:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7a65f6: mov ecx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a65fc: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a6600: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 7a6606: push ecx
        R.push((R.edx >>> 0)); // 7a6607: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 7a6608: lea ecx, [eax + 4]
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 7a660b: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6610: test eax, eax
        if (R.zf) { pc = 0x7a66bd; continue; } // 7a6612: je 0x7a66bd
        pc = 0x7a6618; continue;
      case 0x7a6618:
        R.sub(R.m.u32(((R.edi + 0x40) | 0) >>> 0), (R.ebx >>> 0), 32); // 7a6618: cmp dword ptr [edi + 0x40], ebx
        if (R.zf) { pc = 0x7a66bd; continue; } // 7a661b: je 0x7a66bd
        pc = 0x7a6621; continue;
      case 0x7a6621:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a6621: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a6625: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7a6627: cmp eax, ebx
        if (R.cL) { pc = 0x7a6815; continue; } // 7a6629: jl 0x7a6815
        pc = 0x7a662f; continue;
      case 0x7a662f:
        R.sub((R.eax >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 7a662f: cmp eax, dword ptr [0xae2364]
        if (!R.cLE) { pc = 0x7a6815; continue; } // 7a6635: jg 0x7a6815
        pc = 0x7a663b; continue;
      case 0x7a663b:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7a663b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7a663e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7a6641: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7a6644: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7a6649: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7a664c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7a664d: mov ecx, edi
        R.call(0x7abac0, { n: 1, thisEcx: true, calleeClean: true }); // 7a664f: call 0x7abac0
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a6654: mov edx, dword ptr [edi + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a6657: dec edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a6658: test edx, edx
        if (R.cLE) { pc = 0x7a6680; continue; } // 7a665a: jle 0x7a6680
        pc = 0x7a665c; continue;
      case 0x7a665c:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a665c: xor esi, esi
        pc = 0x7a665e; continue;
      case 0x7a665e:
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 7a665e: mov eax, dword ptr [edi + 0x10]
        R.ecx = (((R.esi + R.eax + 0xc) | 0)) | 0; // 7a6661: lea ecx, [esi + eax + 0xc]
        R.push((R.ecx >>> 0)); // 7a6665: push ecx
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 7a6666: lea ecx, [esi + eax]
        R.call(0x7a8b70, { n: 1, thisEcx: true, calleeClean: true }); // 7a6669: call 0x7a8b70
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a666e: mov edx, dword ptr [edi + 0x14]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7a6671: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 7a6672: add esi, 0xc
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a6675: dec edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 7a6676: cmp ebx, edx
        if (R.cL) { pc = 0x7a665e; continue; } // 7a6678: jl 0x7a665e
        pc = 0x7a667a; continue;
      case 0x7a667a:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a667a: mov esi, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a667e: xor ebx, ebx
        pc = 0x7a6680; continue;
      case 0x7a6680:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a6680: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 7a6683: mov ecx, dword ptr [edi + 0x10]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7a6686: lea eax, [eax + eax*2]
        R.m.w32(((R.ecx + R.eax * 4 + -0xc) | 0) >>> 0, 0xffffffff); // 7a6689: mov dword ptr [ecx + eax*4 - 0xc], 0xffffffff
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a6691: mov eax, dword ptr [edi + 0x14]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a6694: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 7a6697: mov eax, dword ptr [edi + 0x10]
        R.m.w16(((R.eax + R.edx * 4 + -0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a669a: mov word ptr [eax + edx*4 - 8], bx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a669f: mov eax, dword ptr [edi + 0x14]
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 7a66a2: mov edx, dword ptr [edi + 0x10]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a66a5: lea ecx, [eax + eax*2]
        R.m.w16(((R.edx + R.ecx * 4 + -0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a66a8: mov word ptr [edx + ecx*4 - 6], bx
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 7a66ad: mov edx, dword ptr [edi + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a66b0: dec edx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7a66b1: inc ebp
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 7a66b2: cmp ebp, esi
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a66b4: mov dword ptr [edi + 0x14], edx
        if (R.cL) { pc = 0x7a65f6; continue; } // 7a66b7: jl 0x7a65f6
        pc = 0x7a66bd; continue;
      case 0x7a66bd:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 7a66bd: mov eax, dword ptr [edi + 0x20]
        R.sub((R.eax >>> 0), 0x2, 32); // 7a66c0: cmp eax, 2
        if (R.cLE) { pc = 0x7a6e10; continue; } // 7a66c3: jle 0x7a6e10
        pc = 0x7a66c9; continue;
      case 0x7a66c9:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 7a66c9: add eax, -2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 7a66cc: mov dword ptr [esp + 0x18], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7a66d0: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7a66d2: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x7a6e10; continue; } // 7a66d6: jle 0x7a6e10
        pc = 0x7a66dc; continue;
      case 0x7a66dc:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 7a66dc: mov bl, 0xf
        pc = 0x7a66de; continue;
      case 0x7a66de:
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 7a66de: mov edx, dword ptr [edi + 0x1c]
        R.ecx = ((R.edi >>> 0)) | 0; // 7a66e1: mov ecx, edi
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 7a66e3: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 7a66e6: push eax
        R.call(0x7a6e60, { n: 1, thisEcx: true, calleeClean: true }); // 7a66e7: call 0x7a6e60
        R.esi = ((R.eax >>> 0)) | 0; // 7a66ec: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a66ee: test esi, esi
        if (R.zf) { pc = 0x7a6e10; continue; } // 7a66f0: je 0x7a6e10
        pc = 0x7a66f6; continue;
      case 0x7a66f6:
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 7a66f6: mov ecx, dword ptr [edi + 0x1c]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a66f9: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a66fb: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.eax >>> 0)) | 0; // 7a66fe: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a6700: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a6703: add edx, eax
        R.eax = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 7a6705: mov eax, dword ptr [0xae23c0]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a670a: test ecx, ecx
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 7a670c: lea eax, [eax + edx*4]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.eax >>> 0)); // 7a670f: mov dword ptr [esi + 0x69], eax
        if (R.zf) { pc = 0x7a6db5; continue; } // 7a6712: je 0x7a6db5
        pc = 0x7a6718; continue;
      case 0x7a6718:
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0x14, 8); // 7a6718: cmp byte ptr [ecx + 0xf], 0x14
        if (!R.zf) { pc = 0x7a6751; continue; } // 7a671c: jne 0x7a6751
        pc = 0x7a671e; continue;
      case 0x7a671e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a671e: mov cl, byte ptr [eax + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6721: mov dl, byte ptr [eax + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 7a6724: cmp cl, dl
        if (R.cLE) { pc = 0x7a6751; continue; } // 7a6726: jle 0x7a6751
        pc = 0x7a6728; continue;
      case 0x7a6728:
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a6728: mov byte ptr [eax + 0x11], cl
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a672b: mov ecx, dword ptr [esi + 0x69]
        R.push(0x4); // 7a672e: push 4
        R.m.w8(((R.ecx + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7a6730: mov byte ptr [ecx + 0x10], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6733: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a6738: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a673b: test eax, eax
        if (!R.zf) { pc = 0x7a6751; continue; } // 7a673d: jne 0x7a6751
        pc = 0x7a673f; continue;
      case 0x7a673f:
        R.push(0x32); // 7a673f: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6741: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6746: mov edx, dword ptr [esi + 0x69]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a6749: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 7a674c: add al, 0x32
        R.m.w8(((R.edx + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a674e: mov byte ptr [edx + 0x11], al
        pc = 0x7a6751; continue;
      case 0x7a6751:
        R.push((R.esi >>> 0)); // 7a6751: push esi
        R.call(0x539490, { n: 1, thisEcx: false, calleeClean: false }); // 7a6752: call 0x539490
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a6757: mov eax, dword ptr [esi + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a675a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a675d: test eax, eax
        if (R.zf) { pc = 0x7a68d8; continue; } // 7a675f: je 0x7a68d8
        pc = 0x7a6765; continue;
      case 0x7a6765:
        R.push(0x0); // 7a6765: push 0
        R.push(0x0); // 7a6767: push 0
        R.push(0x1); // 7a6769: push 1
        R.push(0x1); // 7a676b: push 1
        R.push((R.eax >>> 0)); // 7a676d: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7a676e: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a6773: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6776: test eax, eax
        if (!R.zf) { pc = 0x7a68d8; continue; } // 7a6778: jne 0x7a68d8
        pc = 0x7a677e; continue;
      case 0x7a677e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a677e: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a6781: mov ecx, dword ptr [esi + 0x39]
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6784: movsx edx, word ptr [eax + 0xb]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6788: movsx eax, word ptr [ecx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a678f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6793: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a6797: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a679b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.5; // 7a679f: fmul qword ptr [0x968968]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7a67a5: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a67a7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a67a9: test ah, 0x41
        if (!R.zf) { pc = 0x7a688e; continue; } // 7a67ac: jne 0x7a688e
        pc = 0x7a67b2; continue;
      case 0x7a67b2:
        R.push((R.ecx >>> 0)); // 7a67b2: push ecx
        R.call(0x53c8d0, { n: 1, thisEcx: false, calleeClean: false }); // 7a67b3: call 0x53c8d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a67b8: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7a67bb: cmp al, 5
        if (!R.cL) { pc = 0x7a688e; continue; } // 7a67bd: jge 0x7a688e
        pc = 0x7a67c3; continue;
      case 0x7a67c3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a67c3: xor ecx, ecx
        R.edx = (0x5) | 0; // 7a67c5: mov edx, 5
        pc = 0x7a67ca; continue;
      case 0x7a67ca:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a67ca: mov eax, dword ptr [esi + 0x39]
        R.ebp = (R.m.u32(((R.ecx + R.eax + 0x19f) | 0) >>> 0)) | 0; // 7a67cd: mov ebp, dword ptr [ecx + eax + 0x19f]
        R.eax = (((R.ecx + R.eax + 0x19f) | 0)) | 0; // 7a67d4: lea eax, [ecx + eax + 0x19f]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a67db: test ebp, ebp
        if (!R.zf) { pc = 0x7a67e4; continue; } // 7a67dd: jne 0x7a67e4
        pc = 0x7a67df; continue;
      case 0x7a67df:
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 7a67df: mov dword ptr [eax], esi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a67e1: mov byte ptr [esi + 0x3d], bl
        pc = 0x7a67e4; continue;
      case 0x7a67e4:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 7a67e4: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a67e7: dec edx
        if (!R.zf) { pc = 0x7a67ca; continue; } // 7a67e8: jne 0x7a67ca
        pc = 0x7a67ea; continue;
      case 0x7a67ea:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7a67ea: cmp byte ptr [esi + 0x3d], bl
        if (R.zf) { pc = 0x7a68d8; continue; } // 7a67ed: je 0x7a68d8
        pc = 0x7a67f3; continue;
      case 0x7a67f3:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a67f3: mov ecx, dword ptr [esi + 0x39]
        R.push((R.ecx >>> 0)); // 7a67f6: push ecx
        R.call(0x53cb80, { n: 1, thisEcx: false, calleeClean: false }); // 7a67f7: call 0x53cb80
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a67fc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a67ff: test eax, eax
        if (!R.zf) { pc = 0x7a68d8; continue; } // 7a6801: jne 0x7a68d8
        pc = 0x7a6807; continue;
      case 0x7a6807:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a6807: mov edx, dword ptr [esi + 0x39]
        R.m.w32(((R.edx + 0xd3) | 0) >>> 0, (R.esi >>> 0)); // 7a680a: mov dword ptr [edx + 0xd3], esi
        pc = 0x7a68d4; continue; // 7a6810: jmp 0x7a68d4
      case 0x7a6815:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7a6815: mov eax, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 7a6817: push eax
        R.push(0xa6bfcc); // 7a6818: push 0xa6bfcc
        R.push(0xde1f64); // 7a681d: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a6822: call 0x944c9f
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7a6827: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 7a682b: lea edx, [esp + 0x12c]
        R.push((R.ecx >>> 0)); // 7a6832: push ecx
        R.push((R.edx >>> 0)); // 7a6833: push edx
        R.push((R.ebx >>> 0)); // 7a6834: push ebx
        R.push((R.ebx >>> 0)); // 7a6835: push ebx
        R.push(0xa6bf9c); // 7a6836: push 0xa6bf9c
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 7a683b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7a6840: add esp, 0x20
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7a6843: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 7a6847: lea ecx, [esp + 0x120]
        R.push(0x36e); // 7a684e: push 0x36e
        R.push((R.eax >>> 0)); // 7a6853: push eax
        R.push((R.ecx >>> 0)); // 7a6854: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a6855: call 0x90d130
        R.push((R.eax >>> 0)); // 7a685a: push eax
        R.push(0x9870e8); // 7a685b: push 0x9870e8
        R.push(0xae24d0); // 7a6860: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a6865: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7a686a: push ebx
        R.push(0xae24d0); // 7a686b: push 0xae24d0
        R.push(0x9870e0); // 7a6870: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a6875: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a687a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7a687d: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 7a6883: pop edi
        R.esi = (R.pop()) | 0; // 7a6884: pop esi
        R.ebp = (R.pop()) | 0; // 7a6885: pop ebp
        R.ebx = (R.pop()) | 0; // 7a6886: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7a6887: add esp, 0x210
        return R.ret(0); // 7a688d: ret 
      case 0x7a688e:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a688e: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a6891: mov ecx, dword ptr [esi + 0x39]
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6894: movsx edx, word ptr [eax + 0xb]
        R.eax = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6898: movsx eax, word ptr [ecx + 0x80]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a689f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a68a3: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a68a7: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a68ab: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 7a68af: fmul qword ptr [0x969040]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 7a68b5: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a68b7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a68b9: test ah, 0x41
        if (!R.zf) { pc = 0x7a68d8; continue; } // 7a68bc: jne 0x7a68d8
        pc = 0x7a68be; continue;
      case 0x7a68be:
        R.push((R.ecx >>> 0)); // 7a68be: push ecx
        R.call(0x53cb80, { n: 1, thisEcx: false, calleeClean: false }); // 7a68bf: call 0x53cb80
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a68c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a68c7: test eax, eax
        if (!R.zf) { pc = 0x7a68d8; continue; } // 7a68c9: jne 0x7a68d8
        pc = 0x7a68cb; continue;
      case 0x7a68cb:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a68cb: mov ecx, dword ptr [esi + 0x39]
        R.m.w32(((R.ecx + 0xd3) | 0) >>> 0, (R.esi >>> 0)); // 7a68ce: mov dword ptr [ecx + 0xd3], esi
        pc = 0x7a68d4; continue;
      case 0x7a68d4:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xd); // 7a68d4: mov byte ptr [esi + 0x3d], 0xd
        pc = 0x7a68d8; continue;
      case 0x7a68d8:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a68d8: mov edx, dword ptr [esi + 0x61]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a68db: mov bp, word ptr [edx + 0xb]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1d4c, 16); // 7a68df: cmp bp, 0x1d4c
        if (R.cLE) { pc = 0x7a6a80; continue; } // 7a68e4: jle 0x7a6a80
        pc = 0x7a68ea; continue;
      case 0x7a68ea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a68ea: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a68ec: mov al, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a68ef: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a68f3: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a68f7: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a68fd: call 0x945ff0
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a6902: movsx ecx, bp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6905: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6909: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a690d: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6911: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6913: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6915: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6917: test ah, 0x41
        if (!R.zf) { pc = 0x7a6920; continue; } // 7a691a: jne 0x7a6920
        pc = 0x7a691c; continue;
      case 0x7a691c:
        R.fpush(R.st[1]); // 7a691c: fld st(1)
        pc = 0x7a6922; continue; // 7a691e: jmp 0x7a6922
      case 0x7a6920:
        R.fpush(R.st[0]); // 7a6920: fld st(0)
        pc = 0x7a6922; continue;
      case 0x7a6922:
        R.st[0] = R.st[0] * 0.9; // 7a6922: fmul qword ptr [0x9689d8]
        R.fcom(R.st[0], 7500.0); R.fpop(); // 7a6928: fcomp qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a692e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6930: test ah, 1
        if (R.zf) { pc = 0x7a6950; continue; } // 7a6933: je 0x7a6950
        pc = 0x7a6935; continue;
      case 0x7a6935:
        R.fpush(R.st[1]); // 7a6935: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6937: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6939: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a693b: test ah, 0x41
        R.fpop(); // 7a693e: fstp st(0)
        if (R.zf) { pc = 0x7a6948; continue; } // 7a6940: je 0x7a6948
        pc = 0x7a6942; continue;
      case 0x7a6942:
        R.fpop(); // 7a6942: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6944: fld qword ptr [esp + 0x10]
        pc = 0x7a6948; continue;
      case 0x7a6948:
        R.st[0] = R.st[0] * 0.9; // 7a6948: fmul qword ptr [0x9689d8]
        pc = 0x7a695a; continue; // 7a694e: jmp 0x7a695a
      case 0x7a6950:
        R.fpop(); // 7a6950: fstp st(0)
        R.fpop(); // 7a6952: fstp st(0)
        R.fpush(7500.0); // 7a6954: fld qword ptr [0x9690b8]
        pc = 0x7a695a; continue;
      case 0x7a695a:
        R.ftol(); // 7a695a: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a695f: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6962: mov word ptr [edx + 0xa], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a6966: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6968: mov al, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a696b: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a696f: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6973: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6979: call 0x945ff0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a697e: mov ecx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6981: movsx edx, word ptr [ecx + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6985: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6989: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a698d: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6991: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6993: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6995: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6997: test ah, 0x41
        if (!R.zf) { pc = 0x7a69a0; continue; } // 7a699a: jne 0x7a69a0
        pc = 0x7a699c; continue;
      case 0x7a699c:
        R.fpush(R.st[1]); // 7a699c: fld st(1)
        pc = 0x7a69a2; continue; // 7a699e: jmp 0x7a69a2
      case 0x7a69a0:
        R.fpush(R.st[0]); // 7a69a0: fld st(0)
        pc = 0x7a69a2; continue;
      case 0x7a69a2:
        R.st[0] = R.st[0] * 0.9; // 7a69a2: fmul qword ptr [0x9689d8]
        R.fcom(R.st[0], 7500.0); R.fpop(); // 7a69a8: fcomp qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a69ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a69b0: test ah, 1
        if (R.zf) { pc = 0x7a69d0; continue; } // 7a69b3: je 0x7a69d0
        pc = 0x7a69b5; continue;
      case 0x7a69b5:
        R.fpush(R.st[1]); // 7a69b5: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a69b7: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a69b9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a69bb: test ah, 0x41
        R.fpop(); // 7a69be: fstp st(0)
        if (R.zf) { pc = 0x7a69c8; continue; } // 7a69c0: je 0x7a69c8
        pc = 0x7a69c2; continue;
      case 0x7a69c2:
        R.fpop(); // 7a69c2: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a69c4: fld qword ptr [esp + 0x10]
        pc = 0x7a69c8; continue;
      case 0x7a69c8:
        R.st[0] = R.st[0] * 0.9; // 7a69c8: fmul qword ptr [0x9689d8]
        pc = 0x7a69da; continue; // 7a69ce: jmp 0x7a69da
      case 0x7a69d0:
        R.fpop(); // 7a69d0: fstp st(0)
        R.fpop(); // 7a69d2: fstp st(0)
        R.fpush(7500.0); // 7a69d4: fld qword ptr [0x9690b8]
        pc = 0x7a69da; continue;
      case 0x7a69da:
        R.ftol(); // 7a69da: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a69df: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a69e2: xor edx, edx
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a69e4: mov word ptr [ecx + 8], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a69e8: mov dl, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a69eb: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a69ef: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a69f3: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a69f9: call 0x945ff0
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a69fe: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6a01: movsx ecx, word ptr [eax + 0xd]
        R.st[0] = R.st[0] * 0.75; // 7a6a05: fmul qword ptr [0x969040]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6a0b: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6a0f: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6a13: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6a17: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6a19: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6a1b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6a1d: test ah, 0x41
        if (!R.zf) { pc = 0x7a6a26; continue; } // 7a6a20: jne 0x7a6a26
        pc = 0x7a6a22; continue;
      case 0x7a6a22:
        R.fpush(R.st[1]); // 7a6a22: fld st(1)
        pc = 0x7a6a28; continue; // 7a6a24: jmp 0x7a6a28
      case 0x7a6a26:
        R.fpush(R.st[0]); // 7a6a26: fld st(0)
        pc = 0x7a6a28; continue;
      case 0x7a6a28:
        R.st[0] = R.st[0] * 0.9; // 7a6a28: fmul qword ptr [0x9689d8]
        R.fcom(R.st[0], 7500.0); R.fpop(); // 7a6a2e: fcomp qword ptr [0x9690b8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6a34: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6a36: test ah, 1
        if (R.zf) { pc = 0x7a6a65; continue; } // 7a6a39: je 0x7a6a65
        pc = 0x7a6a3b; continue;
      case 0x7a6a3b:
        R.fpush(R.st[1]); // 7a6a3b: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6a3d: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6a3f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6a41: test ah, 0x41
        R.fpop(); // 7a6a44: fstp st(0)
        if (R.zf) { pc = 0x7a6a4e; continue; } // 7a6a46: je 0x7a6a4e
        pc = 0x7a6a48; continue;
      case 0x7a6a48:
        R.fpop(); // 7a6a48: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6a4a: fld qword ptr [esp + 0x10]
        pc = 0x7a6a4e; continue;
      case 0x7a6a4e:
        R.st[0] = R.st[0] * 0.9; // 7a6a4e: fmul qword ptr [0x9689d8]
        R.ftol(); // 7a6a54: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6a59: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6a5c: mov word ptr [edx + 0xc], ax
        pc = 0x7a6dee; continue; // 7a6a60: jmp 0x7a6dee
      case 0x7a6a65:
        R.fpop(); // 7a6a65: fstp st(0)
        R.fpop(); // 7a6a67: fstp st(0)
        R.fpush(7500.0); // 7a6a69: fld qword ptr [0x9690b8]
        R.ftol(); // 7a6a6f: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6a74: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6a77: mov word ptr [edx + 0xc], ax
        pc = 0x7a6dee; continue; // 7a6a7b: jmp 0x7a6dee
      case 0x7a6a80:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7a6a80: movsx eax, byte ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 7a6a84: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6a85: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a6a8a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6a8d: test eax, eax
        if (R.zf) { pc = 0x7a6c21; continue; } // 7a6a8f: je 0x7a6c21
        pc = 0x7a6a95; continue;
      case 0x7a6a95:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a6a95: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6a97: mov cl, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6a9a: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6a9e: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6aa2: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6aa8: call 0x945ff0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6aad: mov edx, dword ptr [esi + 0x61]
        R.eax = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6ab0: movsx eax, word ptr [edx + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a6ab4: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6ab8: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6abc: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6ac0: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6ac2: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6ac4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6ac6: test ah, 0x41
        if (!R.zf) { pc = 0x7a6acf; continue; } // 7a6ac9: jne 0x7a6acf
        pc = 0x7a6acb; continue;
      case 0x7a6acb:
        R.fpush(R.st[1]); // 7a6acb: fld st(1)
        pc = 0x7a6ad1; continue; // 7a6acd: jmp 0x7a6ad1
      case 0x7a6acf:
        R.fpush(R.st[0]); // 7a6acf: fld st(0)
        pc = 0x7a6ad1; continue;
      case 0x7a6ad1:
        R.st[0] = R.st[0] * 0.75; // 7a6ad1: fmul qword ptr [0x969040]
        R.fcom(R.st[0], 6000.0); R.fpop(); // 7a6ad7: fcomp qword ptr [0x96d300]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6add: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6adf: test ah, 1
        if (R.zf) { pc = 0x7a6aff; continue; } // 7a6ae2: je 0x7a6aff
        pc = 0x7a6ae4; continue;
      case 0x7a6ae4:
        R.fpush(R.st[1]); // 7a6ae4: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6ae6: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6ae8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6aea: test ah, 0x41
        R.fpop(); // 7a6aed: fstp st(0)
        if (R.zf) { pc = 0x7a6af7; continue; } // 7a6aef: je 0x7a6af7
        pc = 0x7a6af1; continue;
      case 0x7a6af1:
        R.fpop(); // 7a6af1: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6af3: fld qword ptr [esp + 0x10]
        pc = 0x7a6af7; continue;
      case 0x7a6af7:
        R.st[0] = R.st[0] * 0.75; // 7a6af7: fmul qword ptr [0x969040]
        pc = 0x7a6b09; continue; // 7a6afd: jmp 0x7a6b09
      case 0x7a6aff:
        R.fpop(); // 7a6aff: fstp st(0)
        R.fpop(); // 7a6b01: fstp st(0)
        R.fpush(6000.0); // 7a6b03: fld qword ptr [0x96d300]
        pc = 0x7a6b09; continue;
      case 0x7a6b09:
        R.ftol(); // 7a6b09: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6b0e: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a6b11: xor edx, edx
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6b13: mov word ptr [ecx + 0xa], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6b17: mov dl, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6b1a: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6b1e: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6b22: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6b28: call 0x945ff0
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6b2d: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6b30: movsx ecx, word ptr [eax + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6b34: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6b38: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6b3c: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6b40: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6b42: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6b44: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6b46: test ah, 0x41
        if (!R.zf) { pc = 0x7a6b4f; continue; } // 7a6b49: jne 0x7a6b4f
        pc = 0x7a6b4b; continue;
      case 0x7a6b4b:
        R.fpush(R.st[1]); // 7a6b4b: fld st(1)
        pc = 0x7a6b51; continue; // 7a6b4d: jmp 0x7a6b51
      case 0x7a6b4f:
        R.fpush(R.st[0]); // 7a6b4f: fld st(0)
        pc = 0x7a6b51; continue;
      case 0x7a6b51:
        R.st[0] = R.st[0] * 0.75; // 7a6b51: fmul qword ptr [0x969040]
        R.fcom(R.st[0], 6000.0); R.fpop(); // 7a6b57: fcomp qword ptr [0x96d300]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6b5d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6b5f: test ah, 1
        if (R.zf) { pc = 0x7a6b7f; continue; } // 7a6b62: je 0x7a6b7f
        pc = 0x7a6b64; continue;
      case 0x7a6b64:
        R.fpush(R.st[1]); // 7a6b64: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6b66: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6b68: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6b6a: test ah, 0x41
        R.fpop(); // 7a6b6d: fstp st(0)
        if (R.zf) { pc = 0x7a6b77; continue; } // 7a6b6f: je 0x7a6b77
        pc = 0x7a6b71; continue;
      case 0x7a6b71:
        R.fpop(); // 7a6b71: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6b73: fld qword ptr [esp + 0x10]
        pc = 0x7a6b77; continue;
      case 0x7a6b77:
        R.st[0] = R.st[0] * 0.75; // 7a6b77: fmul qword ptr [0x969040]
        pc = 0x7a6b89; continue; // 7a6b7d: jmp 0x7a6b89
      case 0x7a6b7f:
        R.fpop(); // 7a6b7f: fstp st(0)
        R.fpop(); // 7a6b81: fstp st(0)
        R.fpush(6000.0); // 7a6b83: fld qword ptr [0x96d300]
        pc = 0x7a6b89; continue;
      case 0x7a6b89:
        R.ftol(); // 7a6b89: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6b8e: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6b91: mov word ptr [edx + 8], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a6b95: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6b97: mov al, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a6b9a: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6b9e: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6ba2: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6ba8: call 0x945ff0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6bad: mov ecx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6bb0: movsx edx, word ptr [ecx + 0xd]
        R.st[0] = R.st[0] * 0.75; // 7a6bb4: fmul qword ptr [0x969040]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6bba: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6bbe: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6bc2: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6bc6: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6bc8: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6bca: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6bcc: test ah, 0x41
        if (!R.zf) { pc = 0x7a6bd5; continue; } // 7a6bcf: jne 0x7a6bd5
        pc = 0x7a6bd1; continue;
      case 0x7a6bd1:
        R.fpush(R.st[1]); // 7a6bd1: fld st(1)
        pc = 0x7a6bd7; continue; // 7a6bd3: jmp 0x7a6bd7
      case 0x7a6bd5:
        R.fpush(R.st[0]); // 7a6bd5: fld st(0)
        pc = 0x7a6bd7; continue;
      case 0x7a6bd7:
        R.st[0] = R.st[0] * 0.75; // 7a6bd7: fmul qword ptr [0x969040]
        R.fcom(R.st[0], 6000.0); R.fpop(); // 7a6bdd: fcomp qword ptr [0x96d300]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6be3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6be5: test ah, 1
        if (R.zf) { pc = 0x7a6c0d; continue; } // 7a6be8: je 0x7a6c0d
        pc = 0x7a6bea; continue;
      case 0x7a6bea:
        R.fpush(R.st[1]); // 7a6bea: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6bec: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6bee: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6bf0: test ah, 0x41
        R.fpop(); // 7a6bf3: fstp st(0)
        if (R.zf) { pc = 0x7a6bfd; continue; } // 7a6bf5: je 0x7a6bfd
        pc = 0x7a6bf7; continue;
      case 0x7a6bf7:
        R.fpop(); // 7a6bf7: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6bf9: fld qword ptr [esp + 0x10]
        pc = 0x7a6bfd; continue;
      case 0x7a6bfd:
        R.st[0] = R.st[0] * 0.75; // 7a6bfd: fmul qword ptr [0x969040]
        R.ftol(); // 7a6c03: call 0x945640
        pc = 0x7a6de7; continue; // 7a6c08: jmp 0x7a6de7
      case 0x7a6c0d:
        R.fpop(); // 7a6c0d: fstp st(0)
        R.fpop(); // 7a6c0f: fstp st(0)
        R.fpush(6000.0); // 7a6c11: fld qword ptr [0x96d300]
        R.ftol(); // 7a6c17: call 0x945640
        pc = 0x7a6de7; continue; // 7a6c1c: jmp 0x7a6de7
      case 0x7a6c21:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a6c21: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6c23: mov dl, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6c26: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6c2a: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6c2e: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6c34: call 0x945ff0
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6c39: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6c3c: movsx ecx, word ptr [eax + 0xb]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6c40: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6c44: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6c48: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6c4c: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6c4e: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6c50: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6c52: test ah, 0x41
        if (!R.zf) { pc = 0x7a6c5b; continue; } // 7a6c55: jne 0x7a6c5b
        pc = 0x7a6c57; continue;
      case 0x7a6c57:
        R.fpush(R.st[1]); // 7a6c57: fld st(1)
        pc = 0x7a6c5d; continue; // 7a6c59: jmp 0x7a6c5d
      case 0x7a6c5b:
        R.fpush(R.st[0]); // 7a6c5b: fld st(0)
        pc = 0x7a6c5d; continue;
      case 0x7a6c5d:
        R.st[0] = R.st[0] * 0.5; // 7a6c5d: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 4500.0); R.fpop(); // 7a6c63: fcomp qword ptr [0x96e288]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6c69: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6c6b: test ah, 1
        if (R.zf) { pc = 0x7a6c8b; continue; } // 7a6c6e: je 0x7a6c8b
        pc = 0x7a6c70; continue;
      case 0x7a6c70:
        R.fpush(R.st[1]); // 7a6c70: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6c72: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6c74: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6c76: test ah, 0x41
        R.fpop(); // 7a6c79: fstp st(0)
        if (R.zf) { pc = 0x7a6c83; continue; } // 7a6c7b: je 0x7a6c83
        pc = 0x7a6c7d; continue;
      case 0x7a6c7d:
        R.fpop(); // 7a6c7d: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6c7f: fld qword ptr [esp + 0x10]
        pc = 0x7a6c83; continue;
      case 0x7a6c83:
        R.st[0] = R.st[0] * 0.5; // 7a6c83: fmul qword ptr [0x968968]
        pc = 0x7a6c95; continue; // 7a6c89: jmp 0x7a6c95
      case 0x7a6c8b:
        R.fpop(); // 7a6c8b: fstp st(0)
        R.fpop(); // 7a6c8d: fstp st(0)
        R.fpush(4500.0); // 7a6c8f: fld qword ptr [0x96e288]
        pc = 0x7a6c95; continue;
      case 0x7a6c95:
        R.ftol(); // 7a6c95: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6c9a: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6c9d: mov word ptr [edx + 0xa], ax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a6ca1: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6ca3: mov al, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a6ca6: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6caa: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6cae: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6cb4: call 0x945ff0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6cb9: mov ecx, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6cbc: movsx edx, word ptr [ecx + 9]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6cc0: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6cc4: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6cc8: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6ccc: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6cce: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6cd0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6cd2: test ah, 0x41
        if (!R.zf) { pc = 0x7a6cdb; continue; } // 7a6cd5: jne 0x7a6cdb
        pc = 0x7a6cd7; continue;
      case 0x7a6cd7:
        R.fpush(R.st[1]); // 7a6cd7: fld st(1)
        pc = 0x7a6cdd; continue; // 7a6cd9: jmp 0x7a6cdd
      case 0x7a6cdb:
        R.fpush(R.st[0]); // 7a6cdb: fld st(0)
        pc = 0x7a6cdd; continue;
      case 0x7a6cdd:
        R.st[0] = R.st[0] * 0.5; // 7a6cdd: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 4500.0); R.fpop(); // 7a6ce3: fcomp qword ptr [0x96e288]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6ce9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6ceb: test ah, 1
        if (R.zf) { pc = 0x7a6d0b; continue; } // 7a6cee: je 0x7a6d0b
        pc = 0x7a6cf0; continue;
      case 0x7a6cf0:
        R.fpush(R.st[1]); // 7a6cf0: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6cf2: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6cf4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6cf6: test ah, 0x41
        R.fpop(); // 7a6cf9: fstp st(0)
        if (R.zf) { pc = 0x7a6d03; continue; } // 7a6cfb: je 0x7a6d03
        pc = 0x7a6cfd; continue;
      case 0x7a6cfd:
        R.fpop(); // 7a6cfd: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6cff: fld qword ptr [esp + 0x10]
        pc = 0x7a6d03; continue;
      case 0x7a6d03:
        R.st[0] = R.st[0] * 0.5; // 7a6d03: fmul qword ptr [0x968968]
        pc = 0x7a6d15; continue; // 7a6d09: jmp 0x7a6d15
      case 0x7a6d0b:
        R.fpop(); // 7a6d0b: fstp st(0)
        R.fpop(); // 7a6d0d: fstp st(0)
        R.fpush(4500.0); // 7a6d0f: fld qword ptr [0x96e288]
        pc = 0x7a6d15; continue;
      case 0x7a6d15:
        R.ftol(); // 7a6d15: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6d1a: mov ecx, dword ptr [esi + 0x69]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a6d1d: xor edx, edx
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6d1f: mov word ptr [ecx + 8], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a6d23: mov dl, byte ptr [esi + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a6d26: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6d2a: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 7a6d2e: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7a6d34: call 0x945ff0
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a6d39: mov eax, dword ptr [esi + 0x61]
        R.ecx = (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a6d3c: movsx ecx, word ptr [eax + 0xd]
        R.st[0] = R.st[0] * 0.75; // 7a6d40: fmul qword ptr [0x969040]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a6d46: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7a6d4a: fild dword ptr [esp + 0x10]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 7a6d4e: fst qword ptr [esp + 0x10]
        R.fpush(R.st[1]); // 7a6d52: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6d54: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6d56: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6d58: test ah, 0x41
        if (!R.zf) { pc = 0x7a6d61; continue; } // 7a6d5b: jne 0x7a6d61
        pc = 0x7a6d5d; continue;
      case 0x7a6d5d:
        R.fpush(R.st[1]); // 7a6d5d: fld st(1)
        pc = 0x7a6d63; continue; // 7a6d5f: jmp 0x7a6d63
      case 0x7a6d61:
        R.fpush(R.st[0]); // 7a6d61: fld st(0)
        pc = 0x7a6d63; continue;
      case 0x7a6d63:
        R.st[0] = R.st[0] * 0.5; // 7a6d63: fmul qword ptr [0x968968]
        R.fcom(R.st[0], 4500.0); R.fpop(); // 7a6d69: fcomp qword ptr [0x96e288]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6d6f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7a6d71: test ah, 1
        if (R.zf) { pc = 0x7a6d9d; continue; } // 7a6d74: je 0x7a6d9d
        pc = 0x7a6d76; continue;
      case 0x7a6d76:
        R.fpush(R.st[1]); // 7a6d76: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 7a6d78: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7a6d7a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7a6d7c: test ah, 0x41
        R.fpop(); // 7a6d7f: fstp st(0)
        if (R.zf) { pc = 0x7a6d89; continue; } // 7a6d81: je 0x7a6d89
        pc = 0x7a6d83; continue;
      case 0x7a6d83:
        R.fpop(); // 7a6d83: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 7a6d85: fld qword ptr [esp + 0x10]
        pc = 0x7a6d89; continue;
      case 0x7a6d89:
        R.st[0] = R.st[0] * 0.5; // 7a6d89: fmul qword ptr [0x968968]
        R.ftol(); // 7a6d8f: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6d94: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6d97: mov word ptr [edx + 0xc], ax
        pc = 0x7a6dee; continue; // 7a6d9b: jmp 0x7a6dee
      case 0x7a6d9d:
        R.fpop(); // 7a6d9d: fstp st(0)
        R.fpop(); // 7a6d9f: fstp st(0)
        R.fpush(4500.0); // 7a6da1: fld qword ptr [0x96e288]
        R.ftol(); // 7a6da7: call 0x945640
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6dac: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6daf: mov word ptr [edx + 0xc], ax
        pc = 0x7a6dee; continue; // 7a6db3: jmp 0x7a6dee
      case 0x7a6db5:
        R.push(0x5dc); // 7a6db5: push 0x5dc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6dba: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6dbf: mov ecx, dword ptr [esi + 0x69]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a6dc2: inc eax
        R.push(0x5dc); // 7a6dc3: push 0x5dc
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6dc8: mov word ptr [ecx + 8], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6dcc: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6dd1: mov edx, dword ptr [esi + 0x69]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a6dd4: inc eax
        R.push(0x1f4); // 7a6dd5: push 0x1f4
        R.m.w16(((R.edx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6dda: mov word ptr [edx + 0xa], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6dde: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a6de3: add esp, 0xc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a6de6: inc eax
        pc = 0x7a6de7; continue;
      case 0x7a6de7:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7a6de7: mov ecx, dword ptr [esi + 0x69]
        R.m.w16(((R.ecx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6dea: mov word ptr [ecx + 0xc], ax
        pc = 0x7a6dee; continue;
      case 0x7a6dee:
        R.edx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 7a6dee: mov edx, dword ptr [edi + 0x1c]
        R.ecx = ((R.edi >>> 0)) | 0; // 7a6df1: mov ecx, edi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7a6df3: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 7a6df5: push eax
        R.call(0x7a82b0, { n: 1, thisEcx: true, calleeClean: true }); // 7a6df6: call 0x7a82b0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a6dfb: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a6dff: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a6e03: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7a6e04: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7a6e06: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x7a66de; continue; } // 7a6e0a: jl 0x7a66de
        pc = 0x7a6e10; continue;
      case 0x7a6e10:
        R.edi = (R.pop()) | 0; // 7a6e10: pop edi
        R.esi = (R.pop()) | 0; // 7a6e11: pop esi
        R.ebp = (R.pop()) | 0; // 7a6e12: pop ebp
        R.ebx = (R.pop()) | 0; // 7a6e13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7a6e14: add esp, 0x210
        return R.ret(0); // 7a6e1a: ret 
      default: throw new Error(`f_7a65d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
