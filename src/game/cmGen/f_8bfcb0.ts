// 0x8bfcb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf4a0=1tc, 4cf5a0=1tc, 600a50=5, 68d1b0=0t, 842080=2tc, 843e10=4tc, 849ce0=4tc, 84aeb0=2tc, 8c1290=1tc, 8c6220=3tc, 8c6db0=1c, 8cbf70=1tc, 8d5170=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bfcb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bfcb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8bfcb0:
        R.push((R.ecx >>> 0)); // 8bfcb0: push ecx
        R.push((R.ebx >>> 0)); // 8bfcb1: push ebx
        R.push((R.ebp >>> 0)); // 8bfcb2: push ebp
        R.push((R.esi >>> 0)); // 8bfcb3: push esi
        R.push((R.edi >>> 0)); // 8bfcb4: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8bfcb5: mov edi, dword ptr [esp + 0x18]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8bfcb9: mov ebp, ecx
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bfcbb: mov esi, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfcbd: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfcc0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfcc3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfcc6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfcc9: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfcce: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bfcd1: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfcd2: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bfcd8: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfcdd: mov ecx, dword ptr [0xae23b4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bfce3: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bfce5: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8bfce7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8bfd04; continue; } // 8bfcec: je 0x8bfd04
        pc = 0x8bfcee; continue;
      case 0x8bfcee:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bfcee: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfcf1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfcf4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfcf7: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8bfcf9: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 8bfcfb: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8bfcfe: mov dword ptr [esp + 0x18], edx
        pc = 0x8bfd08; continue; // 8bfd02: jmp 0x8bfd08
      case 0x8bfd04:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8bfd04: mov dword ptr [esp + 0x18], ebx
        pc = 0x8bfd08; continue;
      case 0x8bfd08:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfd08: mov eax, dword ptr [esi + 8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfd0b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfd0d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfd10: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfd13: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bfd15: lea eax, [ecx + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8bfd18: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8bfd1c: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bfd20: cmp eax, ebx
        if (R.zf) { pc = 0x8bfd2a; continue; } // 8bfd22: je 0x8bfd2a
        pc = 0x8bfd24; continue;
      case 0x8bfd24:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bfd24: mov ecx, dword ptr [edi]
        R.m.w8(((R.ecx + 0x2d) | 0) >>> 0, 0x1); // 8bfd26: mov byte ptr [ecx + 0x2d], 1
        pc = 0x8bfd2a; continue;
      case 0x8bfd2a:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bfd2a: mov edi, dword ptr [edi]
        R.sub(R.m.u8(((R.edi + 0x2c) | 0) >>> 0), 0x13, 8); // 8bfd2c: cmp byte ptr [edi + 0x2c], 0x13
        if (!R.zf) { pc = 0x8bfd3a; continue; } // 8bfd30: jne 0x8bfd3a
        pc = 0x8bfd32; continue;
      case 0x8bfd32:
        R.push((R.edi >>> 0)); // 8bfd32: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfd33: mov ecx, ebp
        R.call(0x8cbf70, { n: 1, thisEcx: true, calleeClean: true }); // 8bfd35: call 0x8cbf70
        pc = 0x8bfd3a; continue;
      case 0x8bfd3a:
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0xb, 8); // 8bfd3a: cmp byte ptr [esi + 0x2c], 0xb
        if (R.cL) { pc = 0x8bfd4f; continue; } // 8bfd3e: jl 0x8bfd4f
        pc = 0x8bfd40; continue;
      case 0x8bfd40:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfd40: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfd43: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8bfd49: push edx
        R.call(0x4cf4a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bfd4a: call 0x4cf4a0
        pc = 0x8bfd4f; continue;
      case 0x8bfd4f:
        R.push((R.esi >>> 0)); // 8bfd4f: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfd50: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 8bfd52: mov byte ptr [esi + 0x2c], 3
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8bfd56: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfd5b: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfd5e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfd61: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bfd64: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfd6a: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfd6d: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfd72: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8bfd75: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8bfd76: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfd7b: mov ecx, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8bfd81: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8bfd83: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8bfd9a; continue; } // 8bfd88: je 0x8bfd9a
        pc = 0x8bfd8a; continue;
      case 0x8bfd8a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8bfd8a: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfd8d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfd90: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfd93: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8bfd95: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8bfd97: lea ebx, [eax + edx*4]
        pc = 0x8bfd9a; continue;
      case 0x8bfd9a:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfd9a: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8bfd9d: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfd9e: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfda0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfda3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfda6: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bfda8: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfdab: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8bfdb1: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bfdb2: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfdb7: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfdba: test eax, eax
        if (R.zf) { pc = 0x8bfdfd; continue; } // 8bfdbc: je 0x8bfdfd
        pc = 0x8bfdbe; continue;
      case 0x8bfdbe:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfdbe: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bfdc1: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfdc4: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfdc7: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfdcc: test eax, eax
        if (R.zf) { pc = 0x8bfdfd; continue; } // 8bfdce: je 0x8bfdfd
        pc = 0x8bfdd0; continue;
      case 0x8bfdd0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bfdd0: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfdd2: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfdd8: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfddb: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfdde: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8bfde1: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfde4: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8bfdea: push edx
        R.push((R.ebx >>> 0)); // 8bfdeb: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8bfdec: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfdf1: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfdf4: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfdf9: test eax, eax
        if (!R.zf) { pc = 0x8bfdd0; continue; } // 8bfdfb: jne 0x8bfdd0
        pc = 0x8bfdfd; continue;
      case 0x8bfdfd:
        R.push(0x0); // 8bfdfd: push 0
        R.push(0xa); // 8bfdff: push 0xa
        R.push((R.esi >>> 0)); // 8bfe01: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfe02: mov ecx, ebp
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x4); // 8bfe04: mov byte ptr [esi + 0x10], 4
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8bfe08: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfe0d: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bfe10: cmp al, 2
        if (R.zf) { pc = 0x8bfe28; continue; } // 8bfe12: je 0x8bfe28
        pc = 0x8bfe14; continue;
      case 0x8bfe14:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8bfe14: cmp al, 3
        if (R.zf) { pc = 0x8bfe28; continue; } // 8bfe16: je 0x8bfe28
        pc = 0x8bfe18; continue;
      case 0x8bfe18:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bfe18: cmp al, 0x14
        if (R.zf) { pc = 0x8bfe28; continue; } // 8bfe1a: je 0x8bfe28
        pc = 0x8bfe1c; continue;
      case 0x8bfe1c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfe1c: cmp al, 0xf
        if (R.zf) { pc = 0x8bfe2c; continue; } // 8bfe1e: je 0x8bfe2c
        pc = 0x8bfe20; continue;
      case 0x8bfe20:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bfe20: cmp al, 0x10
        if (R.zf) { pc = 0x8bfe28; continue; } // 8bfe22: je 0x8bfe28
        pc = 0x8bfe24; continue;
      case 0x8bfe24:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bfe24: cmp al, 4
        if (!R.zf) { pc = 0x8bfe98; continue; } // 8bfe26: jne 0x8bfe98
        pc = 0x8bfe28; continue;
      case 0x8bfe28:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfe28: cmp al, 0xf
        if (!R.zf) { pc = 0x8bfe32; continue; } // 8bfe2a: jne 0x8bfe32
        pc = 0x8bfe2c; continue;
      case 0x8bfe2c:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8bfe2c: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8bfe98; continue; } // 8bfe30: jb 0x8bfe98
        pc = 0x8bfe32; continue;
      case 0x8bfe32:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfe32: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfe34: test eax, eax
        if (R.zf) { pc = 0x8bfe81; continue; } // 8bfe36: je 0x8bfe81
        pc = 0x8bfe38; continue;
      case 0x8bfe38:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfe38: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8bfe3b: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfe3e: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfe40: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfe45: test eax, eax
        if (R.zf) { pc = 0x8bfe81; continue; } // 8bfe47: je 0x8bfe81
        pc = 0x8bfe49; continue;
      case 0x8bfe49:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8bfe49: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8bfe4b: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8bfe4e: mov ecx, dword ptr [eax + edx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfe51: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8bfe54: cmp al, 2
        if (R.zf) { pc = 0x8bfe6c; continue; } // 8bfe56: je 0x8bfe6c
        pc = 0x8bfe58; continue;
      case 0x8bfe58:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8bfe58: cmp al, 3
        if (R.zf) { pc = 0x8bfe6c; continue; } // 8bfe5a: je 0x8bfe6c
        pc = 0x8bfe5c; continue;
      case 0x8bfe5c:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8bfe5c: cmp al, 0x14
        if (R.zf) { pc = 0x8bfe6c; continue; } // 8bfe5e: je 0x8bfe6c
        pc = 0x8bfe60; continue;
      case 0x8bfe60:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfe60: cmp al, 0xf
        if (R.zf) { pc = 0x8bfe70; continue; } // 8bfe62: je 0x8bfe70
        pc = 0x8bfe64; continue;
      case 0x8bfe64:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8bfe64: cmp al, 0x10
        if (R.zf) { pc = 0x8bfe6c; continue; } // 8bfe66: je 0x8bfe6c
        pc = 0x8bfe68; continue;
      case 0x8bfe68:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8bfe68: cmp al, 4
        if (!R.zf) { pc = 0x8bfe98; continue; } // 8bfe6a: jne 0x8bfe98
        pc = 0x8bfe6c; continue;
      case 0x8bfe6c:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8bfe6c: cmp al, 0xf
        if (!R.zf) { pc = 0x8bfe76; continue; } // 8bfe6e: jne 0x8bfe76
        pc = 0x8bfe70; continue;
      case 0x8bfe70:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), 0x3, 8); // 8bfe70: cmp byte ptr [ecx + 0x2e], 3
        if (R.cf) { pc = 0x8bfe98; continue; } // 8bfe74: jb 0x8bfe98
        pc = 0x8bfe76; continue;
      case 0x8bfe76:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bfe76: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bfe78: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfe7d: test eax, eax
        if (!R.zf) { pc = 0x8bfe49; continue; } // 8bfe7f: jne 0x8bfe49
        pc = 0x8bfe81; continue;
      case 0x8bfe81:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfe81: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ebp + 0x86e) | 0) >>> 0)) | 0; // 8bfe84: mov edx, dword ptr [ebp + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfe8a: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8bfe8d: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8bfe90: test al, 1
        if (R.zf) { pc = 0x8bfe98; continue; } // 8bfe92: je 0x8bfe98
        pc = 0x8bfe94; continue;
      case 0x8bfe94:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8bfe94: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8bfe96: mov byte ptr [ecx], al
        pc = 0x8bfe98; continue;
      case 0x8bfe98:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8bfe98: mov edi, dword ptr [esp + 0x20]
        R.sub(((R.edi >>> 0) & 0xffff), 0x2, 16); // 8bfe9c: cmp di, 2
        if (!R.zf) { pc = 0x8bfeaa; continue; } // 8bfea0: jne 0x8bfeaa
        pc = 0x8bfea2; continue;
      case 0x8bfea2:
        R.push((R.esi >>> 0)); // 8bfea2: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8bfea3: mov ecx, ebp
        R.call(0x8c1290, { n: 1, thisEcx: true, calleeClean: true }); // 8bfea5: call 0x8c1290
        pc = 0x8bfeaa; continue;
      case 0x8bfeaa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfeaa: mov dl, byte ptr [esi + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8bfead: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8bfeaf: cmp dl, 0xb
        R.push(0x0); // 8bfeb2: push 0
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8bfeb4: setne al
        R.push((R.eax >>> 0)); // 8bfeb7: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bfeb8: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfebb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bfebe: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bfec1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bfec4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bfec9: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bfecc: mov eax, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8bfecf: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfed0: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bfed6: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfed9: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bfedb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bfede: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bfee0: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bfee3: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8bfee9: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8bfeea: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfeef: test eax, eax
        if (R.zf) { pc = 0x8bff35; continue; } // 8bfef1: je 0x8bff35
        pc = 0x8bfef3; continue;
      case 0x8bfef3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8bfef3: mov dl, byte ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8bfef5: cmp dl, 0xb
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bfef8: mov edx, dword ptr [0xae23b4]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8bfefe: setne al
        R.push((R.eax >>> 0)); // 8bff01: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bff02: mov eax, dword ptr [esi + 8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bff05: add edx, eax
        R.push(0x1); // 8bff07: push 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bff09: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8bff0c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bff0f: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8bff11: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8bff14: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bff15: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bff18: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bff1b: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bff1e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bff21: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bff26: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bff29: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8bff2a: mov ecx, dword ptr [ebp + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8bff30: call 0x843e10
        pc = 0x8bff35; continue;
      case 0x8bff35:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8bff35: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 8bff3b: push edi
        R.push((R.esi >>> 0)); // 8bff3c: push esi
        R.call(0x8d5170, { n: 2, thisEcx: true, calleeClean: true }); // 8bff3d: call 0x8d5170
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8bff42: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8bff45: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bff4b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8bff4d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8bff50: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8bff53: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bff55: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8bff58: lea edx, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bff5b: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 8bff5e: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bff5f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bff62: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bff65: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bff6a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bff6d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bff6e: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8bff74: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bff79: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8bff7c: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bff80: test eax, eax
        if (R.zf) { pc = 0x8bffcd; continue; } // 8bff82: je 0x8bffcd
        pc = 0x8bff84; continue;
      case 0x8bff84:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bff84: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8bff87: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bff8a: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bff8d: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8bff92: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bff94: test edi, edi
        if (R.zf) { pc = 0x8bffcd; continue; } // 8bff96: je 0x8bffcd
        pc = 0x8bff98; continue;
      case 0x8bff98:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8bff98: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8bff9b: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8bff9c: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bff9e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8bffa1: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8bffa4: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8bffa7: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8bffac: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8bffaf: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8bffb0: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8bffb6: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 8bffbb: mov byte ptr [edi + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bffbf: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8bffc2: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8bffc7: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bffc9: test edi, edi
        if (!R.zf) { pc = 0x8bff98; continue; } // 8bffcb: jne 0x8bff98
        pc = 0x8bffcd; continue;
      case 0x8bffcd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bffcd: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bffd0: test eax, eax
        if (R.zf) { pc = 0x8c006b; continue; } // 8bffd2: je 0x8c006b
        pc = 0x8bffd8; continue;
      case 0x8bffd8:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8bffd8: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bffdc: test eax, eax
        if (R.zf) { pc = 0x8c006b; continue; } // 8bffde: je 0x8c006b
        pc = 0x8bffe4; continue;
      case 0x8bffe4:
        R.push(0x0); // 8bffe4: push 0
        R.push(0x0); // 8bffe6: push 0
        R.push(0x1); // 8bffe8: push 1
        R.push(0x0); // 8bffea: push 0
        R.push((R.eax >>> 0)); // 8bffec: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8bffed: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8bfff2: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bfff5: test eax, eax
        if (!R.zf) { pc = 0x8c006b; continue; } // 8bfff7: jne 0x8c006b
        pc = 0x8bfff9; continue;
      case 0x8bfff9:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bfff9: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8bfffc: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8bffff: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0002: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0005: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c000a: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c000c: test edi, edi
        if (R.zf) { pc = 0x8c006b; continue; } // 8c000e: je 0x8c006b
        pc = 0x8c0010; continue;
      case 0x8c0010:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c0010: mov eax, dword ptr [edi]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c0012: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 8c0016: push ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0017: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c001a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c001d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0020: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0025: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c0028: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c0029: mov ecx, dword ptr [ebp + 0x856]
        R.call(0x842080, { n: 2, thisEcx: true, calleeClean: true }); // 8c002f: call 0x842080
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c0034: test al, al
        if (R.zf) { pc = 0x8c005d; continue; } // 8c0036: je 0x8c005d
        pc = 0x8c0038; continue;
      case 0x8c0038:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c0038: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c003a: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8c0040: push 0
        R.push(0x1); // 8c0042: push 1
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0044: lea edx, [eax + eax*4]
        R.push((R.ebx >>> 0)); // 8c0047: push ebx
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0048: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c004b: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c004e: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c0051: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c0057: push edx
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c0058: call 0x843e10
        pc = 0x8c005d; continue;
      case 0x8c005d:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c005d: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0060: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c0065: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c0067: test edi, edi
        if (!R.zf) { pc = 0x8c0010; continue; } // 8c0069: jne 0x8c0010
        pc = 0x8c006b; continue;
      case 0x8c006b:
        R.edi = (R.pop()) | 0; // 8c006b: pop edi
        R.esi = (R.pop()) | 0; // 8c006c: pop esi
        R.ebp = (R.pop()) | 0; // 8c006d: pop ebp
        R.ebx = (R.pop()) | 0; // 8c006e: pop ebx
        R.ecx = (R.pop()) | 0; // 8c006f: pop ecx
        return R.ret(3); // 8c0070: ret 0xc
      default: throw new Error(`f_8bfcb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
