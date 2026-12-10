// 0x5ab510 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b0850=1, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 54c5b0=2tc, 54c770=2tc, 54c8e0=2tc, 5ad780=3tc, 5af2f0=2c, 5e8290=9, 68d040=0t, 68d0d0=2tc, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ab510(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ab510;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ab510:
        R.push(0xffffffff); // 5ab510: push -1
        R.push(0x959707); // 5ab512: push 0x959707
        R.eax = (0) | 0; // 5ab517: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5ab51d: push eax
        /* fs */ // 5ab51e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2f4, 32)) | 0; // 5ab525: sub esp, 0x2f4
        R.push((R.ebx >>> 0)); // 5ab52b: push ebx
        R.push((R.ebp >>> 0)); // 5ab52c: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 5ab52d: mov ebx, ecx
        R.push((R.esi >>> 0)); // 5ab52f: push esi
        R.push((R.edi >>> 0)); // 5ab530: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5ab531: lea ecx, [esp + 0x2c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ab535: call 0x54a110
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5ab53a: xor ebp, ebp
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab53c: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x30c) | 0) >>> 0, (R.ebp >>> 0)); // 5ab540: mov dword ptr [esp + 0x30c], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ab547: call 0x54a110
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ab54c: lea ecx, [esp + 0x14]
        R.m.w8(((R.esp + 0x30c) | 0) >>> 0, 0x1); // 5ab550: mov byte ptr [esp + 0x30c], 1
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ab558: call 0x54a110
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5ab55d: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0x30c) | 0) >>> 0, 0x2); // 5ab561: mov byte ptr [esp + 0x30c], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ab569: call 0x54a110
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5ab56e: lea ecx, [esp + 0x34]
        R.m.w8(((R.esp + 0x30c) | 0) >>> 0, 0x3); // 5ab572: mov byte ptr [esp + 0x30c], 3
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5ab57a: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x314) | 0) >>> 0)) | 0; // 5ab57f: mov esi, dword ptr [esp + 0x314]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5ab586: or eax, 0xffffffff
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5ab589: cmp esi, ebp
        R.m.w8(((R.esp + 0x30c) | 0) >>> 0, 0x4); // 5ab58b: mov byte ptr [esp + 0x30c], 4
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, 0x2); // 5ab593: mov word ptr [esp + 0x58], 2
        R.m.w16(((R.esp + 0x5a) | 0) >>> 0, 0x1); // 5ab59a: mov word ptr [esp + 0x5a], 1
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ab5a1: mov word ptr [esp + 0x5c], ax
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, 0x5); // 5ab5a6: mov word ptr [esp + 0x5e], 5
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, 0x6); // 5ab5ad: mov word ptr [esp + 0x60], 6
        R.m.w16(((R.esp + 0x62) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ab5b4: mov word ptr [esp + 0x62], ax
        R.m.w16(((R.esp + 0x64) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5ab5b9: mov word ptr [esp + 0x64], bp
        R.m.w16(((R.esp + 0x66) | 0) >>> 0, 0x3); // 5ab5be: mov word ptr [esp + 0x66], 3
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, 0x4); // 5ab5c5: mov word ptr [esp + 0x68], 4
        if (!R.zf) { pc = 0x5ab635; continue; } // 5ab5cc: jne 0x5ab635
        pc = 0x5ab5ce; continue;
      case 0x5ab5ce:
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5ab5ce: lea eax, [esp + 0x104]
        R.ecx = (((R.esp + 0x204) | 0)) | 0; // 5ab5d5: lea ecx, [esp + 0x204]
        R.push((R.eax >>> 0)); // 5ab5dc: push eax
        R.push((R.ecx >>> 0)); // 5ab5dd: push ecx
        R.push((R.ebp >>> 0)); // 5ab5de: push ebp
        R.push((R.ebp >>> 0)); // 5ab5df: push ebp
        R.push(0x9cc208); // 5ab5e0: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ab5e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab5ea: add esp, 0x14
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5ab5ed: lea edx, [esp + 0x104]
        R.eax = (((R.esp + 0x204) | 0)) | 0; // 5ab5f4: lea eax, [esp + 0x204]
        R.push(0x4d7); // 5ab5fb: push 0x4d7
        R.push((R.edx >>> 0)); // 5ab600: push edx
        R.push((R.eax >>> 0)); // 5ab601: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ab602: call 0x90d130
        R.push((R.eax >>> 0)); // 5ab607: push eax
        R.push(0x9870e8); // 5ab608: push 0x9870e8
        R.push(0xae24d0); // 5ab60d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ab612: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5ab617: push ebp
        R.push(0xae24d0); // 5ab618: push 0xae24d0
        R.push(0x9870e0); // 5ab61d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ab622: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ab627: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5ab62a: mov dword ptr [0xb67a34], ebp
        pc = 0x5abac8; continue; // 5ab630: jmp 0x5abac8
      case 0x5ab635:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab635: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab639: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5ab63d: push ecx
        R.push((R.edx >>> 0)); // 5ab63e: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5ab63f: lea ecx, [esp + 0x2c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab643: call 0x549ef0
        R.push((R.eax >>> 0)); // 5ab648: push eax
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5ab649: lea eax, [esp + 0x40]
        R.push((R.eax >>> 0)); // 5ab64d: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab64e: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab652: call 0x417c10
        R.ecx = (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ab657: movsx ecx, word ptr [esi + 0x30]
        R.push((R.ecx >>> 0)); // 5ab65b: push ecx
        R.call(0x4b0850, { n: 1, thisEcx: false, calleeClean: false }); // 5ab65c: call 0x4b0850
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ab661: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5ab664: cmp al, 3
        if (R.zf) { pc = 0x5ab679; continue; } // 5ab666: je 0x5ab679
        pc = 0x5ab668; continue;
      case 0x5ab668:
        R.edx = (((R.m.u16(((R.esi + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ab668: movsx edx, word ptr [esi + 0x30]
        R.push((R.edx >>> 0)); // 5ab66c: push edx
        R.call(0x4b0850, { n: 1, thisEcx: false, calleeClean: false }); // 5ab66d: call 0x4b0850
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ab672: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5ab675: cmp al, 4
        if (!R.zf) { pc = 0x5ab6ae; continue; } // 5ab677: jne 0x5ab6ae
        pc = 0x5ab679; continue;
      case 0x5ab679:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab679: mov cl, byte ptr [esi + 0x42]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab67c: mov dx, word ptr [esi + 0x34]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5ab680: mov eax, dword ptr [esi]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ab682: mov byte ptr [esp + 0x4c], cl
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5ab686: mov ecx, dword ptr [esi + 0x10]
        R.m.w16(((R.esp + 0x4d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ab689: mov word ptr [esp + 0x4d], dx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 5ab68e: mov dword ptr [esp + 0x48], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5ab692: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 5ab695: lea edx, [esp + 0x48]
        R.m.w32(((R.esp + 0x53) | 0) >>> 0, (R.ecx >>> 0)); // 5ab699: mov dword ptr [esp + 0x53], ecx
        R.push(0xf); // 5ab69d: push 0xf
        R.push((R.edx >>> 0)); // 5ab69f: push edx
        R.ecx = (0xae2a48) | 0; // 5ab6a0: mov ecx, 0xae2a48
        R.m.w32(((R.esp + 0x57) | 0) >>> 0, (R.eax >>> 0)); // 5ab6a5: mov dword ptr [esp + 0x57], eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab6a9: call 0x68d0d0
        pc = 0x5ab6ae; continue;
      case 0x5ab6ae:
        R.eax = (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ab6ae: movsx eax, byte ptr [esi + 0x3a]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 5ab6b2: add eax, -2
        R.sub((R.eax >>> 0), 0x8, 32); // 5ab6b5: cmp eax, 8
        if (!R.cBE) { pc = 0x5ab8a8; continue; } // 5ab6b8: ja 0x5ab8a8
        pc = 0x5ab6be; continue;
      case 0x5ab6be:
        pc = [0x5ab6c5, 0x5ab8a8, 0x5ab824, 0x5ab7f0, 0x5ab824, 0x5ab867, 0x5ab867, 0x5ab8a8, 0x5ab867][R.eax >>> 0]; continue; // 5ab6be: jmp dword ptr [eax*4 + 0x5abae4]
      case 0x5ab6c5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab6c5: mov ax, word ptr [esi + 0x24]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5ab6c9: cmp ax, bp
        if (R.zf) { pc = 0x5ab6e7; continue; } // 5ab6cc: je 0x5ab6e7
        pc = 0x5ab6ce; continue;
      case 0x5ab6ce:
        R.push((R.eax >>> 0)); // 5ab6ce: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab6cf: mov ax, word ptr [esi + 0x26]
        R.push((R.eax >>> 0)); // 5ab6d3: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5ab6d4: lea ecx, [esp + 0x2c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab6d8: call 0x549ef0
        R.push((R.eax >>> 0)); // 5ab6dd: push eax
        R.ecx = (((R.esp + 0xf0) | 0)) | 0; // 5ab6de: lea ecx, [esp + 0xf0]
        pc = 0x5ab764; continue; // 5ab6e5: jmp 0x5ab764
      case 0x5ab6e7:
        R.edx = (((R.esp + 0x204) | 0)) | 0; // 5ab6e7: lea edx, [esp + 0x204]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 5ab6ee: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 5ab6f5: push edx
        R.push((R.eax >>> 0)); // 5ab6f6: push eax
        R.push((R.ebp >>> 0)); // 5ab6f7: push ebp
        R.push((R.ebp >>> 0)); // 5ab6f8: push ebp
        R.push(0x9cc208); // 5ab6f9: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ab6fe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab703: add esp, 0x14
        R.ecx = (((R.esp + 0x204) | 0)) | 0; // 5ab706: lea ecx, [esp + 0x204]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 5ab70d: lea edx, [esp + 0x104]
        R.push(0x4f9); // 5ab714: push 0x4f9
        R.push((R.ecx >>> 0)); // 5ab719: push ecx
        R.push((R.edx >>> 0)); // 5ab71a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ab71b: call 0x90d130
        R.push((R.eax >>> 0)); // 5ab720: push eax
        R.push(0x9870e8); // 5ab721: push 0x9870e8
        R.push(0xae24d0); // 5ab726: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ab72b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 5ab730: push ebp
        R.push(0xae24d0); // 5ab731: push 0xae24d0
        R.push(0x9870e0); // 5ab736: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ab73b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ab740: add esp, 0x24
        R.eax = (((R.esp + 0xac) | 0)) | 0; // 5ab743: lea eax, [esp + 0xac]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ab74a: lea ecx, [esp + 0x14]
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5ab74e: mov dword ptr [0xb67a34], ebp
        R.push(0x2); // 5ab754: push 2
        R.push((R.eax >>> 0)); // 5ab756: push eax
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab757: call 0x54c770
        R.push((R.eax >>> 0)); // 5ab75c: push eax
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 5ab75d: lea ecx, [esp + 0xc0]
        pc = 0x5ab764; continue;
      case 0x5ab764:
        R.push((R.ecx >>> 0)); // 5ab764: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ab765: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab769: call 0x417c10
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ab76e: mov edi, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ab772: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.esp + 0xcc) | 0)) | 0; // 5ab776: lea eax, [esp + 0xcc]
        R.push(0x14); // 5ab77d: push 0x14
        R.push((R.eax >>> 0)); // 5ab77f: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab780: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 5ab784: mov dword ptr [esp + 0x44], edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 5ab788: mov dword ptr [esp + 0x48], edx
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab78c: call 0x54c770
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab791: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab795: mov dx, word ptr [esp + 0x3e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ab79a: cmp dx, cx
        if (!R.cBE) { pc = 0x5ab7af; continue; } // 5ab79d: ja 0x5ab7af
        pc = 0x5ab79f; continue;
      case 0x5ab79f:
        if (R.cf) { pc = 0x5ab7d0; continue; } // 5ab79f: jb 0x5ab7d0
        pc = 0x5ab7a1; continue;
      case 0x5ab7a1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ab7a1: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5ab7a3: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ab7a6: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 5ab7a9: mov eax, ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5ab7ab: cmp eax, ebp
        if (R.zf) { pc = 0x5ab7d0; continue; } // 5ab7ad: je 0x5ab7d0
        pc = 0x5ab7af; continue;
      case 0x5ab7af:
        R.edx = (((R.esp + 0xdc) | 0)) | 0; // 5ab7af: lea edx, [esp + 0xdc]
        R.push(0x4); // 5ab7b6: push 4
        R.push((R.edx >>> 0)); // 5ab7b8: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab7b9: lea ecx, [esp + 0x1c]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab7bd: call 0x54c770
        R.push((R.eax >>> 0)); // 5ab7c2: push eax
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 5ab7c3: lea eax, [esp + 0x90]
        R.push((R.eax >>> 0)); // 5ab7ca: push eax
        pc = 0x5ab89f; continue; // 5ab7cb: jmp 0x5ab89f
      case 0x5ab7d0:
        R.ecx = (((R.esp + 0xd4) | 0)) | 0; // 5ab7d0: lea ecx, [esp + 0xd4]
        R.push(0x3); // 5ab7d7: push 3
        R.push((R.ecx >>> 0)); // 5ab7d9: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab7da: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab7de: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5ab7e3: push eax
        R.edx = (((R.esp + 0xa8) | 0)) | 0; // 5ab7e4: lea edx, [esp + 0xa8]
        pc = 0x5ab89e; continue; // 5ab7eb: jmp 0x5ab89e
      case 0x5ab7f0:
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 5ab7f0: lea eax, [esp + 0xf4]
        R.push(0x1); // 5ab7f7: push 1
        R.push((R.eax >>> 0)); // 5ab7f9: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab7fa: lea ecx, [esp + 0x1c]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab7fe: call 0x54c770
        R.ecx = (((R.esp + 0xb4) | 0)) | 0; // 5ab803: lea ecx, [esp + 0xb4]
        R.push((R.eax >>> 0)); // 5ab80a: push eax
        R.push((R.ecx >>> 0)); // 5ab80b: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ab80c: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab810: call 0x417c10
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5ab815: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 5ab819: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 5ab820: push edx
        R.push((R.eax >>> 0)); // 5ab821: push eax
        pc = 0x5ab89f; continue; // 5ab822: jmp 0x5ab89f
      case 0x5ab824:
        R.ecx = (((R.esp + 0xc4) | 0)) | 0; // 5ab824: lea ecx, [esp + 0xc4]
        R.push(0x2); // 5ab82b: push 2
        R.push((R.ecx >>> 0)); // 5ab82d: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab82e: lea ecx, [esp + 0x1c]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab832: call 0x54c770
        R.edx = (((R.esp + 0xfc) | 0)) | 0; // 5ab837: lea edx, [esp + 0xfc]
        R.push((R.eax >>> 0)); // 5ab83e: push eax
        R.push((R.edx >>> 0)); // 5ab83f: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ab840: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab844: call 0x417c10
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 5ab849: lea eax, [esp + 0x94]
        R.push(0x3); // 5ab850: push 3
        R.push((R.eax >>> 0)); // 5ab852: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab853: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab857: call 0x54c5b0
        R.ecx = (((R.esp + 0x9c) | 0)) | 0; // 5ab85c: lea ecx, [esp + 0x9c]
        R.push((R.eax >>> 0)); // 5ab863: push eax
        R.push((R.ecx >>> 0)); // 5ab864: push ecx
        pc = 0x5ab89f; continue; // 5ab865: jmp 0x5ab89f
      case 0x5ab867:
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 5ab867: lea edx, [esp + 0x7c]
        R.push(0x1); // 5ab86b: push 1
        R.push((R.edx >>> 0)); // 5ab86d: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab86e: lea ecx, [esp + 0x1c]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5ab872: call 0x54c770
        R.push((R.eax >>> 0)); // 5ab877: push eax
        R.eax = (((R.esp + 0x88) | 0)) | 0; // 5ab878: lea eax, [esp + 0x88]
        R.push((R.eax >>> 0)); // 5ab87f: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ab880: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab884: call 0x417c10
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 5ab889: lea ecx, [esp + 0x74]
        R.push(0x3); // 5ab88d: push 3
        R.push((R.ecx >>> 0)); // 5ab88f: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5ab890: lea ecx, [esp + 0x1c]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab894: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5ab899: push eax
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 5ab89a: lea edx, [esp + 0x4c]
        pc = 0x5ab89e; continue;
      case 0x5ab89e:
        R.push((R.edx >>> 0)); // 5ab89e: push edx
        pc = 0x5ab89f; continue;
      case 0x5ab89f:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5ab89f: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab8a3: call 0x417c10
        pc = 0x5ab8a8; continue;
      case 0x5ab8a8:
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 5ab8a8: mov byte ptr [esp + 0x11], 0
        pc = 0x5ab8ad; continue;
      case 0x5ab8ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ab8ad: xor al, al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ab8af: mov byte ptr [esp + 0x12], al
        pc = 0x5ab8b3; continue;
      case 0x5ab8b3:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ab8b3: movsx eax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ab8b6: xor cl, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5ab8b8: lea eax, [eax + eax*2]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ab8bb: mov byte ptr [esp + 0x13], cl
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 5ab8bf: mov dword ptr [esp + 0x3c], eax
        pc = 0x5ab8c3; continue;
      case 0x5ab8c3:
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ab8c3: mov edi, dword ptr [esp + 0x3c]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ab8c7: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5ab8ca: add edx, edi
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + R.edx * 2 + 0x58) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab8cc: mov bp, word ptr [esp + edx*2 + 0x58]
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 5ab8d1: cmp bp, -1
        if (R.zf) { pc = 0x5aba1d; continue; } // 5ab8d5: je 0x5aba1d
        pc = 0x5ab8db; continue;
      case 0x5ab8db:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5ab8db: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5ab8df: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 5ab8e3: push eax
        R.push((R.ecx >>> 0)); // 5ab8e4: push ecx
        pc = 0x5ab8e5; continue;
      case 0x5ab8e5:
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5ab8e5: lea ecx, [esp + 0x3c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5ab8e9: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab8ee: mov ax, word ptr [esp + 0x1e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab8f3: mov cx, word ptr [esp + 0x36]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ab8f8: cmp ax, cx
        if (!R.cBE) { pc = 0x5ab91a; continue; } // 5ab8fb: ja 0x5ab91a
        pc = 0x5ab8fd; continue;
      case 0x5ab8fd:
        if (R.cf) { pc = 0x5aba19; continue; } // 5ab8fd: jb 0x5aba19
        pc = 0x5ab903; continue;
      case 0x5ab903:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab903: mov dx, word ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ab908: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x34) | 0) >>> 0), 16); // 5ab90a: cmp dx, word ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ab90f: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab912: test eax, eax
        if (R.zf) { pc = 0x5aba19; continue; } // 5ab914: je 0x5aba19
        pc = 0x5ab91a; continue;
      case 0x5ab91a:
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 5ab91a: lea eax, [esp + 0x6c]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5ab91e: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 5ab922: push eax
        R.push((R.ebp >>> 0)); // 5ab923: push ebp
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab924: call 0x54a2d0
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 5ab929: lea ecx, [esp + 0x74]
        R.push(0x2); // 5ab92d: push 2
        R.push((R.ecx >>> 0)); // 5ab92f: push ecx
        R.ecx = (0xae2c90) | 0; // 5ab930: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab935: call 0x54c5b0
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ab93a: mov edi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ab93c: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x6e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab93f: mov ax, word ptr [esp + 0x6e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 5ab944: mov dword ptr [esp + 0x24], edi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab948: mov cx, word ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5ab94d: mov dword ptr [esp + 0x28], edx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5ab951: cmp cx, ax
        if (!R.cBE) { pc = 0x5ab9f8; continue; } // 5ab954: ja 0x5ab9f8
        pc = 0x5ab95a; continue;
      case 0x5ab95a:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5ab95a: mov ecx, dword ptr [esp + 0x6c]
        if (R.cf) { pc = 0x5ab970; continue; } // 5ab95e: jb 0x5ab970
        pc = 0x5ab960; continue;
      case 0x5ab960:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ab960: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ab962: cmp di, cx
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ab965: setg dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ab968: test edx, edx
        if (!R.zf) { pc = 0x5ab9f8; continue; } // 5ab96a: jne 0x5ab9f8
        pc = 0x5ab970; continue;
      case 0x5ab970:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab970: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5ab975: cmp dx, ax
        if (R.cf) { pc = 0x5ab9f8; continue; } // 5ab978: jb 0x5ab9f8
        pc = 0x5ab97a; continue;
      case 0x5ab97a:
        if (!R.cBE) { pc = 0x5ab98a; continue; } // 5ab97a: ja 0x5ab98a
        pc = 0x5ab97c; continue;
      case 0x5ab97c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ab97c: xor edx, edx
        R.sub(R.m.u16(((R.esp + 0x1c) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5ab97e: cmp word ptr [esp + 0x1c], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5ab983: setl dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ab986: test edx, edx
        if (!R.zf) { pc = 0x5ab9f8; continue; } // 5ab988: jne 0x5ab9f8
        pc = 0x5ab98a; continue;
      case 0x5ab98a:
        R.m.w16(((R.esi + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ab98a: mov word ptr [esi + 0x28], ax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5ab98e: mov eax, dword ptr [esi + 0x14]
        R.m.w16(((R.esi + 0x2a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ab991: mov word ptr [esi + 0x2a], cx
        R.push((R.ebp >>> 0)); // 5ab995: push ebp
        R.push((R.eax >>> 0)); // 5ab996: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 5ab997: mov ecx, ebx
        R.call(0x5af2f0, { n: 2, thisEcx: false, calleeClean: true }); // 5ab999: call 0x5af2f0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab99e: mov dl, byte ptr [esp + 0x11]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ab9a2: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 5ab9a4: cmp dl, 1
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5ab9a7: lea edx, [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 5ab9ab: sete cl
        R.push((R.ecx >>> 0)); // 5ab9ae: push ecx
        R.push((R.edx >>> 0)); // 5ab9af: push edx
        R.push((R.esi >>> 0)); // 5ab9b0: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5ab9b1: mov ecx, ebx
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ab9b3: mov byte ptr [esi + 0x3f], al
        R.call(0x5ad780, { n: 3, thisEcx: true, calleeClean: true }); // 5ab9b6: call 0x5ad780
        R.edi = ((R.eax >>> 0)) | 0; // 5ab9bb: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ab9bd: test edi, edi
        if (!R.zf) { pc = 0x5ab9cf; continue; } // 5ab9bf: jne 0x5ab9cf
        pc = 0x5ab9c1; continue;
      case 0x5ab9c1:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5ab9c1: mov eax, dword ptr [esp + 0x44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab9c5: test eax, eax
        if (R.zf) { pc = 0x5abac8; continue; } // 5ab9c7: je 0x5abac8
        pc = 0x5ab9cd; continue;
      case 0x5ab9cd:
        pc = 0x5ab9e3; continue; // 5ab9cd: jmp 0x5ab9e3
      case 0x5ab9cf:
        R.ecx = ((R.edi >>> 0)) | 0; // 5ab9cf: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5ab9d1: call 0x68d040
        R.push((R.edi >>> 0)); // 5ab9d6: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5ab9d7: call 0x944c94
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ab9dc: mov eax, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ab9e0: add esp, 4
        pc = 0x5ab9e3; continue;
      case 0x5ab9e3:
        R.sub((R.eax >>> 0), 0x1, 32); // 5ab9e3: cmp eax, 1
        if (R.zf) { pc = 0x5abac8; continue; } // 5ab9e6: je 0x5abac8
        pc = 0x5ab9ec; continue;
      case 0x5ab9ec:
        R.ecx = (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ab9ec: movsx ecx, byte ptr [esi + 0x3a]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ab9f0: cmp ecx, eax
        if (!R.cLE) { pc = 0x5abac8; continue; } // 5ab9f2: jg 0x5abac8
        pc = 0x5ab9f8; continue;
      case 0x5ab9f8:
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 5ab9f8: lea edx, [esp + 0x84]
        R.push(0x4); // 5ab9ff: push 4
        R.push((R.edx >>> 0)); // 5aba01: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5aba02: lea ecx, [esp + 0x3c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5aba06: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5aba0b: push eax
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 5aba0c: lea eax, [esp + 0x80]
        R.push((R.eax >>> 0)); // 5aba13: push eax
        pc = 0x5ab8e5; continue; // 5aba14: jmp 0x5ab8e5
      case 0x5aba19:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aba19: mov cl, byte ptr [esp + 0x13]
        pc = 0x5aba1d; continue;
      case 0x5aba1d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5aba1d: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 5aba1f: cmp cl, 3
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5aba22: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x5ab8c3; continue; } // 5aba26: jl 0x5ab8c3
        pc = 0x5aba2c; continue;
      case 0x5aba2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aba2c: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5aba30: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5aba32: cmp al, 3
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aba34: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x5ab8b3; continue; } // 5aba38: jl 0x5ab8b3
        pc = 0x5aba3e; continue;
      case 0x5aba3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aba3e: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5aba42: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5aba44: cmp al, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5aba46: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x5ab8ad; continue; } // 5aba4a: jl 0x5ab8ad
        pc = 0x5aba50; continue;
      case 0x5aba50:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 5aba50: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 5aba55: mov ecx, dword ptr [0xae2c94]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aba5b: mov dx, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5aba60: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5aba64: mov dword ptr [esp + 0x28], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aba68: mov cx, word ptr [esp + 0x26]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5aba6d: cmp cx, dx
        if (!R.cBE) { pc = 0x5aba84; continue; } // 5aba70: ja 0x5aba84
        pc = 0x5aba72; continue;
      case 0x5aba72:
        if (R.cf) { pc = 0x5aba97; continue; } // 5aba72: jb 0x5aba97
        pc = 0x5aba74; continue;
      case 0x5aba74:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5aba74: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 5aba76: cmp ax, word ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5aba7b: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 5aba7e: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aba80: test eax, eax
        if (R.zf) { pc = 0x5aba97; continue; } // 5aba82: je 0x5aba97
        pc = 0x5aba84; continue;
      case 0x5aba84:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 5aba84: lea eax, [esp + 0x48]
        R.push(0xae2c90); // 5aba88: push 0xae2c90
        R.push((R.eax >>> 0)); // 5aba8d: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aba8e: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5aba92: call 0x417c10
        pc = 0x5aba97; continue;
      case 0x5aba97:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5aba97: lea ecx, [esp + 0x48]
        R.push(0x2); // 5aba9b: push 2
        R.push((R.ecx >>> 0)); // 5aba9d: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5aba9e: lea ecx, [esp + 0x1c]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5abaa2: call 0x54c5b0
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 5abaa7: lea edx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 5abaab: push eax
        R.push((R.edx >>> 0)); // 5abaac: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5abaad: lea ecx, [esp + 0x1c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5abab1: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abab6: mov ax, word ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ababb: mov cx, word ptr [esp + 0x16]
        R.m.w16(((R.esi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5abac0: mov word ptr [esi + 0x2a], ax
        R.m.w16(((R.esi + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5abac4: mov word ptr [esi + 0x28], cx
        pc = 0x5abac8; continue;
      case 0x5abac8:
        R.ecx = (R.m.u32(((R.esp + 0x304) | 0) >>> 0)) | 0; // 5abac8: mov ecx, dword ptr [esp + 0x304]
        R.edi = (R.pop()) | 0; // 5abacf: pop edi
        R.esi = (R.pop()) | 0; // 5abad0: pop esi
        R.ebp = (R.pop()) | 0; // 5abad1: pop ebp
        R.ebx = (R.pop()) | 0; // 5abad2: pop ebx
        /* fs */ // 5abad3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x300, 32)) | 0; // 5abada: add esp, 0x300
        return R.ret(1); // 5abae0: ret 4
      default: throw new Error(`f_5ab510: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
