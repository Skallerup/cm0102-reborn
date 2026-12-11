// 0x59b9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 540a50=3, 544520=2, 547810=2, 547840=2, 549f70=4tc, 54a3f0=0t, 54c5b0=2tc, 54cfb0=0t, 598370=0t, 5986b0=0t, 599a20=1tc, 59b4c0=2c, 59b7e0=1tc, 59ed70=2tc, 5aa680=2tc, 5abc30=1tc, 5acbe0=9tc, 68d020=0t, 68d040=0t, 68d1b0=0t, 74ae60=1c, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 867700=2tc, 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59b9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59b9c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x59b9c0:
        R.push(0xffffffff); // 59b9c0: push -1
        R.push(0x959057); // 59b9c2: push 0x959057
        R.eax = (0) | 0; // 59b9c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 59b9cd: push eax
        /* fs */ // 59b9ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x134, 32)) | 0; // 59b9d5: sub esp, 0x134
        R.edx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 59b9db: mov edx, dword ptr [0xdd6ec8]
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 59b9e1: mov eax, dword ptr [0xdd6ecc]
        R.push((R.ebx >>> 0)); // 59b9e6: push ebx
        R.push((R.ebp >>> 0)); // 59b9e7: push ebp
        R.push((R.esi >>> 0)); // 59b9e8: push esi
        R.esi = (R.m.u32(((R.esp + 0x150) | 0) >>> 0)) | 0; // 59b9e9: mov esi, dword ptr [esp + 0x150]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 59b9f0: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 59b9f4: mov dword ptr [esp + 0x10], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59b9f8: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59b9fd: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59ba01: mov ax, word ptr [esi + 2]
        R.push((R.edi >>> 0)); // 59ba05: push edi
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 59ba06: cmp cx, ax
        if (!R.cBE) { pc = 0x59cda9; continue; } // 59ba09: ja 0x59cda9
        pc = 0x59ba0f; continue;
      case 0x59ba0f:
        if (R.cf) { pc = 0x59ba21; continue; } // 59ba0f: jb 0x59ba21
        pc = 0x59ba11; continue;
      case 0x59ba11:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59ba11: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 59ba13: cmp dx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 59ba16: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ba19: test eax, eax
        if (!R.zf) { pc = 0x59cda9; continue; } // 59ba1b: jne 0x59cda9
        pc = 0x59ba21; continue;
      case 0x59ba21:
        R.push(0xffffffff); // 59ba21: push -1
        R.push(0x7d4); // 59ba23: push 0x7d4
        R.push(0x5); // 59ba28: push 5
        R.push(0x10); // 59ba2a: push 0x10
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 59ba2c: lea ecx, [esp + 0x34]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 59ba30: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59ba35: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 59ba37: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 59ba3a: mov dword ptr [esp + 0x14], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59ba3e: mov ax, word ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 59ba43: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59ba47: mov dword ptr [esp + 0x18], edx
        R.ebx = (0x30d4) | 0; // 59ba4b: mov ebx, 0x30d4
        if (!R.zf) { pc = 0x59bee7; continue; } // 59ba50: jne 0x59bee7
        pc = 0x59ba56; continue;
      case 0x59ba56:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 59ba56: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x59bee7; continue; } // 59ba59: jne 0x59bee7
        pc = 0x59ba5f; continue;
      case 0x59ba5f:
        R.eax = (R.m.u32(((0x9d025c) | 0) >>> 0)) | 0; // 59ba5f: mov eax, dword ptr [0x9d025c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 59ba64: cmp eax, -1
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 59ba67: setne cl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59ba6a: test cl, cl
        if (R.zf) { pc = 0x59bee7; continue; } // 59ba6c: je 0x59bee7
        pc = 0x59ba72; continue;
      case 0x59ba72:
        R.ecx = (R.m.u32(((0x9d0248) | 0) >>> 0)) | 0; // 59ba72: mov ecx, dword ptr [0x9d0248]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 59ba78: cmp ecx, -1
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 59ba7b: setne dl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 59ba7e: test dl, dl
        if (R.zf) { pc = 0x59bee7; continue; } // 59ba80: je 0x59bee7
        pc = 0x59ba86; continue;
      case 0x59ba86:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59ba86: mov esi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59ba8c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59ba8f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59ba92: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59ba94: add esi, eax
        R.eax = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 59ba96: mov eax, dword ptr [0xae2358]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59ba9b: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ba9d: test eax, eax
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 59ba9f: lea esi, [esi + edx*4]
        if (R.cLE) { pc = 0x59bc9e; continue; } // 59baa2: jle 0x59bc9e
        pc = 0x59baa8; continue;
      case 0x59baa8:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59baa8: xor ebp, ebp
        pc = 0x59baaa; continue;
      case 0x59baaa:
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59baaa: mov eax, dword ptr [0xae23b0]
        R.push(0x6); // 59baaf: push 6
        R.push(0x9c87c8); // 59bab1: push 0x9c87c8
        R.ecx = (((R.eax + R.ebp + 0x4) | 0)) | 0; // 59bab6: lea ecx, [eax + ebp + 4]
        R.push((R.ecx >>> 0)); // 59baba: push ecx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 59babb: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59bac0: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bac3: test eax, eax
        if (R.zf) { pc = 0x59bad9; continue; } // 59bac5: je 0x59bad9
        pc = 0x59bac7; continue;
      case 0x59bac7:
        R.eax = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 59bac7: mov eax, dword ptr [0xae2358]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 59bacc: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4e, 32)) | 0; // 59bacd: add ebp, 0x4e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 59bad0: cmp edi, eax
        if (R.cL) { pc = 0x59baaa; continue; } // 59bad2: jl 0x59baaa
        pc = 0x59bad4; continue;
      case 0x59bad4:
        pc = 0x59bc98; continue; // 59bad4: jmp 0x59bc98
      case 0x59bad9:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bad9: mov edx, dword ptr [esi + 0x69]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 59badc: cmp dword ptr [edx], edi
        if (R.zf) { pc = 0x59bc98; continue; } // 59bade: je 0x59bc98
        pc = 0x59bae4; continue;
      case 0x59bae4:
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 59bae4: lea eax, [edi + edi*4]
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x1); // 59bae7: mov byte ptr [esi + 0x6d], 1
        R.ecx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59baeb: mov ecx, dword ptr [0xae23b0]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59baf1: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 59baf4: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 59baf6: shl eax, 1
        R.edx = (((R.eax + R.ecx) | 0)) | 0; // 59baf8: lea edx, [eax + ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59bafb: mov cx, word ptr [esi + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xbb8, 16); // 59bb02: cmp cx, 0xbb8
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.edx >>> 0)); // 59bb07: mov dword ptr [esi + 0x69], edx
        if (R.cLE) { pc = 0x59bb23; continue; } // 59bb0a: jle 0x59bb23
        pc = 0x59bb0c; continue;
      case 0x59bb0c:
        R.edx = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 59bb0c: mov edx, dword ptr [esi + 0x73]
        R.edx = (R.add((R.edx >>> 0), 0xabe, 32)) | 0; // 59bb0f: add edx, 0xabe
        R.ecx = ((R.edx >>> 0)) | 0; // 59bb15: mov ecx, edx
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edx >>> 0)); // 59bb17: mov dword ptr [esi + 0x73], edx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 59bb1a: cmp ecx, ebx
        if (!R.cL) { pc = 0x59bb5a; continue; } // 59bb1c: jge 0x59bb5a
        pc = 0x59bb1e; continue;
      case 0x59bb1e:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ebx >>> 0)); // 59bb1e: mov dword ptr [esi + 0x73], ebx
        pc = 0x59bb5a; continue; // 59bb21: jmp 0x59bb5a
      case 0x59bb23:
        R.edi = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 59bb23: mov edi, dword ptr [esi + 0x73]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5dc, 16); // 59bb26: cmp cx, 0x5dc
        if (R.cLE) { pc = 0x59bb43; continue; } // 59bb2b: jle 0x59bb43
        pc = 0x59bb2d; continue;
      case 0x59bb2d:
        R.edi = (R.add((R.edi >>> 0), 0x6d6, 32)) | 0; // 59bb2d: add edi, 0x6d6
        R.ecx = (0x1d4c) | 0; // 59bb33: mov ecx, 0x1d4c
        R.edx = ((R.edi >>> 0)) | 0; // 59bb38: mov edx, edi
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edi >>> 0)); // 59bb3a: mov dword ptr [esi + 0x73], edi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 59bb3d: cmp edx, ecx
        if (!R.cL) { pc = 0x59bb5a; continue; } // 59bb3f: jge 0x59bb5a
        pc = 0x59bb41; continue;
      case 0x59bb41:
        pc = 0x59bb57; continue; // 59bb41: jmp 0x59bb57
      case 0x59bb43:
        R.edi = (R.add((R.edi >>> 0), 0x4e2, 32)) | 0; // 59bb43: add edi, 0x4e2
        R.ecx = (0x1676) | 0; // 59bb49: mov ecx, 0x1676
        R.edx = ((R.edi >>> 0)) | 0; // 59bb4e: mov edx, edi
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edi >>> 0)); // 59bb50: mov dword ptr [esi + 0x73], edi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 59bb53: cmp edx, ecx
        if (!R.cL) { pc = 0x59bb5a; continue; } // 59bb55: jge 0x59bb5a
        pc = 0x59bb57; continue;
      case 0x59bb57:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.ecx >>> 0)); // 59bb57: mov dword ptr [esi + 0x73], ecx
        pc = 0x59bb5a; continue;
      case 0x59bb5a:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, 0xea6); // 59bb5a: mov dword ptr [esi + 0x77], 0xea6
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, 0x7530); // 59bb61: mov dword ptr [esi + 0x7b], 0x7530
        R.ecx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59bb68: mov ecx, dword ptr [0xae23b0]
        R.push(0x0); // 59bb6e: push 0
        R.push(0x177f); // 59bb70: push 0x177f
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 59bb75: lea edi, [eax + ecx]
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 59bb78: lea ecx, [esp + 0x6c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 59bb7c: call 0x77bbe0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59bb81: test esi, esi
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, 0x0); // 59bb83: mov dword ptr [esp + 0x14c], 0
        if (R.zf) { pc = 0x59bbe3; continue; } // 59bb8e: je 0x59bbe3
        pc = 0x59bb90; continue;
      case 0x59bb90:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59bb90: test edi, edi
        if (R.zf) { pc = 0x59bbe3; continue; } // 59bb92: je 0x59bbe3
        pc = 0x59bb94; continue;
      case 0x59bb94:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59bb94: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 59bb96: lea ecx, [esp + 0x64]
        R.push((R.edx >>> 0)); // 59bb9a: push edx
        R.push(0x0); // 59bb9b: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59bb9d: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bba2: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bba5: test eax, eax
        if (!R.zf) { pc = 0x59bbb3; continue; } // 59bba7: jne 0x59bbb3
        pc = 0x59bba9; continue;
      case 0x59bba9:
        R.ecx = (R.m.u32(((0x38) | 0) >>> 0)) | 0; // 59bba9: mov ecx, dword ptr [0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59bbaf: test ecx, ecx
        if (!R.zf) { pc = 0x59bbe3; continue; } // 59bbb1: jne 0x59bbe3
        pc = 0x59bbb3; continue;
      case 0x59bbb3:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 59bbb3: mov eax, dword ptr [eax + 0x38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59bbb6: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 59bbb8: push ecx
        R.push(0x1); // 59bbb9: push 1
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 59bbbb: lea ecx, [esp + 0x6c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59bbbf: call 0x785790
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59bbc4: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 59bbc6: lea ecx, [esp + 0x64]
        R.push((R.edx >>> 0)); // 59bbca: push edx
        R.push(0x2); // 59bbcb: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59bbcd: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 59bbd2: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 59bbd8: lea eax, [esp + 0x64]
        R.push((R.esi >>> 0)); // 59bbdc: push esi
        R.push((R.eax >>> 0)); // 59bbdd: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 59bbde: call 0x7861e0
        pc = 0x59bbe3; continue;
      case 0x59bbe3:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 59bbe3: or ebx, 0xffffffff
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bbe6: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.ebx >>> 0)); // 59bbea: mov dword ptr [esp + 0x14c], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 59bbf1: call 0x68d020
        R.ecx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 59bbf6: mov ecx, dword ptr [esp + 0x154]
        R.push((R.ebx >>> 0)); // 59bbfd: push ebx
        R.push(0xfffffffe); // 59bbfe: push -2
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59bc00: lea edx, [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59bc04: mov ax, word ptr [ecx + 2]
        R.push((R.ebx >>> 0)); // 59bc08: push ebx
        R.push((R.edx >>> 0)); // 59bc09: push edx
        R.edx = (R.m.u32(((0x9d025c) | 0) >>> 0)) | 0; // 59bc0a: mov edx, dword ptr [0x9d025c]
        R.push((R.edx >>> 0)); // 59bc10: push edx
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 59bc11: lea edx, [eax + 1]
        R.push((R.edx >>> 0)); // 59bc14: push edx
        R.push(0xc8); // 59bc15: push 0xc8
        R.push((R.eax >>> 0)); // 59bc1a: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59bc1b: mov ax, word ptr [ecx]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59bc1e: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 59bc24: push eax
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x1); // 59bc25: mov dword ptr [esp + 0x170], 1
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 59bc30: call 0x5acbe0
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 59bc35: mov ecx, dword ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.ecx >>> 0)); // 59bc39: mov dword ptr [esp + 0x2e], ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bc3d: lea ecx, [esp + 0x24]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 59bc41: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 59bc46: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59bc48: test edi, edi
        if (R.zf) { pc = 0x59bc88; continue; } // 59bc4a: je 0x59bc88
        pc = 0x59bc4c; continue;
      case 0x59bc4c:
        R.sub(R.m.u32(((R.edi + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 59bc4c: cmp dword ptr [edi + 0x1c], esi
        if (!R.zf) { pc = 0x59bc79; continue; } // 59bc4f: jne 0x59bc79
        pc = 0x59bc51; continue;
      case 0x59bc51:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59bc51: mov ecx, dword ptr [0xae2a58]
        R.push((R.edi >>> 0)); // 59bc57: push edi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 59bc58: call 0x5abc30
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bc5d: mov edx, dword ptr [esi + 0x69]
        R.push(0x1); // 59bc60: push 1
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59bc62: mov dword ptr [edi + 0x18], edx
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bc65: mov eax, dword ptr [esi + 0x69]
        R.push((R.edi >>> 0)); // 59bc68: push edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59bc69: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59bc6b: mov dword ptr [edi + 4], ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59bc6e: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 59bc74: call 0x5aa680
        pc = 0x59bc79; continue;
      case 0x59bc79:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bc79: lea ecx, [esp + 0x24]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 59bc7d: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 59bc82: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59bc84: test edi, edi
        if (!R.zf) { pc = 0x59bc4c; continue; } // 59bc86: jne 0x59bc4c
        pc = 0x59bc88; continue;
      case 0x59bc88:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bc88: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.ebx >>> 0)); // 59bc8c: mov dword ptr [esp + 0x14c], ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 59bc93: call 0x68d040
        pc = 0x59bc98; continue;
      case 0x59bc98:
        R.ecx = (R.m.u32(((0x9d0248) | 0) >>> 0)) | 0; // 59bc98: mov ecx, dword ptr [0x9d0248]
        pc = 0x59bc9e; continue;
      case 0x59bc9e:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59bc9e: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 59bca3: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59bca6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59bca9: add edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59bcab: add eax, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59bcad: xor edi, edi
        R.esi = (((R.eax + R.edx * 4) | 0)) | 0; // 59bcaf: lea esi, [eax + edx*4]
        R.eax = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 59bcb2: mov eax, dword ptr [0xae2358]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bcb7: test eax, eax
        if (R.cLE) { pc = 0x59bee7; continue; } // 59bcb9: jle 0x59bee7
        pc = 0x59bcbf; continue;
      case 0x59bcbf:
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59bcbf: mov eax, dword ptr [0xae23b0]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 59bcc4: xor ebp, ebp
        R.ebx = (0xffffd8f0) | 0; // 59bcc6: mov ebx, 0xffffd8f0
        pc = 0x59bccb; continue;
      case 0x59bccb:
        R.sub(R.m.u32(((R.eax + R.ebp + 0x3c) | 0) >>> 0), (R.ebx >>> 0), 32); // 59bccb: cmp dword ptr [eax + ebp + 0x3c], ebx
        if (!R.cL) { pc = 0x59bcee; continue; } // 59bccf: jge 0x59bcee
        pc = 0x59bcd1; continue;
      case 0x59bcd1:
        R.push(0x8); // 59bcd1: push 8
        R.ecx = (((R.eax + R.ebp + 0x4) | 0)) | 0; // 59bcd3: lea ecx, [eax + ebp + 4]
        R.push(0x9c87bc); // 59bcd7: push 0x9c87bc
        R.push((R.ecx >>> 0)); // 59bcdc: push ecx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 59bcdd: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59bce2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bce5: test eax, eax
        if (R.zf) { pc = 0x59bd01; continue; } // 59bce7: je 0x59bd01
        pc = 0x59bce9; continue;
      case 0x59bce9:
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59bce9: mov eax, dword ptr [0xae23b0]
        pc = 0x59bcee; continue;
      case 0x59bcee:
        R.ecx = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 59bcee: mov ecx, dword ptr [0xae2358]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 59bcf4: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4e, 32)) | 0; // 59bcf5: add ebp, 0x4e
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 59bcf8: cmp edi, ecx
        if (R.cL) { pc = 0x59bccb; continue; } // 59bcfa: jl 0x59bccb
        pc = 0x59bcfc; continue;
      case 0x59bcfc:
        pc = 0x59bee7; continue; // 59bcfc: jmp 0x59bee7
      case 0x59bd01:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bd01: mov edx, dword ptr [esi + 0x69]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 59bd04: cmp dword ptr [edx], edi
        if (R.zf) { pc = 0x59bee7; continue; } // 59bd06: je 0x59bee7
        pc = 0x59bd0c; continue;
      case 0x59bd0c:
        R.eax = ((R.edx >>> 0)) | 0; // 59bd0c: mov eax, edx
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x1); // 59bd0e: mov byte ptr [esi + 0x6d], 1
        R.ecx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59bd12: mov ecx, dword ptr [eax + 0x3c]
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 59bd15: neg ecx
        R.m.w32(((R.eax + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 59bd17: mov dword ptr [eax + 0x3c], ecx
        R.edx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59bd1a: mov edx, dword ptr [0xae23b0]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 59bd20: lea eax, [edi + edi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59bd23: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 59bd26: sub eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 59bd28: shl eax, 1
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 59bd2a: lea ecx, [eax + edx]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 59bd2d: mov dword ptr [esi + 0x69], ecx
        R.edx = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 59bd30: mov edx, dword ptr [ecx + 0x3c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 59bd33: test edx, edx
        if (!R.cL) { pc = 0x59bd3c; continue; } // 59bd35: jge 0x59bd3c
        pc = 0x59bd37; continue;
      case 0x59bd37:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 59bd37: neg edx
        R.m.w32(((R.ecx + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 59bd39: mov dword ptr [ecx + 0x3c], edx
        pc = 0x59bd3c; continue;
      case 0x59bd3c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59bd3c: mov cx, word ptr [esi + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1a5e, 16); // 59bd43: cmp cx, 0x1a5e
        if (R.cLE) { pc = 0x59bd69; continue; } // 59bd48: jle 0x59bd69
        pc = 0x59bd4a; continue;
      case 0x59bd4a:
        R.edi = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 59bd4a: mov edi, dword ptr [esi + 0x73]
        R.edi = (R.add((R.edi >>> 0), 0x1d4c, 32)) | 0; // 59bd4d: add edi, 0x1d4c
        R.ecx = ((R.edi >>> 0)) | 0; // 59bd53: mov ecx, edi
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edi >>> 0)); // 59bd55: mov dword ptr [esi + 0x73], edi
        R.sub((R.ecx >>> 0), 0x88b8, 32); // 59bd58: cmp ecx, 0x88b8
        if (!R.cL) { pc = 0x59bda9; continue; } // 59bd5e: jge 0x59bda9
        pc = 0x59bd60; continue;
      case 0x59bd60:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, 0x88b8); // 59bd60: mov dword ptr [esi + 0x73], 0x88b8
        pc = 0x59bda9; continue; // 59bd67: jmp 0x59bda9
      case 0x59bd69:
        R.edi = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 59bd69: mov edi, dword ptr [esi + 0x73]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1482, 16); // 59bd6c: cmp cx, 0x1482
        if (R.cLE) { pc = 0x59bd8f; continue; } // 59bd71: jle 0x59bd8f
        pc = 0x59bd73; continue;
      case 0x59bd73:
        R.edi = (R.add((R.edi >>> 0), 0x1388, 32)) | 0; // 59bd73: add edi, 0x1388
        R.ecx = ((R.edi >>> 0)) | 0; // 59bd79: mov ecx, edi
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edi >>> 0)); // 59bd7b: mov dword ptr [esi + 0x73], edi
        R.sub((R.ecx >>> 0), 0x57e4, 32); // 59bd7e: cmp ecx, 0x57e4
        if (!R.cL) { pc = 0x59bda9; continue; } // 59bd84: jge 0x59bda9
        pc = 0x59bd86; continue;
      case 0x59bd86:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, 0x57e4); // 59bd86: mov dword ptr [esi + 0x73], 0x57e4
        pc = 0x59bda9; continue; // 59bd8d: jmp 0x59bda9
      case 0x59bd8f:
        R.edi = (R.add((R.edi >>> 0), 0xabe, 32)) | 0; // 59bd8f: add edi, 0xabe
        R.ecx = ((R.edi >>> 0)) | 0; // 59bd95: mov ecx, edi
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, (R.edi >>> 0)); // 59bd97: mov dword ptr [esi + 0x73], edi
        R.sub((R.ecx >>> 0), 0x4556, 32); // 59bd9a: cmp ecx, 0x4556
        if (!R.cL) { pc = 0x59bda9; continue; } // 59bda0: jge 0x59bda9
        pc = 0x59bda2; continue;
      case 0x59bda2:
        R.m.w32(((R.esi + 0x73) | 0) >>> 0, 0x4556); // 59bda2: mov dword ptr [esi + 0x73], 0x4556
        pc = 0x59bda9; continue;
      case 0x59bda9:
        R.m.w32(((R.esi + 0x77) | 0) >>> 0, 0x109a); // 59bda9: mov dword ptr [esi + 0x77], 0x109a
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, 0xd6d8); // 59bdb0: mov dword ptr [esi + 0x7b], 0xd6d8
        R.ecx = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 59bdb7: mov ecx, dword ptr [0xae23b0]
        R.push(0x0); // 59bdbd: push 0
        R.push(0x177f); // 59bdbf: push 0x177f
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 59bdc4: lea edi, [eax + ecx]
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 59bdc7: lea ecx, [esp + 0x6c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 59bdcb: call 0x77bbe0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59bdd0: test esi, esi
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, 0x2); // 59bdd2: mov dword ptr [esp + 0x14c], 2
        if (R.zf) { pc = 0x59be32; continue; } // 59bddd: je 0x59be32
        pc = 0x59bddf; continue;
      case 0x59bddf:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59bddf: test edi, edi
        if (R.zf) { pc = 0x59be32; continue; } // 59bde1: je 0x59be32
        pc = 0x59bde3; continue;
      case 0x59bde3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59bde3: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 59bde5: lea ecx, [esp + 0x64]
        R.push((R.edx >>> 0)); // 59bde9: push edx
        R.push(0x0); // 59bdea: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59bdec: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59bdf1: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bdf4: test eax, eax
        if (!R.zf) { pc = 0x59be02; continue; } // 59bdf6: jne 0x59be02
        pc = 0x59bdf8; continue;
      case 0x59bdf8:
        R.ecx = (R.m.u32(((0x38) | 0) >>> 0)) | 0; // 59bdf8: mov ecx, dword ptr [0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59bdfe: test ecx, ecx
        if (!R.zf) { pc = 0x59be32; continue; } // 59be00: jne 0x59be32
        pc = 0x59be02; continue;
      case 0x59be02:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 59be02: mov eax, dword ptr [eax + 0x38]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59be05: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 59be07: push ecx
        R.push(0x1); // 59be08: push 1
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 59be0a: lea ecx, [esp + 0x6c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59be0e: call 0x785790
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 59be13: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 59be15: lea ecx, [esp + 0x64]
        R.push((R.edx >>> 0)); // 59be19: push edx
        R.push(0x2); // 59be1a: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 59be1c: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 59be21: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 59be27: lea eax, [esp + 0x64]
        R.push((R.esi >>> 0)); // 59be2b: push esi
        R.push((R.eax >>> 0)); // 59be2c: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 59be2d: call 0x7861e0
        pc = 0x59be32; continue;
      case 0x59be32:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 59be32: or ebx, 0xffffffff
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59be35: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.ebx >>> 0)); // 59be39: mov dword ptr [esp + 0x14c], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 59be40: call 0x68d020
        R.ecx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 59be45: mov ecx, dword ptr [esp + 0x154]
        R.push((R.ebx >>> 0)); // 59be4c: push ebx
        R.push(0xfffffffe); // 59be4d: push -2
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 59be4f: lea edx, [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59be53: mov ax, word ptr [ecx + 2]
        R.push((R.ebx >>> 0)); // 59be57: push ebx
        R.push((R.edx >>> 0)); // 59be58: push edx
        R.edx = (R.m.u32(((0x9d0260) | 0) >>> 0)) | 0; // 59be59: mov edx, dword ptr [0x9d0260]
        R.push((R.edx >>> 0)); // 59be5f: push edx
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 59be60: lea edx, [eax + 1]
        R.push((R.edx >>> 0)); // 59be63: push edx
        R.push(0xc8); // 59be64: push 0xc8
        R.push((R.eax >>> 0)); // 59be69: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59be6a: mov ax, word ptr [ecx]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59be6d: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 59be73: push eax
        R.m.w32(((R.esp + 0x170) | 0) >>> 0, 0x3); // 59be74: mov dword ptr [esp + 0x170], 3
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 59be7f: call 0x5acbe0
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 59be84: mov ecx, dword ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.ecx >>> 0)); // 59be88: mov dword ptr [esp + 0x2e], ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59be8c: lea ecx, [esp + 0x24]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 59be90: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 59be95: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59be97: test edi, edi
        if (R.zf) { pc = 0x59bed7; continue; } // 59be99: je 0x59bed7
        pc = 0x59be9b; continue;
      case 0x59be9b:
        R.sub(R.m.u32(((R.edi + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 59be9b: cmp dword ptr [edi + 0x1c], esi
        if (!R.zf) { pc = 0x59bec8; continue; } // 59be9e: jne 0x59bec8
        pc = 0x59bea0; continue;
      case 0x59bea0:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59bea0: mov ecx, dword ptr [0xae2a58]
        R.push((R.edi >>> 0)); // 59bea6: push edi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 59bea7: call 0x5abc30
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59beac: mov edx, dword ptr [esi + 0x69]
        R.push(0x1); // 59beaf: push 1
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 59beb1: mov dword ptr [edi + 0x18], edx
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 59beb4: mov eax, dword ptr [esi + 0x69]
        R.push((R.edi >>> 0)); // 59beb7: push edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59beb8: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59beba: mov dword ptr [edi + 4], ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 59bebd: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 59bec3: call 0x5aa680
        pc = 0x59bec8; continue;
      case 0x59bec8:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bec8: lea ecx, [esp + 0x24]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 59becc: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 59bed1: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59bed3: test edi, edi
        if (!R.zf) { pc = 0x59be9b; continue; } // 59bed5: jne 0x59be9b
        pc = 0x59bed7; continue;
      case 0x59bed7:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 59bed7: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.ebx >>> 0)); // 59bedb: mov dword ptr [esp + 0x14c], ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 59bee2: call 0x68d040
        pc = 0x59bee7; continue;
      case 0x59bee7:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59bee7: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59beeb: mov eax, dword ptr [0xae235c]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59bef0: mov ebx, dword ptr [0xae23b4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 59bef6: xor edi, edi
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59bef8: mov esi, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 59befa: cmp eax, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 59befc: mov dword ptr [esp + 0x20], edi
        if (R.cLE) { pc = 0x59c134; continue; } // 59bf00: jle 0x59c134
        pc = 0x59bf06; continue;
      case 0x59bf06:
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 59bf06: or ebp, 0xffffffff
        pc = 0x59bf09; continue;
      case 0x59bf09:
        R.sub(R.m.u32(((R.ebx + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 59bf09: cmp dword ptr [ebx + 0x53], edi
        if (R.zf) { pc = 0x59c10f; continue; } // 59bf0c: je 0x59c10f
        pc = 0x59bf12; continue;
      case 0x59bf12:
        R.push((R.ebx >>> 0)); // 59bf12: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59bf13: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59bf18: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bf1b: test eax, eax
        if (!R.zf) { pc = 0x59c137; continue; } // 59bf1d: jne 0x59c137
        pc = 0x59bf23; continue;
      case 0x59bf23:
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 59bf23: mov ecx, dword ptr [ebx + 0x57]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59bf26: cmp ecx, edi
        if (R.zf) { pc = 0x59bfef; continue; } // 59bf28: je 0x59bfef
        pc = 0x59bf2e; continue;
      case 0x59bf2e:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 59bf2e: mov eax, dword ptr [ebx + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59bf31: mov al, byte ptr [eax + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59bf37: test al, al
        if (R.zf) { pc = 0x59bf4f; continue; } // 59bf39: je 0x59bf4f
        pc = 0x59bf3b; continue;
      case 0x59bf3b:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59bf3b: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 59bf3d: mov edx, dword ptr [0x9cf764]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 59bf43: cmp ecx, edx
        if (R.zf) { pc = 0x59bfef; continue; } // 59bf45: je 0x59bfef
        pc = 0x59bf4b; continue;
      case 0x59bf4b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59bf4b: test al, al
        if (!R.zf) { pc = 0x59bf5e; continue; } // 59bf4d: jne 0x59bf5e
        pc = 0x59bf4f; continue;
      case 0x59bf4f:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1388, 16); // 59bf4f: cmp word ptr [ebx + 0x80], 0x1388
        if (R.cL) { pc = 0x59bfef; continue; } // 59bf58: jl 0x59bfef
        pc = 0x59bf5e; continue;
      case 0x59bf5e:
        R.ecx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 59bf5e: mov ecx, dword ptr [esp + 0x154]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 59bf65: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 59bf6a: cmp ax, 6
        if (!R.zf) { pc = 0x59c10f; continue; } // 59bf6e: jne 0x59c10f
        pc = 0x59bf74; continue;
      case 0x59bf74:
        R.sub(R.m.u32(((R.ebx + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 59bf74: cmp dword ptr [ebx + 0x53], edi
        if (R.zf) { pc = 0x59c10f; continue; } // 59bf77: je 0x59c10f
        pc = 0x59bf7d; continue;
      case 0x59bf7d:
        R.ecx = ((R.esi >>> 0)) | 0; // 59bf7d: mov ecx, esi
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 59bf7f: call 0x598370
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 59bf84: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x130) | 0) >>> 0)) | 0; // 59bf87: mov edx, dword ptr [esi + 0x130]
        R.ecx = (R.m.u32(((R.esi + 0x90) | 0) >>> 0)) | 0; // 59bf8d: mov ecx, dword ptr [esi + 0x90]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59bf93: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59bf95: add ecx, eax
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.edx >>> 0)); // 59bf97: mov dword ptr [esi + 0x130], edx
        R.m.w32(((R.esi + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 59bf9d: mov dword ptr [esi + 0x90], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59bfa3: mov ecx, dword ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 59bfa5: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59bfa6: sub ecx, eax
        R.push((R.ebx >>> 0)); // 59bfa8: push ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 59bfa9: mov dword ptr [esi], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59bfab: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59bfae: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59bfb2: sbb eax, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59bfb4: mov dword ptr [esi + 4], eax
        R.call(0x59b7e0, { n: 1, thisEcx: true, calleeClean: true }); // 59bfb7: call 0x59b7e0
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59bfbc: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 59bfc0: lea edx, [esp + 0x40]
        R.push((R.edx >>> 0)); // 59bfc4: push edx
        R.push((R.ebx >>> 0)); // 59bfc5: push ebx
        R.call(0x59b4c0, { n: 2, thisEcx: false, calleeClean: true }); // 59bfc6: call 0x59b4c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59bfcb: test eax, eax
        if (R.zf) { pc = 0x59bfe0; continue; } // 59bfcd: je 0x59bfe0
        pc = 0x59bfcf; continue;
      case 0x59bfcf:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 59bfcf: mov eax, dword ptr [esp + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 59bfd3: mov ecx, esi
        R.push((R.eax >>> 0)); // 59bfd5: push eax
        R.call(0x599a20, { n: 1, thisEcx: true, calleeClean: true }); // 59bfd6: call 0x599a20
        pc = 0x59c10f; continue; // 59bfdb: jmp 0x59c10f
      case 0x59bfe0:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 59bfe0: mov dword ptr [esi + 0x18], edi
        R.m.w8(((R.esi + 0x164) | 0) >>> 0, 0x0); // 59bfe3: mov byte ptr [esi + 0x164], 0
        pc = 0x59c10f; continue; // 59bfea: jmp 0x59c10f
      case 0x59bfef:
        R.eax = (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 59bfef: movsx eax, byte ptr [ebx + 0x64]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 59bff3: sub eax, 2
        if (R.zf) { pc = 0x59c0a4; continue; } // 59bff6: je 0x59c0a4
        pc = 0x59bffc; continue;
      case 0x59bffc:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59bffc: mov ecx, dword ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59bfff: dec eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59c000: mov eax, dword ptr [esi]
        if (R.zf) { pc = 0x59c074; continue; } // 59c002: je 0x59c074
        pc = 0x59c004; continue;
      case 0x59c004:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 59c004: cmp ecx, ebp
        if (!R.cLE) { pc = 0x59c038; continue; } // 59c006: jg 0x59c038
        pc = 0x59c008; continue;
      case 0x59c008:
        if (R.cL) { pc = 0x59c011; continue; } // 59c008: jl 0x59c011
        pc = 0x59c00a; continue;
      case 0x59c00a:
        R.sub((R.eax >>> 0), 0xffddaaf0, 32); // 59c00a: cmp eax, 0xffddaaf0
        if (!R.cf) { pc = 0x59c038; continue; } // 59c00f: jae 0x59c038
        pc = 0x59c011; continue;
      case 0x59c011:
        R.push(0x5); // 59c011: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c013: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c018: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c01b: test eax, eax
        if (!R.zf) { pc = 0x59c02a; continue; } // 59c01d: jne 0x59c02a
        pc = 0x59c01f; continue;
      case 0x59c01f:
        R.m.w32(((R.esi) | 0) >>> 0, 0x2ab98); // 59c01f: mov dword ptr [esi], 0x2ab98
        pc = 0x59c10c; continue; // 59c025: jmp 0x59c10c
      case 0x59c02a:
        R.m.w32(((R.esi) | 0) >>> 0, 0xffddaaf0); // 59c02a: mov dword ptr [esi], 0xffddaaf0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59c030: mov dword ptr [esi + 4], ebp
        pc = 0x59c10f; continue; // 59c033: jmp 0x59c10f
      case 0x59c038:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59c038: cmp ecx, edi
        if (R.cL) { pc = 0x59c10f; continue; } // 59c03a: jl 0x59c10f
        pc = 0x59c040; continue;
      case 0x59c040:
        if (!R.cLE) { pc = 0x59c04d; continue; } // 59c040: jg 0x59c04d
        pc = 0x59c042; continue;
      case 0x59c042:
        R.sub((R.eax >>> 0), 0x225510, 32); // 59c042: cmp eax, 0x225510
        if (R.cBE) { pc = 0x59c10f; continue; } // 59c047: jbe 0x59c10f
        pc = 0x59c04d; continue;
      case 0x59c04d:
        R.push(0x5); // 59c04d: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c04f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c054: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c057: test eax, eax
        if (!R.zf) { pc = 0x59c069; continue; } // 59c059: jne 0x59c069
        pc = 0x59c05b; continue;
      case 0x59c05b:
        R.m.w32(((R.esi) | 0) >>> 0, 0xfffd5468); // 59c05b: mov dword ptr [esi], 0xfffd5468
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59c061: mov dword ptr [esi + 4], ebp
        pc = 0x59c10f; continue; // 59c064: jmp 0x59c10f
      case 0x59c069:
        R.m.w32(((R.esi) | 0) >>> 0, 0x225510); // 59c069: mov dword ptr [esi], 0x225510
        pc = 0x59c10c; continue; // 59c06f: jmp 0x59c10c
      case 0x59c074:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 59c074: cmp ecx, ebp
        if (!R.cLE) { pc = 0x59c08f; continue; } // 59c076: jg 0x59c08f
        pc = 0x59c078; continue;
      case 0x59c078:
        if (R.cL) { pc = 0x59c081; continue; } // 59c078: jl 0x59c081
        pc = 0x59c07a; continue;
      case 0x59c07a:
        R.sub((R.eax >>> 0), 0xffffd8f0, 32); // 59c07a: cmp eax, 0xffffd8f0
        if (!R.cf) { pc = 0x59c08f; continue; } // 59c07f: jae 0x59c08f
        pc = 0x59c081; continue;
      case 0x59c081:
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffd8f0); // 59c081: mov dword ptr [esi], 0xffffd8f0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59c087: mov dword ptr [esi + 4], ebp
        pc = 0x59c10f; continue; // 59c08a: jmp 0x59c10f
      case 0x59c08f:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59c08f: cmp ecx, edi
        if (R.cL) { pc = 0x59c10f; continue; } // 59c091: jl 0x59c10f
        pc = 0x59c093; continue;
      case 0x59c093:
        if (!R.cLE) { pc = 0x59c09c; continue; } // 59c093: jg 0x59c09c
        pc = 0x59c095; continue;
      case 0x59c095:
        R.sub((R.eax >>> 0), 0x9c4, 32); // 59c095: cmp eax, 0x9c4
        if (R.cBE) { pc = 0x59c10f; continue; } // 59c09a: jbe 0x59c10f
        pc = 0x59c09c; continue;
      case 0x59c09c:
        R.m.w32(((R.esi) | 0) >>> 0, 0x9c4); // 59c09c: mov dword ptr [esi], 0x9c4
        pc = 0x59c10c; continue; // 59c0a2: jmp 0x59c10c
      case 0x59c0a4:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x9c4, 16); // 59c0a4: cmp word ptr [ebx + 0x80], 0x9c4
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 59c0ad: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 59c0af: mov ecx, dword ptr [esi + 4]
        if (R.cLE) { pc = 0x59c0e1; continue; } // 59c0b2: jle 0x59c0e1
        pc = 0x59c0b4; continue;
      case 0x59c0b4:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 59c0b4: cmp ecx, ebp
        if (!R.cLE) { pc = 0x59c0cc; continue; } // 59c0b6: jg 0x59c0cc
        pc = 0x59c0b8; continue;
      case 0x59c0b8:
        if (R.cL) { pc = 0x59c0c1; continue; } // 59c0b8: jl 0x59c0c1
        pc = 0x59c0ba; continue;
      case 0x59c0ba:
        R.sub((R.eax >>> 0), 0xfffc2f70, 32); // 59c0ba: cmp eax, 0xfffc2f70
        if (!R.cf) { pc = 0x59c0cc; continue; } // 59c0bf: jae 0x59c0cc
        pc = 0x59c0c1; continue;
      case 0x59c0c1:
        R.m.w32(((R.esi) | 0) >>> 0, 0xfffc2f70); // 59c0c1: mov dword ptr [esi], 0xfffc2f70
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59c0c7: mov dword ptr [esi + 4], ebp
        pc = 0x59c10f; continue; // 59c0ca: jmp 0x59c10f
      case 0x59c0cc:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59c0cc: cmp ecx, edi
        if (R.cL) { pc = 0x59c10f; continue; } // 59c0ce: jl 0x59c10f
        pc = 0x59c0d0; continue;
      case 0x59c0d0:
        if (!R.cLE) { pc = 0x59c0d9; continue; } // 59c0d0: jg 0x59c0d9
        pc = 0x59c0d2; continue;
      case 0x59c0d2:
        R.sub((R.eax >>> 0), 0x3d090, 32); // 59c0d2: cmp eax, 0x3d090
        if (R.cBE) { pc = 0x59c10f; continue; } // 59c0d7: jbe 0x59c10f
        pc = 0x59c0d9; continue;
      case 0x59c0d9:
        R.m.w32(((R.esi) | 0) >>> 0, 0x3d090); // 59c0d9: mov dword ptr [esi], 0x3d090
        pc = 0x59c10c; continue; // 59c0df: jmp 0x59c10c
      case 0x59c0e1:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 59c0e1: cmp ecx, ebp
        if (!R.cLE) { pc = 0x59c0f9; continue; } // 59c0e3: jg 0x59c0f9
        pc = 0x59c0e5; continue;
      case 0x59c0e5:
        if (R.cL) { pc = 0x59c0ee; continue; } // 59c0e5: jl 0x59c0ee
        pc = 0x59c0e7; continue;
      case 0x59c0e7:
        R.sub((R.eax >>> 0), 0xffff9e58, 32); // 59c0e7: cmp eax, 0xffff9e58
        if (!R.cf) { pc = 0x59c0f9; continue; } // 59c0ec: jae 0x59c0f9
        pc = 0x59c0ee; continue;
      case 0x59c0ee:
        R.m.w32(((R.esi) | 0) >>> 0, 0xffff9e58); // 59c0ee: mov dword ptr [esi], 0xffff9e58
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 59c0f4: mov dword ptr [esi + 4], ebp
        pc = 0x59c10f; continue; // 59c0f7: jmp 0x59c10f
      case 0x59c0f9:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59c0f9: cmp ecx, edi
        if (R.cL) { pc = 0x59c10f; continue; } // 59c0fb: jl 0x59c10f
        pc = 0x59c0fd; continue;
      case 0x59c0fd:
        if (!R.cLE) { pc = 0x59c106; continue; } // 59c0fd: jg 0x59c106
        pc = 0x59c0ff; continue;
      case 0x59c0ff:
        R.sub((R.eax >>> 0), 0x61a8, 32); // 59c0ff: cmp eax, 0x61a8
        if (R.cBE) { pc = 0x59c10f; continue; } // 59c104: jbe 0x59c10f
        pc = 0x59c106; continue;
      case 0x59c106:
        R.m.w32(((R.esi) | 0) >>> 0, 0x61a8); // 59c106: mov dword ptr [esi], 0x61a8
        pc = 0x59c10c; continue;
      case 0x59c10c:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 59c10c: mov dword ptr [esi + 4], edi
        pc = 0x59c10f; continue;
      case 0x59c10f:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59c10f: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59c113: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c119: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x167, 32)) | 0; // 59c11a: add esi, 0x167
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 59c120: add ebx, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59c126: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 59c128: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x59bf09; continue; } // 59c12c: jl 0x59bf09
        pc = 0x59c132; continue;
      case 0x59c132:
        pc = 0x59c137; continue; // 59c132: jmp 0x59c137
      case 0x59c134:
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 59c134: or ebp, 0xffffffff
        pc = 0x59c137; continue;
      case 0x59c137:
        R.ebx = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 59c137: mov ebx, dword ptr [esp + 0x154]
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 59c13e: lea ecx, [esp + 0x5c]
        R.push(0x1); // 59c142: push 1
        R.push((R.ecx >>> 0)); // 59c144: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 59c145: mov ecx, ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 59c147: call 0x54c5b0
        R.esi = ((R.eax >>> 0)) | 0; // 59c14c: mov esi, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 59c14e: mov ecx, ebx
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, 0x4); // 59c150: mov dword ptr [esp + 0x14c], 4
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 59c15b: call 0x54cfb0
        R.ecx = ((R.esi >>> 0)) | 0; // 59c160: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 59c162: mov bl, al
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 59c164: call 0x54cfb0
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 59c169: cmp bl, al
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, (R.ebp >>> 0)); // 59c16b: mov dword ptr [esp + 0x14c], ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 59c172: setne al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59c175: test al, al
        if (R.zf) { pc = 0x59cca6; continue; } // 59c177: je 0x59cca6
        pc = 0x59c17d; continue;
      case 0x59c17d:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59c17d: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59c181: mov eax, dword ptr [0xae235c]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59c186: mov ebx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 59c18c: mov dword ptr [esp + 0x20], 0
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59c194: mov ebp, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c196: test eax, eax
        if (R.cLE) { pc = 0x59cda9; continue; } // 59c198: jle 0x59cda9
        pc = 0x59c19e; continue;
      case 0x59c19e:
        R.push((R.ebx >>> 0)); // 59c19e: push ebx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59c19f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c1a4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c1a7: test eax, eax
        if (!R.zf) { pc = 0x59cda9; continue; } // 59c1a9: jne 0x59cda9
        pc = 0x59c1af; continue;
      case 0x59c1af:
        R.ecx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 59c1af: mov ecx, dword ptr [ebx + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59c1b2: test ecx, ecx
        if (R.zf) { pc = 0x59cc7e; continue; } // 59c1b4: je 0x59cc7e
        pc = 0x59c1ba; continue;
      case 0x59c1ba:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 59c1ba: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c1bd: test eax, eax
        if (R.zf) { pc = 0x59cc7e; continue; } // 59c1bf: je 0x59cc7e
        pc = 0x59c1c5; continue;
      case 0x59c1c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c1c5: mov al, byte ptr [eax + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59c1cb: test al, al
        if (R.zf) { pc = 0x59c1e3; continue; } // 59c1cd: je 0x59c1e3
        pc = 0x59c1cf; continue;
      case 0x59c1cf:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59c1cf: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 59c1d1: mov edx, dword ptr [0x9cf764]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 59c1d7: cmp ecx, edx
        if (R.zf) { pc = 0x59cc7e; continue; } // 59c1d9: je 0x59cc7e
        pc = 0x59c1df; continue;
      case 0x59c1df:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59c1df: test al, al
        if (!R.zf) { pc = 0x59c1f2; continue; } // 59c1e1: jne 0x59c1f2
        pc = 0x59c1e3; continue;
      case 0x59c1e3:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1388, 16); // 59c1e3: cmp word ptr [ebx + 0x80], 0x1388
        if (R.cL) { pc = 0x59cc7e; continue; } // 59c1ec: jl 0x59cc7e
        pc = 0x59c1f2; continue;
      case 0x59c1f2:
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 59c1f2: lea edx, [esp + 0x3c]
        R.push(0x1); // 59c1f6: push 1
        R.push((R.edx >>> 0)); // 59c1f8: push edx
        R.push((R.ebx >>> 0)); // 59c1f9: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 59c1fa: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 59c1ff: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c202: test eax, eax
        if (R.zf) { pc = 0x59c212; continue; } // 59c204: je 0x59c212
        pc = 0x59c206; continue;
      case 0x59c206:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 59c206: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c20a: test eax, eax
        if (R.zf) { pc = 0x59cc7e; continue; } // 59c20c: je 0x59cc7e
        pc = 0x59c212; continue;
      case 0x59c212:
        R.ecx = ((R.ebp >>> 0)) | 0; // 59c212: mov ecx, ebp
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 59c214: call 0x5986b0
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 59c219: cmp al, 0xfe
        if (!R.zf) { pc = 0x59c3d4; continue; } // 59c21b: jne 0x59c3d4
        pc = 0x59c221; continue;
      case 0x59c221:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c221: movsx eax, word ptr [ebx + 0x80]
        R.push((R.eax >>> 0)); // 59c228: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c229: call 0x90cfc0
        R.push(0x4e20); // 59c22e: push 0x4e20
        R.esi = ((R.eax >>> 0)) | 0; // 59c233: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c235: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c23a: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 59c23d: cmp esi, eax
        if (R.cLE) { pc = 0x59c3d4; continue; } // 59c23f: jle 0x59c3d4
        pc = 0x59c245; continue;
      case 0x59c245:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 59c245: mov ecx, dword ptr [0xb6b7c8]
        R.push((R.ebx >>> 0)); // 59c24b: push ebx
        R.call(0x74ae60, { n: 1, thisEcx: false, calleeClean: true }); // 59c24c: call 0x74ae60
        R.ecx = (((R.ebx + 0xd7) | 0)) | 0; // 59c251: lea ecx, [ebx + 0xd7]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x32); // 59c257: mov dword ptr [esp + 0x38], 0x32
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59c25f: mov dword ptr [esp + 0x10], ecx
        pc = 0x59c263; continue;
      case 0x59c263:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59c263: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59c267: mov esi, dword ptr [edx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59c269: test esi, esi
        if (R.zf) { pc = 0x59c3ba; continue; } // 59c26b: je 0x59c3ba
        pc = 0x59c271; continue;
      case 0x59c271:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 59c271: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c274: test eax, eax
        if (R.zf) { pc = 0x59c3ba; continue; } // 59c276: je 0x59c3ba
        pc = 0x59c27c; continue;
      case 0x59c27c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 59c27c: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 59c282: push ebx
        R.push((R.esi >>> 0)); // 59c283: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 59c284: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c289: test eax, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 59c28b: mov dword ptr [esp + 0x34], eax
        if (R.zf) { pc = 0x59c3ba; continue; } // 59c28f: je 0x59c3ba
        pc = 0x59c295; continue;
      case 0x59c295:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c295: mov al, byte ptr [eax + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 59c298: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 59c29a: cmp al, 0x70
        if (R.zf) { pc = 0x59c3ba; continue; } // 59c29c: je 0x59c3ba
        pc = 0x59c2a2; continue;
      case 0x59c2a2:
        R.push((R.ebx >>> 0)); // 59c2a2: push ebx
        R.push((R.esi >>> 0)); // 59c2a3: push esi
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 59c2a4: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c2a9: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c2ac: test eax, eax
        if (!R.zf) { pc = 0x59c3ba; continue; } // 59c2ae: jne 0x59c3ba
        pc = 0x59c2b4; continue;
      case 0x59c2b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c2b4: mov al, byte ptr [esi + 0x18]
        R.edi = (0xa) | 0; // 59c2b7: mov edi, 0xa
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 59c2bc: cmp al, 0x15
        if (!R.cL) { pc = 0x59c2c7; continue; } // 59c2be: jge 0x59c2c7
        pc = 0x59c2c0; continue;
      case 0x59c2c0:
        R.edi = (0xf) | 0; // 59c2c0: mov edi, 0xf
        pc = 0x59c313; continue; // 59c2c5: jmp 0x59c313
      case 0x59c2c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x18, 8); // 59c2c7: cmp al, 0x18
        if (!R.cL) { pc = 0x59c2d2; continue; } // 59c2c9: jge 0x59c2d2
        pc = 0x59c2cb; continue;
      case 0x59c2cb:
        R.edi = (0xd) | 0; // 59c2cb: mov edi, 0xd
        pc = 0x59c313; continue; // 59c2d0: jmp 0x59c313
      case 0x59c2d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 59c2d2: cmp al, 0x20
        if (R.cLE) { pc = 0x59c2dd; continue; } // 59c2d4: jle 0x59c2dd
        pc = 0x59c2d6; continue;
      case 0x59c2d6:
        R.edi = (0xb) | 0; // 59c2d6: mov edi, 0xb
        pc = 0x59c313; continue; // 59c2db: jmp 0x59c313
      case 0x59c2dd:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 59c2dd: mov ecx, dword ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c2e1: mov al, byte ptr [ecx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 59c2e4: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 59c2e6: cmp al, 0x10
        if (R.zf) { pc = 0x59c2f2; continue; } // 59c2e8: je 0x59c2f2
        pc = 0x59c2ea; continue;
      case 0x59c2ea:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 59c2ea: cmp al, 0x20
        if (R.zf) { pc = 0x59c2f2; continue; } // 59c2ec: je 0x59c2f2
        pc = 0x59c2ee; continue;
      case 0x59c2ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 59c2ee: cmp al, 0x30
        if (!R.zf) { pc = 0x59c313; continue; } // 59c2f0: jne 0x59c313
        pc = 0x59c2f2; continue;
      case 0x59c2f2:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 59c2f2: mov edx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59c2f5: mov ax, word ptr [edx + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb2, 16); // 59c2f9: cmp ax, 0xcb2
        if (R.cLE) { pc = 0x59c313; continue; } // 59c2fd: jle 0x59c313
        pc = 0x59c2ff; continue;
      case 0x59c2ff:
        R.sub(((R.eax >>> 0) & 0xffff), 0x128e, 16); // 59c2ff: cmp ax, 0x128e
        if (R.cL) { pc = 0x59c30e; continue; } // 59c303: jl 0x59c30e
        pc = 0x59c305; continue;
      case 0x59c305:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 16); // 59c305: cmp ax, word ptr [ebx + 0x80]
        if (!R.cL) { pc = 0x59c313; continue; } // 59c30c: jge 0x59c313
        pc = 0x59c30e; continue;
      case 0x59c30e:
        R.edi = (0x5) | 0; // 59c30e: mov edi, 5
        pc = 0x59c313; continue;
      case 0x59c313:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xf, 8); // 59c313: cmp byte ptr [esi + 0x57], 0xf
        if (R.cLE) { pc = 0x59c349; continue; } // 59c317: jle 0x59c349
        pc = 0x59c319; continue;
      case 0x59c319:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 59c319: movsx ax, byte ptr [esi + 0x59]
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 59c31e: mov edx, dword ptr [ebx + 0xcf]
        R.ecx = (0x15) | 0; // 59c324: mov ecx, 0x15
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c329: sub ecx, eax
        R.push((R.esi >>> 0)); // 59c32b: push esi
        R.push((R.edx >>> 0)); // 59c32c: push edx
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 59c32d: add edi, ecx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 59c32f: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c334: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c337: test eax, eax
        if (R.zf) { pc = 0x59c349; continue; } // 59c339: je 0x59c349
        pc = 0x59c33b; continue;
      case 0x59c33b:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 59c33b: movsx ax, byte ptr [esi + 0x5b]
        R.ecx = (0x14) | 0; // 59c340: mov ecx, 0x14
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c345: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 59c347: add edi, ecx
        pc = 0x59c349; continue;
      case 0x59c349:
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 59c349: mov edx, dword ptr [ebx + 0xcf]
        R.push((R.esi >>> 0)); // 59c34f: push esi
        R.push((R.edx >>> 0)); // 59c350: push edx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 59c351: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c356: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c359: test eax, eax
        if (R.zf) { pc = 0x59c376; continue; } // 59c35b: je 0x59c376
        pc = 0x59c35d; continue;
      case 0x59c35d:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 59c35d: movsx eax, byte ptr [esi + 0x59]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c361: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c365: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * -0.5; // 59c369: fmul qword ptr [0x969540]
        R.ftol(); // 59c36f: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c374: add edi, eax
        pc = 0x59c376; continue;
      case 0x59c376:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 59c376: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1676, 16); // 59c379: cmp word ptr [ecx + 0xb], 0x1676
        if (R.cLE) { pc = 0x59c38a; continue; } // 59c37f: jle 0x59c38a
        pc = 0x59c381; continue;
      case 0x59c381:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 59c381: cmp byte ptr [esi + 0x57], 0xa
        if (!R.cL) { pc = 0x59c38a; continue; } // 59c385: jge 0x59c38a
        pc = 0x59c387; continue;
      case 0x59c387:
        R.edi = (R.sub((R.edi >>> 0), 0x3, 32)) | 0; // 59c387: sub edi, 3
        pc = 0x59c38a; continue;
      case 0x59c38a:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 59c38a: movsx dx, byte ptr [esi + 0x5a]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 59c38f: sub edi, edx
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59c391: movsx eax, di
        R.push((R.eax >>> 0)); // 59c394: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c395: call 0x90cfc0
        R.push(0x14); // 59c39a: push 0x14
        R.esi = ((R.eax >>> 0)) | 0; // 59c39c: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c39e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c3a3: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 59c3a6: cmp esi, eax
        if (R.cLE) { pc = 0x59c3ba; continue; } // 59c3a8: jle 0x59c3ba
        pc = 0x59c3aa; continue;
      case 0x59c3aa:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 59c3aa: mov ecx, dword ptr [esp + 0x34]
        R.push(0x0); // 59c3ae: push 0
        R.push(0x400000); // 59c3b0: push 0x400000
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 59c3b5: call 0x867700
        pc = 0x59c3ba; continue;
      case 0x59c3ba:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 59c3ba: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 59c3be: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 59c3c2: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 59c3c5: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59c3c6: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 59c3ca: mov dword ptr [esp + 0x38], eax
        if (!R.zf) { pc = 0x59c263; continue; } // 59c3ce: jne 0x59c263
        pc = 0x59c3d4; continue;
      case 0x59c3d4:
        R.ecx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 59c3d4: mov ecx, dword ptr [ebx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59c3d7: test ecx, ecx
        if (R.zf) { pc = 0x59c438; continue; } // 59c3d9: je 0x59c438
        pc = 0x59c3db; continue;
      case 0x59c3db:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c3db: mov dl, byte ptr [ecx + 0x4c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 59c3de: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 59c3e0: test dl, dl
        if (R.zf) { pc = 0x59c3e9; continue; } // 59c3e2: je 0x59c3e9
        pc = 0x59c3e4; continue;
      case 0x59c3e4:
        R.eax = (0x30d4) | 0; // 59c3e4: mov eax, 0x30d4
        pc = 0x59c3e9; continue;
      case 0x59c3e9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c3e9: mov dl, byte ptr [ecx + 0x4d]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 59c3ec: test dl, dl
        if (R.zf) { pc = 0x59c407; continue; } // 59c3ee: je 0x59c407
        pc = 0x59c3f0; continue;
      case 0x59c3f0:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x1194, 16); // 59c3f0: cmp word ptr [ebx + 0x80], 0x1194
        if (R.cLE) { pc = 0x59c402; continue; } // 59c3f9: jle 0x59c402
        pc = 0x59c3fb; continue;
      case 0x59c3fb:
        R.eax = (R.add((R.eax >>> 0), 0x30d4, 32)) | 0; // 59c3fb: add eax, 0x30d4
        pc = 0x59c407; continue; // 59c400: jmp 0x59c407
      case 0x59c402:
        R.eax = (R.add((R.eax >>> 0), 0x1d4c, 32)) | 0; // 59c402: add eax, 0x1d4c
        pc = 0x59c407; continue;
      case 0x59c407:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c407: test eax, eax
        if (R.zf) { pc = 0x59c438; continue; } // 59c409: je 0x59c438
        pc = 0x59c40b; continue;
      case 0x59c40b:
        R.edx = (R.m.u32(((R.ebp + 0x12c) | 0) >>> 0)) | 0; // 59c40b: mov edx, dword ptr [ebp + 0x12c]
        R.esi = (R.m.u32(((R.ebp + 0x8c) | 0) >>> 0)) | 0; // 59c411: mov esi, dword ptr [ebp + 0x8c]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c417: mov ecx, dword ptr [ebp]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c41a: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c41c: add esi, eax
        R.m.w32(((R.ebp + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59c41e: mov dword ptr [ebp + 0x12c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59c424: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c425: sub ecx, eax
        R.m.w32(((R.ebp + 0x8c) | 0) >>> 0, (R.esi >>> 0)); // 59c427: mov dword ptr [ebp + 0x8c], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 59c42d: mov dword ptr [ebp], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c430: mov eax, dword ptr [ebp + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c433: sbb eax, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59c435: mov dword ptr [ebp + 4], eax
        pc = 0x59c438; continue;
      case 0x59c438:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x7f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c438: mov al, byte ptr [ebx + 0x7f]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 59c43b: cmp al, 6
        if (!R.cL) { pc = 0x59c44d; continue; } // 59c43d: jge 0x59c44d
        pc = 0x59c43f; continue;
      case 0x59c43f:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59c43f: movsx eax, al
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 59c442: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 59c445: lea eax, [eax + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 59c448: shl eax, 4
        pc = 0x59c48d; continue; // 59c44b: jmp 0x59c48d
      case 0x59c44d:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 59c44d: cmp al, 0x10
        if (!R.cL) { pc = 0x59c465; continue; } // 59c44f: jge 0x59c465
        pc = 0x59c451; continue;
      case 0x59c451:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59c451: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 59c454: sub eax, 2
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 59c457: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 59c45a: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c45d: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59c460: shl eax, 3
        pc = 0x59c48d; continue; // 59c463: jmp 0x59c48d
      case 0x59c465:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 59c465: cmp al, 0x14
        if (R.cL) { pc = 0x59c47b; continue; } // 59c467: jl 0x59c47b
        pc = 0x59c469; continue;
      case 0x59c469:
        R.sub(R.m.u16(((R.ebx + 0x80) | 0) >>> 0), 0x186a, 16); // 59c469: cmp word ptr [ebx + 0x80], 0x186a
        if (R.cL) { pc = 0x59c47b; continue; } // 59c472: jl 0x59c47b
        pc = 0x59c474; continue;
      case 0x59c474:
        R.eax = (0x9c40) | 0; // 59c474: mov eax, 0x9c40
        pc = 0x59c48d; continue; // 59c479: jmp 0x59c48d
      case 0x59c47b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 59c47b: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 59c47e: sub eax, 0xc
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 59c481: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 59c484: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c487: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 59c48a: shl eax, 5
        pc = 0x59c48d; continue;
      case 0x59c48d:
        R.edx = (R.m.u32(((R.ebp + 0x8c) | 0) >>> 0)) | 0; // 59c48d: mov edx, dword ptr [ebp + 0x8c]
        R.ecx = (R.m.u32(((R.ebp + 0x12c) | 0) >>> 0)) | 0; // 59c493: mov ecx, dword ptr [ebp + 0x12c]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c499: mov edi, dword ptr [ebp]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c49c: add edx, eax
        R.m.w32(((R.ebp + 0x8c) | 0) >>> 0, (R.edx >>> 0)); // 59c49e: mov dword ptr [ebp + 0x8c], edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c4a4: add ecx, eax
        R.edx = R.eax < 0 ? -1 : 0; // 59c4a6: cdq 
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c4a7: sub edi, eax
        R.m.w32(((R.ebp + 0x12c) | 0) >>> 0, (R.ecx >>> 0)); // 59c4a9: mov dword ptr [ebp + 0x12c], ecx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 59c4af: mov dword ptr [ebp], edi
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c4b2: mov esi, dword ptr [ebp + 4]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c4b5: sbb esi, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 59c4b7: mov dword ptr [ebp + 4], esi
        R.edx = (R.m.u32(((R.ebx + 0x57) | 0) >>> 0)) | 0; // 59c4ba: mov edx, dword ptr [ebx + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 59c4bd: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59c4c3: mov eax, dword ptr [edx]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 59c4c5: cmp dword ptr [ecx + eax*4], 0
        if (!R.zf) { pc = 0x59c516; continue; } // 59c4c9: jne 0x59c516
        pc = 0x59c4cb; continue;
      case 0x59c4cb:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c4cb: movsx edx, word ptr [ebx + 0x80]
        { const p = BigInt(((R.m.u32(((R.ebx + 0x73) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 59c4d2: imul edx, dword ptr [ebx + 0x73]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 59c4d6: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c4da: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.005; // 59c4de: fmul qword ptr [0x968ef0]
        R.ftol(); // 59c4e4: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x140) | 0) >>> 0)) | 0; // 59c4e9: mov edx, dword ptr [ebp + 0x140]
        R.esi = (R.m.u32(((R.ebp + 0xa0) | 0) >>> 0)) | 0; // 59c4ef: mov esi, dword ptr [ebp + 0xa0]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c4f5: mov ecx, dword ptr [ebp]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c4f8: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c4fa: add esi, eax
        R.m.w32(((R.ebp + 0x140) | 0) >>> 0, (R.edx >>> 0)); // 59c4fc: mov dword ptr [ebp + 0x140], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59c502: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c503: add ecx, eax
        R.m.w32(((R.ebp + 0xa0) | 0) >>> 0, (R.esi >>> 0)); // 59c505: mov dword ptr [ebp + 0xa0], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 59c50b: mov dword ptr [ebp], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c50e: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c511: adc eax, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59c513: mov dword ptr [ebp + 4], eax
        pc = 0x59c516; continue;
      case 0x59c516:
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c516: mov esi, dword ptr [ebp + 4]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c519: mov edi, dword ptr [ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 59c51c: test esi, esi
        if (R.cL) { pc = 0x59c56f; continue; } // 59c51e: jl 0x59c56f
        pc = 0x59c520; continue;
      case 0x59c520:
        if (!R.cLE) { pc = 0x59c526; continue; } // 59c520: jg 0x59c526
        pc = 0x59c522; continue;
      case 0x59c522:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 59c522: test edi, edi
        if (R.cBE) { pc = 0x59c56f; continue; } // 59c524: jbe 0x59c56f
        pc = 0x59c526; continue;
      case 0x59c526:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c526: mov esi, dword ptr [ebp]
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c529: mov edi, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.esi >>> 0)); // 59c52c: mov dword ptr [esp + 0x54], esi
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edi >>> 0)); // 59c530: mov dword ptr [esp + 0x58], edi
        R.fpush(R.i64(((R.esp + 0x54) | 0))); // 59c534: fild qword ptr [esp + 0x54]
        R.st[0] = R.st[0] * 0.0025; // 59c538: fmul qword ptr [0x969028]
        R.ftol(); // 59c53e: call 0x945640
        R.edx = (R.m.u32(((R.ebp + 0x150) | 0) >>> 0)) | 0; // 59c543: mov edx, dword ptr [ebp + 0x150]
        R.ecx = (R.m.u32(((R.ebp + 0xb0) | 0) >>> 0)) | 0; // 59c549: mov ecx, dword ptr [ebp + 0xb0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c54f: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c551: add ecx, eax
        R.m.w32(((R.ebp + 0x150) | 0) >>> 0, (R.edx >>> 0)); // 59c553: mov dword ptr [ebp + 0x150], edx
        R.m.w32(((R.ebp + 0xb0) | 0) >>> 0, (R.ecx >>> 0)); // 59c559: mov dword ptr [ebp + 0xb0], ecx
        R.edx = R.eax < 0 ? -1 : 0; // 59c55f: cdq 
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 59c560: add eax, esi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c562: adc edx, edi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 59c564: mov dword ptr [ebp], eax
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 59c567: mov dword ptr [ebp + 4], edx
        pc = 0x59c62d; continue; // 59c56a: jmp 0x59c62d
      case 0x59c56f:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c56f: movsx ecx, word ptr [ebx + 0x80]
        R.eax = ((R.ecx >>> 0)) | 0; // 59c576: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 59c578: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 59c57a: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59c57d: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c57f: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c582: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 59c585: shl eax, 3
        R.edx = R.eax < 0 ? -1 : 0; // 59c588: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 59c589: cmp esi, edx
        if (R.cL) { pc = 0x59c5ad; continue; } // 59c58b: jl 0x59c5ad
        pc = 0x59c58d; continue;
      case 0x59c58d:
        if (!R.cLE) { pc = 0x59c593; continue; } // 59c58d: jg 0x59c593
        pc = 0x59c58f; continue;
      case 0x59c58f:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 59c58f: cmp edi, eax
        if (R.cBE) { pc = 0x59c5ad; continue; } // 59c591: jbe 0x59c5ad
        pc = 0x59c593; continue;
      case 0x59c593:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c593: mov esi, dword ptr [ebp]
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c596: mov edi, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 59c599: mov dword ptr [esp + 0x4c], esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 59c59d: mov dword ptr [esp + 0x50], edi
        R.fpush(R.i64(((R.esp + 0x4c) | 0))); // 59c5a1: fild qword ptr [esp + 0x4c]
        R.st[0] = R.st[0] * 0.012; // 59c5a5: fmul qword ptr [0x96a718]
        pc = 0x59c5ff; continue; // 59c5ab: jmp 0x59c5ff
      case 0x59c5ad:
        R.eax = ((R.ecx >>> 0)) | 0; // 59c5ad: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 59c5af: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 59c5b1: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59c5b4: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c5b6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c5b9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59c5bc: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 59c5bf: shl eax, 2
        R.edx = R.eax < 0 ? -1 : 0; // 59c5c2: cdq 
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 59c5c3: cmp esi, edx
        if (R.cL) { pc = 0x59c5e7; continue; } // 59c5c5: jl 0x59c5e7
        pc = 0x59c5c7; continue;
      case 0x59c5c7:
        if (!R.cLE) { pc = 0x59c5cd; continue; } // 59c5c7: jg 0x59c5cd
        pc = 0x59c5c9; continue;
      case 0x59c5c9:
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 59c5c9: cmp edi, eax
        if (R.cBE) { pc = 0x59c5e7; continue; } // 59c5cb: jbe 0x59c5e7
        pc = 0x59c5cd; continue;
      case 0x59c5cd:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c5cd: mov esi, dword ptr [ebp]
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c5d0: mov edi, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.esi >>> 0)); // 59c5d3: mov dword ptr [esp + 0x44], esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 59c5d7: mov dword ptr [esp + 0x48], edi
        R.fpush(R.i64(((R.esp + 0x44) | 0))); // 59c5db: fild qword ptr [esp + 0x44]
        R.st[0] = R.st[0] * 0.018; // 59c5df: fmul qword ptr [0x96a710]
        pc = 0x59c5ff; continue; // 59c5e5: jmp 0x59c5ff
      case 0x59c5e7:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c5e7: mov esi, dword ptr [ebp]
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c5ea: mov edi, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 59c5ed: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 59c5f1: mov dword ptr [esp + 0x28], edi
        R.fpush(R.i64(((R.esp + 0x24) | 0))); // 59c5f5: fild qword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.024; // 59c5f9: fmul qword ptr [0x96a708]
        pc = 0x59c5ff; continue;
      case 0x59c5ff:
        R.st[0] = -R.st[0]; // 59c5ff: fchs 
        R.ftol(); // 59c601: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0x84) | 0) >>> 0)) | 0; // 59c606: mov ecx, dword ptr [ebp + 0x84]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c60c: add ecx, eax
        R.m.w32(((R.ebp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 59c60e: mov dword ptr [ebp + 0x84], ecx
        R.edx = (R.m.u32(((R.ebp + 0x124) | 0) >>> 0)) | 0; // 59c614: mov edx, dword ptr [ebp + 0x124]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c61a: add edx, eax
        R.m.w32(((R.ebp + 0x124) | 0) >>> 0, (R.edx >>> 0)); // 59c61c: mov dword ptr [ebp + 0x124], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59c622: cdq 
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c623: sub esi, eax
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c625: sbb edi, edx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 59c627: mov dword ptr [ebp], esi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 59c62a: mov dword ptr [ebp + 4], edi
        pc = 0x59c62d; continue;
      case 0x59c62d:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 59c62d: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c633: test eax, eax
        if (R.zf) { pc = 0x59c690; continue; } // 59c635: je 0x59c690
        pc = 0x59c637; continue;
      case 0x59c637:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59c637: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c63a: test eax, eax
        if (R.zf) { pc = 0x59c690; continue; } // 59c63c: je 0x59c690
        pc = 0x59c63e; continue;
      case 0x59c63e:
        R.ecx = (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 59c63e: movsx ecx, byte ptr [eax + 0xf]
        R.eax = (0x1f) | 0; // 59c642: mov eax, 0x1f
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 59c647: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59c649: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 59c64c: shl edx, 1
        R.push((R.edx >>> 0)); // 59c64e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c64f: call 0x90cfc0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c654: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 59c655: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 59c659: mov eax, dword ptr [ebx + 0xbf]
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 59c65f: fild dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59c663: mov ecx, dword ptr [eax + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 59c666: movsx edx, byte ptr [ecx + 0xf]
        R.st[0] = R.st[0] * 0.01; // 59c66a: fmul qword ptr [0x967898]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 59c670: inc edx
        R.st[0] = R.st[0] + 1.5; // 59c671: fadd qword ptr [0x968940]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 59c677: fstp dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 59c67b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c67c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c681: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c684: test eax, eax
        if (!R.zf) { pc = 0x59c6c9; continue; } // 59c686: jne 0x59c6c9
        pc = 0x59c688; continue;
      case 0x59c688:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 59c688: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.st[0]; // 59c68c: fadd st(0), st(0)
        pc = 0x59c6cd; continue; // 59c68e: jmp 0x59c6cd
      case 0x59c690:
        R.push(0x96); // 59c690: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c695: call 0x90cfc0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c69a: inc eax
        R.push(0xb); // 59c69b: push 0xb
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 59c69d: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 59c6a1: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.01; // 59c6a5: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 1.5; // 59c6ab: fadd qword ptr [0x968940]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 59c6b1: fstp dword ptr [esp + 0x18]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c6b5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59c6ba: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c6bd: test eax, eax
        if (!R.zf) { pc = 0x59c6c9; continue; } // 59c6bf: jne 0x59c6c9
        pc = 0x59c6c1; continue;
      case 0x59c6c1:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 59c6c1: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] + R.st[0]; // 59c6c5: fadd st(0), st(0)
        pc = 0x59c6cd; continue; // 59c6c7: jmp 0x59c6cd
      case 0x59c6c9:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 59c6c9: fld dword ptr [esp + 0x10]
        pc = 0x59c6cd; continue;
      case 0x59c6cd:
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 59c6cd: cmp byte ptr [ebx + 0x64], 1
        if (!R.zf) { pc = 0x59c6ee; continue; } // 59c6d1: jne 0x59c6ee
        pc = 0x59c6d3; continue;
      case 0x59c6d3:
        R.eax = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c6d3: movsx eax, word ptr [ebx + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x7d, 32)) | 0; // 59c6da: add eax, 0x7d
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c6dd: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c6e1: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 59c6e5: fmul st(1)
        R.ftol(); // 59c6e7: call 0x945640
        pc = 0x59c70d; continue; // 59c6ec: jmp 0x59c70d
      case 0x59c6ee:
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c6ee: movsx ecx, word ptr [ebx + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x32, 32)) | 0; // 59c6f5: add ecx, 0x32
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 59c6f8: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c6fc: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 59c700: fmul st(1)
        R.st[0] = R.st[0] * 0.25; // 59c702: fmul qword ptr [0x9689e0]
        R.ftol(); // 59c708: call 0x945640
        pc = 0x59c70d; continue;
      case 0x59c70d:
        R.edx = (R.m.u32(((R.ebp + 0x80) | 0) >>> 0)) | 0; // 59c70d: mov edx, dword ptr [ebp + 0x80]
        R.ecx = (R.m.u32(((R.ebp + 0x120) | 0) >>> 0)) | 0; // 59c713: mov ecx, dword ptr [ebp + 0x120]
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c719: mov edi, dword ptr [ebp]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c71c: add edx, eax
        R.m.w32(((R.ebp + 0x80) | 0) >>> 0, (R.edx >>> 0)); // 59c71e: mov dword ptr [ebp + 0x80], edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c724: add ecx, eax
        R.edx = R.eax < 0 ? -1 : 0; // 59c726: cdq 
        R.fpop(); // 59c727: fstp st(0)
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c729: sub edi, eax
        R.m.w32(((R.ebp + 0x120) | 0) >>> 0, (R.ecx >>> 0)); // 59c72b: mov dword ptr [ebp + 0x120], ecx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 59c731: mov dword ptr [ebp], edi
        R.esi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c734: mov esi, dword ptr [ebp + 4]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c737: sbb esi, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 59c739: mov dword ptr [ebp + 4], esi
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 59c73c: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c742: test eax, eax
        if (R.zf) { pc = 0x59c76a; continue; } // 59c744: je 0x59c76a
        pc = 0x59c746; continue;
      case 0x59c746:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 59c746: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c749: test eax, eax
        if (R.zf) { pc = 0x59c76a; continue; } // 59c74b: je 0x59c76a
        pc = 0x59c74d; continue;
      case 0x59c74d:
        R.eax = (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 59c74d: movsx eax, byte ptr [eax + 0xf]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 59c751: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 59c754: shl edx, 1
        R.push((R.edx >>> 0)); // 59c756: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c757: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c75c: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c75f: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c760: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c764: fild dword ptr [esp + 0x14]
        pc = 0x59c77d; continue; // 59c768: jmp 0x59c77d
      case 0x59c76a:
        R.push(0x64); // 59c76a: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c76c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c771: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c774: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c775: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c779: fild dword ptr [esp + 0x14]
        pc = 0x59c77d; continue;
      case 0x59c77d:
        R.st[0] = R.st[0] * 0.01; // 59c77d: fmul qword ptr [0x967898]
        R.sub(R.m.u8(((R.ebx + 0x64) | 0) >>> 0), 0x1, 8); // 59c783: cmp byte ptr [ebx + 0x64], 1
        R.st[0] = R.st[0] + 1.5; // 59c787: fadd qword ptr [0x968940]
        if (!R.zf) { pc = 0x59c7c2; continue; } // 59c78d: jne 0x59c7c2
        pc = 0x59c78f; continue;
      case 0x59c78f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59c78f: mov ax, word ptr [ebx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 59c796: cmp ax, 0x1388
        if (!R.cL) { pc = 0x59c7a9; continue; } // 59c79a: jge 0x59c7a9
        pc = 0x59c79c; continue;
      case 0x59c79c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59c79c: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c79f: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c7a3: fild dword ptr [esp + 0x14]
        pc = 0x59c7d1; continue; // 59c7a7: jmp 0x59c7d1
      case 0x59c7a9:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59c7a9: movsx ecx, ax
        R.ecx = (R.add((R.ecx >>> 0), 0x32, 32)) | 0; // 59c7ac: add ecx, 0x32
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 59c7af: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c7b3: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 59c7b7: fmul st(1)
        R.ftol(); // 59c7b9: call 0x945640
        R.fpop(); // 59c7be: fstp st(0)
        pc = 0x59c7ee; continue; // 59c7c0: jmp 0x59c7ee
      case 0x59c7c2:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59c7c2: movsx edx, word ptr [ebx + 0x80]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 59c7c9: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c7cd: fild dword ptr [esp + 0x14]
        pc = 0x59c7d1; continue;
      case 0x59c7d1:
        R.fpush(R.st[0]); // 59c7d1: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 59c7d3: fmul st(1)
        R.st[0] = R.st[0] * 0.0002; // 59c7d5: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] + 50.0; // 59c7db: fadd qword ptr [0x968ff8]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 59c7e1: fxch st(2)
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 59c7e3: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 59c7e5: fxch st(1)
        R.ftol(); // 59c7e7: call 0x945640
        R.fpop(); // 59c7ec: fstp st(0)
        pc = 0x59c7ee; continue;
      case 0x59c7ee:
        R.ecx = (R.m.u32(((R.ebp + 0xa4) | 0) >>> 0)) | 0; // 59c7ee: mov ecx, dword ptr [ebp + 0xa4]
        R.edi = (R.m.u32(((R.ebp + 0x144) | 0) >>> 0)) | 0; // 59c7f4: mov edi, dword ptr [ebp + 0x144]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c7fa: mov esi, dword ptr [ebp]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c7fd: add ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c7ff: add edi, eax
        R.m.w32(((R.ebp + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 59c801: mov dword ptr [ebp + 0xa4], ecx
        R.edx = R.eax < 0 ? -1 : 0; // 59c807: cdq 
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c808: add esi, eax
        R.m.w32(((R.ebp + 0x144) | 0) >>> 0, (R.edi >>> 0)); // 59c80a: mov dword ptr [ebp + 0x144], edi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 59c810: mov dword ptr [ebp], esi
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c813: mov ecx, dword ptr [ebp + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c816: adc ecx, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59c818: mov dword ptr [ebp + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x82) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c81b: mov al, byte ptr [ebx + 0x82]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59c821: test al, al
        if (R.zf) { pc = 0x59c8c0; continue; } // 59c823: je 0x59c8c0
        pc = 0x59c829; continue;
      case 0x59c829:
        R.push(0x64); // 59c829: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59c82b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59c830: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59c833: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c834: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59c838: mov ax, word ptr [ebx + 0x80]
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c83f: fild dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 59c843: cmp ax, 0x1388
        R.st[0] = R.st[0] * 0.01; // 59c847: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.75; // 59c84d: fadd qword ptr [0x969040]
        if (R.cLE) { pc = 0x59c86b; continue; } // 59c853: jle 0x59c86b
        pc = 0x59c855; continue;
      case 0x59c855:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59c855: movsx eax, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59c858: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c85c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.st[1]; // 59c860: fmul st(1)
        R.ftol(); // 59c862: call 0x945640
        R.fpop(); // 59c867: fstp st(0)
        pc = 0x59c893; continue; // 59c869: jmp 0x59c893
      case 0x59c86b:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 59c86b: movsx ecx, ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 59c86e: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59c872: fild dword ptr [esp + 0x14]
        R.fpush(R.st[0]); // 59c876: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 59c878: fmul st(1)
        R.st[0] = R.st[0] * 0.0002; // 59c87a: fmul qword ptr [0x96a600]
        R.st[0] = R.st[0] + 50.0; // 59c880: fadd qword ptr [0x968ff8]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 59c886: fxch st(2)
        R.st[2] = R.st[2] * R.st[0]; R.fpop(); // 59c888: fmulp st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 59c88a: fxch st(1)
        R.ftol(); // 59c88c: call 0x945640
        R.fpop(); // 59c891: fstp st(0)
        pc = 0x59c893; continue;
      case 0x59c893:
        R.edx = (R.m.u32(((R.ebp + 0x154) | 0) >>> 0)) | 0; // 59c893: mov edx, dword ptr [ebp + 0x154]
        R.esi = (R.m.u32(((R.ebp + 0xb4) | 0) >>> 0)) | 0; // 59c899: mov esi, dword ptr [ebp + 0xb4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59c89f: mov ecx, dword ptr [ebp]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c8a2: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59c8a4: add esi, eax
        R.m.w32(((R.ebp + 0x154) | 0) >>> 0, (R.edx >>> 0)); // 59c8a6: mov dword ptr [ebp + 0x154], edx
        R.edx = R.eax < 0 ? -1 : 0; // 59c8ac: cdq 
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59c8ad: add ecx, eax
        R.m.w32(((R.ebp + 0xb4) | 0) >>> 0, (R.esi >>> 0)); // 59c8af: mov dword ptr [ebp + 0xb4], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 59c8b5: mov dword ptr [ebp], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59c8b8: mov eax, dword ptr [ebp + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59c8bb: adc eax, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59c8bd: mov dword ptr [ebp + 4], eax
        pc = 0x59c8c0; continue;
      case 0x59c8c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c8c0: mov al, byte ptr [ebx + 0x64]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59c8c3: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c8c5: mov al, byte ptr [ebx + 0x6d]
        if (!R.zf) { pc = 0x59cb2f; continue; } // 59c8c8: jne 0x59cb2f
        pc = 0x59c8ce; continue;
      case 0x59c8ce:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59c8ce: test al, al
        if (!R.zf) { pc = 0x59c8f0; continue; } // 59c8d0: jne 0x59c8f0
        pc = 0x59c8d2; continue;
      case 0x59c8d2:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 59c8d2: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c8d5: test eax, eax
        if (R.zf) { pc = 0x59c8f0; continue; } // 59c8d7: je 0x59c8f0
        pc = 0x59c8d9; continue;
      case 0x59c8d9:
        R.fpush(R.m.s32(((R.eax + 0x3c) | 0) >>> 0)); // 59c8d9: fild dword ptr [eax + 0x3c]
        R.st[0] = R.st[0] * 1.5; // 59c8dc: fmul qword ptr [0x968940]
        R.ftol(); // 59c8e2: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59c8e7: mov dword ptr [esp + 0x10], eax
        pc = 0x59cb0b; continue; // 59c8eb: jmp 0x59cb0b
      case 0x59c8f0:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 59c8f0: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59c8f3: test eax, eax
        if (R.zf) { pc = 0x59cb03; continue; } // 59c8f5: je 0x59cb03
        pc = 0x59c8fb; continue;
      case 0x59c8fb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x165) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59c8fb: mov cl, byte ptr [ebp + 0x165]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 59c901: test cl, cl
        if (!R.zf) { pc = 0x59c97e; continue; } // 59c903: jne 0x59c97e
        pc = 0x59c905; continue;
      case 0x59c905:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59c905: mov eax, dword ptr [eax + 0x3c]
        R.sub((R.eax >>> 0), 0x11170, 32); // 59c908: cmp eax, 0x11170
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59c90d: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x59c922; continue; } // 59c911: jle 0x59c922
        pc = 0x59c913; continue;
      case 0x59c913:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c913: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.425; // 59c917: fmul qword ptr [0x96a700]
        pc = 0x59ca62; continue; // 59c91d: jmp 0x59ca62
      case 0x59c922:
        R.sub((R.eax >>> 0), 0xc350, 32); // 59c922: cmp eax, 0xc350
        if (R.cLE) { pc = 0x59c938; continue; } // 59c927: jle 0x59c938
        pc = 0x59c929; continue;
      case 0x59c929:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c929: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.375; // 59c92d: fmul qword ptr [0x968fa8]
        pc = 0x59ca62; continue; // 59c933: jmp 0x59ca62
      case 0x59c938:
        R.sub((R.eax >>> 0), 0x6b6c, 32); // 59c938: cmp eax, 0x6b6c
        if (R.cLE) { pc = 0x59c94e; continue; } // 59c93d: jle 0x59c94e
        pc = 0x59c93f; continue;
      case 0x59c93f:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c93f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.325; // 59c943: fmul qword ptr [0x96a6f8]
        pc = 0x59ca62; continue; // 59c949: jmp 0x59ca62
      case 0x59c94e:
        R.sub((R.eax >>> 0), 0x5208, 32); // 59c94e: cmp eax, 0x5208
        if (R.cLE) { pc = 0x59c964; continue; } // 59c953: jle 0x59c964
        pc = 0x59c955; continue;
      case 0x59c955:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c955: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.125; // 59c959: fmul qword ptr [0x96a5a8]
        pc = 0x59ca62; continue; // 59c95f: jmp 0x59ca62
      case 0x59c964:
        R.sub((R.eax >>> 0), 0x2710, 32); // 59c964: cmp eax, 0x2710
        if (!R.cLE) { pc = 0x59ca67; continue; } // 59c969: jg 0x59ca67
        pc = 0x59c96f; continue;
      case 0x59c96f:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c96f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.875; // 59c973: fmul qword ptr [0x96a678]
        pc = 0x59ca62; continue; // 59c979: jmp 0x59ca62
      case 0x59c97e:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59c97e: mov eax, dword ptr [eax + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 59c981: cmp cl, 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59c984: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x59c9fd; continue; } // 59c988: je 0x59c9fd
        pc = 0x59c98a; continue;
      case 0x59c98a:
        R.sub((R.eax >>> 0), 0x11170, 32); // 59c98a: cmp eax, 0x11170
        if (R.cLE) { pc = 0x59c9a0; continue; } // 59c98f: jle 0x59c9a0
        pc = 0x59c991; continue;
      case 0x59c991:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c991: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.375; // 59c995: fmul qword ptr [0x968fa8]
        pc = 0x59ca62; continue; // 59c99b: jmp 0x59ca62
      case 0x59c9a0:
        R.sub((R.eax >>> 0), 0xc350, 32); // 59c9a0: cmp eax, 0xc350
        if (R.cLE) { pc = 0x59c9b6; continue; } // 59c9a5: jle 0x59c9b6
        pc = 0x59c9a7; continue;
      case 0x59c9a7:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c9a7: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.325; // 59c9ab: fmul qword ptr [0x96a6f8]
        pc = 0x59ca62; continue; // 59c9b1: jmp 0x59ca62
      case 0x59c9b6:
        R.sub((R.eax >>> 0), 0x6b6c, 32); // 59c9b6: cmp eax, 0x6b6c
        if (R.cLE) { pc = 0x59c9cc; continue; } // 59c9bb: jle 0x59c9cc
        pc = 0x59c9bd; continue;
      case 0x59c9bd:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c9bd: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.275; // 59c9c1: fmul qword ptr [0x96a6f0]
        pc = 0x59ca62; continue; // 59c9c7: jmp 0x59ca62
      case 0x59c9cc:
        R.sub((R.eax >>> 0), 0x5208, 32); // 59c9cc: cmp eax, 0x5208
        if (R.cLE) { pc = 0x59c9e2; continue; } // 59c9d1: jle 0x59c9e2
        pc = 0x59c9d3; continue;
      case 0x59c9d3:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c9d3: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.025; // 59c9d7: fmul qword ptr [0x968fa0]
        pc = 0x59ca62; continue; // 59c9dd: jmp 0x59ca62
      case 0x59c9e2:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59c9e2: fild dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), 0x2710, 32); // 59c9e6: cmp eax, 0x2710
        if (R.cLE) { pc = 0x59c9f5; continue; } // 59c9eb: jle 0x59c9f5
        pc = 0x59c9ed; continue;
      case 0x59c9ed:
        R.st[0] = R.st[0] * 0.9; // 59c9ed: fmul qword ptr [0x9689d8]
        pc = 0x59ca62; continue; // 59c9f3: jmp 0x59ca62
      case 0x59c9f5:
        R.st[0] = R.st[0] * 0.775; // 59c9f5: fmul qword ptr [0x96a6e8]
        pc = 0x59ca62; continue; // 59c9fb: jmp 0x59ca62
      case 0x59c9fd:
        R.sub((R.eax >>> 0), 0x11170, 32); // 59c9fd: cmp eax, 0x11170
        if (R.cLE) { pc = 0x59ca10; continue; } // 59ca02: jle 0x59ca10
        pc = 0x59ca04; continue;
      case 0x59ca04:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca04: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.325; // 59ca08: fmul qword ptr [0x96a6f8]
        pc = 0x59ca62; continue; // 59ca0e: jmp 0x59ca62
      case 0x59ca10:
        R.sub((R.eax >>> 0), 0xc350, 32); // 59ca10: cmp eax, 0xc350
        if (R.cLE) { pc = 0x59ca23; continue; } // 59ca15: jle 0x59ca23
        pc = 0x59ca17; continue;
      case 0x59ca17:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca17: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.275; // 59ca1b: fmul qword ptr [0x96a6f0]
        pc = 0x59ca62; continue; // 59ca21: jmp 0x59ca62
      case 0x59ca23:
        R.sub((R.eax >>> 0), 0x6b6c, 32); // 59ca23: cmp eax, 0x6b6c
        if (R.cLE) { pc = 0x59ca36; continue; } // 59ca28: jle 0x59ca36
        pc = 0x59ca2a; continue;
      case 0x59ca2a:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca2a: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.225; // 59ca2e: fmul qword ptr [0x96a6e0]
        pc = 0x59ca62; continue; // 59ca34: jmp 0x59ca62
      case 0x59ca36:
        R.sub((R.eax >>> 0), 0x5208, 32); // 59ca36: cmp eax, 0x5208
        if (R.cLE) { pc = 0x59ca49; continue; } // 59ca3b: jle 0x59ca49
        pc = 0x59ca3d; continue;
      case 0x59ca3d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca3d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.975; // 59ca41: fmul qword ptr [0x96a6d8]
        pc = 0x59ca62; continue; // 59ca47: jmp 0x59ca62
      case 0x59ca49:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca49: fild dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), 0x2710, 32); // 59ca4d: cmp eax, 0x2710
        if (R.cLE) { pc = 0x59ca5c; continue; } // 59ca52: jle 0x59ca5c
        pc = 0x59ca54; continue;
      case 0x59ca54:
        R.st[0] = R.st[0] * 0.85; // 59ca54: fmul qword ptr [0x969520]
        pc = 0x59ca62; continue; // 59ca5a: jmp 0x59ca62
      case 0x59ca5c:
        R.st[0] = R.st[0] * 0.725; // 59ca5c: fmul qword ptr [0x96a6a0]
        pc = 0x59ca62; continue;
      case 0x59ca62:
        R.ftol(); // 59ca62: call 0x945640
        pc = 0x59ca67; continue;
      case 0x59ca67:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59ca67: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 59ca6b: mov eax, dword ptr [ebx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ca6e: test eax, eax
        if (R.zf) { pc = 0x59ca90; continue; } // 59ca70: je 0x59ca90
        pc = 0x59ca72; continue;
      case 0x59ca72:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59ca72: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf314) | 0) >>> 0)) | 0; // 59ca74: mov eax, dword ptr [0x9cf314]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 59ca79: cmp edx, eax
        if (!R.zf) { pc = 0x59ca90; continue; } // 59ca7b: jne 0x59ca90
        pc = 0x59ca7d; continue;
      case 0x59ca7d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca7d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.8; // 59ca81: fmul qword ptr [0x9689b0]
        R.ftol(); // 59ca87: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59ca8c: mov dword ptr [esp + 0x10], eax
        pc = 0x59ca90; continue;
      case 0x59ca90:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 59ca90: mov ax, word ptr [ebx + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1c52, 16); // 59ca97: cmp ax, 0x1c52
        if (R.cLE) { pc = 0x59cab2; continue; } // 59ca9b: jle 0x59cab2
        pc = 0x59ca9d; continue;
      case 0x59ca9d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59ca9d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.35; // 59caa1: fmul qword ptr [0x969588]
        R.ftol(); // 59caa7: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59caac: mov dword ptr [esp + 0x10], eax
        pc = 0x59cb0b; continue; // 59cab0: jmp 0x59cb0b
      case 0x59cab2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1676, 16); // 59cab2: cmp ax, 0x1676
        if (R.cLE) { pc = 0x59cacd; continue; } // 59cab6: jle 0x59cacd
        pc = 0x59cab8; continue;
      case 0x59cab8:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59cab8: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.25; // 59cabc: fmul qword ptr [0x968928]
        R.ftol(); // 59cac2: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59cac7: mov dword ptr [esp + 0x10], eax
        pc = 0x59cb0b; continue; // 59cacb: jmp 0x59cb0b
      case 0x59cacd:
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 59cacd: cmp ax, 0x109a
        if (R.cLE) { pc = 0x59cae8; continue; } // 59cad1: jle 0x59cae8
        pc = 0x59cad3; continue;
      case 0x59cad3:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59cad3: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.15; // 59cad7: fmul qword ptr [0x968980]
        R.ftol(); // 59cadd: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59cae2: mov dword ptr [esp + 0x10], eax
        pc = 0x59cb0b; continue; // 59cae6: jmp 0x59cb0b
      case 0x59cae8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x4e2, 16); // 59cae8: cmp ax, 0x4e2
        if (R.cLE) { pc = 0x59cb0b; continue; } // 59caec: jle 0x59cb0b
        pc = 0x59caee; continue;
      case 0x59caee:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 59caee: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.05; // 59caf2: fmul qword ptr [0x9689b8]
        R.ftol(); // 59caf8: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59cafd: mov dword ptr [esp + 0x10], eax
        pc = 0x59cb0b; continue; // 59cb01: jmp 0x59cb0b
      case 0x59cb03:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x9c4); // 59cb03: mov dword ptr [esp + 0x10], 0x9c4
        pc = 0x59cb0b; continue;
      case 0x59cb0b:
        R.push(0x19); // 59cb0b: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59cb0d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cb12: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59cb15: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59cb16: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59cb1a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.01; // 59cb1e: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.75; // 59cb24: fadd qword ptr [0x969040]
        pc = 0x59cbc0; continue; // 59cb2a: jmp 0x59cbc0
      case 0x59cb2f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59cb2f: test al, al
        if (!R.zf) { pc = 0x59cb3f; continue; } // 59cb31: jne 0x59cb3f
        pc = 0x59cb33; continue;
      case 0x59cb33:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 59cb33: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cb36: test eax, eax
        if (R.zf) { pc = 0x59cb3f; continue; } // 59cb38: je 0x59cb3f
        pc = 0x59cb3a; continue;
      case 0x59cb3a:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 59cb3a: mov eax, dword ptr [eax + 0x3c]
        pc = 0x59cb73; continue; // 59cb3d: jmp 0x59cb73
      case 0x59cb3f:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 59cb3f: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cb42: test eax, eax
        if (R.zf) { pc = 0x59cb6e; continue; } // 59cb44: je 0x59cb6e
        pc = 0x59cb46; continue;
      case 0x59cb46:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x165) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59cb46: mov cl, byte ptr [ebp + 0x165]
        R.fpush(R.m.s32(((R.eax + 0x3c) | 0) >>> 0)); // 59cb4c: fild dword ptr [eax + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 59cb4f: cmp cl, 1
        if (R.zf) { pc = 0x59cb61; continue; } // 59cb52: je 0x59cb61
        pc = 0x59cb54; continue;
      case 0x59cb54:
        R.st[0] = R.st[0] * 0.5; // 59cb54: fmul qword ptr [0x968968]
        R.ftol(); // 59cb5a: call 0x945640
        pc = 0x59cb73; continue; // 59cb5f: jmp 0x59cb73
      case 0x59cb61:
        R.st[0] = R.st[0] * 0.45; // 59cb61: fmul qword ptr [0x96a6a8]
        R.ftol(); // 59cb67: call 0x945640
        pc = 0x59cb73; continue; // 59cb6c: jmp 0x59cb73
      case 0x59cb6e:
        R.eax = (0x3e8) | 0; // 59cb6e: mov eax, 0x3e8
        pc = 0x59cb73; continue;
      case 0x59cb73:
        R.sub((R.eax >>> 0), 0x2ee, 32); // 59cb73: cmp eax, 0x2ee
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 59cb78: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x59cba1; continue; } // 59cb7c: jle 0x59cba1
        pc = 0x59cb7e; continue;
      case 0x59cb7e:
        R.eax = (R.add((R.eax >>> 0), 0xfffffd12, 32)) | 0; // 59cb7e: add eax, 0xfffffd12
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59cb83: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59cb87: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * -0.1; // 59cb8b: fmul qword ptr [0x969518]
        R.ftol(); // 59cb91: call 0x945640
        R.ecx = (0x2ee) | 0; // 59cb96: mov ecx, 0x2ee
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59cb9b: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 59cb9d: mov dword ptr [esp + 0x10], ecx
        pc = 0x59cba1; continue;
      case 0x59cba1:
        R.push(0x19); // 59cba1: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59cba3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cba8: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59cbab: inc eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59cbac: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 59cbb0: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.01; // 59cbb4: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] + 0.6; // 59cbba: fadd qword ptr [0x968e48]
        pc = 0x59cbc0; continue;
      case 0x59cbc0:
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 59cbc0: fimul dword ptr [esp + 0x10]
        R.ftol(); // 59cbc4: call 0x945640
        R.esi = (R.m.u32(((R.ebp + 0x8c) | 0) >>> 0)) | 0; // 59cbc9: mov esi, dword ptr [ebp + 0x8c]
        R.push(0x1); // 59cbcf: push 1
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 59cbd1: add esi, eax
        R.push((R.ebx >>> 0)); // 59cbd3: push ebx
        R.m.w32(((R.ebp + 0x8c) | 0) >>> 0, (R.esi >>> 0)); // 59cbd4: mov dword ptr [ebp + 0x8c], esi
        R.edx = (R.m.u32(((R.ebp + 0x12c) | 0) >>> 0)) | 0; // 59cbda: mov edx, dword ptr [ebp + 0x12c]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59cbe0: add edx, eax
        R.m.w32(((R.ebp + 0x12c) | 0) >>> 0, (R.edx >>> 0)); // 59cbe2: mov dword ptr [ebp + 0x12c], edx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 59cbe8: mov ecx, dword ptr [ebp]
        R.edx = R.eax < 0 ? -1 : 0; // 59cbeb: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 59cbec: sub ecx, eax
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 59cbee: mov dword ptr [ebp], ecx
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 59cbf1: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 59cbf4: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59cbf8: sbb eax, edx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 59cbfa: mov dword ptr [ebp + 4], eax
        R.call(0x59ed70, { n: 2, thisEcx: true, calleeClean: true }); // 59cbfd: call 0x59ed70
        R.eax = (((R.ebp + 0x70) | 0)) | 0; // 59cc02: lea eax, [ebp + 0x70]
        R.edi = (((R.ebp + 0x20) | 0)) | 0; // 59cc05: lea edi, [ebp + 0x20]
        R.ecx = (0x14) | 0; // 59cc08: mov ecx, 0x14
        R.esi = ((R.eax >>> 0)) | 0; // 59cc0d: mov esi, eax
        R.str('rep movsd'); // 59cc0f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 59cc11: xor ecx, ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 59cc13: mov dword ptr [eax], ecx
        R.m.w32(((R.ebp + 0x78) | 0) >>> 0, (R.ecx >>> 0)); // 59cc15: mov dword ptr [ebp + 0x78], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 59cc18: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.ebp + 0x9c) | 0) >>> 0, (R.ecx >>> 0)); // 59cc1b: mov dword ptr [ebp + 0x9c], ecx
        R.m.w32(((R.ebp + 0x80) | 0) >>> 0, (R.ecx >>> 0)); // 59cc21: mov dword ptr [ebp + 0x80], ecx
        R.m.w32(((R.ebp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 59cc27: mov dword ptr [ebp + 0x84], ecx
        R.m.w32(((R.ebp + 0x88) | 0) >>> 0, (R.ecx >>> 0)); // 59cc2d: mov dword ptr [ebp + 0x88], ecx
        R.m.w32(((R.ebp + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 59cc33: mov dword ptr [ebp + 0x8c], ecx
        R.m.w32(((R.ebp + 0x90) | 0) >>> 0, (R.ecx >>> 0)); // 59cc39: mov dword ptr [ebp + 0x90], ecx
        R.m.w32(((R.ebp + 0x94) | 0) >>> 0, (R.ecx >>> 0)); // 59cc3f: mov dword ptr [ebp + 0x94], ecx
        R.m.w32(((R.ebp + 0x98) | 0) >>> 0, (R.ecx >>> 0)); // 59cc45: mov dword ptr [ebp + 0x98], ecx
        R.m.w32(((R.ebp + 0xa0) | 0) >>> 0, (R.ecx >>> 0)); // 59cc4b: mov dword ptr [ebp + 0xa0], ecx
        R.m.w32(((R.ebp + 0x7c) | 0) >>> 0, (R.ecx >>> 0)); // 59cc51: mov dword ptr [ebp + 0x7c], ecx
        R.m.w32(((R.ebp + 0xa4) | 0) >>> 0, (R.ecx >>> 0)); // 59cc54: mov dword ptr [ebp + 0xa4], ecx
        R.m.w32(((R.ebp + 0xa8) | 0) >>> 0, (R.ecx >>> 0)); // 59cc5a: mov dword ptr [ebp + 0xa8], ecx
        R.m.w32(((R.ebp + 0xac) | 0) >>> 0, (R.ecx >>> 0)); // 59cc60: mov dword ptr [ebp + 0xac], ecx
        R.m.w32(((R.ebp + 0xb0) | 0) >>> 0, (R.ecx >>> 0)); // 59cc66: mov dword ptr [ebp + 0xb0], ecx
        R.m.w32(((R.ebp + 0xb4) | 0) >>> 0, (R.ecx >>> 0)); // 59cc6c: mov dword ptr [ebp + 0xb4], ecx
        R.m.w32(((R.ebp + 0xb8) | 0) >>> 0, (R.ecx >>> 0)); // 59cc72: mov dword ptr [ebp + 0xb8], ecx
        R.m.w32(((R.ebp + 0xbc) | 0) >>> 0, (R.ecx >>> 0)); // 59cc78: mov dword ptr [ebp + 0xbc], ecx
        pc = 0x59cc7e; continue;
      case 0x59cc7e:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 59cc7e: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59cc82: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59cc88: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x167, 32)) | 0; // 59cc89: add ebp, 0x167
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 59cc8f: add ebx, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59cc95: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 59cc97: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x59c19e; continue; } // 59cc9b: jl 0x59c19e
        pc = 0x59cca1; continue;
      case 0x59cca1:
        pc = 0x59cda9; continue; // 59cca1: jmp 0x59cda9
      case 0x59cca6:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59cca6: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59ccaa: mov ecx, dword ptr [0xae235c]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 59ccb0: mov esi, dword ptr [0xae23b4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 59ccb6: cmp ecx, edi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 59ccb8: mov eax, dword ptr [edx]
        if (R.cLE) { pc = 0x59cda9; continue; } // 59ccba: jle 0x59cda9
        pc = 0x59ccc0; continue;
      case 0x59ccc0:
        R.ebx = (((R.eax + 0x165) | 0)) | 0; // 59ccc0: lea ebx, [eax + 0x165]
        R.ebp = (0x109a) | 0; // 59ccc6: mov ebp, 0x109a
        pc = 0x59cccb; continue;
      case 0x59cccb:
        R.push((R.esi >>> 0)); // 59cccb: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59cccc: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59ccd1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ccd4: test eax, eax
        if (!R.zf) { pc = 0x59cda9; continue; } // 59ccd6: jne 0x59cda9
        pc = 0x59ccdc; continue;
      case 0x59ccdc:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 59ccdc: mov ecx, dword ptr [esi + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 59ccdf: test ecx, ecx
        if (R.zf) { pc = 0x59cd8f; continue; } // 59cce1: je 0x59cd8f
        pc = 0x59cce7; continue;
      case 0x59cce7:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 59cce7: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59ccea: test eax, eax
        if (R.zf) { pc = 0x59cd8f; continue; } // 59ccec: je 0x59cd8f
        pc = 0x59ccf2; continue;
      case 0x59ccf2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59ccf2: mov al, byte ptr [eax + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59ccf8: test al, al
        if (R.zf) { pc = 0x59cd0e; continue; } // 59ccfa: je 0x59cd0e
        pc = 0x59ccfc; continue;
      case 0x59ccfc:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59ccfc: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf764) | 0) >>> 0), 32); // 59ccfe: cmp edx, dword ptr [0x9cf764]
        if (R.zf) { pc = 0x59cd8f; continue; } // 59cd04: je 0x59cd8f
        pc = 0x59cd0a; continue;
      case 0x59cd0a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 59cd0a: test al, al
        if (!R.zf) { pc = 0x59cd19; continue; } // 59cd0c: jne 0x59cd19
        pc = 0x59cd0e; continue;
      case 0x59cd0e:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), 0x1388, 16); // 59cd0e: cmp word ptr [esi + 0x80], 0x1388
        if (R.cL) { pc = 0x59cd8f; continue; } // 59cd17: jl 0x59cd8f
        pc = 0x59cd19; continue;
      case 0x59cd19:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 59cd19: mov edx, dword ptr [0xadadfc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 59cd1f: test edx, edx
        if (R.zf) { pc = 0x59cd43; continue; } // 59cd21: je 0x59cd43
        pc = 0x59cd23; continue;
      case 0x59cd23:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59cd23: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59cd25: test eax, eax
        if (R.cLE) { pc = 0x59cd43; continue; } // 59cd27: jle 0x59cd43
        pc = 0x59cd29; continue;
      case 0x59cd29:
        R.ecx = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 59cd29: mov ecx, dword ptr [0xae2378]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 59cd2f: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 59cd30: cmp eax, ecx
        if (!R.cL) { pc = 0x59cd43; continue; } // 59cd32: jge 0x59cd43
        pc = 0x59cd34; continue;
      case 0x59cd34:
        R.sub(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 59cd34: cmp word ptr [esi + 0x80], bp
        if (!R.cL) { pc = 0x59cd43; continue; } // 59cd3b: jge 0x59cd43
        pc = 0x59cd3d; continue;
      case 0x59cd3d:
        R.sub(R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0), 0x0, 32); // 59cd3d: cmp dword ptr [edx + eax*4], 0
        if (R.zf) { pc = 0x59cd8f; continue; } // 59cd41: je 0x59cd8f
        pc = 0x59cd43; continue;
      case 0x59cd43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 59cd43: mov al, byte ptr [ebx]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 59cd45: cmp al, 2
        if (R.zf) { pc = 0x59cd4d; continue; } // 59cd47: je 0x59cd4d
        pc = 0x59cd49; continue;
      case 0x59cd49:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59cd49: cmp al, 1
        if (!R.zf) { pc = 0x59cd8f; continue; } // 59cd4b: jne 0x59cd8f
        pc = 0x59cd4d; continue;
      case 0x59cd4d:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 59cd4d: movsx edx, word ptr [esi + 0x80]
        R.ecx = (0x2af8) | 0; // 59cd54: mov ecx, 0x2af8
        R.eax = (0x10624dd3) | 0; // 59cd59: mov eax, 0x10624dd3
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 59cd5e: sub ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59cd60: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 59cd62: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 59cd65: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 59cd67: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 59cd6a: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 59cd6c: cmp edx, 0xa
        if (!R.cL) { pc = 0x59cd76; continue; } // 59cd6f: jge 0x59cd76
        pc = 0x59cd71; continue;
      case 0x59cd71:
        R.edx = (0xa) | 0; // 59cd71: mov edx, 0xa
        pc = 0x59cd76; continue;
      case 0x59cd76:
        R.push((R.edx >>> 0)); // 59cd76: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59cd77: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59cd7c: add esp, 4
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 59cd7f: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 59cd83: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 59cd85: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 59cd87: inc eax
        R.push((R.eax >>> 0)); // 59cd88: push eax
        R.push((R.esi >>> 0)); // 59cd89: push esi
        R.call(0x59ed70, { n: 2, thisEcx: true, calleeClean: true }); // 59cd8a: call 0x59ed70
        pc = 0x59cd8f; continue;
      case 0x59cd8f:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 59cd8f: mov eax, dword ptr [0xae235c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 59cd94: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x167, 32)) | 0; // 59cd95: add ebx, 0x167
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 59cd9b: add esi, 0x245
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 59cda1: cmp edi, eax
        if (R.cL) { pc = 0x59cccb; continue; } // 59cda3: jl 0x59cccb
        pc = 0x59cda9; continue;
      case 0x59cda9:
        R.ecx = (R.m.u32(((R.esp + 0x144) | 0) >>> 0)) | 0; // 59cda9: mov ecx, dword ptr [esp + 0x144]
        R.edi = (R.pop()) | 0; // 59cdb0: pop edi
        R.esi = (R.pop()) | 0; // 59cdb1: pop esi
        R.ebp = (R.pop()) | 0; // 59cdb2: pop ebp
        R.ebx = (R.pop()) | 0; // 59cdb3: pop ebx
        /* fs */ // 59cdb4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x140, 32)) | 0; // 59cdbb: add esp, 0x140
        return R.ret(1); // 59cdc1: ret 4
      default: throw new Error(`f_59b9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
