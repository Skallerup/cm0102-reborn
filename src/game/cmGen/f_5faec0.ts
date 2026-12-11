// 0x5faec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 786640=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5faec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5faec0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5faec0:
        R.eax = (0) | 0; // 5faec0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5faec6: push -1
        R.push(0x95afa6); // 5faec8: push 0x95afa6
        R.push((R.eax >>> 0)); // 5faecd: push eax
        /* fs */ // 5faece: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1c0, 32)) | 0; // 5faed5: sub esp, 0x1c0
        R.push((R.esi >>> 0)); // 5faedb: push esi
        R.push((R.edi >>> 0)); // 5faedc: push edi
        R.edi = (R.m.u32(((R.esp + 0x1d8) | 0) >>> 0)) | 0; // 5faedd: mov edi, dword ptr [esp + 0x1d8]
        R.ecx = ((R.edi >>> 0)) | 0; // 5faee4: mov ecx, edi
        R.eax = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 5faee6: mov eax, dword ptr [edi + 2]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5faee9: mov dword ptr [edi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5faeec: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5faef1: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5faef3: test esi, esi
        if (R.zf) { pc = 0x5fb145; continue; } // 5faef5: je 0x5fb145
        pc = 0x5faefb; continue;
      case 0x5faefb:
        R.push((R.ebx >>> 0)); // 5faefb: push ebx
        pc = 0x5faefc; continue;
      case 0x5faefc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5faefc: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5faefe: mov cl, byte ptr [eax + 0x1e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5faf01: test cl, cl
        if (!R.cLE) { pc = 0x5faf0a; continue; } // 5faf03: jg 0x5faf0a
        pc = 0x5faf05; continue;
      case 0x5faf05:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfd, 8); // 5faf05: cmp cl, 0xfd
        if (!R.zf) { pc = 0x5faf24; continue; } // 5faf08: jne 0x5faf24
        pc = 0x5faf0a; continue;
      case 0x5faf0a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5faf0a: xor edx, edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5faf0c: xor ebx, ebx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faf0e: mov dx, word ptr [eax + 4]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faf12: mov bx, word ptr [0xae2c92]
        R.edx = (R.sub((R.edx >>> 0), 0x8, 32)) | 0; // 5faf19: sub edx, 8
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5faf1c: cmp ebx, edx
        if (R.zf) { pc = 0x5fb133; continue; } // 5faf1e: je 0x5fb133
        pc = 0x5faf24; continue;
      case 0x5faf24:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5faf24: mov edx, dword ptr [eax]
        R.ebx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 5faf26: mov ebx, dword ptr [0x9cf7a0]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5faf2c: cmp edx, ebx
        if (R.zf) { pc = 0x5fb133; continue; } // 5faf2e: je 0x5fb133
        pc = 0x5faf34; continue;
      case 0x5faf34:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf79c) | 0) >>> 0), 32); // 5faf34: cmp edx, dword ptr [0x9cf79c]
        if (!R.zf) { pc = 0x5faf55; continue; } // 5faf3a: jne 0x5faf55
        pc = 0x5faf3c; continue;
      case 0x5faf3c:
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), 0x7d6, 16); // 5faf3c: cmp word ptr [eax + 4], 0x7d6
        if (!R.zf) { pc = 0x5faf55; continue; } // 5faf42: jne 0x5faf55
        pc = 0x5faf44; continue;
      case 0x5faf44:
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 5faf44: mov eax, dword ptr [eax + 6]
        R.edx = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 5faf47: mov edx, dword ptr [0x9cf314]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5faf4d: cmp eax, edx
        if (R.zf) { pc = 0x5fb133; continue; } // 5faf4f: je 0x5fb133
        pc = 0x5faf55; continue;
      case 0x5faf55:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5faf55: cmp cl, 0xff
        R.push(0x0); // 5faf58: push 0
        if (!R.zf) { pc = 0x5fb05e; continue; } // 5faf5a: jne 0x5fb05e
        pc = 0x5faf60; continue;
      case 0x5faf60:
        R.push(0x4); // 5faf60: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5faf62: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5faf66: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5faf6b: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0x0); // 5faf6d: mov dword ptr [esp + 0x1d4], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5faf78: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5faf7a: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5faf7e: push edx
        R.push(0x0); // 5faf7f: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5faf81: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5faf86: mov eax, dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5faf88: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faf8a: mov cx, word ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 5faf8e: push ecx
        R.push(0x1); // 5faf8f: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5faf91: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5faf95: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5faf9a: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5faf9c: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x6) | 0) >>> 0)) | 0; // 5fafa0: mov eax, dword ptr [edx + 6]
        R.push((R.eax >>> 0)); // 5fafa3: push eax
        R.push(0x2); // 5fafa4: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fafa6: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fafab: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 5fafad: mov edx, dword ptr [ecx + 0xa]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5fafb0: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5fafb4: push edx
        R.push(0x3); // 5fafb5: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fafb7: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fafbc: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + 0xe) | 0) >>> 0)) | 0; // 5fafbe: mov ecx, dword ptr [eax + 0xe]
        R.push((R.ecx >>> 0)); // 5fafc1: push ecx
        R.push(0x4); // 5fafc2: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5fafc4: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fafc8: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fafcd: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5fafcf: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x12) | 0) >>> 0)) | 0; // 5fafd3: mov eax, dword ptr [edx + 0x12]
        R.push((R.eax >>> 0)); // 5fafd6: push eax
        R.push(0x5); // 5fafd7: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fafd9: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fafde: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + 0x16) | 0) >>> 0)) | 0; // 5fafe0: mov edx, dword ptr [ecx + 0x16]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5fafe3: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5fafe7: push edx
        R.push(0x6); // 5fafe8: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fafea: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fafef: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.eax + 0x1a) | 0) >>> 0)) | 0; // 5faff1: mov ecx, dword ptr [eax + 0x1a]
        R.push((R.ecx >>> 0)); // 5faff4: push ecx
        R.push(0x7); // 5faff5: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5faff7: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5faffb: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb000: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5fb002: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5fb004: mov edx, dword ptr [0xae23d0]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5fb00a: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5fb00d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5fb010: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fb013: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x59) | 0) >>> 0)) | 0; // 5fb015: mov eax, dword ptr [ecx + edx + 0x59]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb019: test eax, eax
        if (R.zf) { pc = 0x5fb03e; continue; } // 5fb01b: je 0x5fb03e
        pc = 0x5fb01d; continue;
      case 0x5fb01d:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5fb01d: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5fb023: push eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5fb024: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5fb028: push eax
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 5fb029: call 0x786640
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0xffffffff); // 5fb02e: mov dword ptr [esp + 0x1d4], 0xffffffff
        pc = 0x5fb133; continue; // 5fb039: jmp 0x5fb133
      case 0x5fb03e:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5fb03e: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5fb042: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5fb043: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 5fb049: call 0x786780
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0xffffffff); // 5fb04e: mov dword ptr [esp + 0x1d4], 0xffffffff
        pc = 0x5fb133; continue; // 5fb059: jmp 0x5fb133
      case 0x5fb05e:
        R.push(0x5); // 5fb05e: push 5
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 5fb060: lea ecx, [esp + 0xf4]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5fb067: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb06c: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0x1); // 5fb06e: mov dword ptr [esp + 0x1d4], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fb079: mov bl, byte ptr [eax + 0x1e]
        R.sub(((R.ebx >>> 0) & 0xff), 0xfd, 8); // 5fb07c: cmp bl, 0xfd
        if (!R.zf) { pc = 0x5fb083; continue; } // 5fb07f: jne 0x5fb083
        pc = 0x5fb081; continue;
      case 0x5fb081:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5fb081: xor bl, bl
        pc = 0x5fb083; continue;
      case 0x5fb083:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fb083: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 5fb085: lea ecx, [esp + 0xec]
        R.push((R.edx >>> 0)); // 5fb08c: push edx
        R.push(0x0); // 5fb08d: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fb08f: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb094: mov eax, dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fb096: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fb098: mov cx, word ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 5fb09c: push ecx
        R.push(0x1); // 5fb09d: push 1
        R.ecx = (((R.esp + 0xf4) | 0)) | 0; // 5fb09f: lea ecx, [esp + 0xf4]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fb0a6: call 0x785790
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb0ab: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 5fb0ad: lea ecx, [esp + 0xec]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5fb0b4: movsx edi, bl
        R.edi = (R.shl((R.edi >>> 0), 0x3, 32)) | 0; // 5fb0b7: shl edi, 3
        R.eax = (R.m.u32(((R.edx + R.edi + 0x6) | 0) >>> 0)) | 0; // 5fb0ba: mov eax, dword ptr [edx + edi + 6]
        R.push((R.eax >>> 0)); // 5fb0be: push eax
        R.push(0x2); // 5fb0bf: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fb0c1: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb0c6: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + R.edi + 0xa) | 0) >>> 0)) | 0; // 5fb0c8: mov edx, dword ptr [ecx + edi + 0xa]
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 5fb0cc: lea ecx, [esp + 0xec]
        R.push((R.edx >>> 0)); // 5fb0d3: push edx
        R.push(0x3); // 5fb0d4: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5fb0d6: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5fb0db: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5fb0dd: mov edx, dword ptr [0xae23d0]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fb0e3: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5fb0e5: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5fb0e8: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5fb0eb: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fb0ee: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0x59) | 0) >>> 0)) | 0; // 5fb0f0: mov eax, dword ptr [ecx + edx + 0x59]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb0f4: test eax, eax
        if (R.zf) { pc = 0x5fb10e; continue; } // 5fb0f6: je 0x5fb10e
        pc = 0x5fb0f8; continue;
      case 0x5fb0f8:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5fb0f8: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 5fb0fe: push eax
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 5fb0ff: lea eax, [esp + 0xf0]
        R.push((R.eax >>> 0)); // 5fb106: push eax
        R.call(0x786640, { n: 2, thisEcx: true, calleeClean: true }); // 5fb107: call 0x786640
        pc = 0x5fb121; continue; // 5fb10c: jmp 0x5fb121
      case 0x5fb10e:
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 5fb10e: lea ecx, [esp + 0xec]
        R.push((R.ecx >>> 0)); // 5fb115: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5fb116: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 5fb11c: call 0x786780
        pc = 0x5fb121; continue;
      case 0x5fb121:
        R.edi = (R.m.u32(((R.esp + 0x1dc) | 0) >>> 0)) | 0; // 5fb121: mov edi, dword ptr [esp + 0x1dc]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0xffffffff); // 5fb128: mov dword ptr [esp + 0x1d4], 0xffffffff
        pc = 0x5fb133; continue;
      case 0x5fb133:
        R.ecx = ((R.edi >>> 0)) | 0; // 5fb133: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5fb135: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5fb13a: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5fb13c: test esi, esi
        if (!R.zf) { pc = 0x5faefc; continue; } // 5fb13e: jne 0x5faefc
        pc = 0x5fb144; continue;
      case 0x5fb144:
        R.ebx = (R.pop()) | 0; // 5fb144: pop ebx
        pc = 0x5fb145; continue;
      case 0x5fb145:
        R.ecx = (R.m.u32(((R.esp + 0x1c8) | 0) >>> 0)) | 0; // 5fb145: mov ecx, dword ptr [esp + 0x1c8]
        R.edi = (R.pop()) | 0; // 5fb14c: pop edi
        R.esi = (R.pop()) | 0; // 5fb14d: pop esi
        /* fs */ // 5fb14e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1cc, 32)) | 0; // 5fb155: add esp, 0x1cc
        return R.ret(1); // 5fb15b: ret 4
      default: throw new Error(`f_5faec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
