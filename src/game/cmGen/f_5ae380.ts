// 0x5ae380 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b900=1, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 54a3f0=0t, 5aa680=2tc, 5aac70=3tc, 5ab510=1tc, 5abc30=1tc, 5ad780=3tc, 5e8290=9, 68d040=0t, 68d1b0=0t, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ae380(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ae380;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ae380:
        R.push(0xffffffff); // 5ae380: push -1
        R.push(0x959816); // 5ae382: push 0x959816
        R.eax = (0) | 0; // 5ae387: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ae38d: push eax
        /* fs */ // 5ae38e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c4, 32)) | 0; // 5ae395: sub esp, 0x2c4
        R.push((R.ebx >>> 0)); // 5ae39b: push ebx
        R.push((R.ebp >>> 0)); // 5ae39c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5ae39d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 5ae39f: push esi
        R.push((R.edi >>> 0)); // 5ae3a0: push edi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ae3a1: lea ecx, [esp + 0x1c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ae3a5: call 0x54a110
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ae3aa: xor edi, edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ae3ac: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, (R.edi >>> 0)); // 5ae3b0: mov dword ptr [esp + 0x2dc], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ae3b7: call 0x54a110
        R.ecx = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 5ae3bc: mov ecx, dword ptr [esp + 0x2e8]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x1); // 5ae3c3: mov byte ptr [esp + 0x2dc], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5ae3cb: mov dword ptr [esp + 0x10], edi
        R.eax = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 5ae3cf: mov eax, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5ae3d2: mov dword ptr [ecx + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae3d5: call 0x68d1b0
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5ae3da: mov esi, dword ptr [esp + 0x2e4]
        R.ebx = ((R.eax >>> 0)) | 0; // 5ae3e1: mov ebx, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5ae3e3: cmp esi, edi
        if (R.zf) { pc = 0x5ae600; continue; } // 5ae3e5: je 0x5ae600
        pc = 0x5ae3eb; continue;
      case 0x5ae3eb:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5ae3eb: cmp ebx, edi
        if (R.zf) { pc = 0x5ae600; continue; } // 5ae3ed: je 0x5ae600
        pc = 0x5ae3f3; continue;
      case 0x5ae3f3:
        R.ecx = (0x13) | 0; // 5ae3f3: mov ecx, 0x13
        R.edi = (((R.esp + 0x74) | 0)) | 0; // 5ae3f8: lea edi, [esp + 0x74]
        R.str('rep movsd'); // 5ae3fc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5ae3fe: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5ae400: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (0x13) | 0; // 5ae401: mov ecx, 0x13
        R.esi = ((R.ebx >>> 0)) | 0; // 5ae406: mov esi, ebx
        R.edi = (((R.esp + 0x24) | 0)) | 0; // 5ae408: lea edi, [esp + 0x24]
        R.str('rep movsd'); // 5ae40c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 5ae40e: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 5ae410: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae411: mov cx, word ptr [ebx + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae415: mov dx, word ptr [ebx + 0x2a]
        R.push((R.ecx >>> 0)); // 5ae419: push ecx
        R.push((R.edx >>> 0)); // 5ae41a: push edx
        R.ecx = (((R.esp + 0xd4) | 0)) | 0; // 5ae41b: lea ecx, [esp + 0xd4]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ae422: call 0x549ef0
        R.push((R.eax >>> 0)); // 5ae427: push eax
        R.eax = (((R.esp + 0xc8) | 0)) | 0; // 5ae428: lea eax, [esp + 0xc8]
        R.push((R.eax >>> 0)); // 5ae42f: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ae430: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ae434: call 0x417c10
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ae439: lea ecx, [esp + 0x1c]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae43d: call 0x54a3f0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ae442: movsx eax, ax
        R.sub((R.eax >>> 0), 0x6, 32); // 5ae445: cmp eax, 6
        if (!R.cBE) { pc = 0x5ae46d; continue; } // 5ae448: ja 0x5ae46d
        pc = 0x5ae44a; continue;
      case 0x5ae44a:
        pc = [0x5ae451, 0x5ae45f, 0x5ae458, 0x5ae45f, 0x5ae466, 0x5ae451, 0x5ae466][R.eax >>> 0]; continue; // 5ae44a: jmp dword ptr [eax*4 + 0x5ae684]
      case 0x5ae451:
        R.eax = (0x6) | 0; // 5ae451: mov eax, 6
        pc = 0x5ae471; continue; // 5ae456: jmp 0x5ae471
      case 0x5ae458:
        R.eax = (0x1) | 0; // 5ae458: mov eax, 1
        pc = 0x5ae471; continue; // 5ae45d: jmp 0x5ae471
      case 0x5ae45f:
        R.eax = (0x2) | 0; // 5ae45f: mov eax, 2
        pc = 0x5ae471; continue; // 5ae464: jmp 0x5ae471
      case 0x5ae466:
        R.eax = (0x5) | 0; // 5ae466: mov eax, 5
        pc = 0x5ae471; continue; // 5ae46b: jmp 0x5ae471
      case 0x5ae46d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ae46d: mov eax, dword ptr [esp + 0x10]
        pc = 0x5ae471; continue;
      case 0x5ae471:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ae471: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 5ae475: push ecx
        R.push((R.eax >>> 0)); // 5ae476: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ae477: lea ecx, [esp + 0x24]
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ae47b: call 0x54a2d0
        R.edx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5ae480: mov edx, dword ptr [esp + 0x88]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ae487: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5ae48b: mov ecx, dword ptr [esp + 0x90]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae492: mov di, word ptr [edx + 0x69]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae496: mov si, word ptr [eax + 0x69]
        R.push((R.ecx >>> 0)); // 5ae49a: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5ae49b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ae4a0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae4a3: test eax, eax
        if (R.zf) { pc = 0x5ae4aa; continue; } // 5ae4a5: je 0x5ae4aa
        pc = 0x5ae4a7; continue;
      case 0x5ae4a7:
        R.edi = (R.add((R.edi >>> 0), 0x15, 32)) | 0; // 5ae4a7: add edi, 0x15
        pc = 0x5ae4aa; continue;
      case 0x5ae4aa:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ae4aa: mov edx, dword ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 5ae4ae: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5ae4af: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ae4b4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae4b7: test eax, eax
        if (R.zf) { pc = 0x5ae4be; continue; } // 5ae4b9: je 0x5ae4be
        pc = 0x5ae4bb; continue;
      case 0x5ae4bb:
        R.esi = (R.add((R.esi >>> 0), 0x15, 32)) | 0; // 5ae4bb: add esi, 0x15
        pc = 0x5ae4be; continue;
      case 0x5ae4be:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5ae4be: cmp di, si
        if (!R.cLE) { pc = 0x5ae4e8; continue; } // 5ae4c1: jg 0x5ae4e8
        pc = 0x5ae4c3; continue;
      case 0x5ae4c3:
        if (!R.zf) { pc = 0x5ae583; continue; } // 5ae4c3: jne 0x5ae583
        pc = 0x5ae4c9; continue;
      case 0x5ae4c9:
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5ae4c9: mov eax, dword ptr [esp + 0x90]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ae4d0: mov edx, dword ptr [esp + 0x40]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae4d4: mov cx, word ptr [eax + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edx + 0x80) | 0) >>> 0), 16); // 5ae4db: cmp cx, word ptr [edx + 0x80]
        if (R.cLE) { pc = 0x5ae583; continue; } // 5ae4e2: jle 0x5ae583
        pc = 0x5ae4e8; continue;
      case 0x5ae4e8:
        R.sub(R.m.u8(((R.esp + 0x67) | 0) >>> 0), 0xff, 8); // 5ae4e8: cmp byte ptr [esp + 0x67], 0xff
        if (!R.zf) { pc = 0x5ae583; continue; } // 5ae4ed: jne 0x5ae583
        pc = 0x5ae4f3; continue;
      case 0x5ae4f3:
        R.push((R.ebx >>> 0)); // 5ae4f3: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae4f4: mov ecx, ebp
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5ae4f6: call 0x5abc30
        R.edi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5ae4fb: mov edi, dword ptr [esp + 0x2e4]
        R.push(0x0); // 5ae502: push 0
        R.push((R.edi >>> 0)); // 5ae504: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae505: mov ecx, ebp
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5ae507: call 0x5aa680
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae50c: mov ax, word ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae511: mov cx, word ptr [esp + 0x16]
        R.m.w16(((R.esp + 0x4e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ae516: mov word ptr [esp + 0x4e], ax
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5ae51b: lea edx, [esp + 0x10]
        R.push(0x0); // 5ae51f: push 0
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5ae521: lea eax, [esp + 0x28]
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ae525: mov word ptr [esp + 0x50], cx
        R.push((R.edx >>> 0)); // 5ae52a: push edx
        R.push((R.eax >>> 0)); // 5ae52b: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae52c: mov ecx, ebp
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5ae52e: call 0x5ad780
        R.esi = ((R.eax >>> 0)) | 0; // 5ae533: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae535: test esi, esi
        if (R.zf) { pc = 0x5ae561; continue; } // 5ae537: je 0x5ae561
        pc = 0x5ae539; continue;
      case 0x5ae539:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae539: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5ae53b: call 0x68d040
        R.push((R.esi >>> 0)); // 5ae540: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5ae541: call 0x944c94
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x62) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae546: mov al, byte ptr [esp + 0x62]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ae54a: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae54d: cmp al, 1
        if (R.zf) { pc = 0x5ae5fc; continue; } // 5ae54f: je 0x5ae5fc
        pc = 0x5ae555; continue;
      case 0x5ae555:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ae555: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 5ae559: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae55a: mov ecx, ebp
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5ae55c: call 0x5ab510
        pc = 0x5ae561; continue;
      case 0x5ae561:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5ae561: lea edx, [esp + 0x24]
        R.push(0x0); // 5ae565: push 0
        R.push((R.edx >>> 0)); // 5ae567: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae568: mov ecx, ebp
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5ae56a: call 0x5aa680
        R.push(0x0); // 5ae56f: push 0
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5ae571: lea eax, [esp + 0x28]
        R.push((R.edi >>> 0)); // 5ae575: push edi
        R.push((R.eax >>> 0)); // 5ae576: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae577: mov ecx, ebp
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5ae579: call 0x5aac70
        pc = 0x5ae662; continue; // 5ae57e: jmp 0x5ae662
      case 0x5ae583:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae583: mov cx, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae588: mov dx, word ptr [esp + 0x16]
        R.m.w16(((R.esp + 0x9e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ae58d: mov word ptr [esp + 0x9e], cx
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5ae595: lea eax, [esp + 0x10]
        R.push(0x0); // 5ae599: push 0
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5ae59b: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 5ae59f: push eax
        R.push((R.ecx >>> 0)); // 5ae5a0: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae5a1: mov ecx, ebp
        R.m.w16(((R.esp + 0xa8) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ae5a3: mov word ptr [esp + 0xa8], dx
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5ae5ab: call 0x5ad780
        R.esi = ((R.eax >>> 0)) | 0; // 5ae5b0: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae5b2: test esi, esi
        if (R.zf) { pc = 0x5ae5dd; continue; } // 5ae5b4: je 0x5ae5dd
        pc = 0x5ae5b6; continue;
      case 0x5ae5b6:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae5b6: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5ae5b8: call 0x68d040
        R.push((R.esi >>> 0)); // 5ae5bd: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5ae5be: call 0x944c94
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae5c3: mov al, byte ptr [esp + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ae5ca: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ae5cd: cmp al, 1
        if (R.zf) { pc = 0x5ae5fc; continue; } // 5ae5cf: je 0x5ae5fc
        pc = 0x5ae5d1; continue;
      case 0x5ae5d1:
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 5ae5d1: lea edx, [esp + 0x74]
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae5d5: mov ecx, ebp
        R.push((R.edx >>> 0)); // 5ae5d7: push edx
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5ae5d8: call 0x5ab510
        pc = 0x5ae5dd; continue;
      case 0x5ae5dd:
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 5ae5dd: lea eax, [esp + 0x74]
        R.push(0x0); // 5ae5e1: push 0
        R.push((R.eax >>> 0)); // 5ae5e3: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae5e4: mov ecx, ebp
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5ae5e6: call 0x5aa680
        R.push(0x0); // 5ae5eb: push 0
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 5ae5ed: lea ecx, [esp + 0x78]
        R.push((R.ebx >>> 0)); // 5ae5f1: push ebx
        R.push((R.ecx >>> 0)); // 5ae5f2: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5ae5f3: mov ecx, ebp
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5ae5f5: call 0x5aac70
        pc = 0x5ae662; continue; // 5ae5fa: jmp 0x5ae662
      case 0x5ae5fc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ae5fc: xor eax, eax
        pc = 0x5ae667; continue; // 5ae5fe: jmp 0x5ae667
      case 0x5ae600:
        R.edx = (((R.esp + 0xd4) | 0)) | 0; // 5ae600: lea edx, [esp + 0xd4]
        R.eax = (((R.esp + 0x1d4) | 0)) | 0; // 5ae607: lea eax, [esp + 0x1d4]
        R.push((R.edx >>> 0)); // 5ae60e: push edx
        R.push((R.eax >>> 0)); // 5ae60f: push eax
        R.push((R.edi >>> 0)); // 5ae610: push edi
        R.push((R.edi >>> 0)); // 5ae611: push edi
        R.push(0x9cc208); // 5ae612: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ae617: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ae61c: add esp, 0x14
        R.ecx = (((R.esp + 0xd4) | 0)) | 0; // 5ae61f: lea ecx, [esp + 0xd4]
        R.edx = (((R.esp + 0x1d4) | 0)) | 0; // 5ae626: lea edx, [esp + 0x1d4]
        R.push(0xde6); // 5ae62d: push 0xde6
        R.push((R.ecx >>> 0)); // 5ae632: push ecx
        R.push((R.edx >>> 0)); // 5ae633: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ae634: call 0x90d130
        R.push((R.eax >>> 0)); // 5ae639: push eax
        R.push(0x9870e8); // 5ae63a: push 0x9870e8
        R.push(0xae24d0); // 5ae63f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ae644: call 0x944c9f
        R.push((R.edi >>> 0)); // 5ae649: push edi
        R.push(0xae24d0); // 5ae64a: push 0xae24d0
        R.push(0x9870e0); // 5ae64f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ae654: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ae659: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5ae65c: mov dword ptr [0xb67a34], edi
        pc = 0x5ae662; continue;
      case 0x5ae662:
        R.eax = (0x1) | 0; // 5ae662: mov eax, 1
        pc = 0x5ae667; continue;
      case 0x5ae667:
        R.ecx = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 5ae667: mov ecx, dword ptr [esp + 0x2d4]
        R.edi = (R.pop()) | 0; // 5ae66e: pop edi
        R.esi = (R.pop()) | 0; // 5ae66f: pop esi
        R.ebp = (R.pop()) | 0; // 5ae670: pop ebp
        R.ebx = (R.pop()) | 0; // 5ae671: pop ebx
        /* fs */ // 5ae672: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2d0, 32)) | 0; // 5ae679: add esp, 0x2d0
        return R.ret(2); // 5ae67f: ret 8
      default: throw new Error(`f_5ae380: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
