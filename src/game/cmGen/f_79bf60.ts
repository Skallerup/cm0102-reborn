// 0x79bf60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 5a8f60=0, 5c6710=1tc, 5cc7d0=0, 5e8290=9, 79c530=1tc, 79c5c0=2c, 79caa0=0, 90d130=0, 944c9f=0, 944cff=5t, 944e46=2, 9452ca=1t, 945333=4, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79bf60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79bf60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79bf60:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 79bf60: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 79bf66: push ebx
        R.push((R.ebp >>> 0)); // 79bf67: push ebp
        R.push((R.esi >>> 0)); // 79bf68: push esi
        R.push((R.edi >>> 0)); // 79bf69: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 79bf6a: mov esi, ecx
        R.call(0x79caa0, { n: 0, thisEcx: false, calleeClean: false }); // 79bf6c: call 0x79caa0
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79bf71: mov eax, dword ptr [0xae2390]
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79bf76: mov ecx, dword ptr [0xae23e8]
        R.push(0x79d4e0); // 79bf7c: push 0x79d4e0
        R.push(0x2b); // 79bf81: push 0x2b
        R.push((R.eax >>> 0)); // 79bf83: push eax
        R.push((R.ecx >>> 0)); // 79bf84: push ecx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 79bf85: call 0x945333
        R.edx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79bf8a: mov edx, dword ptr [0xae2390]
        R.push(0x1); // 79bf90: push 1
        R.push((R.edx >>> 0)); // 79bf92: push edx
        R.call(0x945501, { n: 6, thisEcx: false, calleeClean: false }); // 79bf93: call 0x945501
        R.edx = ((R.eax >>> 0)) | 0; // 79bf98: mov edx, eax
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79bf9a: mov eax, dword ptr [0xae23e8]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 79bf9f: add esp, 0x18
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 79bfa2: xor ebp, ebp
        R.ebx = (R.m.u32(((R.eax + 0x16) | 0) >>> 0)) | 0; // 79bfa4: mov ebx, dword ptr [eax + 0x16]
        R.ecx = (((R.eax + 0x16) | 0)) | 0; // 79bfa7: lea ecx, [eax + 0x16]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79bfaa: xor eax, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79bfac: xor edi, edi
        R.sub(R.m.u32(((0xae2390) | 0) >>> 0), (R.eax >>> 0), 32); // 79bfae: cmp dword ptr [0xae2390], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 79bfb4: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 79bfb8: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x79c016; continue; } // 79bfbc: jle 0x79c016
        pc = 0x79bfbe; continue;
      case 0x79bfbe:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 79bfbe: mov dword ptr [esp + 0x10], ecx
        pc = 0x79bfc2; continue;
      case 0x79bfc2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79bfc2: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 79bfc4: cmp ecx, ebx
        if (!R.zf) { pc = 0x79bffa; continue; } // 79bfc6: jne 0x79bffa
        pc = 0x79bfc8; continue;
      case 0x79bfc8:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79bfc8: test ecx, ecx
        if (!R.zf) { pc = 0x79bfd1; continue; } // 79bfca: jne 0x79bfd1
        pc = 0x79bfcc; continue;
      case 0x79bfcc:
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 79bfcc: mov byte ptr [eax + edx], cl
        pc = 0x79bffe; continue; // 79bfcf: jmp 0x79bffe
      case 0x79bfd1:
        R.sub(R.m.u8(((R.ecx + 0x11c) | 0) >>> 0), 0x0, 8); // 79bfd1: cmp byte ptr [ecx + 0x11c], 0
        if (!R.zf) { pc = 0x79bfee; continue; } // 79bfd8: jne 0x79bfee
        pc = 0x79bfda; continue;
      case 0x79bfda:
        R.sub((R.edi >>> 0), 0x5, 32); // 79bfda: cmp edi, 5
        if (R.cLE) { pc = 0x79bfe6; continue; } // 79bfdd: jle 0x79bfe6
        pc = 0x79bfdf; continue;
      case 0x79bfdf:
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, 0x0); // 79bfdf: mov byte ptr [eax + edx], 0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 79bfe3: inc edi
        pc = 0x79bffe; continue; // 79bfe4: jmp 0x79bffe
      case 0x79bfe6:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 79bfe6: inc ebp
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, 0x1); // 79bfe7: mov byte ptr [eax + edx], 1
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 79bfeb: inc edi
        pc = 0x79bffe; continue; // 79bfec: jmp 0x79bffe
      case 0x79bfee:
        R.sub((R.edi >>> 0), 0x3c, 32); // 79bfee: cmp edi, 0x3c
        if (R.cLE) { pc = 0x79bfe6; continue; } // 79bff1: jle 0x79bfe6
        pc = 0x79bff3; continue;
      case 0x79bff3:
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, 0x0); // 79bff3: mov byte ptr [eax + edx], 0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 79bff7: inc edi
        pc = 0x79bffe; continue; // 79bff8: jmp 0x79bffe
      case 0x79bffa:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79bffa: xor edi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 79bffc: mov ebx, ecx
        pc = 0x79bffe; continue;
      case 0x79bffe:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79bffe: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79c002: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x2b, 32)) | 0; // 79c003: add ecx, 0x2b
        R.sub((R.eax >>> 0), R.m.u32(((0xae2390) | 0) >>> 0), 32); // 79c006: cmp eax, dword ptr [0xae2390]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 79c00c: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x79bfc2; continue; } // 79c010: jl 0x79bfc2
        pc = 0x79c012; continue;
      case 0x79c012:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 79c012: mov dword ptr [esp + 0x10], ebp
        pc = 0x79c016; continue;
      case 0x79c016:
        R.push(0x2b); // 79c016: push 0x2b
        R.push((R.ebp >>> 0)); // 79c018: push ebp
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 79c019: call 0x945501
        R.ecx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c01e: mov ecx, dword ptr [0xae2390]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c024: add esp, 8
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c027: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 79c029: mov dword ptr [esp + 0x14], eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c02d: test ecx, ecx
        if (R.cLE) { pc = 0x79c064; continue; } // 79c02f: jle 0x79c064
        pc = 0x79c031; continue;
      case 0x79c031:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79c031: xor edi, edi
        R.ebp = ((R.eax >>> 0)) | 0; // 79c033: mov ebp, eax
        pc = 0x79c035; continue;
      case 0x79c035:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79c035: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.ebx + R.eax) | 0) >>> 0), 0x0, 8); // 79c039: cmp byte ptr [ebx + eax], 0
        if (R.zf) { pc = 0x79c053; continue; } // 79c03d: je 0x79c053
        pc = 0x79c03f; continue;
      case 0x79c03f:
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c03f: mov edx, dword ptr [0xae23e8]
        R.ecx = ((R.ebp >>> 0)) | 0; // 79c045: mov ecx, ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x2b, 32)) | 0; // 79c047: add ebp, 0x2b
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 79c04a: lea eax, [edi + edx]
        R.push((R.eax >>> 0)); // 79c04d: push eax
        R.call(0x79c530, { n: 1, thisEcx: true, calleeClean: true }); // 79c04e: call 0x79c530
        pc = 0x79c053; continue;
      case 0x79c053:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c053: mov eax, dword ptr [0xae2390]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 79c058: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x2b, 32)) | 0; // 79c059: add edi, 0x2b
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 79c05c: cmp ebx, eax
        if (R.cL) { pc = 0x79c035; continue; } // 79c05e: jl 0x79c035
        pc = 0x79c060; continue;
      case 0x79c060:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79c060: mov ebp, dword ptr [esp + 0x10]
        pc = 0x79c064; continue;
      case 0x79c064:
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c064: mov ecx, dword ptr [0xae23e8]
        R.push((R.ecx >>> 0)); // 79c06a: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 79c06b: call 0x9452ca
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c070: mov eax, dword ptr [0xae2350]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79c075: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c079: mov ecx, eax
        R.m.w32(((0xae23e8) | 0) >>> 0, (R.edx >>> 0)); // 79c07b: mov dword ptr [0xae23e8], edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c081: shl ecx, 7
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c084: add ecx, eax
        R.m.w32(((0xae2390) | 0) >>> 0, (R.ebp >>> 0)); // 79c086: mov dword ptr [0xae2390], ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 79c08c: shl ecx, 1
        R.push((R.ecx >>> 0)); // 79c08e: push ecx
        R.call(0x944e46, { n: 2, thisEcx: false, calleeClean: false }); // 79c08f: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c094: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c096: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79c099: cmp eax, ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 79c09b: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x79c10d; continue; } // 79c09e: jne 0x79c10d
        pc = 0x79c0a0; continue;
      case 0x79c0a0:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 79c0a0: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 79c0a4: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 79c0ab: push edx
        R.push((R.eax >>> 0)); // 79c0ac: push eax
        R.push((R.ebx >>> 0)); // 79c0ad: push ebx
        R.push((R.ebx >>> 0)); // 79c0ae: push ebx
        R.push(0xa6a22c); // 79c0af: push 0xa6a22c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79c0b4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79c0b9: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 79c0bc: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 79c0c0: lea edx, [esp + 0x11c]
        R.push(0x1ff); // 79c0c7: push 0x1ff
        R.push((R.ecx >>> 0)); // 79c0cc: push ecx
        R.push((R.edx >>> 0)); // 79c0cd: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79c0ce: call 0x90d130
        R.push((R.eax >>> 0)); // 79c0d3: push eax
        R.push(0x9870e8); // 79c0d4: push 0x9870e8
        R.push(0xae24d0); // 79c0d9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79c0de: call 0x944c9f
        R.push((R.ebx >>> 0)); // 79c0e3: push ebx
        R.push(0xae24d0); // 79c0e4: push 0xae24d0
        R.push(0x9870e0); // 79c0e9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79c0ee: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79c0f3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79c0f6: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 79c0fc: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 79c101: call 0x5a8f60
        R.push(0xffffffff); // 79c106: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 79c108: call 0x945934
        pc = 0x79c10d; continue;
      case 0x79c10d:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c10d: mov eax, dword ptr [0xae2350]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79c112: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79c114: cmp eax, ebx
        if (R.cLE) { pc = 0x79c18d; continue; } // 79c116: jle 0x79c18d
        pc = 0x79c118; continue;
      case 0x79c118:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 79c118: xor ecx, ecx
        R.ebp = (0xf4240) | 0; // 79c11a: mov ebp, 0xf4240
        pc = 0x79c123; continue; // 79c11f: jmp 0x79c123
      case 0x79c121:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c121: xor ebx, ebx
        pc = 0x79c123; continue;
      case 0x79c123:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c123: mov eax, dword ptr [esi + 0xc]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79c126: mov word ptr [ecx + eax + 0x10], bx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c12b: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.ecx + R.edx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 79c12e: mov dword ptr [ecx + edx + 4], ebx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c132: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.ecx + R.eax + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 79c135: mov dword ptr [ecx + eax + 8], ebp
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c139: mov edx, dword ptr [esi + 0xc]
        R.m.w32(((R.ecx + R.edx + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 79c13c: mov dword ptr [ecx + edx + 0xc], ebx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c140: mov eax, dword ptr [esi + 0xc]
        R.edx = (0xf) | 0; // 79c143: mov edx, 0xf
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.edi >>> 0)); // 79c148: mov dword ptr [ecx + eax], edi
        R.eax = ((R.ecx >>> 0)) | 0; // 79c14b: mov eax, ecx
        pc = 0x79c14d; continue;
      case 0x79c14d:
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c14d: mov ebx, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 79c150: add eax, 0x10
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 79c153: dec edx
        R.m.w32(((R.eax + R.ebx + 0x2) | 0) >>> 0, (R.ebp >>> 0)); // 79c154: mov dword ptr [eax + ebx + 2], ebp
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c158: mov ebx, dword ptr [esi + 0xc]
        R.m.w32(((R.eax + R.ebx + 0x6) | 0) >>> 0, 0x0); // 79c15b: mov dword ptr [eax + ebx + 6], 0
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c163: mov ebx, dword ptr [esi + 0xc]
        R.m.w32(((R.eax + R.ebx + 0xa) | 0) >>> 0, 0x0); // 79c166: mov dword ptr [eax + ebx + 0xa], 0
        R.ebx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c16e: mov ebx, dword ptr [esi + 0xc]
        R.m.w32(((R.eax + R.ebx + 0xe) | 0) >>> 0, 0xffffffff); // 79c171: mov dword ptr [eax + ebx + 0xe], 0xffffffff
        if (!R.zf) { pc = 0x79c14d; continue; } // 79c179: jne 0x79c14d
        pc = 0x79c17b; continue;
      case 0x79c17b:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c17b: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 79c180: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x102, 32)) | 0; // 79c181: add ecx, 0x102
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 79c187: cmp edi, eax
        if (R.cL) { pc = 0x79c121; continue; } // 79c189: jl 0x79c121
        pc = 0x79c18b; continue;
      case 0x79c18b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c18b: xor ebx, ebx
        pc = 0x79c18d; continue;
      case 0x79c18d:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 79c18d: mov eax, dword ptr [0xadadf8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 79c192: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c194: test eax, eax
        if (R.cLE) { pc = 0x79c24b; continue; } // 79c196: jle 0x79c24b
        pc = 0x79c19c; continue;
      case 0x79c19c:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c19c: xor ebx, ebx
        pc = 0x79c19e; continue;
      case 0x79c19e:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 79c19e: mov ecx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0), 0x0, 32); // 79c1a4: cmp dword ptr [ecx + ebp*4], 0
        if (R.zf) { pc = 0x79c23a; continue; } // 79c1a8: je 0x79c23a
        pc = 0x79c1ae; continue;
      case 0x79c1ae:
        R.push((R.ebp >>> 0)); // 79c1ae: push ebp
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 79c1af: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c1b4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c1b7: test eax, eax
        if (R.zf) { pc = 0x79c23a; continue; } // 79c1b9: je 0x79c23a
        pc = 0x79c1bb; continue;
      case 0x79c1bb:
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 79c1bb: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 79c1c1: mov ecx, dword ptr [0xae2c74]
        R.eax = (((R.ebx + R.edx) | 0)) | 0; // 79c1c7: lea eax, [ebx + edx]
        R.push((R.eax >>> 0)); // 79c1ca: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 79c1cb: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c1d0: test eax, eax
        if (!R.zf) { pc = 0x79c23a; continue; } // 79c1d2: jne 0x79c23a
        pc = 0x79c1d4; continue;
      case 0x79c1d4:
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 79c1d4: mov ecx, dword ptr [0xae23d0]
        R.eax = (R.m.u32(((R.ebx + R.ecx + 0x5d) | 0) >>> 0)) | 0; // 79c1da: mov eax, dword ptr [ebx + ecx + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c1de: test eax, eax
        if (R.zf) { pc = 0x79c23a; continue; } // 79c1e0: je 0x79c23a
        pc = 0x79c1e2; continue;
      case 0x79c1e2:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c1e2: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c1e4: mov edx, dword ptr [esi + 0xc]
        R.ecx = ((R.eax >>> 0)) | 0; // 79c1e7: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x7, 32)) | 0; // 79c1e9: shl ecx, 7
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c1ec: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 79c1ee: shl ecx, 1
        R.eax = (((R.m.u16(((R.ecx + R.edx + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c1f0: movsx eax, word ptr [ecx + edx + 0x10]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 79c1f5: shl eax, 4
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 79c1f8: lea edi, [eax + ecx]
        R.m.w32(((R.edi + R.edx + 0x1e) | 0) >>> 0, (R.ebp >>> 0)); // 79c1fb: mov dword ptr [edi + edx + 0x1e], ebp
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 79c1ff: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 79c205: mov eax, dword ptr [edx + ebp*4]
        R.eax = (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c208: movsx eax, word ptr [eax + 0x3e]
        R.edx = R.eax < 0 ? -1 : 0; // 79c20c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 79c20d: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c20f: mov edx, dword ptr [esi + 0xc]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 79c212: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 79c214: add eax, 0xa
        R.m.w32(((R.edi + R.edx + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 79c217: mov dword ptr [edi + edx + 0x1a], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c21b: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.edi + R.eax + 0x1a) | 0) >>> 0)) | 0; // 79c21e: mov edi, dword ptr [edi + eax + 0x1a]
        R.edx = (R.m.u32(((R.ecx + R.eax + 0xc) | 0) >>> 0)) | 0; // 79c222: mov edx, dword ptr [ecx + eax + 0xc]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 79c226: cmp edi, edx
        if (R.cLE) { pc = 0x79c22e; continue; } // 79c228: jle 0x79c22e
        pc = 0x79c22a; continue;
      case 0x79c22a:
        R.m.w32(((R.ecx + R.eax + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 79c22a: mov dword ptr [ecx + eax + 0xc], edi
        pc = 0x79c22e; continue;
      case 0x79c22e:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c22e: mov eax, dword ptr [esi + 0xc]
        R.m.w16(((R.ecx + R.eax + 0x10) | 0) >>> 0, R.incdec(R.m.u16(((R.ecx + R.eax + 0x10) | 0) >>> 0), 1, 16)); // 79c231: inc word ptr [ecx + eax + 0x10]
        R.ecx = (((R.ecx + R.eax + 0x10) | 0)) | 0; // 79c236: lea ecx, [ecx + eax + 0x10]
        pc = 0x79c23a; continue;
      case 0x79c23a:
        R.eax = (R.m.u32(((0xadadf8) | 0) >>> 0)) | 0; // 79c23a: mov eax, dword ptr [0xadadf8]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 79c23f: inc ebp
        R.ebx = (R.add((R.ebx >>> 0), 0x6b, 32)) | 0; // 79c240: add ebx, 0x6b
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 79c243: cmp ebp, eax
        if (R.cL) { pc = 0x79c19e; continue; } // 79c245: jl 0x79c19e
        pc = 0x79c24b; continue;
      case 0x79c24b:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c24b: mov eax, dword ptr [0xae2390]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 79c250: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c252: test eax, eax
        if (R.cLE) { pc = 0x79c285; continue; } // 79c254: jle 0x79c285
        pc = 0x79c256; continue;
      case 0x79c256:
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c256: mov edx, dword ptr [0xae23e8]
        R.edx = (R.add((R.edx >>> 0), 0x16, 32)) | 0; // 79c25c: add edx, 0x16
        pc = 0x79c25f; continue;
      case 0x79c25f:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 79c25f: mov eax, dword ptr [edx]
        R.edx = (R.add((R.edx >>> 0), 0x2b, 32)) | 0; // 79c261: add edx, 0x2b
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c264: mov eax, dword ptr [eax]
        R.edi = ((R.eax >>> 0)) | 0; // 79c266: mov edi, eax
        R.edi = (R.shl((R.edi >>> 0), 0x7, 32)) | 0; // 79c268: shl edi, 7
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 79c26b: add edi, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c26d: mov eax, dword ptr [esi + 0xc]
        R.ebp = (R.m.u32(((R.eax + R.edi * 2 + 0x4) | 0) >>> 0)) | 0; // 79c270: mov ebp, dword ptr [eax + edi*2 + 4]
        R.eax = (((R.eax + R.edi * 2 + 0x4) | 0)) | 0; // 79c274: lea eax, [eax + edi*2 + 4]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 79c278: inc ebp
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 79c279: inc ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 79c27a: mov dword ptr [eax], ebp
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c27c: mov eax, dword ptr [0xae2390]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 79c281: cmp ecx, eax
        if (R.cL) { pc = 0x79c25f; continue; } // 79c283: jl 0x79c25f
        pc = 0x79c285; continue;
      case 0x79c285:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c285: mov eax, dword ptr [0xae2350]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79c28a: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c28c: test eax, eax
        if (R.cLE) { pc = 0x79c36a; continue; } // 79c28e: jle 0x79c36a
        pc = 0x79c294; continue;
      case 0x79c294:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79c294: xor edi, edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 79c296: xor ebp, ebp
        pc = 0x79c298; continue;
      case 0x79c298:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c298: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 79c29b: lea eax, [ecx + edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c29e: mov cx, word ptr [ecx + edi + 0x10]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 79c2a3: test cx, cx
        if (R.cLE) { pc = 0x79c2e7; continue; } // 79c2a6: jle 0x79c2e7
        pc = 0x79c2a8; continue;
      case 0x79c2a8:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79c2a8: movsx edx, cx
        { const p = BigInt(((R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 79c2ab: imul edx, dword ptr [eax + 0xc]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 79c2af: mov dword ptr [eax + 0xc], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c2b2: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.edi) | 0)) | 0; // 79c2b5: lea ecx, [eax + edi]
        R.eax = (R.m.u32(((R.eax + R.edi + 0xc) | 0) >>> 0)) | 0; // 79c2b8: mov eax, dword ptr [eax + edi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 79c2bc: mov ecx, dword ptr [ecx + 4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79c2bf: cmp eax, ecx
        if (R.cLE) { pc = 0x79c350; continue; } // 79c2c1: jle 0x79c350
        pc = 0x79c2c7; continue;
      case 0x79c2c7:
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79c2c7: mov edx, dword ptr [0xae23a8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79c2cd: sub eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 79c2cf: add edx, ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 79c2d1: mov ecx, esi
        R.push((R.edx >>> 0)); // 79c2d3: push edx
        R.push((R.eax >>> 0)); // 79c2d4: push eax
        R.call(0x79c5c0, { n: 2, thisEcx: false, calleeClean: true }); // 79c2d5: call 0x79c5c0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c2da: mov eax, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 79c2dd: add eax, edi
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 79c2df: mov ecx, dword ptr [eax + 0xc]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 79c2e2: mov dword ptr [eax + 4], ecx
        pc = 0x79c350; continue; // 79c2e5: jmp 0x79c350
      case 0x79c2e7:
        R.sub(R.m.u32(((R.eax + 0x4) | 0) >>> 0), 0x5, 32); // 79c2e7: cmp dword ptr [eax + 4], 5
        if (!R.cL) { pc = 0x79c350; continue; } // 79c2eb: jge 0x79c350
        pc = 0x79c2ed; continue;
      case 0x79c2ed:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79c2ed: mov eax, dword ptr [0xae23a8]
        R.sub(R.m.u16(((R.eax + R.ebp + 0x8e) | 0) >>> 0), 0x0, 16); // 79c2f2: cmp word ptr [eax + ebp + 0x8e], 0
        if (!R.zf) { pc = 0x79c30c; continue; } // 79c2fb: jne 0x79c30c
        pc = 0x79c2fd; continue;
      case 0x79c2fd:
        R.m.w16(((R.eax + R.ebp + 0x8e) | 0) >>> 0, 0x1); // 79c2fd: mov word ptr [eax + ebp + 0x8e], 1
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79c307: mov eax, dword ptr [0xae23a8]
        pc = 0x79c30c; continue;
      case 0x79c30c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebp + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c30c: mov cx, word ptr [eax + ebp + 0x8e]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 79c314: add eax, ebp
        R.sub(((R.ecx >>> 0) & 0xffff), 0x5, 16); // 79c316: cmp cx, 5
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79c31a: movsx ecx, cx
        if (R.cL) { pc = 0x79c324; continue; } // 79c31d: jl 0x79c324
        pc = 0x79c31f; continue;
      case 0x79c31f:
        R.ecx = (0x5) | 0; // 79c31f: mov ecx, 5
        pc = 0x79c324; continue;
      case 0x79c324:
        R.push((R.eax >>> 0)); // 79c324: push eax
        R.push((R.ecx >>> 0)); // 79c325: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 79c326: mov ecx, esi
        R.call(0x79c5c0, { n: 2, thisEcx: false, calleeClean: true }); // 79c328: call 0x79c5c0
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 79c32d: mov edx, dword ptr [0xae23a8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebp + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c333: mov ax, word ptr [edx + ebp + 0x8e]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 79c33b: cmp ax, 5
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79c33f: movsx eax, ax
        if (R.cL) { pc = 0x79c349; continue; } // 79c342: jl 0x79c349
        pc = 0x79c344; continue;
      case 0x79c344:
        R.eax = (0x5) | 0; // 79c344: mov eax, 5
        pc = 0x79c349; continue;
      case 0x79c349:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c349: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.ecx + R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 79c34c: mov dword ptr [ecx + edi + 4], eax
        pc = 0x79c350; continue;
      case 0x79c350:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c350: mov eax, dword ptr [0xae2350]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 79c355: inc ebx
        R.ebp = (R.add((R.ebp >>> 0), 0x122, 32)) | 0; // 79c356: add ebp, 0x122
        R.edi = (R.add((R.edi >>> 0), 0x102, 32)) | 0; // 79c35c: add edi, 0x102
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 79c362: cmp ebx, eax
        if (R.cL) { pc = 0x79c298; continue; } // 79c364: jl 0x79c298
        pc = 0x79c36a; continue;
      case 0x79c36a:
        R.ecx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c36a: mov ecx, dword ptr [0xae2390]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79c370: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 79c372: test ecx, ecx
        if (R.cLE) { pc = 0x79c390; continue; } // 79c374: jle 0x79c390
        pc = 0x79c376; continue;
      case 0x79c376:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 79c376: xor ecx, ecx
        pc = 0x79c378; continue;
      case 0x79c378:
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c378: mov edx, dword ptr [0xae23e8]
        R.ecx = (R.add((R.ecx >>> 0), 0x2b, 32)) | 0; // 79c37e: add ecx, 0x2b
        R.m.w32(((R.ecx + R.edx + -0x2b) | 0) >>> 0, (R.eax >>> 0)); // 79c381: mov dword ptr [ecx + edx - 0x2b], eax
        R.edx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c385: mov edx, dword ptr [0xae2390]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79c38b: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 79c38c: cmp eax, edx
        if (R.cL) { pc = 0x79c378; continue; } // 79c38e: jl 0x79c378
        pc = 0x79c390; continue;
      case 0x79c390:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c390: mov eax, dword ptr [0xae2390]
        R.ecx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c395: mov ecx, dword ptr [0xae23e8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79c39b: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c39d: test eax, eax
        if (R.cLE) { pc = 0x79c3cd; continue; } // 79c39f: jle 0x79c3cd
        pc = 0x79c3a1; continue;
      case 0x79c3a1:
        R.eax = (R.m.u32(((R.ecx + 0x16) | 0) >>> 0)) | 0; // 79c3a1: mov eax, dword ptr [ecx + 0x16]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79c3a4: mov eax, dword ptr [eax]
        R.edx = ((R.eax >>> 0)) | 0; // 79c3a6: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x7, 32)) | 0; // 79c3a8: shl edx, 7
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 79c3ab: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c3ad: mov eax, dword ptr [esi + 0xc]
        R.ebx = (R.m.u32(((R.eax + R.edx * 2 + 0x8) | 0) >>> 0)) | 0; // 79c3b0: mov ebx, dword ptr [eax + edx*2 + 8]
        R.eax = (((R.eax + R.edx * 2 + 0x8) | 0)) | 0; // 79c3b4: lea eax, [eax + edx*2 + 8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 79c3b8: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 79c3ba: cmp edx, ebx
        if (!R.cL) { pc = 0x79c3c0; continue; } // 79c3bc: jge 0x79c3c0
        pc = 0x79c3be; continue;
      case 0x79c3be:
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 79c3be: mov dword ptr [eax], edx
        pc = 0x79c3c0; continue;
      case 0x79c3c0:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c3c0: mov eax, dword ptr [0xae2390]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 79c3c5: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x2b, 32)) | 0; // 79c3c6: add ecx, 0x2b
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 79c3c9: cmp edi, eax
        if (R.cL) { pc = 0x79c3a1; continue; } // 79c3cb: jl 0x79c3a1
        pc = 0x79c3cd; continue;
      case 0x79c3cd:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c3cd: mov eax, dword ptr [0xae2350]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 79c3d2: mov dword ptr [esp + 0x14], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c3da: test eax, eax
        if (R.cLE) { pc = 0x79c486; continue; } // 79c3dc: jle 0x79c486
        pc = 0x79c3e2; continue;
      case 0x79c3e2:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 79c3e2: xor edi, edi
        pc = 0x79c3e4; continue;
      case 0x79c3e4:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c3e4: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 79c3e7: lea eax, [ecx + edi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79c3ea: mov cx, word ptr [ecx + edi + 0x10]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 79c3ef: test cx, cx
        if (R.zf) { pc = 0x79c469; continue; } // 79c3f2: je 0x79c469
        pc = 0x79c3f4; continue;
      case 0x79c3f4:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 79c3f4: movsx edx, cx
        R.push(0x79d410); // 79c3f7: push 0x79d410
        R.push(0x10); // 79c3fc: push 0x10
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 79c3fe: add eax, 0x12
        R.push((R.edx >>> 0)); // 79c401: push edx
        R.push((R.eax >>> 0)); // 79c402: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 79c403: call 0x945333
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c408: mov ecx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 79c40b: add esp, 0x10
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 79c40e: xor ebp, ebp
        R.edx = (((R.m.u16(((R.ecx + R.edi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c410: movsx edx, word ptr [ecx + edi + 0x10]
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 79c415: lea eax, [ecx + edi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 79c418: test edx, edx
        if (R.cLE) { pc = 0x79c469; continue; } // 79c41a: jle 0x79c469
        pc = 0x79c41c; continue;
      case 0x79c41c:
        R.ebx = ((R.edx >>> 0)) | 0; // 79c41c: mov ebx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 79c41e: mov dword ptr [esp + 0x10], edi
        pc = 0x79c422; continue;
      case 0x79c422:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 79c422: mov eax, dword ptr [eax + 4]
        R.edx = R.eax < 0 ? -1 : 0; // 79c425: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 79c426: idiv ebx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79c428: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.edx + 0x16) | 0) >>> 0, (R.eax >>> 0)); // 79c42c: mov dword ptr [ecx + edx + 0x16], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c430: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.ecx + R.edi + 0x4) | 0) >>> 0)) | 0; // 79c433: mov eax, dword ptr [ecx + edi + 4]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 79c437: imul eax, ebp
        R.ebx = (((R.m.u16(((R.ecx + R.edi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c43a: movsx ebx, word ptr [ecx + edi + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 79c43f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 79c440: idiv ebx
        R.ebx = (R.m.u32(((R.ecx + R.edi + 0x8) | 0) >>> 0)) | 0; // 79c442: mov ebx, dword ptr [ecx + edi + 8]
        R.edx = ((R.eax >>> 0)) | 0; // 79c446: mov edx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 79c448: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 79c44c: add edx, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 79c44e: inc ebp
        R.m.w32(((R.ecx + R.eax + 0x12) | 0) >>> 0, (R.edx >>> 0)); // 79c44f: mov dword ptr [ecx + eax + 0x12], edx
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 79c453: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 79c456: add eax, 0x10
        R.ebx = (((R.m.u16(((R.ecx + R.edi + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 79c459: movsx ebx, word ptr [ecx + edi + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 79c45e: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 79c462: lea eax, [ecx + edi]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 79c465: cmp ebp, ebx
        if (R.cL) { pc = 0x79c422; continue; } // 79c467: jl 0x79c422
        pc = 0x79c469; continue;
      case 0x79c469:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 79c469: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 79c46d: mov ecx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79c473: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x102, 32)) | 0; // 79c474: add edi, 0x102
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 79c47a: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 79c47c: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x79c3e4; continue; } // 79c480: jl 0x79c3e4
        pc = 0x79c486; continue;
      case 0x79c486:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c486: mov eax, dword ptr [0xae2390]
        R.push(0x1); // 79c48b: push 1
        R.ecx = ((R.eax >>> 0)) | 0; // 79c48d: mov ecx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 79c48f: mov dword ptr [esi + 4], eax
        R.push((R.ecx >>> 0)); // 79c492: push ecx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 79c493: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c498: add esp, 8
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 79c49b: mov dword ptr [esi + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c49e: test eax, eax
        if (!R.zf) { pc = 0x79c516; continue; } // 79c4a0: jne 0x79c516
        pc = 0x79c4a2; continue;
      case 0x79c4a2:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 79c4a2: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 79c4a9: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 79c4ad: push edx
        R.push((R.eax >>> 0)); // 79c4ae: push eax
        R.push(0x0); // 79c4af: push 0
        R.push(0x0); // 79c4b1: push 0
        R.push(0xa6a22c); // 79c4b3: push 0xa6a22c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79c4b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79c4bd: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 79c4c0: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 79c4c7: lea edx, [esp + 0x1c]
        R.push(0x2dd); // 79c4cb: push 0x2dd
        R.push((R.ecx >>> 0)); // 79c4d0: push ecx
        R.push((R.edx >>> 0)); // 79c4d1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79c4d2: call 0x90d130
        R.push((R.eax >>> 0)); // 79c4d7: push eax
        R.push(0x9870e8); // 79c4d8: push 0x9870e8
        R.push(0xae24d0); // 79c4dd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79c4e2: call 0x944c9f
        R.push(0x0); // 79c4e7: push 0
        R.push(0xae24d0); // 79c4e9: push 0xae24d0
        R.push(0x9870e0); // 79c4ee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79c4f3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79c4f8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 79c4fb: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 79c505: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 79c50a: call 0x5a8f60
        R.push(0xffffffff); // 79c50f: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 79c511: call 0x945934
        pc = 0x79c516; continue;
      case 0x79c516:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79c516: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 79c51a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 79c51b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79c520: add esp, 4
        R.edi = (R.pop()) | 0; // 79c523: pop edi
        R.esi = (R.pop()) | 0; // 79c524: pop esi
        R.ebp = (R.pop()) | 0; // 79c525: pop ebp
        R.ebx = (R.pop()) | 0; // 79c526: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 79c527: add esp, 0x20c
        return R.ret(0); // 79c52d: ret 
      default: throw new Error(`f_79bf60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
