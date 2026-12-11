// 0x91f800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 522e00=15tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91f800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91f800;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91f800:
        R.push(0xffffffff); // 91f800: push -1
        R.push(0x965b7e); // 91f802: push 0x965b7e
        R.eax = (0) | 0; // 91f807: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91f80d: push eax
        /* fs */ // 91f80e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 91f815: sub esp, 0x40c
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 91f81b: mov eax, dword ptr [0xadadfc]
        R.push((R.ebx >>> 0)); // 91f820: push ebx
        R.push((R.ebp >>> 0)); // 91f821: push ebp
        R.push((R.esi >>> 0)); // 91f822: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91f823: mov esi, ecx
        R.push((R.edi >>> 0)); // 91f825: push edi
        R.ecx = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 91f826: mov ecx, dword ptr [0x9cf778]
        R.push(0x8); // 91f82c: push 8
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91f82e: xor ebp, ebp
        R.edx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 91f830: mov edx, dword ptr [eax + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 91f833: mov dword ptr [esp + 0x14], edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91f837: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 91f83c: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f83e: add esp, 4
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 91f841: cmp ebx, ebp
        if (!R.zf) { pc = 0x91f878; continue; } // 91f843: jne 0x91f878
        pc = 0x91f845; continue;
      case 0x91f845:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 91f845: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 91f849: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 91f850: push eax
        R.push((R.ecx >>> 0)); // 91f851: push ecx
        R.push((R.ebp >>> 0)); // 91f852: push ebp
        R.push((R.ebp >>> 0)); // 91f853: push ebp
        R.push(0xad4afc); // 91f854: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f859: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f85e: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 91f861: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 91f865: lea eax, [esp + 0x11c]
        R.push(0x403); // 91f86c: push 0x403
        R.push((R.edx >>> 0)); // 91f871: push edx
        R.push((R.eax >>> 0)); // 91f872: push eax
        pc = 0x91fa26; continue; // 91f873: jmp 0x91fa26
      case 0x91f878:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f878: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f87b: xor eax, eax
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 91f87d: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 91f880: movsx ecx, word ptr [edx + 0x3e]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91f884: cmp ecx, ebp
        if (R.cLE) { pc = 0x91f8ad; continue; } // 91f886: jle 0x91f8ad
        pc = 0x91f888; continue;
      case 0x91f888:
        R.edx = (R.m.u32(((R.edx + 0xa7) | 0) >>> 0)) | 0; // 91f888: mov edx, dword ptr [edx + 0xa7]
        R.edi = (((R.edx + 0x5) | 0)) | 0; // 91f88e: lea edi, [edx + 5]
        pc = 0x91f891; continue;
      case 0x91f891:
        R.sub(R.m.u8(((R.edi) | 0) >>> 0), 0x1, 8); // 91f891: cmp byte ptr [edi], 1
        if (R.zf) { pc = 0x91f8a0; continue; } // 91f894: je 0x91f8a0
        pc = 0x91f896; continue;
      case 0x91f896:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91f896: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 91f897: add edi, 6
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 91f89a: cmp eax, ecx
        if (R.cL) { pc = 0x91f891; continue; } // 91f89c: jl 0x91f891
        pc = 0x91f89e; continue;
      case 0x91f89e:
        pc = 0x91f8ad; continue; // 91f89e: jmp 0x91f8ad
      case 0x91f8a0:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 91f8a0: lea eax, [eax + eax*2]
        R.ebp = (0x1) | 0; // 91f8a3: mov ebp, 1
        R.ecx = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 91f8a8: mov ecx, dword ptr [edx + eax*2]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ecx >>> 0)); // 91f8ab: mov dword ptr [ebx], ecx
        pc = 0x91f8ad; continue;
      case 0x91f8ad:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91f8ad: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f8b1: xor eax, eax
        R.edx = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 91f8b3: movsx edx, word ptr [ecx + 0x3e]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 91f8b7: test edx, edx
        if (R.cLE) { pc = 0x91f8e9; continue; } // 91f8b9: jle 0x91f8e9
        pc = 0x91f8bb; continue;
      case 0x91f8bb:
        R.edi = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 91f8bb: mov edi, dword ptr [ecx + 0xb1]
        R.ecx = (((R.edi + 0x37) | 0)) | 0; // 91f8c1: lea ecx, [edi + 0x37]
        pc = 0x91f8c4; continue;
      case 0x91f8c4:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x1, 8); // 91f8c4: cmp byte ptr [ecx], 1
        if (R.zf) { pc = 0x91f8d3; continue; } // 91f8c7: je 0x91f8d3
        pc = 0x91f8c9; continue;
      case 0x91f8c9:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91f8c9: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 91f8ca: add ecx, 0x3b
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 91f8cd: cmp eax, edx
        if (R.cL) { pc = 0x91f8c4; continue; } // 91f8cf: jl 0x91f8c4
        pc = 0x91f8d1; continue;
      case 0x91f8d1:
        pc = 0x91f8e9; continue; // 91f8d1: jmp 0x91f8e9
      case 0x91f8d3:
        R.edx = (((R.eax * 8) | 0)) | 0; // 91f8d3: lea edx, [eax*8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 91f8da: add edi, eax
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91f8dc: sub edx, eax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 91f8de: inc ebp
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 91f8df: lea ecx, [eax + edx*4]
        R.edx = (R.m.u32(((R.edi + R.ecx * 2) | 0) >>> 0)) | 0; // 91f8e2: mov edx, dword ptr [edi + ecx*2]
        R.m.w32(((R.ebx + R.ebp * 4 + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 91f8e5: mov dword ptr [ebx + ebp*4 - 4], edx
        pc = 0x91f8e9; continue;
      case 0x91f8e9:
        R.sub((R.ebp >>> 0), 0x2, 32); // 91f8e9: cmp ebp, 2
        if (R.zf) { pc = 0x91f95c; continue; } // 91f8ec: je 0x91f95c
        pc = 0x91f8ee; continue;
      case 0x91f8ee:
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 91f8ee: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 91f8f5: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 91f8f9: push eax
        R.push((R.ecx >>> 0)); // 91f8fa: push ecx
        R.push(0x0); // 91f8fb: push 0
        R.push(0x0); // 91f8fd: push 0
        R.push(0xad4afc); // 91f8ff: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f904: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f909: add esp, 0x14
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 91f90c: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 91f913: lea eax, [esp + 0x1c]
        R.push(0x41f); // 91f917: push 0x41f
        R.push((R.edx >>> 0)); // 91f91c: push edx
        R.push((R.eax >>> 0)); // 91f91d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f91e: call 0x90d130
        R.push((R.eax >>> 0)); // 91f923: push eax
        R.push(0x9870e8); // 91f924: push 0x9870e8
        R.push(0xae24d0); // 91f929: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f92e: call 0x944c9f
        R.push(0x0); // 91f933: push 0
        R.push(0xae24d0); // 91f935: push 0xae24d0
        R.push(0x9870e0); // 91f93a: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 91f93f: call 0x5e8290
        R.push((R.ebx >>> 0)); // 91f944: push ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91f945: mov dword ptr [0xb67a34], 0
        R.call(0x9452ca, { n: 10, thisEcx: true, calleeClean: false }); // 91f94f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 91f954: add esp, 0x28
        pc = 0x91fa5c; continue; // 91f957: jmp 0x91fa5c
      case 0x91f95c:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91f95c: mov edx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 91f95e: lea eax, [esp + 0x14]
        R.push(0x0); // 91f962: push 0
        R.push((R.eax >>> 0)); // 91f964: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f965: mov al, byte ptr [esi + 0x30]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 91f968: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 91f96c: push ecx
        R.push((R.eax >>> 0)); // 91f96d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 91f96e: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 91f970: call dword ptr [edx + 0x3c]
        R.push(0xb2); // 91f973: push 0xb2
        R.edi = ((R.eax >>> 0)) | 0; // 91f978: mov edi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91f97a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91f97f: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91f982: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91f986: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 91f988: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 91f98a: mov dword ptr [esp + 0x424], ebp
        if (R.zf) { pc = 0x91f9c0; continue; } // 91f991: je 0x91f9c0
        pc = 0x91f993; continue;
      case 0x91f993:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91f993: mov ecx, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91f997: mov dl, byte ptr [esi + 0x30]
        R.push((R.ebp >>> 0)); // 91f99a: push ebp
        R.push((R.ebp >>> 0)); // 91f99b: push ebp
        R.push((R.ebp >>> 0)); // 91f99c: push ebp
        R.push((R.ebp >>> 0)); // 91f99d: push ebp
        R.push(0x14); // 91f99e: push 0x14
        R.push((R.ecx >>> 0)); // 91f9a0: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f9a1: mov cx, word ptr [esi + 0x40]
        R.push(0x4); // 91f9a5: push 4
        R.push((R.edx >>> 0)); // 91f9a7: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91f9a8: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 91f9ab: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 91f9ac: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.edi >>> 0)); // 91f9b0: push edi
        R.push((R.edx >>> 0)); // 91f9b1: push edx
        R.push((R.ecx >>> 0)); // 91f9b2: push ecx
        R.push((R.ebx >>> 0)); // 91f9b3: push ebx
        R.push(0x2); // 91f9b4: push 2
        R.push((R.esi >>> 0)); // 91f9b6: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91f9b7: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 91f9b9: call 0x522e00
        pc = 0x91f9c2; continue; // 91f9be: jmp 0x91f9c2
      case 0x91f9c0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f9c0: xor eax, eax
        pc = 0x91f9c2; continue;
      case 0x91f9c2:
        R.edx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 91f9c2: mov edx, dword ptr [esi + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f9c5: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 91f9c8: push ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 91f9c9: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 91f9d4: mov dword ptr [ecx + edx*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 91f9d7: call 0x9452ca
        R.push((R.edi >>> 0)); // 91f9dc: push edi
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 91f9dd: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 91f9e2: mov edx, dword ptr [esi + 0x30]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91f9e5: mov eax, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 91f9e8: add esp, 8
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91f9eb: mov ecx, dword ptr [eax + edx*4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91f9ee: cmp ecx, ebp
        if (!R.zf) { pc = 0x91fa56; continue; } // 91f9f0: jne 0x91fa56
        pc = 0x91f9f2; continue;
      case 0x91f9f2:
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 91f9f2: lea ecx, [esp + 0x21c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 91f9f9: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 91fa00: push ecx
        R.push((R.edx >>> 0)); // 91fa01: push edx
        R.push((R.ebp >>> 0)); // 91fa02: push ebp
        R.push((R.ebp >>> 0)); // 91fa03: push ebp
        R.push(0xad4afc); // 91fa04: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91fa09: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91fa0e: add esp, 0x14
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 91fa11: lea eax, [esp + 0x21c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 91fa18: lea ecx, [esp + 0x31c]
        R.push(0x431); // 91fa1f: push 0x431
        R.push((R.eax >>> 0)); // 91fa24: push eax
        R.push((R.ecx >>> 0)); // 91fa25: push ecx
        pc = 0x91fa26; continue;
      case 0x91fa26:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91fa26: call 0x90d130
        R.push((R.eax >>> 0)); // 91fa2b: push eax
        R.push(0x9870e8); // 91fa2c: push 0x9870e8
        R.push(0xae24d0); // 91fa31: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91fa36: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91fa3b: push ebp
        R.push(0xae24d0); // 91fa3c: push 0xae24d0
        R.push(0x9870e0); // 91fa41: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91fa46: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91fa4b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 91fa4e: mov dword ptr [0xb67a34], ebp
        pc = 0x91fa5c; continue; // 91fa54: jmp 0x91fa5c
      case 0x91fa56:
        R.push((R.ebp >>> 0)); // 91fa56: push ebp
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 91fa57: call 0x51c800
        pc = 0x91fa5c; continue;
      case 0x91fa5c:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 91fa5c: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 91fa63: pop edi
        R.esi = (R.pop()) | 0; // 91fa64: pop esi
        R.ebp = (R.pop()) | 0; // 91fa65: pop ebp
        R.ebx = (R.pop()) | 0; // 91fa66: pop ebx
        /* fs */ // 91fa67: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 91fa6e: add esp, 0x418
        return R.ret(0); // 91fa74: ret 
      default: throw new Error(`f_91f800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
