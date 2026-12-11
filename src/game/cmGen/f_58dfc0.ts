// 0x58dfc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c8e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58dfc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58dfc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58dfc0:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 58dfc0: sub esp, 0x1c
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 58dfc3: mov eax, dword ptr [0xae2350]
        R.push((R.edi >>> 0)); // 58dfc8: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 58dfc9: xor edi, edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 58dfcb: mov dword ptr [esp + 8], ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 58dfcf: cmp eax, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 58dfd1: mov dword ptr [esp + 0xc], edi
        if (R.cLE) { pc = 0x58e184; continue; } // 58dfd5: jle 0x58e184
        pc = 0x58dfdb; continue;
      case 0x58dfdb:
        R.push((R.ebx >>> 0)); // 58dfdb: push ebx
        R.push((R.ebp >>> 0)); // 58dfdc: push ebp
        R.push((R.esi >>> 0)); // 58dfdd: push esi
        pc = 0x58dfde; continue;
      case 0x58dfde:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58dfde: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 58dfe2: xor ebp, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 58dfe4: xor al, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 58dfe6: mov dword ptr [esp + 0x10], ebp
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 58dfea: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58dfec: mov cx, word ptr [edi + edx + 0xa]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 58dff1: test cx, cx
        R.esi = (((R.edi + R.edx) | 0)) | 0; // 58dff4: lea esi, [edi + edx]
        if (R.cLE) { pc = 0x58e01b; continue; } // 58dff7: jle 0x58e01b
        pc = 0x58dff9; continue;
      case 0x58dff9:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 58dff9: cmp al, 8
        if (!R.cL) { pc = 0x58e017; continue; } // 58dffb: jge 0x58e017
        pc = 0x58dffd; continue;
      case 0x58dffd:
        R.ebx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58dffd: mov ebx, dword ptr [esi + 4]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58e000: movsx edx, al
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 58e003: lea edx, [edx + edx*4]
        R.edx = (((R.m.u16(((R.edx + R.ebx) | 0) >>> 0)) << 16 >> 16)) | 0; // 58e006: movsx edx, word ptr [edx + ebx]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 58e00a: add ebp, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 58e00c: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 58e00e: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 58e012: cmp dx, cx
        if (R.cL) { pc = 0x58dff9; continue; } // 58e015: jl 0x58dff9
        pc = 0x58e017; continue;
      case 0x58e017:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 58e017: mov dword ptr [esp + 0x10], ebp
        pc = 0x58e01b; continue;
      case 0x58e01b:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 58e01b: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 58e01f: cmp dx, cx
        R.ebx = ((R.ebp >>> 0)) | 0; // 58e022: mov ebx, ebp
        if (!R.cL) { pc = 0x58e045; continue; } // 58e024: jge 0x58e045
        pc = 0x58e026; continue;
      case 0x58e026:
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58e026: mov ebp, dword ptr [esi + 4]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 58e029: movsx edx, al
        R.ebp = (((R.ebp + R.edx * 4) | 0)) | 0; // 58e02c: lea ebp, [ebp + edx*4]
        R.edx = (((R.m.u16(((R.edx + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 58e030: movsx edx, word ptr [edx + ebp]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 58e034: add ebx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 58e036: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 58e038: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 58e03c: cmp dx, cx
        if (R.cL) { pc = 0x58e026; continue; } // 58e03f: jl 0x58e026
        pc = 0x58e041; continue;
      case 0x58e041:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58e041: mov ebp, dword ptr [esp + 0x10]
        pc = 0x58e045; continue;
      case 0x58e045:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x8, 16); // 58e045: cmp cx, 8
        if (R.cLE) { pc = 0x58e064; continue; } // 58e049: jle 0x58e064
        pc = 0x58e04b; continue;
      case 0x58e04b:
        R.eax = (((R.ebx * 8) | 0)) | 0; // 58e04b: lea eax, [ebx*8]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58e052: movsx ecx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 58e055: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 58e056: idiv ecx
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 58e058: add eax, ebp
        R.edx = R.eax < 0 ? -1 : 0; // 58e05a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 58e05b: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 58e05d: sar eax, 1
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58e05f: mov dword ptr [esi + 0x14], eax
        pc = 0x58e067; continue; // 58e062: jmp 0x58e067
      case 0x58e064:
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 58e064: mov dword ptr [esi + 0x14], ebp
        pc = 0x58e067; continue;
      case 0x58e067:
        R.esi = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 58e067: mov esi, dword ptr [0xdd6ec8]
        R.edx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 58e06d: mov edx, dword ptr [0xdd6ecc]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 58e073: lea eax, [esp + 0x24]
        R.push(0x16d); // 58e077: push 0x16d
        R.push((R.eax >>> 0)); // 58e07c: push eax
        R.ecx = (0xae2c90) | 0; // 58e07d: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 58e082: mov dword ptr [esp + 0x24], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 58e086: mov dword ptr [esp + 0x28], edx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 58e08a: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58e08f: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58e093: mov dx, word ptr [esp + 0x1e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 58e098: cmp dx, cx
        if (!R.cBE) { pc = 0x58e0ad; continue; } // 58e09b: ja 0x58e0ad
        pc = 0x58e09d; continue;
      case 0x58e09d:
        if (R.cf) { pc = 0x58e0e3; continue; } // 58e09d: jb 0x58e0e3
        pc = 0x58e09f; continue;
      case 0x58e09f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58e09f: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 58e0a1: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 58e0a4: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 58e0a7: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e0a9: test eax, eax
        if (R.zf) { pc = 0x58e0e3; continue; } // 58e0ab: je 0x58e0e3
        pc = 0x58e0ad; continue;
      case 0x58e0ad:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58e0ad: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58e0b1: mov eax, dword ptr [edx]
        R.sub(R.m.u16(((R.edi + R.eax + 0xa) | 0) >>> 0), 0x9, 16); // 58e0b3: cmp word ptr [edi + eax + 0xa], 9
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 58e0b9: lea ecx, [edi + eax]
        if (!R.cL) { pc = 0x58e0e3; continue; } // 58e0bc: jge 0x58e0e3
        pc = 0x58e0be; continue;
      case 0x58e0be:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58e0be: mov dx, word ptr [ecx + 0xa]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 58e0c2: test dx, dx
        if (R.zf) { pc = 0x58e0dd; continue; } // 58e0c5: je 0x58e0dd
        pc = 0x58e0c7; continue;
      case 0x58e0c7:
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 58e0c7: mov eax, dword ptr [ecx + 0x18]
        R.esi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58e0ca: movsx esi, dx
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 58e0cd: add eax, ebp
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 58e0cf: add esi, 8
        R.edx = R.eax < 0 ? -1 : 0; // 58e0d2: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 58e0d3: idiv esi
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 58e0d5: shl eax, 3
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58e0d8: mov dword ptr [ecx + 0x14], eax
        pc = 0x58e0e3; continue; // 58e0db: jmp 0x58e0e3
      case 0x58e0dd:
        R.edx = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 58e0dd: mov edx, dword ptr [ecx + 0x18]
        R.m.w32(((R.ecx + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 58e0e0: mov dword ptr [ecx + 0x14], edx
        pc = 0x58e0e3; continue;
      case 0x58e0e3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58e0e3: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58e0e7: mov ecx, dword ptr [eax]
        R.eax = (0x2aaaaaab) | 0; // 58e0e9: mov eax, 0x2aaaaaab
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 58e0ee: add ecx, edi
        R.edi = (R.add((R.edi >>> 0), 0x2c, 32)) | 0; // 58e0f0: add edi, 0x2c
        R.edx = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 58e0f3: mov edx, dword ptr [ecx + 0x24]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 58e0f6: shl edx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 58e0f8: imul edx
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 58e0fa: mov eax, dword ptr [ecx + 0x20]
        R.esi = ((R.edx >>> 0)) | 0; // 58e0fd: mov esi, edx
        R.edx = (R.shr((R.edx >>> 0), 0x1f, 32)) | 0; // 58e0ff: shr edx, 0x1f
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 58e102: add esi, edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 58e104: lea edx, [eax + eax*2]
        R.eax = (0x2aaaaaab) | 0; // 58e107: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 58e10c: imul edx
        R.ebx = ((R.edx >>> 0)) | 0; // 58e10e: mov ebx, edx
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 58e110: add edx, esi
        R.ebx = (R.shr((R.ebx >>> 0), 0x1f, 32)) | 0; // 58e112: shr ebx, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 58e115: add ebx, edx
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 58e117: mov edx, dword ptr [ecx + 0x1c]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 58e11a: shl edx, 2
        R.eax = (0x2aaaaaab) | 0; // 58e11d: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 58e122: imul edx
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 58e124: mov eax, dword ptr [ecx + 0x18]
        R.esi = ((R.edx >>> 0)) | 0; // 58e127: mov esi, edx
        R.esi = (R.shr((R.esi >>> 0), 0x1f, 32)) | 0; // 58e129: shr esi, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 58e12c: add edx, ebx
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 58e12e: add esi, edx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 58e130: lea edx, [eax + eax*4]
        R.eax = (0x2aaaaaab) | 0; // 58e133: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 58e138: imul edx
        R.ebx = ((R.edx >>> 0)) | 0; // 58e13a: mov ebx, edx
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 58e13c: add edx, esi
        R.ebx = (R.shr((R.ebx >>> 0), 0x1f, 32)) | 0; // 58e13e: shr ebx, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 58e141: add ebx, edx
        R.edx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 58e143: mov edx, dword ptr [ecx + 0x28]
        R.eax = (0x2aaaaaab) | 0; // 58e146: mov eax, 0x2aaaaaab
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 58e14b: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 58e14d: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 58e14f: add edx, ebx
        R.ebx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 58e151: mov ebx, dword ptr [ecx + 0x14]
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 58e154: shr eax, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 58e157: add eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 58e159: add eax, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 58e15b: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58e15f: mov eax, dword ptr [esp + 0x18]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 58e163: fild dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 58e167: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 58e168: mov dword ptr [esp + 0x18], eax
        R.st[0] = R.st[0] * 0.001; // 58e16c: fmul qword ptr [0x96a350]
        R.m.wf32(((R.ecx + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 58e172: fstp dword ptr [ecx + 0xc]
        R.sub((R.eax >>> 0), R.m.u32(((0xae2350) | 0) >>> 0), 32); // 58e175: cmp eax, dword ptr [0xae2350]
        if (R.cL) { pc = 0x58dfde; continue; } // 58e17b: jl 0x58dfde
        pc = 0x58e181; continue;
      case 0x58e181:
        R.esi = (R.pop()) | 0; // 58e181: pop esi
        R.ebp = (R.pop()) | 0; // 58e182: pop ebp
        R.ebx = (R.pop()) | 0; // 58e183: pop ebx
        pc = 0x58e184; continue;
      case 0x58e184:
        R.edi = (R.pop()) | 0; // 58e184: pop edi
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58e185: add esp, 0x1c
        return R.ret(0); // 58e188: ret 
      default: throw new Error(`f_58dfc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
