// 0x571980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 549f70=4tc, 5e8290=9, 68a160=23, 68a1c0=7, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_571980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x571980;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x571980:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 571980: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 571984: sub esp, 0x208
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 57198a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 57198c: push ebx
        R.push((R.esi >>> 0)); // 57198d: push esi
        R.push((R.edi >>> 0)); // 57198e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 57198f: mov edi, ecx
        if (!R.zf) { pc = 0x572a0f; continue; } // 571991: jne 0x572a0f
        pc = 0x571997; continue;
      case 0x571997:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 571997: mov eax, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57199e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5719a0: cmp eax, ebx
        if (R.zf) { pc = 0x5719aa; continue; } // 5719a2: je 0x5719aa
        pc = 0x5719a4; continue;
      case 0x5719a4:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 5719a4: mov dword ptr [eax], 1
        pc = 0x5719aa; continue;
      case 0x5719aa:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5719aa: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5719b1: mov ecx, dword ptr [esp + 0x220]
        R.push(0xbae); // 5719b8: push 0xbae
        R.m.w16(((R.eax) | 0) >>> 0, 0x2e); // 5719bd: mov word ptr [eax], 0x2e
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5719c2: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5719c5: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5719ca: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5719cc: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5719cf: cmp esi, ebx
        if (!R.zf) { pc = 0x571a05; continue; } // 5719d1: jne 0x571a05
        pc = 0x5719d3; continue;
      case 0x5719d3:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5719d3: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 5719d7: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 5719de: push edx
        R.push((R.eax >>> 0)); // 5719df: push eax
        R.push((R.ebx >>> 0)); // 5719e0: push ebx
        R.push((R.ebx >>> 0)); // 5719e1: push ebx
        R.push(0x9c4374); // 5719e2: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5719e7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5719ec: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5719ef: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 5719f3: lea edx, [esp + 0x114]
        R.push(0xae); // 5719fa: push 0xae
        R.push((R.ecx >>> 0)); // 5719ff: push ecx
        pc = 0x572a7e; continue; // 571a00: jmp 0x572a7e
      case 0x571a05:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571a05: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571a09: push ebx
        R.push((R.eax >>> 0)); // 571a0a: push eax
        R.push(0x1); // 571a0b: push 1
        R.push(0x5); // 571a0d: push 5
        R.push((R.ebx >>> 0)); // 571a0f: push ebx
        R.push(0x7); // 571a10: push 7
        R.push(0xc); // 571a12: push 0xc
        R.push((R.ebx >>> 0)); // 571a14: push ebx
        R.push((R.esi >>> 0)); // 571a15: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571a16: call 0x68a160
        R.push((R.ebx >>> 0)); // 571a1b: push ebx
        R.push(0x2); // 571a1c: push 2
        R.push(0x1); // 571a1e: push 1
        R.push(0x6); // 571a20: push 6
        R.push((R.ebx >>> 0)); // 571a22: push ebx
        R.push((R.ebx >>> 0)); // 571a23: push ebx
        R.push((R.esi >>> 0)); // 571a24: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571a25: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571a2a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571a2d: push ebx
        R.push(0xffffffff); // 571a2e: push -1
        R.push(0xffffffff); // 571a30: push -1
        R.push(0xffffffff); // 571a32: push -1
        R.push(0x1); // 571a34: push 1
        R.push((R.ebx >>> 0)); // 571a36: push ebx
        R.push((R.esi >>> 0)); // 571a37: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571a38: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571a3d: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571a41: push ebx
        R.push((R.ecx >>> 0)); // 571a42: push ecx
        R.push(0x1); // 571a43: push 1
        R.push(0x5); // 571a45: push 5
        R.push((R.ebx >>> 0)); // 571a47: push ebx
        R.push(0x7); // 571a48: push 7
        R.push(0x13); // 571a4a: push 0x13
        R.push(0x1); // 571a4c: push 1
        R.push((R.esi >>> 0)); // 571a4e: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 571a4f: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571a54: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571a57: push ebx
        R.push(0x2); // 571a58: push 2
        R.push(0x1); // 571a5a: push 1
        R.push(0x6); // 571a5c: push 6
        R.push((R.ebx >>> 0)); // 571a5e: push ebx
        R.push(0x1); // 571a5f: push 1
        R.push((R.esi >>> 0)); // 571a61: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571a62: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571a67: push ebx
        R.push(0xffffffff); // 571a68: push -1
        R.push(0xffffffff); // 571a6a: push -1
        R.push(0xffffffff); // 571a6c: push -1
        R.push(0x1); // 571a6e: push 1
        R.push(0x1); // 571a70: push 1
        R.push((R.esi >>> 0)); // 571a72: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571a73: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571a78: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571a7c: push ebx
        R.push((R.edx >>> 0)); // 571a7d: push edx
        R.push(0x1); // 571a7e: push 1
        R.push(0x5); // 571a80: push 5
        R.push((R.ebx >>> 0)); // 571a82: push ebx
        R.push(0x7); // 571a83: push 7
        R.push(0x1a); // 571a85: push 0x1a
        R.push(0x2); // 571a87: push 2
        R.push((R.esi >>> 0)); // 571a89: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571a8a: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571a8f: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571a92: push ebx
        R.push(0x2); // 571a93: push 2
        R.push(0x2); // 571a95: push 2
        R.push(0x4); // 571a97: push 4
        R.push((R.ebx >>> 0)); // 571a99: push ebx
        R.push(0x2); // 571a9a: push 2
        R.push((R.esi >>> 0)); // 571a9c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571a9d: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571aa2: push ebx
        R.push(0x2); // 571aa3: push 2
        R.push(0x1); // 571aa5: push 1
        R.push(0x6); // 571aa7: push 6
        R.push(0x1); // 571aa9: push 1
        R.push(0x2); // 571aab: push 2
        R.push((R.esi >>> 0)); // 571aad: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571aae: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571ab3: push ebx
        R.push(0xffffffff); // 571ab4: push -1
        R.push(0xffffffff); // 571ab6: push -1
        R.push(0xffffffff); // 571ab8: push -1
        R.push(0x2); // 571aba: push 2
        R.push(0x2); // 571abc: push 2
        R.push((R.esi >>> 0)); // 571abe: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571abf: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571ac4: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571ac8: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571acb: push ebx
        R.push((R.eax >>> 0)); // 571acc: push eax
        R.push(0x2); // 571acd: push 2
        R.push((R.ebx >>> 0)); // 571acf: push ebx
        R.push((R.ebx >>> 0)); // 571ad0: push ebx
        R.push(0x7); // 571ad1: push 7
        R.push(0x1c); // 571ad3: push 0x1c
        R.push(0x3); // 571ad5: push 3
        R.push((R.esi >>> 0)); // 571ad7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571ad8: call 0x68a160
        R.push((R.ebx >>> 0)); // 571add: push ebx
        R.push(0xffffffff); // 571ade: push -1
        R.push(0xffffffff); // 571ae0: push -1
        R.push(0xffffffff); // 571ae2: push -1
        R.push((R.ebx >>> 0)); // 571ae4: push ebx
        R.push(0x3); // 571ae5: push 3
        R.push((R.esi >>> 0)); // 571ae7: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571ae8: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571aed: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571af1: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571af4: push ebx
        R.push((R.ecx >>> 0)); // 571af5: push ecx
        R.push(0x1); // 571af6: push 1
        R.push(0x5); // 571af8: push 5
        R.push((R.ebx >>> 0)); // 571afa: push ebx
        R.push(0x8); // 571afb: push 8
        R.push(0x2); // 571afd: push 2
        R.push(0x4); // 571aff: push 4
        R.push((R.esi >>> 0)); // 571b01: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571b02: call 0x68a160
        R.push((R.ebx >>> 0)); // 571b07: push ebx
        R.push(0x2); // 571b08: push 2
        R.push(0x2); // 571b0a: push 2
        R.push(0x4); // 571b0c: push 4
        R.push((R.ebx >>> 0)); // 571b0e: push ebx
        R.push(0x4); // 571b0f: push 4
        R.push((R.esi >>> 0)); // 571b11: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571b12: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571b17: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571b1a: push ebx
        R.push(0xffffffff); // 571b1b: push -1
        R.push(0xffffffff); // 571b1d: push -1
        R.push(0xffffffff); // 571b1f: push -1
        R.push(0x1); // 571b21: push 1
        R.push(0x4); // 571b23: push 4
        R.push((R.esi >>> 0)); // 571b25: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571b26: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571b2b: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571b2f: push ebx
        R.push((R.edx >>> 0)); // 571b30: push edx
        R.push(0x1); // 571b31: push 1
        R.push(0x5); // 571b33: push 5
        R.push((R.ebx >>> 0)); // 571b35: push ebx
        R.push(0x8); // 571b36: push 8
        R.push(0x9); // 571b38: push 9
        R.push(0x5); // 571b3a: push 5
        R.push((R.esi >>> 0)); // 571b3c: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 571b3d: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571b42: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571b45: push ebx
        R.push(0x2); // 571b46: push 2
        R.push(0x2); // 571b48: push 2
        R.push(0x4); // 571b4a: push 4
        R.push((R.ebx >>> 0)); // 571b4c: push ebx
        R.push(0x5); // 571b4d: push 5
        R.push((R.esi >>> 0)); // 571b4f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571b50: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571b55: push ebx
        R.push(0x2); // 571b56: push 2
        R.push(0x1); // 571b58: push 1
        R.push(0x6); // 571b5a: push 6
        R.push(0x1); // 571b5c: push 1
        R.push(0x5); // 571b5e: push 5
        R.push((R.esi >>> 0)); // 571b60: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571b61: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571b66: push ebx
        R.push(0xffffffff); // 571b67: push -1
        R.push(0xffffffff); // 571b69: push -1
        R.push(0xffffffff); // 571b6b: push -1
        R.push(0x2); // 571b6d: push 2
        R.push(0x5); // 571b6f: push 5
        R.push((R.esi >>> 0)); // 571b71: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571b72: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571b77: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571b7b: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571b7e: push ebx
        R.push((R.eax >>> 0)); // 571b7f: push eax
        R.push(0x2); // 571b80: push 2
        R.push(0x2); // 571b82: push 2
        R.push((R.ebx >>> 0)); // 571b84: push ebx
        R.push(0x8); // 571b85: push 8
        R.push(0xd); // 571b87: push 0xd
        R.push(0x6); // 571b89: push 6
        R.push((R.esi >>> 0)); // 571b8b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571b8c: call 0x68a160
        R.push((R.ebx >>> 0)); // 571b91: push ebx
        R.push(0xffffffff); // 571b92: push -1
        R.push(0xffffffff); // 571b94: push -1
        R.push(0xffffffff); // 571b96: push -1
        R.push((R.ebx >>> 0)); // 571b98: push ebx
        R.push(0x6); // 571b99: push 6
        R.push((R.esi >>> 0)); // 571b9b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571b9c: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571ba1: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571ba5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571ba8: push ebx
        R.push((R.ecx >>> 0)); // 571ba9: push ecx
        R.push(0x1); // 571baa: push 1
        R.push(0x5); // 571bac: push 5
        R.push((R.ebx >>> 0)); // 571bae: push ebx
        R.push(0x8); // 571baf: push 8
        R.push(0x10); // 571bb1: push 0x10
        R.push(0x7); // 571bb3: push 7
        R.push((R.esi >>> 0)); // 571bb5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571bb6: call 0x68a160
        R.push((R.ebx >>> 0)); // 571bbb: push ebx
        R.push(0x2); // 571bbc: push 2
        R.push(0x2); // 571bbe: push 2
        R.push(0x4); // 571bc0: push 4
        R.push((R.ebx >>> 0)); // 571bc2: push ebx
        R.push(0x7); // 571bc3: push 7
        R.push((R.esi >>> 0)); // 571bc5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571bc6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571bcb: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571bce: push ebx
        R.push(0x2); // 571bcf: push 2
        R.push(0x1); // 571bd1: push 1
        R.push(0x6); // 571bd3: push 6
        R.push(0x1); // 571bd5: push 1
        R.push(0x7); // 571bd7: push 7
        R.push((R.esi >>> 0)); // 571bd9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571bda: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571bdf: push ebx
        R.push(0xffffffff); // 571be0: push -1
        R.push(0xffffffff); // 571be2: push -1
        R.push(0xffffffff); // 571be4: push -1
        R.push(0x2); // 571be6: push 2
        R.push(0x7); // 571be8: push 7
        R.push((R.esi >>> 0)); // 571bea: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571beb: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571bf0: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571bf4: push ebx
        R.push((R.edx >>> 0)); // 571bf5: push edx
        R.push(0x1); // 571bf6: push 1
        R.push(0x5); // 571bf8: push 5
        R.push((R.ebx >>> 0)); // 571bfa: push ebx
        R.push(0x8); // 571bfb: push 8
        R.push(0x17); // 571bfd: push 0x17
        R.push(0x8); // 571bff: push 8
        R.push((R.esi >>> 0)); // 571c01: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571c02: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571c07: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571c0a: push ebx
        R.push(0x2); // 571c0b: push 2
        R.push(0x2); // 571c0d: push 2
        R.push(0x4); // 571c0f: push 4
        R.push((R.ebx >>> 0)); // 571c11: push ebx
        R.push(0x8); // 571c12: push 8
        R.push((R.esi >>> 0)); // 571c14: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571c15: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571c1a: push ebx
        R.push(0x2); // 571c1b: push 2
        R.push(0x1); // 571c1d: push 1
        R.push(0x6); // 571c1f: push 6
        R.push(0x1); // 571c21: push 1
        R.push(0x8); // 571c23: push 8
        R.push((R.esi >>> 0)); // 571c25: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571c26: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571c2b: push ebx
        R.push(0xffffffff); // 571c2c: push -1
        R.push(0xffffffff); // 571c2e: push -1
        R.push(0xffffffff); // 571c30: push -1
        R.push(0x2); // 571c32: push 2
        R.push(0x8); // 571c34: push 8
        R.push((R.esi >>> 0)); // 571c36: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571c37: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571c3c: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571c40: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571c43: push ebx
        R.push((R.eax >>> 0)); // 571c44: push eax
        R.push(0x1); // 571c45: push 1
        R.push(0x5); // 571c47: push 5
        R.push((R.ebx >>> 0)); // 571c49: push ebx
        R.push(0x8); // 571c4a: push 8
        R.push(0x1e); // 571c4c: push 0x1e
        R.push(0x9); // 571c4e: push 9
        R.push((R.esi >>> 0)); // 571c50: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571c51: call 0x68a160
        R.push((R.ebx >>> 0)); // 571c56: push ebx
        R.push(0x2); // 571c57: push 2
        R.push(0x2); // 571c59: push 2
        R.push(0x4); // 571c5b: push 4
        R.push((R.ebx >>> 0)); // 571c5d: push ebx
        R.push(0x9); // 571c5e: push 9
        R.push((R.esi >>> 0)); // 571c60: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571c61: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571c66: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571c69: push ebx
        R.push(0x2); // 571c6a: push 2
        R.push(0x1); // 571c6c: push 1
        R.push(0x6); // 571c6e: push 6
        R.push(0x1); // 571c70: push 1
        R.push(0x9); // 571c72: push 9
        R.push((R.esi >>> 0)); // 571c74: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571c75: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571c7a: push ebx
        R.push(0xffffffff); // 571c7b: push -1
        R.push(0xffffffff); // 571c7d: push -1
        R.push(0xffffffff); // 571c7f: push -1
        R.push(0x2); // 571c81: push 2
        R.push(0x9); // 571c83: push 9
        R.push((R.esi >>> 0)); // 571c85: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571c86: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571c8b: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571c8f: push ebx
        R.push((R.ecx >>> 0)); // 571c90: push ecx
        R.push(0x1); // 571c91: push 1
        R.push(0x5); // 571c93: push 5
        R.push((R.ebx >>> 0)); // 571c95: push ebx
        R.push(0x9); // 571c96: push 9
        R.push(0x7); // 571c98: push 7
        R.push(0xa); // 571c9a: push 0xa
        R.push((R.esi >>> 0)); // 571c9c: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571c9d: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571ca2: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571ca5: push ebx
        R.push(0x2); // 571ca6: push 2
        R.push(0x2); // 571ca8: push 2
        R.push(0x4); // 571caa: push 4
        R.push((R.ebx >>> 0)); // 571cac: push ebx
        R.push(0xa); // 571cad: push 0xa
        R.push((R.esi >>> 0)); // 571caf: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571cb0: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571cb5: push ebx
        R.push(0x2); // 571cb6: push 2
        R.push(0x1); // 571cb8: push 1
        R.push(0x6); // 571cba: push 6
        R.push(0x1); // 571cbc: push 1
        R.push(0xa); // 571cbe: push 0xa
        R.push((R.esi >>> 0)); // 571cc0: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571cc1: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571cc6: push ebx
        R.push(0xffffffff); // 571cc7: push -1
        R.push(0xffffffff); // 571cc9: push -1
        R.push(0xffffffff); // 571ccb: push -1
        R.push(0x2); // 571ccd: push 2
        R.push(0xa); // 571ccf: push 0xa
        R.push((R.esi >>> 0)); // 571cd1: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571cd2: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571cd7: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571cdb: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571cde: push ebx
        R.push((R.edx >>> 0)); // 571cdf: push edx
        R.push(0x1); // 571ce0: push 1
        R.push(0x5); // 571ce2: push 5
        R.push((R.ebx >>> 0)); // 571ce4: push ebx
        R.push(0x9); // 571ce5: push 9
        R.push(0xe); // 571ce7: push 0xe
        R.push(0xb); // 571ce9: push 0xb
        R.push((R.esi >>> 0)); // 571ceb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571cec: call 0x68a160
        R.push((R.ebx >>> 0)); // 571cf1: push ebx
        R.push(0x2); // 571cf2: push 2
        R.push(0x1); // 571cf4: push 1
        R.push(0x6); // 571cf6: push 6
        R.push((R.ebx >>> 0)); // 571cf8: push ebx
        R.push(0xb); // 571cf9: push 0xb
        R.push((R.esi >>> 0)); // 571cfb: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571cfc: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571d01: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571d04: push ebx
        R.push(0xffffffff); // 571d05: push -1
        R.push(0xffffffff); // 571d07: push -1
        R.push(0xffffffff); // 571d09: push -1
        R.push(0x1); // 571d0b: push 1
        R.push(0xb); // 571d0d: push 0xb
        R.push((R.esi >>> 0)); // 571d0f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571d10: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571d15: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571d19: push ebx
        R.push((R.eax >>> 0)); // 571d1a: push eax
        R.push(0x2); // 571d1b: push 2
        R.push(0x1); // 571d1d: push 1
        R.push((R.ebx >>> 0)); // 571d1f: push ebx
        R.push(0x9); // 571d20: push 9
        R.push(0x11); // 571d22: push 0x11
        R.push(0xc); // 571d24: push 0xc
        R.push((R.esi >>> 0)); // 571d26: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 571d27: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571d2c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571d2f: push ebx
        R.push(0x2); // 571d30: push 2
        R.push(0x2); // 571d32: push 2
        R.push(0x2); // 571d34: push 2
        R.push((R.ebx >>> 0)); // 571d36: push ebx
        R.push(0xc); // 571d37: push 0xc
        R.push((R.esi >>> 0)); // 571d39: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571d3a: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571d3f: push ebx
        R.push(0x2); // 571d40: push 2
        R.push(0x2); // 571d42: push 2
        R.push(0x2); // 571d44: push 2
        R.push(0x1); // 571d46: push 1
        R.push(0xc); // 571d48: push 0xc
        R.push((R.esi >>> 0)); // 571d4a: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571d4b: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571d50: push ebx
        R.push(0xffffffff); // 571d51: push -1
        R.push(0xffffffff); // 571d53: push -1
        R.push(0xffffffff); // 571d55: push -1
        R.push(0x2); // 571d57: push 2
        R.push(0xc); // 571d59: push 0xc
        R.push((R.esi >>> 0)); // 571d5b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571d5c: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571d61: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571d65: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571d68: push ebx
        R.push((R.ecx >>> 0)); // 571d69: push ecx
        R.push(0x1); // 571d6a: push 1
        R.push(0x5); // 571d6c: push 5
        R.push((R.ebx >>> 0)); // 571d6e: push ebx
        R.push(0x9); // 571d6f: push 9
        R.push(0x15); // 571d71: push 0x15
        R.push(0xd); // 571d73: push 0xd
        R.push((R.esi >>> 0)); // 571d75: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571d76: call 0x68a160
        R.push((R.ebx >>> 0)); // 571d7b: push ebx
        R.push(0x2); // 571d7c: push 2
        R.push(0x2); // 571d7e: push 2
        R.push(0x4); // 571d80: push 4
        R.push((R.ebx >>> 0)); // 571d82: push ebx
        R.push(0xd); // 571d83: push 0xd
        R.push((R.esi >>> 0)); // 571d85: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571d86: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571d8b: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571d8e: push ebx
        R.push(0xffffffff); // 571d8f: push -1
        R.push(0xffffffff); // 571d91: push -1
        R.push(0xffffffff); // 571d93: push -1
        R.push(0x1); // 571d95: push 1
        R.push(0xd); // 571d97: push 0xd
        R.push((R.esi >>> 0)); // 571d99: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571d9a: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571d9f: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571da3: push ebx
        R.push((R.edx >>> 0)); // 571da4: push edx
        R.push(0x2); // 571da5: push 2
        R.push(0x1); // 571da7: push 1
        R.push((R.ebx >>> 0)); // 571da9: push ebx
        R.push(0x9); // 571daa: push 9
        R.push(0x18); // 571dac: push 0x18
        R.push(0xe); // 571dae: push 0xe
        R.push((R.esi >>> 0)); // 571db0: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 571db1: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571db6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571db9: push ebx
        R.push(0x2); // 571dba: push 2
        R.push(0x2); // 571dbc: push 2
        R.push(0x2); // 571dbe: push 2
        R.push((R.ebx >>> 0)); // 571dc0: push ebx
        R.push(0xe); // 571dc1: push 0xe
        R.push((R.esi >>> 0)); // 571dc3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571dc4: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571dc9: push ebx
        R.push(0x2); // 571dca: push 2
        R.push(0x2); // 571dcc: push 2
        R.push(0x2); // 571dce: push 2
        R.push(0x1); // 571dd0: push 1
        R.push(0xe); // 571dd2: push 0xe
        R.push((R.esi >>> 0)); // 571dd4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571dd5: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571dda: push ebx
        R.push(0xffffffff); // 571ddb: push -1
        R.push(0xffffffff); // 571ddd: push -1
        R.push(0xffffffff); // 571ddf: push -1
        R.push(0x2); // 571de1: push 2
        R.push(0xe); // 571de3: push 0xe
        R.push((R.esi >>> 0)); // 571de5: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571de6: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571deb: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571def: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571df2: push ebx
        R.push((R.eax >>> 0)); // 571df3: push eax
        R.push(0x1); // 571df4: push 1
        R.push(0x5); // 571df6: push 5
        R.push((R.ebx >>> 0)); // 571df8: push ebx
        R.push(0x9); // 571df9: push 9
        R.push(0x1c); // 571dfb: push 0x1c
        R.push(0xf); // 571dfd: push 0xf
        R.push((R.esi >>> 0)); // 571dff: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571e00: call 0x68a160
        R.push((R.ebx >>> 0)); // 571e05: push ebx
        R.push(0x2); // 571e06: push 2
        R.push(0x2); // 571e08: push 2
        R.push(0x4); // 571e0a: push 4
        R.push((R.ebx >>> 0)); // 571e0c: push ebx
        R.push(0xf); // 571e0d: push 0xf
        R.push((R.esi >>> 0)); // 571e0f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571e10: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571e15: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571e18: push ebx
        R.push(0x2); // 571e19: push 2
        R.push(0x1); // 571e1b: push 1
        R.push(0x6); // 571e1d: push 6
        R.push(0x1); // 571e1f: push 1
        R.push(0xf); // 571e21: push 0xf
        R.push((R.esi >>> 0)); // 571e23: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571e24: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571e29: push ebx
        R.push(0xffffffff); // 571e2a: push -1
        R.push(0xffffffff); // 571e2c: push -1
        R.push(0xffffffff); // 571e2e: push -1
        R.push(0x2); // 571e30: push 2
        R.push(0xf); // 571e32: push 0xf
        R.push((R.esi >>> 0)); // 571e34: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571e35: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571e3a: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571e3e: push ebx
        R.push((R.ecx >>> 0)); // 571e3f: push ecx
        R.push(0x1); // 571e40: push 1
        R.push(0x5); // 571e42: push 5
        R.push((R.ebx >>> 0)); // 571e44: push ebx
        R.push(0xa); // 571e45: push 0xa
        R.push(0x4); // 571e47: push 4
        R.push(0x10); // 571e49: push 0x10
        R.push((R.esi >>> 0)); // 571e4b: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571e4c: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571e51: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571e54: push ebx
        R.push(0x2); // 571e55: push 2
        R.push(0x1); // 571e57: push 1
        R.push(0x6); // 571e59: push 6
        R.push((R.ebx >>> 0)); // 571e5b: push ebx
        R.push(0x10); // 571e5c: push 0x10
        R.push((R.esi >>> 0)); // 571e5e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571e5f: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571e64: push ebx
        R.push(0xffffffff); // 571e65: push -1
        R.push(0xffffffff); // 571e67: push -1
        R.push(0xffffffff); // 571e69: push -1
        R.push(0x1); // 571e6b: push 1
        R.push(0x10); // 571e6d: push 0x10
        R.push((R.esi >>> 0)); // 571e6f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571e70: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571e75: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571e79: push ebx
        R.push((R.edx >>> 0)); // 571e7a: push edx
        R.push(0x1); // 571e7b: push 1
        R.push(0x5); // 571e7d: push 5
        R.push((R.ebx >>> 0)); // 571e7f: push ebx
        R.push(0xa); // 571e80: push 0xa
        R.push(0xb); // 571e82: push 0xb
        R.push(0x11); // 571e84: push 0x11
        R.push((R.esi >>> 0)); // 571e86: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571e87: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571e8c: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571e8f: push ebx
        R.push(0x2); // 571e90: push 2
        R.push(0x2); // 571e92: push 2
        R.push(0x4); // 571e94: push 4
        R.push((R.ebx >>> 0)); // 571e96: push ebx
        R.push(0x11); // 571e97: push 0x11
        R.push((R.esi >>> 0)); // 571e99: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571e9a: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571e9f: push ebx
        R.push(0x2); // 571ea0: push 2
        R.push(0x1); // 571ea2: push 1
        R.push(0x6); // 571ea4: push 6
        R.push(0x1); // 571ea6: push 1
        R.push(0x11); // 571ea8: push 0x11
        R.push((R.esi >>> 0)); // 571eaa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571eab: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571eb0: push ebx
        R.push(0xffffffff); // 571eb1: push -1
        R.push(0xffffffff); // 571eb3: push -1
        R.push(0xffffffff); // 571eb5: push -1
        R.push(0x2); // 571eb7: push 2
        R.push(0x11); // 571eb9: push 0x11
        R.push((R.esi >>> 0)); // 571ebb: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571ebc: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571ec1: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571ec5: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571ec8: push ebx
        R.push((R.eax >>> 0)); // 571ec9: push eax
        R.push(0x1); // 571eca: push 1
        R.push(0x5); // 571ecc: push 5
        R.push((R.ebx >>> 0)); // 571ece: push ebx
        R.push(0xa); // 571ecf: push 0xa
        R.push(0x12); // 571ed1: push 0x12
        R.push(0x12); // 571ed3: push 0x12
        R.push((R.esi >>> 0)); // 571ed5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571ed6: call 0x68a160
        R.push((R.ebx >>> 0)); // 571edb: push ebx
        R.push(0x2); // 571edc: push 2
        R.push(0x2); // 571ede: push 2
        R.push(0x4); // 571ee0: push 4
        R.push((R.ebx >>> 0)); // 571ee2: push ebx
        R.push(0x12); // 571ee3: push 0x12
        R.push((R.esi >>> 0)); // 571ee5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571ee6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571eeb: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571eee: push ebx
        R.push(0xffffffff); // 571eef: push -1
        R.push(0xffffffff); // 571ef1: push -1
        R.push(0xffffffff); // 571ef3: push -1
        R.push(0x1); // 571ef5: push 1
        R.push(0x12); // 571ef7: push 0x12
        R.push((R.esi >>> 0)); // 571ef9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571efa: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571eff: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571f03: push ebx
        R.push((R.ecx >>> 0)); // 571f04: push ecx
        R.push(0x1); // 571f05: push 1
        R.push(0x5); // 571f07: push 5
        R.push((R.ebx >>> 0)); // 571f09: push ebx
        R.push(0xa); // 571f0a: push 0xa
        R.push(0x19); // 571f0c: push 0x19
        R.push(0x13); // 571f0e: push 0x13
        R.push((R.esi >>> 0)); // 571f10: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 571f11: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571f16: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571f19: push ebx
        R.push(0x2); // 571f1a: push 2
        R.push(0x2); // 571f1c: push 2
        R.push(0x4); // 571f1e: push 4
        R.push((R.ebx >>> 0)); // 571f20: push ebx
        R.push(0x13); // 571f21: push 0x13
        R.push((R.esi >>> 0)); // 571f23: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571f24: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571f29: push ebx
        R.push(0xffffffff); // 571f2a: push -1
        R.push(0xffffffff); // 571f2c: push -1
        R.push(0xffffffff); // 571f2e: push -1
        R.push(0x1); // 571f30: push 1
        R.push(0x13); // 571f32: push 0x13
        R.push((R.esi >>> 0)); // 571f34: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571f35: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571f3a: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571f3e: push ebx
        R.push((R.edx >>> 0)); // 571f3f: push edx
        R.push(0x1); // 571f40: push 1
        R.push(0x5); // 571f42: push 5
        R.push((R.ebx >>> 0)); // 571f44: push ebx
        R.push(0xb); // 571f45: push 0xb
        R.push(0x2); // 571f47: push 2
        R.push(0x14); // 571f49: push 0x14
        R.push((R.esi >>> 0)); // 571f4b: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571f4c: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571f51: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571f54: push ebx
        R.push(0x2); // 571f55: push 2
        R.push(0x1); // 571f57: push 1
        R.push(0x6); // 571f59: push 6
        R.push((R.ebx >>> 0)); // 571f5b: push ebx
        R.push(0x14); // 571f5c: push 0x14
        R.push((R.esi >>> 0)); // 571f5e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571f5f: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571f64: push ebx
        R.push(0xffffffff); // 571f65: push -1
        R.push(0xffffffff); // 571f67: push -1
        R.push(0xffffffff); // 571f69: push -1
        R.push(0x1); // 571f6b: push 1
        R.push(0x14); // 571f6d: push 0x14
        R.push((R.esi >>> 0)); // 571f6f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571f70: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571f75: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 571f79: push ebx
        R.push((R.eax >>> 0)); // 571f7a: push eax
        R.push(0x1); // 571f7b: push 1
        R.push(0x5); // 571f7d: push 5
        R.push((R.ebx >>> 0)); // 571f7f: push ebx
        R.push(0xb); // 571f80: push 0xb
        R.push(0x9); // 571f82: push 9
        R.push(0x15); // 571f84: push 0x15
        R.push((R.esi >>> 0)); // 571f86: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 571f87: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 571f8c: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 571f8f: push ebx
        R.push(0x2); // 571f90: push 2
        R.push(0x2); // 571f92: push 2
        R.push(0x4); // 571f94: push 4
        R.push((R.ebx >>> 0)); // 571f96: push ebx
        R.push(0x15); // 571f97: push 0x15
        R.push((R.esi >>> 0)); // 571f99: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571f9a: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571f9f: push ebx
        R.push(0x2); // 571fa0: push 2
        R.push(0x1); // 571fa2: push 1
        R.push(0x6); // 571fa4: push 6
        R.push(0x1); // 571fa6: push 1
        R.push(0x15); // 571fa8: push 0x15
        R.push((R.esi >>> 0)); // 571faa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 571fab: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 571fb0: push ebx
        R.push(0xffffffff); // 571fb1: push -1
        R.push(0xffffffff); // 571fb3: push -1
        R.push(0xffffffff); // 571fb5: push -1
        R.push(0x2); // 571fb7: push 2
        R.push(0x15); // 571fb9: push 0x15
        R.push((R.esi >>> 0)); // 571fbb: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 571fbc: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571fc1: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 571fc5: add esp, 0x54
        R.push((R.ebx >>> 0)); // 571fc8: push ebx
        R.push((R.ecx >>> 0)); // 571fc9: push ecx
        R.push(0x1); // 571fca: push 1
        R.push(0x5); // 571fcc: push 5
        R.push((R.ebx >>> 0)); // 571fce: push ebx
        R.push(0xb); // 571fcf: push 0xb
        R.push(0x10); // 571fd1: push 0x10
        R.push(0x16); // 571fd3: push 0x16
        R.push((R.esi >>> 0)); // 571fd5: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 571fd6: call 0x68a160
        R.push((R.ebx >>> 0)); // 571fdb: push ebx
        R.push(0x2); // 571fdc: push 2
        R.push(0x1); // 571fde: push 1
        R.push(0x6); // 571fe0: push 6
        R.push((R.ebx >>> 0)); // 571fe2: push ebx
        R.push(0x16); // 571fe3: push 0x16
        R.push((R.esi >>> 0)); // 571fe5: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 571fe6: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 571feb: add esp, 0x40
        R.push((R.ebx >>> 0)); // 571fee: push ebx
        R.push(0xffffffff); // 571fef: push -1
        R.push(0xffffffff); // 571ff1: push -1
        R.push(0xffffffff); // 571ff3: push -1
        R.push(0x1); // 571ff5: push 1
        R.push(0x16); // 571ff7: push 0x16
        R.push((R.esi >>> 0)); // 571ff9: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 571ffa: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 571fff: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 572003: add esp, 0x1c
        R.push(0xffffffff); // 572006: push -1
        R.push((R.edx >>> 0)); // 572008: push edx
        R.push(0xb); // 572009: push 0xb
        R.push(0x1); // 57200b: push 1
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 57200d: lea ecx, [esp + 0x1c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 572011: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x596) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572016: mov cx, word ptr [esi + 0x596]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 57201d: sub cx, word ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 572020: inc ecx
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 572021: movsx eax, cx
        R.eax = (R.add((R.eax >>> 0), 0xfffffff3, 32)) | 0; // 572024: add eax, -0xd
        R.sub((R.eax >>> 0), 0x6, 32); // 572027: cmp eax, 6
        if (!R.cBE) { pc = 0x572426; continue; } // 57202a: ja 0x572426
        pc = 0x572030; continue;
      case 0x572030:
        pc = [0x572037, 0x5720c9, 0x57215b, 0x5721ed, 0x57227f, 0x572311, 0x572379][R.eax >>> 0]; continue; // 572030: jmp dword ptr [eax*4 + 0x572bd0]
      case 0x572037:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572037: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57203b: push ebx
        R.push((R.edx >>> 0)); // 57203c: push edx
        R.push(0x1); // 57203d: push 1
        R.push(0xffffffff); // 57203f: push -1
        R.push((R.ebx >>> 0)); // 572041: push ebx
        R.push(0xb); // 572042: push 0xb
        R.push(0x14); // 572044: push 0x14
        R.push(0x17); // 572046: push 0x17
        R.push((R.esi >>> 0)); // 572048: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572049: call 0x68a160
        R.push((R.ebx >>> 0)); // 57204e: push ebx
        R.push(0xffffffff); // 57204f: push -1
        R.push(0xffffffff); // 572051: push -1
        R.push(0xffffffff); // 572053: push -1
        R.push((R.ebx >>> 0)); // 572055: push ebx
        R.push(0x17); // 572056: push 0x17
        R.push((R.esi >>> 0)); // 572058: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572059: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57205e: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572062: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572065: push ebx
        R.push((R.eax >>> 0)); // 572066: push eax
        R.push(0x1); // 572067: push 1
        R.push(0xffffffff); // 572069: push -1
        R.push((R.ebx >>> 0)); // 57206b: push ebx
        R.push(0xb); // 57206c: push 0xb
        R.push(0x1b); // 57206e: push 0x1b
        R.push(0x18); // 572070: push 0x18
        R.push((R.esi >>> 0)); // 572072: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572073: call 0x68a160
        R.push((R.ebx >>> 0)); // 572078: push ebx
        R.push(0xffffffff); // 572079: push -1
        R.push(0xffffffff); // 57207b: push -1
        R.push(0xffffffff); // 57207d: push -1
        R.push((R.ebx >>> 0)); // 57207f: push ebx
        R.push(0x18); // 572080: push 0x18
        R.push((R.esi >>> 0)); // 572082: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572083: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572088: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57208c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57208f: push ebx
        R.push((R.ecx >>> 0)); // 572090: push ecx
        R.push(0x2); // 572091: push 2
        R.push(0xffffffff); // 572093: push -1
        R.push((R.ebx >>> 0)); // 572095: push ebx
        R.push(0xb); // 572096: push 0xb
        R.push(0x1e); // 572098: push 0x1e
        R.push(0x19); // 57209a: push 0x19
        R.push((R.esi >>> 0)); // 57209c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57209d: call 0x68a160
        R.push((R.ebx >>> 0)); // 5720a2: push ebx
        R.push(0xffffffff); // 5720a3: push -1
        R.push(0xffffffff); // 5720a5: push -1
        R.push(0xffffffff); // 5720a7: push -1
        R.push((R.ebx >>> 0)); // 5720a9: push ebx
        R.push(0x19); // 5720aa: push 0x19
        R.push((R.esi >>> 0)); // 5720ac: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5720ad: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5720b2: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5720b6: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5720b9: push ebx
        R.push((R.edx >>> 0)); // 5720ba: push edx
        R.push(0x1); // 5720bb: push 1
        R.push(0xffffffff); // 5720bd: push -1
        R.push(0x1); // 5720bf: push 1
        R.push((R.ebx >>> 0)); // 5720c1: push ebx
        R.push(0x3); // 5720c2: push 3
        pc = 0x572406; continue; // 5720c4: jmp 0x572406
      case 0x5720c9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5720c9: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5720cd: push ebx
        R.push((R.eax >>> 0)); // 5720ce: push eax
        R.push(0x1); // 5720cf: push 1
        R.push(0xffffffff); // 5720d1: push -1
        R.push((R.ebx >>> 0)); // 5720d3: push ebx
        R.push(0xb); // 5720d4: push 0xb
        R.push(0x15); // 5720d6: push 0x15
        R.push(0x17); // 5720d8: push 0x17
        R.push((R.esi >>> 0)); // 5720da: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5720db: call 0x68a160
        R.push((R.ebx >>> 0)); // 5720e0: push ebx
        R.push(0xffffffff); // 5720e1: push -1
        R.push(0xffffffff); // 5720e3: push -1
        R.push(0xffffffff); // 5720e5: push -1
        R.push((R.ebx >>> 0)); // 5720e7: push ebx
        R.push(0x17); // 5720e8: push 0x17
        R.push((R.esi >>> 0)); // 5720ea: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5720eb: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5720f0: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5720f4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5720f7: push ebx
        R.push((R.ecx >>> 0)); // 5720f8: push ecx
        R.push(0x1); // 5720f9: push 1
        R.push(0xffffffff); // 5720fb: push -1
        R.push((R.ebx >>> 0)); // 5720fd: push ebx
        R.push(0xb); // 5720fe: push 0xb
        R.push(0x1a); // 572100: push 0x1a
        R.push(0x18); // 572102: push 0x18
        R.push((R.esi >>> 0)); // 572104: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572105: call 0x68a160
        R.push((R.ebx >>> 0)); // 57210a: push ebx
        R.push(0xffffffff); // 57210b: push -1
        R.push(0xffffffff); // 57210d: push -1
        R.push(0xffffffff); // 57210f: push -1
        R.push((R.ebx >>> 0)); // 572111: push ebx
        R.push(0x18); // 572112: push 0x18
        R.push((R.esi >>> 0)); // 572114: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572115: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57211a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57211e: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572121: push ebx
        R.push((R.edx >>> 0)); // 572122: push edx
        R.push(0x1); // 572123: push 1
        R.push(0xffffffff); // 572125: push -1
        R.push((R.ebx >>> 0)); // 572127: push ebx
        R.push(0xb); // 572128: push 0xb
        R.push(0x1c); // 57212a: push 0x1c
        R.push(0x19); // 57212c: push 0x19
        R.push((R.esi >>> 0)); // 57212e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57212f: call 0x68a160
        R.push((R.ebx >>> 0)); // 572134: push ebx
        R.push(0xffffffff); // 572135: push -1
        R.push(0xffffffff); // 572137: push -1
        R.push(0xffffffff); // 572139: push -1
        R.push((R.ebx >>> 0)); // 57213b: push ebx
        R.push(0x19); // 57213c: push 0x19
        R.push((R.esi >>> 0)); // 57213e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57213f: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572144: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572148: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57214b: push ebx
        R.push((R.eax >>> 0)); // 57214c: push eax
        R.push(0x1); // 57214d: push 1
        R.push(0xffffffff); // 57214f: push -1
        R.push(0x1); // 572151: push 1
        R.push((R.ebx >>> 0)); // 572153: push ebx
        R.push(0x1); // 572154: push 1
        pc = 0x572406; continue; // 572156: jmp 0x572406
      case 0x57215b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57215b: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57215f: push ebx
        R.push((R.ecx >>> 0)); // 572160: push ecx
        R.push(0x1); // 572161: push 1
        R.push(0xffffffff); // 572163: push -1
        R.push((R.ebx >>> 0)); // 572165: push ebx
        R.push(0xb); // 572166: push 0xb
        R.push(0x16); // 572168: push 0x16
        R.push(0x17); // 57216a: push 0x17
        R.push((R.esi >>> 0)); // 57216c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57216d: call 0x68a160
        R.push((R.ebx >>> 0)); // 572172: push ebx
        R.push(0xffffffff); // 572173: push -1
        R.push(0xffffffff); // 572175: push -1
        R.push(0xffffffff); // 572177: push -1
        R.push((R.ebx >>> 0)); // 572179: push ebx
        R.push(0x17); // 57217a: push 0x17
        R.push((R.esi >>> 0)); // 57217c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57217d: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572182: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572186: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572189: push ebx
        R.push((R.edx >>> 0)); // 57218a: push edx
        R.push(0x1); // 57218b: push 1
        R.push(0xffffffff); // 57218d: push -1
        R.push((R.ebx >>> 0)); // 57218f: push ebx
        R.push(0xb); // 572190: push 0xb
        R.push(0x1a); // 572192: push 0x1a
        R.push(0x18); // 572194: push 0x18
        R.push((R.esi >>> 0)); // 572196: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572197: call 0x68a160
        R.push((R.ebx >>> 0)); // 57219c: push ebx
        R.push(0xffffffff); // 57219d: push -1
        R.push(0xffffffff); // 57219f: push -1
        R.push(0xffffffff); // 5721a1: push -1
        R.push((R.ebx >>> 0)); // 5721a3: push ebx
        R.push(0x18); // 5721a4: push 0x18
        R.push((R.esi >>> 0)); // 5721a6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5721a7: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5721ac: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5721b0: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5721b3: push ebx
        R.push((R.eax >>> 0)); // 5721b4: push eax
        R.push(0x1); // 5721b5: push 1
        R.push(0xffffffff); // 5721b7: push -1
        R.push((R.ebx >>> 0)); // 5721b9: push ebx
        R.push(0xb); // 5721ba: push 0xb
        R.push(0x1d); // 5721bc: push 0x1d
        pc = 0x5721be; continue;
      case 0x5721be:
        R.push(0x19); // 5721be: push 0x19
        R.push((R.esi >>> 0)); // 5721c0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5721c1: call 0x68a160
        R.push((R.ebx >>> 0)); // 5721c6: push ebx
        R.push(0xffffffff); // 5721c7: push -1
        R.push(0xffffffff); // 5721c9: push -1
        R.push(0xffffffff); // 5721cb: push -1
        R.push((R.ebx >>> 0)); // 5721cd: push ebx
        R.push(0x19); // 5721ce: push 0x19
        R.push((R.esi >>> 0)); // 5721d0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5721d1: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5721d6: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5721da: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5721dd: push ebx
        R.push((R.ecx >>> 0)); // 5721de: push ecx
        R.push(0x1); // 5721df: push 1
        R.push(0xffffffff); // 5721e1: push -1
        R.push(0x1); // 5721e3: push 1
        R.push((R.ebx >>> 0)); // 5721e5: push ebx
        R.push(0x1); // 5721e6: push 1
        pc = 0x572406; continue; // 5721e8: jmp 0x572406
      case 0x5721ed:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5721ed: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5721f1: push ebx
        R.push((R.edx >>> 0)); // 5721f2: push edx
        R.push(0x1); // 5721f3: push 1
        R.push(0xffffffff); // 5721f5: push -1
        R.push((R.ebx >>> 0)); // 5721f7: push ebx
        R.push(0xb); // 5721f8: push 0xb
        R.push(0x17); // 5721fa: push 0x17
        R.push(0x17); // 5721fc: push 0x17
        R.push((R.esi >>> 0)); // 5721fe: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5721ff: call 0x68a160
        R.push((R.ebx >>> 0)); // 572204: push ebx
        R.push(0xffffffff); // 572205: push -1
        R.push(0xffffffff); // 572207: push -1
        R.push(0xffffffff); // 572209: push -1
        R.push((R.ebx >>> 0)); // 57220b: push ebx
        R.push(0x17); // 57220c: push 0x17
        R.push((R.esi >>> 0)); // 57220e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57220f: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572214: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572218: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57221b: push ebx
        R.push((R.eax >>> 0)); // 57221c: push eax
        R.push(0x1); // 57221d: push 1
        R.push(0xffffffff); // 57221f: push -1
        R.push((R.ebx >>> 0)); // 572221: push ebx
        R.push(0xb); // 572222: push 0xb
        R.push(0x1a); // 572224: push 0x1a
        R.push(0x18); // 572226: push 0x18
        R.push((R.esi >>> 0)); // 572228: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572229: call 0x68a160
        R.push((R.ebx >>> 0)); // 57222e: push ebx
        R.push(0xffffffff); // 57222f: push -1
        R.push(0xffffffff); // 572231: push -1
        R.push(0xffffffff); // 572233: push -1
        R.push((R.ebx >>> 0)); // 572235: push ebx
        R.push(0x18); // 572236: push 0x18
        R.push((R.esi >>> 0)); // 572238: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572239: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57223e: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572242: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572245: push ebx
        R.push((R.ecx >>> 0)); // 572246: push ecx
        R.push(0x1); // 572247: push 1
        R.push(0xffffffff); // 572249: push -1
        R.push((R.ebx >>> 0)); // 57224b: push ebx
        R.push(0xb); // 57224c: push 0xb
        R.push(0x1e); // 57224e: push 0x1e
        R.push(0x19); // 572250: push 0x19
        R.push((R.esi >>> 0)); // 572252: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572253: call 0x68a160
        R.push((R.ebx >>> 0)); // 572258: push ebx
        R.push(0xffffffff); // 572259: push -1
        R.push(0xffffffff); // 57225b: push -1
        R.push(0xffffffff); // 57225d: push -1
        R.push((R.ebx >>> 0)); // 57225f: push ebx
        R.push(0x19); // 572260: push 0x19
        R.push((R.esi >>> 0)); // 572262: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572263: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572268: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57226c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57226f: push ebx
        R.push((R.edx >>> 0)); // 572270: push edx
        R.push(0x1); // 572271: push 1
        R.push(0xffffffff); // 572273: push -1
        R.push(0x1); // 572275: push 1
        R.push((R.ebx >>> 0)); // 572277: push ebx
        R.push(0x1); // 572278: push 1
        pc = 0x572406; continue; // 57227a: jmp 0x572406
      case 0x57227f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57227f: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572283: push ebx
        R.push((R.eax >>> 0)); // 572284: push eax
        R.push(0x2); // 572285: push 2
        R.push(0xffffffff); // 572287: push -1
        R.push((R.ebx >>> 0)); // 572289: push ebx
        R.push(0xb); // 57228a: push 0xb
        R.push(0x15); // 57228c: push 0x15
        R.push(0x17); // 57228e: push 0x17
        R.push((R.esi >>> 0)); // 572290: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572291: call 0x68a160
        R.push((R.ebx >>> 0)); // 572296: push ebx
        R.push(0xffffffff); // 572297: push -1
        R.push(0xffffffff); // 572299: push -1
        R.push(0xffffffff); // 57229b: push -1
        R.push((R.ebx >>> 0)); // 57229d: push ebx
        R.push(0x17); // 57229e: push 0x17
        R.push((R.esi >>> 0)); // 5722a0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5722a1: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5722a6: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5722aa: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5722ad: push ebx
        R.push((R.ecx >>> 0)); // 5722ae: push ecx
        R.push(0x1); // 5722af: push 1
        R.push(0xffffffff); // 5722b1: push -1
        R.push((R.ebx >>> 0)); // 5722b3: push ebx
        R.push(0xb); // 5722b4: push 0xb
        R.push(0x1a); // 5722b6: push 0x1a
        R.push(0x18); // 5722b8: push 0x18
        R.push((R.esi >>> 0)); // 5722ba: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5722bb: call 0x68a160
        R.push((R.ebx >>> 0)); // 5722c0: push ebx
        R.push(0xffffffff); // 5722c1: push -1
        R.push(0xffffffff); // 5722c3: push -1
        R.push(0xffffffff); // 5722c5: push -1
        R.push((R.ebx >>> 0)); // 5722c7: push ebx
        R.push(0x18); // 5722c8: push 0x18
        R.push((R.esi >>> 0)); // 5722ca: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5722cb: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5722d0: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5722d4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5722d7: push ebx
        R.push((R.edx >>> 0)); // 5722d8: push edx
        R.push(0x1); // 5722d9: push 1
        R.push(0xffffffff); // 5722db: push -1
        R.push((R.ebx >>> 0)); // 5722dd: push ebx
        R.push(0xb); // 5722de: push 0xb
        R.push(0x1f); // 5722e0: push 0x1f
        R.push(0x19); // 5722e2: push 0x19
        R.push((R.esi >>> 0)); // 5722e4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5722e5: call 0x68a160
        R.push((R.ebx >>> 0)); // 5722ea: push ebx
        R.push(0xffffffff); // 5722eb: push -1
        R.push(0xffffffff); // 5722ed: push -1
        R.push(0xffffffff); // 5722ef: push -1
        R.push((R.ebx >>> 0)); // 5722f1: push ebx
        R.push(0x19); // 5722f2: push 0x19
        R.push((R.esi >>> 0)); // 5722f4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5722f5: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5722fa: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5722fe: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572301: push ebx
        R.push((R.eax >>> 0)); // 572302: push eax
        R.push(0x2); // 572303: push 2
        R.push(0xffffffff); // 572305: push -1
        R.push(0x1); // 572307: push 1
        R.push((R.ebx >>> 0)); // 572309: push ebx
        R.push(0x4); // 57230a: push 4
        pc = 0x572406; continue; // 57230c: jmp 0x572406
      case 0x572311:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572311: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572315: push ebx
        R.push((R.ecx >>> 0)); // 572316: push ecx
        R.push(0x2); // 572317: push 2
        R.push(0xffffffff); // 572319: push -1
        R.push((R.ebx >>> 0)); // 57231b: push ebx
        R.push(0xb); // 57231c: push 0xb
        R.push(0x16); // 57231e: push 0x16
        R.push(0x17); // 572320: push 0x17
        R.push((R.esi >>> 0)); // 572322: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572323: call 0x68a160
        R.push((R.ebx >>> 0)); // 572328: push ebx
        R.push(0xffffffff); // 572329: push -1
        R.push(0xffffffff); // 57232b: push -1
        R.push(0xffffffff); // 57232d: push -1
        R.push((R.ebx >>> 0)); // 57232f: push ebx
        R.push(0x17); // 572330: push 0x17
        R.push((R.esi >>> 0)); // 572332: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572333: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572338: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57233c: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57233f: push ebx
        R.push((R.edx >>> 0)); // 572340: push edx
        R.push(0x1); // 572341: push 1
        R.push(0xffffffff); // 572343: push -1
        R.push((R.ebx >>> 0)); // 572345: push ebx
        R.push(0xb); // 572346: push 0xb
        R.push(0x1a); // 572348: push 0x1a
        R.push(0x18); // 57234a: push 0x18
        R.push((R.esi >>> 0)); // 57234c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57234d: call 0x68a160
        R.push((R.ebx >>> 0)); // 572352: push ebx
        R.push(0xffffffff); // 572353: push -1
        R.push(0xffffffff); // 572355: push -1
        R.push(0xffffffff); // 572357: push -1
        R.push((R.ebx >>> 0)); // 572359: push ebx
        R.push(0x18); // 57235a: push 0x18
        R.push((R.esi >>> 0)); // 57235c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57235d: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572362: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572366: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572369: push ebx
        R.push((R.eax >>> 0)); // 57236a: push eax
        R.push(0x2); // 57236b: push 2
        R.push(0xffffffff); // 57236d: push -1
        R.push((R.ebx >>> 0)); // 57236f: push ebx
        R.push(0xb); // 572370: push 0xb
        R.push(0x1c); // 572372: push 0x1c
        pc = 0x5721be; continue; // 572374: jmp 0x5721be
      case 0x572379:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572379: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57237d: push ebx
        R.push((R.edx >>> 0)); // 57237e: push edx
        R.push(0x1); // 57237f: push 1
        R.push(0xffffffff); // 572381: push -1
        R.push((R.ebx >>> 0)); // 572383: push ebx
        R.push(0xb); // 572384: push 0xb
        R.push(0x1a); // 572386: push 0x1a
        R.push(0x17); // 572388: push 0x17
        R.push((R.esi >>> 0)); // 57238a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57238b: call 0x68a160
        R.push((R.ebx >>> 0)); // 572390: push ebx
        R.push(0xffffffff); // 572391: push -1
        R.push(0xffffffff); // 572393: push -1
        R.push(0xffffffff); // 572395: push -1
        R.push((R.ebx >>> 0)); // 572397: push ebx
        R.push(0x17); // 572398: push 0x17
        R.push((R.esi >>> 0)); // 57239a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57239b: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5723a0: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5723a4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5723a7: push ebx
        R.push((R.eax >>> 0)); // 5723a8: push eax
        R.push(0x2); // 5723a9: push 2
        R.push(0xffffffff); // 5723ab: push -1
        R.push((R.ebx >>> 0)); // 5723ad: push ebx
        R.push(0xb); // 5723ae: push 0xb
        R.push(0x1c); // 5723b0: push 0x1c
        R.push(0x18); // 5723b2: push 0x18
        R.push((R.esi >>> 0)); // 5723b4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5723b5: call 0x68a160
        R.push((R.ebx >>> 0)); // 5723ba: push ebx
        R.push(0xffffffff); // 5723bb: push -1
        R.push(0xffffffff); // 5723bd: push -1
        R.push(0xffffffff); // 5723bf: push -1
        R.push((R.ebx >>> 0)); // 5723c1: push ebx
        R.push(0x18); // 5723c2: push 0x18
        R.push((R.esi >>> 0)); // 5723c4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5723c5: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5723ca: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5723ce: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5723d1: push ebx
        R.push((R.ecx >>> 0)); // 5723d2: push ecx
        R.push(0x1); // 5723d3: push 1
        R.push(0xffffffff); // 5723d5: push -1
        R.push(0x1); // 5723d7: push 1
        R.push((R.ebx >>> 0)); // 5723d9: push ebx
        R.push(0x2); // 5723da: push 2
        R.push(0x19); // 5723dc: push 0x19
        R.push((R.esi >>> 0)); // 5723de: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5723df: call 0x68a160
        R.push((R.ebx >>> 0)); // 5723e4: push ebx
        R.push(0xffffffff); // 5723e5: push -1
        R.push(0xffffffff); // 5723e7: push -1
        R.push(0xffffffff); // 5723e9: push -1
        R.push((R.ebx >>> 0)); // 5723eb: push ebx
        R.push(0x19); // 5723ec: push 0x19
        R.push((R.esi >>> 0)); // 5723ee: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5723ef: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5723f4: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5723f8: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5723fb: push ebx
        R.push((R.edx >>> 0)); // 5723fc: push edx
        R.push(0x2); // 5723fd: push 2
        R.push(0xffffffff); // 5723ff: push -1
        R.push(0x1); // 572401: push 1
        R.push((R.ebx >>> 0)); // 572403: push ebx
        R.push(0x5); // 572404: push 5
        pc = 0x572406; continue;
      case 0x572406:
        R.push(0x1a); // 572406: push 0x1a
        R.push((R.esi >>> 0)); // 572408: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572409: call 0x68a160
        R.push((R.ebx >>> 0)); // 57240e: push ebx
        R.push(0xffffffff); // 57240f: push -1
        R.push(0xffffffff); // 572411: push -1
        R.push(0xffffffff); // 572413: push -1
        R.push((R.ebx >>> 0)); // 572415: push ebx
        R.push(0x1a); // 572416: push 0x1a
        R.push((R.esi >>> 0)); // 572418: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572419: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57241e: add esp, 0x40
        pc = 0x572529; continue; // 572421: jmp 0x572529
      case 0x572426:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 572426: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 57242d: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 572431: push eax
        R.push((R.ecx >>> 0)); // 572432: push ecx
        R.push((R.ebx >>> 0)); // 572433: push ebx
        R.push((R.ebx >>> 0)); // 572434: push ebx
        R.push(0x9c4374); // 572435: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57243a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57243f: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 572442: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 572449: lea eax, [esp + 0x14]
        R.push(0x17c); // 57244d: push 0x17c
        R.push((R.edx >>> 0)); // 572452: push edx
        R.push((R.eax >>> 0)); // 572453: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 572454: call 0x90d130
        R.push((R.eax >>> 0)); // 572459: push eax
        R.push(0x9870e8); // 57245a: push 0x9870e8
        R.push(0xae24d0); // 57245f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 572464: call 0x944c9f
        R.push((R.ebx >>> 0)); // 572469: push ebx
        R.push(0xae24d0); // 57246a: push 0xae24d0
        R.push(0x9870e0); // 57246f: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 572474: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 572479: mov dword ptr [0xb67a34], ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57247f: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572483: push ebx
        R.push((R.ecx >>> 0)); // 572484: push ecx
        R.push(0x1); // 572485: push 1
        R.push(0x5); // 572487: push 5
        R.push((R.ebx >>> 0)); // 572489: push ebx
        R.push(0xb); // 57248a: push 0xb
        R.push(0x1a); // 57248c: push 0x1a
        R.push(0x17); // 57248e: push 0x17
        R.push((R.esi >>> 0)); // 572490: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 572491: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 572496: add esp, 0x48
        R.push((R.ebx >>> 0)); // 572499: push ebx
        R.push(0xffffffff); // 57249a: push -1
        R.push(0xffffffff); // 57249c: push -1
        R.push(0xffffffff); // 57249e: push -1
        R.push((R.ebx >>> 0)); // 5724a0: push ebx
        R.push(0x17); // 5724a1: push 0x17
        R.push((R.esi >>> 0)); // 5724a3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5724a4: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5724a9: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5724ad: push ebx
        R.push((R.edx >>> 0)); // 5724ae: push edx
        R.push(0x2); // 5724af: push 2
        R.push((R.ebx >>> 0)); // 5724b1: push ebx
        R.push((R.ebx >>> 0)); // 5724b2: push ebx
        R.push(0xb); // 5724b3: push 0xb
        R.push(0x1c); // 5724b5: push 0x1c
        R.push(0x18); // 5724b7: push 0x18
        R.push((R.esi >>> 0)); // 5724b9: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5724ba: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5724bf: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5724c2: push ebx
        R.push(0xffffffff); // 5724c3: push -1
        R.push(0xffffffff); // 5724c5: push -1
        R.push(0xffffffff); // 5724c7: push -1
        R.push((R.ebx >>> 0)); // 5724c9: push ebx
        R.push(0x18); // 5724ca: push 0x18
        R.push((R.esi >>> 0)); // 5724cc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5724cd: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5724d2: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5724d6: push ebx
        R.push((R.eax >>> 0)); // 5724d7: push eax
        R.push(0x1); // 5724d8: push 1
        R.push(0xffffffff); // 5724da: push -1
        R.push(0x1); // 5724dc: push 1
        R.push((R.ebx >>> 0)); // 5724de: push ebx
        R.push(0x2); // 5724df: push 2
        R.push(0x19); // 5724e1: push 0x19
        R.push((R.esi >>> 0)); // 5724e3: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5724e4: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5724e9: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5724ec: push ebx
        R.push(0xffffffff); // 5724ed: push -1
        R.push(0xffffffff); // 5724ef: push -1
        R.push(0xffffffff); // 5724f1: push -1
        R.push((R.ebx >>> 0)); // 5724f3: push ebx
        R.push(0x19); // 5724f4: push 0x19
        R.push((R.esi >>> 0)); // 5724f6: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5724f7: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5724fc: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572500: push ebx
        R.push((R.ecx >>> 0)); // 572501: push ecx
        R.push(0x2); // 572502: push 2
        R.push(0xffffffff); // 572504: push -1
        R.push(0x1); // 572506: push 1
        R.push((R.ebx >>> 0)); // 572508: push ebx
        R.push(0x5); // 572509: push 5
        R.push(0x1a); // 57250b: push 0x1a
        R.push((R.esi >>> 0)); // 57250d: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 57250e: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572513: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572516: push ebx
        R.push(0xffffffff); // 572517: push -1
        R.push(0xffffffff); // 572519: push -1
        R.push(0xffffffff); // 57251b: push -1
        R.push((R.ebx >>> 0)); // 57251d: push ebx
        R.push(0x1a); // 57251e: push 0x1a
        R.push((R.esi >>> 0)); // 572520: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 572521: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 572526: add esp, 0x1c
        pc = 0x572529; continue;
      case 0x572529:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572529: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57252d: push ebx
        R.push((R.edx >>> 0)); // 57252e: push edx
        R.push(0x1); // 57252f: push 1
        R.push(0x5); // 572531: push 5
        R.push(0x1); // 572533: push 1
        R.push((R.ebx >>> 0)); // 572535: push ebx
        R.push(0xd); // 572536: push 0xd
        R.push(0x1b); // 572538: push 0x1b
        R.push((R.esi >>> 0)); // 57253a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57253b: call 0x68a160
        R.push((R.ebx >>> 0)); // 572540: push ebx
        R.push(0x2); // 572541: push 2
        R.push(0x2); // 572543: push 2
        R.push(0x4); // 572545: push 4
        R.push((R.ebx >>> 0)); // 572547: push ebx
        R.push(0x1b); // 572548: push 0x1b
        R.push((R.esi >>> 0)); // 57254a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57254b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572550: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572553: push ebx
        R.push(0x2); // 572554: push 2
        R.push(0x1); // 572556: push 1
        R.push(0x6); // 572558: push 6
        R.push(0x1); // 57255a: push 1
        R.push(0x1b); // 57255c: push 0x1b
        R.push((R.esi >>> 0)); // 57255e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57255f: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572564: push ebx
        R.push(0xffffffff); // 572565: push -1
        R.push(0xffffffff); // 572567: push -1
        R.push(0xffffffff); // 572569: push -1
        R.push(0x2); // 57256b: push 2
        R.push(0x1b); // 57256d: push 0x1b
        R.push((R.esi >>> 0)); // 57256f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572570: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572575: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572579: push ebx
        R.push((R.eax >>> 0)); // 57257a: push eax
        R.push(0x1); // 57257b: push 1
        R.push(0x5); // 57257d: push 5
        R.push(0x1); // 57257f: push 1
        R.push((R.ebx >>> 0)); // 572581: push ebx
        R.push(0x14); // 572582: push 0x14
        R.push(0x1c); // 572584: push 0x1c
        R.push((R.esi >>> 0)); // 572586: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 572587: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 57258c: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 57258f: push ebx
        R.push(0x2); // 572590: push 2
        R.push(0x2); // 572592: push 2
        R.push(0x4); // 572594: push 4
        R.push((R.ebx >>> 0)); // 572596: push ebx
        R.push(0x1c); // 572597: push 0x1c
        R.push((R.esi >>> 0)); // 572599: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57259a: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 57259f: push ebx
        R.push(0x2); // 5725a0: push 2
        R.push(0x1); // 5725a2: push 1
        R.push(0x6); // 5725a4: push 6
        R.push(0x1); // 5725a6: push 1
        R.push(0x1c); // 5725a8: push 0x1c
        R.push((R.esi >>> 0)); // 5725aa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5725ab: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5725b0: push ebx
        R.push(0xffffffff); // 5725b1: push -1
        R.push(0xffffffff); // 5725b3: push -1
        R.push(0xffffffff); // 5725b5: push -1
        R.push(0x2); // 5725b7: push 2
        R.push(0x1c); // 5725b9: push 0x1c
        R.push((R.esi >>> 0)); // 5725bb: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5725bc: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5725c1: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5725c5: add esp, 0x54
        R.push((R.ebx >>> 0)); // 5725c8: push ebx
        R.push((R.ecx >>> 0)); // 5725c9: push ecx
        R.push(0x1); // 5725ca: push 1
        R.push(0x5); // 5725cc: push 5
        R.push(0x1); // 5725ce: push 1
        R.push(0x1); // 5725d0: push 1
        R.push(0x3); // 5725d2: push 3
        R.push(0x1d); // 5725d4: push 0x1d
        R.push((R.esi >>> 0)); // 5725d6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5725d7: call 0x68a160
        R.push((R.ebx >>> 0)); // 5725dc: push ebx
        R.push(0x2); // 5725dd: push 2
        R.push(0x2); // 5725df: push 2
        R.push(0x4); // 5725e1: push 4
        R.push((R.ebx >>> 0)); // 5725e3: push ebx
        R.push(0x1d); // 5725e4: push 0x1d
        R.push((R.esi >>> 0)); // 5725e6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 5725e7: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5725ec: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5725ef: push ebx
        R.push(0x2); // 5725f0: push 2
        R.push(0x1); // 5725f2: push 1
        R.push(0x6); // 5725f4: push 6
        R.push(0x1); // 5725f6: push 1
        R.push(0x1d); // 5725f8: push 0x1d
        R.push((R.esi >>> 0)); // 5725fa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5725fb: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572600: push ebx
        R.push(0xffffffff); // 572601: push -1
        R.push(0xffffffff); // 572603: push -1
        R.push(0xffffffff); // 572605: push -1
        R.push(0x2); // 572607: push 2
        R.push(0x1d); // 572609: push 0x1d
        R.push((R.esi >>> 0)); // 57260b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57260c: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572611: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572615: push ebx
        R.push((R.edx >>> 0)); // 572616: push edx
        R.push(0x1); // 572617: push 1
        R.push(0x5); // 572619: push 5
        R.push(0x1); // 57261b: push 1
        R.push(0x1); // 57261d: push 1
        R.push(0xa); // 57261f: push 0xa
        R.push(0x1e); // 572621: push 0x1e
        R.push((R.esi >>> 0)); // 572623: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 572624: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 572629: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 57262c: push ebx
        R.push(0x2); // 57262d: push 2
        R.push(0x2); // 57262f: push 2
        R.push(0x4); // 572631: push 4
        R.push((R.ebx >>> 0)); // 572633: push ebx
        R.push(0x1e); // 572634: push 0x1e
        R.push((R.esi >>> 0)); // 572636: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572637: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 57263c: push ebx
        R.push(0x2); // 57263d: push 2
        R.push(0x1); // 57263f: push 1
        R.push(0x6); // 572641: push 6
        R.push(0x1); // 572643: push 1
        R.push(0x1e); // 572645: push 0x1e
        R.push((R.esi >>> 0)); // 572647: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572648: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 57264d: push ebx
        R.push(0xffffffff); // 57264e: push -1
        R.push(0xffffffff); // 572650: push -1
        R.push(0xffffffff); // 572652: push -1
        R.push(0x2); // 572654: push 2
        R.push(0x1e); // 572656: push 0x1e
        R.push((R.esi >>> 0)); // 572658: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 572659: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57265e: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 572662: add esp, 0x54
        R.push((R.ebx >>> 0)); // 572665: push ebx
        R.push((R.eax >>> 0)); // 572666: push eax
        R.push(0x1); // 572667: push 1
        R.push(0x5); // 572669: push 5
        R.push(0x1); // 57266b: push 1
        R.push(0x1); // 57266d: push 1
        R.push(0x11); // 57266f: push 0x11
        R.push(0x1f); // 572671: push 0x1f
        R.push((R.esi >>> 0)); // 572673: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572674: call 0x68a160
        R.push((R.ebx >>> 0)); // 572679: push ebx
        R.push(0x2); // 57267a: push 2
        R.push(0x2); // 57267c: push 2
        R.push(0x4); // 57267e: push 4
        R.push((R.ebx >>> 0)); // 572680: push ebx
        R.push(0x1f); // 572681: push 0x1f
        R.push((R.esi >>> 0)); // 572683: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572684: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572689: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57268c: push ebx
        R.push(0x2); // 57268d: push 2
        R.push(0x1); // 57268f: push 1
        R.push(0x6); // 572691: push 6
        R.push(0x1); // 572693: push 1
        R.push(0x1f); // 572695: push 0x1f
        R.push((R.esi >>> 0)); // 572697: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572698: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 57269d: push ebx
        R.push(0xffffffff); // 57269e: push -1
        R.push(0xffffffff); // 5726a0: push -1
        R.push(0xffffffff); // 5726a2: push -1
        R.push(0x2); // 5726a4: push 2
        R.push(0x1f); // 5726a6: push 0x1f
        R.push((R.esi >>> 0)); // 5726a8: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5726a9: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5726ae: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5726b2: push ebx
        R.push((R.ecx >>> 0)); // 5726b3: push ecx
        R.push(0x2); // 5726b4: push 2
        R.push(0x1); // 5726b6: push 1
        R.push(0x1); // 5726b8: push 1
        R.push(0x1); // 5726ba: push 1
        R.push(0x14); // 5726bc: push 0x14
        R.push(0x20); // 5726be: push 0x20
        R.push((R.esi >>> 0)); // 5726c0: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5726c1: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5726c6: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5726c9: push ebx
        R.push(0x2); // 5726ca: push 2
        R.push(0x2); // 5726cc: push 2
        R.push(0x2); // 5726ce: push 2
        R.push((R.ebx >>> 0)); // 5726d0: push ebx
        R.push(0x20); // 5726d1: push 0x20
        R.push((R.esi >>> 0)); // 5726d3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5726d4: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5726d9: push ebx
        R.push(0xffffffff); // 5726da: push -1
        R.push(0xffffffff); // 5726dc: push -1
        R.push(0xffffffff); // 5726de: push -1
        R.push(0x1); // 5726e0: push 1
        R.push(0x20); // 5726e2: push 0x20
        R.push((R.esi >>> 0)); // 5726e4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5726e5: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5726ea: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5726ee: push ebx
        R.push((R.edx >>> 0)); // 5726ef: push edx
        R.push(0x1); // 5726f0: push 1
        R.push(0x5); // 5726f2: push 5
        R.push(0x1); // 5726f4: push 1
        R.push(0x1); // 5726f6: push 1
        R.push(0x18); // 5726f8: push 0x18
        R.push(0x21); // 5726fa: push 0x21
        R.push((R.esi >>> 0)); // 5726fc: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5726fd: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 572702: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 572705: push ebx
        R.push(0x2); // 572706: push 2
        R.push(0x2); // 572708: push 2
        R.push(0x4); // 57270a: push 4
        R.push((R.ebx >>> 0)); // 57270c: push ebx
        R.push(0x21); // 57270d: push 0x21
        R.push((R.esi >>> 0)); // 57270f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572710: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572715: push ebx
        R.push(0x2); // 572716: push 2
        R.push(0x1); // 572718: push 1
        R.push(0x6); // 57271a: push 6
        R.push(0x1); // 57271c: push 1
        R.push(0x21); // 57271e: push 0x21
        R.push((R.esi >>> 0)); // 572720: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572721: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572726: push ebx
        R.push(0xffffffff); // 572727: push -1
        R.push(0xffffffff); // 572729: push -1
        R.push(0xffffffff); // 57272b: push -1
        R.push(0x2); // 57272d: push 2
        R.push(0x21); // 57272f: push 0x21
        R.push((R.esi >>> 0)); // 572731: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 572732: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572737: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57273b: add esp, 0x54
        R.push((R.ebx >>> 0)); // 57273e: push ebx
        R.push((R.eax >>> 0)); // 57273f: push eax
        R.push(0x1); // 572740: push 1
        R.push(0x5); // 572742: push 5
        R.push(0x1); // 572744: push 1
        R.push(0x2); // 572746: push 2
        R.push(0x3); // 572748: push 3
        R.push(0x22); // 57274a: push 0x22
        R.push((R.esi >>> 0)); // 57274c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57274d: call 0x68a160
        R.push((R.ebx >>> 0)); // 572752: push ebx
        R.push(0x2); // 572753: push 2
        R.push(0x2); // 572755: push 2
        R.push(0x4); // 572757: push 4
        R.push((R.ebx >>> 0)); // 572759: push ebx
        R.push(0x22); // 57275a: push 0x22
        R.push((R.esi >>> 0)); // 57275c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57275d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572762: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572765: push ebx
        R.push(0x2); // 572766: push 2
        R.push(0x1); // 572768: push 1
        R.push(0x6); // 57276a: push 6
        R.push(0x1); // 57276c: push 1
        R.push(0x22); // 57276e: push 0x22
        R.push((R.esi >>> 0)); // 572770: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572771: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572776: push ebx
        R.push(0xffffffff); // 572777: push -1
        R.push(0xffffffff); // 572779: push -1
        R.push(0xffffffff); // 57277b: push -1
        R.push(0x2); // 57277d: push 2
        R.push(0x22); // 57277f: push 0x22
        R.push((R.esi >>> 0)); // 572781: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572782: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572787: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57278b: push ebx
        R.push((R.ecx >>> 0)); // 57278c: push ecx
        R.push(0x2); // 57278d: push 2
        R.push(0x2); // 57278f: push 2
        R.push(0x1); // 572791: push 1
        R.push(0x2); // 572793: push 2
        R.push(0x7); // 572795: push 7
        R.push(0x23); // 572797: push 0x23
        R.push((R.esi >>> 0)); // 572799: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 57279a: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 57279f: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5727a2: push ebx
        R.push(0xffffffff); // 5727a3: push -1
        R.push(0xffffffff); // 5727a5: push -1
        R.push(0xffffffff); // 5727a7: push -1
        R.push((R.ebx >>> 0)); // 5727a9: push ebx
        R.push(0x23); // 5727aa: push 0x23
        R.push((R.esi >>> 0)); // 5727ac: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5727ad: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5727b2: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5727b6: push ebx
        R.push((R.edx >>> 0)); // 5727b7: push edx
        R.push(0x1); // 5727b8: push 1
        R.push(0x5); // 5727ba: push 5
        R.push(0x1); // 5727bc: push 1
        R.push(0x2); // 5727be: push 2
        R.push(0xa); // 5727c0: push 0xa
        R.push(0x24); // 5727c2: push 0x24
        R.push((R.esi >>> 0)); // 5727c4: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5727c5: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5727ca: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5727cd: push ebx
        R.push(0xffffffff); // 5727ce: push -1
        R.push(0xffffffff); // 5727d0: push -1
        R.push(0xffffffff); // 5727d2: push -1
        R.push((R.ebx >>> 0)); // 5727d4: push ebx
        R.push(0x24); // 5727d5: push 0x24
        R.push((R.esi >>> 0)); // 5727d7: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5727d8: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5727dd: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5727de: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 5727e2: push eax
        R.push(0x2); // 5727e3: push 2
        R.push(0x1); // 5727e5: push 1
        R.push(0x1); // 5727e7: push 1
        R.push(0x2); // 5727e9: push 2
        R.push(0x11); // 5727eb: push 0x11
        R.push(0x25); // 5727ed: push 0x25
        R.push((R.esi >>> 0)); // 5727ef: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 5727f0: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5727f5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 5727f8: push ebx
        R.push(0x2); // 5727f9: push 2
        R.push(0x2); // 5727fb: push 2
        R.push(0x2); // 5727fd: push 2
        R.push((R.ebx >>> 0)); // 5727ff: push ebx
        R.push(0x25); // 572800: push 0x25
        R.push((R.esi >>> 0)); // 572802: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572803: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572808: push ebx
        R.push(0x2); // 572809: push 2
        R.push(0x2); // 57280b: push 2
        R.push(0x2); // 57280d: push 2
        R.push(0x1); // 57280f: push 1
        R.push(0x25); // 572811: push 0x25
        R.push((R.esi >>> 0)); // 572813: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572814: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572819: push ebx
        R.push(0xffffffff); // 57281a: push -1
        R.push(0xffffffff); // 57281c: push -1
        R.push(0xffffffff); // 57281e: push -1
        R.push(0x2); // 572820: push 2
        R.push(0x25); // 572822: push 0x25
        R.push((R.esi >>> 0)); // 572824: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 572825: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57282a: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 57282e: add esp, 0x54
        R.push((R.ebx >>> 0)); // 572831: push ebx
        R.push((R.ecx >>> 0)); // 572832: push ecx
        R.push(0x1); // 572833: push 1
        R.push(0x5); // 572835: push 5
        R.push(0x1); // 572837: push 1
        R.push(0x2); // 572839: push 2
        R.push(0x18); // 57283b: push 0x18
        R.push(0x26); // 57283d: push 0x26
        R.push((R.esi >>> 0)); // 57283f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572840: call 0x68a160
        R.push((R.ebx >>> 0)); // 572845: push ebx
        R.push(0x2); // 572846: push 2
        R.push(0x2); // 572848: push 2
        R.push(0x4); // 57284a: push 4
        R.push((R.ebx >>> 0)); // 57284c: push ebx
        R.push(0x26); // 57284d: push 0x26
        R.push((R.esi >>> 0)); // 57284f: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572850: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572855: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572858: push ebx
        R.push(0xffffffff); // 572859: push -1
        R.push(0xffffffff); // 57285b: push -1
        R.push(0xffffffff); // 57285d: push -1
        R.push(0x1); // 57285f: push 1
        R.push(0x26); // 572861: push 0x26
        R.push((R.esi >>> 0)); // 572863: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572864: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572869: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57286d: push ebx
        R.push((R.edx >>> 0)); // 57286e: push edx
        R.push(0x1); // 57286f: push 1
        R.push(0x5); // 572871: push 5
        R.push(0x1); // 572873: push 1
        R.push(0x2); // 572875: push 2
        R.push(0x1f); // 572877: push 0x1f
        R.push(0x27); // 572879: push 0x27
        R.push((R.esi >>> 0)); // 57287b: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 57287c: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572881: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572884: push ebx
        R.push(0x2); // 572885: push 2
        R.push(0x2); // 572887: push 2
        R.push(0x4); // 572889: push 4
        R.push((R.ebx >>> 0)); // 57288b: push ebx
        R.push(0x27); // 57288c: push 0x27
        R.push((R.esi >>> 0)); // 57288e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57288f: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572894: push ebx
        R.push(0xffffffff); // 572895: push -1
        R.push(0xffffffff); // 572897: push -1
        R.push(0xffffffff); // 572899: push -1
        R.push(0x1); // 57289b: push 1
        R.push(0x27); // 57289d: push 0x27
        R.push((R.esi >>> 0)); // 57289f: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5728a0: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5728a5: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5728a9: push ebx
        R.push((R.eax >>> 0)); // 5728aa: push eax
        R.push(0x1); // 5728ab: push 1
        R.push(0x5); // 5728ad: push 5
        R.push(0x1); // 5728af: push 1
        R.push(0x3); // 5728b1: push 3
        R.push(0x7); // 5728b3: push 7
        R.push(0x28); // 5728b5: push 0x28
        R.push((R.esi >>> 0)); // 5728b7: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5728b8: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5728bd: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5728c0: push ebx
        R.push(0x2); // 5728c1: push 2
        R.push(0x2); // 5728c3: push 2
        R.push(0x4); // 5728c5: push 4
        R.push((R.ebx >>> 0)); // 5728c7: push ebx
        R.push(0x28); // 5728c8: push 0x28
        R.push((R.esi >>> 0)); // 5728ca: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5728cb: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5728d0: push ebx
        R.push(0x2); // 5728d1: push 2
        R.push(0x1); // 5728d3: push 1
        R.push(0x6); // 5728d5: push 6
        R.push(0x1); // 5728d7: push 1
        R.push(0x28); // 5728d9: push 0x28
        R.push((R.esi >>> 0)); // 5728db: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5728dc: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5728e1: push ebx
        R.push(0xffffffff); // 5728e2: push -1
        R.push(0xffffffff); // 5728e4: push -1
        R.push(0xffffffff); // 5728e6: push -1
        R.push(0x2); // 5728e8: push 2
        R.push(0x28); // 5728ea: push 0x28
        R.push((R.esi >>> 0)); // 5728ec: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 5728ed: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5728f2: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 5728f6: add esp, 0x54
        R.push((R.ebx >>> 0)); // 5728f9: push ebx
        R.push((R.ecx >>> 0)); // 5728fa: push ecx
        R.push(0x1); // 5728fb: push 1
        R.push(0x5); // 5728fd: push 5
        R.push(0x1); // 5728ff: push 1
        R.push(0x3); // 572901: push 3
        R.push(0xe); // 572903: push 0xe
        R.push(0x29); // 572905: push 0x29
        R.push((R.esi >>> 0)); // 572907: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 572908: call 0x68a160
        R.push((R.ebx >>> 0)); // 57290d: push ebx
        R.push(0x2); // 57290e: push 2
        R.push(0x2); // 572910: push 2
        R.push(0x4); // 572912: push 4
        R.push((R.ebx >>> 0)); // 572914: push ebx
        R.push(0x29); // 572915: push 0x29
        R.push((R.esi >>> 0)); // 572917: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 572918: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57291d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572920: push ebx
        R.push(0xffffffff); // 572921: push -1
        R.push(0xffffffff); // 572923: push -1
        R.push(0xffffffff); // 572925: push -1
        R.push(0x1); // 572927: push 1
        R.push(0x29); // 572929: push 0x29
        R.push((R.esi >>> 0)); // 57292b: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 57292c: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572931: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572935: push ebx
        R.push((R.edx >>> 0)); // 572936: push edx
        R.push(0x2); // 572937: push 2
        R.push((R.ebx >>> 0)); // 572939: push ebx
        R.push(0x1); // 57293a: push 1
        R.push(0x3); // 57293c: push 3
        R.push(0x10); // 57293e: push 0x10
        R.push(0x2a); // 572940: push 0x2a
        R.push((R.esi >>> 0)); // 572942: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 572943: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572948: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57294b: push ebx
        R.push(0xffffffff); // 57294c: push -1
        R.push(0xffffffff); // 57294e: push -1
        R.push(0xffffffff); // 572950: push -1
        R.push((R.ebx >>> 0)); // 572952: push ebx
        R.push(0x2a); // 572953: push 0x2a
        R.push((R.esi >>> 0)); // 572955: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572956: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57295b: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57295f: push ebx
        R.push((R.eax >>> 0)); // 572960: push eax
        R.push(0x1); // 572961: push 1
        R.push(0x5); // 572963: push 5
        R.push(0x1); // 572965: push 1
        R.push(0x3); // 572967: push 3
        R.push(0x15); // 572969: push 0x15
        R.push(0x2b); // 57296b: push 0x2b
        R.push((R.esi >>> 0)); // 57296d: push esi
        R.call(0x68a160, { n: 16, thisEcx: false, calleeClean: false }); // 57296e: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572973: add esp, 0x40
        R.push((R.ebx >>> 0)); // 572976: push ebx
        R.push(0x2); // 572977: push 2
        R.push(0x2); // 572979: push 2
        R.push(0x4); // 57297b: push 4
        R.push((R.ebx >>> 0)); // 57297d: push ebx
        R.push(0x2b); // 57297e: push 0x2b
        R.push((R.esi >>> 0)); // 572980: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572981: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 572986: push ebx
        R.push(0xffffffff); // 572987: push -1
        R.push(0xffffffff); // 572989: push -1
        R.push(0xffffffff); // 57298b: push -1
        R.push(0x1); // 57298d: push 1
        R.push(0x2b); // 57298f: push 0x2b
        R.push((R.esi >>> 0)); // 572991: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 572992: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 572997: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57299b: push ebx
        R.push((R.ecx >>> 0)); // 57299c: push ecx
        R.push(0x1); // 57299d: push 1
        R.push(0x5); // 57299f: push 5
        R.push(0x1); // 5729a1: push 1
        R.push(0x3); // 5729a3: push 3
        R.push(0x1c); // 5729a5: push 0x1c
        R.push(0x2c); // 5729a7: push 0x2c
        R.push((R.esi >>> 0)); // 5729a9: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5729aa: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5729af: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5729b2: push ebx
        R.push(0x2); // 5729b3: push 2
        R.push(0x2); // 5729b5: push 2
        R.push(0x4); // 5729b7: push 4
        R.push((R.ebx >>> 0)); // 5729b9: push ebx
        R.push(0x2c); // 5729ba: push 0x2c
        R.push((R.esi >>> 0)); // 5729bc: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5729bd: call 0x68a1c0
        R.push((R.ebx >>> 0)); // 5729c2: push ebx
        R.push(0xffffffff); // 5729c3: push -1
        R.push(0xffffffff); // 5729c5: push -1
        R.push(0xffffffff); // 5729c7: push -1
        R.push(0x1); // 5729c9: push 1
        R.push(0x2c); // 5729cb: push 0x2c
        R.push((R.esi >>> 0)); // 5729cd: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 5729ce: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5729d3: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5729d7: push ebx
        R.push((R.edx >>> 0)); // 5729d8: push edx
        R.push(0x1); // 5729d9: push 1
        R.push(0x6); // 5729db: push 6
        R.push(0x1); // 5729dd: push 1
        R.push(0x4); // 5729df: push 4
        R.push(0x6); // 5729e1: push 6
        R.push(0x2d); // 5729e3: push 0x2d
        R.push((R.esi >>> 0)); // 5729e5: push esi
        R.call(0x68a160, { n: 23, thisEcx: false, calleeClean: false }); // 5729e6: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5729eb: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5729ee: push ebx
        R.push(0xffffffff); // 5729ef: push -1
        R.push(0xffffffff); // 5729f1: push -1
        R.push(0xffffffff); // 5729f3: push -1
        R.push((R.ebx >>> 0)); // 5729f5: push ebx
        R.push(0x2d); // 5729f6: push 0x2d
        R.push((R.esi >>> 0)); // 5729f8: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 5729f9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5729fe: add esp, 0x1c
        R.eax = ((R.esi >>> 0)) | 0; // 572a01: mov eax, esi
        R.edi = (R.pop()) | 0; // 572a03: pop edi
        R.esi = (R.pop()) | 0; // 572a04: pop esi
        R.ebx = (R.pop()) | 0; // 572a05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 572a06: add esp, 0x208
        return R.ret(4); // 572a0c: ret 0x10
      case 0x572a0f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 572a0f: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 572a11: cmp al, bl
        if (!R.zf) { pc = 0x572aad; continue; } // 572a13: jne 0x572aad
        pc = 0x572a19; continue;
      case 0x572a19:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 572a19: mov eax, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 572a20: cmp eax, ebx
        if (R.zf) { pc = 0x572a26; continue; } // 572a22: je 0x572a26
        pc = 0x572a24; continue;
      case 0x572a24:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 572a24: mov dword ptr [eax], ebx
        pc = 0x572a26; continue;
      case 0x572a26:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 572a26: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 572a2d: mov ecx, dword ptr [esp + 0x220]
        R.push(0xd0); // 572a34: push 0xd0
        R.m.w16(((R.eax) | 0) >>> 0, 0x2); // 572a39: mov word ptr [eax], 2
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa0); // 572a3e: mov word ptr [ecx], 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 572a43: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 572a48: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 572a4a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 572a4d: cmp esi, ebx
        if (!R.zf) { pc = 0x572abb; continue; } // 572a4f: jne 0x572abb
        pc = 0x572a51; continue;
      case 0x572a51:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 572a51: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 572a58: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 572a5c: push edx
        R.push((R.eax >>> 0)); // 572a5d: push eax
        R.push((R.ebx >>> 0)); // 572a5e: push ebx
        R.push((R.ebx >>> 0)); // 572a5f: push ebx
        R.push(0x9c4374); // 572a60: push 0x9c4374
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 572a65: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 572a6a: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 572a6d: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 572a74: lea edx, [esp + 0x14]
        R.push(0x1ed); // 572a78: push 0x1ed
        R.push((R.ecx >>> 0)); // 572a7d: push ecx
        pc = 0x572a7e; continue;
      case 0x572a7e:
        R.push((R.edx >>> 0)); // 572a7e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 572a7f: call 0x90d130
        R.push((R.eax >>> 0)); // 572a84: push eax
        R.push(0x9870e8); // 572a85: push 0x9870e8
        R.push(0xae24d0); // 572a8a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 572a8f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 572a94: push ebx
        R.push(0xae24d0); // 572a95: push 0xae24d0
        R.push(0x9870e0); // 572a9a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 572a9f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 572aa4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 572aa7: mov dword ptr [0xb67a34], ebx
        pc = 0x572aad; continue;
      case 0x572aad:
        R.edi = (R.pop()) | 0; // 572aad: pop edi
        R.esi = (R.pop()) | 0; // 572aae: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 572aaf: xor eax, eax
        R.ebx = (R.pop()) | 0; // 572ab1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 572ab2: add esp, 0x208
        return R.ret(4); // 572ab8: ret 0x10
      case 0x572abb:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 572abb: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 572abf: push eax
        R.push((R.ebx >>> 0)); // 572ac0: push ebx
        R.push(0x1); // 572ac1: push 1
        R.push(0x4); // 572ac3: push 4
        R.push(0x7); // 572ac5: push 7
        R.push((R.ebx >>> 0)); // 572ac7: push ebx
        R.push((R.esi >>> 0)); // 572ac8: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 572ac9: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 572ace: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 572ad2: push ebx
        R.push((R.ecx >>> 0)); // 572ad3: push ecx
        R.push(0x1); // 572ad4: push 1
        R.push(0x5); // 572ad6: push 5
        R.push(0x1); // 572ad8: push 1
        R.push(0x4); // 572ada: push 4
        R.push(0xc); // 572adc: push 0xc
        R.push((R.ebx >>> 0)); // 572ade: push ebx
        R.push((R.esi >>> 0)); // 572adf: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 572ae0: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 572ae5: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572aeb: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572aef: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x204); // 572af3: mov word ptr [esi + 0xd], 0x204
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x5); // 572af9: mov byte ptr [esi + 0x17], 5
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x4); // 572afd: mov word ptr [esi + 0x18], 4
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x2); // 572b03: mov word ptr [esi + 0x1a], 2
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x4); // 572b09: mov word ptr [esi + 0x1c], 4
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 572b0f: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572b15: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 572b19: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 572b1c: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 572b20: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 572b24: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 572b27: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 572b2a: mov dword ptr [esi + 0x64], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 572b2d: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572b31: add esp, 0x40
        R.push((R.edx >>> 0)); // 572b34: push edx
        R.push(0x3); // 572b35: push 3
        R.push(0x1); // 572b37: push 1
        R.push(0x4); // 572b39: push 4
        R.push(0x11); // 572b3b: push 0x11
        R.push(0x1); // 572b3d: push 1
        R.push((R.esi >>> 0)); // 572b3f: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 572b40: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 572b45: movsx eax, word ptr [edi + 0x40]
        R.push(0x4); // 572b49: push 4
        R.push((R.eax >>> 0)); // 572b4b: push eax
        R.push(0x2); // 572b4c: push 2
        R.edi = (0x1) | 0; // 572b4e: mov edi, 1
        R.push((R.ebx >>> 0)); // 572b53: push ebx
        R.push((R.edi >>> 0)); // 572b54: push edi
        R.push(0x4); // 572b55: push 4
        R.push(0x1c); // 572b57: push 0x1c
        R.push((R.edi >>> 0)); // 572b59: push edi
        R.push((R.esi >>> 0)); // 572b5a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 572b5b: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 572b60: add esp, 0x40
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 572b63: mov word ptr [esi + 0x71], di
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 572b67: mov word ptr [esi + 0x82], di
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 572b6e: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572b74: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 572b78: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x5); // 572b7e: mov byte ptr [esi + 0x7f], 5
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x2); // 572b82: mov word ptr [esi + 0x80], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572b8b: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572b92: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 572b96: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 572b9d: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 572ba3: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 572baa: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 572bb0: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 572bb6: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 572bbc: mov dword ptr [esi + 0xcc], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 572bc2: mov eax, esi
        R.edi = (R.pop()) | 0; // 572bc4: pop edi
        R.esi = (R.pop()) | 0; // 572bc5: pop esi
        R.ebx = (R.pop()) | 0; // 572bc6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 572bc7: add esp, 0x208
        return R.ret(4); // 572bcd: ret 0x10
      default: throw new Error(`f_571980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
