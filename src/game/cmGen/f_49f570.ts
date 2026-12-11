// 0x49f570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 448110=1tc, 4a25f0=1c, 4a4850=1tc, 4a4a30=1tc, 4aceb0=1tc, 4ad030=2tc, 4b0700=1, 54a110=0t, 54cc30=3tc, 58a4d0=3, 599850=1tc, 5a0590=1tc, 5c6710=1tc, 5e8290=9, 74b060=6tc, 7e4750=3, 7e4920=2, 7e4a30=2, 7e4be0=2, 7e56d0=1, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49f570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49f570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x49f570:
        R.push(0xffffffff); // 49f570: push -1
        R.push(0x9566e7); // 49f572: push 0x9566e7
        R.eax = (0) | 0; // 49f577: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49f57d: push eax
        /* fs */ // 49f57e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x440, 32)) | 0; // 49f585: sub esp, 0x440
        R.push((R.esi >>> 0)); // 49f58b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 49f58c: mov esi, ecx
        R.push((R.edi >>> 0)); // 49f58e: push edi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 49f58f: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 49f593: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x458) | 0) >>> 0)) | 0; // 49f598: mov eax, dword ptr [esp + 0x458]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 49f59f: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 49f5a1: cmp eax, edi
        R.m.w32(((R.esp + 0x450) | 0) >>> 0, (R.edi >>> 0)); // 49f5a3: mov dword ptr [esp + 0x450], edi
        if (!R.zf) { pc = 0x49f5e2; continue; } // 49f5aa: jne 0x49f5e2
        pc = 0x49f5ac; continue;
      case 0x49f5ac:
        R.eax = (((R.esp + 0x248) | 0)) | 0; // 49f5ac: lea eax, [esp + 0x248]
        R.ecx = (((R.esp + 0x348) | 0)) | 0; // 49f5b3: lea ecx, [esp + 0x348]
        R.push((R.eax >>> 0)); // 49f5ba: push eax
        R.push((R.ecx >>> 0)); // 49f5bb: push ecx
        R.push((R.edi >>> 0)); // 49f5bc: push edi
        R.push((R.edi >>> 0)); // 49f5bd: push edi
        R.push(0x99ca94); // 49f5be: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 49f5c3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 49f5c8: add esp, 0x14
        R.edx = (((R.esp + 0x248) | 0)) | 0; // 49f5cb: lea edx, [esp + 0x248]
        R.eax = (((R.esp + 0x348) | 0)) | 0; // 49f5d2: lea eax, [esp + 0x348]
        R.push(0xed); // 49f5d9: push 0xed
        R.push((R.edx >>> 0)); // 49f5de: push edx
        R.push((R.eax >>> 0)); // 49f5df: push eax
        pc = 0x49f61f; continue; // 49f5e0: jmp 0x49f61f
      case 0x49f5e2:
        R.sub(R.m.u32(((R.esp + 0x45c) | 0) >>> 0), (R.edi >>> 0), 32); // 49f5e2: cmp dword ptr [esp + 0x45c], edi
        if (!R.zf) { pc = 0x49f654; continue; } // 49f5e9: jne 0x49f654
        pc = 0x49f5eb; continue;
      case 0x49f5eb:
        R.ecx = (((R.esp + 0x348) | 0)) | 0; // 49f5eb: lea ecx, [esp + 0x348]
        R.edx = (((R.esp + 0x248) | 0)) | 0; // 49f5f2: lea edx, [esp + 0x248]
        R.push((R.ecx >>> 0)); // 49f5f9: push ecx
        R.push((R.edx >>> 0)); // 49f5fa: push edx
        R.push((R.edi >>> 0)); // 49f5fb: push edi
        R.push((R.edi >>> 0)); // 49f5fc: push edi
        R.push(0x99ca94); // 49f5fd: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 49f602: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 49f607: add esp, 0x14
        R.eax = (((R.esp + 0x348) | 0)) | 0; // 49f60a: lea eax, [esp + 0x348]
        R.ecx = (((R.esp + 0x248) | 0)) | 0; // 49f611: lea ecx, [esp + 0x248]
        R.push(0xf5); // 49f618: push 0xf5
        R.push((R.eax >>> 0)); // 49f61d: push eax
        R.push((R.ecx >>> 0)); // 49f61e: push ecx
        pc = 0x49f61f; continue;
      case 0x49f61f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 49f61f: call 0x90d130
        R.push((R.eax >>> 0)); // 49f624: push eax
        R.push(0x9870e8); // 49f625: push 0x9870e8
        R.push(0xae24d0); // 49f62a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 49f62f: call 0x944c9f
        R.push((R.edi >>> 0)); // 49f634: push edi
        R.push(0xae24d0); // 49f635: push 0xae24d0
        R.push(0x9870e0); // 49f63a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 49f63f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 49f644: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 49f647: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 49f64d: xor eax, eax
        pc = 0x4a19cd; continue; // 49f64f: jmp 0x4a19cd
      case 0x49f654:
        R.push((R.ebx >>> 0)); // 49f654: push ebx
        R.push((R.ebp >>> 0)); // 49f655: push ebp
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 49f656: mov dword ptr [esp + 0x40], edi
        pc = 0x49f65a; continue;
      case 0x49f65a:
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 49f65a: mov ebx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 49f65e: mov eax, dword ptr [esp + 0x460]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 49f665: test ebx, ebx
        if (!R.zf) { pc = 0x49f66e; continue; } // 49f667: jne 0x49f66e
        pc = 0x49f669; continue;
      case 0x49f669:
        R.ebp = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 49f669: mov ebp, dword ptr [eax + 0x1c]
        pc = 0x49f671; continue; // 49f66c: jmp 0x49f671
      case 0x49f66e:
        R.ebp = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 49f66e: mov ebp, dword ptr [eax + 0x20]
        pc = 0x49f671; continue;
      case 0x49f671:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 49f671: lea edx, [esp + 0x18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 49f675: mov dword ptr [esp + 0x10], ebp
        R.push((R.edx >>> 0)); // 49f679: push edx
        R.push((R.ebp >>> 0)); // 49f67a: push ebp
        R.push((R.eax >>> 0)); // 49f67b: push eax
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 49f67c: call 0x7e4750
        R.eax = ((R.ebx >>> 0)) | 0; // 49f681: mov eax, ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 49f683: add esp, 0xc
        R.eax = (R.shl((R.eax >>> 0), 0x6, 32)) | 0; // 49f686: shl eax, 6
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 49f689: add eax, ebx
        R.push((R.ebp >>> 0)); // 49f68b: push ebp
        R.eax = (((R.ebx + R.eax * 2) | 0)) | 0; // 49f68c: lea eax, [ebx + eax*2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 49f68f: lea ecx, [eax + eax*2]
        R.edx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 49f692: lea edx, [ebx + ecx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 49f695: mov ecx, esi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 49f697: mov dword ptr [esp + 0x4c], edx
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 49f69b: call 0x4a4850
        R.edi = ((R.eax >>> 0)) | 0; // 49f6a0: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 49f6a2: test edi, edi
        if (!R.zf) { pc = 0x49f6b0; continue; } // 49f6a4: jne 0x49f6b0
        pc = 0x49f6a6; continue;
      case 0x49f6a6:
        R.push((R.ebp >>> 0)); // 49f6a6: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 49f6a7: mov ecx, esi
        R.call(0x4aceb0, { n: 1, thisEcx: true, calleeClean: true }); // 49f6a9: call 0x4aceb0
        R.edi = ((R.eax >>> 0)) | 0; // 49f6ae: mov edi, eax
        pc = 0x49f6b0; continue;
      case 0x49f6b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f6b0: mov dl, byte ptr [edi + 4]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 49f6b3: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 49f6b7: inc dl
        R.push((R.eax >>> 0)); // 49f6b9: push eax
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f6ba: mov byte ptr [edi + 4], dl
        R.call(0x7e56d0, { n: 1, thisEcx: false, calleeClean: false }); // 49f6bd: call 0x7e56d0
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 49f6c2: mov dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f6c4: mov al, byte ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49f6c8: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 49f6cb: cmp al, 1
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f6cd: mov byte ptr [esp + 0x3f], dl
        if (!R.zf) { pc = 0x49f919; continue; } // 49f6d1: jne 0x49f919
        pc = 0x49f6d7; continue;
      case 0x49f6d7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f6d7: mov cl, byte ptr [edi + 5]
        R.ebx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f6da: mov ebx, dword ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 49f6e1: mov eax, dword ptr [edi + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 49f6e4: inc cl
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49f6e6: mov byte ptr [edi + 5], cl
        R.ecx = (R.m.u32(((R.ebx + 0x34) | 0) >>> 0)) | 0; // 49f6e9: mov ecx, dword ptr [ebx + 0x34]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 49f6ec: add eax, ecx
        R.ecx = (0xfffffff1) | 0; // 49f6ee: mov ecx, 0xfffffff1
        R.m.w32(((R.edi + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 49f6f3: mov dword ptr [edi + 6], eax
        R.eax = (((R.edi + 0x13) | 0)) | 0; // 49f6f6: lea eax, [edi + 0x13]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 49f6f9: sub ecx, edi
        pc = 0x49f6fb; continue;
      case 0x49f6fb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f6fb: mov dl, byte ptr [eax - 1]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f6fe: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 49f700: dec eax
        R.edx = (((R.ecx + R.eax) | 0)) | 0; // 49f701: lea edx, [ecx + eax]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 49f704: test edx, edx
        if (!R.cLE) { pc = 0x49f6fb; continue; } // 49f706: jg 0x49f6fb
        pc = 0x49f708; continue;
      case 0x49f708:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f708: mov al, byte ptr [esp + 0x3f]
        R.m.w8(((R.edi + 0xf) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f70c: mov byte ptr [edi + 0xf], al
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f70f: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49f715: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49f718: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49f71e: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49f71f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f724: test eax, eax
        if (!R.zf) { pc = 0x49f80c; continue; } // 49f726: jne 0x49f80c
        pc = 0x49f72c; continue;
      case 0x49f72c:
        R.eax = (R.m.u32(((R.ebx + 0x34) | 0) >>> 0)) | 0; // 49f72c: mov eax, dword ptr [ebx + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f72f: test eax, eax
        if (R.cLE) { pc = 0x49f80c; continue; } // 49f731: jle 0x49f80c
        pc = 0x49f737; continue;
      case 0x49f737:
        R.ecx = (R.m.u32(((R.esi + 0x2b4) | 0) >>> 0)) | 0; // 49f737: mov ecx, dword ptr [esi + 0x2b4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 49f73d: cmp ecx, -1
        if (R.zf) { pc = 0x49f74a; continue; } // 49f740: je 0x49f74a
        pc = 0x49f742; continue;
      case 0x49f742:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49f742: cmp eax, ecx
        if (R.cLE) { pc = 0x49f80c; continue; } // 49f744: jle 0x49f80c
        pc = 0x49f74a; continue;
      case 0x49f74a:
        R.m.w32(((R.esi + 0x2b4) | 0) >>> 0, (R.eax >>> 0)); // 49f74a: mov dword ptr [esi + 0x2b4], eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 49f750: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x210) | 0)) | 0; // 49f754: lea ecx, [esp + 0x210]
        R.ebx = (((R.esi + 0x2b8) | 0)) | 0; // 49f75b: lea ebx, [esi + 0x2b8]
        R.push((R.eax >>> 0)); // 49f761: push eax
        R.push((R.ecx >>> 0)); // 49f762: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 49f763: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49f765: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 49f76a: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f76e: mov ax, word ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f773: mov cx, word ptr [esp + 0x26]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 49f778: mov dword ptr [ebx + 8], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f77b: mov dl, byte ptr [esp + 0x28]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 49f77f: mov word ptr [ebx + 0xc], ax
        R.eax = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 49f783: mov eax, dword ptr [esp + 0x29]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 49f787: mov word ptr [ebx + 0xe], cx
        R.ecx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 49f78b: mov ecx, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f78f: mov byte ptr [ebx + 0x10], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f792: mov dl, byte ptr [esp + 0x31]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 49f796: mov dword ptr [ebx + 0x11], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f799: mov al, byte ptr [esp + 0x32]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 49f79d: mov dword ptr [ebx + 0x15], ecx
        R.ecx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 49f7a0: mov ecx, dword ptr [esp + 0x33]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f7a4: mov byte ptr [ebx + 0x19], dl
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f7a7: mov byte ptr [ebx + 0x1a], al
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 49f7aa: mov dword ptr [ebx + 0x1b], ecx
        R.eax = (R.m.u32(((R.esi + 0x4b) | 0) >>> 0)) | 0; // 49f7ad: mov eax, dword ptr [esi + 0x4b]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49f7b0: cmp eax, -1
        if (R.zf) { pc = 0x49f7c1; continue; } // 49f7b3: je 0x49f7c1
        pc = 0x49f7b5; continue;
      case 0x49f7b5:
        R.edx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f7b5: mov edx, dword ptr [esp + 0x464]
        R.sub(R.m.u32(((R.edx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 49f7bc: cmp dword ptr [edx + 0x34], eax
        if (R.cLE) { pc = 0x49f80c; continue; } // 49f7bf: jle 0x49f80c
        pc = 0x49f7c1; continue;
      case 0x49f7c1:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 49f7c1: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x49f7f4; continue; } // 49f7c9: jl 0x49f7f4
        pc = 0x49f7cb; continue;
      case 0x49f7cb:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f7cb: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 49f7d1: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 49f7d4: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 49f7d6: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 49f7d7: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49f7dc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f7df: test eax, eax
        if (R.zf) { pc = 0x49f7f4; continue; } // 49f7e1: je 0x49f7f4
        pc = 0x49f7e3; continue;
      case 0x49f7e3:
        R.eax = (0x1) | 0; // 49f7e3: mov eax, 1
        R.m.w32(((R.esi + 0x51e) | 0) >>> 0, (R.eax >>> 0)); // 49f7e8: mov dword ptr [esi + 0x51e], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 49f7ee: mov dword ptr [esi + 0x562], eax
        pc = 0x49f7f4; continue;
      case 0x49f7f4:
        R.eax = (R.m.u32(((R.esi + 0x2b4) | 0) >>> 0)) | 0; // 49f7f4: mov eax, dword ptr [esi + 0x2b4]
        R.ecx = (((R.esi + 0x2b8) | 0)) | 0; // 49f7fa: lea ecx, [esi + 0x2b8]
        R.push((R.ecx >>> 0)); // 49f800: push ecx
        R.ecx = (((R.esi + 0x4f) | 0)) | 0; // 49f801: lea ecx, [esi + 0x4f]
        R.m.w32(((R.esi + 0x4b) | 0) >>> 0, (R.eax >>> 0)); // 49f804: mov dword ptr [esi + 0x4b], eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 49f807: call 0x448110
        pc = 0x49f80c; continue;
      case 0x49f80c:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f80c: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49f812: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 49f818: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 49f81b: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49f81c: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f821: test eax, eax
        if (!R.zf) { pc = 0x49fb33; continue; } // 49f823: jne 0x49fb33
        pc = 0x49f829; continue;
      case 0x49f829:
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f829: mov ecx, dword ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.ecx + 0x34) | 0) >>> 0)) | 0; // 49f830: mov eax, dword ptr [ecx + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f833: test eax, eax
        if (R.cLE) { pc = 0x49fb33; continue; } // 49f835: jle 0x49fb33
        pc = 0x49f83b; continue;
      case 0x49f83b:
        R.ecx = (R.m.u32(((R.esi + 0x2d7) | 0) >>> 0)) | 0; // 49f83b: mov ecx, dword ptr [esi + 0x2d7]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 49f841: cmp ecx, -1
        if (R.zf) { pc = 0x49f84e; continue; } // 49f844: je 0x49f84e
        pc = 0x49f846; continue;
      case 0x49f846:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49f846: cmp eax, ecx
        if (!R.cL) { pc = 0x49fb33; continue; } // 49f848: jge 0x49fb33
        pc = 0x49f84e; continue;
      case 0x49f84e:
        R.m.w32(((R.esi + 0x2d7) | 0) >>> 0, (R.eax >>> 0)); // 49f84e: mov dword ptr [esi + 0x2d7], eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 49f854: lea edx, [esp + 0x18]
        R.ebx = (((R.esi + 0x2db) | 0)) | 0; // 49f858: lea ebx, [esi + 0x2db]
        R.eax = (((R.esp + 0x238) | 0)) | 0; // 49f85e: lea eax, [esp + 0x238]
        R.push((R.edx >>> 0)); // 49f865: push edx
        R.push((R.eax >>> 0)); // 49f866: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 49f867: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49f869: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 49f86e: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f872: mov dx, word ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f877: mov ax, word ptr [esp + 0x26]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 49f87c: mov dword ptr [ebx + 8], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f87f: mov cl, byte ptr [esp + 0x28]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 49f883: mov word ptr [ebx + 0xc], dx
        R.edx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 49f887: mov edx, dword ptr [esp + 0x29]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 49f88b: mov word ptr [ebx + 0xe], ax
        R.eax = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 49f88f: mov eax, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49f893: mov byte ptr [ebx + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f896: mov cl, byte ptr [esp + 0x31]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 49f89a: mov dword ptr [ebx + 0x11], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f89d: mov dl, byte ptr [esp + 0x32]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 49f8a1: mov dword ptr [ebx + 0x15], eax
        R.eax = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 49f8a4: mov eax, dword ptr [esp + 0x33]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49f8a8: mov byte ptr [ebx + 0x19], cl
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49f8ab: mov byte ptr [ebx + 0x1a], dl
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 49f8ae: mov dword ptr [ebx + 0x1b], eax
        R.eax = (R.m.u32(((R.esi + 0x6e) | 0) >>> 0)) | 0; // 49f8b1: mov eax, dword ptr [esi + 0x6e]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49f8b4: cmp eax, -1
        if (R.zf) { pc = 0x49f8c9; continue; } // 49f8b7: je 0x49f8c9
        pc = 0x49f8b9; continue;
      case 0x49f8b9:
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f8b9: mov ecx, dword ptr [esp + 0x464]
        R.sub(R.m.u32(((R.ecx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 49f8c0: cmp dword ptr [ecx + 0x34], eax
        if (!R.cL) { pc = 0x49fb33; continue; } // 49f8c3: jge 0x49fb33
        pc = 0x49f8c9; continue;
      case 0x49f8c9:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 49f8c9: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x49f8fc; continue; } // 49f8d1: jl 0x49f8fc
        pc = 0x49f8d3; continue;
      case 0x49f8d3:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f8d3: mov edx, dword ptr [esi + 0x502]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 49f8d9: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 49f8dc: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 49f8de: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 49f8df: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49f8e4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f8e7: test eax, eax
        if (R.zf) { pc = 0x49f8fc; continue; } // 49f8e9: je 0x49f8fc
        pc = 0x49f8eb; continue;
      case 0x49f8eb:
        R.eax = (0x1) | 0; // 49f8eb: mov eax, 1
        R.m.w32(((R.esi + 0x522) | 0) >>> 0, (R.eax >>> 0)); // 49f8f0: mov dword ptr [esi + 0x522], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 49f8f6: mov dword ptr [esi + 0x562], eax
        pc = 0x49f8fc; continue;
      case 0x49f8fc:
        R.edx = (R.m.u32(((R.esi + 0x2d7) | 0) >>> 0)) | 0; // 49f8fc: mov edx, dword ptr [esi + 0x2d7]
        R.eax = (((R.esi + 0x2db) | 0)) | 0; // 49f902: lea eax, [esi + 0x2db]
        R.push((R.eax >>> 0)); // 49f908: push eax
        R.ecx = (((R.esi + 0x72) | 0)) | 0; // 49f909: lea ecx, [esi + 0x72]
        R.m.w32(((R.esi + 0x6e) | 0) >>> 0, (R.edx >>> 0)); // 49f90c: mov dword ptr [esi + 0x6e], edx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 49f90f: call 0x448110
        pc = 0x49fb33; continue; // 49f914: jmp 0x49fb33
      case 0x49f919:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 49f919: cmp al, 3
        if (!R.zf) { pc = 0x49fb15; continue; } // 49f91b: jne 0x49fb15
        pc = 0x49f921; continue;
      case 0x49f921:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 49f921: test ebx, ebx
        if (!R.zf) { pc = 0x49fb33; continue; } // 49f923: jne 0x49fb33
        pc = 0x49f929; continue;
      case 0x49f929:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f929: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49f92f: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49f932: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49f938: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49f939: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f93e: test eax, eax
        if (!R.zf) { pc = 0x49fa2d; continue; } // 49f940: jne 0x49fa2d
        pc = 0x49f946; continue;
      case 0x49f946:
        R.eax = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f946: mov eax, dword ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 49f94d: mov eax, dword ptr [eax + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49f950: test eax, eax
        if (R.cLE) { pc = 0x49fa2d; continue; } // 49f952: jle 0x49fa2d
        pc = 0x49f958; continue;
      case 0x49f958:
        R.ecx = (R.m.u32(((R.esi + 0x2b4) | 0) >>> 0)) | 0; // 49f958: mov ecx, dword ptr [esi + 0x2b4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 49f95e: cmp ecx, -1
        if (R.zf) { pc = 0x49f96b; continue; } // 49f961: je 0x49f96b
        pc = 0x49f963; continue;
      case 0x49f963:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49f963: cmp eax, ecx
        if (R.cLE) { pc = 0x49fa2d; continue; } // 49f965: jle 0x49fa2d
        pc = 0x49f96b; continue;
      case 0x49f96b:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 49f96b: lea ecx, [esp + 0x18]
        R.ebx = (((R.esi + 0x2b8) | 0)) | 0; // 49f96f: lea ebx, [esi + 0x2b8]
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 49f975: lea edx, [esp + 0xa0]
        R.push((R.ecx >>> 0)); // 49f97c: push ecx
        R.push((R.edx >>> 0)); // 49f97d: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 49f97e: mov ecx, ebx
        R.m.w32(((R.esi + 0x2b4) | 0) >>> 0, (R.eax >>> 0)); // 49f980: mov dword ptr [esi + 0x2b4], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49f986: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 49f98b: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f98f: mov cx, word ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49f994: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 49f999: mov dword ptr [ebx + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f99c: mov al, byte ptr [esp + 0x28]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 49f9a0: mov word ptr [ebx + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 49f9a4: mov ecx, dword ptr [esp + 0x29]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 49f9a8: mov word ptr [ebx + 0xe], dx
        R.edx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 49f9ac: mov edx, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f9b0: mov byte ptr [ebx + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f9b3: mov al, byte ptr [esp + 0x31]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 49f9b7: mov dword ptr [ebx + 0x11], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49f9ba: mov cl, byte ptr [esp + 0x32]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 49f9be: mov dword ptr [ebx + 0x15], edx
        R.edx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 49f9c1: mov edx, dword ptr [esp + 0x33]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f9c5: mov byte ptr [ebx + 0x19], al
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49f9c8: mov byte ptr [ebx + 0x1a], cl
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 49f9cb: mov dword ptr [ebx + 0x1b], edx
        R.eax = (R.m.u32(((R.esi + 0x4b) | 0) >>> 0)) | 0; // 49f9ce: mov eax, dword ptr [esi + 0x4b]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49f9d1: cmp eax, -1
        if (R.zf) { pc = 0x49f9e2; continue; } // 49f9d4: je 0x49f9e2
        pc = 0x49f9d6; continue;
      case 0x49f9d6:
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49f9d6: mov ecx, dword ptr [esp + 0x464]
        R.sub(R.m.u32(((R.ecx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 49f9dd: cmp dword ptr [ecx + 0x34], eax
        if (R.cLE) { pc = 0x49fa2d; continue; } // 49f9e0: jle 0x49fa2d
        pc = 0x49f9e2; continue;
      case 0x49f9e2:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 49f9e2: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x49fa15; continue; } // 49f9ea: jl 0x49fa15
        pc = 0x49f9ec; continue;
      case 0x49f9ec:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49f9ec: mov edx, dword ptr [esi + 0x502]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 49f9f2: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 49f9f5: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 49f9f7: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 49f9f8: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49f9fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fa00: test eax, eax
        if (R.zf) { pc = 0x49fa15; continue; } // 49fa02: je 0x49fa15
        pc = 0x49fa04; continue;
      case 0x49fa04:
        R.eax = (0x1) | 0; // 49fa04: mov eax, 1
        R.m.w32(((R.esi + 0x51e) | 0) >>> 0, (R.eax >>> 0)); // 49fa09: mov dword ptr [esi + 0x51e], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 49fa0f: mov dword ptr [esi + 0x562], eax
        pc = 0x49fa15; continue;
      case 0x49fa15:
        R.edx = (R.m.u32(((R.esi + 0x2b4) | 0) >>> 0)) | 0; // 49fa15: mov edx, dword ptr [esi + 0x2b4]
        R.eax = (((R.esi + 0x2b8) | 0)) | 0; // 49fa1b: lea eax, [esi + 0x2b8]
        R.push((R.eax >>> 0)); // 49fa21: push eax
        R.ecx = (((R.esi + 0x4f) | 0)) | 0; // 49fa22: lea ecx, [esi + 0x4f]
        R.m.w32(((R.esi + 0x4b) | 0) >>> 0, (R.edx >>> 0)); // 49fa25: mov dword ptr [esi + 0x4b], edx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 49fa28: call 0x448110
        pc = 0x49fa2d; continue;
      case 0x49fa2d:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49fa2d: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49fa33: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49fa36: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49fa3c: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49fa3d: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fa42: test eax, eax
        if (!R.zf) { pc = 0x49fb33; continue; } // 49fa44: jne 0x49fb33
        pc = 0x49fa4a; continue;
      case 0x49fa4a:
        R.eax = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49fa4a: mov eax, dword ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.eax + 0x34) | 0) >>> 0)) | 0; // 49fa51: mov eax, dword ptr [eax + 0x34]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fa54: test eax, eax
        if (R.cLE) { pc = 0x49fb33; continue; } // 49fa56: jle 0x49fb33
        pc = 0x49fa5c; continue;
      case 0x49fa5c:
        R.ecx = (R.m.u32(((R.esi + 0x2d7) | 0) >>> 0)) | 0; // 49fa5c: mov ecx, dword ptr [esi + 0x2d7]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 49fa62: cmp ecx, -1
        if (R.zf) { pc = 0x49fa6f; continue; } // 49fa65: je 0x49fa6f
        pc = 0x49fa67; continue;
      case 0x49fa67:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49fa67: cmp eax, ecx
        if (!R.cL) { pc = 0x49fb33; continue; } // 49fa69: jge 0x49fb33
        pc = 0x49fa6f; continue;
      case 0x49fa6f:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 49fa6f: lea ecx, [esp + 0x18]
        R.ebx = (((R.esi + 0x2db) | 0)) | 0; // 49fa73: lea ebx, [esi + 0x2db]
        R.edx = (((R.esp + 0x180) | 0)) | 0; // 49fa79: lea edx, [esp + 0x180]
        R.push((R.ecx >>> 0)); // 49fa80: push ecx
        R.push((R.edx >>> 0)); // 49fa81: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 49fa82: mov ecx, ebx
        R.m.w32(((R.esi + 0x2d7) | 0) >>> 0, (R.eax >>> 0)); // 49fa84: mov dword ptr [esi + 0x2d7], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fa8a: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 49fa8f: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49fa93: mov cx, word ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49fa98: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 49fa9d: mov dword ptr [ebx + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49faa0: mov al, byte ptr [esp + 0x28]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 49faa4: mov word ptr [ebx + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 49faa8: mov ecx, dword ptr [esp + 0x29]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 49faac: mov word ptr [ebx + 0xe], dx
        R.edx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 49fab0: mov edx, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49fab4: mov byte ptr [ebx + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fab7: mov al, byte ptr [esp + 0x31]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 49fabb: mov dword ptr [ebx + 0x11], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fabe: mov cl, byte ptr [esp + 0x32]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 49fac2: mov dword ptr [ebx + 0x15], edx
        R.edx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 49fac5: mov edx, dword ptr [esp + 0x33]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49fac9: mov byte ptr [ebx + 0x19], al
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49facc: mov byte ptr [ebx + 0x1a], cl
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 49facf: mov dword ptr [ebx + 0x1b], edx
        R.eax = (R.m.u32(((R.esi + 0x6e) | 0) >>> 0)) | 0; // 49fad2: mov eax, dword ptr [esi + 0x6e]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49fad5: cmp eax, -1
        if (R.zf) { pc = 0x49fae6; continue; } // 49fad8: je 0x49fae6
        pc = 0x49fada; continue;
      case 0x49fada:
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49fada: mov ecx, dword ptr [esp + 0x464]
        R.sub(R.m.u32(((R.ecx + 0x34) | 0) >>> 0), (R.eax >>> 0), 32); // 49fae1: cmp dword ptr [ecx + 0x34], eax
        if (!R.cL) { pc = 0x49fb33; continue; } // 49fae4: jge 0x49fb33
        pc = 0x49fae6; continue;
      case 0x49fae6:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 49fae6: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x49f8fc; continue; } // 49faee: jl 0x49f8fc
        pc = 0x49faf4; continue;
      case 0x49faf4:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49faf4: mov edx, dword ptr [esi + 0x502]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 49fafa: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 49fafd: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 49faff: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 49fb00: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49fb05: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fb08: test eax, eax
        if (R.zf) { pc = 0x49f8fc; continue; } // 49fb0a: je 0x49f8fc
        pc = 0x49fb10; continue;
      case 0x49fb10:
        pc = 0x49f8eb; continue; // 49fb10: jmp 0x49f8eb
      case 0x49fb15:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 49fb15: cmp al, 2
        if (!R.zf) { pc = 0x49fb33; continue; } // 49fb17: jne 0x49fb33
        pc = 0x49fb19; continue;
      case 0x49fb19:
        R.ecx = (0xffffffec) | 0; // 49fb19: mov ecx, 0xffffffec
        R.eax = (((R.edi + 0x18) | 0)) | 0; // 49fb1e: lea eax, [edi + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 49fb21: sub ecx, edi
        pc = 0x49fb23; continue;
      case 0x49fb23:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fb23: mov bl, byte ptr [eax - 1]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 49fb26: mov byte ptr [eax], bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 49fb28: dec eax
        R.ebx = (((R.ecx + R.eax) | 0)) | 0; // 49fb29: lea ebx, [ecx + eax]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 49fb2c: test ebx, ebx
        if (!R.cLE) { pc = 0x49fb23; continue; } // 49fb2e: jg 0x49fb23
        pc = 0x49fb30; continue;
      case 0x49fb30:
        R.m.w8(((R.edi + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49fb30: mov byte ptr [edi + 0x14], dl
        pc = 0x49fb33; continue;
      case 0x49fb33:
        R.ecx = (0xfffffff6) | 0; // 49fb33: mov ecx, 0xfffffff6
        R.eax = (((R.edi + 0xe) | 0)) | 0; // 49fb38: lea eax, [edi + 0xe]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 49fb3b: sub ecx, edi
        pc = 0x49fb3d; continue;
      case 0x49fb3d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fb3d: mov dl, byte ptr [eax - 1]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49fb40: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 49fb42: dec eax
        R.edx = (((R.ecx + R.eax) | 0)) | 0; // 49fb43: lea edx, [ecx + eax]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 49fb46: test edx, edx
        if (!R.cLE) { pc = 0x49fb3d; continue; } // 49fb48: jg 0x49fb3d
        pc = 0x49fb4a; continue;
      case 0x49fb4a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fb4a: mov al, byte ptr [esp + 0x3f]
        R.m.w8(((R.edi + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49fb4e: mov byte ptr [edi + 0xa], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fb51: mov al, byte ptr [esp + 0x31]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fb55: mov cl, byte ptr [esp + 0x32]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 49fb59: cmp al, cl
        if (R.cLE) { pc = 0x49fea8; continue; } // 49fb5b: jle 0x49fea8
        pc = 0x49fb61; continue;
      case 0x49fb61:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49fb61: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49fb67: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49fb6a: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49fb70: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49fb71: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fb76: test eax, eax
        if (!R.zf) { pc = 0x49fc4f; continue; } // 49fb78: jne 0x49fc4f
        pc = 0x49fb7e; continue;
      case 0x49fb7e:
        R.sub(R.m.u32(((R.esi + 0x30c) | 0) >>> 0), 0xffffffff, 32); // 49fb7e: cmp dword ptr [esi + 0x30c], -1
        if (R.zf) { pc = 0x49fba3; continue; } // 49fb85: je 0x49fba3
        pc = 0x49fb87; continue;
      case 0x49fb87:
        R.eax = (((R.esi + 0x304) | 0)) | 0; // 49fb87: lea eax, [esi + 0x304]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 49fb8d: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 49fb91: push eax
        R.push((R.ecx >>> 0)); // 49fb92: push ecx
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 49fb93: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 49fb98: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fb9b: test eax, eax
        if (R.zf) { pc = 0x49fc4f; continue; } // 49fb9d: je 0x49fc4f
        pc = 0x49fba3; continue;
      case 0x49fba3:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 49fba3: lea edx, [esp + 0x18]
        R.ebx = (((R.esi + 0x304) | 0)) | 0; // 49fba7: lea ebx, [esi + 0x304]
        R.eax = (((R.esp + 0xb0) | 0)) | 0; // 49fbad: lea eax, [esp + 0xb0]
        R.push((R.edx >>> 0)); // 49fbb4: push edx
        R.push((R.eax >>> 0)); // 49fbb5: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 49fbb6: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fbb8: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 49fbbd: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49fbc1: mov dx, word ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49fbc6: mov ax, word ptr [esp + 0x26]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 49fbcb: mov dword ptr [ebx + 8], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fbce: mov cl, byte ptr [esp + 0x28]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 49fbd2: mov word ptr [ebx + 0xc], dx
        R.edx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 49fbd6: mov edx, dword ptr [esp + 0x29]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 49fbda: mov word ptr [ebx + 0xe], ax
        R.eax = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 49fbde: mov eax, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49fbe2: mov byte ptr [ebx + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fbe5: mov cl, byte ptr [esp + 0x31]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 49fbe9: mov dword ptr [ebx + 0x11], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fbec: mov dl, byte ptr [esp + 0x32]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 49fbf0: mov dword ptr [ebx + 0x15], eax
        R.eax = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 49fbf3: mov eax, dword ptr [esp + 0x33]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 49fbf7: mov byte ptr [ebx + 0x19], cl
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 49fbfa: mov byte ptr [ebx + 0x1a], dl
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 49fbfd: mov dword ptr [ebx + 0x1b], eax
        R.sub(R.m.u32(((R.esi + 0xa3) | 0) >>> 0), 0xffffffff, 32); // 49fc00: cmp dword ptr [esi + 0xa3], -1
        if (R.zf) { pc = 0x49fc21; continue; } // 49fc07: je 0x49fc21
        pc = 0x49fc09; continue;
      case 0x49fc09:
        R.ecx = (((R.esi + 0x9b) | 0)) | 0; // 49fc09: lea ecx, [esi + 0x9b]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 49fc0f: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 49fc13: push ecx
        R.push((R.edx >>> 0)); // 49fc14: push edx
        R.call(0x7e4a30, { n: 2, thisEcx: false, calleeClean: false }); // 49fc15: call 0x7e4a30
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 49fc1a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fc1d: test eax, eax
        if (R.zf) { pc = 0x49fc4f; continue; } // 49fc1f: je 0x49fc4f
        pc = 0x49fc21; continue;
      case 0x49fc21:
        R.eax = (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 49fc21: movsx eax, byte ptr [esp + 0x32]
        R.ecx = (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 49fc26: movsx ecx, byte ptr [esp + 0x31]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 49fc2b: sub ecx, eax
        R.sub((R.ecx >>> 0), 0x8, 32); // 49fc2d: cmp ecx, 8
        if (R.cL) { pc = 0x49fc43; continue; } // 49fc30: jl 0x49fc43
        pc = 0x49fc32; continue;
      case 0x49fc32:
        R.eax = (0x1) | 0; // 49fc32: mov eax, 1
        R.m.w32(((R.esi + 0x52a) | 0) >>> 0, (R.eax >>> 0)); // 49fc37: mov dword ptr [esi + 0x52a], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 49fc3d: mov dword ptr [esi + 0x562], eax
        pc = 0x49fc43; continue;
      case 0x49fc43:
        R.ecx = (((R.esi + 0x9b) | 0)) | 0; // 49fc43: lea ecx, [esi + 0x9b]
        R.push((R.ebx >>> 0)); // 49fc49: push ebx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 49fc4a: call 0x448110
        pc = 0x49fc4f; continue;
      case 0x49fc4f:
        R.ecx = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 49fc4f: mov ecx, dword ptr [edi + 0x19]
        R.ebx = (0x1) | 0; // 49fc52: mov ebx, 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 49fc57: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 49fc58: mov eax, ecx
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, (R.ecx >>> 0)); // 49fc5a: mov dword ptr [edi + 0x19], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 49fc5d: cmp eax, ebx
        if (!R.zf) { pc = 0x49fc76; continue; } // 49fc5f: jne 0x49fc76
        pc = 0x49fc61; continue;
      case 0x49fc61:
        R.edx = (((R.esp + 0x1f0) | 0)) | 0; // 49fc61: lea edx, [esp + 0x1f0]
        R.push(0xae2c90); // 49fc68: push 0xae2c90
        R.push((R.edx >>> 0)); // 49fc6d: push edx
        R.ecx = (((R.edi + 0x1d) | 0)) | 0; // 49fc6e: lea ecx, [edi + 0x1d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fc71: call 0x417c10
        pc = 0x49fc76; continue;
      case 0x49fc76:
        R.eax = (((R.esp + 0xc0) | 0)) | 0; // 49fc76: lea eax, [esp + 0xc0]
        R.push(0xae2c90); // 49fc7d: push 0xae2c90
        R.push((R.eax >>> 0)); // 49fc82: push eax
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 49fc83: lea ecx, [edi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fc86: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49fc8b: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49fc91: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49fc94: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49fc9a: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49fc9b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fca0: test eax, eax
        if (!R.zf) { pc = 0x49fda0; continue; } // 49fca2: jne 0x49fda0
        pc = 0x49fca8; continue;
      case 0x49fca8:
        R.eax = (R.m.u32(((R.esi + 0x342) | 0) >>> 0)) | 0; // 49fca8: mov eax, dword ptr [esi + 0x342]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49fcae: cmp eax, -1
        if (R.zf) { pc = 0x49fcbc; continue; } // 49fcb1: je 0x49fcbc
        pc = 0x49fcb3; continue;
      case 0x49fcb3:
        R.sub(R.m.u32(((R.edi + 0x19) | 0) >>> 0), (R.eax >>> 0), 32); // 49fcb3: cmp dword ptr [edi + 0x19], eax
        if (R.cLE) { pc = 0x49fda0; continue; } // 49fcb6: jle 0x49fda0
        pc = 0x49fcbc; continue;
      case 0x49fcbc:
        R.eax = (R.m.u32(((R.edi + 0x19) | 0) >>> 0)) | 0; // 49fcbc: mov eax, dword ptr [edi + 0x19]
        R.ecx = (((R.edi + 0x1d) | 0)) | 0; // 49fcbf: lea ecx, [edi + 0x1d]
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 49fcc2: lea edx, [esp + 0x190]
        R.push((R.ecx >>> 0)); // 49fcc9: push ecx
        R.push((R.edx >>> 0)); // 49fcca: push edx
        R.ecx = (((R.esi + 0x346) | 0)) | 0; // 49fccb: lea ecx, [esi + 0x346]
        R.m.w32(((R.esi + 0x342) | 0) >>> 0, (R.eax >>> 0)); // 49fcd1: mov dword ptr [esi + 0x342], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fcd7: call 0x417c10
        R.eax = (((R.edi + 0x25) | 0)) | 0; // 49fcdc: lea eax, [edi + 0x25]
        R.ecx = (((R.esp + 0xd0) | 0)) | 0; // 49fcdf: lea ecx, [esp + 0xd0]
        R.push((R.eax >>> 0)); // 49fce6: push eax
        R.push((R.ecx >>> 0)); // 49fce7: push ecx
        R.ecx = (((R.esi + 0x34e) | 0)) | 0; // 49fce8: lea ecx, [esi + 0x34e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fcee: call 0x417c10
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 49fcf3: mov edx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x356) | 0) >>> 0, (R.edx >>> 0)); // 49fcf6: mov dword ptr [esi + 0x356], edx
        R.eax = (R.m.u32(((R.esi + 0xd9) | 0) >>> 0)) | 0; // 49fcfc: mov eax, dword ptr [esi + 0xd9]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49fd02: cmp eax, -1
        if (R.zf) { pc = 0x49fd10; continue; } // 49fd05: je 0x49fd10
        pc = 0x49fd07; continue;
      case 0x49fd07:
        R.sub(R.m.u32(((R.edi + 0x19) | 0) >>> 0), (R.eax >>> 0), 32); // 49fd07: cmp dword ptr [edi + 0x19], eax
        if (R.cLE) { pc = 0x49fda0; continue; } // 49fd0a: jle 0x49fda0
        pc = 0x49fd10; continue;
      case 0x49fd10:
        R.sub(R.m.u32(((R.edi + 0x19) | 0) >>> 0), 0xc, 32); // 49fd10: cmp dword ptr [edi + 0x19], 0xc
        if (R.cL) { pc = 0x49fd54; continue; } // 49fd14: jl 0x49fd54
        pc = 0x49fd16; continue;
      case 0x49fd16:
        R.eax = (R.m.u32(((R.esi + 0xdd) | 0) >>> 0)) | 0; // 49fd16: mov eax, dword ptr [esi + 0xdd]
        R.ecx = (R.m.u32(((R.esi + 0xe1) | 0) >>> 0)) | 0; // 49fd1c: mov ecx, dword ptr [esi + 0xe1]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 49fd22: mov dword ptr [esp + 0x50], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x52) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49fd26: mov dx, word ptr [esp + 0x52]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1f) | 0) >>> 0), 16); // 49fd2b: cmp dx, word ptr [edi + 0x1f]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 49fd2f: mov dword ptr [esp + 0x54], ecx
        if (!R.zf) { pc = 0x49fd48; continue; } // 49fd33: jne 0x49fd48
        pc = 0x49fd35; continue;
      case 0x49fd35:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1d) | 0) >>> 0), 16); // 49fd35: cmp ax, word ptr [edi + 0x1d]
        if (!R.zf) { pc = 0x49fd48; continue; } // 49fd39: jne 0x49fd48
        pc = 0x49fd3b; continue;
      case 0x49fd3b:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 49fd3b: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0xed) | 0) >>> 0)) | 0; // 49fd3e: mov ecx, dword ptr [esi + 0xed]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49fd44: cmp eax, ecx
        if (R.zf) { pc = 0x49fd54; continue; } // 49fd46: je 0x49fd54
        pc = 0x49fd48; continue;
      case 0x49fd48:
        R.m.w32(((R.esi + 0x532) | 0) >>> 0, (R.ebx >>> 0)); // 49fd48: mov dword ptr [esi + 0x532], ebx
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebx >>> 0)); // 49fd4e: mov dword ptr [esi + 0x562], ebx
        pc = 0x49fd54; continue;
      case 0x49fd54:
        R.ecx = (R.m.u32(((R.esi + 0x342) | 0) >>> 0)) | 0; // 49fd54: mov ecx, dword ptr [esi + 0x342]
        R.edx = (((R.esi + 0x346) | 0)) | 0; // 49fd5a: lea edx, [esi + 0x346]
        R.eax = (((R.esp + 0x240) | 0)) | 0; // 49fd60: lea eax, [esp + 0x240]
        R.m.w32(((R.esi + 0xd9) | 0) >>> 0, (R.ecx >>> 0)); // 49fd67: mov dword ptr [esi + 0xd9], ecx
        R.push((R.edx >>> 0)); // 49fd6d: push edx
        R.push((R.eax >>> 0)); // 49fd6e: push eax
        R.ecx = (((R.esi + 0xdd) | 0)) | 0; // 49fd6f: lea ecx, [esi + 0xdd]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fd75: call 0x417c10
        R.ecx = (((R.esi + 0x34e) | 0)) | 0; // 49fd7a: lea ecx, [esi + 0x34e]
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 49fd80: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 49fd87: push ecx
        R.push((R.edx >>> 0)); // 49fd88: push edx
        R.ecx = (((R.esi + 0xe5) | 0)) | 0; // 49fd89: lea ecx, [esi + 0xe5]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fd8f: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x356) | 0) >>> 0)) | 0; // 49fd94: mov eax, dword ptr [esi + 0x356]
        R.m.w32(((R.esi + 0xed) | 0) >>> 0, (R.eax >>> 0)); // 49fd9a: mov dword ptr [esi + 0xed], eax
        pc = 0x49fda0; continue;
      case 0x49fda0:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 49fda0: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fda3: test eax, eax
        if (R.zf) { pc = 0x49fe9b; continue; } // 49fda5: je 0x49fe9b
        pc = 0x49fdab; continue;
      case 0x49fdab:
        R.ecx = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 49fdab: mov ecx, dword ptr [esp + 0x460]
        R.sub(R.m.u32(((R.ecx + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 49fdb2: cmp dword ptr [ecx + 0x14], eax
        if (!R.zf) { pc = 0x49fe9b; continue; } // 49fdb5: jne 0x49fe9b
        pc = 0x49fdbb; continue;
      case 0x49fdbb:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 49fdbb: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fdbe: test eax, eax
        if (R.zf) { pc = 0x49fe9b; continue; } // 49fdc0: je 0x49fe9b
        pc = 0x49fdc6; continue;
      case 0x49fdc6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fdc6: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 49fdcc: test cl, cl
        if (R.zf) { pc = 0x49fe9b; continue; } // 49fdce: je 0x49fe9b
        pc = 0x49fdd4; continue;
      case 0x49fdd4:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 49fdd4: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fdda: test eax, eax
        if (R.zf) { pc = 0x49fe9b; continue; } // 49fddc: je 0x49fe9b
        pc = 0x49fde2; continue;
      case 0x49fde2:
        R.ebx = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 49fde2: mov ebx, dword ptr [edi + 0x55]
        R.push(0xa); // 49fde5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 49fde7: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 49fdec: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49fdef: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 49fdf2: cmp ebx, eax
        if (R.cLE) { pc = 0x49fe9b; continue; } // 49fdf4: jle 0x49fe9b
        pc = 0x49fdfa; continue;
      case 0x49fdfa:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 49fdfa: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fdfc: mov dl, byte ptr [edi + 4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 49fdff: cmp edx, ebx
        if (R.cL) { pc = 0x49fe9b; continue; } // 49fe01: jl 0x49fe9b
        pc = 0x49fe07; continue;
      case 0x49fe07:
        R.push(0x2710); // 49fe07: push 0x2710
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 49fe0c: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 49fe11: movsx ecx, word ptr [ebp + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49fe18: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 49fe1b: cmp ecx, eax
        if (R.cLE) { pc = 0x49fe9b; continue; } // 49fe1d: jle 0x49fe9b
        pc = 0x49fe1f; continue;
      case 0x49fe1f:
        R.push(0x3); // 49fe1f: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 49fe21: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49fe26: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fe29: test eax, eax
        if (!R.zf) { pc = 0x49fe9b; continue; } // 49fe2b: jne 0x49fe9b
        pc = 0x49fe2d; continue;
      case 0x49fe2d:
        R.ebx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 49fe2d: mov ebx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 49fe33: mov eax, dword ptr [0xae23bc]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 49fe38: xor edx, edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 49fe3a: cmp ebx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 49fe3c: mov dword ptr [esp + 0x14], edx
        if (R.cLE) { pc = 0x49fe7a; continue; } // 49fe40: jle 0x49fe7a
        pc = 0x49fe42; continue;
      case 0x49fe42:
        R.ebp = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 49fe42: mov ebp, dword ptr [esp + 0x464]
        pc = 0x49fe49; continue;
      case 0x49fe49:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 49fe49: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 49fe4c: test ecx, ecx
        if (R.zf) { pc = 0x49fe68; continue; } // 49fe4e: je 0x49fe68
        pc = 0x49fe50; continue;
      case 0x49fe50:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 49fe50: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x3c) | 0) >>> 0), 32); // 49fe52: cmp ecx, dword ptr [ebp + 0x3c]
        if (!R.zf) { pc = 0x49fe68; continue; } // 49fe55: jne 0x49fe68
        pc = 0x49fe57; continue;
      case 0x49fe57:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49fe57: test eax, eax
        if (R.zf) { pc = 0x49fe5f; continue; } // 49fe59: je 0x49fe5f
        pc = 0x49fe5b; continue;
      case 0x49fe5b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 49fe5b: cmp dword ptr [eax], ebx
        if (!R.cL) { pc = 0x49fe68; continue; } // 49fe5d: jge 0x49fe68
        pc = 0x49fe5f; continue;
      case 0x49fe5f:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 49fe5f: mov ecx, dword ptr [eax + 0x39]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 49fe62: cmp ecx, dword ptr [esp + 0x10]
        if (R.zf) { pc = 0x49fe72; continue; } // 49fe66: je 0x49fe72
        pc = 0x49fe68; continue;
      case 0x49fe68:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 49fe68: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 49fe69: add eax, 0x6e
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 49fe6c: cmp edx, ebx
        if (R.cL) { pc = 0x49fe49; continue; } // 49fe6e: jl 0x49fe49
        pc = 0x49fe70; continue;
      case 0x49fe70:
        pc = 0x49fe76; continue; // 49fe70: jmp 0x49fe76
      case 0x49fe72:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 49fe72: mov dword ptr [esp + 0x14], eax
        pc = 0x49fe76; continue;
      case 0x49fe76:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 49fe76: mov ebp, dword ptr [esp + 0x10]
        pc = 0x49fe7a; continue;
      case 0x49fe7a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x55) | 0) >>> 0)) & 0xff) << 0)) | 0; // 49fe7a: mov dl, byte ptr [edi + 0x55]
        R.eax = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 49fe7d: mov eax, dword ptr [esp + 0x460]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 49fe84: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 49fe88: push -1
        R.push((R.edx >>> 0)); // 49fe8a: push edx
        R.push((R.eax >>> 0)); // 49fe8b: push eax
        R.push((R.ecx >>> 0)); // 49fe8c: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 49fe8d: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x51); // 49fe93: push 0x51
        R.push((R.ebp >>> 0)); // 49fe95: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 49fe96: call 0x74b060
        pc = 0x49fe9b; continue;
      case 0x49fe9b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 49fe9b: xor eax, eax
        R.m.w32(((R.edi + 0x2d) | 0) >>> 0, (R.eax >>> 0)); // 49fe9d: mov dword ptr [edi + 0x2d], eax
        R.m.w32(((R.edi + 0x55) | 0) >>> 0, (R.eax >>> 0)); // 49fea0: mov dword ptr [edi + 0x55], eax
        pc = 0x4a010b; continue; // 49fea3: jmp 0x4a010b
      case 0x49fea8:
        if (!R.cL) { pc = 0x4a011b; continue; } // 49fea8: jge 0x4a011b
        pc = 0x49feae; continue;
      case 0x49feae:
        R.ecx = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 49feae: mov ecx, dword ptr [edi + 0x2d]
        R.ebx = (0x1) | 0; // 49feb1: mov ebx, 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 49feb6: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 49feb7: mov eax, ecx
        R.m.w32(((R.edi + 0x2d) | 0) >>> 0, (R.ecx >>> 0)); // 49feb9: mov dword ptr [edi + 0x2d], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 49febc: cmp eax, ebx
        if (!R.zf) { pc = 0x49fed5; continue; } // 49febe: jne 0x49fed5
        pc = 0x49fec0; continue;
      case 0x49fec0:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 49fec0: lea edx, [esp + 0x1a0]
        R.push(0xae2c90); // 49fec7: push 0xae2c90
        R.push((R.edx >>> 0)); // 49fecc: push edx
        R.ecx = (((R.edi + 0x31) | 0)) | 0; // 49fecd: lea ecx, [edi + 0x31]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fed0: call 0x417c10
        pc = 0x49fed5; continue;
      case 0x49fed5:
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 49fed5: lea eax, [esp + 0xf0]
        R.push(0xae2c90); // 49fedc: push 0xae2c90
        R.push((R.eax >>> 0)); // 49fee1: push eax
        R.ecx = (((R.edi + 0x39) | 0)) | 0; // 49fee2: lea ecx, [edi + 0x39]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fee5: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 49feea: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 49fef0: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 49fef3: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 49fef9: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 49fefa: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 49feff: test eax, eax
        if (!R.zf) { pc = 0x4a0008; continue; } // 49ff01: jne 0x4a0008
        pc = 0x49ff07; continue;
      case 0x49ff07:
        R.eax = (R.m.u32(((R.esi + 0x35a) | 0) >>> 0)) | 0; // 49ff07: mov eax, dword ptr [esi + 0x35a]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49ff0d: cmp eax, -1
        if (R.zf) { pc = 0x49ff1b; continue; } // 49ff10: je 0x49ff1b
        pc = 0x49ff12; continue;
      case 0x49ff12:
        R.sub(R.m.u32(((R.edi + 0x2d) | 0) >>> 0), (R.eax >>> 0), 32); // 49ff12: cmp dword ptr [edi + 0x2d], eax
        if (R.cLE) { pc = 0x4a0008; continue; } // 49ff15: jle 0x4a0008
        pc = 0x49ff1b; continue;
      case 0x49ff1b:
        R.eax = (R.m.u32(((R.edi + 0x2d) | 0) >>> 0)) | 0; // 49ff1b: mov eax, dword ptr [edi + 0x2d]
        R.ecx = (((R.edi + 0x31) | 0)) | 0; // 49ff1e: lea ecx, [edi + 0x31]
        R.edx = (((R.esp + 0x200) | 0)) | 0; // 49ff21: lea edx, [esp + 0x200]
        R.push((R.ecx >>> 0)); // 49ff28: push ecx
        R.push((R.edx >>> 0)); // 49ff29: push edx
        R.ecx = (((R.esi + 0x35e) | 0)) | 0; // 49ff2a: lea ecx, [esi + 0x35e]
        R.m.w32(((R.esi + 0x35a) | 0) >>> 0, (R.eax >>> 0)); // 49ff30: mov dword ptr [esi + 0x35a], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49ff36: call 0x417c10
        R.eax = (((R.edi + 0x39) | 0)) | 0; // 49ff3b: lea eax, [edi + 0x39]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 49ff3e: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 49ff45: push eax
        R.push((R.ecx >>> 0)); // 49ff46: push ecx
        R.ecx = (((R.esi + 0x366) | 0)) | 0; // 49ff47: lea ecx, [esi + 0x366]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49ff4d: call 0x417c10
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 49ff52: mov edx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x36e) | 0) >>> 0, (R.edx >>> 0)); // 49ff55: mov dword ptr [esi + 0x36e], edx
        R.eax = (R.m.u32(((R.esi + 0xf1) | 0) >>> 0)) | 0; // 49ff5b: mov eax, dword ptr [esi + 0xf1]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 49ff61: cmp eax, -1
        if (R.zf) { pc = 0x49ff6f; continue; } // 49ff64: je 0x49ff6f
        pc = 0x49ff66; continue;
      case 0x49ff66:
        R.sub(R.m.u32(((R.edi + 0x2d) | 0) >>> 0), (R.eax >>> 0), 32); // 49ff66: cmp dword ptr [edi + 0x2d], eax
        if (R.cLE) { pc = 0x4a0008; continue; } // 49ff69: jle 0x4a0008
        pc = 0x49ff6f; continue;
      case 0x49ff6f:
        R.sub(R.m.u32(((R.edi + 0x2d) | 0) >>> 0), 0xc, 32); // 49ff6f: cmp dword ptr [edi + 0x2d], 0xc
        if (R.cL) { pc = 0x49ffbc; continue; } // 49ff73: jl 0x49ffbc
        pc = 0x49ff75; continue;
      case 0x49ff75:
        R.eax = (R.m.u32(((R.esi + 0xf5) | 0) >>> 0)) | 0; // 49ff75: mov eax, dword ptr [esi + 0xf5]
        R.ecx = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 49ff7b: mov ecx, dword ptr [esi + 0xf9]
        R.m.w32(((R.esp + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 49ff81: mov dword ptr [esp + 0x88], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 49ff88: mov dx, word ptr [esp + 0x8a]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x33) | 0) >>> 0), 16); // 49ff90: cmp dx, word ptr [edi + 0x33]
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ecx >>> 0)); // 49ff94: mov dword ptr [esp + 0x8c], ecx
        if (!R.zf) { pc = 0x49ffb0; continue; } // 49ff9b: jne 0x49ffb0
        pc = 0x49ff9d; continue;
      case 0x49ff9d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x31) | 0) >>> 0), 16); // 49ff9d: cmp ax, word ptr [edi + 0x31]
        if (!R.zf) { pc = 0x49ffb0; continue; } // 49ffa1: jne 0x49ffb0
        pc = 0x49ffa3; continue;
      case 0x49ffa3:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 49ffa3: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x105) | 0) >>> 0)) | 0; // 49ffa6: mov ecx, dword ptr [esi + 0x105]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 49ffac: cmp eax, ecx
        if (R.zf) { pc = 0x49ffbc; continue; } // 49ffae: je 0x49ffbc
        pc = 0x49ffb0; continue;
      case 0x49ffb0:
        R.m.w32(((R.esi + 0x536) | 0) >>> 0, (R.ebx >>> 0)); // 49ffb0: mov dword ptr [esi + 0x536], ebx
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebx >>> 0)); // 49ffb6: mov dword ptr [esi + 0x562], ebx
        pc = 0x49ffbc; continue;
      case 0x49ffbc:
        R.ecx = (R.m.u32(((R.esi + 0x35a) | 0) >>> 0)) | 0; // 49ffbc: mov ecx, dword ptr [esi + 0x35a]
        R.edx = (((R.esi + 0x35e) | 0)) | 0; // 49ffc2: lea edx, [esi + 0x35e]
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 49ffc8: lea eax, [esp + 0x1b0]
        R.m.w32(((R.esi + 0xf1) | 0) >>> 0, (R.ecx >>> 0)); // 49ffcf: mov dword ptr [esi + 0xf1], ecx
        R.push((R.edx >>> 0)); // 49ffd5: push edx
        R.push((R.eax >>> 0)); // 49ffd6: push eax
        R.ecx = (((R.esi + 0xf5) | 0)) | 0; // 49ffd7: lea ecx, [esi + 0xf5]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49ffdd: call 0x417c10
        R.ecx = (((R.esi + 0x366) | 0)) | 0; // 49ffe2: lea ecx, [esi + 0x366]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 49ffe8: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 49ffef: push ecx
        R.push((R.edx >>> 0)); // 49fff0: push edx
        R.ecx = (((R.esi + 0xfd) | 0)) | 0; // 49fff1: lea ecx, [esi + 0xfd]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 49fff7: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x36e) | 0) >>> 0)) | 0; // 49fffc: mov eax, dword ptr [esi + 0x36e]
        R.m.w32(((R.esi + 0x105) | 0) >>> 0, (R.eax >>> 0)); // 4a0002: mov dword ptr [esi + 0x105], eax
        pc = 0x4a0008; continue;
      case 0x4a0008:
        R.eax = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 4a0008: mov eax, dword ptr [ebp + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a000b: test eax, eax
        if (R.zf) { pc = 0x4a0103; continue; } // 4a000d: je 0x4a0103
        pc = 0x4a0013; continue;
      case 0x4a0013:
        R.ecx = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 4a0013: mov ecx, dword ptr [esp + 0x460]
        R.sub(R.m.u32(((R.ecx + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 4a001a: cmp dword ptr [ecx + 0x14], eax
        if (!R.zf) { pc = 0x4a0103; continue; } // 4a001d: jne 0x4a0103
        pc = 0x4a0023; continue;
      case 0x4a0023:
        R.eax = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 4a0023: mov eax, dword ptr [ebp + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0026: test eax, eax
        if (R.zf) { pc = 0x4a0103; continue; } // 4a0028: je 0x4a0103
        pc = 0x4a002e; continue;
      case 0x4a002e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a002e: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4a0034: test cl, cl
        if (R.zf) { pc = 0x4a0103; continue; } // 4a0036: je 0x4a0103
        pc = 0x4a003c; continue;
      case 0x4a003c:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 4a003c: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0042: test eax, eax
        if (R.zf) { pc = 0x4a0103; continue; } // 4a0044: je 0x4a0103
        pc = 0x4a004a; continue;
      case 0x4a004a:
        R.ebx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 4a004a: mov ebx, dword ptr [edi + 0x41]
        R.push(0xa); // 4a004d: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4a004f: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 4a0054: add eax, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0057: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 4a005a: cmp ebx, eax
        if (R.cLE) { pc = 0x4a0103; continue; } // 4a005c: jle 0x4a0103
        pc = 0x4a0062; continue;
      case 0x4a0062:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a0062: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0064: mov dl, byte ptr [edi + 4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 4a0067: cmp edx, ebx
        if (R.cL) { pc = 0x4a0103; continue; } // 4a0069: jl 0x4a0103
        pc = 0x4a006f; continue;
      case 0x4a006f:
        R.push(0x2710); // 4a006f: push 0x2710
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4a0074: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0079: movsx ecx, word ptr [ebp + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0080: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4a0083: cmp ecx, eax
        if (R.cLE) { pc = 0x4a0103; continue; } // 4a0085: jle 0x4a0103
        pc = 0x4a0087; continue;
      case 0x4a0087:
        R.push(0x3); // 4a0087: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4a0089: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a008e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0091: test eax, eax
        if (!R.zf) { pc = 0x4a0103; continue; } // 4a0093: jne 0x4a0103
        pc = 0x4a0095; continue;
      case 0x4a0095:
        R.ebx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4a0095: mov ebx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4a009b: mov eax, dword ptr [0xae23bc]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a00a0: xor edx, edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 4a00a2: cmp ebx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4a00a4: mov dword ptr [esp + 0x14], edx
        if (R.cLE) { pc = 0x4a00e2; continue; } // 4a00a8: jle 0x4a00e2
        pc = 0x4a00aa; continue;
      case 0x4a00aa:
        R.ebp = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a00aa: mov ebp, dword ptr [esp + 0x464]
        pc = 0x4a00b1; continue;
      case 0x4a00b1:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 4a00b1: mov ecx, dword ptr [eax + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4a00b4: test ecx, ecx
        if (R.zf) { pc = 0x4a00d0; continue; } // 4a00b6: je 0x4a00d0
        pc = 0x4a00b8; continue;
      case 0x4a00b8:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a00b8: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x3c) | 0) >>> 0), 32); // 4a00ba: cmp ecx, dword ptr [ebp + 0x3c]
        if (!R.zf) { pc = 0x4a00d0; continue; } // 4a00bd: jne 0x4a00d0
        pc = 0x4a00bf; continue;
      case 0x4a00bf:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a00bf: test eax, eax
        if (R.zf) { pc = 0x4a00c7; continue; } // 4a00c1: je 0x4a00c7
        pc = 0x4a00c3; continue;
      case 0x4a00c3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 4a00c3: cmp dword ptr [eax], ebx
        if (!R.cL) { pc = 0x4a00d0; continue; } // 4a00c5: jge 0x4a00d0
        pc = 0x4a00c7; continue;
      case 0x4a00c7:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 4a00c7: mov ecx, dword ptr [eax + 0x39]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 4a00ca: cmp ecx, dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x4a00da; continue; } // 4a00ce: jne 0x4a00da
        pc = 0x4a00d0; continue;
      case 0x4a00d0:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4a00d0: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 4a00d1: add eax, 0x6e
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 4a00d4: cmp edx, ebx
        if (R.cL) { pc = 0x4a00b1; continue; } // 4a00d6: jl 0x4a00b1
        pc = 0x4a00d8; continue;
      case 0x4a00d8:
        pc = 0x4a00de; continue; // 4a00d8: jmp 0x4a00de
      case 0x4a00da:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a00da: mov dword ptr [esp + 0x14], eax
        pc = 0x4a00de; continue;
      case 0x4a00de:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a00de: mov ebp, dword ptr [esp + 0x10]
        pc = 0x4a00e2; continue;
      case 0x4a00e2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a00e2: mov dl, byte ptr [edi + 0x41]
        R.eax = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 4a00e5: mov eax, dword ptr [esp + 0x460]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a00ec: mov ecx, dword ptr [esp + 0x14]
        R.push(0xffffffff); // 4a00f0: push -1
        R.push((R.edx >>> 0)); // 4a00f2: push edx
        R.push((R.eax >>> 0)); // 4a00f3: push eax
        R.push((R.ecx >>> 0)); // 4a00f4: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 4a00f5: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x50); // 4a00fb: push 0x50
        R.push((R.ebp >>> 0)); // 4a00fd: push ebp
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 4a00fe: call 0x74b060
        pc = 0x4a0103; continue;
      case 0x4a0103:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a0103: xor eax, eax
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 4a0105: mov dword ptr [edi + 0x19], eax
        R.m.w32(((R.edi + 0x41) | 0) >>> 0, (R.eax >>> 0)); // 4a0108: mov dword ptr [edi + 0x41], eax
        pc = 0x4a010b; continue;
      case 0x4a010b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a010b: mov dl, byte ptr [esp + 0x31]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a010f: mov al, byte ptr [esp + 0x32]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4a0113: cmp dl, al
        if (R.cL) { pc = 0x4a0275; continue; } // 4a0115: jl 0x4a0275
        pc = 0x4a011b; continue;
      case 0x4a011b:
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 4a011b: mov ecx, dword ptr [edi + 0x41]
        R.ebx = (0x1) | 0; // 4a011e: mov ebx, 1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a0123: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4a0124: mov eax, ecx
        R.m.w32(((R.edi + 0x41) | 0) >>> 0, (R.ecx >>> 0)); // 4a0126: mov dword ptr [edi + 0x41], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a0129: cmp eax, ebx
        if (!R.zf) { pc = 0x4a0142; continue; } // 4a012b: jne 0x4a0142
        pc = 0x4a012d; continue;
      case 0x4a012d:
        R.eax = (((R.esp + 0x230) | 0)) | 0; // 4a012d: lea eax, [esp + 0x230]
        R.push(0xae2c90); // 4a0134: push 0xae2c90
        R.push((R.eax >>> 0)); // 4a0139: push eax
        R.ecx = (((R.edi + 0x45) | 0)) | 0; // 4a013a: lea ecx, [edi + 0x45]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a013d: call 0x417c10
        pc = 0x4a0142; continue;
      case 0x4a0142:
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 4a0142: lea ecx, [esp + 0x120]
        R.push(0xae2c90); // 4a0149: push 0xae2c90
        R.push((R.ecx >>> 0)); // 4a014e: push ecx
        R.ecx = (((R.edi + 0x4d) | 0)) | 0; // 4a014f: lea ecx, [edi + 0x4d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0152: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0157: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a015d: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a0163: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a0166: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a0167: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a016c: test eax, eax
        if (!R.zf) { pc = 0x4a026c; continue; } // 4a016e: jne 0x4a026c
        pc = 0x4a0174; continue;
      case 0x4a0174:
        R.eax = (R.m.u32(((R.esi + 0x372) | 0) >>> 0)) | 0; // 4a0174: mov eax, dword ptr [esi + 0x372]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a017a: cmp eax, -1
        if (R.zf) { pc = 0x4a0188; continue; } // 4a017d: je 0x4a0188
        pc = 0x4a017f; continue;
      case 0x4a017f:
        R.sub(R.m.u32(((R.edi + 0x41) | 0) >>> 0), (R.eax >>> 0), 32); // 4a017f: cmp dword ptr [edi + 0x41], eax
        if (R.cLE) { pc = 0x4a026c; continue; } // 4a0182: jle 0x4a026c
        pc = 0x4a0188; continue;
      case 0x4a0188:
        R.ecx = (R.m.u32(((R.edi + 0x41) | 0) >>> 0)) | 0; // 4a0188: mov ecx, dword ptr [edi + 0x41]
        R.edx = (((R.edi + 0x45) | 0)) | 0; // 4a018b: lea edx, [edi + 0x45]
        R.eax = (((R.esp + 0x1c0) | 0)) | 0; // 4a018e: lea eax, [esp + 0x1c0]
        R.m.w32(((R.esi + 0x372) | 0) >>> 0, (R.ecx >>> 0)); // 4a0195: mov dword ptr [esi + 0x372], ecx
        R.push((R.edx >>> 0)); // 4a019b: push edx
        R.push((R.eax >>> 0)); // 4a019c: push eax
        R.ecx = (((R.esi + 0x376) | 0)) | 0; // 4a019d: lea ecx, [esi + 0x376]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a01a3: call 0x417c10
        R.ecx = (((R.edi + 0x4d) | 0)) | 0; // 4a01a8: lea ecx, [edi + 0x4d]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 4a01ab: lea edx, [esp + 0x130]
        R.push((R.ecx >>> 0)); // 4a01b2: push ecx
        R.push((R.edx >>> 0)); // 4a01b3: push edx
        R.ecx = (((R.esi + 0x37e) | 0)) | 0; // 4a01b4: lea ecx, [esi + 0x37e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a01ba: call 0x417c10
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a01bf: mov eax, dword ptr [ebp]
        R.m.w32(((R.esi + 0x386) | 0) >>> 0, (R.eax >>> 0)); // 4a01c2: mov dword ptr [esi + 0x386], eax
        R.eax = (R.m.u32(((R.esi + 0x109) | 0) >>> 0)) | 0; // 4a01c8: mov eax, dword ptr [esi + 0x109]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a01ce: cmp eax, -1
        if (R.zf) { pc = 0x4a01dc; continue; } // 4a01d1: je 0x4a01dc
        pc = 0x4a01d3; continue;
      case 0x4a01d3:
        R.sub(R.m.u32(((R.edi + 0x41) | 0) >>> 0), (R.eax >>> 0), 32); // 4a01d3: cmp dword ptr [edi + 0x41], eax
        if (R.cLE) { pc = 0x4a026c; continue; } // 4a01d6: jle 0x4a026c
        pc = 0x4a01dc; continue;
      case 0x4a01dc:
        R.sub(R.m.u32(((R.edi + 0x41) | 0) >>> 0), 0x18, 32); // 4a01dc: cmp dword ptr [edi + 0x41], 0x18
        if (R.cL) { pc = 0x4a0220; continue; } // 4a01e0: jl 0x4a0220
        pc = 0x4a01e2; continue;
      case 0x4a01e2:
        R.eax = (R.m.u32(((R.esi + 0x10d) | 0) >>> 0)) | 0; // 4a01e2: mov eax, dword ptr [esi + 0x10d]
        R.ecx = (R.m.u32(((R.esi + 0x111) | 0) >>> 0)) | 0; // 4a01e8: mov ecx, dword ptr [esi + 0x111]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 4a01ee: mov dword ptr [esp + 0x60], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x62) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a01f2: mov dx, word ptr [esp + 0x62]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x47) | 0) >>> 0), 16); // 4a01f7: cmp dx, word ptr [edi + 0x47]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 4a01fb: mov dword ptr [esp + 0x64], ecx
        if (!R.zf) { pc = 0x4a0214; continue; } // 4a01ff: jne 0x4a0214
        pc = 0x4a0201; continue;
      case 0x4a0201:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x45) | 0) >>> 0), 16); // 4a0201: cmp ax, word ptr [edi + 0x45]
        if (!R.zf) { pc = 0x4a0214; continue; } // 4a0205: jne 0x4a0214
        pc = 0x4a0207; continue;
      case 0x4a0207:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0207: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x11d) | 0) >>> 0)) | 0; // 4a020a: mov ecx, dword ptr [esi + 0x11d]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a0210: cmp eax, ecx
        if (R.zf) { pc = 0x4a0220; continue; } // 4a0212: je 0x4a0220
        pc = 0x4a0214; continue;
      case 0x4a0214:
        R.m.w32(((R.esi + 0x53a) | 0) >>> 0, (R.ebx >>> 0)); // 4a0214: mov dword ptr [esi + 0x53a], ebx
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebx >>> 0)); // 4a021a: mov dword ptr [esi + 0x562], ebx
        pc = 0x4a0220; continue;
      case 0x4a0220:
        R.ecx = (R.m.u32(((R.esi + 0x372) | 0) >>> 0)) | 0; // 4a0220: mov ecx, dword ptr [esi + 0x372]
        R.edx = (((R.esi + 0x376) | 0)) | 0; // 4a0226: lea edx, [esi + 0x376]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 4a022c: lea eax, [esp + 0x90]
        R.m.w32(((R.esi + 0x109) | 0) >>> 0, (R.ecx >>> 0)); // 4a0233: mov dword ptr [esi + 0x109], ecx
        R.push((R.edx >>> 0)); // 4a0239: push edx
        R.push((R.eax >>> 0)); // 4a023a: push eax
        R.ecx = (((R.esi + 0x10d) | 0)) | 0; // 4a023b: lea ecx, [esi + 0x10d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0241: call 0x417c10
        R.ecx = (((R.esi + 0x37e) | 0)) | 0; // 4a0246: lea ecx, [esi + 0x37e]
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 4a024c: lea edx, [esp + 0x140]
        R.push((R.ecx >>> 0)); // 4a0253: push ecx
        R.push((R.edx >>> 0)); // 4a0254: push edx
        R.ecx = (((R.esi + 0x115) | 0)) | 0; // 4a0255: lea ecx, [esi + 0x115]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a025b: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x386) | 0) >>> 0)) | 0; // 4a0260: mov eax, dword ptr [esi + 0x386]
        R.m.w32(((R.esi + 0x11d) | 0) >>> 0, (R.eax >>> 0)); // 4a0266: mov dword ptr [esi + 0x11d], eax
        pc = 0x4a026c; continue;
      case 0x4a026c:
        R.m.w32(((R.edi + 0x2d) | 0) >>> 0, 0x0); // 4a026c: mov dword ptr [edi + 0x2d], 0
        pc = 0x4a027a; continue; // 4a0273: jmp 0x4a027a
      case 0x4a0275:
        R.ebx = (0x1) | 0; // 4a0275: mov ebx, 1
        pc = 0x4a027a; continue;
      case 0x4a027a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a027a: mov cl, byte ptr [esp + 0x32]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a027e: mov al, byte ptr [esp + 0x31]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 4a0282: cmp al, cl
        if (!R.cLE) { pc = 0x4a03e6; continue; } // 4a0284: jg 0x4a03e6
        pc = 0x4a028a; continue;
      case 0x4a028a:
        R.ecx = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 4a028a: mov ecx, dword ptr [edi + 0x55]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a028d: inc ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4a028e: mov eax, ecx
        R.m.w32(((R.edi + 0x55) | 0) >>> 0, (R.ecx >>> 0)); // 4a0290: mov dword ptr [edi + 0x55], ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a0293: cmp eax, ebx
        if (!R.zf) { pc = 0x4a02ac; continue; } // 4a0295: jne 0x4a02ac
        pc = 0x4a0297; continue;
      case 0x4a0297:
        R.edx = (((R.esp + 0x1d0) | 0)) | 0; // 4a0297: lea edx, [esp + 0x1d0]
        R.push(0xae2c90); // 4a029e: push 0xae2c90
        R.push((R.edx >>> 0)); // 4a02a3: push edx
        R.ecx = (((R.edi + 0x59) | 0)) | 0; // 4a02a4: lea ecx, [edi + 0x59]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a02a7: call 0x417c10
        pc = 0x4a02ac; continue;
      case 0x4a02ac:
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 4a02ac: lea eax, [esp + 0x150]
        R.push(0xae2c90); // 4a02b3: push 0xae2c90
        R.push((R.eax >>> 0)); // 4a02b8: push eax
        R.ecx = (((R.edi + 0x61) | 0)) | 0; // 4a02b9: lea ecx, [edi + 0x61]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a02bc: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a02c1: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a02c7: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a02ca: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a02d0: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a02d1: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a02d6: test eax, eax
        if (!R.zf) { pc = 0x4a03df; continue; } // 4a02d8: jne 0x4a03df
        pc = 0x4a02de; continue;
      case 0x4a02de:
        R.eax = (R.m.u32(((R.esi + 0x38a) | 0) >>> 0)) | 0; // 4a02de: mov eax, dword ptr [esi + 0x38a]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a02e4: cmp eax, -1
        if (R.zf) { pc = 0x4a02f2; continue; } // 4a02e7: je 0x4a02f2
        pc = 0x4a02e9; continue;
      case 0x4a02e9:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), (R.eax >>> 0), 32); // 4a02e9: cmp dword ptr [edi + 0x55], eax
        if (R.cLE) { pc = 0x4a03df; continue; } // 4a02ec: jle 0x4a03df
        pc = 0x4a02f2; continue;
      case 0x4a02f2:
        R.eax = (R.m.u32(((R.edi + 0x55) | 0) >>> 0)) | 0; // 4a02f2: mov eax, dword ptr [edi + 0x55]
        R.ecx = (((R.edi + 0x59) | 0)) | 0; // 4a02f5: lea ecx, [edi + 0x59]
        R.edx = (((R.esp + 0x248) | 0)) | 0; // 4a02f8: lea edx, [esp + 0x248]
        R.push((R.ecx >>> 0)); // 4a02ff: push ecx
        R.push((R.edx >>> 0)); // 4a0300: push edx
        R.ecx = (((R.esi + 0x38e) | 0)) | 0; // 4a0301: lea ecx, [esi + 0x38e]
        R.m.w32(((R.esi + 0x38a) | 0) >>> 0, (R.eax >>> 0)); // 4a0307: mov dword ptr [esi + 0x38a], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a030d: call 0x417c10
        R.eax = (((R.edi + 0x61) | 0)) | 0; // 4a0312: lea eax, [edi + 0x61]
        R.ecx = (((R.esp + 0x160) | 0)) | 0; // 4a0315: lea ecx, [esp + 0x160]
        R.push((R.eax >>> 0)); // 4a031c: push eax
        R.push((R.ecx >>> 0)); // 4a031d: push ecx
        R.ecx = (((R.esi + 0x396) | 0)) | 0; // 4a031e: lea ecx, [esi + 0x396]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0324: call 0x417c10
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0329: mov edx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x39e) | 0) >>> 0, (R.edx >>> 0)); // 4a032c: mov dword ptr [esi + 0x39e], edx
        R.eax = (R.m.u32(((R.esi + 0x121) | 0) >>> 0)) | 0; // 4a0332: mov eax, dword ptr [esi + 0x121]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a0338: cmp eax, -1
        if (R.zf) { pc = 0x4a0346; continue; } // 4a033b: je 0x4a0346
        pc = 0x4a033d; continue;
      case 0x4a033d:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), (R.eax >>> 0), 32); // 4a033d: cmp dword ptr [edi + 0x55], eax
        if (R.cLE) { pc = 0x4a03df; continue; } // 4a0340: jle 0x4a03df
        pc = 0x4a0346; continue;
      case 0x4a0346:
        R.sub(R.m.u32(((R.edi + 0x55) | 0) >>> 0), 0x18, 32); // 4a0346: cmp dword ptr [edi + 0x55], 0x18
        if (R.cL) { pc = 0x4a0393; continue; } // 4a034a: jl 0x4a0393
        pc = 0x4a034c; continue;
      case 0x4a034c:
        R.eax = (R.m.u32(((R.esi + 0x125) | 0) >>> 0)) | 0; // 4a034c: mov eax, dword ptr [esi + 0x125]
        R.ecx = (R.m.u32(((R.esi + 0x129) | 0) >>> 0)) | 0; // 4a0352: mov ecx, dword ptr [esi + 0x129]
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 4a0358: mov dword ptr [esp + 0x80], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x82) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a035f: mov dx, word ptr [esp + 0x82]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x5b) | 0) >>> 0), 16); // 4a0367: cmp dx, word ptr [edi + 0x5b]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.ecx >>> 0)); // 4a036b: mov dword ptr [esp + 0x84], ecx
        if (!R.zf) { pc = 0x4a0387; continue; } // 4a0372: jne 0x4a0387
        pc = 0x4a0374; continue;
      case 0x4a0374:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x59) | 0) >>> 0), 16); // 4a0374: cmp ax, word ptr [edi + 0x59]
        if (!R.zf) { pc = 0x4a0387; continue; } // 4a0378: jne 0x4a0387
        pc = 0x4a037a; continue;
      case 0x4a037a:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a037a: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x135) | 0) >>> 0)) | 0; // 4a037d: mov ecx, dword ptr [esi + 0x135]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a0383: cmp eax, ecx
        if (R.zf) { pc = 0x4a0393; continue; } // 4a0385: je 0x4a0393
        pc = 0x4a0387; continue;
      case 0x4a0387:
        R.m.w32(((R.esi + 0x53e) | 0) >>> 0, (R.ebx >>> 0)); // 4a0387: mov dword ptr [esi + 0x53e], ebx
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebx >>> 0)); // 4a038d: mov dword ptr [esi + 0x562], ebx
        pc = 0x4a0393; continue;
      case 0x4a0393:
        R.ecx = (R.m.u32(((R.esi + 0x38a) | 0) >>> 0)) | 0; // 4a0393: mov ecx, dword ptr [esi + 0x38a]
        R.edx = (((R.esi + 0x38e) | 0)) | 0; // 4a0399: lea edx, [esi + 0x38e]
        R.eax = (((R.esp + 0x1e0) | 0)) | 0; // 4a039f: lea eax, [esp + 0x1e0]
        R.m.w32(((R.esi + 0x121) | 0) >>> 0, (R.ecx >>> 0)); // 4a03a6: mov dword ptr [esi + 0x121], ecx
        R.push((R.edx >>> 0)); // 4a03ac: push edx
        R.push((R.eax >>> 0)); // 4a03ad: push eax
        R.ecx = (((R.esi + 0x125) | 0)) | 0; // 4a03ae: lea ecx, [esi + 0x125]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a03b4: call 0x417c10
        R.ecx = (((R.esi + 0x396) | 0)) | 0; // 4a03b9: lea ecx, [esi + 0x396]
        R.edx = (((R.esp + 0x170) | 0)) | 0; // 4a03bf: lea edx, [esp + 0x170]
        R.push((R.ecx >>> 0)); // 4a03c6: push ecx
        R.push((R.edx >>> 0)); // 4a03c7: push edx
        R.ecx = (((R.esi + 0x12d) | 0)) | 0; // 4a03c8: lea ecx, [esi + 0x12d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a03ce: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x39e) | 0) >>> 0)) | 0; // 4a03d3: mov eax, dword ptr [esi + 0x39e]
        R.m.w32(((R.esi + 0x135) | 0) >>> 0, (R.eax >>> 0)); // 4a03d9: mov dword ptr [esi + 0x135], eax
        pc = 0x4a03df; continue;
      case 0x4a03df:
        R.m.w32(((R.edi + 0x19) | 0) >>> 0, 0x0); // 4a03df: mov dword ptr [edi + 0x19], 0
        pc = 0x4a03e6; continue;
      case 0x4a03e6:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4a03e6: mov eax, dword ptr [esp + 0x40]
        R.ebx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 4a03ea: mov ebx, dword ptr [esp + 0x468]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a03f1: test eax, eax
        if (R.zf) { pc = 0x4a03fc; continue; } // 4a03f3: je 0x4a03fc
        pc = 0x4a03f5; continue;
      case 0x4a03f5:
        R.ebx = (R.m.u32(((R.esp + 0x46c) | 0) >>> 0)) | 0; // 4a03f5: mov ebx, dword ptr [esp + 0x46c]
        pc = 0x4a03fc; continue;
      case 0x4a03fc:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a03fc: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a0402: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a0405: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a040b: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a040c: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0411: test eax, eax
        if (!R.zf) { pc = 0x4a04e7; continue; } // 4a0413: jne 0x4a04e7
        pc = 0x4a0419; continue;
      case 0x4a0419:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0419: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a041f: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a0422: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 4a0424: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a0425: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a042a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a042d: test eax, eax
        if (R.zf) { pc = 0x4a04e7; continue; } // 4a042f: je 0x4a04e7
        pc = 0x4a0435; continue;
      case 0x4a0435:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 4a0435: test bx, bx
        if (R.cLE) { pc = 0x4a04e7; continue; } // 4a0438: jle 0x4a04e7
        pc = 0x4a043e; continue;
      case 0x4a043e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x294) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a043e: mov ax, word ptr [esi + 0x294]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a0445: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a0454; continue; } // 4a0449: je 0x4a0454
        pc = 0x4a044b; continue;
      case 0x4a044b:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a044b: cmp bx, ax
        if (R.cLE) { pc = 0x4a04e7; continue; } // 4a044e: jle 0x4a04e7
        pc = 0x4a0454; continue;
      case 0x4a0454:
        R.m.w16(((R.esi + 0x294) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 4a0454: mov word ptr [esi + 0x294], bx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a045b: mov eax, dword ptr [ebp]
        R.m.w32(((R.esi + 0x296) | 0) >>> 0, (R.eax >>> 0)); // 4a045e: mov dword ptr [esi + 0x296], eax
        R.m.w16(((R.esi + 0x29a) | 0) >>> 0, 0x0); // 4a0464: mov word ptr [esi + 0x29a], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a046d: mov ax, word ptr [esi + 0x2b]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a0471: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a047c; continue; } // 4a0475: je 0x4a047c
        pc = 0x4a0477; continue;
      case 0x4a0477:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a0477: cmp bx, ax
        if (R.cLE) { pc = 0x4a04e7; continue; } // 4a047a: jle 0x4a04e7
        pc = 0x4a047c; continue;
      case 0x4a047c:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a047c: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a04c7; continue; } // 4a0484: jl 0x4a04c7
        pc = 0x4a0486; continue;
      case 0x4a0486:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0486: mov eax, dword ptr [esi + 0x502]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a048c: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a048e: mov dx, word ptr [esi + 0x31]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0492: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a0496: cmp ecx, edx
        if (!R.zf) { pc = 0x4a04a4; continue; } // 4a0498: jne 0x4a04a4
        pc = 0x4a049a; continue;
      case 0x4a049a:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a049a: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esi + 0x2d) | 0) >>> 0)) | 0; // 4a049d: mov edx, dword ptr [esi + 0x2d]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a04a0: cmp ecx, edx
        if (R.zf) { pc = 0x4a04c7; continue; } // 4a04a2: je 0x4a04c7
        pc = 0x4a04a4; continue;
      case 0x4a04a4:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a04a4: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a04a7: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a04a9: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a04aa: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a04af: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a04b2: test eax, eax
        if (R.zf) { pc = 0x4a04c7; continue; } // 4a04b4: je 0x4a04c7
        pc = 0x4a04b6; continue;
      case 0x4a04b6:
        R.eax = (0x1) | 0; // 4a04b6: mov eax, 1
        R.m.w32(((R.esi + 0x50e) | 0) >>> 0, (R.eax >>> 0)); // 4a04bb: mov dword ptr [esi + 0x50e], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a04c1: mov dword ptr [esi + 0x562], eax
        pc = 0x4a04c7; continue;
      case 0x4a04c7:
        R.ecx = (R.m.u32(((R.esi + 0x294) | 0) >>> 0)) | 0; // 4a04c7: mov ecx, dword ptr [esi + 0x294]
        R.m.w32(((R.esi + 0x2b) | 0) >>> 0, (R.ecx >>> 0)); // 4a04cd: mov dword ptr [esi + 0x2b], ecx
        R.edx = (R.m.u32(((R.esi + 0x298) | 0) >>> 0)) | 0; // 4a04d0: mov edx, dword ptr [esi + 0x298]
        R.m.w32(((R.esi + 0x2f) | 0) >>> 0, (R.edx >>> 0)); // 4a04d6: mov dword ptr [esi + 0x2f], edx
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a04d9: mov eax, dword ptr [esi + 0x502]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a04df: mov cx, word ptr [eax + 0x40]
        R.m.w16(((R.esi + 0x31) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a04e3: mov word ptr [esi + 0x31], cx
        pc = 0x4a04e7; continue;
      case 0x4a04e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a04e7: mov al, byte ptr [esp + 0x31]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a04eb: test al, al
        if (R.zf) { pc = 0x4a05d0; continue; } // 4a04ed: je 0x4a05d0
        pc = 0x4a04f3; continue;
      case 0x4a04f3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a04f3: mov bl, byte ptr [edi + 0x69]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a04f6: add bl, al
        R.m.w8(((R.edi + 0x69) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a04f8: mov byte ptr [edi + 0x69], bl
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a04fb: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a0501: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a0507: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a050a: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a050b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0510: test eax, eax
        if (!R.zf) { pc = 0x4a05d0; continue; } // 4a0512: jne 0x4a05d0
        pc = 0x4a0518; continue;
      case 0x4a0518:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0518: mov ax, word ptr [esi + 0x29c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a051f: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a0533; continue; } // 4a0523: je 0x4a0533
        pc = 0x4a0525; continue;
      case 0x4a0525:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0525: movzx cx, byte ptr [edi + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a052a: cmp cx, ax
        if (R.cLE) { pc = 0x4a05d0; continue; } // 4a052d: jle 0x4a05d0
        pc = 0x4a0533; continue;
      case 0x4a0533:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0533: movzx dx, byte ptr [edi + 0x69]
        R.m.w16(((R.esi + 0x29c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a0538: mov word ptr [esi + 0x29c], dx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a053f: mov eax, dword ptr [ebp]
        R.m.w32(((R.esi + 0x29e) | 0) >>> 0, (R.eax >>> 0)); // 4a0542: mov dword ptr [esi + 0x29e], eax
        R.m.w16(((R.esi + 0x2a2) | 0) >>> 0, 0x0); // 4a0548: mov word ptr [esi + 0x2a2], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x33) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0551: mov ax, word ptr [esi + 0x33]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a0555: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a0565; continue; } // 4a0559: je 0x4a0565
        pc = 0x4a055b; continue;
      case 0x4a055b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a055b: movzx cx, byte ptr [edi + 0x69]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a0560: cmp cx, ax
        if (R.cLE) { pc = 0x4a05d0; continue; } // 4a0563: jle 0x4a05d0
        pc = 0x4a0565; continue;
      case 0x4a0565:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a0565: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a05b0; continue; } // 4a056d: jl 0x4a05b0
        pc = 0x4a056f; continue;
      case 0x4a056f:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a056f: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0575: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x39) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0577: mov cx, word ptr [esi + 0x39]
        R.edx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a057b: movsx edx, word ptr [eax + 0x40]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a057f: cmp edx, ecx
        if (!R.zf) { pc = 0x4a058d; continue; } // 4a0581: jne 0x4a058d
        pc = 0x4a0583; continue;
      case 0x4a0583:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0583: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x35) | 0) >>> 0)) | 0; // 4a0586: mov ecx, dword ptr [esi + 0x35]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a0589: cmp edx, ecx
        if (R.zf) { pc = 0x4a05b0; continue; } // 4a058b: je 0x4a05b0
        pc = 0x4a058d; continue;
      case 0x4a058d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a058d: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a0590: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 4a0592: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a0593: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0598: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a059b: test eax, eax
        if (R.zf) { pc = 0x4a05b0; continue; } // 4a059d: je 0x4a05b0
        pc = 0x4a059f; continue;
      case 0x4a059f:
        R.eax = (0x1) | 0; // 4a059f: mov eax, 1
        R.m.w32(((R.esi + 0x512) | 0) >>> 0, (R.eax >>> 0)); // 4a05a4: mov dword ptr [esi + 0x512], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a05aa: mov dword ptr [esi + 0x562], eax
        pc = 0x4a05b0; continue;
      case 0x4a05b0:
        R.edx = (R.m.u32(((R.esi + 0x29c) | 0) >>> 0)) | 0; // 4a05b0: mov edx, dword ptr [esi + 0x29c]
        R.m.w32(((R.esi + 0x33) | 0) >>> 0, (R.edx >>> 0)); // 4a05b6: mov dword ptr [esi + 0x33], edx
        R.eax = (R.m.u32(((R.esi + 0x2a0) | 0) >>> 0)) | 0; // 4a05b9: mov eax, dword ptr [esi + 0x2a0]
        R.m.w32(((R.esi + 0x37) | 0) >>> 0, (R.eax >>> 0)); // 4a05bf: mov dword ptr [esi + 0x37], eax
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a05c2: mov ecx, dword ptr [esi + 0x502]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a05c8: mov dx, word ptr [ecx + 0x40]
        R.m.w16(((R.esi + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a05cc: mov word ptr [esi + 0x39], dx
        pc = 0x4a05d0; continue;
      case 0x4a05d0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a05d0: mov al, byte ptr [esp + 0x32]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a05d4: test al, al
        if (R.zf) { pc = 0x4a06b9; continue; } // 4a05d6: je 0x4a06b9
        pc = 0x4a05dc; continue;
      case 0x4a05dc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a05dc: mov bl, byte ptr [edi + 0x6a]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a05df: add bl, al
        R.m.w8(((R.edi + 0x6a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a05e1: mov byte ptr [edi + 0x6a], bl
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a05e4: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a05ea: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a05ed: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a05ee: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a05f4: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a05f9: test eax, eax
        if (!R.zf) { pc = 0x4a06b9; continue; } // 4a05fb: jne 0x4a06b9
        pc = 0x4a0601; continue;
      case 0x4a0601:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0601: mov ax, word ptr [esi + 0x2a4]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a0608: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a061c; continue; } // 4a060c: je 0x4a061c
        pc = 0x4a060e; continue;
      case 0x4a060e:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a060e: movzx dx, byte ptr [edi + 0x6a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a0613: cmp dx, ax
        if (R.cLE) { pc = 0x4a06b9; continue; } // 4a0616: jle 0x4a06b9
        pc = 0x4a061c; continue;
      case 0x4a061c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a061c: movzx ax, byte ptr [edi + 0x6a]
        R.m.w16(((R.esi + 0x2a4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a0621: mov word ptr [esi + 0x2a4], ax
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0628: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esi + 0x2a6) | 0) >>> 0, (R.ecx >>> 0)); // 4a062b: mov dword ptr [esi + 0x2a6], ecx
        R.m.w16(((R.esi + 0x2aa) | 0) >>> 0, 0x0); // 4a0631: mov word ptr [esi + 0x2aa], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a063a: mov ax, word ptr [esi + 0x3b]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 4a063e: cmp ax, 0xffff
        if (R.zf) { pc = 0x4a064e; continue; } // 4a0642: je 0x4a064e
        pc = 0x4a0644; continue;
      case 0x4a0644:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0644: movzx dx, byte ptr [edi + 0x6a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4a0649: cmp dx, ax
        if (R.cLE) { pc = 0x4a06b9; continue; } // 4a064c: jle 0x4a06b9
        pc = 0x4a064e; continue;
      case 0x4a064e:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a064e: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a0699; continue; } // 4a0656: jl 0x4a0699
        pc = 0x4a0658; continue;
      case 0x4a0658:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0658: mov eax, dword ptr [esi + 0x502]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a065e: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x41) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0660: mov dx, word ptr [esi + 0x41]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0664: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a0668: cmp ecx, edx
        if (!R.zf) { pc = 0x4a0676; continue; } // 4a066a: jne 0x4a0676
        pc = 0x4a066c; continue;
      case 0x4a066c:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a066c: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esi + 0x3d) | 0) >>> 0)) | 0; // 4a066f: mov edx, dword ptr [esi + 0x3d]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a0672: cmp ecx, edx
        if (R.zf) { pc = 0x4a0699; continue; } // 4a0674: je 0x4a0699
        pc = 0x4a0676; continue;
      case 0x4a0676:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a0676: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0679: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a067b: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a067c: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0681: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0684: test eax, eax
        if (R.zf) { pc = 0x4a0699; continue; } // 4a0686: je 0x4a0699
        pc = 0x4a0688; continue;
      case 0x4a0688:
        R.eax = (0x1) | 0; // 4a0688: mov eax, 1
        R.m.w32(((R.esi + 0x516) | 0) >>> 0, (R.eax >>> 0)); // 4a068d: mov dword ptr [esi + 0x516], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0693: mov dword ptr [esi + 0x562], eax
        pc = 0x4a0699; continue;
      case 0x4a0699:
        R.ecx = (R.m.u32(((R.esi + 0x2a4) | 0) >>> 0)) | 0; // 4a0699: mov ecx, dword ptr [esi + 0x2a4]
        R.m.w32(((R.esi + 0x3b) | 0) >>> 0, (R.ecx >>> 0)); // 4a069f: mov dword ptr [esi + 0x3b], ecx
        R.edx = (R.m.u32(((R.esi + 0x2a8) | 0) >>> 0)) | 0; // 4a06a2: mov edx, dword ptr [esi + 0x2a8]
        R.m.w32(((R.esi + 0x3f) | 0) >>> 0, (R.edx >>> 0)); // 4a06a8: mov dword ptr [esi + 0x3f], edx
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a06ab: mov eax, dword ptr [esi + 0x502]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a06b1: mov cx, word ptr [eax + 0x40]
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a06b5: mov word ptr [esi + 0x41], cx
        pc = 0x4a06b9; continue;
      case 0x4a06b9:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 4a06b9: mov ecx, dword ptr [esp + 0x48]
        R.edx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a06bd: mov edx, dword ptr [esp + 0x464]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06c4: mov bl, byte ptr [edi + 0x6b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x122) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06c7: mov al, byte ptr [ecx + edx + 0x122]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a06ce: add bl, al
        R.m.w8(((R.edi + 0x6b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a06d0: mov byte ptr [edi + 0x6b], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x123) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06d3: mov al, byte ptr [ecx + edx + 0x123]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06da: mov bl, byte ptr [edi + 0x6c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a06dd: add bl, al
        R.m.w8(((R.edi + 0x6c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a06df: mov byte ptr [edi + 0x6c], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x124) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06e2: mov al, byte ptr [ecx + edx + 0x124]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06e9: mov bl, byte ptr [edi + 0x6d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a06ec: add bl, al
        R.m.w8(((R.edi + 0x6d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a06ee: mov byte ptr [edi + 0x6d], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x125) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06f1: mov al, byte ptr [ecx + edx + 0x125]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a06f8: mov bl, byte ptr [edi + 0x6e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a06fb: add bl, al
        R.m.w8(((R.edi + 0x6e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a06fd: mov byte ptr [edi + 0x6e], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x126) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0700: mov al, byte ptr [ecx + edx + 0x126]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0707: mov bl, byte ptr [edi + 0x6f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a070a: add bl, al
        R.m.w8(((R.edi + 0x6f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a070c: mov byte ptr [edi + 0x6f], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x12e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a070f: mov al, byte ptr [ecx + edx + 0x12e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a0716: test al, al
        if (!R.zf) { pc = 0x4a0729; continue; } // 4a0718: jne 0x4a0729
        pc = 0x4a071a; continue;
      case 0x4a071a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x12f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a071a: mov bl, byte ptr [ecx + edx + 0x12f]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 4a0721: test bl, bl
        if (R.zf) { pc = 0x4a09be; continue; } // 4a0723: je 0x4a09be
        pc = 0x4a0729; continue;
      case 0x4a0729:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0729: mov bl, byte ptr [edi + 0x70]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a072c: add bl, al
        R.m.w8(((R.edi + 0x70) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a072e: mov byte ptr [edi + 0x70], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x12f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0731: mov cl, byte ptr [ecx + edx + 0x12f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0738: mov dl, byte ptr [edi + 0x71]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a073b: add dl, cl
        R.m.w8(((R.edi + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a073d: mov byte ptr [edi + 0x71], dl
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4a0740: mov ecx, dword ptr [0xae2a38]
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 4a0746: movzx dx, dl
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 4a074a: movzx ax, bl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4a074e: test ecx, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 4a0750: lea ebp, [eax + edx*4]
        if (R.zf) { pc = 0x4a08bc; continue; } // 4a0753: je 0x4a08bc
        pc = 0x4a0759; continue;
      case 0x4a0759:
        R.edx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 4a0759: mov edx, dword ptr [0xb67a44]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4a075f: test edx, edx
        if (R.zf) { pc = 0x4a08bc; continue; } // 4a0761: je 0x4a08bc
        pc = 0x4a0767; continue;
      case 0x4a0767:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a0767: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a076b: test eax, eax
        if (!R.zf) { pc = 0x4a0773; continue; } // 4a076d: jne 0x4a0773
        pc = 0x4a076f; continue;
      case 0x4a076f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a076f: xor bl, bl
        pc = 0x4a0787; continue; // 4a0771: jmp 0x4a0787
      case 0x4a0773:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a0773: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0775: mov edx, dword ptr [edx]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a0777: lea ebx, [eax + eax*8]
        R.eax = (((R.eax + R.ebx * 8) | 0)) | 0; // 4a077a: lea eax, [eax + ebx*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a077d: mov bl, byte ptr [eax + edx + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a0781: shl bl, 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sar(((R.ebx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a0784: sar bl, 5
        pc = 0x4a0787; continue;
      case 0x4a0787:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a0787: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a078b: mov byte ptr [esp + 0x4c], bl
        R.push((R.eax >>> 0)); // 4a078f: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4a0790: call 0x5a0590
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 4a0795: test bl, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a0797: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x4a07be; continue; } // 4a079b: jne 0x4a07be
        pc = 0x4a079d; continue;
      case 0x4a079d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x41, 16); // 4a079d: cmp bp, 0x41
        if (R.cLE) { pc = 0x4a08bc; continue; } // 4a07a1: jle 0x4a08bc
        pc = 0x4a07a7; continue;
      case 0x4a07a7:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a07a7: mov ebp, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a07ab: movsx eax, word ptr [ebp + 0x80]
        R.ebx = (((R.eax + R.eax * 2 + 0x9c4) | 0)) | 0; // 4a07b2: lea ebx, [eax + eax*2 + 0x9c4]
        R.push((R.ebx >>> 0)); // 4a07b9: push ebx
        R.push(0x0); // 4a07ba: push 0
        pc = 0x4a080c; continue; // 4a07bc: jmp 0x4a080c
      case 0x4a07be:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 4a07be: cmp bl, 1
        if (!R.zf) { pc = 0x4a07e5; continue; } // 4a07c1: jne 0x4a07e5
        pc = 0x4a07c3; continue;
      case 0x4a07c3:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5a, 16); // 4a07c3: cmp bp, 0x5a
        if (R.cLE) { pc = 0x4a08bc; continue; } // 4a07c7: jle 0x4a08bc
        pc = 0x4a07cd; continue;
      case 0x4a07cd:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a07cd: mov ebp, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a07d1: movsx eax, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 4a07d8: add eax, 0x7d0
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 4a07dd: lea ebx, [eax + eax*4]
        R.push((R.ebx >>> 0)); // 4a07e0: push ebx
        R.push(0x1); // 4a07e1: push 1
        pc = 0x4a080c; continue; // 4a07e3: jmp 0x4a080c
      case 0x4a07e5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 4a07e5: cmp bl, 2
        if (!R.zf) { pc = 0x4a0844; continue; } // 4a07e8: jne 0x4a0844
        pc = 0x4a07ea; continue;
      case 0x4a07ea:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x73, 16); // 4a07ea: cmp bp, 0x73
        if (R.cLE) { pc = 0x4a08bc; continue; } // 4a07ee: jle 0x4a08bc
        pc = 0x4a07f4; continue;
      case 0x4a07f4:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a07f4: mov ebp, dword ptr [esp + 0x10]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a07f8: movsx eax, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x9c4, 32)) | 0; // 4a07ff: add eax, 0x9c4
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 4a0804: lea ebx, [eax + eax*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 4a0807: shl ebx, 1
        R.push((R.ebx >>> 0)); // 4a0809: push ebx
        R.push(0x2); // 4a080a: push 2
        pc = 0x4a080c; continue;
      case 0x4a080c:
        R.push((R.ebp >>> 0)); // 4a080c: push ebp
        R.call(0x58a4d0, { n: 3, thisEcx: false, calleeClean: false }); // 4a080d: call 0x58a4d0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 4a0812: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4a0818: add esp, 0xc
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4a081b: test ebp, ebp
        if (R.zf) { pc = 0x4a08b2; continue; } // 4a081d: je 0x4a08b2
        pc = 0x4a0823; continue;
      case 0x4a0823:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0823: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a0826: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a0828: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 4a082b: lea eax, [eax + edx*8]
        R.edx = (((R.eax + R.ecx + 0x40) | 0)) | 0; // 4a082e: lea edx, [eax + ecx + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0832: mov cl, byte ptr [eax + ecx + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4a0836: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a0838: shl al, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a083b: sar al, 5
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 4a083e: cmp al, 4
        if (!R.cL) { pc = 0x4a08b2; continue; } // 4a0840: jge 0x4a08b2
        pc = 0x4a0842; continue;
      case 0x4a0842:
        pc = 0x4a08a8; continue; // 4a0842: jmp 0x4a08a8
      case 0x4a0844:
        if (R.cLE) { pc = 0x4a08bc; continue; } // 4a0844: jle 0x4a08bc
        pc = 0x4a0846; continue;
      case 0x4a0846:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x8c, 16); // 4a0846: cmp bp, 0x8c
        if (R.cLE) { pc = 0x4a08bc; continue; } // 4a084b: jle 0x4a08bc
        pc = 0x4a084d; continue;
      case 0x4a084d:
        R.push(0xa); // 4a084d: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4a084f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0854: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0857: test eax, eax
        if (!R.zf) { pc = 0x4a08bc; continue; } // 4a0859: jne 0x4a08bc
        pc = 0x4a085b; continue;
      case 0x4a085b:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a085b: mov ebp, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 4a085f: mov edx, dword ptr [esp + 0x4c]
        R.eax = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0863: movsx eax, word ptr [ebp + 0x80]
        R.eax = (R.add((R.eax >>> 0), 0x9c4, 32)) | 0; // 4a086a: add eax, 0x9c4
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 4a086f: lea ebx, [eax + eax*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 4a0872: shl ebx, 1
        R.push((R.ebx >>> 0)); // 4a0874: push ebx
        R.push((R.edx >>> 0)); // 4a0875: push edx
        R.push((R.ebp >>> 0)); // 4a0876: push ebp
        R.call(0x58a4d0, { n: 3, thisEcx: false, calleeClean: false }); // 4a0877: call 0x58a4d0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 4a087c: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4a0882: add esp, 0xc
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4a0885: test ebp, ebp
        if (R.zf) { pc = 0x4a08b2; continue; } // 4a0887: je 0x4a08b2
        pc = 0x4a0889; continue;
      case 0x4a0889:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0889: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a088c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a088e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 4a0891: lea eax, [eax + edx*8]
        R.edx = (((R.eax + R.ecx + 0x40) | 0)) | 0; // 4a0894: lea edx, [eax + ecx + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0898: mov cl, byte ptr [eax + ecx + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4a089c: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a089e: shl al, 5
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 4a08a1: sar al, 5
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 4a08a4: cmp al, 4
        if (!R.cL) { pc = 0x4a08b2; continue; } // 4a08a6: jge 0x4a08b2
        pc = 0x4a08a8; continue;
      case 0x4a08a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4a08a8: inc al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a08aa: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 4a08ac: and al, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a08ae: xor al, cl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a08b0: mov byte ptr [edx], al
        pc = 0x4a08b2; continue;
      case 0x4a08b2:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a08b2: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 4a08b6: push ebx
        R.call(0x599850, { n: 1, thisEcx: true, calleeClean: true }); // 4a08b7: call 0x599850
        pc = 0x4a08bc; continue;
      case 0x4a08bc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a08bc: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a08be: xor edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a08c0: mov al, byte ptr [edi + 0x71]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a08c3: mov dl, byte ptr [edi + 0x70]
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 4a08c6: lea ebx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a08c9: mov eax, dword ptr [esi + 0x502]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 4a08cf: add ebx, edx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a08d1: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a08d4: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a08d5: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a08db: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a08e0: test eax, eax
        if (!R.zf) { pc = 0x4a09be; continue; } // 4a08e2: jne 0x4a09be
        pc = 0x4a08e8; continue;
      case 0x4a08e8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2ac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a08e8: mov cl, byte ptr [esi + 0x2ac]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 4a08ee: cmp cl, 0xff
        if (R.zf) { pc = 0x4a090a; continue; } // 4a08f1: je 0x4a090a
        pc = 0x4a08f3; continue;
      case 0x4a08f3:
        R.eax = (((R.m.u8(((R.esi + 0x2ad) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a08f3: movsx eax, byte ptr [esi + 0x2ad]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 4a08fa: lea edx, [eax + eax*2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a08fd: movsx eax, cl
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a0900: add edx, eax
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 4a0902: cmp ebx, edx
        if (R.cLE) { pc = 0x4a09be; continue; } // 4a0904: jle 0x4a09be
        pc = 0x4a090a; continue;
      case 0x4a090a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a090a: mov cl, byte ptr [edi + 0x70]
        R.m.w8(((R.esi + 0x2ac) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a090d: mov byte ptr [esi + 0x2ac], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0913: mov dl, byte ptr [edi + 0x71]
        R.m.w8(((R.esi + 0x2ad) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0916: mov byte ptr [esi + 0x2ad], dl
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a091c: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0920: mov eax, dword ptr [edx]
        R.m.w16(((R.esi + 0x2b2) | 0) >>> 0, 0x0); // 4a0922: mov word ptr [esi + 0x2b2], 0
        R.m.w32(((R.esi + 0x2ae) | 0) >>> 0, (R.eax >>> 0)); // 4a092b: mov dword ptr [esi + 0x2ae], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0931: mov al, byte ptr [esi + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0934: cmp al, 0xff
        if (R.zf) { pc = 0x4a0948; continue; } // 4a0936: je 0x4a0948
        pc = 0x4a0938; continue;
      case 0x4a0938:
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a0938: movsx ecx, byte ptr [esi + 0x44]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a093c: movsx eax, al
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4a093f: lea ecx, [ecx + ecx*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a0942: add ecx, eax
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 4a0944: cmp ebx, ecx
        if (R.cLE) { pc = 0x4a09be; continue; } // 4a0946: jle 0x4a09be
        pc = 0x4a0948; continue;
      case 0x4a0948:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a0948: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a099e; continue; } // 4a0950: jl 0x4a099e
        pc = 0x4a0952; continue;
      case 0x4a0952:
        R.sub(R.m.u8(((R.edi + 0x70) | 0) >>> 0), 0x2, 8); // 4a0952: cmp byte ptr [edi + 0x70], 2
        if (R.cf) { pc = 0x4a099e; continue; } // 4a0956: jb 0x4a099e
        pc = 0x4a0958; continue;
      case 0x4a0958:
        R.sub(R.m.u8(((R.edi + 0x71) | 0) >>> 0), 0x2, 8); // 4a0958: cmp byte ptr [edi + 0x71], 2
        if (R.cf) { pc = 0x4a099e; continue; } // 4a095c: jb 0x4a099e
        pc = 0x4a095e; continue;
      case 0x4a095e:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a095e: mov eax, dword ptr [esi + 0x502]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4a0964: xor edi, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x49) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0966: mov di, word ptr [esi + 0x49]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a096a: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4a096e: cmp ecx, edi
        if (!R.zf) { pc = 0x4a097b; continue; } // 4a0970: jne 0x4a097b
        pc = 0x4a0972; continue;
      case 0x4a0972:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0972: mov edx, dword ptr [edx]
        R.ecx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4a0974: mov ecx, dword ptr [esi + 0x45]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a0977: cmp edx, ecx
        if (R.zf) { pc = 0x4a099e; continue; } // 4a0979: je 0x4a099e
        pc = 0x4a097b; continue;
      case 0x4a097b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a097b: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a097e: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 4a0980: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a0981: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0986: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0989: test eax, eax
        if (R.zf) { pc = 0x4a099e; continue; } // 4a098b: je 0x4a099e
        pc = 0x4a098d; continue;
      case 0x4a098d:
        R.eax = (0x1) | 0; // 4a098d: mov eax, 1
        R.m.w32(((R.esi + 0x51a) | 0) >>> 0, (R.eax >>> 0)); // 4a0992: mov dword ptr [esi + 0x51a], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0998: mov dword ptr [esi + 0x562], eax
        pc = 0x4a099e; continue;
      case 0x4a099e:
        R.edx = (R.m.u32(((R.esi + 0x2ac) | 0) >>> 0)) | 0; // 4a099e: mov edx, dword ptr [esi + 0x2ac]
        R.m.w32(((R.esi + 0x43) | 0) >>> 0, (R.edx >>> 0)); // 4a09a4: mov dword ptr [esi + 0x43], edx
        R.eax = (R.m.u32(((R.esi + 0x2b0) | 0) >>> 0)) | 0; // 4a09a7: mov eax, dword ptr [esi + 0x2b0]
        R.m.w32(((R.esi + 0x47) | 0) >>> 0, (R.eax >>> 0)); // 4a09ad: mov dword ptr [esi + 0x47], eax
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a09b0: mov ecx, dword ptr [esi + 0x502]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a09b6: mov dx, word ptr [ecx + 0x40]
        R.m.w16(((R.esi + 0x49) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a09ba: mov word ptr [esi + 0x49], dx
        pc = 0x4a09be; continue;
      case 0x4a09be:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a09be: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a09c4: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a09c7: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a09c8: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a09ce: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a09d3: test eax, eax
        if (!R.zf) { pc = 0x4a0b13; continue; } // 4a09d5: jne 0x4a0b13
        pc = 0x4a09db; continue;
      case 0x4a09db:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4a09db: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a09df: test eax, eax
        if (!R.zf) { pc = 0x4a0b13; continue; } // 4a09e1: jne 0x4a0b13
        pc = 0x4a09e7; continue;
      case 0x4a09e7:
        R.edx = (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a09e7: movsx edx, byte ptr [esp + 0x32]
        R.eax = (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a09ec: movsx eax, byte ptr [esp + 0x31]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a09f1: add edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4a09f3: test edx, edx
        if (R.cLE) { pc = 0x4a0b13; continue; } // 4a09f5: jle 0x4a0b13
        pc = 0x4a09fb; continue;
      case 0x4a09fb:
        R.eax = (R.m.u32(((R.esi + 0x32b) | 0) >>> 0)) | 0; // 4a09fb: mov eax, dword ptr [esi + 0x32b]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 4a0a01: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4a0a04: cmp eax, ebx
        if (R.zf) { pc = 0x4a0a24; continue; } // 4a0a06: je 0x4a0a24
        pc = 0x4a0a08; continue;
      case 0x4a0a08:
        R.ecx = (((R.esi + 0x323) | 0)) | 0; // 4a0a08: lea ecx, [esi + 0x323]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4a0a0e: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 4a0a12: push ecx
        R.push((R.edx >>> 0)); // 4a0a13: push edx
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 4a0a14: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a0a19: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0a1c: test eax, eax
        if (R.zf) { pc = 0x4a0b13; continue; } // 4a0a1e: je 0x4a0b13
        pc = 0x4a0a24; continue;
      case 0x4a0a24:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4a0a24: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 4a0a28: lea ecx, [esp + 0x220]
        R.edi = (((R.esi + 0x323) | 0)) | 0; // 4a0a2f: lea edi, [esi + 0x323]
        R.push((R.eax >>> 0)); // 4a0a35: push eax
        R.push((R.ecx >>> 0)); // 4a0a36: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 4a0a37: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0a39: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4a0a3e: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0a42: mov ax, word ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0a47: mov cx, word ptr [esp + 0x26]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4a0a4c: mov dword ptr [edi + 8], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0a4f: mov dl, byte ptr [esp + 0x28]
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a0a53: mov word ptr [edi + 0xc], ax
        R.eax = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 4a0a57: mov eax, dword ptr [esp + 0x29]
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a0a5b: mov word ptr [edi + 0xe], cx
        R.ecx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 4a0a5f: mov ecx, dword ptr [esp + 0x2d]
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0a63: mov byte ptr [edi + 0x10], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0a66: mov dl, byte ptr [esp + 0x31]
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.eax >>> 0)); // 4a0a6a: mov dword ptr [edi + 0x11], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0a6d: mov al, byte ptr [esp + 0x32]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.ecx >>> 0)); // 4a0a71: mov dword ptr [edi + 0x15], ecx
        R.ecx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 4a0a74: mov ecx, dword ptr [esp + 0x33]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0a78: mov byte ptr [edi + 0x19], dl
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0a7b: mov byte ptr [edi + 0x1a], al
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 4a0a7e: mov dword ptr [edi + 0x1b], ecx
        R.sub(R.m.u32(((R.esi + 0xc2) | 0) >>> 0), (R.ebx >>> 0), 32); // 4a0a81: cmp dword ptr [esi + 0xc2], ebx
        if (R.zf) { pc = 0x4a0aa1; continue; } // 4a0a87: je 0x4a0aa1
        pc = 0x4a0a89; continue;
      case 0x4a0a89:
        R.edx = (((R.esi + 0xba) | 0)) | 0; // 4a0a89: lea edx, [esi + 0xba]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4a0a8f: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 4a0a93: push edx
        R.push((R.eax >>> 0)); // 4a0a94: push eax
        R.call(0x7e4be0, { n: 2, thisEcx: false, calleeClean: false }); // 4a0a95: call 0x7e4be0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a0a9a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0a9d: test eax, eax
        if (R.zf) { pc = 0x4a0b13; continue; } // 4a0a9f: je 0x4a0b13
        pc = 0x4a0aa1; continue;
      case 0x4a0aa1:
        R.ecx = (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a0aa1: movsx ecx, byte ptr [esp + 0x32]
        R.edx = (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a0aa6: movsx edx, byte ptr [esp + 0x31]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4a0aab: add ecx, edx
        R.sub((R.ecx >>> 0), 0xa, 32); // 4a0aad: cmp ecx, 0xa
        if (R.cL) { pc = 0x4a0ac3; continue; } // 4a0ab0: jl 0x4a0ac3
        pc = 0x4a0ab2; continue;
      case 0x4a0ab2:
        R.eax = (0x1) | 0; // 4a0ab2: mov eax, 1
        R.m.w32(((R.esi + 0x52e) | 0) >>> 0, (R.eax >>> 0)); // 4a0ab7: mov dword ptr [esi + 0x52e], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0abd: mov dword ptr [esi + 0x562], eax
        pc = 0x4a0ac3; continue;
      case 0x4a0ac3:
        R.ebx = (((R.esi + 0xba) | 0)) | 0; // 4a0ac3: lea ebx, [esi + 0xba]
        R.eax = (((R.esp + 0x98) | 0)) | 0; // 4a0ac9: lea eax, [esp + 0x98]
        R.push((R.edi >>> 0)); // 4a0ad0: push edi
        R.push((R.eax >>> 0)); // 4a0ad1: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 4a0ad2: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0ad4: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4a0ad9: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a0adc: mov dword ptr [ebx + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0adf: mov dx, word ptr [edi + 0xc]
        R.m.w16(((R.ebx + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a0ae3: mov word ptr [ebx + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0ae7: mov ax, word ptr [edi + 0xe]
        R.m.w16(((R.ebx + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a0aeb: mov word ptr [ebx + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0aef: mov cl, byte ptr [edi + 0x10]
        R.m.w8(((R.ebx + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0af2: mov byte ptr [ebx + 0x10], cl
        R.edx = (R.m.u32(((R.edi + 0x11) | 0) >>> 0)) | 0; // 4a0af5: mov edx, dword ptr [edi + 0x11]
        R.m.w32(((R.ebx + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 4a0af8: mov dword ptr [ebx + 0x11], edx
        R.eax = (R.m.u32(((R.edi + 0x15) | 0) >>> 0)) | 0; // 4a0afb: mov eax, dword ptr [edi + 0x15]
        R.m.w32(((R.ebx + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 4a0afe: mov dword ptr [ebx + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0b01: mov cl, byte ptr [edi + 0x19]
        R.m.w8(((R.ebx + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0b04: mov byte ptr [ebx + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0b07: mov dl, byte ptr [edi + 0x1a]
        R.m.w8(((R.ebx + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0b0a: mov byte ptr [ebx + 0x1a], dl
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 4a0b0d: mov eax, dword ptr [edi + 0x1b]
        R.m.w32(((R.ebx + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 4a0b10: mov dword ptr [ebx + 0x1b], eax
        pc = 0x4a0b13; continue;
      case 0x4a0b13:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 4a0b13: mov dword ptr [esp + 0x14], 0
        pc = 0x4a0b1b; continue;
      case 0x4a0b1b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a0b1b: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 4a0b1f: mov edx, dword ptr [esp + 0x48]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a0b23: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4a0b25: lea ecx, [eax + eax*8]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 4a0b28: lea eax, [edx + ecx*8]
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a0b2b: mov ecx, dword ptr [esp + 0x464]
        R.ebx = (((R.eax + R.ecx + 0x190) | 0)) | 0; // 4a0b32: lea ebx, [eax + ecx + 0x190]
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x190) | 0) >>> 0)) | 0; // 4a0b39: mov eax, dword ptr [eax + ecx + 0x190]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a0b40: cmp eax, -1
        if (R.zf) { pc = 0x4a1975; continue; } // 4a0b43: je 0x4a1975
        pc = 0x4a0b49; continue;
      case 0x4a0b49:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4a0b49: mov ecx, dword ptr [ebx + 4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4a0b4c: cmp ecx, -1
        if (R.zf) { pc = 0x4a1975; continue; } // 4a0b4f: je 0x4a1975
        pc = 0x4a0b55; continue;
      case 0x4a0b55:
        R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0xa, 32); // 4a0b55: cmp dword ptr [esp + 0x14], 0xa
        if (R.cLE) { pc = 0x4a0b66; continue; } // 4a0b5a: jle 0x4a0b66
        pc = 0x4a0b5c; continue;
      case 0x4a0b5c:
        R.sub(R.m.u8(((R.ebx + 0x32) | 0) >>> 0), 0xff, 8); // 4a0b5c: cmp byte ptr [ebx + 0x32], 0xff
        if (R.zf) { pc = 0x4a1975; continue; } // 4a0b60: je 0x4a1975
        pc = 0x4a0b66; continue;
      case 0x4a0b66:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4a0b66: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4a0b69: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4a0b6c: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4a0b72: lea eax, [eax + eax*4]
        R.ebp = (((R.edx + R.eax * 2) | 0)) | 0; // 4a0b75: lea ebp, [edx + eax*2]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 4a0b78: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a0b7f: sub eax, ecx
        R.ecx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 4a0b81: mov ecx, dword ptr [0xae23c4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4a0b87: test ebp, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4a0b89: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 4a0b8c: mov dword ptr [esp + 0x38], ebp
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 4a0b90: lea edx, [ecx + eax*2]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 4a0b93: mov dword ptr [esp + 0x44], edx
        if (R.zf) { pc = 0x4a0baa; continue; } // 4a0b97: je 0x4a0baa
        pc = 0x4a0b99; continue;
      case 0x4a0b99:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0b99: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4a0b9c: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a0ba2: cmp eax, ecx
        if (!R.cL) { pc = 0x4a1975; continue; } // 4a0ba4: jge 0x4a1975
        pc = 0x4a0baa; continue;
      case 0x4a0baa:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 4a0baa: mov ecx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 4a0bae: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4a0baf: mov ecx, esi
        R.call(0x4a4a30, { n: 1, thisEcx: true, calleeClean: true }); // 4a0bb1: call 0x4a4a30
        R.edi = ((R.eax >>> 0)) | 0; // 4a0bb6: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4a0bb8: test edi, edi
        if (!R.zf) { pc = 0x4a0bce; continue; } // 4a0bba: jne 0x4a0bce
        pc = 0x4a0bbc; continue;
      case 0x4a0bbc:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0bbc: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 4a0bbf: mov eax, dword ptr [esp + 0x44]
        R.push((R.edx >>> 0)); // 4a0bc3: push edx
        R.push((R.eax >>> 0)); // 4a0bc4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a0bc5: mov ecx, esi
        R.call(0x4ad030, { n: 2, thisEcx: true, calleeClean: true }); // 4a0bc7: call 0x4ad030
        R.edi = ((R.eax >>> 0)) | 0; // 4a0bcc: mov edi, eax
        pc = 0x4a0bce; continue;
      case 0x4a0bce:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a0bce: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 4a0bd2: mov eax, dword ptr [esp + 0x460]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a0bd9: mov edx, dword ptr [ecx]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4a0bdb: mov dword ptr [edi + 8], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0bde: mov cl, byte ptr [eax + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a0be1: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.edi + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0be5: mov byte ptr [edi + 0x1c], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0be8: mov cl, byte ptr [edi + 0xc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4a0beb: inc cl
        R.sub((R.eax >>> 0), 0xa, 32); // 4a0bed: cmp eax, 0xa
        R.m.w8(((R.edi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0bf0: mov byte ptr [edi + 0xc], cl
        if (R.cLE) { pc = 0x4a0bf8; continue; } // 4a0bf3: jle 0x4a0bf8
        pc = 0x4a0bf5; continue;
      case 0x4a0bf5:
        R.m.w8(((R.edi + 0xd) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0xd) | 0) >>> 0), 1, 8)); // 4a0bf5: inc byte ptr [edi + 0xd]
        pc = 0x4a0bf8; continue;
      case 0x4a0bf8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0bf8: mov al, byte ptr [ebx + 0x21]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a0bfb: test al, al
        if (R.zf) { pc = 0x4a0eac; continue; } // 4a0bfd: je 0x4a0eac
        pc = 0x4a0c03; continue;
      case 0x4a0c03:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c03: mov cl, byte ptr [edi + 0xe]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a0c06: add cl, al
        R.m.w8(((R.edi + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0c08: mov byte ptr [edi + 0xe], cl
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0c0b: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a0c11: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a0c17: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a0c1a: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a0c1b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0c20: test eax, eax
        if (!R.zf) { pc = 0x4a0d66; continue; } // 4a0c22: jne 0x4a0d66
        pc = 0x4a0c28; continue;
      case 0x4a0c28:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c28: mov al, byte ptr [esi + 0x3a2]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0c2e: cmp al, 0xff
        if (R.zf) { pc = 0x4a0c42; continue; } // 4a0c30: je 0x4a0c42
        pc = 0x4a0c32; continue;
      case 0x4a0c32:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0c32: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c34: mov cl, byte ptr [edi + 0xe]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0c37: movsx edx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a0c3a: cmp ecx, edx
        if (R.cLE) { pc = 0x4a0d66; continue; } // 4a0c3c: jle 0x4a0d66
        pc = 0x4a0c42; continue;
      case 0x4a0c42:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a0c42: mov ebp, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c46: mov al, byte ptr [edi + 0xe]
        R.ecx = (((R.esi + 0x3a3) | 0)) | 0; // 4a0c49: lea ecx, [esi + 0x3a3]
        R.m.w8(((R.esi + 0x3a2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0c4f: mov byte ptr [esi + 0x3a2], al
        R.push((R.ecx >>> 0)); // 4a0c55: push ecx
        R.push((R.ebp >>> 0)); // 4a0c56: push ebp
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a0c57: call 0x7e4920
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a0c5c: mov edx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a0c60: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0c63: mov eax, dword ptr [edx]
        R.m.w16(((R.esi + 0x3bf) | 0) >>> 0, 0x0); // 4a0c65: mov word ptr [esi + 0x3bf], 0
        R.m.w32(((R.esi + 0x3bb) | 0) >>> 0, (R.eax >>> 0)); // 4a0c6e: mov dword ptr [esi + 0x3bb], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x139) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c74: mov al, byte ptr [esi + 0x139]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0c7a: cmp al, 0xff
        if (R.zf) { pc = 0x4a0c8e; continue; } // 4a0c7c: je 0x4a0c8e
        pc = 0x4a0c7e; continue;
      case 0x4a0c7e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0c7e: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0c80: mov cl, byte ptr [edi + 0xe]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0c83: movsx edx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a0c86: cmp ecx, edx
        if (R.cLE) { pc = 0x4a0d66; continue; } // 4a0c88: jle 0x4a0d66
        pc = 0x4a0c8e; continue;
      case 0x4a0c8e:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a0c8e: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a0ce5; continue; } // 4a0c96: jl 0x4a0ce5
        pc = 0x4a0c98; continue;
      case 0x4a0c98:
        R.eax = (R.m.u32(((R.esi + 0x146) | 0) >>> 0)) | 0; // 4a0c98: mov eax, dword ptr [esi + 0x146]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0c9e: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a0ca1: cmp eax, ecx
        if (!R.zf) { pc = 0x4a0cbc; continue; } // 4a0ca3: jne 0x4a0cbc
        pc = 0x4a0ca5; continue;
      case 0x4a0ca5:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0ca5: mov ecx, dword ptr [esi + 0x502]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a0cab: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x156) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0cad: mov ax, word ptr [esi + 0x156]
        R.edx = (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0cb4: movsx edx, word ptr [ecx + 0x40]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4a0cb8: cmp eax, edx
        if (R.zf) { pc = 0x4a0ce5; continue; } // 4a0cba: je 0x4a0ce5
        pc = 0x4a0cbc; continue;
      case 0x4a0cbc:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0cbc: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a0cc2: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a0cc5: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a0cc7: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a0cc8: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0ccd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0cd0: test eax, eax
        if (R.zf) { pc = 0x4a0ce5; continue; } // 4a0cd2: je 0x4a0ce5
        pc = 0x4a0cd4; continue;
      case 0x4a0cd4:
        R.eax = (0x1) | 0; // 4a0cd4: mov eax, 1
        R.m.w32(((R.esi + 0x542) | 0) >>> 0, (R.eax >>> 0)); // 4a0cd9: mov dword ptr [esi + 0x542], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0cdf: mov dword ptr [esi + 0x562], eax
        pc = 0x4a0ce5; continue;
      case 0x4a0ce5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0ce5: mov cl, byte ptr [esi + 0x3a2]
        R.m.w8(((R.esi + 0x139) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0ceb: mov byte ptr [esi + 0x139], cl
        R.edx = (R.m.u32(((R.esi + 0x3a3) | 0) >>> 0)) | 0; // 4a0cf1: mov edx, dword ptr [esi + 0x3a3]
        R.m.w32(((R.esi + 0x13a) | 0) >>> 0, (R.edx >>> 0)); // 4a0cf7: mov dword ptr [esi + 0x13a], edx
        R.eax = (R.m.u32(((R.esi + 0x3a7) | 0) >>> 0)) | 0; // 4a0cfd: mov eax, dword ptr [esi + 0x3a7]
        R.m.w32(((R.esi + 0x13e) | 0) >>> 0, (R.eax >>> 0)); // 4a0d03: mov dword ptr [esi + 0x13e], eax
        R.ecx = (R.m.u32(((R.esi + 0x3ab) | 0) >>> 0)) | 0; // 4a0d09: mov ecx, dword ptr [esi + 0x3ab]
        R.m.w32(((R.esi + 0x142) | 0) >>> 0, (R.ecx >>> 0)); // 4a0d0f: mov dword ptr [esi + 0x142], ecx
        R.edx = (R.m.u32(((R.esi + 0x3af) | 0) >>> 0)) | 0; // 4a0d15: mov edx, dword ptr [esi + 0x3af]
        R.eax = (((R.esi + 0x3b3) | 0)) | 0; // 4a0d1b: lea eax, [esi + 0x3b3]
        R.ecx = (((R.esp + 0xa8) | 0)) | 0; // 4a0d21: lea ecx, [esp + 0xa8]
        R.push((R.eax >>> 0)); // 4a0d28: push eax
        R.push((R.ecx >>> 0)); // 4a0d29: push ecx
        R.ecx = (((R.esi + 0x14a) | 0)) | 0; // 4a0d2a: lea ecx, [esi + 0x14a]
        R.m.w32(((R.esi + 0x146) | 0) >>> 0, (R.edx >>> 0)); // 4a0d30: mov dword ptr [esi + 0x146], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0d36: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x3bb) | 0) >>> 0)) | 0; // 4a0d3b: mov edx, dword ptr [esi + 0x3bb]
        R.m.w32(((R.esi + 0x152) | 0) >>> 0, (R.edx >>> 0)); // 4a0d41: mov dword ptr [esi + 0x152], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3bf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0d47: mov ax, word ptr [esi + 0x3bf]
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a0d4e: mov word ptr [esi + 0x156], ax
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0d55: mov ecx, dword ptr [esi + 0x502]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0d5b: mov dx, word ptr [ecx + 0x40]
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a0d5f: mov word ptr [esi + 0x156], dx
        pc = 0x4a0d66; continue;
      case 0x4a0d66:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0d66: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a0d6c: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a0d6f: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a0d70: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a0d76: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0d7b: test eax, eax
        if (!R.zf) { pc = 0x4a0eac; continue; } // 4a0d7d: jne 0x4a0eac
        pc = 0x4a0d83; continue;
      case 0x4a0d83:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0d83: mov al, byte ptr [esi + 0x3c1]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0d89: cmp al, 0xff
        if (R.zf) { pc = 0x4a0d9d; continue; } // 4a0d8b: je 0x4a0d9d
        pc = 0x4a0d8d; continue;
      case 0x4a0d8d:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0d8d: movsx edx, al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a0d90: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0d92: mov al, byte ptr [ebx + 0x21]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4a0d95: cmp eax, edx
        if (R.cLE) { pc = 0x4a0eac; continue; } // 4a0d97: jle 0x4a0eac
        pc = 0x4a0d9d; continue;
      case 0x4a0d9d:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a0d9d: mov eax, dword ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0da1: mov cl, byte ptr [ebx + 0x21]
        R.edx = (((R.esi + 0x3c2) | 0)) | 0; // 4a0da4: lea edx, [esi + 0x3c2]
        R.m.w8(((R.esi + 0x3c1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0daa: mov byte ptr [esi + 0x3c1], cl
        R.push((R.edx >>> 0)); // 4a0db0: push edx
        R.push((R.eax >>> 0)); // 4a0db1: push eax
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a0db2: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a0db7: add esp, 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4a0dba: lea ecx, [esp + 0x18]
        R.ebp = (((R.esi + 0x3da) | 0)) | 0; // 4a0dbe: lea ebp, [esi + 0x3da]
        R.edx = (((R.esp + 0xb8) | 0)) | 0; // 4a0dc4: lea edx, [esp + 0xb8]
        R.push((R.ecx >>> 0)); // 4a0dcb: push ecx
        R.push((R.edx >>> 0)); // 4a0dcc: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a0dcd: mov ecx, ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0dcf: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4a0dd4: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0dd8: mov cx, word ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0ddd: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4a0de2: mov dword ptr [ebp + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0de5: mov al, byte ptr [esp + 0x28]
        R.m.w16(((R.ebp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a0de9: mov word ptr [ebp + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 4a0ded: mov ecx, dword ptr [esp + 0x29]
        R.m.w16(((R.ebp + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a0df1: mov word ptr [ebp + 0xe], dx
        R.edx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 4a0df5: mov edx, dword ptr [esp + 0x2d]
        R.m.w8(((R.ebp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0df9: mov byte ptr [ebp + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0dfc: mov al, byte ptr [esp + 0x31]
        R.m.w32(((R.ebp + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4a0e00: mov dword ptr [ebp + 0x11], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0e03: mov cl, byte ptr [esp + 0x32]
        R.m.w32(((R.ebp + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4a0e07: mov dword ptr [ebp + 0x15], edx
        R.edx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 4a0e0a: mov edx, dword ptr [esp + 0x33]
        R.m.w8(((R.ebp + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0e0e: mov byte ptr [ebp + 0x19], al
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0e11: mov byte ptr [ebp + 0x1a], cl
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 4a0e14: mov dword ptr [ebp + 0x1b], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x158) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0e17: mov al, byte ptr [esi + 0x158]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0e1d: cmp al, 0xff
        if (R.zf) { pc = 0x4a0e2d; continue; } // 4a0e1f: je 0x4a0e2d
        pc = 0x4a0e21; continue;
      case 0x4a0e21:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0e21: movsx eax, al
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0e24: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x21) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0e26: mov cl, byte ptr [ebx + 0x21]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4a0e29: cmp ecx, eax
        if (R.cLE) { pc = 0x4a0eac; continue; } // 4a0e2b: jle 0x4a0eac
        pc = 0x4a0e2d; continue;
      case 0x4a0e2d:
        R.sub(R.m.u8(((R.ebx + 0x21) | 0) >>> 0), 0x5, 8); // 4a0e2d: cmp byte ptr [ebx + 0x21], 5
        if (R.cf) { pc = 0x4a0e44; continue; } // 4a0e31: jb 0x4a0e44
        pc = 0x4a0e33; continue;
      case 0x4a0e33:
        R.eax = (0x1) | 0; // 4a0e33: mov eax, 1
        R.m.w32(((R.esi + 0x546) | 0) >>> 0, (R.eax >>> 0)); // 4a0e38: mov dword ptr [esi + 0x546], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0e3e: mov dword ptr [esi + 0x562], eax
        pc = 0x4a0e44; continue;
      case 0x4a0e44:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3c1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0e44: mov dl, byte ptr [esi + 0x3c1]
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0e4a: mov byte ptr [esi + 0x158], dl
        R.eax = (R.m.u32(((R.esi + 0x3c2) | 0) >>> 0)) | 0; // 4a0e50: mov eax, dword ptr [esi + 0x3c2]
        R.m.w32(((R.esi + 0x159) | 0) >>> 0, (R.eax >>> 0)); // 4a0e56: mov dword ptr [esi + 0x159], eax
        R.ecx = (R.m.u32(((R.esi + 0x3c6) | 0) >>> 0)) | 0; // 4a0e5c: mov ecx, dword ptr [esi + 0x3c6]
        R.m.w32(((R.esi + 0x15d) | 0) >>> 0, (R.ecx >>> 0)); // 4a0e62: mov dword ptr [esi + 0x15d], ecx
        R.edx = (R.m.u32(((R.esi + 0x3ca) | 0) >>> 0)) | 0; // 4a0e68: mov edx, dword ptr [esi + 0x3ca]
        R.m.w32(((R.esi + 0x161) | 0) >>> 0, (R.edx >>> 0)); // 4a0e6e: mov dword ptr [esi + 0x161], edx
        R.eax = (R.m.u32(((R.esi + 0x3ce) | 0) >>> 0)) | 0; // 4a0e74: mov eax, dword ptr [esi + 0x3ce]
        R.ecx = (((R.esi + 0x3d2) | 0)) | 0; // 4a0e7a: lea ecx, [esi + 0x3d2]
        R.edx = (((R.esp + 0xc8) | 0)) | 0; // 4a0e80: lea edx, [esp + 0xc8]
        R.push((R.ecx >>> 0)); // 4a0e87: push ecx
        R.push((R.edx >>> 0)); // 4a0e88: push edx
        R.ecx = (((R.esi + 0x169) | 0)) | 0; // 4a0e89: lea ecx, [esi + 0x169]
        R.m.w32(((R.esi + 0x165) | 0) >>> 0, (R.eax >>> 0)); // 4a0e8f: mov dword ptr [esi + 0x165], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a0e95: call 0x417c10
        R.eax = (((R.esi + 0x3da) | 0)) | 0; // 4a0e9a: lea eax, [esi + 0x3da]
        R.ecx = (((R.esi + 0x171) | 0)) | 0; // 4a0ea0: lea ecx, [esi + 0x171]
        R.push((R.eax >>> 0)); // 4a0ea6: push eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a0ea7: call 0x448110
        pc = 0x4a0eac; continue;
      case 0x4a0eac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0eac: mov cl, byte ptr [ebx + 0x22]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0eaf: mov dl, byte ptr [edi + 0xf]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0eb2: mov al, byte ptr [edi + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a0eb5: add dl, cl
        R.m.w8(((R.edi + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0eb7: mov byte ptr [edi + 0xf], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0eba: mov dl, byte ptr [ebx + 0x23]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a0ebd: add al, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0ebf: mov dl, byte ptr [edi + 0x11]
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0ec2: mov byte ptr [edi + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0ec5: mov al, byte ptr [ebx + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a0ec8: add dl, al
        R.m.w8(((R.edi + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0eca: mov byte ptr [edi + 0x11], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0ecd: mov al, byte ptr [ebx + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a0ed0: test al, al
        if (R.zf) { pc = 0x4a103b; continue; } // 4a0ed2: je 0x4a103b
        pc = 0x4a0ed8; continue;
      case 0x4a0ed8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0ed8: mov cl, byte ptr [edi + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a0edb: add cl, al
        R.m.w8(((R.edi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a0edd: mov byte ptr [edi + 0x12], cl
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0ee0: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a0ee6: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a0ee9: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a0eef: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a0ef0: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0ef5: test eax, eax
        if (!R.zf) { pc = 0x4a103b; continue; } // 4a0ef7: jne 0x4a103b
        pc = 0x4a0efd; continue;
      case 0x4a0efd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0efd: mov al, byte ptr [esi + 0x3f9]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0f03: cmp al, 0xff
        if (R.zf) { pc = 0x4a0f17; continue; } // 4a0f05: je 0x4a0f17
        pc = 0x4a0f07; continue;
      case 0x4a0f07:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0f07: movsx eax, al
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0f0a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0f0c: mov cl, byte ptr [edi + 0x12]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4a0f0f: cmp ecx, eax
        if (R.cLE) { pc = 0x4a103b; continue; } // 4a0f11: jle 0x4a103b
        pc = 0x4a0f17; continue;
      case 0x4a0f17:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a0f17: mov ebp, dword ptr [esp + 0x38]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0f1b: mov dl, byte ptr [edi + 0x12]
        R.eax = (((R.esi + 0x3fa) | 0)) | 0; // 4a0f1e: lea eax, [esi + 0x3fa]
        R.m.w8(((R.esi + 0x3f9) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a0f24: mov byte ptr [esi + 0x3f9], dl
        R.push((R.eax >>> 0)); // 4a0f2a: push eax
        R.push((R.ebp >>> 0)); // 4a0f2b: push ebp
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a0f2c: call 0x7e4920
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a0f31: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a0f35: add esp, 8
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a0f38: mov edx, dword ptr [ecx]
        R.m.w16(((R.esi + 0x416) | 0) >>> 0, 0x0); // 4a0f3a: mov word ptr [esi + 0x416], 0
        R.m.w32(((R.esi + 0x412) | 0) >>> 0, (R.edx >>> 0)); // 4a0f43: mov dword ptr [esi + 0x412], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x190) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0f49: mov al, byte ptr [esi + 0x190]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a0f4f: cmp al, 0xff
        if (R.zf) { pc = 0x4a0f63; continue; } // 4a0f51: je 0x4a0f63
        pc = 0x4a0f53; continue;
      case 0x4a0f53:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a0f53: movsx eax, al
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a0f56: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0f58: mov cl, byte ptr [edi + 0x12]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4a0f5b: cmp ecx, eax
        if (R.cLE) { pc = 0x4a103b; continue; } // 4a0f5d: jle 0x4a103b
        pc = 0x4a0f63; continue;
      case 0x4a0f63:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a0f63: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a0fba; continue; } // 4a0f6b: jl 0x4a0fba
        pc = 0x4a0f6d; continue;
      case 0x4a0f6d:
        R.edx = (R.m.u32(((R.esi + 0x19d) | 0) >>> 0)) | 0; // 4a0f6d: mov edx, dword ptr [esi + 0x19d]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a0f73: mov eax, dword ptr [ebp]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4a0f76: cmp edx, eax
        if (!R.zf) { pc = 0x4a0f91; continue; } // 4a0f78: jne 0x4a0f91
        pc = 0x4a0f7a; continue;
      case 0x4a0f7a:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0f7a: mov eax, dword ptr [esi + 0x502]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a0f80: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1ad) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a0f82: mov dx, word ptr [esi + 0x1ad]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a0f89: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a0f8d: cmp edx, ecx
        if (R.zf) { pc = 0x4a0fba; continue; } // 4a0f8f: je 0x4a0fba
        pc = 0x4a0f91; continue;
      case 0x4a0f91:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a0f91: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a0f97: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a0f9a: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 4a0f9c: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a0f9d: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a0fa2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a0fa5: test eax, eax
        if (R.zf) { pc = 0x4a0fba; continue; } // 4a0fa7: je 0x4a0fba
        pc = 0x4a0fa9; continue;
      case 0x4a0fa9:
        R.eax = (0x1) | 0; // 4a0fa9: mov eax, 1
        R.m.w32(((R.esi + 0x54a) | 0) >>> 0, (R.eax >>> 0)); // 4a0fae: mov dword ptr [esi + 0x54a], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a0fb4: mov dword ptr [esi + 0x562], eax
        pc = 0x4a0fba; continue;
      case 0x4a0fba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a0fba: mov al, byte ptr [esi + 0x3f9]
        R.m.w8(((R.esi + 0x190) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a0fc0: mov byte ptr [esi + 0x190], al
        R.ecx = (R.m.u32(((R.esi + 0x3fa) | 0) >>> 0)) | 0; // 4a0fc6: mov ecx, dword ptr [esi + 0x3fa]
        R.m.w32(((R.esi + 0x191) | 0) >>> 0, (R.ecx >>> 0)); // 4a0fcc: mov dword ptr [esi + 0x191], ecx
        R.edx = (R.m.u32(((R.esi + 0x3fe) | 0) >>> 0)) | 0; // 4a0fd2: mov edx, dword ptr [esi + 0x3fe]
        R.m.w32(((R.esi + 0x195) | 0) >>> 0, (R.edx >>> 0)); // 4a0fd8: mov dword ptr [esi + 0x195], edx
        R.eax = (R.m.u32(((R.esi + 0x402) | 0) >>> 0)) | 0; // 4a0fde: mov eax, dword ptr [esi + 0x402]
        R.m.w32(((R.esi + 0x199) | 0) >>> 0, (R.eax >>> 0)); // 4a0fe4: mov dword ptr [esi + 0x199], eax
        R.ecx = (R.m.u32(((R.esi + 0x406) | 0) >>> 0)) | 0; // 4a0fea: mov ecx, dword ptr [esi + 0x406]
        R.edx = (((R.esi + 0x40a) | 0)) | 0; // 4a0ff0: lea edx, [esi + 0x40a]
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 4a0ff6: lea eax, [esp + 0xd8]
        R.m.w32(((R.esi + 0x19d) | 0) >>> 0, (R.ecx >>> 0)); // 4a0ffd: mov dword ptr [esi + 0x19d], ecx
        R.push((R.edx >>> 0)); // 4a1003: push edx
        R.push((R.eax >>> 0)); // 4a1004: push eax
        R.ecx = (((R.esi + 0x1a1) | 0)) | 0; // 4a1005: lea ecx, [esi + 0x1a1]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a100b: call 0x417c10
        R.ecx = (R.m.u32(((R.esi + 0x412) | 0) >>> 0)) | 0; // 4a1010: mov ecx, dword ptr [esi + 0x412]
        R.m.w32(((R.esi + 0x1a9) | 0) >>> 0, (R.ecx >>> 0)); // 4a1016: mov dword ptr [esi + 0x1a9], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x416) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a101c: mov dx, word ptr [esi + 0x416]
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a1023: mov word ptr [esi + 0x1ad], dx
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a102a: mov eax, dword ptr [esi + 0x502]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1030: mov cx, word ptr [eax + 0x40]
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a1034: mov word ptr [esi + 0x1ad], cx
        pc = 0x4a103b; continue;
      case 0x4a103b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a103b: mov cl, byte ptr [esp + 0x31]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4a103f: test cl, cl
        if (R.zf) { pc = 0x4a104f; continue; } // 4a1041: je 0x4a104f
        pc = 0x4a1043; continue;
      case 0x4a1043:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1043: mov al, byte ptr [edi + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a1046: add al, cl
        R.m.w8(((R.edi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a1048: mov byte ptr [edi + 0x13], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a104b: mov cl, byte ptr [esp + 0x31]
        pc = 0x4a104f; continue;
      case 0x4a104f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a104f: mov al, byte ptr [esp + 0x32]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a1053: test al, al
        if (R.zf) { pc = 0x4a1067; continue; } // 4a1055: je 0x4a1067
        pc = 0x4a1057; continue;
      case 0x4a1057:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1057: mov cl, byte ptr [edi + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a105a: add cl, al
        R.m.w8(((R.edi + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a105c: mov byte ptr [edi + 0x14], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a105f: mov al, byte ptr [esp + 0x32]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1063: mov cl, byte ptr [esp + 0x31]
        pc = 0x4a1067; continue;
      case 0x4a1067:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4a1067: cmp cl, al
        if (R.cLE) { pc = 0x4a1070; continue; } // 4a1069: jle 0x4a1070
        pc = 0x4a106b; continue;
      case 0x4a106b:
        R.m.w8(((R.edi + 0x15) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x15) | 0) >>> 0), 1, 8)); // 4a106b: inc byte ptr [edi + 0x15]
        pc = 0x4a1075; continue; // 4a106e: jmp 0x4a1075
      case 0x4a1070:
        if (!R.cL) { pc = 0x4a1075; continue; } // 4a1070: jge 0x4a1075
        pc = 0x4a1072; continue;
      case 0x4a1072:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x16) | 0) >>> 0), 1, 8)); // 4a1072: inc byte ptr [edi + 0x16]
        pc = 0x4a1075; continue;
      case 0x4a1075:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1075: mov al, byte ptr [ebx + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a1078: test al, al
        if (!R.zf) { pc = 0x4a1087; continue; } // 4a107a: jne 0x4a1087
        pc = 0x4a107c; continue;
      case 0x4a107c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a107c: mov cl, byte ptr [ebx + 0x2d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4a107f: test cl, cl
        if (R.zf) { pc = 0x4a1234; continue; } // 4a1081: je 0x4a1234
        pc = 0x4a1087; continue;
      case 0x4a1087:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1087: mov cl, byte ptr [edi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a108a: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a108c: mov al, byte ptr [edi + 0x18]
        R.m.w8(((R.edi + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a108f: mov byte ptr [edi + 0x17], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1092: mov dl, byte ptr [ebx + 0x2d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4a1095: add al, dl
        R.m.w8(((R.edi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a1097: mov byte ptr [edi + 0x18], al
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 4a109a: and eax, 0xff
        R.ebp = (((R.eax + R.eax * 2) | 0)) | 0; // 4a109f: lea ebp, [eax + eax*2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a10a2: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4a10a4: mov al, cl
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a10a6: mov ecx, dword ptr [esi + 0x502]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 4a10ac: add ebp, eax
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a10ae: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a10b1: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a10b7: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a10b8: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a10bd: test eax, eax
        if (!R.zf) { pc = 0x4a1234; continue; } // 4a10bf: jne 0x4a1234
        pc = 0x4a10c5; continue;
      case 0x4a10c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x45a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a10c5: mov cl, byte ptr [esi + 0x45a]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 4a10cb: cmp cl, 0xff
        if (R.zf) { pc = 0x4a10e7; continue; } // 4a10ce: je 0x4a10e7
        pc = 0x4a10d0; continue;
      case 0x4a10d0:
        R.eax = (((R.m.u8(((R.esi + 0x45b) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a10d0: movsx eax, byte ptr [esi + 0x45b]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a10d7: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 4a10da: lea eax, [eax + eax*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a10dd: add eax, ecx
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 4a10df: cmp ebp, eax
        if (R.cLE) { pc = 0x4a1234; continue; } // 4a10e1: jle 0x4a1234
        pc = 0x4a10e7; continue;
      case 0x4a10e7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a10e7: mov dl, byte ptr [edi + 0x17]
        R.ecx = (((R.esi + 0x45c) | 0)) | 0; // 4a10ea: lea ecx, [esi + 0x45c]
        R.m.w8(((R.esi + 0x45a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a10f0: mov byte ptr [esi + 0x45a], dl
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a10f6: mov edx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a10fa: mov al, byte ptr [edi + 0x18]
        R.push((R.ecx >>> 0)); // 4a10fd: push ecx
        R.push((R.edx >>> 0)); // 4a10fe: push edx
        R.m.w8(((R.esi + 0x45b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a10ff: mov byte ptr [esi + 0x45b], al
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a1105: call 0x7e4920
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a110a: mov eax, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a110e: add esp, 8
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a1111: mov ecx, dword ptr [eax]
        R.m.w16(((R.esi + 0x478) | 0) >>> 0, 0x0); // 4a1113: mov word ptr [esi + 0x478], 0
        R.m.w32(((R.esi + 0x474) | 0) >>> 0, (R.ecx >>> 0)); // 4a111c: mov dword ptr [esi + 0x474], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1f1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1122: mov al, byte ptr [esi + 0x1f1]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a1128: cmp al, 0xff
        if (R.zf) { pc = 0x4a1143; continue; } // 4a112a: je 0x4a1143
        pc = 0x4a112c; continue;
      case 0x4a112c:
        R.ecx = (((R.m.u8(((R.esi + 0x1f2) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a112c: movsx ecx, byte ptr [esi + 0x1f2]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a1133: movsx eax, al
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4a1136: lea edx, [ecx + ecx*2]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a1139: add edx, eax
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 4a113b: cmp ebp, edx
        if (R.cLE) { pc = 0x4a1234; continue; } // 4a113d: jle 0x4a1234
        pc = 0x4a1143; continue;
      case 0x4a1143:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a1143: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a11a7; continue; } // 4a114b: jl 0x4a11a7
        pc = 0x4a114d; continue;
      case 0x4a114d:
        R.sub(R.m.u8(((R.edi + 0x17) | 0) >>> 0), 0x2, 8); // 4a114d: cmp byte ptr [edi + 0x17], 2
        if (R.cf) { pc = 0x4a11a7; continue; } // 4a1151: jb 0x4a11a7
        pc = 0x4a1153; continue;
      case 0x4a1153:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x2, 8); // 4a1153: cmp byte ptr [edi + 0x18], 2
        if (R.cf) { pc = 0x4a11a7; continue; } // 4a1157: jb 0x4a11a7
        pc = 0x4a1159; continue;
      case 0x4a1159:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a1159: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esi + 0x1ff) | 0) >>> 0)) | 0; // 4a115d: mov ecx, dword ptr [esi + 0x1ff]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 4a1163: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x4a117e; continue; } // 4a1165: jne 0x4a117e
        pc = 0x4a1167; continue;
      case 0x4a1167:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1167: mov eax, dword ptr [esi + 0x502]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a116d: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x20f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a116f: mov dx, word ptr [esi + 0x20f]
        R.ecx = (((R.m.u16(((R.eax + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a1176: movsx ecx, word ptr [eax + 0x40]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4a117a: cmp edx, ecx
        if (R.zf) { pc = 0x4a11a7; continue; } // 4a117c: je 0x4a11a7
        pc = 0x4a117e; continue;
      case 0x4a117e:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a117e: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a1184: mov ecx, dword ptr [eax + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4a1187: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 4a1189: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a118a: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a118f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1192: test eax, eax
        if (R.zf) { pc = 0x4a11a7; continue; } // 4a1194: je 0x4a11a7
        pc = 0x4a1196; continue;
      case 0x4a1196:
        R.eax = (0x1) | 0; // 4a1196: mov eax, 1
        R.m.w32(((R.esi + 0x556) | 0) >>> 0, (R.eax >>> 0)); // 4a119b: mov dword ptr [esi + 0x556], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a11a1: mov dword ptr [esi + 0x562], eax
        pc = 0x4a11a7; continue;
      case 0x4a11a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x45a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a11a7: mov al, byte ptr [esi + 0x45a]
        R.m.w8(((R.esi + 0x1f1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a11ad: mov byte ptr [esi + 0x1f1], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x45b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a11b3: mov cl, byte ptr [esi + 0x45b]
        R.m.w8(((R.esi + 0x1f2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a11b9: mov byte ptr [esi + 0x1f2], cl
        R.edx = (R.m.u32(((R.esi + 0x45c) | 0) >>> 0)) | 0; // 4a11bf: mov edx, dword ptr [esi + 0x45c]
        R.m.w32(((R.esi + 0x1f3) | 0) >>> 0, (R.edx >>> 0)); // 4a11c5: mov dword ptr [esi + 0x1f3], edx
        R.eax = (R.m.u32(((R.esi + 0x460) | 0) >>> 0)) | 0; // 4a11cb: mov eax, dword ptr [esi + 0x460]
        R.m.w32(((R.esi + 0x1f7) | 0) >>> 0, (R.eax >>> 0)); // 4a11d1: mov dword ptr [esi + 0x1f7], eax
        R.ecx = (R.m.u32(((R.esi + 0x464) | 0) >>> 0)) | 0; // 4a11d7: mov ecx, dword ptr [esi + 0x464]
        R.m.w32(((R.esi + 0x1fb) | 0) >>> 0, (R.ecx >>> 0)); // 4a11dd: mov dword ptr [esi + 0x1fb], ecx
        R.edx = (R.m.u32(((R.esi + 0x468) | 0) >>> 0)) | 0; // 4a11e3: mov edx, dword ptr [esi + 0x468]
        R.eax = (((R.esi + 0x46c) | 0)) | 0; // 4a11e9: lea eax, [esi + 0x46c]
        R.ecx = (((R.esp + 0xe8) | 0)) | 0; // 4a11ef: lea ecx, [esp + 0xe8]
        R.push((R.eax >>> 0)); // 4a11f6: push eax
        R.push((R.ecx >>> 0)); // 4a11f7: push ecx
        R.ecx = (((R.esi + 0x203) | 0)) | 0; // 4a11f8: lea ecx, [esi + 0x203]
        R.m.w32(((R.esi + 0x1ff) | 0) >>> 0, (R.edx >>> 0)); // 4a11fe: mov dword ptr [esi + 0x1ff], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1204: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x474) | 0) >>> 0)) | 0; // 4a1209: mov edx, dword ptr [esi + 0x474]
        R.m.w32(((R.esi + 0x20b) | 0) >>> 0, (R.edx >>> 0)); // 4a120f: mov dword ptr [esi + 0x20b], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x478) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1215: mov ax, word ptr [esi + 0x478]
        R.m.w16(((R.esi + 0x20f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a121c: mov word ptr [esi + 0x20f], ax
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1223: mov ecx, dword ptr [esi + 0x502]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1229: mov dx, word ptr [ecx + 0x40]
        R.m.w16(((R.esi + 0x20f) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a122d: mov word ptr [esi + 0x20f], dx
        pc = 0x4a1234; continue;
      case 0x4a1234:
        R.ebp = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a1234: mov ebp, dword ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4a123b: mov eax, dword ptr [ebx + 4]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x3c) | 0) >>> 0), 32); // 4a123e: cmp eax, dword ptr [ebp + 0x3c]
        if (!R.zf) { pc = 0x4a13b1; continue; } // 4a1241: jne 0x4a13b1
        pc = 0x4a1247; continue;
      case 0x4a1247:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1247: mov cl, byte ptr [edi + 0x19]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4a124a: inc cl
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a124c: mov byte ptr [edi + 0x19], cl
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a124f: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a1255: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a1258: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a125e: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a125f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1264: test eax, eax
        if (!R.zf) { pc = 0x4a13b1; continue; } // 4a1266: jne 0x4a13b1
        pc = 0x4a126c; continue;
      case 0x4a126c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a126c: mov al, byte ptr [esi + 0x43b]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a1272: cmp al, 0xff
        if (R.zf) { pc = 0x4a1286; continue; } // 4a1274: je 0x4a1286
        pc = 0x4a1276; continue;
      case 0x4a1276:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a1276: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1278: mov cl, byte ptr [edi + 0x19]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a127b: movsx edx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a127e: cmp ecx, edx
        if (R.cLE) { pc = 0x4a13b1; continue; } // 4a1280: jle 0x4a13b1
        pc = 0x4a1286; continue;
      case 0x4a1286:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a1286: mov ebp, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a128a: mov al, byte ptr [edi + 0x19]
        R.ecx = (((R.esi + 0x43c) | 0)) | 0; // 4a128d: lea ecx, [esi + 0x43c]
        R.m.w8(((R.esi + 0x43b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a1293: mov byte ptr [esi + 0x43b], al
        R.push((R.ecx >>> 0)); // 4a1299: push ecx
        R.push((R.ebp >>> 0)); // 4a129a: push ebp
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a129b: call 0x7e4920
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a12a0: mov edx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a12a4: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a12a7: mov eax, dword ptr [edx]
        R.m.w16(((R.esi + 0x458) | 0) >>> 0, 0x0); // 4a12a9: mov word ptr [esi + 0x458], 0
        R.m.w32(((R.esi + 0x454) | 0) >>> 0, (R.eax >>> 0)); // 4a12b2: mov dword ptr [esi + 0x454], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a12b8: mov al, byte ptr [esi + 0x1d2]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a12be: cmp al, 0xff
        if (R.zf) { pc = 0x4a12d2; continue; } // 4a12c0: je 0x4a12d2
        pc = 0x4a12c2; continue;
      case 0x4a12c2:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a12c2: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a12c4: mov cl, byte ptr [edi + 0x19]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a12c7: movsx edx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4a12ca: cmp ecx, edx
        if (R.cLE) { pc = 0x4a13aa; continue; } // 4a12cc: jle 0x4a13aa
        pc = 0x4a12d2; continue;
      case 0x4a12d2:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a12d2: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a1329; continue; } // 4a12da: jl 0x4a1329
        pc = 0x4a12dc; continue;
      case 0x4a12dc:
        R.eax = (R.m.u32(((R.esi + 0x1df) | 0) >>> 0)) | 0; // 4a12dc: mov eax, dword ptr [esi + 0x1df]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a12e2: mov ecx, dword ptr [ebp]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a12e5: cmp eax, ecx
        if (!R.zf) { pc = 0x4a1300; continue; } // 4a12e7: jne 0x4a1300
        pc = 0x4a12e9; continue;
      case 0x4a12e9:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a12e9: mov ecx, dword ptr [esi + 0x502]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a12ef: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1ef) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a12f1: mov ax, word ptr [esi + 0x1ef]
        R.edx = (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a12f8: movsx edx, word ptr [ecx + 0x40]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4a12fc: cmp eax, edx
        if (R.zf) { pc = 0x4a1329; continue; } // 4a12fe: je 0x4a1329
        pc = 0x4a1300; continue;
      case 0x4a1300:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1300: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a1306: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a1309: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a130b: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a130c: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1311: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1314: test eax, eax
        if (R.zf) { pc = 0x4a1329; continue; } // 4a1316: je 0x4a1329
        pc = 0x4a1318; continue;
      case 0x4a1318:
        R.eax = (0x1) | 0; // 4a1318: mov eax, 1
        R.m.w32(((R.esi + 0x552) | 0) >>> 0, (R.eax >>> 0)); // 4a131d: mov dword ptr [esi + 0x552], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a1323: mov dword ptr [esi + 0x562], eax
        pc = 0x4a1329; continue;
      case 0x4a1329:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1329: mov cl, byte ptr [esi + 0x43b]
        R.m.w8(((R.esi + 0x1d2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a132f: mov byte ptr [esi + 0x1d2], cl
        R.edx = (R.m.u32(((R.esi + 0x43c) | 0) >>> 0)) | 0; // 4a1335: mov edx, dword ptr [esi + 0x43c]
        R.m.w32(((R.esi + 0x1d3) | 0) >>> 0, (R.edx >>> 0)); // 4a133b: mov dword ptr [esi + 0x1d3], edx
        R.eax = (R.m.u32(((R.esi + 0x440) | 0) >>> 0)) | 0; // 4a1341: mov eax, dword ptr [esi + 0x440]
        R.m.w32(((R.esi + 0x1d7) | 0) >>> 0, (R.eax >>> 0)); // 4a1347: mov dword ptr [esi + 0x1d7], eax
        R.ecx = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 4a134d: mov ecx, dword ptr [esi + 0x444]
        R.m.w32(((R.esi + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 4a1353: mov dword ptr [esi + 0x1db], ecx
        R.edx = (R.m.u32(((R.esi + 0x448) | 0) >>> 0)) | 0; // 4a1359: mov edx, dword ptr [esi + 0x448]
        R.eax = (((R.esi + 0x44c) | 0)) | 0; // 4a135f: lea eax, [esi + 0x44c]
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 4a1365: lea ecx, [esp + 0xf8]
        R.push((R.eax >>> 0)); // 4a136c: push eax
        R.push((R.ecx >>> 0)); // 4a136d: push ecx
        R.ecx = (((R.esi + 0x1e3) | 0)) | 0; // 4a136e: lea ecx, [esi + 0x1e3]
        R.m.w32(((R.esi + 0x1df) | 0) >>> 0, (R.edx >>> 0)); // 4a1374: mov dword ptr [esi + 0x1df], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a137a: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x454) | 0) >>> 0)) | 0; // 4a137f: mov edx, dword ptr [esi + 0x454]
        R.m.w32(((R.esi + 0x1eb) | 0) >>> 0, (R.edx >>> 0)); // 4a1385: mov dword ptr [esi + 0x1eb], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x458) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a138b: mov ax, word ptr [esi + 0x458]
        R.m.w16(((R.esi + 0x1ef) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a1392: mov word ptr [esi + 0x1ef], ax
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1399: mov ecx, dword ptr [esi + 0x502]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a139f: mov dx, word ptr [ecx + 0x40]
        R.m.w16(((R.esi + 0x1ef) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a13a3: mov word ptr [esi + 0x1ef], dx
        pc = 0x4a13aa; continue;
      case 0x4a13aa:
        R.ebp = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a13aa: mov ebp, dword ptr [esp + 0x464]
        pc = 0x4a13b1; continue;
      case 0x4a13b1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ebx + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13b1: movzx ax, byte ptr [ebx + 0x35]
        R.m.w16(((R.edi + 0x1a) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 4a13b6: add word ptr [edi + 0x1a], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a13ba: mov al, byte ptr [ebp + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a13bd: test al, al
        if (!R.zf) { pc = 0x4a145b; continue; } // 4a13bf: jne 0x4a145b
        pc = 0x4a13c5; continue;
      case 0x4a13c5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13c5: movzx cx, byte ptr [ebx + 0x3e]
        R.m.w16(((R.edi + 0x1d) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x1d) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 4a13ca: add word ptr [edi + 0x1d], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ebx + 0x3f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13ce: movzx dx, byte ptr [ebx + 0x3f]
        R.m.w16(((R.edi + 0x1f) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x1f) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 4a13d3: add word ptr [edi + 0x1f], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ebx + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13d7: movzx ax, byte ptr [ebx + 0x42]
        R.m.w16(((R.edi + 0x21) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x21) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 4a13dc: add word ptr [edi + 0x21], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13e0: movzx cx, byte ptr [ebx + 0x28]
        R.m.w16(((R.edi + 0x23) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x23) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 4a13e5: add word ptr [edi + 0x23], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ebx + 0x25) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13e9: movzx dx, byte ptr [ebx + 0x25]
        R.m.w16(((R.edi + 0x25) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x25) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 4a13ee: add word ptr [edi + 0x25], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.ebx + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a13f2: movzx ax, byte ptr [ebx + 0x26]
        R.m.w16(((R.edi + 0x27) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x27) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 4a13f7: add word ptr [edi + 0x27], ax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a13fb: mov eax, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), 0xb, 32); // 4a13ff: cmp eax, 0xb
        if (!R.cL) { pc = 0x4a142b; continue; } // 4a1402: jge 0x4a142b
        pc = 0x4a1404; continue;
      case 0x4a1404:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1404: mov al, byte ptr [ebx + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a1407: cmp al, 0xff
        if (R.cLE) { pc = 0x4a1410; continue; } // 4a1409: jle 0x4a1410
        pc = 0x4a140b; continue;
      case 0x4a140b:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a140b: movsx ecx, al
        pc = 0x4a1453; continue; // 4a140e: jmp 0x4a1453
      case 0x4a1410:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1410: mov bl, byte ptr [ebx + 0x30]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 4a1413: cmp bl, 0xff
        if (R.cLE) { pc = 0x4a1422; continue; } // 4a1416: jle 0x4a1422
        pc = 0x4a1418; continue;
      case 0x4a1418:
        R.eax = (R.m.u32(((R.edi + 0x29) | 0) >>> 0)) | 0; // 4a1418: mov eax, dword ptr [edi + 0x29]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a141b: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4a141e: add eax, edx
        pc = 0x4a1458; continue; // 4a1420: jmp 0x4a1458
      case 0x4a1422:
        R.eax = (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a1422: movsx eax, word ptr [ebp + 0x4d]
        R.m.w32(((R.edi + 0x29) | 0) >>> 0, R.add(R.m.u32(((R.edi + 0x29) | 0) >>> 0), (R.eax >>> 0), 32)); // 4a1426: add dword ptr [edi + 0x29], eax
        pc = 0x4a145b; continue; // 4a1429: jmp 0x4a145b
      case 0x4a142b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a142b: mov al, byte ptr [ebx + 0x32]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 4a142e: cmp al, 0xff
        if (R.zf) { pc = 0x4a145b; continue; } // 4a1430: je 0x4a145b
        pc = 0x4a1432; continue;
      case 0x4a1432:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1432: mov cl, byte ptr [ebx + 0x34]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 4a1435: cmp cl, 0xff
        if (R.cLE) { pc = 0x4a143f; continue; } // 4a1438: jle 0x4a143f
        pc = 0x4a143a; continue;
      case 0x4a143a:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a143a: movsx ecx, cl
        pc = 0x4a144e; continue; // 4a143d: jmp 0x4a144e
      case 0x4a143f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a143f: mov bl, byte ptr [ebx + 0x30]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 4a1442: cmp bl, 0xff
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a1445: movsx ecx, bl
        if (!R.cLE) { pc = 0x4a144e; continue; } // 4a1448: jg 0x4a144e
        pc = 0x4a144a; continue;
      case 0x4a144a:
        R.ecx = (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) << 16 >> 16)) | 0; // 4a144a: movsx ecx, word ptr [ebp + 0x4d]
        pc = 0x4a144e; continue;
      case 0x4a144e:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4a144e: movsx edx, al
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 4a1451: sub ecx, edx
        pc = 0x4a1453; continue;
      case 0x4a1453:
        R.eax = (R.m.u32(((R.edi + 0x29) | 0) >>> 0)) | 0; // 4a1453: mov eax, dword ptr [edi + 0x29]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a1456: add eax, ecx
        pc = 0x4a1458; continue;
      case 0x4a1458:
        R.m.w32(((R.edi + 0x29) | 0) >>> 0, (R.eax >>> 0)); // 4a1458: mov dword ptr [edi + 0x29], eax
        pc = 0x4a145b; continue;
      case 0x4a145b:
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a145b: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a1461: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a1464: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a1465: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a146b: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1470: test eax, eax
        if (!R.zf) { pc = 0x4a16c7; continue; } // 4a1472: jne 0x4a16c7
        pc = 0x4a1478; continue;
      case 0x4a1478:
        R.sub(R.m.u32(((R.esi + 0x4a2) | 0) >>> 0), 0xffffffff, 32); // 4a1478: cmp dword ptr [esi + 0x4a2], -1
        if (R.zf) { pc = 0x4a150e; continue; } // 4a147f: je 0x4a150e
        pc = 0x4a1485; continue;
      case 0x4a1485:
        R.edx = (R.m.u32(((R.esi + 0x47e) | 0) >>> 0)) | 0; // 4a1485: mov edx, dword ptr [esi + 0x47e]
        R.eax = (R.m.u32(((R.esi + 0x47a) | 0) >>> 0)) | 0; // 4a148b: mov eax, dword ptr [esi + 0x47a]
        R.push((R.edx >>> 0)); // 4a1491: push edx
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4a1492: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 4a1499: push eax
        R.push((R.ecx >>> 0)); // 4a149a: push ecx
        R.ecx = (((R.esi + 0x49a) | 0)) | 0; // 4a149b: lea ecx, [esi + 0x49a]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a14a1: call 0x54cc30
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a14a6: mov edi, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a14a8: mov edx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a14ab: mov eax, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edx >>> 0)); // 4a14af: mov dword ptr [esp + 0x74], edx
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x1); // 4a14b3: mov byte ptr [esp + 0x458], 1
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.edi >>> 0)); // 4a14bb: mov dword ptr [esp + 0x70], edi
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 4a14bf: mov ecx, dword ptr [eax + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 4a14c2: mov edx, dword ptr [eax + 0x10]
        R.push((R.ecx >>> 0)); // 4a14c5: push ecx
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 4a14c6: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 4a14cd: push edx
        R.push((R.eax >>> 0)); // 4a14ce: push eax
        R.ecx = (0xae2c90) | 0; // 4a14cf: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a14d4: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a14d9: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a14dd: mov dx, word ptr [esp + 0x72]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4a14e2: cmp dx, cx
        if (R.cBE) { pc = 0x4a14ee; continue; } // 4a14e5: jbe 0x4a14ee
        pc = 0x4a14e7; continue;
      case 0x4a14e7:
        R.eax = (0x1) | 0; // 4a14e7: mov eax, 1
        pc = 0x4a14fe; continue; // 4a14ec: jmp 0x4a14fe
      case 0x4a14ee:
        if (!R.cf) { pc = 0x4a14f4; continue; } // 4a14ee: jae 0x4a14f4
        pc = 0x4a14f0; continue;
      case 0x4a14f0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a14f0: xor eax, eax
        pc = 0x4a14fe; continue; // 4a14f2: jmp 0x4a14fe
      case 0x4a14f4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a14f4: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4a14f6: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4a14f9: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4a14fc: mov eax, ecx
        pc = 0x4a14fe; continue;
      case 0x4a14fe:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a14fe: test eax, eax
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x0); // 4a1500: mov byte ptr [esp + 0x458], 0
        if (R.zf) { pc = 0x4a16c7; continue; } // 4a1508: je 0x4a16c7
        pc = 0x4a150e; continue;
      case 0x4a150e:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a150e: mov edi, dword ptr [esp + 0x38]
        R.ebx = (((R.esi + 0x47a) | 0)) | 0; // 4a1512: lea ebx, [esi + 0x47a]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4a1518: lea edx, [esp + 0x128]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4a151f: mov ecx, ebx
        R.ebp = (((R.edi + 0x10) | 0)) | 0; // 4a1521: lea ebp, [edi + 0x10]
        R.push((R.ebp >>> 0)); // 4a1524: push ebp
        R.push((R.edx >>> 0)); // 4a1525: push edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1526: call 0x417c10
        R.eax = (((R.esi + 0x482) | 0)) | 0; // 4a152b: lea eax, [esi + 0x482]
        R.push((R.eax >>> 0)); // 4a1531: push eax
        R.push((R.edi >>> 0)); // 4a1532: push edi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a1533: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a1538: add esp, 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4a153b: lea ecx, [esp + 0x18]
        R.edi = (((R.esi + 0x49a) | 0)) | 0; // 4a153f: lea edi, [esi + 0x49a]
        R.edx = (((R.esp + 0x138) | 0)) | 0; // 4a1545: lea edx, [esp + 0x138]
        R.push((R.ecx >>> 0)); // 4a154c: push ecx
        R.push((R.edx >>> 0)); // 4a154d: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 4a154e: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1550: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4a1555: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1559: mov cx, word ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a155e: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4a1563: mov dword ptr [edi + 8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1566: mov al, byte ptr [esp + 0x28]
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a156a: mov word ptr [edi + 0xc], cx
        R.ecx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 4a156e: mov ecx, dword ptr [esp + 0x29]
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a1572: mov word ptr [edi + 0xe], dx
        R.edx = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 4a1576: mov edx, dword ptr [esp + 0x2d]
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a157a: mov byte ptr [edi + 0x10], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a157d: mov al, byte ptr [esp + 0x31]
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 4a1581: mov dword ptr [edi + 0x11], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1584: mov cl, byte ptr [esp + 0x32]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 4a1588: mov dword ptr [edi + 0x15], edx
        R.edx = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 4a158b: mov edx, dword ptr [esp + 0x33]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a158f: mov byte ptr [edi + 0x19], al
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a1592: mov byte ptr [edi + 0x1a], cl
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.edx >>> 0)); // 4a1595: mov dword ptr [edi + 0x1b], edx
        R.sub(R.m.u32(((R.esi + 0x239) | 0) >>> 0), 0xffffffff, 32); // 4a1598: cmp dword ptr [esi + 0x239], -1
        if (R.zf) { pc = 0x4a162a; continue; } // 4a159f: je 0x4a162a
        pc = 0x4a15a5; continue;
      case 0x4a15a5:
        R.eax = (R.m.u32(((R.esi + 0x215) | 0) >>> 0)) | 0; // 4a15a5: mov eax, dword ptr [esi + 0x215]
        R.ecx = (R.m.u32(((R.esi + 0x211) | 0) >>> 0)) | 0; // 4a15ab: mov ecx, dword ptr [esi + 0x211]
        R.push((R.eax >>> 0)); // 4a15b1: push eax
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 4a15b2: lea edx, [esp + 0x14c]
        R.push((R.ecx >>> 0)); // 4a15b9: push ecx
        R.push((R.edx >>> 0)); // 4a15ba: push edx
        R.ecx = (((R.esi + 0x231) | 0)) | 0; // 4a15bb: lea ecx, [esi + 0x231]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a15c1: call 0x54cc30
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a15c6: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a15c8: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4a15cb: mov ecx, dword ptr [ebp + 4]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a15ce: mov edx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 4a15d1: mov dword ptr [esp + 0x5c], eax
        R.push((R.ecx >>> 0)); // 4a15d5: push ecx
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 4a15d6: lea eax, [esp + 0x15c]
        R.push((R.edx >>> 0)); // 4a15dd: push edx
        R.push((R.eax >>> 0)); // 4a15de: push eax
        R.ecx = (0xae2c90) | 0; // 4a15df: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x464) | 0) >>> 0, 0x2); // 4a15e4: mov byte ptr [esp + 0x464], 2
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 4a15ec: mov dword ptr [esp + 0x64], edi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a15f0: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a15f5: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a15f9: mov dx, word ptr [esp + 0x5a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4a15fe: cmp dx, cx
        if (R.cBE) { pc = 0x4a160a; continue; } // 4a1601: jbe 0x4a160a
        pc = 0x4a1603; continue;
      case 0x4a1603:
        R.eax = (0x1) | 0; // 4a1603: mov eax, 1
        pc = 0x4a161a; continue; // 4a1608: jmp 0x4a161a
      case 0x4a160a:
        if (!R.cf) { pc = 0x4a1610; continue; } // 4a160a: jae 0x4a1610
        pc = 0x4a160c; continue;
      case 0x4a160c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a160c: xor eax, eax
        pc = 0x4a161a; continue; // 4a160e: jmp 0x4a161a
      case 0x4a1610:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a1610: xor ecx, ecx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4a1612: cmp di, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4a1615: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 4a1618: mov eax, ecx
        pc = 0x4a161a; continue;
      case 0x4a161a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a161a: test eax, eax
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x0); // 4a161c: mov byte ptr [esp + 0x458], 0
        if (R.zf) { pc = 0x4a16c7; continue; } // 4a1624: je 0x4a16c7
        pc = 0x4a162a; continue;
      case 0x4a162a:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a162a: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a1679; continue; } // 4a1632: jl 0x4a1679
        pc = 0x4a1634; continue;
      case 0x4a1634:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4a1634: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a1637: mov eax, dword ptr [ebp]
        R.push((R.edx >>> 0)); // 4a163a: push edx
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 4a163b: lea ecx, [esp + 0x16c]
        R.push((R.eax >>> 0)); // 4a1642: push eax
        R.push((R.ecx >>> 0)); // 4a1643: push ecx
        R.ecx = (0xae2c90) | 0; // 4a1644: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a1649: call 0x54cc30
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x14, 16); // 4a164e: cmp word ptr [eax + 2], 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.cf ? 1 : 0) & 0xff) << 0)) | 0; // 4a1653: setb al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4a1656: test al, al
        if (R.zf) { pc = 0x4a1679; continue; } // 4a1658: je 0x4a1679
        pc = 0x4a165a; continue;
      case 0x4a165a:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a165a: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esi + 0x225) | 0) >>> 0)) | 0; // 4a165e: mov edx, dword ptr [esi + 0x225]
        R.sub((R.edx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 4a1664: cmp edx, dword ptr [eax]
        if (R.zf) { pc = 0x4a1679; continue; } // 4a1666: je 0x4a1679
        pc = 0x4a1668; continue;
      case 0x4a1668:
        R.eax = (0x1) | 0; // 4a1668: mov eax, 1
        R.m.w32(((R.esi + 0x55a) | 0) >>> 0, (R.eax >>> 0)); // 4a166d: mov dword ptr [esi + 0x55a], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a1673: mov dword ptr [esi + 0x562], eax
        pc = 0x4a1679; continue;
      case 0x4a1679:
        R.ecx = (((R.esp + 0x178) | 0)) | 0; // 4a1679: lea ecx, [esp + 0x178]
        R.edi = (((R.esi + 0x211) | 0)) | 0; // 4a1680: lea edi, [esi + 0x211]
        R.push((R.ebx >>> 0)); // 4a1686: push ebx
        R.push((R.ecx >>> 0)); // 4a1687: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 4a1688: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a168a: call 0x417c10
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4a168f: mov edx, dword ptr [ebx + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4a1692: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4a1695: mov eax, dword ptr [ebx + 0xc]
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4a1698: mov dword ptr [edi + 0xc], eax
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 4a169b: mov ecx, dword ptr [ebx + 0x10]
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4a169e: mov dword ptr [edi + 0x10], ecx
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4a16a1: mov edx, dword ptr [ebx + 0x14]
        R.eax = (((R.ebx + 0x18) | 0)) | 0; // 4a16a4: lea eax, [ebx + 0x18]
        R.ecx = (((R.esp + 0x188) | 0)) | 0; // 4a16a7: lea ecx, [esp + 0x188]
        R.push((R.eax >>> 0)); // 4a16ae: push eax
        R.push((R.ecx >>> 0)); // 4a16af: push ecx
        R.ecx = (((R.edi + 0x18) | 0)) | 0; // 4a16b0: lea ecx, [edi + 0x18]
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 4a16b3: mov dword ptr [edi + 0x14], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a16b6: call 0x417c10
        R.ebx = (R.add((R.ebx >>> 0), 0x20, 32)) | 0; // 4a16bb: add ebx, 0x20
        R.ecx = (((R.edi + 0x20) | 0)) | 0; // 4a16be: lea ecx, [edi + 0x20]
        R.push((R.ebx >>> 0)); // 4a16c1: push ebx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 4a16c2: call 0x448110
        pc = 0x4a16c7; continue;
      case 0x4a16c7:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a16c7: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a16cd: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a16d3: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a16d6: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a16d7: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a16dc: test eax, eax
        if (!R.zf) { pc = 0x4a1975; continue; } // 4a16de: jne 0x4a1975
        pc = 0x4a16e4; continue;
      case 0x4a16e4:
        R.sub(R.m.u32(((R.esi + 0x4e1) | 0) >>> 0), 0xffffffff, 32); // 4a16e4: cmp dword ptr [esi + 0x4e1], -1
        if (R.zf) { pc = 0x4a177a; continue; } // 4a16eb: je 0x4a177a
        pc = 0x4a16f1; continue;
      case 0x4a16f1:
        R.ecx = (R.m.u32(((R.esi + 0x4bd) | 0) >>> 0)) | 0; // 4a16f1: mov ecx, dword ptr [esi + 0x4bd]
        R.edx = (R.m.u32(((R.esi + 0x4b9) | 0) >>> 0)) | 0; // 4a16f7: mov edx, dword ptr [esi + 0x4b9]
        R.push((R.ecx >>> 0)); // 4a16fd: push ecx
        R.eax = (((R.esp + 0x19c) | 0)) | 0; // 4a16fe: lea eax, [esp + 0x19c]
        R.push((R.edx >>> 0)); // 4a1705: push edx
        R.push((R.eax >>> 0)); // 4a1706: push eax
        R.ecx = (((R.esi + 0x4d9) | 0)) | 0; // 4a1707: lea ecx, [esi + 0x4d9]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a170d: call 0x54cc30
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a1712: mov edi, dword ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a1714: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a1717: mov eax, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, (R.ecx >>> 0)); // 4a171b: mov dword ptr [esp + 0x6c], ecx
        R.ecx = (((R.esp + 0x1a8) | 0)) | 0; // 4a171f: lea ecx, [esp + 0x1a8]
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x3); // 4a1726: mov byte ptr [esp + 0x458], 3
        R.edx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 4a172e: mov edx, dword ptr [eax + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 4a1731: mov eax, dword ptr [eax + 0x10]
        R.push((R.edx >>> 0)); // 4a1734: push edx
        R.push((R.eax >>> 0)); // 4a1735: push eax
        R.push((R.ecx >>> 0)); // 4a1736: push ecx
        R.ecx = (0xae2c90) | 0; // 4a1737: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, (R.edi >>> 0)); // 4a173c: mov dword ptr [esp + 0x74], edi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a1740: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1745: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x6a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1749: mov dx, word ptr [esp + 0x6a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4a174e: cmp dx, cx
        if (!R.cf) { pc = 0x4a175a; continue; } // 4a1751: jae 0x4a175a
        pc = 0x4a1753; continue;
      case 0x4a1753:
        R.eax = (0x1) | 0; // 4a1753: mov eax, 1
        pc = 0x4a176a; continue; // 4a1758: jmp 0x4a176a
      case 0x4a175a:
        if (R.cBE) { pc = 0x4a1760; continue; } // 4a175a: jbe 0x4a1760
        pc = 0x4a175c; continue;
      case 0x4a175c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a175c: xor eax, eax
        pc = 0x4a176a; continue; // 4a175e: jmp 0x4a176a
      case 0x4a1760:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a1760: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4a1762: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4a1765: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 4a1768: mov eax, edx
        pc = 0x4a176a; continue;
      case 0x4a176a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a176a: test eax, eax
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x0); // 4a176c: mov byte ptr [esp + 0x458], 0
        if (R.zf) { pc = 0x4a1975; continue; } // 4a1774: je 0x4a1975
        pc = 0x4a177a; continue;
      case 0x4a177a:
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a177a: mov edi, dword ptr [esp + 0x38]
        R.ebx = (((R.esi + 0x4b9) | 0)) | 0; // 4a177e: lea ebx, [esi + 0x4b9]
        R.eax = (((R.esp + 0x1b8) | 0)) | 0; // 4a1784: lea eax, [esp + 0x1b8]
        R.ecx = ((R.ebx >>> 0)) | 0; // 4a178b: mov ecx, ebx
        R.ebp = (((R.edi + 0x10) | 0)) | 0; // 4a178d: lea ebp, [edi + 0x10]
        R.push((R.ebp >>> 0)); // 4a1790: push ebp
        R.push((R.eax >>> 0)); // 4a1791: push eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1792: call 0x417c10
        R.ecx = (((R.esi + 0x4c1) | 0)) | 0; // 4a1797: lea ecx, [esi + 0x4c1]
        R.push((R.ecx >>> 0)); // 4a179d: push ecx
        R.push((R.edi >>> 0)); // 4a179e: push edi
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 4a179f: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4a17a4: add esp, 8
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4a17a7: lea edx, [esp + 0x18]
        R.edi = (((R.esi + 0x4d9) | 0)) | 0; // 4a17ab: lea edi, [esi + 0x4d9]
        R.eax = (((R.esp + 0x1c8) | 0)) | 0; // 4a17b1: lea eax, [esp + 0x1c8]
        R.push((R.edx >>> 0)); // 4a17b8: push edx
        R.push((R.eax >>> 0)); // 4a17b9: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 4a17ba: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a17bc: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4a17c1: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a17c5: mov dx, word ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a17ca: mov ax, word ptr [esp + 0x26]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a17cf: mov dword ptr [edi + 8], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a17d2: mov cl, byte ptr [esp + 0x28]
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a17d6: mov word ptr [edi + 0xc], dx
        R.edx = (R.m.u32(((R.esp + 0x29) | 0) >>> 0)) | 0; // 4a17da: mov edx, dword ptr [esp + 0x29]
        R.m.w16(((R.edi + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a17de: mov word ptr [edi + 0xe], ax
        R.eax = (R.m.u32(((R.esp + 0x2d) | 0) >>> 0)) | 0; // 4a17e2: mov eax, dword ptr [esp + 0x2d]
        R.m.w8(((R.edi + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a17e6: mov byte ptr [edi + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a17e9: mov cl, byte ptr [esp + 0x31]
        R.m.w32(((R.edi + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 4a17ed: mov dword ptr [edi + 0x11], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a17f0: mov dl, byte ptr [esp + 0x32]
        R.m.w32(((R.edi + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 4a17f4: mov dword ptr [edi + 0x15], eax
        R.eax = (R.m.u32(((R.esp + 0x33) | 0) >>> 0)) | 0; // 4a17f7: mov eax, dword ptr [esp + 0x33]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a17fb: mov byte ptr [edi + 0x19], cl
        R.m.w8(((R.edi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a17fe: mov byte ptr [edi + 0x1a], dl
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 4a1801: mov dword ptr [edi + 0x1b], eax
        R.sub(R.m.u32(((R.esi + 0x278) | 0) >>> 0), 0xffffffff, 32); // 4a1804: cmp dword ptr [esi + 0x278], -1
        if (R.zf) { pc = 0x4a1899; continue; } // 4a180b: je 0x4a1899
        pc = 0x4a1811; continue;
      case 0x4a1811:
        R.ecx = (R.m.u32(((R.esi + 0x254) | 0) >>> 0)) | 0; // 4a1811: mov ecx, dword ptr [esi + 0x254]
        R.edx = (R.m.u32(((R.esi + 0x250) | 0) >>> 0)) | 0; // 4a1817: mov edx, dword ptr [esi + 0x250]
        R.push((R.ecx >>> 0)); // 4a181d: push ecx
        R.eax = (((R.esp + 0x1dc) | 0)) | 0; // 4a181e: lea eax, [esp + 0x1dc]
        R.push((R.edx >>> 0)); // 4a1825: push edx
        R.push((R.eax >>> 0)); // 4a1826: push eax
        R.ecx = (((R.esi + 0x270) | 0)) | 0; // 4a1827: lea ecx, [esi + 0x270]
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a182d: call 0x54cc30
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a1832: mov ecx, dword ptr [eax + 4]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4a1835: mov edi, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4a1837: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a183a: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x7c) | 0) >>> 0, (R.ecx >>> 0)); // 4a183d: mov dword ptr [esp + 0x7c], ecx
        R.push((R.edx >>> 0)); // 4a1841: push edx
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 4a1842: lea ecx, [esp + 0x1ec]
        R.push((R.eax >>> 0)); // 4a1849: push eax
        R.push((R.ecx >>> 0)); // 4a184a: push ecx
        R.ecx = (0xae2c90) | 0; // 4a184b: mov ecx, 0xae2c90
        R.m.w8(((R.esp + 0x464) | 0) >>> 0, 0x4); // 4a1850: mov byte ptr [esp + 0x464], 4
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.edi >>> 0)); // 4a1858: mov dword ptr [esp + 0x84], edi
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a185f: call 0x54cc30
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1864: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1868: mov dx, word ptr [esp + 0x7a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 4a186d: cmp dx, cx
        if (!R.cf) { pc = 0x4a1879; continue; } // 4a1870: jae 0x4a1879
        pc = 0x4a1872; continue;
      case 0x4a1872:
        R.eax = (0x1) | 0; // 4a1872: mov eax, 1
        pc = 0x4a1889; continue; // 4a1877: jmp 0x4a1889
      case 0x4a1879:
        if (R.cBE) { pc = 0x4a187f; continue; } // 4a1879: jbe 0x4a187f
        pc = 0x4a187b; continue;
      case 0x4a187b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a187b: xor eax, eax
        pc = 0x4a1889; continue; // 4a187d: jmp 0x4a1889
      case 0x4a187f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a187f: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 4a1881: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4a1884: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 4a1887: mov eax, edx
        pc = 0x4a1889; continue;
      case 0x4a1889:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1889: test eax, eax
        R.m.w8(((R.esp + 0x458) | 0) >>> 0, 0x0); // 4a188b: mov byte ptr [esp + 0x458], 0
        if (R.zf) { pc = 0x4a1975; continue; } // 4a1893: je 0x4a1975
        pc = 0x4a1899; continue;
      case 0x4a1899:
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a1899: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a18e3; continue; } // 4a18a1: jl 0x4a18e3
        pc = 0x4a18a3; continue;
      case 0x4a18a3:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4a18a3: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4a18a6: mov ecx, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 4a18a9: push eax
        R.edx = (((R.esp + 0x1fc) | 0)) | 0; // 4a18aa: lea edx, [esp + 0x1fc]
        R.push((R.ecx >>> 0)); // 4a18b1: push ecx
        R.push((R.edx >>> 0)); // 4a18b2: push edx
        R.ecx = (0xae2c90) | 0; // 4a18b3: mov ecx, 0xae2c90
        R.call(0x54cc30, { n: 3, thisEcx: true, calleeClean: true }); // 4a18b8: call 0x54cc30
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x23, 16); // 4a18bd: cmp word ptr [eax + 2], 0x23
        if (R.cBE) { pc = 0x4a18e3; continue; } // 4a18c2: jbe 0x4a18e3
        pc = 0x4a18c4; continue;
      case 0x4a18c4:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 4a18c4: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esi + 0x264) | 0) >>> 0)) | 0; // 4a18c8: mov eax, dword ptr [esi + 0x264]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 4a18ce: cmp eax, dword ptr [ecx]
        if (R.zf) { pc = 0x4a18e3; continue; } // 4a18d0: je 0x4a18e3
        pc = 0x4a18d2; continue;
      case 0x4a18d2:
        R.eax = (0x1) | 0; // 4a18d2: mov eax, 1
        R.m.w32(((R.esi + 0x55e) | 0) >>> 0, (R.eax >>> 0)); // 4a18d7: mov dword ptr [esi + 0x55e], eax
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.eax >>> 0)); // 4a18dd: mov dword ptr [esi + 0x562], eax
        pc = 0x4a18e3; continue;
      case 0x4a18e3:
        R.ebp = (((R.esi + 0x250) | 0)) | 0; // 4a18e3: lea ebp, [esi + 0x250]
        R.edx = (((R.esp + 0x208) | 0)) | 0; // 4a18e9: lea edx, [esp + 0x208]
        R.push((R.ebx >>> 0)); // 4a18f0: push ebx
        R.push((R.edx >>> 0)); // 4a18f1: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a18f2: mov ecx, ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a18f4: call 0x417c10
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 4a18f9: mov eax, dword ptr [ebx + 8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4a18fc: mov dword ptr [ebp + 8], eax
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 4a18ff: mov ecx, dword ptr [ebx + 0xc]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4a1902: mov dword ptr [ebp + 0xc], ecx
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 4a1905: mov edx, dword ptr [ebx + 0x10]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4a1908: mov dword ptr [ebp + 0x10], edx
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 4a190b: mov eax, dword ptr [ebx + 0x14]
        R.ecx = (((R.ebx + 0x18) | 0)) | 0; // 4a190e: lea ecx, [ebx + 0x18]
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 4a1911: lea edx, [esp + 0x218]
        R.push((R.ecx >>> 0)); // 4a1918: push ecx
        R.push((R.edx >>> 0)); // 4a1919: push edx
        R.ecx = (((R.ebp + 0x18) | 0)) | 0; // 4a191a: lea ecx, [ebp + 0x18]
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a191d: mov dword ptr [ebp + 0x14], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1920: call 0x417c10
        R.edi = (((R.ebx + 0x20) | 0)) | 0; // 4a1925: lea edi, [ebx + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x20, 32)) | 0; // 4a1928: add ebp, 0x20
        R.eax = (((R.esp + 0x228) | 0)) | 0; // 4a192b: lea eax, [esp + 0x228]
        R.push((R.edi >>> 0)); // 4a1932: push edi
        R.push((R.eax >>> 0)); // 4a1933: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a1934: mov ecx, ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4a1936: call 0x417c10
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 4a193b: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a193e: mov dword ptr [ebp + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1941: mov dx, word ptr [edi + 0xc]
        R.m.w16(((R.ebp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4a1945: mov word ptr [ebp + 0xc], dx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1949: mov ax, word ptr [edi + 0xe]
        R.m.w16(((R.ebp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a194d: mov word ptr [ebp + 0xe], ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1951: mov cl, byte ptr [edi + 0x10]
        R.m.w8(((R.ebp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a1954: mov byte ptr [ebp + 0x10], cl
        R.edx = (R.m.u32(((R.edi + 0x11) | 0) >>> 0)) | 0; // 4a1957: mov edx, dword ptr [edi + 0x11]
        R.m.w32(((R.ebp + 0x11) | 0) >>> 0, (R.edx >>> 0)); // 4a195a: mov dword ptr [ebp + 0x11], edx
        R.eax = (R.m.u32(((R.edi + 0x15) | 0) >>> 0)) | 0; // 4a195d: mov eax, dword ptr [edi + 0x15]
        R.m.w32(((R.ebp + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 4a1960: mov dword ptr [ebp + 0x15], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1963: mov cl, byte ptr [edi + 0x19]
        R.m.w8(((R.ebp + 0x19) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a1966: mov byte ptr [ebp + 0x19], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1969: mov dl, byte ptr [edi + 0x1a]
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a196c: mov byte ptr [ebp + 0x1a], dl
        R.eax = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 4a196f: mov eax, dword ptr [edi + 0x1b]
        R.m.w32(((R.ebp + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 4a1972: mov dword ptr [ebp + 0x1b], eax
        pc = 0x4a1975; continue;
      case 0x4a1975:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a1975: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a1979: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 4a197a: cmp eax, 0x14
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a197d: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x4a0b1b; continue; } // 4a1981: jl 0x4a0b1b
        pc = 0x4a1987; continue;
      case 0x4a1987:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 4a1987: mov eax, dword ptr [esp + 0x40]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a198b: inc eax
        R.sub((R.eax >>> 0), 0x2, 32); // 4a198c: cmp eax, 2
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4a198f: mov dword ptr [esp + 0x40], eax
        if (R.cL) { pc = 0x49f65a; continue; } // 4a1993: jl 0x49f65a
        pc = 0x4a1999; continue;
      case 0x4a1999:
        R.eax = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 4a1999: mov eax, dword ptr [esp + 0x464]
        R.m.w32(((R.esi + 0x2fa) | 0) >>> 0, 0xffffffff); // 4a19a0: mov dword ptr [esi + 0x2fa], 0xffffffff
        R.m.w32(((R.esi + 0x418) | 0) >>> 0, 0xbf800000); // 4a19aa: mov dword ptr [esi + 0x418], 0xbf800000
        R.ebp = (R.pop()) | 0; // 4a19b4: pop ebp
        R.sub(R.m.u16(((R.eax + 0x130) | 0) >>> 0), 0x0, 16); // 4a19b5: cmp word ptr [eax + 0x130], 0
        R.ebx = (R.pop()) | 0; // 4a19bd: pop ebx
        if (R.zf) { pc = 0x4a19c8; continue; } // 4a19be: je 0x4a19c8
        pc = 0x4a19c0; continue;
      case 0x4a19c0:
        R.push((R.eax >>> 0)); // 4a19c0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4a19c1: mov ecx, esi
        R.call(0x4a25f0, { n: 1, thisEcx: false, calleeClean: true }); // 4a19c3: call 0x4a25f0
        pc = 0x4a19c8; continue;
      case 0x4a19c8:
        R.eax = (0x1) | 0; // 4a19c8: mov eax, 1
        pc = 0x4a19cd; continue;
      case 0x4a19cd:
        R.ecx = (R.m.u32(((R.esp + 0x448) | 0) >>> 0)) | 0; // 4a19cd: mov ecx, dword ptr [esp + 0x448]
        R.edi = (R.pop()) | 0; // 4a19d4: pop edi
        R.esi = (R.pop()) | 0; // 4a19d5: pop esi
        /* fs */ // 4a19d6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44c, 32)) | 0; // 4a19dd: add esp, 0x44c
        return R.ret(4); // 4a19e3: ret 0x10
      default: throw new Error(`f_49f570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
