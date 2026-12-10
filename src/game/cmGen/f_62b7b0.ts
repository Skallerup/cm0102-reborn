// 0x62b7b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418f60=2tc, 456770=2tc, 54a3f0=0t, 62c680=1tc, 62ce30=1c, 62d140=3tc, 62d250=8tc, 62e010=0t, 62e9e0=7t, 68d040=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_62bcd8_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x0, 0x5, 0x5, 0x0, 0x0, 0x2, 0x5, 0x5, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x4, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x4, 0x56, 0x85, 0xc0, 0x57, 0xf, 0x84, 0xd2, 0x0, 0x0, 0x0, 0x8b, 0x10, 0x8b, 0x35, 0x64, 0x23, 0xae, 0x0, 0x3b, 0xd6, 0xf, 0x8d, 0xc2, 0x0, 0x0, 0x0, 0x66, 0x8b, 0x7c, 0x24, 0x10, 0x8b, 0xf2, 0xc1, 0xe6, 0x5, 0x2b, 0xf2, 0x8b, 0x11, 0x66, 0x89, 0x7c, 0x16, 0xa, 0x8b, 0x10, 0x8b, 0xf2, 0xc1, 0xe6, 0x5, 0x2b, 0xf2, 0x8b, 0x11, 0x8d, 0x7c, 0x16, 0xc, 0x66, 0x8b, 0x74, 0x16, 0xc, 0x66, 0x81, 0xfe, 0x18, 0xfc, 0x7d, 0x35, 0xf, 0xbf, 0xc6, 0xf, 0xbf, 0x4c, 0x24, 0x14, 0x89, 0x44, 0x24, 0x10, 0xdb, 0x44, 0x24, 0x10, 0x89, 0x4c, 0x24, 0x10, 0xdc, 0xd, 0xc0, 0xba, 0x96, 0x0, 0xdc, 0x25, 0x18, 0x8e, 0x96, 0x0, 0xdb, 0x44, 0x24, 0x10, 0xde, 0xc9, 0xe8, 0xb9, 0x98, 0x31, 0x0, 0x3, 0xc6, 0x66, 0x89, 0x7, 0x5f, 0x5e, 0xc2, 0xc, 0x0, 0x8b, 0x50, 0x61, 0x53, 0x66, 0xf, 0xbe, 0x5a, 0x44, 0x66, 0xf, 0xbe, 0x52, 0x3c, 0x3, 0xda, 0x66, 0xf, 0xbe, 0x50, 0x5b, 0x3, 0xda, 0xf, 0xbf, 0xd3, 0xbb, 0xb0, 0x4, 0x0, 0x0, 0x2b, 0xda, 0xf, 0xbf, 0xd6, 0x3b, 0xd3, 0x5b, 0x7d, 0xe, 0x8b, 0x44, 0x24, 0x14, 0x3, 0xf0, 0x66, 0x89, 0x37, 0x5f, 0x5e, 0xc2, 0xc, 0x0, 0x66, 0x81, 0xfe, 0xe2, 0x4, 0x7d, 0x21, 0x8b, 0x0, 0x8b, 0xd0, 0xc1, 0xe2, 0x5, 0x2b, 0xd0];

