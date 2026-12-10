// 0x776fc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5c6710=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_776fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x776fc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x776fc0:
        R.push(0xffffffff); // 776fc0: push -1
        R.push(0x95df48); // 776fc2: push 0x95df48
        R.eax = (0) | 0; // 776fc7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 776fcd: push eax
        /* fs */ // 776fce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 776fd5: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 776fd8: push ebx
        R.push((R.ebp >>> 0)); // 776fd9: push ebp
        R.push((R.esi >>> 0)); // 776fda: push esi
        R.push((R.edi >>> 0)); // 776fdb: push edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 776fdc: mov edi, dword ptr [esp + 0x3c]
        R.esi = ((R.ecx >>> 0)) | 0; // 776fe0: mov esi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 776fe2: mov dword ptr [esp + 0x10], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 776fe6: mov ax, word ptr [edi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 776fea: mov cx, word ptr [edi + 0x2a]
        R.push((R.eax >>> 0)); // 776fee: push eax
        R.push((R.ecx >>> 0)); // 776fef: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 776ff0: lea ecx, [esp + 0x2c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 776ff4: call 0x549ef0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 776ff9: lea edx, [esp + 0x14]
        R.push(0x1); // 776ffd: push 1
        R.push((R.edx >>> 0)); // 776fff: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 777000: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 777004: mov dword ptr [esp + 0x3c], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 77700c: call 0x54c8e0
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 777011: lea eax, [esp + 0x1c]
        R.push(0x1); // 777015: push 1
        R.push((R.eax >>> 0)); // 777017: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 777018: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 77701c: mov byte ptr [esp + 0x3c], 1
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 777021: call 0x54c5b0
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 777026: mov ecx, dword ptr [edi + 0x14]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x2); // 777029: mov byte ptr [esp + 0x34], 2
        R.push((R.ecx >>> 0)); // 77702e: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 77702f: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 777035: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77703a: test eax, eax
        if (!R.zf) { pc = 0x77719c; continue; } // 77703c: jne 0x77719c
        pc = 0x777042; continue;
      case 0x777042:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 777042: mov eax, dword ptr [edi + 0x1c]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777045: mov bp, word ptr [esp + 0x16]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 77704a: mov ecx, dword ptr [0xae235c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777050: test eax, eax
        if (R.zf) { pc = 0x777104; continue; } // 777052: je 0x777104
        pc = 0x777058; continue;
      case 0x777058:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 777058: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 77705e: mov eax, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), (R.edx >>> 0), 32)) | 0; // 777060: add edx, edx
        R.ebx = ((R.ecx >>> 0)) | 0; // 777062: mov ebx, ecx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 777064: sub ebx, edx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 777066: cmp eax, ebx
        if (!R.cL) { pc = 0x777104; continue; } // 777068: jge 0x777104
        pc = 0x77706e; continue;
      case 0x77706e:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 77706e: mov edx, dword ptr [esi + 0x20]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 777071: lea eax, [eax + eax*2]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 777074: mov byte ptr [esp + 0x3c], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777079: mov bl, byte ptr [edx + eax*2 + 5]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 77707d: lea eax, [edx + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777080: xor dl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 777082: test bl, bl
        if (R.cLE) { pc = 0x777104; continue; } // 777084: jle 0x777104
        pc = 0x777086; continue;
      case 0x777086:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 777086: mov esi, dword ptr [eax]
        pc = 0x777088; continue;
      case 0x777088:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777088: movsx eax, dl
        R.ecx = (((R.esi + R.eax * 8) | 0)) | 0; // 77708b: lea ecx, [esi + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 77708e: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777090: mov cx, word ptr [eax + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 777094: cmp bp, cx
        if (!R.cBE) { pc = 0x7770df; continue; } // 777097: ja 0x7770df
        pc = 0x777099; continue;
      case 0x777099:
        if (R.cf) { pc = 0x7770ac; continue; } // 777099: jb 0x7770ac
        pc = 0x77709b; continue;
      case 0x77709b:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77709b: mov bp, word ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7770a0: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7770a2: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7770a5: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7770a8: test ecx, ecx
        if (!R.zf) { pc = 0x7770da; continue; } // 7770aa: jne 0x7770da
        pc = 0x7770ac; continue;
      case 0x7770ac:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7770ac: mov cx, word ptr [eax + 2]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7770b0: mov bp, word ptr [esp + 0x1e]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7770b5: cmp bp, cx
        if (R.cf) { pc = 0x7770e7; continue; } // 7770b8: jb 0x7770e7
        pc = 0x7770ba; continue;
      case 0x7770ba:
        if (!R.cBE) { pc = 0x7770cd; continue; } // 7770ba: ja 0x7770cd
        pc = 0x7770bc; continue;
      case 0x7770bc:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7770bc: mov bp, word ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7770c1: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7770c3: cmp bp, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7770c6: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7770c9: test ecx, ecx
        if (!R.zf) { pc = 0x7770e7; continue; } // 7770cb: jne 0x7770e7
        pc = 0x7770cd; continue;
      case 0x7770cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7770cd: mov al, byte ptr [eax + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7770d0: mov cl, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7770d4: add cl, al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7770d6: mov byte ptr [esp + 0x3c], cl
        pc = 0x7770da; continue;
      case 0x7770da:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7770da: mov bp, word ptr [esp + 0x16]
        pc = 0x7770df; continue;
      case 0x7770df:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7770df: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 7770e1: cmp dl, bl
        if (R.cL) { pc = 0x777088; continue; } // 7770e3: jl 0x777088
        pc = 0x7770e5; continue;
      case 0x7770e5:
        pc = 0x7770ec; continue; // 7770e5: jmp 0x7770ec
      case 0x7770e7:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7770e7: mov bp, word ptr [esp + 0x16]
        pc = 0x7770ec; continue;
      case 0x7770ec:
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), 0x2, 8); // 7770ec: cmp byte ptr [esp + 0x3c], 2
        if (R.cLE) { pc = 0x7770fa; continue; } // 7770f1: jle 0x7770fa
        pc = 0x7770f3; continue;
      case 0x7770f3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7770f3: xor eax, eax
        pc = 0x7771a1; continue; // 7770f5: jmp 0x7771a1
      case 0x7770fa:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7770fa: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7770fe: mov ecx, dword ptr [0xae235c]
        pc = 0x777104; continue;
      case 0x777104:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 777104: mov eax, dword ptr [edi + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777107: test eax, eax
        if (R.zf) { pc = 0x77719c; continue; } // 777109: je 0x77719c
        pc = 0x77710f; continue;
      case 0x77710f:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 77710f: mov edx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 777115: mov eax, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), (R.edx >>> 0), 32)) | 0; // 777117: add edx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 777119: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 77711b: cmp eax, ecx
        if (!R.cL) { pc = 0x77719c; continue; } // 77711d: jge 0x77719c
        pc = 0x77711f; continue;
      case 0x77711f:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 77711f: mov ecx, dword ptr [esi + 0x20]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 777122: lea eax, [eax + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777125: xor dl, dl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 777127: mov byte ptr [esp + 0x3c], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 2 + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77712c: mov bl, byte ptr [ecx + eax*2 + 5]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 777130: lea eax, [ecx + eax*2]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 777133: test bl, bl
        if (R.cLE) { pc = 0x77719c; continue; } // 777135: jle 0x77719c
        pc = 0x777137; continue;
      case 0x777137:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 777137: mov esi, dword ptr [eax]
        pc = 0x777139; continue;
      case 0x777139:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777139: movsx eax, dl
        R.ecx = (((R.esi + R.eax * 8) | 0)) | 0; // 77713c: lea ecx, [esi + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 77713f: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777141: mov cx, word ptr [eax + 2]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 777145: cmp bp, cx
        if (!R.cBE) { pc = 0x77718b; continue; } // 777148: ja 0x77718b
        pc = 0x77714a; continue;
      case 0x77714a:
        if (R.cf) { pc = 0x77715d; continue; } // 77714a: jb 0x77715d
        pc = 0x77714c; continue;
      case 0x77714c:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77714c: mov di, word ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 777151: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 777153: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 777156: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 777159: test ecx, ecx
        if (!R.zf) { pc = 0x77718b; continue; } // 77715b: jne 0x77718b
        pc = 0x77715d; continue;
      case 0x77715d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77715d: mov cx, word ptr [eax + 2]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 777161: mov di, word ptr [esp + 0x1e]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 777166: cmp di, cx
        if (R.cf) { pc = 0x777191; continue; } // 777169: jb 0x777191
        pc = 0x77716b; continue;
      case 0x77716b:
        if (!R.cBE) { pc = 0x77717e; continue; } // 77716b: ja 0x77717e
        pc = 0x77716d; continue;
      case 0x77716d:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77716d: mov di, word ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 777172: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 777174: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 777177: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 77717a: test ecx, ecx
        if (!R.zf) { pc = 0x777191; continue; } // 77717c: jne 0x777191
        pc = 0x77717e; continue;
      case 0x77717e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77717e: mov al, byte ptr [eax + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777181: mov cl, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777185: add cl, al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 777187: mov byte ptr [esp + 0x3c], cl
        pc = 0x77718b; continue;
      case 0x77718b:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 77718b: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 77718d: cmp dl, bl
        if (R.cL) { pc = 0x777139; continue; } // 77718f: jl 0x777139
        pc = 0x777191; continue;
      case 0x777191:
        R.sub(R.m.u8(((R.esp + 0x3c) | 0) >>> 0), 0x2, 8); // 777191: cmp byte ptr [esp + 0x3c], 2
        if (R.cLE) { pc = 0x77719c; continue; } // 777196: jle 0x77719c
        pc = 0x777198; continue;
      case 0x777198:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 777198: xor eax, eax
        pc = 0x7771a1; continue; // 77719a: jmp 0x7771a1
      case 0x77719c:
        R.eax = (0x1) | 0; // 77719c: mov eax, 1
        pc = 0x7771a1; continue;
      case 0x7771a1:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7771a1: mov ecx, dword ptr [esp + 0x2c]
        R.edi = (R.pop()) | 0; // 7771a5: pop edi
        R.esi = (R.pop()) | 0; // 7771a6: pop esi
        R.ebp = (R.pop()) | 0; // 7771a7: pop ebp
        R.ebx = (R.pop()) | 0; // 7771a8: pop ebx
        /* fs */ // 7771a9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 7771b0: add esp, 0x28
        return R.ret(1); // 7771b3: ret 4
      default: throw new Error(`f_776fc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
