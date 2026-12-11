// 0x88c6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682200=0t, 6827d0=1tc, 687430=4tc, 88c9f0=7tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_88c6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x88c6d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x88c6d0:
        R.push(0xffffffff); // 88c6d0: push -1
        R.push(0x962ffb); // 88c6d2: push 0x962ffb
        R.eax = (0) | 0; // 88c6d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 88c6dd: push eax
        /* fs */ // 88c6de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 88c6e5: sub esp, 0x208
        R.push((R.ebp >>> 0)); // 88c6eb: push ebp
        R.push((R.esi >>> 0)); // 88c6ec: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 88c6ed: mov esi, ecx
        R.push((R.edi >>> 0)); // 88c6ef: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 88c6f0: mov dword ptr [esp + 0x10], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 88c6f4: call 0x682200
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x240) | 0) >>> 0)) & 0xff) << 0)) | 0; // 88c6f9: mov al, byte ptr [esp + 0x240]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x244) | 0) >>> 0)) & 0xff) << 0)) | 0; // 88c700: mov cl, byte ptr [esp + 0x244]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 88c707: xor edi, edi
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 88c709: mov byte ptr [esi + 0xc2], al
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 88c70f: mov byte ptr [esi + 0xc3], cl
        R.ecx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 88c715: mov ecx, dword ptr [esp + 0x248]
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.edi >>> 0)); // 88c71c: mov dword ptr [esp + 0x21c], edi
        R.m.w32(((R.esi) | 0) >>> 0, 0x96ff90); // 88c723: mov dword ptr [esi], 0x96ff90
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 88c729: xor eax, eax
        pc = 0x88c72b; continue;
      case 0x88c72b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 88c72b: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.esi + R.eax + 0xc5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 88c72e: mov byte ptr [esi + eax + 0xc5], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 88c735: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 88c736: cmp eax, 4
        if (R.cL) { pc = 0x88c72b; continue; } // 88c739: jl 0x88c72b
        pc = 0x88c73b; continue;
      case 0x88c73b:
        R.ebp = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 88c73b: mov ebp, dword ptr [esp + 0x23c]
        R.m.w32(((R.esi + 0xbe) | 0) >>> 0, (R.edi >>> 0)); // 88c742: mov dword ptr [esi + 0xbe], edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 88c748: cmp ebp, edi
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 88c74a: mov dword ptr [esi + 0x2c], edi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 88c74d: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xfe); // 88c754: mov byte ptr [esi + 0x44], 0xfe
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 88c758: mov word ptr [esi + 0x3c], di
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 88c75c: mov dword ptr [esi + 0xc], edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 88c75f: mov dword ptr [esi + 8], edi
        R.m.w32(((R.esi + 0xdd) | 0) >>> 0, 0x1); // 88c762: mov dword ptr [esi + 0xdd], 1
        if (R.cL) { pc = 0x88c78f; continue; } // 88c76c: jl 0x88c78f
        pc = 0x88c76e; continue;
      case 0x88c76e:
        R.sub((R.ebp >>> 0), R.m.u32(((0xae2378) | 0) >>> 0), 32); // 88c76e: cmp ebp, dword ptr [0xae2378]
        if (!R.cL) { pc = 0x88c78f; continue; } // 88c774: jge 0x88c78f
        pc = 0x88c776; continue;
      case 0x88c776:
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 88c776: mov ecx, dword ptr [0xae23d0]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 88c77c: lea eax, [ebp + ebp*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 88c780: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 88c783: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 88c786: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 88c788: add eax, ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 88c78a: mov dword ptr [esi + 4], eax
        pc = 0x88c792; continue; // 88c78d: jmp 0x88c792
      case 0x88c78f:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 88c78f: mov dword ptr [esi + 4], edi
        pc = 0x88c792; continue;
      case 0x88c792:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x224) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88c792: mov ax, word ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 88c79a: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 88c79e: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 88c7a1: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 88c7a8: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 88c7aa: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 88c7ad: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 88c7b0: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 88c7b1: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 88c7b6: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 88c7b9: cmp eax, edi
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 88c7bb: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x88c821; continue; } // 88c7c1: jne 0x88c821
        pc = 0x88c7c3; continue;
      case 0x88c7c3:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 88c7c3: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 88c7c7: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 88c7ce: push ecx
        R.push((R.edx >>> 0)); // 88c7cf: push edx
        R.push((R.edi >>> 0)); // 88c7d0: push edi
        R.push((R.edi >>> 0)); // 88c7d1: push edi
        R.push(0xa8b464); // 88c7d2: push 0xa8b464
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 88c7d7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 88c7dc: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 88c7df: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 88c7e3: lea ecx, [esp + 0x114]
        R.push(0x56); // 88c7ea: push 0x56
        R.push((R.eax >>> 0)); // 88c7ec: push eax
        R.push((R.ecx >>> 0)); // 88c7ed: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 88c7ee: call 0x90d130
        R.push((R.eax >>> 0)); // 88c7f3: push eax
        R.push(0x9870e8); // 88c7f4: push 0x9870e8
        R.push(0xae24d0); // 88c7f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 88c7fe: call 0x944c9f
        R.push((R.edi >>> 0)); // 88c803: push edi
        R.push(0xae24d0); // 88c804: push 0xae24d0
        R.push(0x9870e0); // 88c809: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 88c80e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 88c813: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 88c816: mov dword ptr [0xb67a34], edi
        pc = 0x88c94c; continue; // 88c81c: jmp 0x88c94c
      case 0x88c821:
        R.edi = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 88c821: movsx edi, word ptr [esi + 0x3e]
        R.push((R.ebx >>> 0)); // 88c825: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 88c826: xor bl, bl
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 88c828: test edi, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 88c82a: mov byte ptr [esp + 0x10], bl
        if (R.cLE) { pc = 0x88c875; continue; } // 88c82e: jle 0x88c875
        pc = 0x88c830; continue;
      case 0x88c830:
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 88c830: mov ebp, dword ptr [esp + 0x22c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 88c837: xor eax, eax
        pc = 0x88c839; continue;
      case 0x88c839:
        R.eax = (R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0; // 88c839: mov eax, dword ptr [ebp + eax*4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 88c83d: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 88c843: add ecx, eax
        R.push(0x0); // 88c845: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 88c847: lea edx, [eax + eax*8]
        R.push(0x0); // 88c84a: push 0
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 88c84c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 88c84f: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 88c851: mov eax, dword ptr [esp + 0x18]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 88c855: lea edx, [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 88c858: mov ecx, esi
        R.push((R.edx >>> 0)); // 88c85a: push edx
        R.push((R.eax >>> 0)); // 88c85b: push eax
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 88c85c: call 0x687430
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 88c861: inc bl
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 88c863: movsx eax, bl
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 88c866: cmp eax, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 88c868: mov byte ptr [esp + 0x10], bl
        if (R.cL) { pc = 0x88c839; continue; } // 88c86c: jl 0x88c839
        pc = 0x88c86e; continue;
      case 0x88c86e:
        R.ebp = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 88c86e: mov ebp, dword ptr [esp + 0x240]
        pc = 0x88c875; continue;
      case 0x88c875:
        R.ecx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 88c875: mov ecx, dword ptr [esp + 0x254]
        R.edx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 88c87c: mov edx, dword ptr [esp + 0x250]
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 88c883: mov eax, dword ptr [esp + 0x23c]
        R.push((R.ecx >>> 0)); // 88c88a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 88c88b: mov ecx, dword ptr [esp + 0x23c]
        R.push((R.edx >>> 0)); // 88c892: push edx
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 88c893: mov edx, dword ptr [esp + 0x23c]
        R.push((R.ebp >>> 0)); // 88c89a: push ebp
        R.push((R.eax >>> 0)); // 88c89b: push eax
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 88c89c: mov eax, dword ptr [esp + 0x240]
        R.push((R.ecx >>> 0)); // 88c8a3: push ecx
        R.push((R.edx >>> 0)); // 88c8a4: push edx
        R.push((R.eax >>> 0)); // 88c8a5: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 88c8a6: mov ecx, esi
        R.call(0x88c9f0, { n: 7, thisEcx: true, calleeClean: true }); // 88c8a8: call 0x88c9f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 88c8ad: test eax, eax
        R.ebx = (R.pop()) | 0; // 88c8af: pop ebx
        if (!R.zf) { pc = 0x88c8df; continue; } // 88c8b0: jne 0x88c8df
        pc = 0x88c8b2; continue;
      case 0x88c8b2:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 88c8b2: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 88c8b9: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 88c8bd: push ecx
        R.push((R.edx >>> 0)); // 88c8be: push edx
        R.push((R.eax >>> 0)); // 88c8bf: push eax
        R.push((R.eax >>> 0)); // 88c8c0: push eax
        R.push(0xa8b464); // 88c8c1: push 0xa8b464
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 88c8c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 88c8cb: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 88c8ce: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 88c8d5: lea ecx, [esp + 0x14]
        R.push(0x63); // 88c8d9: push 0x63
        R.push((R.eax >>> 0)); // 88c8db: push eax
        R.push((R.ecx >>> 0)); // 88c8dc: push ecx
        pc = 0x88c919; continue; // 88c8dd: jmp 0x88c919
      case 0x88c8df:
        R.push(0x0); // 88c8df: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 88c8e1: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 88c8e3: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 88c8e8: test eax, eax
        if (!R.zf) { pc = 0x88c94c; continue; } // 88c8ea: jne 0x88c94c
        pc = 0x88c8ec; continue;
      case 0x88c8ec:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 88c8ec: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 88c8f3: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 88c8f7: push edx
        R.push((R.eax >>> 0)); // 88c8f8: push eax
        R.push(0x0); // 88c8f9: push 0
        R.push(0x0); // 88c8fb: push 0
        R.push(0xa8b464); // 88c8fd: push 0xa8b464
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 88c902: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 88c907: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 88c90a: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 88c911: lea edx, [esp + 0x14]
        R.push(0x68); // 88c915: push 0x68
        R.push((R.ecx >>> 0)); // 88c917: push ecx
        R.push((R.edx >>> 0)); // 88c918: push edx
        pc = 0x88c919; continue;
      case 0x88c919:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 88c919: call 0x90d130
        R.push((R.eax >>> 0)); // 88c91e: push eax
        R.push(0x9870e8); // 88c91f: push 0x9870e8
        R.push(0xae24d0); // 88c924: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 88c929: call 0x944c9f
        R.push(0x0); // 88c92e: push 0
        R.push(0xae24d0); // 88c930: push 0xae24d0
        R.push(0x9870e0); // 88c935: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 88c93a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 88c93f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 88c942: mov dword ptr [0xb67a34], 0
        pc = 0x88c94c; continue;
      case 0x88c94c:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 88c94c: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 88c953: mov eax, esi
        R.edi = (R.pop()) | 0; // 88c955: pop edi
        R.esi = (R.pop()) | 0; // 88c956: pop esi
        R.ebp = (R.pop()) | 0; // 88c957: pop ebp
        /* fs */ // 88c958: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 88c95f: add esp, 0x214
        return R.ret(12); // 88c965: ret 0x30
      default: throw new Error(`f_88c6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
