// 0x4cc490 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cc810=1tc, 4cd230=2tc, 54a110=0t, 54c5b0=2tc, 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 85e410=0t, 8c1f80=1c, 8c2060=2c, 8c61e0=1tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cc490(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cc490;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cc490:
        R.push(0xffffffff); // 4cc490: push -1
        R.push(0x956d29); // 4cc492: push 0x956d29
        R.eax = (0) | 0; // 4cc497: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4cc49d: push eax
        /* fs */ // 4cc49e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x84, 32)) | 0; // 4cc4a5: sub esp, 0x84
        R.push((R.ebx >>> 0)); // 4cc4ab: push ebx
        R.push((R.ebp >>> 0)); // 4cc4ac: push ebp
        R.push((R.esi >>> 0)); // 4cc4ad: push esi
        R.push((R.edi >>> 0)); // 4cc4ae: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 4cc4af: mov esi, ecx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4cc4b1: lea eax, [esp + 0x1c]
        R.push(0xe); // 4cc4b5: push 0xe
        R.push((R.eax >>> 0)); // 4cc4b7: push eax
        R.ecx = (0xae2c90) | 0; // 4cc4b8: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 4cc4bd: mov dword ptr [esp + 0x18], esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cc4c1: call 0x54c5b0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 4cc4c6: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, 0x0); // 4cc4ca: mov dword ptr [esp + 0x9c], 0
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 4cc4d5: call 0x85e410
        R.ecx = (((R.esp + 0x75) | 0)) | 0; // 4cc4da: lea ecx, [esp + 0x75]
        R.m.w8(((R.esp + 0x9c) | 0) >>> 0, 0x1); // 4cc4de: mov byte ptr [esp + 0x9c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4cc4e6: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 4cc4eb: mov edi, dword ptr [esp + 0xa4]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cc4f2: mov edx, dword ptr [0xae2d0c]
        R.m.w8(((R.esp + 0x9c) | 0) >>> 0, 0x2); // 4cc4f8: mov byte ptr [esp + 0x9c], 2
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc500: mov ebp, dword ptr [edi]
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 4cc502: lea ecx, [ebp + ebp*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cc506: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 4cc509: sub ecx, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc50b: mov al, byte ptr [ecx + edx + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4cc50f: test al, al
        if (R.zf) { pc = 0x4cc554; continue; } // 4cc511: je 0x4cc554
        pc = 0x4cc513; continue;
      case 0x4cc513:
        R.eax = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 4cc513: mov eax, dword ptr [esi + 0x34]
        R.ebx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4cc516: mov ebx, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc519: test eax, eax
        if (R.zf) { pc = 0x4cc554; continue; } // 4cc51b: je 0x4cc554
        pc = 0x4cc51d; continue;
      case 0x4cc51d:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4cc51d: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4cc520: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 4cc523: mov ecx, dword ptr [esi + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cc526: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4cc52b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cc52d: test esi, esi
        if (R.zf) { pc = 0x4cc550; continue; } // 4cc52f: je 0x4cc550
        pc = 0x4cc531; continue;
      case 0x4cc531:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.ebp >>> 0), 32); // 4cc531: cmp dword ptr [esi], ebp
        if (!R.zf) { pc = 0x4cc53e; continue; } // 4cc533: jne 0x4cc53e
        pc = 0x4cc535; continue;
      case 0x4cc535:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cc535: cmp dword ptr [esi + 4], ebx
        if (R.zf) { pc = 0x4cc5ee; continue; } // 4cc538: je 0x4cc5ee
        pc = 0x4cc53e; continue;
      case 0x4cc53e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cc53e: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edx + 0x34) | 0) >>> 0)) | 0; // 4cc542: mov ecx, dword ptr [edx + 0x34]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4cc545: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 4cc54a: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cc54c: test esi, esi
        if (!R.zf) { pc = 0x4cc531; continue; } // 4cc54e: jne 0x4cc531
        pc = 0x4cc550; continue;
      case 0x4cc550:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cc550: mov esi, dword ptr [esp + 0x10]
        pc = 0x4cc554; continue;
      case 0x4cc554:
        R.push((R.edi >>> 0)); // 4cc554: push edi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4cc555: lea ecx, [esp + 0x28]
        R.call(0x4cc810, { n: 1, thisEcx: true, calleeClean: true }); // 4cc559: call 0x4cc810
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4cc55e: lea eax, [esp + 0x14]
        R.push(0xae2c90); // 4cc562: push 0xae2c90
        R.push((R.eax >>> 0)); // 4cc567: push eax
        R.ecx = (((R.esp + 0x7d) | 0)) | 0; // 4cc568: lea ecx, [esp + 0x7d]
        R.m.w8(((R.esp + 0x7c) | 0) >>> 0, 0x0); // 4cc56c: mov byte ptr [esp + 0x7c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc571: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc576: mov al, byte ptr [edi + 0x35]
        R.ecx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 4cc579: mov ecx, dword ptr [esp + 0xac]
        R.ebp = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 4cc580: mov ebp, dword ptr [esp + 0xa8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc587: mov dl, byte ptr [esp + 0xb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cc58e: and al, 0x3f
        R.m.w32(((R.esp + 0x81) | 0) >>> 0, (R.ecx >>> 0)); // 4cc590: mov dword ptr [esp + 0x81], ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 4cc597: cmp al, 6
        R.eax = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 4cc599: mov eax, dword ptr [esi + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4cc59c: setne cl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc59f: test eax, eax
        R.m.w32(((R.esp + 0x7d) | 0) >>> 0, (R.ebp >>> 0)); // 4cc5a1: mov dword ptr [esp + 0x7d], ebp
        R.m.w8(((R.esp + 0x85) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc5a5: mov byte ptr [esp + 0x85], dl
        R.m.w32(((R.esp + 0x87) | 0) >>> 0, 0xffffffff); // 4cc5ac: mov dword ptr [esp + 0x87], 0xffffffff
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc5b7: mov byte ptr [esp + 0x86], cl
        if (!R.zf) { pc = 0x4cc778; continue; } // 4cc5be: jne 0x4cc778
        pc = 0x4cc5c4; continue;
      case 0x4cc5c4:
        R.push(0xe); // 4cc5c4: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4cc5c6: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cc5cb: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4cc5ce: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc5d2: test eax, eax
        R.m.w8(((R.esp + 0x9c) | 0) >>> 0, 0x3); // 4cc5d4: mov byte ptr [esp + 0x9c], 3
        if (R.zf) { pc = 0x4cc76b; continue; } // 4cc5dc: je 0x4cc76b
        pc = 0x4cc5e2; continue;
      case 0x4cc5e2:
        R.ecx = ((R.eax >>> 0)) | 0; // 4cc5e2: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4cc5e4: call 0x68d020
        pc = 0x4cc76d; continue; // 4cc5e9: jmp 0x4cc76d
      case 0x4cc5ee:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cc5ee: test esi, esi
        if (R.zf) { pc = 0x4cc550; continue; } // 4cc5f0: je 0x4cc550
        pc = 0x4cc5f6; continue;
      case 0x4cc5f6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc5f6: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4cc5f8: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 4cc5fa: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4cc5fd: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4cc600: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4cc603: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 4cc606: mov eax, dword ptr [edi + 0xc]
        R.ecx = ((R.edi >>> 0)) | 0; // 4cc609: mov ecx, edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4cc60b: mov dword ptr [esi + 0xc], eax
        R.eax = (((R.esi + 0x10) | 0)) | 0; // 4cc60e: lea eax, [esi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4cc611: sub ecx, esi
        R.edx = (0x3) | 0; // 4cc613: mov edx, 3
        pc = 0x4cc618; continue;
      case 0x4cc618:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4cc618: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 4cc61b: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cc61d: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cc620: dec edx
        if (!R.zf) { pc = 0x4cc618; continue; } // 4cc621: jne 0x4cc618
        pc = 0x4cc623; continue;
      case 0x4cc623:
        R.ebp = (0xffffffe4) | 0; // 4cc623: mov ebp, 0xffffffe4
        R.eax = (((R.esi + 0x1c) | 0)) | 0; // 4cc628: lea eax, [esi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 4cc62b: sub ebp, esi
        pc = 0x4cc62d; continue;
      case 0x4cc62d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc62d: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc630: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cc632: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4cc633: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4cc636: cmp edx, 5
        if (R.cf) { pc = 0x4cc62d; continue; } // 4cc639: jb 0x4cc62d
        pc = 0x4cc63b; continue;
      case 0x4cc63b:
        R.eax = (R.m.u32(((R.edi + 0x21) | 0) >>> 0)) | 0; // 4cc63b: mov eax, dword ptr [edi + 0x21]
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4cc63e: lea ecx, [edi + 0x25]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4cc641: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 4cc645: push ecx
        R.push((R.edx >>> 0)); // 4cc646: push edx
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4cc647: lea ecx, [esi + 0x25]
        R.m.w32(((R.esi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4cc64a: mov dword ptr [esi + 0x21], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc64d: call 0x417c10
        R.eax = (((R.edi + 0x2d) | 0)) | 0; // 4cc652: lea eax, [edi + 0x2d]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4cc655: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4cc659: push eax
        R.push((R.ecx >>> 0)); // 4cc65a: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4cc65b: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc65e: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc663: mov cl, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc666: mov al, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cc669: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cc66c: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc66f: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cc671: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc674: xor cl, al
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc676: mov byte ptr [esi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc679: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cc67c: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cc67e: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc680: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cc682: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc684: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc686: mov byte ptr [esi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc689: mov cl, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc68c: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cc68e: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc690: xor al, cl
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc692: mov byte ptr [esi + 0x35], al
        R.edx = (R.m.u32(((R.edi + 0x36) | 0) >>> 0)) | 0; // 4cc695: mov edx, dword ptr [edi + 0x36]
        R.m.w32(((R.esi + 0x36) | 0) >>> 0, (R.edx >>> 0)); // 4cc698: mov dword ptr [esi + 0x36], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc69b: mov al, byte ptr [edi + 0x3a]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc69e: mov byte ptr [esi + 0x3a], al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cc6a1: mov cx, word ptr [edi + 0x3b]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4cc6a5: mov word ptr [esi + 0x3b], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6a9: mov dl, byte ptr [edi + 0x3d]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc6ac: mov byte ptr [esi + 0x3d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6af: mov al, byte ptr [edi + 0x3e]
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc6b2: mov byte ptr [esi + 0x3e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6b5: mov cl, byte ptr [edi + 0x3f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc6b8: mov byte ptr [esi + 0x3f], cl
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 4cc6bb: mov edx, dword ptr [edi + 0x40]
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 4cc6be: mov dword ptr [esi + 0x40], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6c1: mov al, byte ptr [edi + 0x44]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc6c4: mov byte ptr [esi + 0x44], al
        R.ecx = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 4cc6c7: mov ecx, dword ptr [edi + 0x45]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 4cc6ca: mov dword ptr [esi + 0x45], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6cd: mov dl, byte ptr [edi + 0x49]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cc6d0: mov byte ptr [esi + 0x49], dl
        R.eax = (R.m.u32(((R.edi + 0x4a) | 0) >>> 0)) | 0; // 4cc6d3: mov eax, dword ptr [edi + 0x4a]
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.eax >>> 0)); // 4cc6d6: mov dword ptr [esi + 0x4a], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6d9: mov cl, byte ptr [edi + 0x4e]
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc6dc: mov byte ptr [esi + 0x4e], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6df: mov cl, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6e2: mov dl, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cc6e5: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc6e7: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cc6e9: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc6eb: xor al, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc6ed: mov byte ptr [esi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc6f0: mov cl, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc6f3: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cc6f5: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cc6f7: xor al, cl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cc6f9: mov byte ptr [esi + 0x4f], al
        R.eax = (R.m.u32(((R.esp + 0xbc) | 0) >>> 0)) | 0; // 4cc6fc: mov eax, dword ptr [esp + 0xbc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc703: test eax, eax
        if (R.zf) { pc = 0x4cc70d; continue; } // 4cc705: je 0x4cc70d
        pc = 0x4cc707; continue;
      case 0x4cc707:
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x2); // 4cc707: mov byte ptr [esi + 0x50], 2
        pc = 0x4cc711; continue; // 4cc70b: jmp 0x4cc711
      case 0x4cc70d:
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x0); // 4cc70d: mov byte ptr [esi + 0x50], 0
        pc = 0x4cc711; continue;
      case 0x4cc711:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4cc711: lea edx, [esp + 0x14]
        R.push(0xae2c90); // 4cc715: push 0xae2c90
        R.push((R.edx >>> 0)); // 4cc71a: push edx
        R.ecx = (((R.esi + 0x51) | 0)) | 0; // 4cc71b: lea ecx, [esi + 0x51]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cc71e: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0xa8) | 0) >>> 0)) | 0; // 4cc723: mov ebp, dword ptr [esp + 0xa8]
        R.eax = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 4cc72a: mov eax, dword ptr [esp + 0xac]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc731: mov cl, byte ptr [esp + 0xb0]
        R.m.w32(((R.esi + 0x59) | 0) >>> 0, (R.ebp >>> 0)); // 4cc738: mov dword ptr [esi + 0x59], ebp
        R.m.w32(((R.esi + 0x5d) | 0) >>> 0, (R.eax >>> 0)); // 4cc73b: mov dword ptr [esi + 0x5d], eax
        R.m.w8(((R.esi + 0x61) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc73e: mov byte ptr [esi + 0x61], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc741: mov dl, byte ptr [edi + 0x35]
        R.m.w32(((R.esp + 0x87) | 0) >>> 0, 0xffffffff); // 4cc744: mov dword ptr [esp + 0x87], 0xffffffff
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cc74f: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 4cc752: cmp dl, 6
        if (!R.zf) { pc = 0x4cc761; continue; } // 4cc755: jne 0x4cc761
        pc = 0x4cc757; continue;
      case 0x4cc757:
        R.m.w8(((R.esi + 0x62) | 0) >>> 0, 0x0); // 4cc757: mov byte ptr [esi + 0x62], 0
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cc75b: mov esi, dword ptr [esp + 0x10]
        pc = 0x4cc7a3; continue; // 4cc75f: jmp 0x4cc7a3
      case 0x4cc761:
        R.m.w8(((R.esi + 0x62) | 0) >>> 0, 0x1); // 4cc761: mov byte ptr [esi + 0x62], 1
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cc765: mov esi, dword ptr [esp + 0x10]
        pc = 0x4cc7a3; continue; // 4cc769: jmp 0x4cc7a3
      case 0x4cc76b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cc76b: xor eax, eax
        pc = 0x4cc76d; continue;
      case 0x4cc76d:
        R.m.w8(((R.esp + 0x9c) | 0) >>> 0, 0x2); // 4cc76d: mov byte ptr [esp + 0x9c], 2
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 4cc775: mov dword ptr [esi + 0x34], eax
        pc = 0x4cc778; continue;
      case 0x4cc778:
        R.ecx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 4cc778: mov ecx, dword ptr [esi + 0x34]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 4cc77b: lea edx, [esp + 0x24]
        R.push(0x6f); // 4cc77f: push 0x6f
        R.push((R.edx >>> 0)); // 4cc781: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4cc782: call 0x68d0d0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc787: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cc789: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cc78f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cc792: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cc795: sub ecx, eax
        R.eax = (((R.ecx + R.edx + 0x8) | 0)) | 0; // 4cc797: lea eax, [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cc79b: mov cl, byte ptr [ecx + edx + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cc79f: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cc7a1: mov byte ptr [eax], cl
        pc = 0x4cc7a3; continue;
      case 0x4cc7a3:
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 4cc7a3: cmp ebp, -1
        if (R.zf) { pc = 0x4cc7d8; continue; } // 4cc7a6: je 0x4cc7d8
        pc = 0x4cc7a8; continue;
      case 0x4cc7a8:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cc7a8: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 4cc7ae: push ebp
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 4cc7af: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cc7b4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc7b6: mov ecx, dword ptr [edi]
        R.sub(R.m.u32(((R.eax + 0xc) | 0) >>> 0), (R.ecx >>> 0), 32); // 4cc7b8: cmp dword ptr [eax + 0xc], ecx
        if (!R.zf) { pc = 0x4cc7cb; continue; } // 4cc7bb: jne 0x4cc7cb
        pc = 0x4cc7bd; continue;
      case 0x4cc7bd:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cc7bd: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 4cc7c3: push ebp
        R.call(0x8c1f80, { n: 1, thisEcx: false, calleeClean: true }); // 4cc7c4: call 0x8c1f80
        pc = 0x4cc7d8; continue; // 4cc7c9: jmp 0x4cc7d8
      case 0x4cc7cb:
        R.push((R.ecx >>> 0)); // 4cc7cb: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cc7cc: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 4cc7d2: push ebp
        R.call(0x8c2060, { n: 2, thisEcx: false, calleeClean: true }); // 4cc7d3: call 0x8c2060
        pc = 0x4cc7d8; continue;
      case 0x4cc7d8:
        R.eax = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 4cc7d8: mov eax, dword ptr [esp + 0xb8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cc7df: test eax, eax
        if (R.zf) { pc = 0x4cc7ee; continue; } // 4cc7e1: je 0x4cc7ee
        pc = 0x4cc7e3; continue;
      case 0x4cc7e3:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cc7e3: mov ecx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 4cc7e5: push ebp
        R.push((R.ecx >>> 0)); // 4cc7e6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cc7e7: mov ecx, esi
        R.call(0x4cd230, { n: 2, thisEcx: true, calleeClean: true }); // 4cc7e9: call 0x4cd230
        pc = 0x4cc7ee; continue;
      case 0x4cc7ee:
        R.ecx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 4cc7ee: mov ecx, dword ptr [esp + 0x94]
        R.edi = (R.pop()) | 0; // 4cc7f5: pop edi
        R.esi = (R.pop()) | 0; // 4cc7f6: pop esi
        R.ebp = (R.pop()) | 0; // 4cc7f7: pop ebp
        R.ebx = (R.pop()) | 0; // 4cc7f8: pop ebx
        /* fs */ // 4cc7f9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x90, 32)) | 0; // 4cc800: add esp, 0x90
        return R.ret(7); // 4cc806: ret 0x1c
      default: throw new Error(`f_4cc490: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
