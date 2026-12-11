// 0x903890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 600a50=6, 77bbe0=2tc, 785790=2tc, 7862d0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_903890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x903890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x903890:
        R.push(0xffffffff); // 903890: push -1
        R.push(0x96523b); // 903892: push 0x96523b
        R.eax = (0) | 0; // 903897: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90389d: push eax
        /* fs */ // 90389e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2ec, 32)) | 0; // 9038a5: sub esp, 0x2ec
        R.push((R.ebx >>> 0)); // 9038ab: push ebx
        R.push((R.ebp >>> 0)); // 9038ac: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9038ad: xor bl, bl
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d1, 16); // 9038af: cmp word ptr [0xae2c92], 0x7d1
        R.push((R.esi >>> 0)); // 9038b8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9038b9: mov esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 9038bb: mov dword ptr [esp + 0x10], 0
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x64); // 9038c3: mov byte ptr [esp + 0xf], 0x64
        if (!R.zf) { pc = 0x9038d1; continue; } // 9038c8: jne 0x9038d1
        pc = 0x9038ca; continue;
      case 0x9038ca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9038ca: xor eax, eax
        pc = 0x903b29; continue; // 9038cc: jmp 0x903b29
      case 0x9038d1:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 9038d1: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9038d6: test eax, eax
        if (R.zf) { pc = 0x9038e7; continue; } // 9038d8: je 0x9038e7
        pc = 0x9038da; continue;
      case 0x9038da:
        R.ecx = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 9038da: mov ecx, dword ptr [0x9cf5bc]
        R.ebp = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 9038e0: mov ebp, dword ptr [eax + ecx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9038e3: test ebp, ebp
        if (!R.zf) { pc = 0x9038ee; continue; } // 9038e5: jne 0x9038ee
        pc = 0x9038e7; continue;
      case 0x9038e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9038e7: xor eax, eax
        pc = 0x903b29; continue; // 9038e9: jmp 0x903b29
      case 0x9038ee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9038ee: mov al, byte ptr [esi + 0x43f]
        R.push((R.edi >>> 0)); // 9038f4: push edi
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 9038f5: cmp al, 6
        if (!R.cL) { pc = 0x903a23; continue; } // 9038f7: jge 0x903a23
        pc = 0x9038fd; continue;
      case 0x9038fd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x50, 8); // 9038fd: cmp bl, 0x50
        if (!R.cL) { pc = 0x903a23; continue; } // 903900: jge 0x903a23
        pc = 0x903906; continue;
      case 0x903906:
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 903906: movsx edx, word ptr [ebp + 0x3e]
        R.push((R.edx >>> 0)); // 90390a: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90390b: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 90390d: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 903912: movsx eax, ax
        R.push(0x0); // 903915: push 0
        R.push(0x0); // 903917: push 0
        R.ecx = (((R.eax * 8) | 0)) | 0; // 903919: lea ecx, [eax*8]
        R.push(0x1); // 903920: push 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 903922: sub ecx, eax
        R.push(0x0); // 903924: push 0
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 903926: lea edx, [eax + ecx*4]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 903929: lea edi, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 90392c: mov eax, dword ptr [ebp + 0xb1]
        R.ecx = (R.m.u32(((R.eax + R.edi) | 0) >>> 0)) | 0; // 903932: mov ecx, dword ptr [eax + edi]
        R.push((R.ecx >>> 0)); // 903935: push ecx
        R.call(0x600a50, { n: 6, thisEcx: false, calleeClean: false }); // 903936: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 90393b: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90393e: test eax, eax
        if (!R.zf) { pc = 0x903a16; continue; } // 903940: jne 0x903a16
        pc = 0x903946; continue;
      case 0x903946:
        R.edx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 903946: mov edx, dword ptr [ebp + 0xb1]
        R.edi = (R.m.u32(((R.edx + R.edi) | 0) >>> 0)) | 0; // 90394c: mov edi, dword ptr [edx + edi]
        R.sub(R.m.u32(((R.edi + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 90394f: cmp dword ptr [edi + 0x1db], -1
        if (!R.zf) { pc = 0x903a16; continue; } // 903956: jne 0x903a16
        pc = 0x90395c; continue;
      case 0x90395c:
        R.eax = (R.m.u32(((R.esi + 0x43b) | 0) >>> 0)) | 0; // 90395c: mov eax, dword ptr [esi + 0x43b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903962: test eax, eax
        if (!R.zf) { pc = 0x9039f0; continue; } // 903964: jne 0x9039f0
        pc = 0x90396a; continue;
      case 0x90396a:
        R.push(0x78); // 90396a: push 0x78
        R.m.w8(((R.esi + 0x43f) | 0) >>> 0, 0x0); // 90396c: mov byte ptr [esi + 0x43f], 0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 903973: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 903978: add esp, 4
        R.m.w32(((R.esi + 0x43b) | 0) >>> 0, (R.eax >>> 0)); // 90397b: mov dword ptr [esi + 0x43b], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903981: test eax, eax
        if (!R.zf) { pc = 0x9039f0; continue; } // 903983: jne 0x9039f0
        pc = 0x903985; continue;
      case 0x903985:
        R.eax = (((R.esp + 0xfc) | 0)) | 0; // 903985: lea eax, [esp + 0xfc]
        R.ecx = (((R.esp + 0x1fc) | 0)) | 0; // 90398c: lea ecx, [esp + 0x1fc]
        R.push((R.eax >>> 0)); // 903993: push eax
        R.push((R.ecx >>> 0)); // 903994: push ecx
        R.push(0x0); // 903995: push 0
        R.push(0x0); // 903997: push 0
        R.push(0xaa1a1c); // 903999: push 0xaa1a1c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90399e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9039a3: add esp, 0x14
        R.edx = (((R.esp + 0xfc) | 0)) | 0; // 9039a6: lea edx, [esp + 0xfc]
        R.eax = (((R.esp + 0x1fc) | 0)) | 0; // 9039ad: lea eax, [esp + 0x1fc]
        R.push(0xf9); // 9039b4: push 0xf9
        R.push((R.edx >>> 0)); // 9039b9: push edx
        R.push((R.eax >>> 0)); // 9039ba: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9039bb: call 0x90d130
        R.push((R.eax >>> 0)); // 9039c0: push eax
        R.push(0x9870e8); // 9039c1: push 0x9870e8
        R.push(0xae24d0); // 9039c6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9039cb: call 0x944c9f
        R.push(0x0); // 9039d0: push 0
        R.push(0xae24d0); // 9039d2: push 0xae24d0
        R.push(0x9870e0); // 9039d7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9039dc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9039e1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 9039e4: mov dword ptr [0xb67a34], 0
        pc = 0x903a16; continue; // 9039ee: jmp 0x903a16
      case 0x9039f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9039f0: mov al, byte ptr [esi + 0x43f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 9039f6: cmp al, 0x1e
        if (!R.cL) { pc = 0x903a16; continue; } // 9039f8: jge 0x903a16
        pc = 0x9039fa; continue;
      case 0x9039fa:
        R.edx = (R.m.u32(((R.esi + 0x43b) | 0) >>> 0)) | 0; // 9039fa: mov edx, dword ptr [esi + 0x43b]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903a00: movsx ecx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 903a03: mov eax, dword ptr [edi]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 903a05: mov dword ptr [edx + ecx*4], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903a08: mov al, byte ptr [esi + 0x43f]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903a0e: inc al
        R.m.w8(((R.esi + 0x43f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 903a10: mov byte ptr [esi + 0x43f], al
        pc = 0x903a16; continue;
      case 0x903a16:
        R.sub(R.m.u8(((R.esi + 0x43f) | 0) >>> 0), 0x6, 8); // 903a16: cmp byte ptr [esi + 0x43f], 6
        if (R.cL) { pc = 0x9038fd; continue; } // 903a1d: jl 0x9038fd
        pc = 0x903a23; continue;
      case 0x903a23:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x43f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 903a23: movsx ax, byte ptr [esi + 0x43f]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 903a2b: test ax, ax
        if (R.cLE) { pc = 0x903aa7; continue; } // 903a2e: jle 0x903aa7
        pc = 0x903a30; continue;
      case 0x903a30:
        R.esi = (R.m.u32(((R.esi + 0x43b) | 0) >>> 0)) | 0; // 903a30: mov esi, dword ptr [esi + 0x43b]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 903a36: mov edi, dword ptr [0xae23b4]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 903a3c: movsx ecx, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 903a3f: mov dword ptr [esp + 0x18], ecx
        pc = 0x903a43; continue;
      case 0x903a43:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 903a43: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 903a45: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 903a48: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 903a4b: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 903a4d: add eax, edi
        R.ecx = (R.m.u32(((R.eax + R.edx * 4 + 0x1db) | 0) >>> 0)) | 0; // 903a4f: mov ecx, dword ptr [eax + edx*4 + 0x1db]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 903a56: lea eax, [eax + edx*4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 903a59: cmp ecx, -1
        if (!R.zf) { pc = 0x903a91; continue; } // 903a5c: jne 0x903a91
        pc = 0x903a5e; continue;
      case 0x903a5e:
        R.ecx = (R.m.u32(((R.eax + 0x5b) | 0) >>> 0)) | 0; // 903a5e: mov ecx, dword ptr [eax + 0x5b]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 903a61: mov edx, dword ptr [ebp + 4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 903a64: cmp ecx, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903a66: mov cl, byte ptr [eax + 0x5f]
        if (!R.zf) { pc = 0x903a77; continue; } // 903a69: jne 0x903a77
        pc = 0x903a6b; continue;
      case 0x903a6b:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x13) | 0) >>> 0), 8); // 903a6b: cmp cl, byte ptr [esp + 0x13]
        if (!R.cL) { pc = 0x903a91; continue; } // 903a6f: jge 0x903a91
        pc = 0x903a71; continue;
      case 0x903a71:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 903a71: mov dword ptr [esp + 0x14], eax
        pc = 0x903a8d; continue; // 903a75: jmp 0x903a8d
      case 0x903a77:
        R.ebx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 903a77: movsx ebx, byte ptr [esp + 0x13]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903a7c: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), 0x1e, 32)) | 0; // 903a7f: add edx, 0x1e
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 903a82: cmp edx, ebx
        if (!R.cL) { pc = 0x903a91; continue; } // 903a84: jge 0x903a91
        pc = 0x903a86; continue;
      case 0x903a86:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 903a86: mov dword ptr [esp + 0x14], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x1e, 8)) & 0xff) << 0)) | 0; // 903a8a: add cl, 0x1e
        pc = 0x903a8d; continue;
      case 0x903a8d:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 903a8d: mov byte ptr [esp + 0x13], cl
        pc = 0x903a91; continue;
      case 0x903a91:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 903a91: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 903a95: add esi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 903a98: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 903a99: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x903a43; continue; } // 903a9d: jne 0x903a43
        pc = 0x903a9f; continue;
      case 0x903a9f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 903a9f: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903aa3: test eax, eax
        if (!R.zf) { pc = 0x903ae8; continue; } // 903aa5: jne 0x903ae8
        pc = 0x903aa7; continue;
      case 0x903aa7:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 903aa7: or esi, 0xffffffff
        pc = 0x903aaa; continue;
      case 0x903aaa:
        R.eax = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 903aaa: movsx eax, word ptr [ebp + 0x3e]
        R.push((R.eax >>> 0)); // 903aae: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 903aaf: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 903ab4: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 903ab7: add esp, 4
        R.ecx = (((R.eax * 8) | 0)) | 0; // 903aba: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 903ac1: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 903ac3: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 903ac6: mov ecx, dword ptr [ebp + 0xb1]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 903acc: lea eax, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 903acf: mov eax, dword ptr [eax + ecx]
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), (R.esi >>> 0), 32); // 903ad2: cmp dword ptr [eax + 0x1db], esi
        if (R.zf) { pc = 0x903ae4; continue; } // 903ad8: je 0x903ae4
        pc = 0x903ada; continue;
      case 0x903ada:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 903ada: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 903ade: test eax, eax
        if (R.zf) { pc = 0x903aaa; continue; } // 903ae0: je 0x903aaa
        pc = 0x903ae2; continue;
      case 0x903ae2:
        pc = 0x903ae8; continue; // 903ae2: jmp 0x903ae8
      case 0x903ae4:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 903ae4: mov dword ptr [esp + 0x14], eax
        pc = 0x903ae8; continue;
      case 0x903ae8:
        R.push(0x0); // 903ae8: push 0
        R.push(0x17); // 903aea: push 0x17
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 903aec: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 903af0: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 903af5: mov esi, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 903af9: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x304) | 0) >>> 0, 0x0); // 903afd: mov dword ptr [esp + 0x304], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 903b08: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 903b0a: push edx
        R.push(0x0); // 903b0b: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 903b0d: call 0x785790
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 903b12: mov eax, dword ptr [ebp + 4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 903b15: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 903b19: push eax
        R.push((R.ecx >>> 0)); // 903b1a: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 903b1b: mov ecx, dword ptr [0xb7431c]
        R.call(0x7862d0, { n: 2, thisEcx: true, calleeClean: true }); // 903b21: call 0x7862d0
        R.eax = ((R.esi >>> 0)) | 0; // 903b26: mov eax, esi
        R.edi = (R.pop()) | 0; // 903b28: pop edi
        pc = 0x903b29; continue;
      case 0x903b29:
        R.ecx = (R.m.u32(((R.esp + 0x2f8) | 0) >>> 0)) | 0; // 903b29: mov ecx, dword ptr [esp + 0x2f8]
        R.esi = (R.pop()) | 0; // 903b30: pop esi
        R.ebp = (R.pop()) | 0; // 903b31: pop ebp
        R.ebx = (R.pop()) | 0; // 903b32: pop ebx
        /* fs */ // 903b33: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2f8, 32)) | 0; // 903b3a: add esp, 0x2f8
        return R.ret(0); // 903b40: ret 
      default: throw new Error(`f_903890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