export function f_62b7b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62b7b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62b7b0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 62b7b0: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 62b7b3: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 62b7b4: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 62b7b6: push ebp
        R.push((R.esi >>> 0)); // 62b7b7: push esi
        R.esi = (R.m.u32(((R.ebx + 0x28) | 0) >>> 0)) | 0; // 62b7b8: mov esi, dword ptr [ebx + 0x28]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 62b7bb: xor ebp, ebp
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 62b7bd: cmp esi, ebp
        R.push((R.edi >>> 0)); // 62b7bf: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 62b7c0: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x62b7d9; continue; } // 62b7c4: je 0x62b7d9
        pc = 0x62b7c6; continue;
      case 0x62b7c6:
        R.ecx = ((R.esi >>> 0)) | 0; // 62b7c6: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 62b7c8: call 0x68d040
        R.push((R.esi >>> 0)); // 62b7cd: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 62b7ce: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62b7d3: add esp, 4
        R.m.w32(((R.ebx + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 62b7d6: mov dword ptr [ebx + 0x28], ebp
        pc = 0x62b7d9; continue;
      case 0x62b7d9:
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 62b7d9: mov edx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 62b7dc: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62b7df: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 62b7e1: cmp edx, ebp
        if (R.cLE) { pc = 0x62b7fa; continue; } // 62b7e3: jle 0x62b7fa
        pc = 0x62b7e5; continue;
      case 0x62b7e5:
        R.eax = (R.add((R.eax >>> 0), 0x2e, 32)) | 0; // 62b7e5: add eax, 0x2e
        pc = 0x62b7e8; continue;
      case 0x62b7e8:
        R.m.w16(((R.eax + -0x2) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + -0x2) | 0) >>> 0), -1, 16)); // 62b7e8: dec word ptr [eax - 2]
        R.m.w16(((R.eax) | 0) >>> 0, R.incdec(R.m.u16(((R.eax) | 0) >>> 0), -1, 16)); // 62b7ec: dec word ptr [eax]
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 62b7ef: mov edx, dword ptr [ebx + 8]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 62b7f2: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x30, 32)) | 0; // 62b7f3: add eax, 0x30
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 62b7f6: cmp ecx, edx
        if (R.cL) { pc = 0x62b7e8; continue; } // 62b7f8: jl 0x62b7e8
        pc = 0x62b7fa; continue;
      case 0x62b7fa:
        R.eax = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 62b7fa: mov eax, dword ptr [0xdd6ecc]
        R.ecx = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 62b7ff: mov ecx, dword ptr [0xdd6ec8]
        R.push((R.eax >>> 0)); // 62b805: push eax
        R.push((R.ecx >>> 0)); // 62b806: push ecx
        R.ecx = (0xae2c90) | 0; // 62b807: mov ecx, 0xae2c90
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 62b80c: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62b811: test eax, eax
        if (R.zf) { pc = 0x62b846; continue; } // 62b813: je 0x62b846
        pc = 0x62b815; continue;
      case 0x62b815:
        R.sub(R.m.u16(((0xae2c90) | 0) >>> 0), 0xb4, 16); // 62b815: cmp word ptr [0xae2c90], 0xb4
        if (!R.zf) { pc = 0x62b846; continue; } // 62b81e: jne 0x62b846
        pc = 0x62b820; continue;
      case 0x62b820:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62b820: mov eax, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62b825: mov edi, dword ptr [0xae23bc]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 62b82b: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 62b82d: cmp eax, ebp
        if (R.cLE) { pc = 0x62b846; continue; } // 62b82f: jle 0x62b846
        pc = 0x62b831; continue;
      case 0x62b831:
        R.push((R.edi >>> 0)); // 62b831: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 62b832: mov ecx, ebx
        R.call(0x62c680, { n: 1, thisEcx: true, calleeClean: true }); // 62b834: call 0x62c680
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62b839: mov eax, dword ptr [0xae2364]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 62b83e: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 62b83f: add edi, 0x6e
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62b842: cmp esi, eax
        if (R.cL) { pc = 0x62b831; continue; } // 62b844: jl 0x62b831
        pc = 0x62b846; continue;
      case 0x62b846:
        R.ecx = (0xae2c90) | 0; // 62b846: mov ecx, 0xae2c90
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 62b84b: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 62b850: cmp ax, 6
        if (R.zf) { pc = 0x62bca7; continue; } // 62b854: je 0x62bca7
        pc = 0x62b85a; continue;
      case 0x62b85a:
        R.ecx = (0xae2c90) | 0; // 62b85a: mov ecx, 0xae2c90
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 62b85f: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 62b864: cmp ax, 5
        if (R.zf) { pc = 0x62bca7; continue; } // 62b868: je 0x62bca7
        pc = 0x62b86e; continue;
      case 0x62b86e:
        R.eax = (0x1b4e81b5) | 0; // 62b86e: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((0xae2364) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62b873: imul dword ptr [0xae2364]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 62b879: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 62b87c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62b87e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62b881: add edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0xa, 16); // 62b883: cmp dx, 0xa
        if (!R.cL) { pc = 0x62b88e; continue; } // 62b887: jge 0x62b88e
        pc = 0x62b889; continue;
      case 0x62b889:
        R.edx = (0xa) | 0; // 62b889: mov edx, 0xa
        pc = 0x62b88e; continue;
      case 0x62b88e:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 62b88e: movsx ecx, dx
        R.eax = (0x92492493) | 0; // 62b891: mov eax, 0x92492493
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 62b896: mov dword ptr [esp + 0x28], ecx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 62b89a: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62b89c: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 62b89e: mov dword ptr [esp + 0x14], ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 62b8a2: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 62b8a5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 62b8a7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62b8aa: add edx, eax
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 62b8ac: cmp ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62b8ae: mov dword ptr [esp + 0x24], edx
        if (R.cLE) { pc = 0x62bca7; continue; } // 62b8b2: jle 0x62bca7
        pc = 0x62b8b8; continue;
      case 0x62b8b8:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62b8b8: mov ecx, dword ptr [0xae2364]
        R.push((R.ecx >>> 0)); // 62b8be: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b8bf: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 62b8c4: mov esi, eax
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62b8c6: mov ecx, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62b8cc: add esp, 4
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 62b8cf: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 62b8d2: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 62b8d5: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 62b8d8: shl eax, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 62b8da: mov dword ptr [esp + 0x1c], eax
        R.edi = (((R.eax + R.ecx) | 0)) | 0; // 62b8de: lea edi, [eax + ecx]
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x61) | 0) >>> 0)) | 0; // 62b8e1: mov eax, dword ptr [eax + ecx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62b8e5: test eax, eax
        if (!R.zf) { pc = 0x62b8f2; continue; } // 62b8e7: jne 0x62b8f2
        pc = 0x62b8e9; continue;
      case 0x62b8e9:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x14) | 0) >>> 0), -1, 32)); // 62b8e9: dec dword ptr [esp + 0x14]
        pc = 0x62bc92; continue; // 62b8ed: jmp 0x62bc92
      case 0x62b8f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62b8f2: mov al, byte ptr [edi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 62b8f5: cmp al, 0xb
        if (R.zf) { pc = 0x62b905; continue; } // 62b8f7: je 0x62b905
        pc = 0x62b8f9; continue;
      case 0x62b8f9:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 62b8f9: cmp al, 0xf
        if (R.zf) { pc = 0x62b905; continue; } // 62b8fb: je 0x62b905
        pc = 0x62b8fd; continue;
      case 0x62b8fd:
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 62b8fd: cmp al, 0xd
        if (!R.zf) { pc = 0x62bc92; continue; } // 62b8ff: jne 0x62bc92
        pc = 0x62b905; continue;
      case 0x62b905:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 62b905: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 62b90b: push 0
        R.push((R.edi >>> 0)); // 62b90d: push edi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 62b90e: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62b913: test al, al
        if (!R.zf) { pc = 0x62bc92; continue; } // 62b915: jne 0x62bc92
        pc = 0x62b91b; continue;
      case 0x62b91b:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62b91b: mov edx, dword ptr [edi + 0x61]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0x14, 8); // 62b91e: cmp byte ptr [edx + 0xf], 0x14
        if (!R.zf) { pc = 0x62b93f; continue; } // 62b922: jne 0x62b93f
        pc = 0x62b924; continue;
      case 0x62b924:
        R.push(0x5); // 62b924: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b926: call 0x90cfc0
        R.push(0x2); // 62b92b: push 2
        R.ebp = ((R.eax >>> 0)) | 0; // 62b92d: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b92f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62b934: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 62b937: cmp ebp, eax
        if (!R.cLE) { pc = 0x62bc92; continue; } // 62b939: jg 0x62bc92
        pc = 0x62b93f; continue;
      case 0x62b93f:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62b93f: mov eax, dword ptr [ebx]
        R.ebp = ((R.esi >>> 0)) | 0; // 62b941: mov ebp, esi
        R.ebp = (R.shl((R.ebp >>> 0), 0x5, 32)) | 0; // 62b943: shl ebp, 5
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 62b946: sub ebp, esi
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 62b948: add eax, ebp
        R.sub(R.m.u32(((R.eax + 0xe) | 0) >>> 0), 0xffffffff, 32); // 62b94a: cmp dword ptr [eax + 0xe], -1
        if (!R.zf) { pc = 0x62bc92; continue; } // 62b94e: jne 0x62bc92
        pc = 0x62b954; continue;
      case 0x62b954:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xff, 8); // 62b954: cmp byte ptr [eax + 0x12], 0xff
        if (R.cLE) { pc = 0x62b98e; continue; } // 62b958: jle 0x62b98e
        pc = 0x62b95a; continue;
      case 0x62b95a:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62b95a: mov ecx, dword ptr [ebx]
        R.push(0x64); // 62b95c: push 0x64
        R.esi = (((R.ecx + R.ebp) | 0)) | 0; // 62b95e: lea esi, [ecx + ebp]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b961: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62b966: mov edx, dword ptr [edi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62b969: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b96c: movsx ecx, byte ptr [edx + 0x2d]
        R.edx = (((R.m.u8(((R.esi + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b970: movsx edx, byte ptr [esi + 0x1e]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 62b974: sub ecx, 3
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 62b977: lea ecx, [ecx + ecx*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62b97a: add ecx, edx
        R.edx = (((R.m.u8(((R.esi + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b97c: movsx edx, byte ptr [esi + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62b980: add ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 62b982: shl ecx, 1
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62b984: cmp eax, ecx
        if (!R.cLE) { pc = 0x62bc92; continue; } // 62b986: jg 0x62bc92
        pc = 0x62b98c; continue;
      case 0x62b98c:
        pc = 0x62b9bb; continue; // 62b98c: jmp 0x62b9bb
      case 0x62b98e:
        R.push(0xa0); // 62b98e: push 0xa0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b993: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62b998: mov ecx, dword ptr [edi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62b99b: add esp, 4
        R.ecx = (((R.m.u8(((R.ecx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b99e: movsx ecx, byte ptr [ecx + 0x2d]
        R.ecx = (R.sub((R.ecx >>> 0), 0x3, 32)) | 0; // 62b9a2: sub ecx, 3
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 62b9a5: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62b9a8: mov ecx, dword ptr [ebx]
        R.ecx = (((R.m.u8(((R.ecx + R.ebp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b9aa: movsx ecx, byte ptr [ecx + ebp + 0x1e]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62b9af: add edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 62b9b1: shl edx, 1
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 62b9b3: cmp eax, edx
        if (!R.cLE) { pc = 0x62bc92; continue; } // 62b9b5: jg 0x62bc92
        pc = 0x62b9bb; continue;
      case 0x62b9bb:
        R.push(0x3); // 62b9bb: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b9bd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62b9c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62b9c5: test eax, eax
        if (!R.zf) { pc = 0x62bc92; continue; } // 62b9c7: jne 0x62bc92
        pc = 0x62b9cd; continue;
      case 0x62b9cd:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62b9cd: mov edx, dword ptr [ebx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62b9cf: mov cl, byte ptr [edx + ebp + 0x1e]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 62b9d3: lea eax, [edx + ebp]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 62b9d6: cmp cl, 0x14
        if (R.cL) { pc = 0x62bc92; continue; } // 62b9d9: jl 0x62bc92
        pc = 0x62b9df; continue;
      case 0x62b9df:
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0xff, 8); // 62b9df: cmp byte ptr [eax + 0x12], 0xff
        if (R.cLE) { pc = 0x62ba19; continue; } // 62b9e3: jle 0x62ba19
        pc = 0x62b9e5; continue;
      case 0x62b9e5:
        R.eax = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 62b9e5: movsx eax, byte ptr [eax + 0x13]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 62b9e9: add eax, 2
        R.push((R.eax >>> 0)); // 62b9ec: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b9ed: call 0x90cfc0
        R.push(0x3); // 62b9f2: push 3
        R.esi = ((R.eax >>> 0)) | 0; // 62b9f4: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62b9f6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 62b9fb: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62b9fe: cmp esi, eax
        if (R.cLE) { pc = 0x62ba19; continue; } // 62ba00: jle 0x62ba19
        pc = 0x62ba02; continue;
      case 0x62ba02:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62ba02: mov ecx, dword ptr [ebx]
        R.eax = (((R.m.u8(((R.ecx + R.ebp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 62ba04: movsx eax, byte ptr [ecx + ebp + 0x12]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 62ba09: lea edx, [eax + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4 + 0x9e7ad9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62ba0c: mov bl, byte ptr [eax + edx*4 + 0x9e7ad9]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62ba13: mov byte ptr [esp + 0x18], bl
        pc = 0x62ba60; continue; // 62ba17: jmp 0x62ba60
      case 0x62ba19:
        R.push(0xc); // 62ba19: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62ba1b: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62ba20: mov bl, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62ba22: add esp, 4
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62ba25: test bl, bl
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62ba27: mov byte ptr [esp + 0x18], bl
        if (!R.zf) { pc = 0x62ba3b; continue; } // 62ba2b: jne 0x62ba3b
        pc = 0x62ba2d; continue;
      case 0x62ba2d:
        R.push(0x64); // 62ba2d: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62ba2f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62ba34: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62ba37: test eax, eax
        if (!R.zf) { pc = 0x62ba19; continue; } // 62ba39: jne 0x62ba19
        pc = 0x62ba3b; continue;
      case 0x62ba3b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62ba3b: movsx eax, bl
        R.ecx = (((R.m.u8(((R.eax + R.eax * 2 + 0x9e7f05) | 0) >>> 0)) << 24 >> 24)) | 0; // 62ba3e: movsx ecx, byte ptr [eax + eax*2 + 0x9e7f05]
        R.edx = (((R.m.u8(((R.eax + R.eax * 2 + 0x9e7f06) | 0) >>> 0)) << 24 >> 24)) | 0; // 62ba46: movsx edx, byte ptr [eax + eax*2 + 0x9e7f06]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62ba4e: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 62ba50: add edx, 2
        R.push((R.edx >>> 0)); // 62ba53: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62ba54: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62ba59: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62ba5c: test eax, eax
        if (R.zf) { pc = 0x62ba19; continue; } // 62ba5e: je 0x62ba19
        pc = 0x62ba60; continue;
      case 0x62ba60:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62ba60: mov eax, dword ptr [edi + 0x61]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0xf, 8); // 62ba63: cmp byte ptr [eax + 0xf], 0xf
        if (!R.cL) { pc = 0x62ba77; continue; } // 62ba67: jge 0x62ba77
        pc = 0x62ba69; continue;
      case 0x62ba69:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 62ba69: cmp bl, 7
        if (!R.zf) { pc = 0x62ba77; continue; } // 62ba6c: jne 0x62ba77
        pc = 0x62ba6e; continue;
      case 0x62ba6e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x14) | 0) >>> 0), -1, 32)); // 62ba6e: dec dword ptr [esp + 0x14]
        pc = 0x62bc8e; continue; // 62ba72: jmp 0x62bc8e
      case 0x62ba77:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62ba77: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 62ba7b: push edi
        R.call(0x62ce30, { n: 1, thisEcx: false, calleeClean: true }); // 62ba7c: call 0x62ce30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62ba81: test eax, eax
        if (!R.zf) { pc = 0x62bc8e; continue; } // 62ba83: jne 0x62bc8e
        pc = 0x62ba89; continue;
      case 0x62ba89:
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 62ba89: movsx ecx, word ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62ba8e: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62ba92: mov edx, dword ptr [0xae23bc]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62ba98: cmp eax, ecx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62ba9a: mov eax, dword ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x62baa7; continue; } // 62ba9e: jge 0x62baa7
        pc = 0x62baa0; continue;
      case 0x62baa0:
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62baa0: add eax, edx
        R.push((R.eax >>> 0)); // 62baa2: push eax
        R.push(0xffffffff); // 62baa3: push -1
        pc = 0x62baac; continue; // 62baa5: jmp 0x62baac
      case 0x62baa7:
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62baa7: add eax, edx
        R.push((R.eax >>> 0)); // 62baa9: push eax
        R.push(0x0); // 62baaa: push 0
        pc = 0x62baac; continue;
      case 0x62baac:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62baac: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 62bab0: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62bab1: mov ecx, dword ptr [esp + 0x1c]
        R.call(0x62d140, { n: 3, thisEcx: true, calleeClean: true }); // 62bab5: call 0x62d140
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62baba: mov byte ptr [esp + 0x20], al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62babe: movsx eax, al
        R.eax = (R.add((R.eax >>> 0), 0xfffffff4, 32)) | 0; // 62bac1: add eax, -0xc
        R.sub((R.eax >>> 0), 0x30, 32); // 62bac4: cmp eax, 0x30
        if (!R.cBE) { pc = 0x62bc67; continue; } // 62bac7: ja 0x62bc67
        pc = 0x62bacd; continue;
      case 0x62bacd:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 62bacd: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_62bcd8_1u, 0x62bcd8, 1, ((R.eax + 0x62bcd8) | 0))) & 0xff) << 0)) | 0; // 62bacf: mov dl, byte ptr [eax + 0x62bcd8]
        pc = [0x62bb13, 0x62bc8e, 0x62badc, 0x62bc0f, 0x62bc35, 0x62bc67][R.edx >>> 0]; continue; // 62bad5: jmp dword ptr [edx*4 + 0x62bcc0]
      case 0x62badc:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62badc: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 62bae0: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bae2: mov al, byte ptr [ecx + ebp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62bae6: cmp al, 0xff
        if (R.cLE) { pc = 0x62bc67; continue; } // 62bae8: jle 0x62bc67
        pc = 0x62baee; continue;
      case 0x62baee:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62baee: movsx eax, al
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 62baf1: lea edx, [eax + eax*2]
        R.sub(R.m.u8(((R.eax + R.edx * 4 + 0x9e7ad9) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 62baf4: cmp byte ptr [eax + edx*4 + 0x9e7ad9], bl
        if (!R.zf) { pc = 0x62bc67; continue; } // 62bafb: jne 0x62bc67
        pc = 0x62bb01; continue;
      case 0x62bb01:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb01: mov eax, dword ptr [edi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x1b) | 0) >>> 0), 0x14, 8); // 62bb04: cmp byte ptr [eax + 0x1b], 0x14
        if (!R.zf) { pc = 0x62bc67; continue; } // 62bb08: jne 0x62bc67
        pc = 0x62bb0e; continue;
      case 0x62bb0e:
        pc = 0x62bbf9; continue; // 62bb0e: jmp 0x62bbf9
      case 0x62bb13:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb13: mov ecx, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bb16: mov al, byte ptr [ecx + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 62bb19: cmp al, 0x14
        if (!R.zf) { pc = 0x62bb80; continue; } // 62bb1b: jne 0x62bb80
        pc = 0x62bb1d; continue;
      case 0x62bb1d:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62bb1d: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62bb21: mov eax, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bb23: mov al, byte ptr [eax + ebp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62bb27: cmp al, 0xff
        if (R.cLE) { pc = 0x62bb56; continue; } // 62bb29: jle 0x62bb56
        pc = 0x62bb2b; continue;
      case 0x62bb2b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62bb2b: movsx eax, al
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62bb2e: lea ecx, [eax + eax*2]
        R.sub(R.m.u8(((R.eax + R.ecx * 4 + 0x9e7ad9) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 62bb31: cmp byte ptr [eax + ecx*4 + 0x9e7ad9], bl
        if (!R.zf) { pc = 0x62bb56; continue; } // 62bb38: jne 0x62bb56
        pc = 0x62bb3a; continue;
      case 0x62bb3a:
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb3a: mov esi, dword ptr [edi + 0x61]
        R.push(0x3); // 62bb3d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bb3f: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 62bb44: or dl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bb47: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bb4a: sub dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bb4c: mov al, byte ptr [esi + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bb4f: add al, dl
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62bb51: mov byte ptr [esi + 0x1b], al
        pc = 0x62bb98; continue; // 62bb54: jmp 0x62bb98
      case 0x62bb56:
        R.push(0x3); // 62bb56: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bb58: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bb5d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bb60: test eax, eax
        if (R.zf) { pc = 0x62bb98; continue; } // 62bb62: je 0x62bb98
        pc = 0x62bb64; continue;
      case 0x62bb64:
        R.esi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb64: mov esi, dword ptr [edi + 0x61]
        R.push(0x2); // 62bb67: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bb69: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 62bb6e: or cl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bb71: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bb74: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bb76: mov al, byte ptr [esi + 0x1b]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bb79: add al, cl
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62bb7b: mov byte ptr [esi + 0x1b], al
        pc = 0x62bb98; continue; // 62bb7e: jmp 0x62bb98
      case 0x62bb80:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 62bb80: cmp al, 0xf
        if (R.cLE) { pc = 0x62bb98; continue; } // 62bb82: jle 0x62bb98
        pc = 0x62bb84; continue;
      case 0x62bb84:
        R.push(0x3); // 62bb84: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bb86: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bb8b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bb8e: test eax, eax
        if (!R.zf) { pc = 0x62bb98; continue; } // 62bb90: jne 0x62bb98
        pc = 0x62bb92; continue;
      case 0x62bb92:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb92: mov eax, dword ptr [edi + 0x61]
        R.m.w8(((R.eax + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x1b) | 0) >>> 0), -1, 8)); // 62bb95: dec byte ptr [eax + 0x1b]
        pc = 0x62bb98; continue;
      case 0x62bb98:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bb98: mov eax, dword ptr [edi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x36) | 0) >>> 0), 0x14, 8); // 62bb9b: cmp byte ptr [eax + 0x36], 0x14
        if (!R.zf) { pc = 0x62bbf3; continue; } // 62bb9f: jne 0x62bbf3
        pc = 0x62bba1; continue;
      case 0x62bba1:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62bba1: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62bba5: mov eax, dword ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bba7: mov al, byte ptr [eax + ebp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62bbab: cmp al, 0xff
        if (R.cLE) { pc = 0x62bbdd; continue; } // 62bbad: jle 0x62bbdd
        pc = 0x62bbaf; continue;
      case 0x62bbaf:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62bbaf: movsx eax, al
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62bbb2: lea ecx, [eax + eax*2]
        R.sub(R.m.u8(((R.eax + R.ecx * 4 + 0x9e7ad9) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 62bbb5: cmp byte ptr [eax + ecx*4 + 0x9e7ad9], bl
        if (!R.zf) { pc = 0x62bbdd; continue; } // 62bbbc: jne 0x62bbdd
        pc = 0x62bbbe; continue;
      case 0x62bbbe:
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bbbe: mov edi, dword ptr [edi + 0x61]
        R.push(0x3); // 62bbc1: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bbc3: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 62bbc8: or dl, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bbcb: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bbce: sub dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bbd0: mov al, byte ptr [edi + 0x36]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 62bbd3: add al, dl
        R.m.w8(((R.edi + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62bbd5: mov byte ptr [edi + 0x36], al
        pc = 0x62bc67; continue; // 62bbd8: jmp 0x62bc67
      case 0x62bbdd:
        R.push(0x3); // 62bbdd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bbdf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bbe4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bbe7: test eax, eax
        if (R.zf) { pc = 0x62bc67; continue; } // 62bbe9: je 0x62bc67
        pc = 0x62bbeb; continue;
      case 0x62bbeb:
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bbeb: mov edi, dword ptr [edi + 0x61]
        R.m.w8(((R.edi + 0x36) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x36) | 0) >>> 0), -1, 8)); // 62bbee: dec byte ptr [edi + 0x36]
        pc = 0x62bc67; continue; // 62bbf1: jmp 0x62bc67
      case 0x62bbf3:
        R.sub(R.m.u8(((R.eax + 0x1b) | 0) >>> 0), 0x11, 8); // 62bbf3: cmp byte ptr [eax + 0x1b], 0x11
        if (R.cLE) { pc = 0x62bc67; continue; } // 62bbf7: jle 0x62bc67
        pc = 0x62bbf9; continue;
      case 0x62bbf9:
        R.push(0x3); // 62bbf9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bbfb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bc00: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bc03: test eax, eax
        if (!R.zf) { pc = 0x62bc67; continue; } // 62bc05: jne 0x62bc67
        pc = 0x62bc07; continue;
      case 0x62bc07:
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bc07: mov edi, dword ptr [edi + 0x61]
        R.m.w8(((R.edi + 0x1b) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x1b) | 0) >>> 0), -1, 8)); // 62bc0a: dec byte ptr [edi + 0x1b]
        pc = 0x62bc67; continue; // 62bc0d: jmp 0x62bc67
      case 0x62bc0f:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bc0f: mov eax, dword ptr [edi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bc12: mov cl, byte ptr [eax + 0x1d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 62bc15: cmp cl, 0x14
        if (!R.zf) { pc = 0x62bc20; continue; } // 62bc18: jne 0x62bc20
        pc = 0x62bc1a; continue;
      case 0x62bc1a:
        R.m.w8(((R.eax + 0x1d) | 0) >>> 0, 0x13); // 62bc1a: mov byte ptr [eax + 0x1d], 0x13
        pc = 0x62bc67; continue; // 62bc1e: jmp 0x62bc67
      case 0x62bc20:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 62bc20: cmp cl, 0xf
        if (R.cLE) { pc = 0x62bc67; continue; } // 62bc23: jle 0x62bc67
        pc = 0x62bc25; continue;
      case 0x62bc25:
        R.push(0x3); // 62bc25: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bc27: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bc2c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bc2f: test eax, eax
        if (!R.zf) { pc = 0x62bc67; continue; } // 62bc31: jne 0x62bc67
        pc = 0x62bc33; continue;
      case 0x62bc33:
        pc = 0x62bc61; continue; // 62bc33: jmp 0x62bc61
      case 0x62bc35:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bc35: mov eax, dword ptr [edi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62bc38: mov al, byte ptr [eax + 0x1d]
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 62bc3b: cmp al, 0x14
        if (!R.zf) { pc = 0x62bc4f; continue; } // 62bc3d: jne 0x62bc4f
        pc = 0x62bc3f; continue;
      case 0x62bc3f:
        R.push(0x3); // 62bc3f: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bc41: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bc46: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bc49: test eax, eax
        if (R.zf) { pc = 0x62bc67; continue; } // 62bc4b: je 0x62bc67
        pc = 0x62bc4d; continue;
      case 0x62bc4d:
        pc = 0x62bc61; continue; // 62bc4d: jmp 0x62bc61
      case 0x62bc4f:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 62bc4f: cmp al, 0xf
        if (R.cLE) { pc = 0x62bc67; continue; } // 62bc51: jle 0x62bc67
        pc = 0x62bc53; continue;
      case 0x62bc53:
        R.push(0x3); // 62bc53: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62bc55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62bc5a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62bc5d: test eax, eax
        if (!R.zf) { pc = 0x62bc67; continue; } // 62bc5f: jne 0x62bc67
        pc = 0x62bc61; continue;
      case 0x62bc61:
        R.edi = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 62bc61: mov edi, dword ptr [edi + 0x61]
        R.m.w8(((R.edi + 0x1d) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x1d) | 0) >>> 0), -1, 8)); // 62bc64: dec byte ptr [edi + 0x1d]
        pc = 0x62bc67; continue;
      case 0x62bc67:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 62bc67: mov ecx, dword ptr [0xae23bc]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62bc6d: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62bc71: mov eax, dword ptr [esp + 0x20]
        R.push(0x0); // 62bc75: push 0
        R.push(0x0); // 62bc77: push 0
        R.push(0xffffffff); // 62bc79: push -1
        R.push(0x1); // 62bc7b: push 1
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 62bc7d: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62bc7f: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 62bc83: push 0
        R.push((R.edx >>> 0)); // 62bc85: push edx
        R.push(0x0); // 62bc86: push 0
        R.push((R.eax >>> 0)); // 62bc88: push eax
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 62bc89: call 0x62d250
        pc = 0x62bc8e; continue;
      case 0x62bc8e:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62bc8e: mov ebx, dword ptr [esp + 0x10]
        pc = 0x62bc92; continue;
      case 0x62bc92:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62bc92: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 62bc96: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62bc9a: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62bc9b: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62bc9d: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x62b8b8; continue; } // 62bca1: jl 0x62b8b8
        pc = 0x62bca7; continue;
      case 0x62bca7:
        R.ecx = ((R.ebx >>> 0)) | 0; // 62bca7: mov ecx, ebx
        R.call(0x62e010, { n: 0, thisEcx: true, calleeClean: false }); // 62bca9: call 0x62e010
        R.ecx = ((R.ebx >>> 0)) | 0; // 62bcae: mov ecx, ebx
        R.call(0x62e9e0, { n: 7, thisEcx: true, calleeClean: false }); // 62bcb0: call 0x62e9e0
        R.edi = (R.pop()) | 0; // 62bcb5: pop edi
        R.esi = (R.pop()) | 0; // 62bcb6: pop esi
        R.ebp = (R.pop()) | 0; // 62bcb7: pop ebp
        R.ebx = (R.pop()) | 0; // 62bcb8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 62bcb9: add esp, 0x1c
        return R.ret(0); // 62bcbc: ret 
      default: throw new Error(`f_62b7b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
