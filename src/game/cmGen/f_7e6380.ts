// 0x7e6380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b0700=1, 54a110=0t, 54a3f0=0t, 54c5b0=2tc, 54c8e0=2tc, 5aa680=2tc, 5ae6a0=3c, 5ae870=4tc, 68d020=0t, 68d040=48t, 68d1b0=0t, 7e6ba0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e6380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e6380;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e6380:
        R.push(0xffffffff); // 7e6380: push -1
        R.push(0x96078c); // 7e6382: push 0x96078c
        R.eax = (0) | 0; // 7e6387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e638d: push eax
        /* fs */ // 7e638e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xb4, 32)) | 0; // 7e6395: sub esp, 0xb4
        R.push((R.ebx >>> 0)); // 7e639b: push ebx
        R.push((R.ebp >>> 0)); // 7e639c: push ebp
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 7e639d: mov dword ptr [esp + 0x34], ecx
        R.push((R.esi >>> 0)); // 7e63a1: push esi
        R.push((R.edi >>> 0)); // 7e63a2: push edi
        R.ecx = (((R.esp + 0xa4) | 0)) | 0; // 7e63a3: lea ecx, [esp + 0xa4]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e63aa: call 0x68d020
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7e63af: xor ebx, ebx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e63b1: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 7e63b5: mov dword ptr [esp + 0xcc], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e63bc: call 0x68d020
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7e63c1: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, 0x1); // 7e63c5: mov byte ptr [esp + 0xcc], 1
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e63cd: call 0x68d020
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7e63d2: lea ecx, [esp + 0x24]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, 0x2); // 7e63d6: mov byte ptr [esp + 0xcc], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7e63de: call 0x54a110
        R.edi = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 7e63e3: mov edi, dword ptr [esp + 0xd4]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, 0x3); // 7e63ea: mov byte ptr [esp + 0xcc], 3
        R.ecx = ((R.edi >>> 0)) | 0; // 7e63f2: mov ecx, edi
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 7e63f4: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x4, 16); // 7e63f9: cmp ax, 4
        R.push(0x2); // 7e63fd: push 2
        if (!R.zf) { pc = 0x7e641d; continue; } // 7e63ff: jne 0x7e641d
        pc = 0x7e6401; continue;
      case 0x7e6401:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 7e6401: lea eax, [esp + 0x38]
        R.ecx = ((R.edi >>> 0)) | 0; // 7e6405: mov ecx, edi
        R.push((R.eax >>> 0)); // 7e6407: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7e6408: call 0x54c5b0
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7e640d: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 7e6411: push eax
        R.m.w8(((R.esp + 0xd0) | 0) >>> 0, 0x4); // 7e6412: mov byte ptr [esp + 0xd0], 4
        R.push((R.ecx >>> 0)); // 7e641a: push ecx
        pc = 0x7e643d; continue; // 7e641b: jmp 0x7e643d
      case 0x7e641d:
        R.edx = (((R.esp + 0xb8) | 0)) | 0; // 7e641d: lea edx, [esp + 0xb8]
        R.ecx = ((R.edi >>> 0)) | 0; // 7e6424: mov ecx, edi
        R.push((R.edx >>> 0)); // 7e6426: push edx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 7e6427: call 0x54c8e0
        R.push((R.eax >>> 0)); // 7e642c: push eax
        R.eax = (((R.esp + 0xc0) | 0)) | 0; // 7e642d: lea eax, [esp + 0xc0]
        R.m.w8(((R.esp + 0xd0) | 0) >>> 0, 0x5); // 7e6434: mov byte ptr [esp + 0xd0], 5
        R.push((R.eax >>> 0)); // 7e643c: push eax
        pc = 0x7e643d; continue;
      case 0x7e643d:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7e643d: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7e6441: call 0x417c10
        R.esi = (0xb63d60) | 0; // 7e6446: mov esi, 0xb63d60
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, 0x3); // 7e644b: mov byte ptr [esp + 0xcc], 3
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 7e6453: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x23); // 7e6457: mov dword ptr [esp + 0x34], 0x23
        pc = 0x7e645f; continue;
      case 0x7e645f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7e645f: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e6461: cmp eax, ebx
        if (R.zf) { pc = 0x7e66b4; continue; } // 7e6463: je 0x7e66b4
        pc = 0x7e6469; continue;
      case 0x7e6469:
        R.sub(R.m.u8(((R.eax + 0x11c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7e6469: cmp byte ptr [eax + 0x11c], bl
        if (R.zf) { pc = 0x7e66b4; continue; } // 7e646f: je 0x7e66b4
        pc = 0x7e6475; continue;
      case 0x7e6475:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e6475: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 7e6477: mov eax, dword ptr [0x9cf300]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7e647c: cmp ecx, eax
        if (R.zf) { pc = 0x7e66b4; continue; } // 7e647e: je 0x7e66b4
        pc = 0x7e6484; continue;
      case 0x7e6484:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e6484: mov byte ptr [esp + 0x20], bl
        pc = 0x7e6488; continue;
      case 0x7e6488:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6488: mov dl, byte ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7e648b: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e648f: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 7e6495: push edx
        R.push((R.eax >>> 0)); // 7e6496: push eax
        R.push((R.edi >>> 0)); // 7e6497: push edi
        R.call(0x5ae6a0, { n: 3, thisEcx: false, calleeClean: true }); // 7e6498: call 0x5ae6a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e649d: cmp eax, ebx
        if (R.zf) { pc = 0x7e64be; continue; } // 7e649f: je 0x7e64be
        pc = 0x7e64a1; continue;
      case 0x7e64a1:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e64a1: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7e64a3: mov dword ptr [esp + 0x10], ecx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7e64a7: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7e64aa: mov dword ptr [esp + 0x14], edx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7e64ae: mov ecx, dword ptr [eax + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7e64b1: mov dword ptr [esp + 0x18], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e64b5: mov dx, word ptr [eax + 0xc]
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e64b9: mov word ptr [esp + 0x1c], dx
        pc = 0x7e64be; continue;
      case 0x7e64be:
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 7e64be: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e64c2: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 7e64c6: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e64ca: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 7e64cf: mov ebp, eax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 7e64d1: cmp ebp, ebx
        if (R.zf) { pc = 0x7e6680; continue; } // 7e64d3: je 0x7e6680
        pc = 0x7e64d9; continue;
      case 0x7e64d9:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7e64d9: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7e64dc: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 7e64de: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 7e64df: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e64e4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e64e7: test eax, eax
        if (R.zf) { pc = 0x7e6662; continue; } // 7e64e9: je 0x7e6662
        pc = 0x7e64ef; continue;
      case 0x7e64ef:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7e64ef: mov ecx, dword ptr [esp + 0x3c]
        R.push(0x1); // 7e64f3: push 1
        R.push((R.ebp >>> 0)); // 7e64f5: push ebp
        R.call(0x7e6ba0, { n: 2, thisEcx: false, calleeClean: true }); // 7e64f6: call 0x7e6ba0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e64fb: test eax, eax
        if (R.zf) { pc = 0x7e6662; continue; } // 7e64fd: je 0x7e6662
        pc = 0x7e6503; continue;
      case 0x7e6503:
        R.ecx = (0x13) | 0; // 7e6503: mov ecx, 0x13
        R.esi = ((R.ebp >>> 0)) | 0; // 7e6508: mov esi, ebp
        R.edi = (((R.esp + 0x50) | 0)) | 0; // 7e650a: lea edi, [esp + 0x50]
        R.str('rep movsd'); // 7e650e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 7e6510: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 7e6512: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7e6513: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 7e6516: mov ecx, dword ptr [eax + 0x5d]
        R.eax = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 7e6519: mov eax, dword ptr [0x9cf4dc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7e651e: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7e6520: cmp edx, eax
        if (R.zf) { pc = 0x7e6542; continue; } // 7e6522: je 0x7e6542
        pc = 0x7e6524; continue;
      case 0x7e6524:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7e6524: mov eax, dword ptr [esp + 0x6c]
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 7e6528: mov edx, dword ptr [esp + 0x70]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.edx >>> 0)); // 7e652c: mov dword ptr [esp + 0x6c], edx
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 7e6530: mov dword ptr [esp + 0x70], eax
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7e6534: mov ecx, dword ptr [edx]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.ecx >>> 0)); // 7e6536: mov dword ptr [esp + 0x5c], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e653a: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 7e653c: mov dword ptr [esp + 0x60], eax
        pc = 0x7e6546; continue; // 7e6540: jmp 0x7e6546
      case 0x7e6542:
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7e6542: mov edx, dword ptr [esp + 0x6c]
        pc = 0x7e6546; continue;
      case 0x7e6546:
        R.eax = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e6546: mov eax, dword ptr [0x9cf684]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e654b: mov esi, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 7e654f: mov edi, dword ptr [esp + 0x26]
        R.m.w16(((R.esp + 0x9d) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x9d) | 0) >>> 0) & 0xfcff, 16)); // 7e6553: and word ptr [esp + 0x9d], 0xfcff
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e655d: lea ecx, [eax + eax*2]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 7e6560: mov dword ptr [esp + 0x50], eax
        R.m.w16(((R.esp + 0x7a) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7e6564: mov word ptr [esp + 0x7a], si
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7e6569: mov word ptr [esp + 0x78], di
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e656e: lea ecx, [ecx + ecx*8]
        R.m.w8(((R.esp + 0x90) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e6571: mov byte ptr [esp + 0x90], bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7e6578: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e657b: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e657d: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e6582: add ecx, eax
        R.m.w8(((R.esp + 0x91) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e6584: mov byte ptr [esp + 0x91], bl
        R.m.w8(((R.esp + 0x8b) | 0) >>> 0, 0xff); // 7e658b: mov byte ptr [esp + 0x8b], 0xff
        R.m.w8(((R.esp + 0x8a) | 0) >>> 0, 0x1); // 7e6593: mov byte ptr [esp + 0x8a], 1
        R.m.w8(((R.esp + 0x92) | 0) >>> 0, 0xff); // 7e659b: mov byte ptr [esp + 0x92], 0xff
        R.m.w16(((R.esp + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e65a3: mov word ptr [esp + 0x84], bx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0xffffffff); // 7e65ab: mov dword ptr [esp + 0x58], 0xffffffff
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 7e65b3: mov dword ptr [esp + 0x64], ecx
        R.m.w16(((R.esp + 0x82) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e65b7: mov word ptr [esp + 0x82], bx
        R.m.w16(((R.esp + 0x80) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e65bf: mov word ptr [esp + 0x80], bx
        R.eax = (R.m.u32(((R.edx + 0x6e) | 0) >>> 0)) | 0; // 7e65c7: mov eax, dword ptr [edx + 0x6e]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e65ca: cmp eax, ebx
        if (R.zf) { pc = 0x7e65ed; continue; } // 7e65cc: je 0x7e65ed
        pc = 0x7e65ce; continue;
      case 0x7e65ce:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e65ce: mov ecx, dword ptr [0xae2a58]
        R.push(0xffffffff); // 7e65d4: push -1
        R.push((R.edi >>> 0)); // 7e65d6: push edi
        R.push((R.esi >>> 0)); // 7e65d7: push esi
        R.push((R.eax >>> 0)); // 7e65d8: push eax
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 7e65d9: call 0x5ae870
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7e65de: mov edx, dword ptr [esp + 0x6c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e65e2: test eax, eax
        if (!R.zf) { pc = 0x7e65ed; continue; } // 7e65e4: jne 0x7e65ed
        pc = 0x7e65e6; continue;
      case 0x7e65e6:
        R.eax = (R.m.u32(((R.edx + 0x6e) | 0) >>> 0)) | 0; // 7e65e6: mov eax, dword ptr [edx + 0x6e]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e65e9: cmp eax, ebx
        if (!R.zf) { pc = 0x7e661b; continue; } // 7e65eb: jne 0x7e661b
        pc = 0x7e65ed; continue;
      case 0x7e65ed:
        R.edx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 7e65ed: mov edx, dword ptr [edx + 0x69]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 7e65f0: cmp edx, ebx
        if (R.zf) { pc = 0x7e6662; continue; } // 7e65f2: je 0x7e6662
        pc = 0x7e65f4; continue;
      case 0x7e65f4:
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 7e65f4: mov eax, dword ptr [esp + 0x78]
        R.ecx = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 7e65f8: mov ecx, dword ptr [esp + 0x7a]
        R.push(0xffffffff); // 7e65fc: push -1
        R.push((R.eax >>> 0)); // 7e65fe: push eax
        R.push((R.ecx >>> 0)); // 7e65ff: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6600: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 7e6606: push edx
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 7e6607: call 0x5ae870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e660c: test eax, eax
        if (!R.zf) { pc = 0x7e6662; continue; } // 7e660e: jne 0x7e6662
        pc = 0x7e6610; continue;
      case 0x7e6610:
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7e6610: mov edx, dword ptr [esp + 0x6c]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 7e6614: mov eax, dword ptr [edx + 0x69]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e6617: cmp eax, ebx
        if (R.zf) { pc = 0x7e6662; continue; } // 7e6619: je 0x7e6662
        pc = 0x7e661b; continue;
      case 0x7e661b:
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 7e661b: mov dword ptr [esp + 0x68], eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e661f: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 7e6621: mov dword ptr [esp + 0x54], eax
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7e6625: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x5d) | 0) >>> 0)) | 0; // 7e6628: mov eax, dword ptr [ecx + 0x5d]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e662b: cmp eax, ebx
        if (R.zf) { pc = 0x7e6650; continue; } // 7e662d: je 0x7e6650
        pc = 0x7e662f; continue;
      case 0x7e662f:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e662f: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 7e6631: mov eax, dword ptr [0x9cf244]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7e6636: cmp edx, eax
        if (!R.zf) { pc = 0x7e6650; continue; } // 7e6638: jne 0x7e6650
        pc = 0x7e663a; continue;
      case 0x7e663a:
        R.eax = (R.m.u32(((R.esp + 0x9d) | 0) >>> 0)) | 0; // 7e663a: mov eax, dword ptr [esp + 0x9d]
        R.eax = (R.logic((R.eax >>> 0) & 0xff44, 32)) | 0; // 7e6641: and eax, 0xff44
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x44, 8)) & 0xff) << 0)) | 0; // 7e6646: or al, 0x44
        R.m.w16(((R.esp + 0x9d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e6648: mov word ptr [esp + 0x9d], ax
        pc = 0x7e6650; continue;
      case 0x7e6650:
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 7e6650: lea ecx, [esp + 0x50]
        R.push(0x1); // 7e6654: push 1
        R.push((R.ecx >>> 0)); // 7e6656: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6657: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 7e665d: call 0x5aa680
        pc = 0x7e6662; continue;
      case 0x7e6662:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e6662: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e6666: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 7e666b: mov ebp, eax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 7e666d: cmp ebp, ebx
        if (!R.zf) { pc = 0x7e64d9; continue; } // 7e666f: jne 0x7e64d9
        pc = 0x7e6675; continue;
      case 0x7e6675:
        R.edi = (R.m.u32(((R.esp + 0xd4) | 0) >>> 0)) | 0; // 7e6675: mov edi, dword ptr [esp + 0xd4]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7e667c: mov esi, dword ptr [esp + 0x2c]
        pc = 0x7e6680; continue;
      case 0x7e6680:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7e6680: mov eax, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7e6684: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7e6688: mov ecx, dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7e668c: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6690: mov al, byte ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7e6694: mov dword ptr [esp + 0x10], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e6698: mov dx, word ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e669d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7e669f: cmp al, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7e66a1: mov dword ptr [esp + 0x18], ecx
        R.m.w16(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e66a5: mov word ptr [esp + 0x1c], dx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e66aa: mov byte ptr [esp + 0x20], al
        if (R.cLE) { pc = 0x7e6488; continue; } // 7e66ae: jle 0x7e6488
        pc = 0x7e66b4; continue;
      case 0x7e66b4:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7e66b4: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.add((R.esi >>> 0), 0x48, 32)) | 0; // 7e66b8: add esi, 0x48
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7e66bb: dec eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 7e66bc: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7e66c0: mov dword ptr [esp + 0x34], eax
        if (!R.zf) { pc = 0x7e645f; continue; } // 7e66c4: jne 0x7e645f
        pc = 0x7e66ca; continue;
      case 0x7e66ca:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7e66ca: lea ecx, [esp + 0x40]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, 0x1); // 7e66ce: mov byte ptr [esp + 0xcc], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7e66d6: call 0x68d040
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7e66db: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0xcc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e66df: mov byte ptr [esp + 0xcc], bl
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7e66e6: call 0x68d040
        R.ecx = (((R.esp + 0xa4) | 0)) | 0; // 7e66eb: lea ecx, [esp + 0xa4]
        R.m.w32(((R.esp + 0xcc) | 0) >>> 0, 0xffffffff); // 7e66f2: mov dword ptr [esp + 0xcc], 0xffffffff
        R.call(0x68d040, { n: 48, thisEcx: true, calleeClean: false }); // 7e66fd: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0xc4) | 0) >>> 0)) | 0; // 7e6702: mov ecx, dword ptr [esp + 0xc4]
        R.edi = (R.pop()) | 0; // 7e6709: pop edi
        R.esi = (R.pop()) | 0; // 7e670a: pop esi
        R.ebp = (R.pop()) | 0; // 7e670b: pop ebp
        R.ebx = (R.pop()) | 0; // 7e670c: pop ebx
        /* fs */ // 7e670d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xc0, 32)) | 0; // 7e6714: add esp, 0xc0
        return R.ret(1); // 7e671a: ret 4
      default: throw new Error(`f_7e6380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
