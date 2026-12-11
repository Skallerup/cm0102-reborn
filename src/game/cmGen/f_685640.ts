// 0x685640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5aa680=2tc, 5abc30=1tc, 5abd90=7tc, 5acbe0=9tc, 5e8290=9, 68d020=0t, 68d040=200t, 68d1b0=0t, 68d1f0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 85c260=3tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_685640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x685640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x685640:
        R.push(0xffffffff); // 685640: push -1
        R.push(0x95ca72); // 685642: push 0x95ca72
        R.eax = (0) | 0; // 685647: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 68564d: push eax
        /* fs */ // 68564e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x314, 32)) | 0; // 685655: sub esp, 0x314
        R.push((R.ebx >>> 0)); // 68565b: push ebx
        R.push((R.ebp >>> 0)); // 68565c: push ebp
        R.push((R.esi >>> 0)); // 68565d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68565e: mov esi, ecx
        R.push((R.edi >>> 0)); // 685660: push edi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 685661: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 685665: mov dword ptr [esp + 0x24], esi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 685669: call 0x54a110
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 68566e: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x32c) | 0) >>> 0, 0x0); // 685672: mov dword ptr [esp + 0x32c], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 68567d: call 0x54a110
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 685682: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x1); // 685686: mov byte ptr [esp + 0x32c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 68568e: call 0x54a110
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xa9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685693: mov cx, word ptr [esi + 0xa9]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x2); // 68569a: mov byte ptr [esp + 0x32c], 2
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6856a2: test cx, cx
        if (R.zf) { pc = 0x685cc7; continue; } // 6856a5: je 0x685cc7
        pc = 0x6856ab; continue;
      case 0x6856ab:
        R.edx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 6856ab: mov edx, dword ptr [esi + 0xba]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6856b1: mov si, word ptr [esi + 0x40]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6856b5: movsx ecx, cx
        R.eax = (R.m.u32(((R.esp + 0x334) | 0) >>> 0)) | 0; // 6856b8: mov eax, dword ptr [esp + 0x334]
        R.edi = ((R.ecx >>> 0)) | 0; // 6856bf: mov edi, ecx
        R.edi = (R.shl((R.edi >>> 0), 0x6, 32)) | 0; // 6856c1: shl edi, 6
        R.ebx = ((R.edx >>> 0)) | 0; // 6856c4: mov ebx, edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6856c6: mov ax, word ptr [eax + 2]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 6856ca: add ebx, edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6856cc: xor edi, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + R.ebx + -0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6856ce: mov di, word ptr [ecx + ebx - 0x3f]
        R.ebp = (((R.ecx + R.ebx) | 0)) | 0; // 6856d3: lea ebp, [ecx + ebx]
        R.ebx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6856d6: movsx ebx, si
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 6856d9: add edi, ebx
        R.ebx = ((R.eax >>> 0)) | 0; // 6856db: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 6856dd: and ebx, 0xffff
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6856e3: cmp ebx, edi
        if (!R.cLE) { pc = 0x685cc7; continue; } // 6856e5: jg 0x685cc7
        pc = 0x6856eb; continue;
      case 0x6856eb:
        R.ebx = ((R.eax >>> 0)) | 0; // 6856eb: mov ebx, eax
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 6856ed: and ebx, 0xffff
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6856f3: cmp ebx, edi
        R.ebx = (R.m.u32(((R.esp + 0x334) | 0) >>> 0)) | 0; // 6856f5: mov ebx, dword ptr [esp + 0x334]
        if (!R.zf) { pc = 0x68570b; continue; } // 6856fc: jne 0x68570b
        pc = 0x6856fe; continue;
      case 0x6856fe:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6856fe: mov di, word ptr [ebx]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebp + -0x41) | 0) >>> 0), 16); // 685701: cmp di, word ptr [ebp - 0x41]
        if (!R.cLE) { pc = 0x685cc7; continue; } // 685705: jg 0x685cc7
        pc = 0x68570b; continue;
      case 0x68570b:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68570b: mov di, word ptr [ebx]
        R.push(0x685cf0); // 68570e: push 0x685cf0
        R.push(0x41); // 685713: push 0x41
        R.push((R.ecx >>> 0)); // 685715: push ecx
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 685716: lea ecx, [esp + 0x1ec]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 68571d: sub eax, esi
        R.push((R.edx >>> 0)); // 68571f: push edx
        R.push((R.ecx >>> 0)); // 685720: push ecx
        R.m.w16(((R.esp + 0x1f4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 685721: mov word ptr [esp + 0x1f4], di
        R.m.w16(((R.esp + 0x1f6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 685729: mov word ptr [esp + 0x1f6], ax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 685731: call 0x946464
        R.edi = ((R.eax >>> 0)) | 0; // 685736: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 685738: add esp, 0x14
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 68573b: test edi, edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 68573d: mov dword ptr [esp + 0x4c], edi
        if (R.zf) { pc = 0x685cc7; continue; } // 685741: je 0x685cc7
        pc = 0x685747; continue;
      case 0x685747:
        R.sub(R.m.u8(((R.edi + 0xb) | 0) >>> 0), 0xff, 8); // 685747: cmp byte ptr [edi + 0xb], 0xff
        if (R.zf) { pc = 0x685cc7; continue; } // 68574b: je 0x685cc7
        pc = 0x685751; continue;
      case 0x685751:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 685751: lea ecx, [esp + 0x3c]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 685755: call 0x68d020
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68575a: mov esi, dword ptr [esp + 0x24]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 68575e: lea edx, [esp + 0x3c]
        R.push((R.edx >>> 0)); // 685762: push edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685763: mov ax, word ptr [ebx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685766: mov dl, byte ptr [esi + 0x44]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685769: mov cx, word ptr [ebx + 2]
        R.push((R.edx >>> 0)); // 68576d: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 68576e: mov edx, dword ptr [esi + 4]
        R.push(0xffffffff); // 685771: push -1
        R.m.w8(((R.esp + 0x338) | 0) >>> 0, 0x3); // 685773: mov byte ptr [esp + 0x338], 3
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 68577b: mov edx, dword ptr [edx]
        R.push((R.edx >>> 0)); // 68577d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68577e: mov dl, byte ptr [edi + 4]
        R.push((R.edx >>> 0)); // 685781: push edx
        R.push((R.eax >>> 0)); // 685782: push eax
        R.push((R.ecx >>> 0)); // 685783: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 685784: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abd90, { n: 7, thisEcx: true, calleeClean: true }); // 68578a: call 0x5abd90
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 68578f: and eax, 0xffff
        if (R.zf) { pc = 0x685cb6; continue; } // 685794: je 0x685cb6
        pc = 0x68579a; continue;
      case 0x68579a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68579a: test eax, eax
        if (!R.cL) { pc = 0x68580c; continue; } // 68579c: jge 0x68580c
        pc = 0x68579e; continue;
      case 0x68579e:
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 68579e: lea eax, [esp + 0xe0]
        R.ecx = (((R.esp + 0x224) | 0)) | 0; // 6857a5: lea ecx, [esp + 0x224]
        R.push((R.eax >>> 0)); // 6857ac: push eax
        R.push((R.ecx >>> 0)); // 6857ad: push ecx
        R.push(0x0); // 6857ae: push 0
        R.push(0x0); // 6857b0: push 0
        R.push(0x9f15f4); // 6857b2: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6857b7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6857bc: add esp, 0x14
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 6857bf: lea edx, [esp + 0xe0]
        R.eax = (((R.esp + 0x224) | 0)) | 0; // 6857c6: lea eax, [esp + 0x224]
        R.push(0xba0); // 6857cd: push 0xba0
        R.push((R.edx >>> 0)); // 6857d2: push edx
        R.push((R.eax >>> 0)); // 6857d3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6857d4: call 0x90d130
        R.push((R.eax >>> 0)); // 6857d9: push eax
        R.push(0x9870e8); // 6857da: push 0x9870e8
        R.push(0xae24d0); // 6857df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6857e4: call 0x944c9f
        R.push(0x0); // 6857e9: push 0
        R.push(0xae24d0); // 6857eb: push 0xae24d0
        R.push(0x9870e0); // 6857f0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6857f5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6857fa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6857fd: mov dword ptr [0xb67a34], 0
        pc = 0x685cb6; continue; // 685807: jmp 0x685cb6
      case 0x68580c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 68580c: xor cl, cl
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 68580e: xor edx, edx
        R.esi = (0x7fc0) | 0; // 685810: mov esi, 0x7fc0
        pc = 0x685815; continue;
      case 0x685815:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 685815: movsx eax, cl
        R.ebp = (((R.eax * 8) | 0)) | 0; // 685818: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 68581f: sub ebp, eax
        R.sub(R.m.u8(((R.edi + R.ebp + 0xb) | 0) >>> 0), 0xff, 8); // 685821: cmp byte ptr [edi + ebp + 0xb], 0xff
        R.eax = (((R.edi + R.ebp) | 0)) | 0; // 685826: lea eax, [edi + ebp]
        if (R.zf) { pc = 0x68583c; continue; } // 685829: je 0x68583c
        pc = 0x68582b; continue;
      case 0x68582b:
        R.logic(R.m.u32(((R.eax + 0x5) | 0) >>> 0) & (R.esi >>> 0), 32); // 68582b: test dword ptr [eax + 5], esi
        if (R.zf) { pc = 0x685835; continue; } // 68582e: je 0x685835
        pc = 0x685830; continue;
      case 0x685830:
        R.edx = (0x1) | 0; // 685830: mov edx, 1
        pc = 0x685835; continue;
      case 0x685835:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 685835: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 685837: cmp cl, 8
        if (R.cL) { pc = 0x685815; continue; } // 68583a: jl 0x685815
        pc = 0x68583c; continue;
      case 0x68583c:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 68583c: test edx, edx
        if (R.zf) { pc = 0x685857; continue; } // 68583e: je 0x685857
        pc = 0x685840; continue;
      case 0x685840:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 685840: movsx ecx, cl
        R.push(0x8b4e00); // 685843: push 0x8b4e00
        R.push(0x7); // 685848: push 7
        R.edx = (((R.edi + 0x5) | 0)) | 0; // 68584a: lea edx, [edi + 5]
        R.push((R.ecx >>> 0)); // 68584d: push ecx
        R.push((R.edx >>> 0)); // 68584e: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 68584f: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 685854: add esp, 0x10
        pc = 0x685857; continue;
      case 0x685857:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 685857: xor cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 685859: mov byte ptr [esp + 0x13], cl
        pc = 0x68585d; continue;
      case 0x68585d:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 68585d: movsx eax, cl
        R.edx = (((R.eax * 8) | 0)) | 0; // 685860: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 685867: sub edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685869: mov al, byte ptr [edx + edi + 0xb]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 68586d: cmp al, 0xff
        R.ebp = (((R.edx + R.edi) | 0)) | 0; // 68586f: lea ebp, [edx + edi]
        if (R.zf) { pc = 0x685cb6; continue; } // 685872: je 0x685cb6
        pc = 0x685878; continue;
      case 0x685878:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685878: mov al, byte ptr [ebp + 0xa]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68587b: test al, al
        if (R.cL) { pc = 0x685ca7; continue; } // 68587d: jl 0x685ca7
        pc = 0x685883; continue;
      case 0x685883:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 685883: cmp al, 2
        if (!R.cLE) { pc = 0x685ca7; continue; } // 685885: jg 0x685ca7
        pc = 0x68588b; continue;
      case 0x68588b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68588b: mov ax, word ptr [ebx + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68588f: mov cx, word ptr [ebx]
        R.push((R.eax >>> 0)); // 685892: push eax
        R.push((R.ecx >>> 0)); // 685893: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 685894: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 685898: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x9) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68589d: movsx cx, byte ptr [ebp + 9]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6858a2: lea eax, [esp + 0x1c]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x4); // 6858a6: mov byte ptr [esp + 0x32c], 4
        R.push((R.eax >>> 0)); // 6858ae: push eax
        R.push((R.ecx >>> 0)); // 6858af: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6858b0: lea ecx, [esp + 0x1c]
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 6858b4: call 0x54a2d0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6858b9: mov ax, word ptr [esp + 0x16]
        R.ecx = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 6858be: mov ecx, dword ptr [esp + 0x1e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6858c2: cmp ax, cx
        if (R.cf) { pc = 0x6858dc; continue; } // 6858c5: jb 0x6858dc
        pc = 0x6858c7; continue;
      case 0x6858c7:
        if (!R.cBE) { pc = 0x68591f; continue; } // 6858c7: ja 0x68591f
        pc = 0x6858c9; continue;
      case 0x6858c9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6858c9: mov dx, word ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6858ce: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 6858d0: cmp dx, word ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 6858d5: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6858d8: test eax, eax
        if (R.zf) { pc = 0x68591f; continue; } // 6858da: je 0x68591f
        pc = 0x6858dc; continue;
      case 0x6858dc:
        R.eax = (((R.esp + 0xd0) | 0)) | 0; // 6858dc: lea eax, [esp + 0xd0]
        R.push(0x2); // 6858e3: push 2
        R.push((R.eax >>> 0)); // 6858e5: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6858e6: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6858ea: call 0x54c5b0
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 6858ef: lea ecx, [esp + 0xb0]
        R.push((R.eax >>> 0)); // 6858f6: push eax
        R.push((R.ecx >>> 0)); // 6858f7: push ecx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6858f8: lea ecx, [esp + 0x3c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 6858fc: call 0x417c10
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 685901: lea edx, [esp + 0xa0]
        R.push(0x5); // 685908: push 5
        R.push((R.edx >>> 0)); // 68590a: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 68590b: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 68590f: call 0x54c5b0
        R.push((R.eax >>> 0)); // 685914: push eax
        R.eax = (((R.esp + 0xcc) | 0)) | 0; // 685915: lea eax, [esp + 0xcc]
        R.push((R.eax >>> 0)); // 68591c: push eax
        pc = 0x685960; continue; // 68591d: jmp 0x685960
      case 0x68591f:
        R.ecx = (((R.esp + 0xb8) | 0)) | 0; // 68591f: lea ecx, [esp + 0xb8]
        R.push(0x5); // 685926: push 5
        R.push((R.ecx >>> 0)); // 685928: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 685929: lea ecx, [esp + 0x1c]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 68592d: call 0x54c8e0
        R.edx = (((R.esp + 0xc0) | 0)) | 0; // 685932: lea edx, [esp + 0xc0]
        R.push((R.eax >>> 0)); // 685939: push eax
        R.push((R.edx >>> 0)); // 68593a: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68593b: lea ecx, [esp + 0x3c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 68593f: call 0x417c10
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 685944: lea eax, [esp + 0xd8]
        R.push(0x2); // 68594b: push 2
        R.push((R.eax >>> 0)); // 68594d: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 68594e: lea ecx, [esp + 0x1c]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 685952: call 0x54c8e0
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 685957: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 68595e: push eax
        R.push((R.ecx >>> 0)); // 68595f: push ecx
        pc = 0x685960; continue;
      case 0x685960:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 685960: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 685964: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x3e) | 0) >>> 0)) | 0; // 685969: mov edx, dword ptr [esp + 0x3e]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 68596d: lea ecx, [esp + 0x3c]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 685971: mov dword ptr [esp + 0x28], 0
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 685979: or ebx, 0xffffffff
        R.m.w32(((R.esp + 0x46) | 0) >>> 0, (R.edx >>> 0)); // 68597c: mov dword ptr [esp + 0x46], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 685980: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 685985: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 685987: test esi, esi
        if (R.zf) { pc = 0x685c90; continue; } // 685989: je 0x685c90
        pc = 0x68598f; continue;
      case 0x68598f:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68598f: mov eax, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685993: mov cl, byte ptr [eax + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685996: mov al, byte ptr [esi + 0x42]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 685999: cmp cl, al
        if (!R.zf) { pc = 0x685a8a; continue; } // 68599b: jne 0x685a8a
        pc = 0x6859a1; continue;
      case 0x6859a1:
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x3, 8); // 6859a1: cmp byte ptr [ebp + 0xb], 3
        if (!R.zf) { pc = 0x6859e6; continue; } // 6859a5: jne 0x6859e6
        pc = 0x6859a7; continue;
      case 0x6859a7:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6859a7: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 6859aa: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6859ab: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6859b0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6859b3: test eax, eax
        if (R.zf) { pc = 0x6859df; continue; } // 6859b5: je 0x6859df
        pc = 0x6859b7; continue;
      case 0x6859b7:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 6859b7: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6859ba: test eax, eax
        if (R.zf) { pc = 0x6859df; continue; } // 6859bc: je 0x6859df
        pc = 0x6859be; continue;
      case 0x6859be:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 6859be: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6859c1: test eax, eax
        if (R.zf) { pc = 0x6859df; continue; } // 6859c3: je 0x6859df
        pc = 0x6859c5; continue;
      case 0x6859c5:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6859c5: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 6859c8: mov eax, dword ptr [eax + 0x1f]
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 6859cb: cmp dword ptr [ecx + 0x53], eax
        if (R.zf) { pc = 0x6859d8; continue; } // 6859ce: je 0x6859d8
        pc = 0x6859d0; continue;
      case 0x6859d0:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6859d0: mov edx, dword ptr [esi + 0x20]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 6859d3: cmp dword ptr [edx + 0x53], eax
        if (!R.zf) { pc = 0x6859df; continue; } // 6859d6: jne 0x6859df
        pc = 0x6859d8; continue;
      case 0x6859d8:
        R.edi = (0x64) | 0; // 6859d8: mov edi, 0x64
        pc = 0x685a13; continue; // 6859dd: jmp 0x685a13
      case 0x6859df:
        R.edi = (0x32) | 0; // 6859df: mov edi, 0x32
        pc = 0x685a13; continue; // 6859e4: jmp 0x685a13
      case 0x6859e6:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6859e6: mov eax, dword ptr [esi + 0x20]
        R.ecx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6859e9: movsx ecx, word ptr [eax + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), 0x5dc, 32)) | 0; // 6859f0: add ecx, 0x5dc
        R.push((R.ecx >>> 0)); // 6859f6: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6859f7: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6859fc: mov edx, dword ptr [esi + 0x1c]
        R.edi = ((R.eax >>> 0)) | 0; // 6859ff: mov edi, eax
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 685a01: movsx eax, word ptr [edx + 0x80]
        R.push((R.eax >>> 0)); // 685a08: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 685a09: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 685a0e: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 685a11: add edi, eax
        pc = 0x685a13; continue;
      case 0x685a13:
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x3, 8); // 685a13: cmp byte ptr [ebp + 0xb], 3
        if (R.zf) { pc = 0x685a7f; continue; } // 685a17: je 0x685a7f
        pc = 0x685a19; continue;
      case 0x685a19:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 685a19: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x2e) | 0) >>> 0)) | 0; // 685a1c: mov eax, dword ptr [esp + 0x2e]
        R.push(0xffffffff); // 685a20: push -1
        R.push(0xfffffffe); // 685a22: push -2
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 685a24: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 685a26: mov ecx, dword ptr [esp + 0x34]
        R.push(0xffffffff); // 685a2a: push -1
        R.push(0x0); // 685a2c: push 0
        R.push((R.edx >>> 0)); // 685a2e: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a) | 0) >>> 0)) | 0; // 685a2f: mov edx, dword ptr [esp + 0x4a]
        R.push((R.eax >>> 0)); // 685a33: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 685a34: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 685a38: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 685a39: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 685a3f: push edx
        R.push((R.eax >>> 0)); // 685a40: push eax
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 685a41: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 685a46: test ax, ax
        if (!R.zf) { pc = 0x685a7d; continue; } // 685a49: jne 0x685a7d
        pc = 0x685a4b; continue;
      case 0x685a4b:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 685a4b: mov ecx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x2e) | 0) >>> 0)) | 0; // 685a4e: mov eax, dword ptr [esp + 0x2e]
        R.push(0xffffffff); // 685a52: push -1
        R.push(0xfffffffe); // 685a54: push -2
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 685a56: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 685a58: mov ecx, dword ptr [esp + 0x34]
        R.push(0xffffffff); // 685a5c: push -1
        R.push(0x0); // 685a5e: push 0
        R.push((R.edx >>> 0)); // 685a60: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a) | 0) >>> 0)) | 0; // 685a61: mov edx, dword ptr [esp + 0x4a]
        R.push((R.eax >>> 0)); // 685a65: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 685a66: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 685a6a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 685a6b: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 685a71: push edx
        R.push((R.eax >>> 0)); // 685a72: push eax
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 685a73: call 0x5acbe0
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 685a78: test ax, ax
        if (R.zf) { pc = 0x685a7f; continue; } // 685a7b: je 0x685a7f
        pc = 0x685a7d; continue;
      case 0x685a7d:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 685a7d: xor edi, edi
        pc = 0x685a7f; continue;
      case 0x685a7f:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 685a7f: cmp di, bx
        if (R.cLE) { pc = 0x685a8a; continue; } // 685a82: jle 0x685a8a
        pc = 0x685a84; continue;
      case 0x685a84:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 685a84: mov dword ptr [esp + 0x28], esi
        R.ebx = ((R.edi >>> 0)) | 0; // 685a88: mov ebx, edi
        pc = 0x685a8a; continue;
      case 0x685a8a:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 685a8a: lea ecx, [esp + 0x3c]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 685a8e: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 685a93: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 685a95: test esi, esi
        if (!R.zf) { pc = 0x68598f; continue; } // 685a97: jne 0x68598f
        pc = 0x685a9d; continue;
      case 0x685a9d:
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 685a9d: mov esi, dword ptr [esp + 0x28]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 685aa1: test esi, esi
        if (R.zf) { pc = 0x685c90; continue; } // 685aa3: je 0x685c90
        pc = 0x685aa9; continue;
      case 0x685aa9:
        R.ecx = (0x13) | 0; // 685aa9: mov ecx, 0x13
        R.edi = (((R.esp + 0x50) | 0)) | 0; // 685aae: lea edi, [esp + 0x50]
        R.str('rep movsd'); // 685ab2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 685ab4: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 685ab6: movsb byte ptr es:[edi], byte ptr [esi]
        R.sub(R.m.u8(((R.ebp + 0xb) | 0) >>> 0), 0x3, 8); // 685ab7: cmp byte ptr [ebp + 0xb], 3
        if (R.zf) { pc = 0x685c18; continue; } // 685abb: je 0x685c18
        pc = 0x685ac1; continue;
      case 0x685ac1:
        R.push(0x0); // 685ac1: push 0
        R.push(0x3); // 685ac3: push 3
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685ac5: lea ecx, [esp + 0xe8]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 685acc: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 685ad1: mov ecx, dword ptr [esp + 0x5c]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x5); // 685ad5: mov byte ptr [esp + 0x32c], 5
        R.push((R.ecx >>> 0)); // 685add: push ecx
        R.push(0x0); // 685ade: push 0
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685ae0: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685ae7: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 685aec: mov edx, dword ptr [esp + 0x60]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 685af0: lea ecx, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 685af7: push edx
        R.push(0x1); // 685af8: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685afa: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 685aff: mov eax, dword ptr [esp + 0x50]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 685b03: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 685b0a: push eax
        R.push(0x2); // 685b0b: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b0d: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x82) | 0) >>> 0)) << 16 >> 16)) | 0; // 685b12: movsx ecx, word ptr [esp + 0x82]
        R.push((R.ecx >>> 0)); // 685b1a: push ecx
        R.push(0x3); // 685b1b: push 3
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685b1d: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b24: call 0x785790
        R.edx = (((R.m.u16(((R.esp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 685b29: movsx edx, word ptr [esp + 0x80]
        R.push((R.edx >>> 0)); // 685b31: push edx
        R.push(0x4); // 685b32: push 4
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685b34: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b3b: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x7a) | 0) >>> 0)) | 0; // 685b40: mov eax, dword ptr [esp + 0x7a]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 685b44: lea ecx, [esp + 0xe0]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 685b4b: and eax, 0xffff
        R.push((R.eax >>> 0)); // 685b50: push eax
        R.push(0x5); // 685b51: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b53: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 685b58: mov ecx, dword ptr [esp + 0x78]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 685b5c: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 685b62: push ecx
        R.push(0x6); // 685b63: push 6
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685b65: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b6c: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x8f) | 0) >>> 0)) | 0; // 685b71: mov edx, dword ptr [esp + 0x8f]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 685b78: lea ecx, [esp + 0xe0]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 685b7f: and edx, 0xff
        R.push((R.edx >>> 0)); // 685b85: push edx
        R.push(0x7); // 685b86: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b88: call 0x785790
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 685b8d: movsx eax, word ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 685b92: push eax
        R.push(0x8); // 685b93: push 8
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685b95: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685b9c: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x1e) | 0) >>> 0)) | 0; // 685ba1: mov ecx, dword ptr [esp + 0x1e]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 685ba5: and ecx, 0xffff
        R.push((R.ecx >>> 0)); // 685bab: push ecx
        R.push(0x9); // 685bac: push 9
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685bae: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685bb5: call 0x785790
        R.edx = (((R.m.u8(((R.ebp + 0xa) | 0) >>> 0)) << 24 >> 24)) | 0; // 685bba: movsx edx, byte ptr [ebp + 0xa]
        R.push((R.edx >>> 0)); // 685bbe: push edx
        R.push(0xa); // 685bbf: push 0xa
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685bc1: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685bc8: call 0x785790
        R.eax = (((R.m.u8(((R.ebp + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 685bcd: movsx eax, byte ptr [ebp + 0xb]
        R.push((R.eax >>> 0)); // 685bd1: push eax
        R.push(0xb); // 685bd2: push 0xb
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 685bd4: lea ecx, [esp + 0xe8]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 685bdb: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 685be0: mov ecx, dword ptr [esp + 0x6c]
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 685be4: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 685beb: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 685bec: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 685bf2: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 685bf3: call 0x7861e0
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 685bf8: mov eax, dword ptr [esp + 0x70]
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 685bfc: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 685c03: push eax
        R.push((R.ecx >>> 0)); // 685c04: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 685c05: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 685c0b: call 0x7861e0
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x4); // 685c10: mov byte ptr [esp + 0x32c], 4
        pc = 0x685c18; continue;
      case 0x685c18:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 685c18: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 685c1e: lea edx, [esp + 0x50]
        R.push((R.edx >>> 0)); // 685c22: push edx
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 685c23: call 0x5abc30
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685c28: mov ax, word ptr [esp + 0x1e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685c2d: mov cx, word ptr [esp + 0x1c]
        R.m.w16(((R.esp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 685c32: mov word ptr [esp + 0x78], ax
        R.m.w16(((R.esp + 0x7a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 685c37: mov word ptr [esp + 0x7a], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685c3c: mov dl, byte ptr [ebp + 0xa]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 685c3f: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x8f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 685c43: mov byte ptr [esp + 0x8f], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685c4a: mov al, byte ptr [ebp + 0xb]
        R.edx = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 685c4d: mov edx, dword ptr [ecx + 0x24]
        R.m.w8(((R.esp + 0x8b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 685c50: mov byte ptr [esp + 0x8b], al
        R.ecx = (R.m.u32(((R.ebp + 0x5) | 0) >>> 0)) | 0; // 685c57: mov ecx, dword ptr [ebp + 5]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 685c5a: lea eax, [esp + 0x50]
        R.push((R.edx >>> 0)); // 685c5e: push edx
        R.push((R.eax >>> 0)); // 685c5f: push eax
        R.push((R.ecx >>> 0)); // 685c60: push ecx
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 685c61: mov ecx, dword ptr [0xdd7ef4]
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 685c67: call 0x85c260
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 685c6c: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 685c72: lea edx, [esp + 0x50]
        R.push(0x1); // 685c76: push 1
        R.push((R.edx >>> 0)); // 685c78: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 685c79: call 0x5aa680
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 685c7e: mov eax, dword ptr [esp + 0x28]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 685c82: lea ecx, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 685c86: push eax
        R.m.w8(((R.ebp + 0xb) | 0) >>> 0, 0xff); // 685c87: mov byte ptr [ebp + 0xb], 0xff
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 685c8b: call 0x68d1f0
        pc = 0x685c90; continue;
      case 0x685c90:
        R.ebx = (R.m.u32(((R.esp + 0x334) | 0) >>> 0)) | 0; // 685c90: mov ebx, dword ptr [esp + 0x334]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685c97: mov cl, byte ptr [esp + 0x13]
        R.edi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 685c9b: mov edi, dword ptr [esp + 0x4c]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x3); // 685c9f: mov byte ptr [esp + 0x32c], 3
        pc = 0x685ca7; continue;
      case 0x685ca7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 685ca7: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 685ca9: cmp cl, 8
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 685cac: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x68585d; continue; } // 685cb0: jl 0x68585d
        pc = 0x685cb6; continue;
      case 0x685cb6:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 685cb6: lea ecx, [esp + 0x3c]
        R.m.w8(((R.esp + 0x32c) | 0) >>> 0, 0x2); // 685cba: mov byte ptr [esp + 0x32c], 2
        R.call(0x68d040, { n: 200, thisEcx: true, calleeClean: false }); // 685cc2: call 0x68d040
        pc = 0x685cc7; continue;
      case 0x685cc7:
        R.ecx = (R.m.u32(((R.esp + 0x324) | 0) >>> 0)) | 0; // 685cc7: mov ecx, dword ptr [esp + 0x324]
        R.edi = (R.pop()) | 0; // 685cce: pop edi
        R.esi = (R.pop()) | 0; // 685ccf: pop esi
        R.ebp = (R.pop()) | 0; // 685cd0: pop ebp
        R.ebx = (R.pop()) | 0; // 685cd1: pop ebx
        /* fs */ // 685cd2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x320, 32)) | 0; // 685cd9: add esp, 0x320
        return R.ret(1); // 685cdf: ret 4
      default: throw new Error(`f_685640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
