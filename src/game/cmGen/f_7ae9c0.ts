// 0x7ae9c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 48d500=1tc, 53e990=5, 549ef0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5e8290=9, 616f20=4, 6181d0=4t, 66f4e0=2, 7b0050=0t, 806450=183t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae9c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae9c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ae9c0:
        R.esp = (R.sub((R.esp >>> 0), 0x2dc, 32)) | 0; // 7ae9c0: sub esp, 0x2dc
        R.push((R.ebx >>> 0)); // 7ae9c6: push ebx
        R.push((R.ebp >>> 0)); // 7ae9c7: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7ae9c8: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7ae9ca: push esi
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7ae9cb: or esi, 0xffffffff
        R.push((R.edi >>> 0)); // 7ae9ce: push edi
        R.eax = (R.m.u32(((R.ebp + 0x180) | 0) >>> 0)) | 0; // 7ae9cf: mov eax, dword ptr [ebp + 0x180]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7ae9d5: cmp eax, esi
        if (R.cLE) { pc = 0x7aee67; continue; } // 7ae9d7: jle 0x7aee67
        pc = 0x7ae9dd; continue;
      case 0x7ae9dd:
        R.edx = (R.m.u32(((R.ebp + 0x17c) | 0) >>> 0)) | 0; // 7ae9dd: mov edx, dword ptr [ebp + 0x17c]
        R.ecx = (((R.ebp + 0x184) | 0)) | 0; // 7ae9e3: lea ecx, [ebp + 0x184]
        R.push((R.ecx >>> 0)); // 7ae9e9: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x178) | 0) >>> 0)) | 0; // 7ae9ea: mov ecx, dword ptr [ebp + 0x178]
        R.push((R.edx >>> 0)); // 7ae9f0: push edx
        R.edx = (R.m.u32(((R.ebp + 0x174) | 0) >>> 0)) | 0; // 7ae9f1: mov edx, dword ptr [ebp + 0x174]
        R.push((R.ecx >>> 0)); // 7ae9f7: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ae9f8: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7ae9fb: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7ae9fc: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7ae9ff: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7aea02: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7aea07: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7aea0a: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7aea0b: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aea10: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7aea13: test eax, eax
        if (R.zf) { pc = 0x7aee67; continue; } // 7aea15: je 0x7aee67
        pc = 0x7aea1b; continue;
      case 0x7aea1b:
        R.eax = (R.m.u32(((R.ebp + 0x180) | 0) >>> 0)) | 0; // 7aea1b: mov eax, dword ptr [ebp + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7aea21: mov ecx, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7aea27: xor edi, edi
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7aea29: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7aea2c: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7aea2f: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7aea32: lea eax, [ecx + eax*2]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7aea35: cmp eax, edi
        if (R.zf) { pc = 0x7aee67; continue; } // 7aea37: je 0x7aee67
        pc = 0x7aea3d; continue;
      case 0x7aea3d:
        R.sub(R.m.u8(((R.ebp + 0xa) | 0) >>> 0), 0x4, 8); // 7aea3d: cmp byte ptr [ebp + 0xa], 4
        if (R.zf) { pc = 0x7aea7b; continue; } // 7aea41: je 0x7aea7b
        pc = 0x7aea43; continue;
      case 0x7aea43:
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 7aea43: lea edx, [esp + 0xec]
        R.eax = (((R.esp + 0x1ec) | 0)) | 0; // 7aea4a: lea eax, [esp + 0x1ec]
        R.push((R.edx >>> 0)); // 7aea51: push edx
        R.push((R.eax >>> 0)); // 7aea52: push eax
        R.push((R.edi >>> 0)); // 7aea53: push edi
        R.push((R.edi >>> 0)); // 7aea54: push edi
        R.push(0xa701b0); // 7aea55: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7aea5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aea5f: add esp, 0x14
        R.ecx = (((R.esp + 0xec) | 0)) | 0; // 7aea62: lea ecx, [esp + 0xec]
        R.edx = (((R.esp + 0x1ec) | 0)) | 0; // 7aea69: lea edx, [esp + 0x1ec]
        R.push(0x18e); // 7aea70: push 0x18e
        R.push((R.ecx >>> 0)); // 7aea75: push ecx
        pc = 0x7aee38; continue; // 7aea76: jmp 0x7aee38
      case 0x7aea7b:
        R.ebx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7aea7b: mov ebx, dword ptr [esp + 0x2f0]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7aea82: cmp ebx, edi
        if (R.cL) { pc = 0x7aeb28; continue; } // 7aea84: jl 0x7aeb28
        pc = 0x7aea8a; continue;
      case 0x7aea8a:
        R.sub((R.ebx >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 7aea8a: cmp ebx, dword ptr [0xae2350]
        if (!R.cL) { pc = 0x7aeb28; continue; } // 7aea90: jge 0x7aeb28
        pc = 0x7aea96; continue;
      case 0x7aea96:
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7aea96: mov ecx, dword ptr [0xae23a8]
        R.edi = (((R.ebx + R.ebx * 8) | 0)) | 0; // 7aea9c: lea edi, [ebx + ebx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 7aea9f: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 7aeaa2: add edi, ebx
        R.push(0x1); // 7aeaa4: push 1
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 7aeaa6: shl edi, 1
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7aeaa8: lea eax, [esp + 0x28]
        R.push(0xc8); // 7aeaac: push 0xc8
        R.edx = (((R.edi + R.ecx) | 0)) | 0; // 7aeab1: lea edx, [edi + ecx]
        R.push((R.eax >>> 0)); // 7aeab4: push eax
        R.push((R.edx >>> 0)); // 7aeab5: push edx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 7aeab6: call 0x6181d0
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7aeabb: mov eax, dword ptr [0xae23a8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7aeac0: add esp, 0x10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7aeac3: lea ecx, [esp + 0x24]
        R.edx = (((R.ebp + 0xb) | 0)) | 0; // 7aeac7: lea edx, [ebp + 0xb]
        R.eax = (((R.m.u8(((R.edi + R.eax + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 7aeaca: movsx eax, byte ptr [edi + eax + 0x37]
        R.push((R.ecx >>> 0)); // 7aeacf: push ecx
        R.push((R.eax >>> 0)); // 7aead0: push eax
        R.push((R.eax >>> 0)); // 7aead1: push eax
        R.push(0xa70240); // 7aead2: push 0xa70240
        R.push((R.edx >>> 0)); // 7aead7: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7aead8: call 0x66f4e0
        R.push(0x3); // 7aeadd: push 3
        R.m.w32(((R.ebp + 0x18c) | 0) >>> 0, (R.ebx >>> 0)); // 7aeadf: mov dword ptr [ebp + 0x18c], ebx
        R.m.w8(((R.ebp + 0x194) | 0) >>> 0, 0xff); // 7aeae5: mov byte ptr [ebp + 0x194], 0xff
        R.m.w32(((R.ebp + 0x195) | 0) >>> 0, (R.esi >>> 0)); // 7aeaec: mov dword ptr [ebp + 0x195], esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aeaf2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7aeaf7: add esp, 0x18
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7aeafa: inc eax
        R.ecx = (0xae2c90) | 0; // 7aeafb: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 7aeb00: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7aeb01: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7aeb05: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7aeb06: call 0x54c5b0
        R.push((R.eax >>> 0)); // 7aeb0b: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7aeb0c: lea ecx, [esp + 0x1c]
        pc = 0x7aeb10; continue;
      case 0x7aeb10:
        R.push((R.ecx >>> 0)); // 7aeb10: push ecx
        pc = 0x7aeb11; continue;
      case 0x7aeb11:
        R.ecx = (((R.ebp + 0x1ad) | 0)) | 0; // 7aeb11: lea ecx, [ebp + 0x1ad]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aeb17: call 0x417c10
        pc = 0x7aeb1c; continue;
      case 0x7aeb1c:
        R.m.w8(((R.ebp + 0x1b5) | 0) >>> 0, 0x0); // 7aeb1c: mov byte ptr [ebp + 0x1b5], 0
        pc = 0x7aede1; continue; // 7aeb23: jmp 0x7aede1
      case 0x7aeb28:
        R.ebx = (R.m.u32(((R.esp + 0x2f4) | 0) >>> 0)) | 0; // 7aeb28: mov ebx, dword ptr [esp + 0x2f4]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7aeb2f: cmp bl, 1
        if (R.cL) { pc = 0x7aeb9d; continue; } // 7aeb32: jl 0x7aeb9d
        pc = 0x7aeb34; continue;
      case 0x7aeb34:
        R.sub(((R.ebx >>> 0) & 0xff), 0xe, 8); // 7aeb34: cmp bl, 0xe
        if (!R.cLE) { pc = 0x7aeb9d; continue; } // 7aeb37: jg 0x7aeb9d
        pc = 0x7aeb39; continue;
      case 0x7aeb39:
        R.push(0x1); // 7aeb39: push 1
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7aeb3b: lea edx, [esp + 0x28]
        R.push(0xc8); // 7aeb3f: push 0xc8
        R.push((R.edx >>> 0)); // 7aeb44: push edx
        R.push((R.ebx >>> 0)); // 7aeb45: push ebx
        R.call(0x616f20, { n: 4, thisEcx: false, calleeClean: false }); // 7aeb46: call 0x616f20
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7aeb4b: add esp, 0x10
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7aeb4e: lea eax, [esp + 0x24]
        R.ecx = (((R.ebp + 0xb) | 0)) | 0; // 7aeb52: lea ecx, [ebp + 0xb]
        R.push((R.eax >>> 0)); // 7aeb55: push eax
        R.push(0x64); // 7aeb56: push 0x64
        R.push(0x64); // 7aeb58: push 0x64
        R.push(0xa70220); // 7aeb5a: push 0xa70220
        R.push((R.ecx >>> 0)); // 7aeb5f: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7aeb60: call 0x66f4e0
        R.push(0x3); // 7aeb65: push 3
        R.m.w32(((R.ebp + 0x18c) | 0) >>> 0, (R.esi >>> 0)); // 7aeb67: mov dword ptr [ebp + 0x18c], esi
        R.m.w8(((R.ebp + 0x194) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7aeb6d: mov byte ptr [ebp + 0x194], bl
        R.m.w32(((R.ebp + 0x195) | 0) >>> 0, (R.esi >>> 0)); // 7aeb73: mov dword ptr [ebp + 0x195], esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aeb79: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7aeb7e: add esp, 0x18
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7aeb81: inc eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7aeb82: lea edx, [esp + 0x18]
        R.ecx = (0xae2c90) | 0; // 7aeb86: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 7aeb8b: push eax
        R.push((R.edx >>> 0)); // 7aeb8c: push edx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7aeb8d: call 0x54c5b0
        R.push((R.eax >>> 0)); // 7aeb92: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7aeb93: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7aeb97: push eax
        pc = 0x7aeb11; continue; // 7aeb98: jmp 0x7aeb11
      case 0x7aeb9d:
        R.ebx = (R.m.u32(((R.esp + 0x2f8) | 0) >>> 0)) | 0; // 7aeb9d: mov ebx, dword ptr [esp + 0x2f8]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7aeba4: cmp ebx, edi
        if (R.cL) { pc = 0x7aed2c; continue; } // 7aeba6: jl 0x7aed2c
        pc = 0x7aebac; continue;
      case 0x7aebac:
        R.sub((R.ebx >>> 0), R.m.u32(((0xae2378) | 0) >>> 0), 32); // 7aebac: cmp ebx, dword ptr [0xae2378]
        if (!R.cL) { pc = 0x7aed2c; continue; } // 7aebb2: jge 0x7aed2c
        pc = 0x7aebb8; continue;
      case 0x7aebb8:
        R.ecx = (((R.ebx + R.ebx * 2) | 0)) | 0; // 7aebb8: lea ecx, [ebx + ebx*2]
        R.edx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 7aebbb: lea edx, [ebx + ecx*4]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7aebbe: mov ecx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7aebc4: add ecx, ebx
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 7aebc6: lea eax, [ebx + edx*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7aebc9: lea edx, [ecx + eax*2]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7aebcc: lea eax, [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7aebd0: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7aebd4: mov ecx, esi
        R.edi = (((R.edx + 0x4) | 0)) | 0; // 7aebd6: lea edi, [edx + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7aebd9: xor eax, eax
        R.str('repne scasb'); // 7aebdb: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7aebdd: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7aebdf: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 7aebe1: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7aebe3: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7aebe5: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7aebe9: shr ecx, 2
        R.str('rep movsd'); // 7aebec: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7aebee: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7aebf0: and ecx, 3
        R.str('rep movsb'); // 7aebf3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (((R.m.u8(((R.edx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 7aebf5: movsx eax, byte ptr [edx + 0x37]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7aebf9: lea ecx, [esp + 0x24]
        R.edx = (((R.ebp + 0xb) | 0)) | 0; // 7aebfd: lea edx, [ebp + 0xb]
        R.push((R.ecx >>> 0)); // 7aec00: push ecx
        R.push((R.eax >>> 0)); // 7aec01: push eax
        R.push((R.eax >>> 0)); // 7aec02: push eax
        R.push(0xa70200); // 7aec03: push 0xa70200
        R.push((R.edx >>> 0)); // 7aec08: push edx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 7aec09: call 0x66f4e0
        R.m.w32(((R.ebp + 0x18c) | 0) >>> 0, 0xffffffff); // 7aec0e: mov dword ptr [ebp + 0x18c], 0xffffffff
        R.m.w8(((R.ebp + 0x194) | 0) >>> 0, 0xff); // 7aec18: mov byte ptr [ebp + 0x194], 0xff
        R.m.w32(((R.ebp + 0x195) | 0) >>> 0, (R.ebx >>> 0)); // 7aec1f: mov dword ptr [ebp + 0x195], ebx
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7aec25: mov ecx, dword ptr [0xadadfc]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aec2b: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 7aec2e: lea eax, [esp + 0x20]
        R.ecx = (R.m.u32(((R.ecx + R.ebx * 4) | 0) >>> 0)) | 0; // 7aec32: mov ecx, dword ptr [ecx + ebx*4]
        R.push((R.eax >>> 0)); // 7aec35: push eax
        R.call(0x48d500, { n: 1, thisEcx: true, calleeClean: true }); // 7aec36: call 0x48d500
        R.esi = ((R.eax >>> 0)) | 0; // 7aec3b: mov esi, eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7aec3d: lea ecx, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aec41: mov dx, word ptr [esi + 0xe]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aec45: mov ax, word ptr [esi + 0xc]
        R.push((R.edx >>> 0)); // 7aec49: push edx
        R.push((R.eax >>> 0)); // 7aec4a: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7aec4b: call 0x549ef0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7aec50: lea ecx, [esp + 0x10]
        R.edi = (((R.ebp + 0x1b6) | 0)) | 0; // 7aec54: lea edi, [ebp + 0x1b6]
        R.push((R.eax >>> 0)); // 7aec5a: push eax
        R.push((R.ecx >>> 0)); // 7aec5b: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7aec5c: mov ecx, edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aec5e: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7aec63: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7aec67: lea edx, [eax + eax*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 4 + -0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aec6a: mov cx, word ptr [esi + edx*4 - 6]
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 7aec6f: lea eax, [esi + edx*4]
        R.push((R.ecx >>> 0)); // 7aec72: push ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7aec73: lea ecx, [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aec77: mov dx, word ptr [eax - 8]
        R.push((R.edx >>> 0)); // 7aec7b: push edx
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7aec7c: call 0x549ef0
        R.push((R.eax >>> 0)); // 7aec81: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7aec82: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7aec86: push eax
        R.ecx = (((R.ebp + 0x1be) | 0)) | 0; // 7aec87: lea ecx, [ebp + 0x1be]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aec8d: call 0x417c10
        R.push((R.esi >>> 0)); // 7aec92: push esi
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 7aec93: call 0x9452ca
        R.push(0x3); // 7aec98: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aec9a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7aec9f: add esp, 8
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7aeca2: inc eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7aeca3: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 7aeca7: push eax
        R.push((R.ecx >>> 0)); // 7aeca8: push ecx
        R.ecx = (0xae2c90) | 0; // 7aeca9: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7aecae: call 0x54c5b0
        R.esi = (((R.ebp + 0x1ad) | 0)) | 0; // 7aecb3: lea esi, [ebp + 0x1ad]
        R.push((R.eax >>> 0)); // 7aecb9: push eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7aecba: lea edx, [esp + 0x14]
        R.push((R.edx >>> 0)); // 7aecbe: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 7aecbf: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aecc1: call 0x417c10
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7aecc6: lea eax, [esp + 0x18]
        R.push(0x2); // 7aecca: push 2
        R.push((R.eax >>> 0)); // 7aeccc: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7aeccd: mov ecx, edi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 7aeccf: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7aecd4: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7aecd6: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aecd9: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7aecdd: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7aece1: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7aece5: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7aecea: cmp dx, ax
        if (!R.cBE) { pc = 0x7aed05; continue; } // 7aeced: ja 0x7aed05
        pc = 0x7aecef; continue;
      case 0x7aecef:
        if (R.cf) { pc = 0x7aeb1c; continue; } // 7aecef: jb 0x7aeb1c
        pc = 0x7aecf5; continue;
      case 0x7aecf5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7aecf5: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 7aecf7: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7aecfa: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7aecfd: test eax, eax
        if (R.zf) { pc = 0x7aeb1c; continue; } // 7aecff: je 0x7aeb1c
        pc = 0x7aed05; continue;
      case 0x7aed05:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7aed05: lea eax, [esp + 0x18]
        R.push(0x2); // 7aed09: push 2
        R.push((R.eax >>> 0)); // 7aed0b: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7aed0c: mov ecx, edi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 7aed0e: call 0x54c8e0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7aed13: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7aed17: push eax
        R.push((R.ecx >>> 0)); // 7aed18: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7aed19: mov ecx, esi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aed1b: call 0x417c10
        R.m.w8(((R.ebp + 0x1b5) | 0) >>> 0, 0x0); // 7aed20: mov byte ptr [ebp + 0x1b5], 0
        pc = 0x7aede1; continue; // 7aed27: jmp 0x7aede1
      case 0x7aed2c:
        R.ebx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 7aed2c: mov ebx, dword ptr [esp + 0x2fc]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7aed33: cmp ebx, edi
        if (R.zf) { pc = 0x7aed83; continue; } // 7aed35: je 0x7aed83
        pc = 0x7aed37; continue;
      case 0x7aed37:
        R.edx = (((R.ebp + 0xb) | 0)) | 0; // 7aed37: lea edx, [ebp + 0xb]
        R.push(0xa701f0); // 7aed3a: push 0xa701f0
        R.push((R.edx >>> 0)); // 7aed3f: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7aed40: call 0x66f4e0
        R.push(0x3); // 7aed45: push 3
        R.m.w32(((R.ebp + 0x18c) | 0) >>> 0, (R.esi >>> 0)); // 7aed47: mov dword ptr [ebp + 0x18c], esi
        R.m.w8(((R.ebp + 0x194) | 0) >>> 0, 0xff); // 7aed4d: mov byte ptr [ebp + 0x194], 0xff
        R.m.w32(((R.ebp + 0x195) | 0) >>> 0, (R.esi >>> 0)); // 7aed54: mov dword ptr [ebp + 0x195], esi
        R.m.w32(((R.ebp + 0x199) | 0) >>> 0, (R.ebx >>> 0)); // 7aed5a: mov dword ptr [ebp + 0x199], ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7aed60: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7aed65: add esp, 0xc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7aed68: inc eax
        R.ecx = (0xae2c90) | 0; // 7aed69: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 7aed6e: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7aed6f: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7aed73: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7aed74: call 0x54c5b0
        R.push((R.eax >>> 0)); // 7aed79: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7aed7a: lea ecx, [esp + 0x14]
        pc = 0x7aeb10; continue; // 7aed7e: jmp 0x7aeb10
      case 0x7aed83:
        R.ebx = (R.m.u32(((R.esp + 0x300) | 0) >>> 0)) | 0; // 7aed83: mov ebx, dword ptr [esp + 0x300]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7aed8a: cmp ebx, edi
        if (R.zf) { pc = 0x7aee05; continue; } // 7aed8c: je 0x7aee05
        pc = 0x7aed8e; continue;
      case 0x7aed8e:
        R.edx = (((R.ebp + 0xb) | 0)) | 0; // 7aed8e: lea edx, [ebp + 0xb]
        R.push(0xa701e0); // 7aed91: push 0xa701e0
        R.push((R.edx >>> 0)); // 7aed96: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7aed97: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7aed9c: add esp, 8
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7aed9f: lea eax, [esp + 0x18]
        R.ecx = (0xae2c90) | 0; // 7aeda3: mov ecx, 0xae2c90
        R.m.w32(((R.ebp + 0x18c) | 0) >>> 0, (R.esi >>> 0)); // 7aeda8: mov dword ptr [ebp + 0x18c], esi
        R.push(0x1); // 7aedae: push 1
        R.push((R.eax >>> 0)); // 7aedb0: push eax
        R.m.w8(((R.ebp + 0x194) | 0) >>> 0, 0xff); // 7aedb1: mov byte ptr [ebp + 0x194], 0xff
        R.m.w32(((R.ebp + 0x195) | 0) >>> 0, (R.esi >>> 0)); // 7aedb8: mov dword ptr [ebp + 0x195], esi
        R.m.w32(((R.ebp + 0x19d) | 0) >>> 0, (R.ebx >>> 0)); // 7aedbe: mov dword ptr [ebp + 0x19d], ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7aedc4: call 0x54c5b0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7aedc9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7aedcd: push eax
        R.push((R.ecx >>> 0)); // 7aedce: push ecx
        R.ecx = (((R.ebp + 0x1ad) | 0)) | 0; // 7aedcf: lea ecx, [ebp + 0x1ad]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7aedd5: call 0x417c10
        R.m.w8(((R.ebp + 0x1b5) | 0) >>> 0, 0x1); // 7aedda: mov byte ptr [ebp + 0x1b5], 1
        pc = 0x7aede1; continue;
      case 0x7aede1:
        R.ecx = ((R.ebp >>> 0)) | 0; // 7aede1: mov ecx, ebp
        R.call(0x7b0050, { n: 0, thisEcx: true, calleeClean: false }); // 7aede3: call 0x7b0050
        R.ecx = (((R.ebp + 0x1fa) | 0)) | 0; // 7aede8: lea ecx, [ebp + 0x1fa]
        R.call(0x806450, { n: 183, thisEcx: true, calleeClean: false }); // 7aedee: call 0x806450
        R.edi = (R.pop()) | 0; // 7aedf3: pop edi
        R.esi = (R.pop()) | 0; // 7aedf4: pop esi
        R.ebp = (R.pop()) | 0; // 7aedf5: pop ebp
        R.eax = (0x1) | 0; // 7aedf6: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7aedfb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2dc, 32)) | 0; // 7aedfc: add esp, 0x2dc
        return R.ret(5); // 7aee02: ret 0x14
      case 0x7aee05:
        R.edx = (((R.esp + 0x1ec) | 0)) | 0; // 7aee05: lea edx, [esp + 0x1ec]
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 7aee0c: lea eax, [esp + 0xec]
        R.push((R.edx >>> 0)); // 7aee13: push edx
        R.push((R.eax >>> 0)); // 7aee14: push eax
        R.push((R.edi >>> 0)); // 7aee15: push edi
        R.push((R.edi >>> 0)); // 7aee16: push edi
        R.push(0xa701b0); // 7aee17: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7aee1c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aee21: add esp, 0x14
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 7aee24: lea ecx, [esp + 0x1ec]
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 7aee2b: lea edx, [esp + 0xec]
        R.push(0x21d); // 7aee32: push 0x21d
        R.push((R.ecx >>> 0)); // 7aee37: push ecx
        pc = 0x7aee38; continue;
      case 0x7aee38:
        R.push((R.edx >>> 0)); // 7aee38: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7aee39: call 0x90d130
        R.push((R.eax >>> 0)); // 7aee3e: push eax
        R.push(0x9870e8); // 7aee3f: push 0x9870e8
        R.push(0xae24d0); // 7aee44: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7aee49: call 0x944c9f
        R.push((R.edi >>> 0)); // 7aee4e: push edi
        R.push(0xae24d0); // 7aee4f: push 0xae24d0
        R.push(0x9870e0); // 7aee54: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7aee59: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7aee5e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7aee61: mov dword ptr [0xb67a34], edi
        pc = 0x7aee67; continue;
      case 0x7aee67:
        R.edi = (R.pop()) | 0; // 7aee67: pop edi
        R.esi = (R.pop()) | 0; // 7aee68: pop esi
        R.ebp = (R.pop()) | 0; // 7aee69: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7aee6a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7aee6c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2dc, 32)) | 0; // 7aee6d: add esp, 0x2dc
        return R.ret(5); // 7aee73: ret 0x14
      default: throw new Error(`f_7ae9c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
