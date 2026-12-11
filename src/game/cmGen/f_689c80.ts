// 0x689c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cced0=2tc, 4cd030=2tc, 5e8290=9, 600a50=5, 6830b0=3c, 69b790=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_689c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x689c80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x689c80:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 689c80: sub esp, 0x210
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 689c86: mov eax, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 689c8d: push ebx
        R.push((R.ebp >>> 0)); // 689c8e: push ebp
        R.push((R.esi >>> 0)); // 689c8f: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689c90: test eax, eax
        R.push((R.edi >>> 0)); // 689c92: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 689c93: mov dword ptr [esp + 0x1c], ecx
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 689c97: mov byte ptr [esp + 0x12], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 689c9c: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 0x689ce9; continue; } // 689ca1: je 0x689ce9
        pc = 0x689ca3; continue;
      case 0x689ca3:
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689ca3: mov ebp, dword ptr [esp + 0x228]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 689caa: xor edi, edi
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 689cac: cmp word ptr [ebp + 0x3e], di
        if (R.cLE) { pc = 0x689cf0; continue; } // 689cb0: jle 0x689cf0
        pc = 0x689cb2; continue;
      case 0x689cb2:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 689cb2: xor esi, esi
        pc = 0x689cb4; continue;
      case 0x689cb4:
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 689cb4: mov eax, dword ptr [ebp + 0xb1]
        R.ecx = (((R.eax + R.esi) | 0)) | 0; // 689cba: lea ecx, [eax + esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689cbd: mov al, byte ptr [eax + esi + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 689cc1: cmp al, 5
        if (R.zf) { pc = 0x689cdb; continue; } // 689cc3: je 0x689cdb
        pc = 0x689cc5; continue;
      case 0x689cc5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 689cc5: test al, al
        if (R.zf) { pc = 0x689cdb; continue; } // 689cc7: je 0x689cdb
        pc = 0x689cc9; continue;
      case 0x689cc9:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 689cc9: mov edx, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 689ccc: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 689cce: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 689cd4: push edx
        R.push((R.eax >>> 0)); // 689cd5: push eax
        R.call(0x4cced0, { n: 2, thisEcx: true, calleeClean: true }); // 689cd6: call 0x4cced0
        pc = 0x689cdb; continue;
      case 0x689cdb:
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689cdb: movsx ecx, word ptr [ebp + 0x3e]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 689cdf: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x3b, 32)) | 0; // 689ce0: add esi, 0x3b
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 689ce3: cmp edi, ecx
        if (R.cL) { pc = 0x689cb4; continue; } // 689ce5: jl 0x689cb4
        pc = 0x689ce7; continue;
      case 0x689ce7:
        pc = 0x689cf0; continue; // 689ce7: jmp 0x689cf0
      case 0x689ce9:
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689ce9: mov ebp, dword ptr [esp + 0x228]
        pc = 0x689cf0; continue;
      case 0x689cf0:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 689cf0: mov eax, dword ptr [esp + 0x230]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 689cf7: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 689cf9: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 689cfb: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x689e37; continue; } // 689cff: je 0x689e37
        pc = 0x689d05; continue;
      case 0x689d05:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 689d05: mov eax, dword ptr [esp + 0x224]
        R.sub(R.m.u16(((R.eax + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 689d0c: cmp word ptr [eax + 0x3e], bx
        if (R.cLE) { pc = 0x689f38; continue; } // 689d10: jle 0x689f38
        pc = 0x689d16; continue;
      case 0x689d16:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 689d16: mov dword ptr [esp + 0x18], ebx
        pc = 0x689d1a; continue;
      case 0x689d1a:
        R.ecx = (R.m.u32(((R.eax + 0xb1) | 0) >>> 0)) | 0; // 689d1a: mov ecx, dword ptr [eax + 0xb1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689d20: mov al, byte ptr [ebx + ecx + 0x37]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 689d24: add ebx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 689d26: cmp al, 3
        if (!R.zf) { pc = 0x689e0b; continue; } // 689d28: jne 0x689e0b
        pc = 0x689d2e; continue;
      case 0x689d2e:
        R.esi = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689d2e: movsx esi, word ptr [ebp + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 689d32: xor eax, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 689d34: test esi, esi
        if (R.cLE) { pc = 0x689e0b; continue; } // 689d36: jle 0x689e0b
        pc = 0x689d3c; continue;
      case 0x689d3c:
        R.edi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 689d3c: mov edi, dword ptr [ebp + 0xb1]
        R.edx = (((R.edi + 0x37) | 0)) | 0; // 689d42: lea edx, [edi + 0x37]
        pc = 0x689d45; continue;
      case 0x689d45:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689d45: mov cl, byte ptr [edx]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 689d47: test cl, cl
        if (R.zf) { pc = 0x689d5d; continue; } // 689d49: je 0x689d5d
        pc = 0x689d4b; continue;
      case 0x689d4b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 689d4b: cmp cl, 5
        if (R.zf) { pc = 0x689d5d; continue; } // 689d4e: je 0x689d5d
        pc = 0x689d50; continue;
      case 0x689d50:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 689d50: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 689d51: add edx, 0x3b
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 689d54: cmp eax, esi
        if (R.cL) { pc = 0x689d45; continue; } // 689d56: jl 0x689d45
        pc = 0x689d58; continue;
      case 0x689d58:
        pc = 0x689e0b; continue; // 689d58: jmp 0x689e0b
      case 0x689d5d:
        R.edx = (((R.eax * 8) | 0)) | 0; // 689d5d: lea edx, [eax*8]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 689d64: add edi, eax
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 689d66: sub edx, eax
        R.push(0x0); // 689d68: push 0
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 689d6a: lea ecx, [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689d6d: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 689d74: mov eax, dword ptr [edx + 4]
        R.ebp = (((R.edi + R.ecx * 2) | 0)) | 0; // 689d77: lea ebp, [edi + ecx*2]
        R.push((R.eax >>> 0)); // 689d7a: push eax
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 689d7b: mov ecx, dword ptr [ebp]
        R.push((R.ecx >>> 0)); // 689d7e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 689d7f: mov ecx, dword ptr [esp + 0x28]
        R.call(0x6830b0, { n: 3, thisEcx: false, calleeClean: true }); // 689d83: call 0x6830b0
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 689d88: mov esi, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689d8a: mov edx, dword ptr [esp + 0x228]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 689d91: mov eax, dword ptr [esi + 0x57]
        R.edi = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 689d94: mov edi, dword ptr [edx + 4]
        R.ecx = ((R.eax >>> 0)) | 0; // 689d97: mov ecx, eax
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.eax >>> 0)); // 689d99: mov dword ptr [esi + 0x5b], eax
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.edi >>> 0)); // 689d9c: mov dword ptr [esi + 0x57], edi
        R.push((R.ecx >>> 0)); // 689d9f: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 689da0: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 689da6: push esi
        R.call(0x4cd030, { n: 2, thisEcx: true, calleeClean: true }); // 689da7: call 0x4cd030
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 689dac: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689db1: test eax, eax
        if (R.zf) { pc = 0x689dc1; continue; } // 689db3: je 0x689dc1
        pc = 0x689db5; continue;
      case 0x689db5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 689db5: test edi, edi
        if (R.zf) { pc = 0x689dc1; continue; } // 689db7: je 0x689dc1
        pc = 0x689db9; continue;
      case 0x689db9:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 689db9: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 689dbb: cmp dword ptr [eax + edx*4], 0
        if (!R.zf) { pc = 0x689de8; continue; } // 689dbf: jne 0x689de8
        pc = 0x689dc1; continue;
      case 0x689dc1:
        R.push(0x0); // 689dc1: push 0
        R.push(0x0); // 689dc3: push 0
        R.push(0x1); // 689dc5: push 1
        R.push(0x1); // 689dc7: push 1
        R.push((R.esi >>> 0)); // 689dc9: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 689dca: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689dcf: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689dd2: test eax, eax
        if (R.zf) { pc = 0x689de8; continue; } // 689dd4: je 0x689de8
        pc = 0x689dd6; continue;
      case 0x689dd6:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 689dd6: mov ecx, dword ptr [0xb67a44]
        R.push(0x0); // 689ddc: push 0
        R.push(0x7); // 689dde: push 7
        R.push(0x1); // 689de0: push 1
        R.push((R.esi >>> 0)); // 689de2: push esi
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 689de3: call 0x69b790
        pc = 0x689de8; continue;
      case 0x689de8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689de8: mov cl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689dec: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 689df0: inc cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 689df2: inc al
        R.m.w8(((R.ebp + 0x37) | 0) >>> 0, 0xff); // 689df4: mov byte ptr [ebp + 0x37], 0xff
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689df8: mov ebp, dword ptr [esp + 0x228]
        R.m.w8(((R.ebx + 0x37) | 0) >>> 0, 0xff); // 689dff: mov byte ptr [ebx + 0x37], 0xff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 689e03: mov byte ptr [esp + 0x12], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 689e07: mov byte ptr [esp + 0x13], al
        pc = 0x689e0b; continue;
      case 0x689e0b:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 689e0b: mov eax, dword ptr [esp + 0x224]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 689e12: mov ecx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 689e16: mov ebx, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 689e1a: inc ecx
        R.edx = (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689e1b: movsx edx, word ptr [eax + 0x3e]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 689e1f: add ebx, 0x3b
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 689e22: cmp ecx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 689e24: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 689e28: mov dword ptr [esp + 0x18], ebx
        if (R.cL) { pc = 0x689d1a; continue; } // 689e2c: jl 0x689d1a
        pc = 0x689e32; continue;
      case 0x689e32:
        pc = 0x689f38; continue; // 689e32: jmp 0x689f38
      case 0x689e37:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 689e37: mov ecx, dword ptr [esp + 0x224]
        R.sub(R.m.u16(((R.ecx + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 689e3e: cmp word ptr [ecx + 0x3e], bx
        if (R.cLE) { pc = 0x689ee6; continue; } // 689e42: jle 0x689ee6
        pc = 0x689e48; continue;
      case 0x689e48:
        R.edx = (R.m.u32(((R.ecx + 0xb1) | 0) >>> 0)) | 0; // 689e48: mov edx, dword ptr [ecx + 0xb1]
        R.edi = ((R.ebx >>> 0)) | 0; // 689e4e: mov edi, ebx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 689e50: add edi, edx
        R.sub(R.m.u8(((R.edi + 0x37) | 0) >>> 0), 0x3, 8); // 689e52: cmp byte ptr [edi + 0x37], 3
        if (!R.zf) { pc = 0x689ece; continue; } // 689e56: jne 0x689ece
        pc = 0x689e58; continue;
      case 0x689e58:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 689e58: mov esi, dword ptr [edi]
        R.ebp = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 689e5a: mov ebp, dword ptr [ebp + 4]
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 689e5d: mov eax, dword ptr [esi + 0x57]
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.ebp >>> 0)); // 689e60: mov dword ptr [esi + 0x57], ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 689e63: mov ecx, eax
        R.m.w32(((R.esi + 0x5b) | 0) >>> 0, (R.eax >>> 0)); // 689e65: mov dword ptr [esi + 0x5b], eax
        R.push((R.ecx >>> 0)); // 689e68: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 689e69: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 689e6f: push esi
        R.call(0x4cd030, { n: 2, thisEcx: true, calleeClean: true }); // 689e70: call 0x4cd030
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 689e75: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689e7a: test eax, eax
        if (R.zf) { pc = 0x689e8b; continue; } // 689e7c: je 0x689e8b
        pc = 0x689e7e; continue;
      case 0x689e7e:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 689e7e: test ebp, ebp
        if (R.zf) { pc = 0x689e8b; continue; } // 689e80: je 0x689e8b
        pc = 0x689e82; continue;
      case 0x689e82:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 689e82: mov edx, dword ptr [ebp]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 689e85: cmp dword ptr [eax + edx*4], 0
        if (!R.zf) { pc = 0x689eb2; continue; } // 689e89: jne 0x689eb2
        pc = 0x689e8b; continue;
      case 0x689e8b:
        R.push(0x0); // 689e8b: push 0
        R.push(0x0); // 689e8d: push 0
        R.push(0x1); // 689e8f: push 1
        R.push(0x1); // 689e91: push 1
        R.push((R.esi >>> 0)); // 689e93: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 689e94: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689e99: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 689e9c: test eax, eax
        if (R.zf) { pc = 0x689eb2; continue; } // 689e9e: je 0x689eb2
        pc = 0x689ea0; continue;
      case 0x689ea0:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 689ea0: mov ecx, dword ptr [0xb67a44]
        R.push(0x0); // 689ea6: push 0
        R.push(0x7); // 689ea8: push 7
        R.push(0x1); // 689eaa: push 1
        R.push((R.esi >>> 0)); // 689eac: push esi
        R.call(0x69b790, { n: 4, thisEcx: true, calleeClean: true }); // 689ead: call 0x69b790
        pc = 0x689eb2; continue;
      case 0x689eb2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689eb2: mov al, byte ptr [esp + 0x12]
        R.ebp = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 689eb6: mov ebp, dword ptr [esp + 0x228]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 689ebd: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 689ec4: inc al
        R.m.w8(((R.edi + 0x37) | 0) >>> 0, 0xff); // 689ec6: mov byte ptr [edi + 0x37], 0xff
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 689eca: mov byte ptr [esp + 0x12], al
        pc = 0x689ece; continue;
      case 0x689ece:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 689ece: mov eax, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 689ed2: add ebx, 0x3b
        R.edx = (((R.m.u16(((R.ecx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689ed5: movsx edx, word ptr [ecx + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 689ed9: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 689eda: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 689edc: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x689e48; continue; } // 689ee0: jl 0x689e48
        pc = 0x689ee6; continue;
      case 0x689ee6:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 689ee6: xor ebx, ebx
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 689ee8: cmp word ptr [ebp + 0x3e], bx
        if (R.cLE) { pc = 0x689f38; continue; } // 689eec: jle 0x689f38
        pc = 0x689eee; continue;
      case 0x689eee:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 689eee: xor edi, edi
        pc = 0x689ef0; continue;
      case 0x689ef0:
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 689ef0: mov eax, dword ptr [ebp + 0xb1]
        R.esi = (((R.edi + R.eax) | 0)) | 0; // 689ef6: lea esi, [edi + eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689ef9: mov al, byte ptr [edi + eax + 0x37]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 689efd: test al, al
        if (R.zf) { pc = 0x689f05; continue; } // 689eff: je 0x689f05
        pc = 0x689f01; continue;
      case 0x689f01:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 689f01: cmp al, 5
        if (!R.zf) { pc = 0x689f2c; continue; } // 689f03: jne 0x689f2c
        pc = 0x689f05; continue;
      case 0x689f05:
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 689f05: mov ecx, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 689f08: mov edx, dword ptr [esi]
        R.push(0x0); // 689f0a: push 0
        R.push((R.ecx >>> 0)); // 689f0c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 689f0d: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 689f11: push edx
        R.call(0x6830b0, { n: 3, thisEcx: false, calleeClean: true }); // 689f12: call 0x6830b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689f17: mov al, byte ptr [esp + 0x13]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 689f1b: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 689f22: inc al
        R.m.w8(((R.esi + 0x37) | 0) >>> 0, 0xff); // 689f24: mov byte ptr [esi + 0x37], 0xff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 689f28: mov byte ptr [esp + 0x13], al
        pc = 0x689f2c; continue;
      case 0x689f2c:
        R.eax = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 689f2c: movsx eax, word ptr [ebp + 0x3e]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 689f30: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 689f31: add edi, 0x3b
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 689f34: cmp ebx, eax
        if (R.cL) { pc = 0x689ef0; continue; } // 689f36: jl 0x689ef0
        pc = 0x689f38; continue;
      case 0x689f38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x234) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689f38: mov al, byte ptr [esp + 0x234]
        R.edi = (R.pop()) | 0; // 689f3f: pop edi
        R.esi = (R.pop()) | 0; // 689f40: pop esi
        R.ebp = (R.pop()) | 0; // 689f41: pop ebp
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 689f42: cmp al, 0xff
        R.ebx = (R.pop()) | 0; // 689f44: pop ebx
        if (R.zf) { pc = 0x689fb0; continue; } // 689f45: je 0x689fb0
        pc = 0x689f47; continue;
      case 0x689f47:
        R.sub(R.m.u8(((R.esp + 0x3) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 689f47: cmp byte ptr [esp + 3], al
        if (R.zf) { pc = 0x689fb0; continue; } // 689f4b: je 0x689fb0
        pc = 0x689f4d; continue;
      case 0x689f4d:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 689f4d: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 689f51: lea edx, [esp + 0x110]
        R.push((R.ecx >>> 0)); // 689f58: push ecx
        R.push((R.edx >>> 0)); // 689f59: push edx
        R.push(0x0); // 689f5a: push 0
        R.push(0x0); // 689f5c: push 0
        R.push(0x9f15f4); // 689f5e: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 689f63: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689f68: add esp, 0x14
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 689f6b: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 689f6f: lea ecx, [esp + 0x110]
        R.push(0x15dc); // 689f76: push 0x15dc
        R.push((R.eax >>> 0)); // 689f7b: push eax
        R.push((R.ecx >>> 0)); // 689f7c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 689f7d: call 0x90d130
        R.push((R.eax >>> 0)); // 689f82: push eax
        R.push(0x9870e8); // 689f83: push 0x9870e8
        R.push(0xae24d0); // 689f88: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 689f8d: call 0x944c9f
        R.push(0x0); // 689f92: push 0
        R.push(0xae24d0); // 689f94: push 0xae24d0
        R.push(0x9870e0); // 689f99: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 689f9e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 689fa3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 689fa6: mov dword ptr [0xb67a34], 0
        pc = 0x689fb0; continue;
      case 0x689fb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 689fb0: mov al, byte ptr [esp + 0x228]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 689fb7: cmp al, 0xff
        if (R.zf) { pc = 0x68a024; continue; } // 689fb9: je 0x68a024
        pc = 0x689fbb; continue;
      case 0x689fbb:
        R.sub(R.m.u8(((R.esp + 0x2) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 689fbb: cmp byte ptr [esp + 2], al
        if (R.zf) { pc = 0x68a024; continue; } // 689fbf: je 0x68a024
        pc = 0x689fc1; continue;
      case 0x689fc1:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 689fc1: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 689fc8: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 689fcc: push edx
        R.push((R.eax >>> 0)); // 689fcd: push eax
        R.push(0x0); // 689fce: push 0
        R.push(0x0); // 689fd0: push 0
        R.push(0x9f15f4); // 689fd2: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 689fd7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 689fdc: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 689fdf: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 689fe6: lea edx, [esp + 0x10]
        R.push(0x15e2); // 689fea: push 0x15e2
        R.push((R.ecx >>> 0)); // 689fef: push ecx
        R.push((R.edx >>> 0)); // 689ff0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 689ff1: call 0x90d130
        R.push((R.eax >>> 0)); // 689ff6: push eax
        R.push(0x9870e8); // 689ff7: push 0x9870e8
        R.push(0xae24d0); // 689ffc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a001: call 0x944c9f
        R.push(0x0); // 68a006: push 0
        R.push(0xae24d0); // 68a008: push 0xae24d0
        R.push(0x9870e0); // 68a00d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a012: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a017: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 68a01a: mov dword ptr [0xb67a34], 0
        pc = 0x68a024; continue;
      case 0x68a024:
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 68a024: add esp, 0x210
        return R.ret(6); // 68a02a: ret 0x18
      default: throw new Error(`f_689c80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
