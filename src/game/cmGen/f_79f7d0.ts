// 0x79f7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=16, 521eb0=9, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79f7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79f7d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79f7d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 79f7d0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 79f7d6: push ebx
        R.push((R.esi >>> 0)); // 79f7d7: push esi
        R.push((R.edi >>> 0)); // 79f7d8: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 79f7d9: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 79f7db: mov cl, byte ptr [esp + 0x210]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 79f7e2: cmp cl, 3
        if (!R.cL) { pc = 0x79faef; continue; } // 79f7e5: jge 0x79faef
        pc = 0x79f7eb; continue;
      case 0x79f7eb:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 79f7eb: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79f7f2: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79f7f4: cmp eax, ebx
        if (R.zf) { pc = 0x79f7fe; continue; } // 79f7f6: je 0x79f7fe
        pc = 0x79f7f8; continue;
      case 0x79f7f8:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 79f7f8: mov dword ptr [eax], 1
        pc = 0x79f7fe; continue;
      case 0x79f7fe:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 79f7fe: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 79f805: mov edx, dword ptr [esp + 0x218]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79f80c: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x3e9, 32)) | 0; // 79f810: add ecx, 0x3e9
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 79f816: mov word ptr [eax], 3
        R.push(0xc3); // 79f81b: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 79f820: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 79f823: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 79f828: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79f82a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 79f82d: cmp esi, ebx
        if (!R.zf) { pc = 0x79f863; continue; } // 79f82f: jne 0x79f863
        pc = 0x79f831; continue;
      case 0x79f831:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 79f831: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 79f835: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 79f83c: push eax
        R.push((R.ecx >>> 0)); // 79f83d: push ecx
        R.push((R.ebx >>> 0)); // 79f83e: push ebx
        R.push((R.ebx >>> 0)); // 79f83f: push ebx
        R.push(0xa6a360); // 79f840: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79f845: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79f84a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 79f84d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 79f851: lea eax, [esp + 0x10c]
        R.push(0x9c); // 79f858: push 0x9c
        R.push((R.edx >>> 0)); // 79f85d: push edx
        pc = 0x79fb5a; continue; // 79f85e: jmp 0x79fb5a
      case 0x79f863:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79f863: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 79f867: push 1
        R.push((R.ecx >>> 0)); // 79f869: push ecx
        R.push(0x1); // 79f86a: push 1
        R.push(0x2); // 79f86c: push 2
        R.push((R.ebx >>> 0)); // 79f86e: push ebx
        R.push(0x8); // 79f86f: push 8
        R.push(0xd); // 79f871: push 0xd
        R.push((R.ebx >>> 0)); // 79f873: push ebx
        R.push((R.esi >>> 0)); // 79f874: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 79f875: call 0x68a160
        R.push((R.ebx >>> 0)); // 79f87a: push ebx
        R.push(0xffffffff); // 79f87b: push -1
        R.push(0xffffffff); // 79f87d: push -1
        R.push(0xffffffff); // 79f87f: push -1
        R.push(0x2); // 79f881: push 2
        R.push((R.ebx >>> 0)); // 79f883: push ebx
        R.push((R.esi >>> 0)); // 79f884: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 79f885: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79f88a: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79f88e: add esp, 0x40
        R.push(0x1); // 79f891: push 1
        R.push((R.edx >>> 0)); // 79f893: push edx
        R.push(0x1); // 79f894: push 1
        R.push(0x5); // 79f896: push 5
        R.push((R.ebx >>> 0)); // 79f898: push ebx
        R.push(0x8); // 79f899: push 8
        R.push(0x10); // 79f89b: push 0x10
        R.push(0x1); // 79f89d: push 1
        R.push((R.esi >>> 0)); // 79f89f: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 79f8a0: call 0x68a160
        R.push((R.ebx >>> 0)); // 79f8a5: push ebx
        R.push(0xffffffff); // 79f8a6: push -1
        R.push(0xffffffff); // 79f8a8: push -1
        R.push(0xffffffff); // 79f8aa: push -1
        R.push(0x2); // 79f8ac: push 2
        R.push(0x1); // 79f8ae: push 1
        R.push((R.esi >>> 0)); // 79f8b0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 79f8b1: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79f8b6: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79f8ba: add esp, 0x40
        R.push(0x1); // 79f8bd: push 1
        R.push((R.eax >>> 0)); // 79f8bf: push eax
        R.push(0x1); // 79f8c0: push 1
        R.push(0x1); // 79f8c2: push 1
        R.push((R.ebx >>> 0)); // 79f8c4: push ebx
        R.push(0x8); // 79f8c5: push 8
        R.push(0x13); // 79f8c7: push 0x13
        R.push(0x2); // 79f8c9: push 2
        R.push((R.esi >>> 0)); // 79f8cb: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 79f8cc: call 0x68a160
        R.push((R.ebx >>> 0)); // 79f8d1: push ebx
        R.push(0xffffffff); // 79f8d2: push -1
        R.push(0xffffffff); // 79f8d4: push -1
        R.push(0xffffffff); // 79f8d6: push -1
        R.push(0x2); // 79f8d8: push 2
        R.push(0x2); // 79f8da: push 2
        R.push((R.esi >>> 0)); // 79f8dc: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 79f8dd: call 0x68a1c0
        R.eax = (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) << 24 >> 24)) | 0; // 79f8e2: movsx eax, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79f8ea: add esp, 0x40
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79f8ed: inc eax
        R.sub((R.eax >>> 0), 0x3, 32); // 79f8ee: cmp eax, 3
        if (!R.cBE) { pc = 0x79fae1; continue; } // 79f8f1: ja 0x79fae1
        pc = 0x79f8f7; continue;
      case 0x79f8f7:
        pc = [0x79f8fe, 0x79f982, 0x79fa06, 0x79fa6b][R.eax >>> 0]; continue; // 79f8f7: jmp dword ptr [eax*4 + 0x79fe88]
      case 0x79f8fe:
        R.push(0x4); // 79f8fe: push 4
        R.push(0x3); // 79f900: push 3
        R.push(0x1); // 79f902: push 1
        R.push(0x2); // 79f904: push 2
        R.push((R.ebx >>> 0)); // 79f906: push ebx
        R.push((R.ebx >>> 0)); // 79f907: push ebx
        R.push((R.esi >>> 0)); // 79f908: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f909: call 0x68a1c0
        R.push(0x80); // 79f90e: push 0x80
        R.push(0x3); // 79f913: push 3
        R.push(0x1); // 79f915: push 1
        R.push(0x2); // 79f917: push 2
        R.push(0x1); // 79f919: push 1
        R.push((R.ebx >>> 0)); // 79f91b: push ebx
        R.push((R.esi >>> 0)); // 79f91c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f91d: call 0x68a1c0
        R.push(0x4); // 79f922: push 4
        R.push(0x3); // 79f924: push 3
        R.push(0x1); // 79f926: push 1
        R.push(0x5); // 79f928: push 5
        R.push((R.ebx >>> 0)); // 79f92a: push ebx
        R.push(0x1); // 79f92b: push 1
        R.push((R.esi >>> 0)); // 79f92d: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79f92e: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79f933: add esp, 0x54
        R.push(0x80); // 79f936: push 0x80
        R.push(0x3); // 79f93b: push 3
        R.push(0x1); // 79f93d: push 1
        R.push(0x5); // 79f93f: push 5
        R.push(0x1); // 79f941: push 1
        R.push(0x1); // 79f943: push 1
        R.push((R.esi >>> 0)); // 79f945: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f946: call 0x68a1c0
        R.push(0x4); // 79f94b: push 4
        R.push(0x3); // 79f94d: push 3
        R.push(0x1); // 79f94f: push 1
        R.push(0x1); // 79f951: push 1
        R.push((R.ebx >>> 0)); // 79f953: push ebx
        R.push(0x2); // 79f954: push 2
        R.push((R.esi >>> 0)); // 79f956: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f957: call 0x68a1c0
        R.push(0x80); // 79f95c: push 0x80
        R.push(0x3); // 79f961: push 3
        R.push(0x1); // 79f963: push 1
        R.push(0x1); // 79f965: push 1
        R.push(0x1); // 79f967: push 1
        R.push(0x2); // 79f969: push 2
        R.push((R.esi >>> 0)); // 79f96b: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79f96c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79f971: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 79f974: mov eax, esi
        R.edi = (R.pop()) | 0; // 79f976: pop edi
        R.esi = (R.pop()) | 0; // 79f977: pop esi
        R.ebx = (R.pop()) | 0; // 79f978: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79f979: add esp, 0x200
        return R.ret(4); // 79f97f: ret 0x10
      case 0x79f982:
        R.push(0x40); // 79f982: push 0x40
        R.push(0x3); // 79f984: push 3
        R.push(0x1); // 79f986: push 1
        R.push(0x2); // 79f988: push 2
        R.push((R.ebx >>> 0)); // 79f98a: push ebx
        R.push((R.ebx >>> 0)); // 79f98b: push ebx
        R.push((R.esi >>> 0)); // 79f98c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f98d: call 0x68a1c0
        R.push(0x100); // 79f992: push 0x100
        R.push(0x3); // 79f997: push 3
        R.push(0x1); // 79f999: push 1
        R.push(0x2); // 79f99b: push 2
        R.push(0x1); // 79f99d: push 1
        R.push((R.ebx >>> 0)); // 79f99f: push ebx
        R.push((R.esi >>> 0)); // 79f9a0: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f9a1: call 0x68a1c0
        R.push(0x40); // 79f9a6: push 0x40
        R.push(0x3); // 79f9a8: push 3
        R.push(0x1); // 79f9aa: push 1
        R.push(0x5); // 79f9ac: push 5
        R.push((R.ebx >>> 0)); // 79f9ae: push ebx
        R.push(0x1); // 79f9af: push 1
        R.push((R.esi >>> 0)); // 79f9b1: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79f9b2: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79f9b7: add esp, 0x54
        R.push(0x100); // 79f9ba: push 0x100
        R.push(0x3); // 79f9bf: push 3
        R.push(0x1); // 79f9c1: push 1
        R.push(0x5); // 79f9c3: push 5
        R.push(0x1); // 79f9c5: push 1
        R.push(0x1); // 79f9c7: push 1
        R.push((R.esi >>> 0)); // 79f9c9: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f9ca: call 0x68a1c0
        R.push(0x40); // 79f9cf: push 0x40
        R.push(0x3); // 79f9d1: push 3
        R.push(0x1); // 79f9d3: push 1
        R.push(0x1); // 79f9d5: push 1
        R.push((R.ebx >>> 0)); // 79f9d7: push ebx
        R.push(0x2); // 79f9d8: push 2
        R.push((R.esi >>> 0)); // 79f9da: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79f9db: call 0x68a1c0
        R.push(0x100); // 79f9e0: push 0x100
        R.push(0x3); // 79f9e5: push 3
        R.push(0x1); // 79f9e7: push 1
        R.push(0x1); // 79f9e9: push 1
        R.push(0x1); // 79f9eb: push 1
        R.push(0x2); // 79f9ed: push 2
        R.push((R.esi >>> 0)); // 79f9ef: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79f9f0: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79f9f5: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 79f9f8: mov eax, esi
        R.edi = (R.pop()) | 0; // 79f9fa: pop edi
        R.esi = (R.pop()) | 0; // 79f9fb: pop esi
        R.ebx = (R.pop()) | 0; // 79f9fc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79f9fd: add esp, 0x200
        return R.ret(4); // 79fa03: ret 0x10
      case 0x79fa06:
        R.push(0x40); // 79fa06: push 0x40
        R.push(0x3); // 79fa08: push 3
        R.push(0x1); // 79fa0a: push 1
        R.push(0x3); // 79fa0c: push 3
        R.push((R.ebx >>> 0)); // 79fa0e: push ebx
        R.push((R.ebx >>> 0)); // 79fa0f: push ebx
        R.push((R.esi >>> 0)); // 79fa10: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa11: call 0x68a1c0
        R.push(0x100); // 79fa16: push 0x100
        R.push(0x3); // 79fa1b: push 3
        R.push(0x1); // 79fa1d: push 1
        R.push(0x3); // 79fa1f: push 3
        R.push(0x1); // 79fa21: push 1
        R.push((R.ebx >>> 0)); // 79fa23: push ebx
        R.push((R.esi >>> 0)); // 79fa24: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa25: call 0x68a1c0
        R.push(0x40); // 79fa2a: push 0x40
        R.push(0x3); // 79fa2c: push 3
        R.push(0x1); // 79fa2e: push 1
        R.push(0x6); // 79fa30: push 6
        R.push((R.ebx >>> 0)); // 79fa32: push ebx
        R.push(0x1); // 79fa33: push 1
        R.push((R.esi >>> 0)); // 79fa35: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79fa36: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79fa3b: add esp, 0x54
        R.push(0x100); // 79fa3e: push 0x100
        R.push(0x3); // 79fa43: push 3
        R.push(0x1); // 79fa45: push 1
        R.push(0x6); // 79fa47: push 6
        R.push(0x1); // 79fa49: push 1
        R.push(0x1); // 79fa4b: push 1
        R.push((R.esi >>> 0)); // 79fa4d: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa4e: call 0x68a1c0
        R.push(0x40); // 79fa53: push 0x40
        R.push(0x3); // 79fa55: push 3
        R.push(0x1); // 79fa57: push 1
        R.push(0x2); // 79fa59: push 2
        R.push((R.ebx >>> 0)); // 79fa5b: push ebx
        R.push(0x2); // 79fa5c: push 2
        R.push((R.esi >>> 0)); // 79fa5e: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa5f: call 0x68a1c0
        R.push(0x100); // 79fa64: push 0x100
        pc = 0x79face; continue; // 79fa69: jmp 0x79face
      case 0x79fa6b:
        R.push(0x4); // 79fa6b: push 4
        R.push(0x3); // 79fa6d: push 3
        R.push(0x1); // 79fa6f: push 1
        R.push(0x3); // 79fa71: push 3
        R.push((R.ebx >>> 0)); // 79fa73: push ebx
        R.push((R.ebx >>> 0)); // 79fa74: push ebx
        R.push((R.esi >>> 0)); // 79fa75: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa76: call 0x68a1c0
        R.push(0x80); // 79fa7b: push 0x80
        R.push(0x3); // 79fa80: push 3
        R.push(0x1); // 79fa82: push 1
        R.push(0x3); // 79fa84: push 3
        R.push(0x1); // 79fa86: push 1
        R.push((R.ebx >>> 0)); // 79fa88: push ebx
        R.push((R.esi >>> 0)); // 79fa89: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fa8a: call 0x68a1c0
        R.push(0x4); // 79fa8f: push 4
        R.push(0x3); // 79fa91: push 3
        R.push(0x1); // 79fa93: push 1
        R.push(0x6); // 79fa95: push 6
        R.push((R.ebx >>> 0)); // 79fa97: push ebx
        R.push(0x1); // 79fa98: push 1
        R.push((R.esi >>> 0)); // 79fa9a: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79fa9b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79faa0: add esp, 0x54
        R.push(0x80); // 79faa3: push 0x80
        R.push(0x3); // 79faa8: push 3
        R.push(0x1); // 79faaa: push 1
        R.push(0x6); // 79faac: push 6
        R.push(0x1); // 79faae: push 1
        R.push(0x1); // 79fab0: push 1
        R.push((R.esi >>> 0)); // 79fab2: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fab3: call 0x68a1c0
        R.push(0x4); // 79fab8: push 4
        R.push(0x3); // 79faba: push 3
        R.push(0x1); // 79fabc: push 1
        R.push(0x2); // 79fabe: push 2
        R.push((R.ebx >>> 0)); // 79fac0: push ebx
        R.push(0x2); // 79fac1: push 2
        R.push((R.esi >>> 0)); // 79fac3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 79fac4: call 0x68a1c0
        R.push(0x80); // 79fac9: push 0x80
        pc = 0x79face; continue;
      case 0x79face:
        R.push(0x3); // 79face: push 3
        R.push(0x1); // 79fad0: push 1
        R.push(0x2); // 79fad2: push 2
        R.push(0x1); // 79fad4: push 1
        R.push(0x2); // 79fad6: push 2
        R.push((R.esi >>> 0)); // 79fad8: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 79fad9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79fade: add esp, 0x54
        pc = 0x79fae1; continue;
      case 0x79fae1:
        R.eax = ((R.esi >>> 0)) | 0; // 79fae1: mov eax, esi
        R.edi = (R.pop()) | 0; // 79fae3: pop edi
        R.esi = (R.pop()) | 0; // 79fae4: pop esi
        R.ebx = (R.pop()) | 0; // 79fae5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79fae6: add esp, 0x200
        return R.ret(4); // 79faec: ret 0x10
      case 0x79faef:
        if (!R.zf) { pc = 0x79fb89; continue; } // 79faef: jne 0x79fb89
        pc = 0x79faf5; continue;
      case 0x79faf5:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 79faf5: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79fafc: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79fafe: cmp eax, ebx
        if (R.zf) { pc = 0x79fb04; continue; } // 79fb00: je 0x79fb04
        pc = 0x79fb02; continue;
      case 0x79fb02:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 79fb02: mov dword ptr [eax], ebx
        pc = 0x79fb04; continue;
      case 0x79fb04:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 79fb04: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 79fb0b: mov edx, dword ptr [esp + 0x218]
        R.push(0x1a0); // 79fb12: push 0x1a0
        R.m.w16(((R.ecx) | 0) >>> 0, 0x4); // 79fb17: mov word ptr [ecx], 4
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fb1c: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 79fb1f: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 79fb24: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79fb26: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 79fb29: cmp esi, ebx
        if (!R.zf) { pc = 0x79fb97; continue; } // 79fb2b: jne 0x79fb97
        pc = 0x79fb2d; continue;
      case 0x79fb2d:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 79fb2d: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 79fb34: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 79fb38: push eax
        R.push((R.ecx >>> 0)); // 79fb39: push ecx
        R.push((R.ebx >>> 0)); // 79fb3a: push ebx
        R.push((R.ebx >>> 0)); // 79fb3b: push ebx
        R.push(0xa6a360); // 79fb3c: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79fb41: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79fb46: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 79fb49: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 79fb50: lea eax, [esp + 0xc]
        R.push(0xde); // 79fb54: push 0xde
        R.push((R.edx >>> 0)); // 79fb59: push edx
        pc = 0x79fb5a; continue;
      case 0x79fb5a:
        R.push((R.eax >>> 0)); // 79fb5a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79fb5b: call 0x90d130
        R.push((R.eax >>> 0)); // 79fb60: push eax
        R.push(0x9870e8); // 79fb61: push 0x9870e8
        R.push(0xae24d0); // 79fb66: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79fb6b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 79fb70: push ebx
        R.push(0xae24d0); // 79fb71: push 0xae24d0
        R.push(0x9870e0); // 79fb76: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79fb7b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79fb80: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79fb83: mov dword ptr [0xb67a34], ebx
        pc = 0x79fb89; continue;
      case 0x79fb89:
        R.edi = (R.pop()) | 0; // 79fb89: pop edi
        R.esi = (R.pop()) | 0; // 79fb8a: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79fb8b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 79fb8d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79fb8e: add esp, 0x200
        return R.ret(4); // 79fb94: ret 0x10
      case 0x79fb97:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fb97: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 79fb9b: push ecx
        R.push(0x3); // 79fb9c: push 3
        R.push((R.ebx >>> 0)); // 79fb9e: push ebx
        R.push(0x8); // 79fb9f: push 8
        R.push(0x15); // 79fba1: push 0x15
        R.push((R.ebx >>> 0)); // 79fba3: push ebx
        R.push((R.esi >>> 0)); // 79fba4: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 79fba5: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fbaa: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 79fbae: push ebx
        R.push((R.edx >>> 0)); // 79fbaf: push edx
        R.push(0x1); // 79fbb0: push 1
        R.push(0x5); // 79fbb2: push 5
        R.push((R.ebx >>> 0)); // 79fbb4: push ebx
        R.push(0x8); // 79fbb5: push 8
        R.push(0x17); // 79fbb7: push 0x17
        R.push((R.ebx >>> 0)); // 79fbb9: push ebx
        R.push((R.esi >>> 0)); // 79fbba: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 79fbbb: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79fbc0: add esp, 0x40
        R.push(0x100); // 79fbc3: push 0x100
        R.push(0x3); // 79fbc8: push 3
        R.push(0x2); // 79fbca: push 2
        R.push(0x5); // 79fbcc: push 5
        R.push((R.ebx >>> 0)); // 79fbce: push ebx
        R.push((R.ebx >>> 0)); // 79fbcf: push ebx
        R.push((R.esi >>> 0)); // 79fbd0: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fbd1: call 0x521f10
        R.push(0x80); // 79fbd6: push 0x80
        R.push(0x3); // 79fbdb: push 3
        R.push(0x2); // 79fbdd: push 2
        R.push(0x5); // 79fbdf: push 5
        R.push(0x1); // 79fbe1: push 1
        R.push((R.ebx >>> 0)); // 79fbe3: push ebx
        R.push((R.esi >>> 0)); // 79fbe4: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fbe5: call 0x521f10
        R.push(0x40); // 79fbea: push 0x40
        R.push(0x3); // 79fbec: push 3
        R.push(0x2); // 79fbee: push 2
        R.push(0x5); // 79fbf0: push 5
        R.push(0x2); // 79fbf2: push 2
        R.push((R.ebx >>> 0)); // 79fbf4: push ebx
        R.push((R.esi >>> 0)); // 79fbf5: push esi
        R.call(0x521f10, { n: 21, thisEcx: false, calleeClean: false }); // 79fbf6: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79fbfb: add esp, 0x54
        R.push(0x4); // 79fbfe: push 4
        R.push(0x3); // 79fc00: push 3
        R.push(0x2); // 79fc02: push 2
        R.push(0x5); // 79fc04: push 5
        R.push(0x3); // 79fc06: push 3
        R.push((R.ebx >>> 0)); // 79fc08: push ebx
        R.push((R.esi >>> 0)); // 79fc09: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fc0a: call 0x521f10
        R.push((R.ebx >>> 0)); // 79fc0f: push ebx
        R.push(0xffffffff); // 79fc10: push -1
        R.push(0xffffffff); // 79fc12: push -1
        R.push(0xffffffff); // 79fc14: push -1
        R.push(0x4); // 79fc16: push 4
        R.push((R.ebx >>> 0)); // 79fc18: push ebx
        R.push((R.esi >>> 0)); // 79fc19: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fc1a: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 79fc1f: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fc25: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fc29: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x303); // 79fc2d: mov word ptr [esi + 0xd], 0x303
        R.eax = (0x8) | 0; // 79fc33: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 79fc38: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79fc3c: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 79fc40: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79fc46: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fc4a: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fc4e: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fc52: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 79fc55: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fc59: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 79fc5c: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 79fc5f: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 79fc62: mov dword ptr [esi + 0x64], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fc65: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 79fc69: push ecx
        R.push(0x6); // 79fc6a: push 6
        R.push((R.ebx >>> 0)); // 79fc6c: push ebx
        R.push((R.eax >>> 0)); // 79fc6d: push eax
        R.push(0x18); // 79fc6e: push 0x18
        R.push(0x1); // 79fc70: push 1
        R.push((R.esi >>> 0)); // 79fc72: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 79fc73: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fc78: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79fc7c: add esp, 0x54
        R.push((R.ebx >>> 0)); // 79fc7f: push ebx
        R.push((R.edx >>> 0)); // 79fc80: push edx
        R.push(0x1); // 79fc81: push 1
        R.push(0x1); // 79fc83: push 1
        R.push((R.ebx >>> 0)); // 79fc85: push ebx
        R.push(0x8); // 79fc86: push 8
        R.push(0x1a); // 79fc88: push 0x1a
        R.push(0x1); // 79fc8a: push 1
        R.push((R.esi >>> 0)); // 79fc8c: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 79fc8d: call 0x521eb0
        R.push(0x40); // 79fc92: push 0x40
        R.push(0x3); // 79fc94: push 3
        R.push(0x2); // 79fc96: push 2
        R.push(0x2); // 79fc98: push 2
        R.push((R.ebx >>> 0)); // 79fc9a: push ebx
        R.push(0x1); // 79fc9b: push 1
        R.push((R.esi >>> 0)); // 79fc9d: push esi
        R.call(0x521f10, { n: 16, thisEcx: false, calleeClean: false }); // 79fc9e: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79fca3: add esp, 0x40
        R.push(0x4); // 79fca6: push 4
        R.push(0x3); // 79fca8: push 3
        R.push(0x1); // 79fcaa: push 1
        R.push(0x2); // 79fcac: push 2
        R.push(0x1); // 79fcae: push 1
        R.push(0x1); // 79fcb0: push 1
        R.push((R.esi >>> 0)); // 79fcb2: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fcb3: call 0x521f10
        R.push((R.ebx >>> 0)); // 79fcb8: push ebx
        R.push(0xffffffff); // 79fcb9: push -1
        R.push(0xffffffff); // 79fcbb: push -1
        R.push(0xffffffff); // 79fcbd: push -1
        R.push(0x2); // 79fcbf: push 2
        R.push(0x1); // 79fcc1: push 1
        R.push((R.esi >>> 0)); // 79fcc3: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79fcc4: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 79fcc9: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 79fccf: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fcd5: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x303); // 79fcd9: mov word ptr [esi + 0x75], 0x303
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 79fcdf: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 79fce3: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x2); // 79fcec: mov word ptr [esi + 0x82], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fcf5: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fcfc: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fd00: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fd07: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 79fd0d: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fd14: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 79fd1a: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 79fd20: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 79fd26: mov dword ptr [esi + 0xcc], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fd2c: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 79fd30: push eax
        R.push(0x3); // 79fd31: push 3
        R.push((R.ebx >>> 0)); // 79fd33: push ebx
        R.push(0x8); // 79fd34: push 8
        R.push(0x1c); // 79fd36: push 0x1c
        R.push(0x2); // 79fd38: push 2
        R.push((R.esi >>> 0)); // 79fd3a: push esi
        R.call(0x521e60, { n: 21, thisEcx: false, calleeClean: false }); // 79fd3b: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fd40: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 79fd44: add esp, 0x54
        R.push(0x4); // 79fd47: push 4
        R.push((R.ecx >>> 0)); // 79fd49: push ecx
        R.push(0x1); // 79fd4a: push 1
        R.push(0x5); // 79fd4c: push 5
        R.push((R.ebx >>> 0)); // 79fd4e: push ebx
        R.push(0x8); // 79fd4f: push 8
        R.push(0x1e); // 79fd51: push 0x1e
        R.push(0x2); // 79fd53: push 2
        R.push((R.esi >>> 0)); // 79fd55: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 79fd56: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 79fd5b: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 79fd64: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fd6d: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x3); // 79fd74: mov word ptr [esi + 0xdd], 3
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 79fd7d: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x2); // 79fd84: mov word ptr [esi + 0xe8], 2
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 79fd8d: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fd96: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fd9d: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fda4: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fdab: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 79fdb1: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fdb8: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 79fdbe: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 79fdc4: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 79fdca: mov dword ptr [esi + 0x134], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fdd0: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 79fdd4: push edx
        R.push(0x3); // 79fdd5: push 3
        R.push((R.ebx >>> 0)); // 79fdd7: push ebx
        R.push(0x8); // 79fdd8: push 8
        R.push(0x1c); // 79fdda: push 0x1c
        R.push(0x3); // 79fddc: push 3
        R.push((R.esi >>> 0)); // 79fdde: push esi
        R.call(0x521e60, { n: 16, thisEcx: false, calleeClean: false }); // 79fddf: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 79fde4: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79fde8: add esp, 0x40
        R.edi = (0x3) | 0; // 79fdeb: mov edi, 3
        R.push(0x40); // 79fdf0: push 0x40
        R.push((R.eax >>> 0)); // 79fdf2: push eax
        R.push(0x1); // 79fdf3: push 1
        R.push(0x4); // 79fdf5: push 4
        R.push((R.ebx >>> 0)); // 79fdf7: push ebx
        R.push(0x8); // 79fdf8: push 8
        R.push(0x1d); // 79fdfa: push 0x1d
        R.push((R.edi >>> 0)); // 79fdfc: push edi
        R.push((R.esi >>> 0)); // 79fdfd: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 79fdfe: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79fe03: add esp, 0x24
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 79fe06: mov word ptr [esi + 0x141], di
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 79fe0d: mov word ptr [esi + 0x145], di
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x8c); // 79fe14: mov word ptr [esi + 0x13f], 0x8c
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fe1d: mov word ptr [esi + 0x143], bx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0xa); // 79fe24: mov byte ptr [esi + 0x14f], 0xa
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x2); // 79fe2b: mov word ptr [esi + 0x150], 2
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x1); // 79fe34: mov word ptr [esi + 0x152], 1
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fe3d: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fe44: mov word ptr [esi + 0x147], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79fe4b: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fe52: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 79fe58: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79fe5f: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 79fe65: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 79fe6b: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 79fe71: mov dword ptr [esi + 0x19c], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 79fe77: mov eax, esi
        R.edi = (R.pop()) | 0; // 79fe79: pop edi
        R.esi = (R.pop()) | 0; // 79fe7a: pop esi
        R.ebx = (R.pop()) | 0; // 79fe7b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79fe7c: add esp, 0x200
        return R.ret(4); // 79fe82: ret 0x10
      default: throw new Error(`f_79f7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
