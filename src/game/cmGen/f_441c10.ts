// 0x441c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945e40=4c, 945e80=4c, 945f30=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_441c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x441c10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x441c10:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 441c10: sub esp, 0x224
        R.push((R.esi >>> 0)); // 441c16: push esi
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 441c17: mov esi, dword ptr [esp + 0x22c]
        R.push((R.edi >>> 0)); // 441c1e: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 441c1f: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 441c21: cmp esi, edi
        if (R.zf) { pc = 0x4425f5; continue; } // 441c23: je 0x4425f5
        pc = 0x441c29; continue;
      case 0x441c29:
        R.sub(R.m.u16(((R.esp + 0x234) | 0) >>> 0), 0x19, 16); // 441c29: cmp word ptr [esp + 0x234], 0x19
        if (R.cL) { pc = 0x4425f5; continue; } // 441c32: jl 0x4425f5
        pc = 0x441c38; continue;
      case 0x441c38:
        R.push((R.ebx >>> 0)); // 441c38: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 441c39: xor bl, bl
        R.push((R.ebp >>> 0)); // 441c3b: push ebp
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 441c3c: mov byte ptr [esi], 0
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 441c3f: mov byte ptr [esp + 0x10], bl
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 441c43: mov byte ptr [esp + 0x2b], bl
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 441c47: mov dword ptr [esp + 0x2c], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 441c4b: mov dword ptr [esp + 0x30], edi
        pc = 0x441c4f; continue;
      case 0x441c4f:
        R.eax = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 441c4f: mov eax, dword ptr [esp + 0x244]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 441c56: mov ecx, dword ptr [esp + 0x30]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 441c5a: cmp ecx, eax
        if (!R.cLE) { pc = 0x441d0f; continue; } // 441c5c: jg 0x441d0f
        pc = 0x441c62; continue;
      case 0x441c62:
        if (R.cL) { pc = 0x441c77; continue; } // 441c62: jl 0x441c77
        pc = 0x441c64; continue;
      case 0x441c64:
        R.ecx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 441c64: mov ecx, dword ptr [esp + 0x240]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 441c6b: mov eax, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 441c6f: cmp eax, ecx
        if (!R.cf) { pc = 0x441d0f; continue; } // 441c71: jae 0x441d0f
        pc = 0x441c77; continue;
      case 0x441c77:
        R.eax = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441c77: movsx eax, byte ptr [esp + 0x2b]
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 441c7c: mov ecx, dword ptr [esp + 0x244]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 441c83: shl eax, 3
        R.edi = (R.m.u32(((R.eax + 0x98b148) | 0) >>> 0)) | 0; // 441c86: mov edi, dword ptr [eax + 0x98b148]
        R.ebp = (R.m.u32(((R.eax + 0x98b14c) | 0) >>> 0)) | 0; // 441c8c: mov ebp, dword ptr [eax + 0x98b14c]
        R.edx = (R.m.u32(((R.eax + 0x98b154) | 0) >>> 0)) | 0; // 441c92: mov edx, dword ptr [eax + 0x98b154]
        R.eax = (R.m.u32(((R.eax + 0x98b150) | 0) >>> 0)) | 0; // 441c98: mov eax, dword ptr [eax + 0x98b150]
        R.push((R.edx >>> 0)); // 441c9e: push edx
        R.edx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 441c9f: mov edx, dword ptr [esp + 0x244]
        R.push((R.eax >>> 0)); // 441ca6: push eax
        R.push((R.ecx >>> 0)); // 441ca7: push ecx
        R.push((R.edx >>> 0)); // 441ca8: push edx
        R.call(0x945f30, { n: 4, thisEcx: false, calleeClean: true }); // 441ca9: call 0x945f30
        R.push((R.ebp >>> 0)); // 441cae: push ebp
        R.push((R.edi >>> 0)); // 441caf: push edi
        R.push((R.edx >>> 0)); // 441cb0: push edx
        R.push((R.eax >>> 0)); // 441cb1: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 441cb2: call 0x945e80
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 441cb7: mov cl, byte ptr [esp + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 441cbb: inc cl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 441cbd: test cl, cl
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 441cbf: mov byte ptr [esp + 0x2b], cl
        if (R.cLE) { pc = 0x441cd5; continue; } // 441cc3: jle 0x441cd5
        pc = 0x441cc5; continue;
      case 0x441cc5:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441cc5: movsx edx, cl
        R.ecx = (((R.esp + R.edx + 0x10) | 0)) | 0; // 441cc8: lea ecx, [esp + edx + 0x10]
        pc = 0x441ccc; continue;
      case 0x441ccc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 441ccc: mov bl, byte ptr [ecx - 1]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 441ccf: mov byte ptr [ecx], bl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 441cd1: dec ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 441cd2: dec edx
        if (!R.zf) { pc = 0x441ccc; continue; } // 441cd3: jne 0x441ccc
        pc = 0x441cd5; continue;
      case 0x441cd5:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 441cd5: mov bl, al
        R.push((R.ebp >>> 0)); // 441cd7: push ebp
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441cd8: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 441cdb: cdq 
        R.push((R.edi >>> 0)); // 441cdc: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x30, 8)) & 0xff) << 0)) | 0; // 441cdd: add bl, 0x30
        R.push((R.edx >>> 0)); // 441ce0: push edx
        R.push((R.eax >>> 0)); // 441ce1: push eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 441ce2: mov byte ptr [esp + 0x20], bl
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 441ce6: call 0x945e40
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 441ceb: mov ebp, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 441cef: mov edi, dword ptr [esp + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 441cf3: add ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 441cf5: mov al, byte ptr [esp + 0x2b]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 441cf9: adc edi, edx
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 441cfb: cmp al, 0xf
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 441cfd: mov dword ptr [esp + 0x2c], ebp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 441d01: mov dword ptr [esp + 0x30], edi
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 441d05: mov byte ptr [esp + 0x2b], al
        if (R.cL) { pc = 0x441c4f; continue; } // 441d09: jl 0x441c4f
        pc = 0x441d0f; continue;
      case 0x441d0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x248) | 0) >>> 0)) & 0xff) << 0)) | 0; // 441d0f: mov al, byte ptr [esp + 0x248]
        R.edi = (((R.esp + 0x10) | 0)) | 0; // 441d16: lea edi, [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 441d1a: test al, 2
        if (R.zf) { pc = 0x4421a6; continue; } // 441d1c: je 0x4421a6
        pc = 0x441d22; continue;
      case 0x441d22:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 441d22: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 441d25: xor eax, eax
        R.str('repne scasb'); // 441d27: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 441d29: not ecx
        R.eax = (((R.ecx + -0x2) | 0)) | 0; // 441d2b: lea eax, [ecx - 2]
        R.sub((R.eax >>> 0), 0xe, 32); // 441d2e: cmp eax, 0xe
        if (!R.cBE) { pc = 0x4425ad; continue; } // 441d31: ja 0x4425ad
        pc = 0x441d37; continue;
      case 0x441d37:
        pc = [0x44259f, 0x44257b, 0x442564, 0x442147, 0x442124, 0x4420dd, 0x44208f, 0x44203b, 0x441fe1, 0x441f80, 0x441f19, 0x441eac, 0x441e38, 0x441dbe, 0x441d3e][R.eax >>> 0]; continue; // 441d37: jmp dword ptr [eax*4 + 0x44265c]
      case 0x441d3e:
        R.ecx = (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d3e: movsx ecx, byte ptr [esp + 0x1e]
        R.edx = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d43: movsx edx, byte ptr [esp + 0x1d]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d48: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441d4f: push 0xad9c70
        R.push((R.ecx >>> 0)); // 441d54: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d55: movsx ecx, byte ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 441d5a: push edx
        R.push((R.ecx >>> 0)); // 441d5b: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d5c: movsx edx, byte ptr [esp + 0x2b]
        R.ecx = (((R.m.u8(((R.esp + 0x2a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d61: movsx ecx, byte ptr [esp + 0x2a]
        R.push((R.eax >>> 0)); // 441d66: push eax
        R.push((R.edx >>> 0)); // 441d67: push edx
        R.edx = (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d68: movsx edx, byte ptr [esp + 0x31]
        R.push((R.ecx >>> 0)); // 441d6d: push ecx
        R.push((R.edx >>> 0)); // 441d6e: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x38) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d6f: movsx ecx, byte ptr [esp + 0x38]
        R.edx = (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d74: movsx edx, byte ptr [esp + 0x37]
        R.push((R.eax >>> 0)); // 441d79: push eax
        R.push((R.ecx >>> 0)); // 441d7a: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d7b: movsx ecx, byte ptr [esp + 0x3e]
        R.push((R.edx >>> 0)); // 441d80: push edx
        R.push((R.ecx >>> 0)); // 441d81: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d82: movsx edx, byte ptr [esp + 0x45]
        R.ecx = (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d87: movsx ecx, byte ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 441d8c: push eax
        R.push((R.edx >>> 0)); // 441d8d: push edx
        R.edx = (((R.m.u8(((R.esp + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d8e: movsx edx, byte ptr [esp + 0x4b]
        R.push((R.ecx >>> 0)); // 441d93: push ecx
        R.push((R.edx >>> 0)); // 441d94: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x51) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d95: movsx ecx, byte ptr [esp + 0x51]
        R.push((R.eax >>> 0)); // 441d9a: push eax
        R.eax = (((R.m.u8(((R.esp + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 441d9b: movsx eax, byte ptr [esp + 0x56]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441da0: movsx edx, bl
        R.push((R.eax >>> 0)); // 441da3: push eax
        R.push((R.ecx >>> 0)); // 441da4: push ecx
        R.push((R.edx >>> 0)); // 441da5: push edx
        R.push(0xad9ca8); // 441da6: push 0xad9ca8
        R.push(0x98b600); // 441dab: push 0x98b600
        R.push((R.esi >>> 0)); // 441db0: push esi
        R.call(0x944c9f, { n: 23, thisEcx: false, calleeClean: false }); // 441db1: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 441db6: add esp, 0x5c
        pc = 0x4425c5; continue; // 441db9: jmp 0x4425c5
      case 0x441dbe:
        R.ecx = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 441dbe: movsx ecx, byte ptr [esp + 0x1d]
        R.edx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 441dc3: movsx edx, byte ptr [esp + 0x1c]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441dc8: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441dcf: push 0xad9c70
        R.push((R.ecx >>> 0)); // 441dd4: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 441dd5: movsx ecx, byte ptr [esp + 0x23]
        R.push((R.edx >>> 0)); // 441dda: push edx
        R.push((R.ecx >>> 0)); // 441ddb: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x2a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ddc: movsx edx, byte ptr [esp + 0x2a]
        R.ecx = (((R.m.u8(((R.esp + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 441de1: movsx ecx, byte ptr [esp + 0x29]
        R.push((R.eax >>> 0)); // 441de6: push eax
        R.push((R.edx >>> 0)); // 441de7: push edx
        R.edx = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 441de8: movsx edx, byte ptr [esp + 0x30]
        R.push((R.ecx >>> 0)); // 441ded: push ecx
        R.push((R.edx >>> 0)); // 441dee: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 441def: movsx ecx, byte ptr [esp + 0x37]
        R.edx = (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 441df4: movsx edx, byte ptr [esp + 0x36]
        R.push((R.eax >>> 0)); // 441df9: push eax
        R.push((R.ecx >>> 0)); // 441dfa: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x3d) | 0) >>> 0)) << 24 >> 24)) | 0; // 441dfb: movsx ecx, byte ptr [esp + 0x3d]
        R.push((R.edx >>> 0)); // 441e00: push edx
        R.push((R.ecx >>> 0)); // 441e01: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e02: movsx edx, byte ptr [esp + 0x44]
        R.ecx = (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e07: movsx ecx, byte ptr [esp + 0x43]
        R.push((R.eax >>> 0)); // 441e0c: push eax
        R.push((R.edx >>> 0)); // 441e0d: push edx
        R.edx = (((R.m.u8(((R.esp + 0x4a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e0e: movsx edx, byte ptr [esp + 0x4a]
        R.push((R.ecx >>> 0)); // 441e13: push ecx
        R.push((R.edx >>> 0)); // 441e14: push edx
        R.push((R.eax >>> 0)); // 441e15: push eax
        R.eax = (((R.m.u8(((R.esp + 0x55) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e16: movsx eax, byte ptr [esp + 0x55]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441e1b: movsx ecx, bl
        R.push((R.eax >>> 0)); // 441e1e: push eax
        R.push((R.ecx >>> 0)); // 441e1f: push ecx
        R.push(0xad9ca8); // 441e20: push 0xad9ca8
        R.push(0x98b5d4); // 441e25: push 0x98b5d4
        R.push((R.esi >>> 0)); // 441e2a: push esi
        R.call(0x944c9f, { n: 22, thisEcx: false, calleeClean: false }); // 441e2b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x58, 32)) | 0; // 441e30: add esp, 0x58
        pc = 0x4425c5; continue; // 441e33: jmp 0x4425c5
      case 0x441e38:
        R.edx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e38: movsx edx, byte ptr [esp + 0x1c]
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e3d: movsx ecx, byte ptr [esp + 0x1b]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e42: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441e49: push 0xad9c70
        R.push((R.edx >>> 0)); // 441e4e: push edx
        R.edx = (((R.m.u8(((R.esp + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e4f: movsx edx, byte ptr [esp + 0x22]
        R.push((R.ecx >>> 0)); // 441e54: push ecx
        R.push((R.edx >>> 0)); // 441e55: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e56: movsx ecx, byte ptr [esp + 0x29]
        R.edx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e5b: movsx edx, byte ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 441e60: push eax
        R.push((R.ecx >>> 0)); // 441e61: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e62: movsx ecx, byte ptr [esp + 0x2f]
        R.push((R.edx >>> 0)); // 441e67: push edx
        R.push((R.ecx >>> 0)); // 441e68: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e69: movsx edx, byte ptr [esp + 0x36]
        R.ecx = (((R.m.u8(((R.esp + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e6e: movsx ecx, byte ptr [esp + 0x35]
        R.push((R.eax >>> 0)); // 441e73: push eax
        R.push((R.edx >>> 0)); // 441e74: push edx
        R.edx = (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e75: movsx edx, byte ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 441e7a: push ecx
        R.push((R.edx >>> 0)); // 441e7b: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e7c: movsx ecx, byte ptr [esp + 0x43]
        R.edx = (((R.m.u8(((R.esp + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e81: movsx edx, byte ptr [esp + 0x42]
        R.push((R.eax >>> 0)); // 441e86: push eax
        R.push((R.ecx >>> 0)); // 441e87: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x49) | 0) >>> 0)) << 24 >> 24)) | 0; // 441e88: movsx ecx, byte ptr [esp + 0x49]
        R.push((R.edx >>> 0)); // 441e8d: push edx
        R.push((R.ecx >>> 0)); // 441e8e: push ecx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441e8f: movsx edx, bl
        R.push((R.eax >>> 0)); // 441e92: push eax
        R.push((R.edx >>> 0)); // 441e93: push edx
        R.push(0xad9ca8); // 441e94: push 0xad9ca8
        R.push(0x98b5ac); // 441e99: push 0x98b5ac
        R.push((R.esi >>> 0)); // 441e9e: push esi
        R.call(0x944c9f, { n: 21, thisEcx: false, calleeClean: false }); // 441e9f: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 441ea4: add esp, 0x54
        pc = 0x4425c5; continue; // 441ea7: jmp 0x4425c5
      case 0x441eac:
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441eac: movsx ecx, byte ptr [esp + 0x1b]
        R.edx = (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441eb1: movsx edx, byte ptr [esp + 0x1a]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441eb6: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441ebd: push 0xad9c70
        R.push((R.ecx >>> 0)); // 441ec2: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ec3: movsx ecx, byte ptr [esp + 0x21]
        R.push((R.edx >>> 0)); // 441ec8: push edx
        R.push((R.ecx >>> 0)); // 441ec9: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 441eca: movsx edx, byte ptr [esp + 0x28]
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ecf: movsx ecx, byte ptr [esp + 0x27]
        R.push((R.eax >>> 0)); // 441ed4: push eax
        R.push((R.edx >>> 0)); // 441ed5: push edx
        R.edx = (((R.m.u8(((R.esp + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ed6: movsx edx, byte ptr [esp + 0x2e]
        R.push((R.ecx >>> 0)); // 441edb: push ecx
        R.push((R.edx >>> 0)); // 441edc: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 441edd: movsx ecx, byte ptr [esp + 0x35]
        R.edx = (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ee2: movsx edx, byte ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 441ee7: push eax
        R.push((R.ecx >>> 0)); // 441ee8: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x3b) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ee9: movsx ecx, byte ptr [esp + 0x3b]
        R.push((R.edx >>> 0)); // 441eee: push edx
        R.push((R.ecx >>> 0)); // 441eef: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ef0: movsx edx, byte ptr [esp + 0x42]
        R.push((R.eax >>> 0)); // 441ef5: push eax
        R.push((R.edx >>> 0)); // 441ef6: push edx
        R.eax = (((R.m.u8(((R.esp + 0x49) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ef7: movsx eax, byte ptr [esp + 0x49]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441efc: movsx ecx, bl
        R.push((R.eax >>> 0)); // 441eff: push eax
        R.push((R.ecx >>> 0)); // 441f00: push ecx
        R.push(0xad9ca8); // 441f01: push 0xad9ca8
        R.push(0x98b588); // 441f06: push 0x98b588
        R.push((R.esi >>> 0)); // 441f0b: push esi
        R.call(0x944c9f, { n: 19, thisEcx: false, calleeClean: false }); // 441f0c: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 441f11: add esp, 0x4c
        pc = 0x4425c5; continue; // 441f14: jmp 0x4425c5
      case 0x441f19:
        R.edx = (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f19: movsx edx, byte ptr [esp + 0x1a]
        R.ecx = (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f1e: movsx ecx, byte ptr [esp + 0x19]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f23: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441f2a: push 0xad9c70
        R.push((R.edx >>> 0)); // 441f2f: push edx
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f30: movsx edx, byte ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 441f35: push ecx
        R.push((R.edx >>> 0)); // 441f36: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f37: movsx ecx, byte ptr [esp + 0x27]
        R.edx = (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f3c: movsx edx, byte ptr [esp + 0x26]
        R.push((R.eax >>> 0)); // 441f41: push eax
        R.push((R.ecx >>> 0)); // 441f42: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f43: movsx ecx, byte ptr [esp + 0x2d]
        R.push((R.edx >>> 0)); // 441f48: push edx
        R.push((R.ecx >>> 0)); // 441f49: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f4a: movsx edx, byte ptr [esp + 0x34]
        R.ecx = (((R.m.u8(((R.esp + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f4f: movsx ecx, byte ptr [esp + 0x33]
        R.push((R.eax >>> 0)); // 441f54: push eax
        R.push((R.edx >>> 0)); // 441f55: push edx
        R.edx = (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f56: movsx edx, byte ptr [esp + 0x3a]
        R.push((R.ecx >>> 0)); // 441f5b: push ecx
        R.push((R.edx >>> 0)); // 441f5c: push edx
        R.push((R.eax >>> 0)); // 441f5d: push eax
        R.eax = (((R.m.u8(((R.esp + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f5e: movsx eax, byte ptr [esp + 0x45]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441f63: movsx ecx, bl
        R.push((R.eax >>> 0)); // 441f66: push eax
        R.push((R.ecx >>> 0)); // 441f67: push ecx
        R.push(0xad9ca8); // 441f68: push 0xad9ca8
        R.push(0x98b564); // 441f6d: push 0x98b564
        R.push((R.esi >>> 0)); // 441f72: push esi
        R.call(0x944c9f, { n: 18, thisEcx: false, calleeClean: false }); // 441f73: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 441f78: add esp, 0x48
        pc = 0x4425c5; continue; // 441f7b: jmp 0x4425c5
      case 0x441f80:
        R.edx = (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f80: movsx edx, byte ptr [esp + 0x19]
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f85: movsx ecx, byte ptr [esp + 0x18]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f8a: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441f91: push 0xad9c70
        R.push((R.edx >>> 0)); // 441f96: push edx
        R.edx = (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f97: movsx edx, byte ptr [esp + 0x1f]
        R.push((R.ecx >>> 0)); // 441f9c: push ecx
        R.push((R.edx >>> 0)); // 441f9d: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x26) | 0) >>> 0)) << 24 >> 24)) | 0; // 441f9e: movsx ecx, byte ptr [esp + 0x26]
        R.edx = (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fa3: movsx edx, byte ptr [esp + 0x25]
        R.push((R.eax >>> 0)); // 441fa8: push eax
        R.push((R.ecx >>> 0)); // 441fa9: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 441faa: movsx ecx, byte ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 441faf: push edx
        R.push((R.ecx >>> 0)); // 441fb0: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fb1: movsx edx, byte ptr [esp + 0x33]
        R.ecx = (((R.m.u8(((R.esp + 0x32) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fb6: movsx ecx, byte ptr [esp + 0x32]
        R.push((R.eax >>> 0)); // 441fbb: push eax
        R.push((R.edx >>> 0)); // 441fbc: push edx
        R.edx = (((R.m.u8(((R.esp + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fbd: movsx edx, byte ptr [esp + 0x39]
        R.push((R.ecx >>> 0)); // 441fc2: push ecx
        R.push((R.edx >>> 0)); // 441fc3: push edx
        R.push((R.eax >>> 0)); // 441fc4: push eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 441fc5: movsx eax, bl
        R.push((R.eax >>> 0)); // 441fc8: push eax
        R.push(0xad9ca8); // 441fc9: push 0xad9ca8
        R.push(0x98b544); // 441fce: push 0x98b544
        R.push((R.esi >>> 0)); // 441fd3: push esi
        R.call(0x944c9f, { n: 17, thisEcx: false, calleeClean: false }); // 441fd4: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x44, 32)) | 0; // 441fd9: add esp, 0x44
        pc = 0x4425c5; continue; // 441fdc: jmp 0x4425c5
      case 0x441fe1:
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fe1: movsx ecx, byte ptr [esp + 0x18]
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fe6: movsx edx, byte ptr [esp + 0x17]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 441feb: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 441ff2: push 0xad9c70
        R.push((R.ecx >>> 0)); // 441ff7: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 441ff8: movsx ecx, byte ptr [esp + 0x1e]
        R.push((R.edx >>> 0)); // 441ffd: push edx
        R.push((R.ecx >>> 0)); // 441ffe: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 441fff: movsx edx, byte ptr [esp + 0x25]
        R.ecx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 442004: movsx ecx, byte ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 442009: push eax
        R.push((R.edx >>> 0)); // 44200a: push edx
        R.edx = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 44200b: movsx edx, byte ptr [esp + 0x2b]
        R.push((R.ecx >>> 0)); // 442010: push ecx
        R.push((R.edx >>> 0)); // 442011: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x31) | 0) >>> 0)) << 24 >> 24)) | 0; // 442012: movsx ecx, byte ptr [esp + 0x31]
        R.push((R.eax >>> 0)); // 442017: push eax
        R.eax = (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 442018: movsx eax, byte ptr [esp + 0x36]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44201d: movsx edx, bl
        R.push((R.eax >>> 0)); // 442020: push eax
        R.push((R.ecx >>> 0)); // 442021: push ecx
        R.push((R.edx >>> 0)); // 442022: push edx
        R.push(0xad9ca8); // 442023: push 0xad9ca8
        R.push(0x98b528); // 442028: push 0x98b528
        R.push((R.esi >>> 0)); // 44202d: push esi
        R.call(0x944c9f, { n: 15, thisEcx: false, calleeClean: false }); // 44202e: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 442033: add esp, 0x3c
        pc = 0x4425c5; continue; // 442036: jmp 0x4425c5
      case 0x44203b:
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 44203b: movsx ecx, byte ptr [esp + 0x17]
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 442040: movsx edx, byte ptr [esp + 0x16]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 442045: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 44204c: push 0xad9c70
        R.push((R.ecx >>> 0)); // 442051: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 442052: movsx ecx, byte ptr [esp + 0x1d]
        R.push((R.edx >>> 0)); // 442057: push edx
        R.push((R.ecx >>> 0)); // 442058: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 442059: movsx edx, byte ptr [esp + 0x24]
        R.ecx = (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 44205e: movsx ecx, byte ptr [esp + 0x23]
        R.push((R.eax >>> 0)); // 442063: push eax
        R.push((R.edx >>> 0)); // 442064: push edx
        R.edx = (((R.m.u8(((R.esp + 0x2a) | 0) >>> 0)) << 24 >> 24)) | 0; // 442065: movsx edx, byte ptr [esp + 0x2a]
        R.push((R.ecx >>> 0)); // 44206a: push ecx
        R.push((R.edx >>> 0)); // 44206b: push edx
        R.push((R.eax >>> 0)); // 44206c: push eax
        R.eax = (((R.m.u8(((R.esp + 0x35) | 0) >>> 0)) << 24 >> 24)) | 0; // 44206d: movsx eax, byte ptr [esp + 0x35]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442072: movsx ecx, bl
        R.push((R.eax >>> 0)); // 442075: push eax
        R.push((R.ecx >>> 0)); // 442076: push ecx
        R.push(0xad9ca8); // 442077: push 0xad9ca8
        R.push(0x98b50c); // 44207c: push 0x98b50c
        R.push((R.esi >>> 0)); // 442081: push esi
        R.call(0x944c9f, { n: 14, thisEcx: false, calleeClean: false }); // 442082: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 442087: add esp, 0x38
        pc = 0x4425c5; continue; // 44208a: jmp 0x4425c5
      case 0x44208f:
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 44208f: movsx edx, byte ptr [esp + 0x16]
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 442094: movsx ecx, byte ptr [esp + 0x15]
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 442099: movsx eax, byte ptr [0xad9ca2]
        R.push(0xad9c70); // 4420a0: push 0xad9c70
        R.push((R.edx >>> 0)); // 4420a5: push edx
        R.edx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420a6: movsx edx, byte ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 4420ab: push ecx
        R.push((R.edx >>> 0)); // 4420ac: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420ad: movsx ecx, byte ptr [esp + 0x23]
        R.edx = (((R.m.u8(((R.esp + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420b2: movsx edx, byte ptr [esp + 0x22]
        R.push((R.eax >>> 0)); // 4420b7: push eax
        R.push((R.ecx >>> 0)); // 4420b8: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x29) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420b9: movsx ecx, byte ptr [esp + 0x29]
        R.push((R.edx >>> 0)); // 4420be: push edx
        R.push((R.ecx >>> 0)); // 4420bf: push ecx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4420c0: movsx edx, bl
        R.push((R.eax >>> 0)); // 4420c3: push eax
        R.push((R.edx >>> 0)); // 4420c4: push edx
        R.push(0xad9ca8); // 4420c5: push 0xad9ca8
        R.push(0x98b4f4); // 4420ca: push 0x98b4f4
        R.push((R.esi >>> 0)); // 4420cf: push esi
        R.call(0x944c9f, { n: 13, thisEcx: false, calleeClean: false }); // 4420d0: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 4420d5: add esp, 0x34
        pc = 0x4425c5; continue; // 4420d8: jmp 0x4425c5
      case 0x4420dd:
        R.push(0xad9c70); // 4420dd: push 0xad9c70
        pc = 0x4420e2; continue;
      case 0x4420e2:
        R.eax = (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420e2: movsx eax, byte ptr [esp + 0x19]
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420e7: movsx ecx, byte ptr [esp + 0x18]
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420ec: movsx edx, byte ptr [esp + 0x17]
        R.push((R.eax >>> 0)); // 4420f1: push eax
        R.push((R.ecx >>> 0)); // 4420f2: push ecx
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420f3: movsx eax, byte ptr [0xad9ca2]
        R.ecx = (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4420fa: movsx ecx, byte ptr [esp + 0x1e]
        R.push((R.edx >>> 0)); // 4420ff: push edx
        R.push((R.eax >>> 0)); // 442100: push eax
        R.edx = (((R.m.u8(((R.esp + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 442101: movsx edx, byte ptr [esp + 0x25]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442106: movsx eax, bl
        R.push((R.ecx >>> 0)); // 442109: push ecx
        R.push((R.edx >>> 0)); // 44210a: push edx
        R.push((R.eax >>> 0)); // 44210b: push eax
        R.push(0xad9ca8); // 44210c: push 0xad9ca8
        R.push(0x98b4e0); // 442111: push 0x98b4e0
        R.push((R.esi >>> 0)); // 442116: push esi
        R.call(0x944c9f, { n: 11, thisEcx: false, calleeClean: false }); // 442117: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 44211c: add esp, 0x2c
        pc = 0x4425c5; continue; // 44211f: jmp 0x4425c5
      case 0x442124:
        R.ecx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 442124: movsx ecx, byte ptr [esp + 0x14]
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 442129: movsx edx, byte ptr [esp + 0x13]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 44212e: movsx eax, byte ptr [esp + 0x12]
        R.push(0xad9c70); // 442133: push 0xad9c70
        R.push((R.ecx >>> 0)); // 442138: push ecx
        R.ecx = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 442139: movsx ecx, byte ptr [0xad9ca2]
        R.push((R.edx >>> 0)); // 442140: push edx
        R.push((R.eax >>> 0)); // 442141: push eax
        pc = 0x442482; continue; // 442142: jmp 0x442482
      case 0x442147:
        R.eax = (R.m.u32(((0xad9ca4) | 0) >>> 0)) | 0; // 442147: mov eax, dword ptr [0xad9ca4]
        R.push(0xad9c70); // 44214c: push 0xad9c70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442151: test eax, eax
        if (!R.zf) { pc = 0x442178; continue; } // 442153: jne 0x442178
        pc = 0x442155; continue;
      case 0x442155:
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 442155: movsx ecx, byte ptr [esp + 0x17]
        R.edx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 44215a: movsx edx, byte ptr [esp + 0x16]
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 44215f: movsx eax, byte ptr [esp + 0x15]
        R.push((R.ecx >>> 0)); // 442164: push ecx
        R.push((R.edx >>> 0)); // 442165: push edx
        R.ecx = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 442166: movsx ecx, byte ptr [0xad9ca2]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44216d: movsx edx, bl
        R.push((R.eax >>> 0)); // 442170: push eax
        R.push((R.ecx >>> 0)); // 442171: push ecx
        R.push((R.edx >>> 0)); // 442172: push edx
        pc = 0x4424de; continue; // 442173: jmp 0x4424de
      case 0x442178:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 442178: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 44217d: movsx ecx, byte ptr [esp + 0x16]
        R.push((R.eax >>> 0)); // 442182: push eax
        pc = 0x442183; continue;
      case 0x442183:
        R.edx = (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 442183: movsx edx, byte ptr [esp + 0x19]
        R.push((R.ecx >>> 0)); // 442188: push ecx
        pc = 0x442189; continue;
      case 0x442189:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442189: movsx eax, bl
        R.push((R.edx >>> 0)); // 44218c: push edx
        R.push((R.eax >>> 0)); // 44218d: push eax
        pc = 0x44218e; continue;
      case 0x44218e:
        R.push(0xad9ca8); // 44218e: push 0xad9ca8
        R.push(0x98b4d0); // 442193: push 0x98b4d0
        R.push((R.esi >>> 0)); // 442198: push esi
        R.call(0x944c9f, { n: 8, thisEcx: false, calleeClean: false }); // 442199: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 44219e: add esp, 0x20
        pc = 0x4425c5; continue; // 4421a1: jmp 0x4425c5
      case 0x4421a6:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4421a6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4421a9: xor eax, eax
        R.str('repne scasb'); // 4421ab: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4421ad: not ecx
        R.eax = (((R.ecx + -0x2) | 0)) | 0; // 4421af: lea eax, [ecx - 2]
        R.sub((R.eax >>> 0), 0xe, 32); // 4421b2: cmp eax, 0xe
        if (!R.cBE) { pc = 0x4425ad; continue; } // 4421b5: ja 0x4425ad
        pc = 0x4421bb; continue;
      case 0x4421bb:
        pc = [0x44259f, 0x44257b, 0x442564, 0x442506, 0x4424b5, 0x44245e, 0x442436, 0x442404, 0x4423e5, 0x442353, 0x4422cd, 0x442292, 0x442250, 0x442212, 0x4421c2][R.eax >>> 0]; continue; // 4421bb: jmp dword ptr [eax*4 + 0x442698]
      case 0x4421c2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4421c2: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4421c6: cmp al, 0x30
        if (R.zf) { pc = 0x4421d4; continue; } // 4421c8: je 0x4421d4
        pc = 0x4421ca; continue;
      case 0x4421ca:
        R.push(0xad9d34); // 4421ca: push 0xad9d34
        pc = 0x44246b; continue; // 4421cf: jmp 0x44246b
      case 0x4421d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4421d4: mov al, byte ptr [esp + 0x13]
        R.push(0xad9d34); // 4421d8: push 0xad9d34
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4421dd: cmp al, 0x30
        if (R.zf) { pc = 0x442202; continue; } // 4421df: je 0x442202
        pc = 0x4421e1; continue;
      case 0x4421e1:
        R.edx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4421e1: movsx edx, byte ptr [0xad9cc8]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4421e8: movsx ecx, al
        R.eax = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 4421eb: movsx eax, byte ptr [esp + 0x16]
        R.push((R.ecx >>> 0)); // 4421f0: push ecx
        R.push((R.edx >>> 0)); // 4421f1: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4421f2: movsx ecx, byte ptr [esp + 0x1d]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4421f7: movsx edx, bl
        R.push((R.eax >>> 0)); // 4421fa: push eax
        R.push((R.ecx >>> 0)); // 4421fb: push ecx
        R.push((R.edx >>> 0)); // 4421fc: push edx
        pc = 0x4424de; continue; // 4421fd: jmp 0x4424de
      case 0x442202:
        R.eax = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 442202: movsx eax, byte ptr [esp + 0x16]
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 442207: movsx ecx, byte ptr [esp + 0x15]
        R.push((R.eax >>> 0)); // 44220c: push eax
        pc = 0x44254a; continue; // 44220d: jmp 0x44254a
      case 0x442212:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442212: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442216: cmp al, 0x30
        if (R.zf) { pc = 0x442224; continue; } // 442218: je 0x442224
        pc = 0x44221a; continue;
      case 0x44221a:
        R.push(0xad9d34); // 44221a: push 0xad9d34
        pc = 0x4424c2; continue; // 44221f: jmp 0x4424c2
      case 0x442224:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442224: mov al, byte ptr [esp + 0x12]
        R.push(0xad9d34); // 442228: push 0xad9d34
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44222d: cmp al, 0x30
        if (R.zf) { pc = 0x442427; continue; } // 44222f: je 0x442427
        pc = 0x442235; continue;
      case 0x442235:
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 442235: movsx ecx, byte ptr [esp + 0x15]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44223a: movsx edx, al
        R.eax = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 44223d: movsx eax, byte ptr [0xad9cc8]
        R.push((R.edx >>> 0)); // 442244: push edx
        R.push((R.eax >>> 0)); // 442245: push eax
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442246: movsx edx, bl
        R.push((R.ecx >>> 0)); // 442249: push ecx
        R.push((R.edx >>> 0)); // 44224a: push edx
        pc = 0x44218e; continue; // 44224b: jmp 0x44218e
      case 0x442250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442250: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442254: cmp al, 0x30
        if (R.zf) { pc = 0x442278; continue; } // 442256: je 0x442278
        pc = 0x442258; continue;
      case 0x442258:
        R.ecx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 442258: movsx ecx, byte ptr [0xad9cc8]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44225f: movsx edx, al
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 442262: movsx eax, byte ptr [esp + 0x11]
        R.push(0xad9d34); // 442267: push 0xad9d34
        R.push((R.edx >>> 0)); // 44226c: push edx
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44226d: movsx edx, bl
        R.push((R.eax >>> 0)); // 442270: push eax
        R.push((R.ecx >>> 0)); // 442271: push ecx
        R.push((R.edx >>> 0)); // 442272: push edx
        pc = 0x44218e; continue; // 442273: jmp 0x44218e
      case 0x442278:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442278: mov al, byte ptr [esp + 0x11]
        R.push(0xad9d34); // 44227c: push 0xad9d34
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442281: cmp al, 0x30
        if (!R.zf) { pc = 0x44253f; continue; } // 442283: jne 0x44253f
        pc = 0x442289; continue;
      case 0x442289:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442289: movsx eax, bl
        R.push((R.eax >>> 0)); // 44228c: push eax
        pc = 0x4423a5; continue; // 44228d: jmp 0x4423a5
      case 0x442292:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xad9ccc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442292: mov al, byte ptr [0xad9ccc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 442297: test al, al
        if (R.zf) { pc = 0x4422c3; continue; } // 442299: je 0x4422c3
        pc = 0x44229b; continue;
      case 0x44229b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44229b: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44229f: cmp al, 0x30
        if (R.zf) { pc = 0x4422ad; continue; } // 4422a1: je 0x4422ad
        pc = 0x4422a3; continue;
      case 0x4422a3:
        R.push(0xad9ccc); // 4422a3: push 0xad9ccc
        pc = 0x44246b; continue; // 4422a8: jmp 0x44246b
      case 0x4422ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4422ad: mov al, byte ptr [esp + 0x13]
        R.push(0xad9ccc); // 4422b1: push 0xad9ccc
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4422b6: cmp al, 0x30
        pc = 0x4422b8; continue;
      case 0x4422b8:
        if (R.zf) { pc = 0x442202; continue; } // 4422b8: je 0x442202
        pc = 0x4422be; continue;
      case 0x4422be:
        pc = 0x4421e1; continue; // 4422be: jmp 0x4421e1
      case 0x4422c3:
        R.push(0xad9d68); // 4422c3: push 0xad9d68
        pc = 0x4420e2; continue; // 4422c8: jmp 0x4420e2
      case 0x4422cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xad9ccc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4422cd: mov al, byte ptr [0xad9ccc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4422d2: test al, al
        if (R.zf) { pc = 0x442325; continue; } // 4422d4: je 0x442325
        pc = 0x4422d6; continue;
      case 0x4422d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4422d6: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4422da: cmp al, 0x30
        if (R.zf) { pc = 0x442304; continue; } // 4422dc: je 0x442304
        pc = 0x4422de; continue;
      case 0x4422de:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 4422de: movsx edx, byte ptr [esp + 0x12]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4422e3: movsx ecx, al
        R.eax = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4422e6: movsx eax, byte ptr [0xad9cc8]
        R.push(0xad9ccc); // 4422ed: push 0xad9ccc
        R.push((R.ecx >>> 0)); // 4422f2: push ecx
        R.ecx = (((R.m.u8(((R.esp + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 4422f3: movsx ecx, byte ptr [esp + 0x19]
        R.push((R.edx >>> 0)); // 4422f8: push edx
        R.push((R.eax >>> 0)); // 4422f9: push eax
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4422fa: movsx edx, bl
        R.push((R.ecx >>> 0)); // 4422fd: push ecx
        R.push((R.edx >>> 0)); // 4422fe: push edx
        pc = 0x4424de; continue; // 4422ff: jmp 0x4424de
      case 0x442304:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442304: mov al, byte ptr [esp + 0x12]
        R.push(0xad9ccc); // 442308: push 0xad9ccc
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44230d: cmp al, 0x30
        if (R.zf) { pc = 0x442580; continue; } // 44230f: je 0x442580
        pc = 0x442315; continue;
      case 0x442315:
        R.ecx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 442315: movsx ecx, byte ptr [0xad9cc8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44231c: movsx eax, al
        R.push((R.eax >>> 0)); // 44231f: push eax
        pc = 0x442183; continue; // 442320: jmp 0x442183
      case 0x442325:
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 442325: movsx eax, byte ptr [esp + 0x14]
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 44232a: movsx ecx, byte ptr [esp + 0x13]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 44232f: movsx edx, byte ptr [esp + 0x12]
        R.push(0xad9d68); // 442334: push 0xad9d68
        R.push((R.eax >>> 0)); // 442339: push eax
        R.eax = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 44233a: movsx eax, byte ptr [0xad9ca2]
        R.push((R.ecx >>> 0)); // 442341: push ecx
        R.push((R.edx >>> 0)); // 442342: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 442343: movsx ecx, byte ptr [esp + 0x21]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442348: movsx edx, bl
        R.push((R.eax >>> 0)); // 44234b: push eax
        R.push((R.ecx >>> 0)); // 44234c: push ecx
        R.push((R.edx >>> 0)); // 44234d: push edx
        pc = 0x44248d; continue; // 44234e: jmp 0x44248d
      case 0x442353:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xad9ccc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442353: mov al, byte ptr [0xad9ccc]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 442358: test al, al
        if (R.zf) { pc = 0x4423bd; continue; } // 44235a: je 0x4423bd
        pc = 0x44235c; continue;
      case 0x44235c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44235c: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442360: cmp al, 0x30
        if (R.zf) { pc = 0x44237f; continue; } // 442362: je 0x44237f
        pc = 0x442364; continue;
      case 0x442364:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 442364: movsx ecx, byte ptr [esp + 0x11]
        R.edx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 442369: movsx edx, byte ptr [0xad9cc8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442370: movsx eax, al
        R.push(0xad9ccc); // 442373: push 0xad9ccc
        R.push((R.eax >>> 0)); // 442378: push eax
        R.push((R.ecx >>> 0)); // 442379: push ecx
        pc = 0x442189; continue; // 44237a: jmp 0x442189
      case 0x44237f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44237f: mov al, byte ptr [esp + 0x11]
        R.push(0xad9ccc); // 442383: push 0xad9ccc
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442388: cmp al, 0x30
        if (R.zf) { pc = 0x4423a1; continue; } // 44238a: je 0x4423a1
        pc = 0x44238c; continue;
      case 0x44238c:
        R.edx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 44238c: movsx edx, byte ptr [0xad9cc8]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442393: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442396: movsx eax, bl
        R.push((R.ecx >>> 0)); // 442399: push ecx
        R.push((R.edx >>> 0)); // 44239a: push edx
        R.push((R.eax >>> 0)); // 44239b: push eax
        pc = 0x44254f; continue; // 44239c: jmp 0x44254f
      case 0x4423a1:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4423a1: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 4423a4: push ecx
        pc = 0x4423a5; continue;
      case 0x4423a5:
        R.push(0xad9ca8); // 4423a5: push 0xad9ca8
        R.push(0x98b4c8); // 4423aa: push 0x98b4c8
        R.push((R.esi >>> 0)); // 4423af: push esi
        R.call(0x944c9f, { n: 5, thisEcx: false, calleeClean: false }); // 4423b0: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4423b5: add esp, 0x14
        pc = 0x4425c5; continue; // 4423b8: jmp 0x4425c5
      case 0x4423bd:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 4423bd: movsx edx, byte ptr [esp + 0x13]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 4423c2: movsx eax, byte ptr [esp + 0x12]
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 4423c7: movsx ecx, byte ptr [esp + 0x11]
        R.push(0xad9d68); // 4423cc: push 0xad9d68
        R.push((R.edx >>> 0)); // 4423d1: push edx
        R.edx = (((R.m.u8(((0xad9ca2) | 0) >>> 0)) << 24 >> 24)) | 0; // 4423d2: movsx edx, byte ptr [0xad9ca2]
        R.push((R.eax >>> 0)); // 4423d9: push eax
        R.push((R.ecx >>> 0)); // 4423da: push ecx
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4423db: movsx eax, bl
        R.push((R.edx >>> 0)); // 4423de: push edx
        R.push((R.eax >>> 0)); // 4423df: push eax
        pc = 0x4424de; continue; // 4423e0: jmp 0x4424de
      case 0x4423e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4423e5: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4423e9: cmp al, 0x30
        if (R.zf) { pc = 0x4423f4; continue; } // 4423eb: je 0x4423f4
        pc = 0x4423ed; continue;
      case 0x4423ed:
        R.push(0xad9d68); // 4423ed: push 0xad9d68
        pc = 0x44246b; continue; // 4423f2: jmp 0x44246b
      case 0x4423f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4423f4: mov al, byte ptr [esp + 0x13]
        R.push(0xad9d68); // 4423f8: push 0xad9d68
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4423fd: cmp al, 0x30
        pc = 0x4422b8; continue; // 4423ff: jmp 0x4422b8
      case 0x442404:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442404: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442408: cmp al, 0x30
        if (R.zf) { pc = 0x442416; continue; } // 44240a: je 0x442416
        pc = 0x44240c; continue;
      case 0x44240c:
        R.push(0xad9d68); // 44240c: push 0xad9d68
        pc = 0x4424c2; continue; // 442411: jmp 0x4424c2
      case 0x442416:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442416: mov al, byte ptr [esp + 0x12]
        R.push(0xad9d68); // 44241a: push 0xad9d68
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44241f: cmp al, 0x30
        pc = 0x442421; continue;
      case 0x442421:
        if (!R.zf) { pc = 0x442235; continue; } // 442421: jne 0x442235
        pc = 0x442427; continue;
      case 0x442427:
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 442427: movsx eax, byte ptr [esp + 0x15]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44242c: movsx ecx, bl
        R.push((R.eax >>> 0)); // 44242f: push eax
        R.push((R.ecx >>> 0)); // 442430: push ecx
        pc = 0x44258a; continue; // 442431: jmp 0x44258a
      case 0x442436:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442436: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44243a: cmp al, 0x30
        if (R.zf) { pc = 0x442448; continue; } // 44243c: je 0x442448
        pc = 0x44243e; continue;
      case 0x44243e:
        R.push(0xad9d68); // 44243e: push 0xad9d68
        pc = 0x442513; continue; // 442443: jmp 0x442513
      case 0x442448:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442448: mov al, byte ptr [esp + 0x11]
        R.push(0xad9d68); // 44244c: push 0xad9d68
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442451: cmp al, 0x30
        if (R.zf) { pc = 0x442289; continue; } // 442453: je 0x442289
        pc = 0x442459; continue;
      case 0x442459:
        pc = 0x44253f; continue; // 442459: jmp 0x44253f
      case 0x44245e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44245e: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442462: cmp al, 0x30
        if (R.zf) { pc = 0x4424a5; continue; } // 442464: je 0x4424a5
        pc = 0x442466; continue;
      case 0x442466:
        R.push(0xad9d00); // 442466: push 0xad9d00
        pc = 0x44246b; continue;
      case 0x44246b:
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 44246b: movsx edx, byte ptr [esp + 0x17]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442470: movsx ecx, al
        R.eax = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 442473: movsx eax, byte ptr [0xad9cc8]
        R.push((R.ecx >>> 0)); // 44247a: push ecx
        R.push((R.edx >>> 0)); // 44247b: push edx
        R.ecx = (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 44247c: movsx ecx, byte ptr [esp + 0x1e]
        R.push((R.eax >>> 0)); // 442481: push eax
        pc = 0x442482; continue;
      case 0x442482:
        R.edx = (((R.m.u8(((R.esp + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 442482: movsx edx, byte ptr [esp + 0x21]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442487: movsx eax, bl
        R.push((R.ecx >>> 0)); // 44248a: push ecx
        R.push((R.edx >>> 0)); // 44248b: push edx
        R.push((R.eax >>> 0)); // 44248c: push eax
        pc = 0x44248d; continue;
      case 0x44248d:
        R.push(0xad9ca8); // 44248d: push 0xad9ca8
        R.push(0x98b4b4); // 442492: push 0x98b4b4
        R.push((R.esi >>> 0)); // 442497: push esi
        R.call(0x944c9f, { n: 10, thisEcx: false, calleeClean: false }); // 442498: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 44249d: add esp, 0x28
        pc = 0x4425c5; continue; // 4424a0: jmp 0x4425c5
      case 0x4424a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4424a5: mov al, byte ptr [esp + 0x13]
        R.push(0xad9d00); // 4424a9: push 0xad9d00
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4424ae: cmp al, 0x30
        pc = 0x4422b8; continue; // 4424b0: jmp 0x4422b8
      case 0x4424b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4424b5: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4424b9: cmp al, 0x30
        if (R.zf) { pc = 0x4424f6; continue; } // 4424bb: je 0x4424f6
        pc = 0x4424bd; continue;
      case 0x4424bd:
        R.push(0xad9d00); // 4424bd: push 0xad9d00
        pc = 0x4424c2; continue;
      case 0x4424c2:
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 4424c2: movsx ecx, byte ptr [esp + 0x16]
        R.edx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 4424c7: movsx edx, byte ptr [0xad9cc8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4424ce: movsx eax, al
        R.push((R.eax >>> 0)); // 4424d1: push eax
        R.push((R.ecx >>> 0)); // 4424d2: push ecx
        R.eax = (((R.m.u8(((R.esp + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 4424d3: movsx eax, byte ptr [esp + 0x1d]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4424d8: movsx ecx, bl
        R.push((R.edx >>> 0)); // 4424db: push edx
        R.push((R.eax >>> 0)); // 4424dc: push eax
        R.push((R.ecx >>> 0)); // 4424dd: push ecx
        pc = 0x4424de; continue;
      case 0x4424de:
        R.push(0xad9ca8); // 4424de: push 0xad9ca8
        R.push(0x98b4a4); // 4424e3: push 0x98b4a4
        R.push((R.esi >>> 0)); // 4424e8: push esi
        R.call(0x944c9f, { n: 9, thisEcx: false, calleeClean: false }); // 4424e9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4424ee: add esp, 0x24
        pc = 0x4425c5; continue; // 4424f1: jmp 0x4425c5
      case 0x4424f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4424f6: mov al, byte ptr [esp + 0x12]
        R.push(0xad9d00); // 4424fa: push 0xad9d00
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 4424ff: cmp al, 0x30
        pc = 0x442421; continue; // 442501: jmp 0x442421
      case 0x442506:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442506: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 44250a: cmp al, 0x30
        if (R.zf) { pc = 0x44252e; continue; } // 44250c: je 0x44252e
        pc = 0x44250e; continue;
      case 0x44250e:
        R.push(0xad9d00); // 44250e: push 0xad9d00
        pc = 0x442513; continue;
      case 0x442513:
        R.ecx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 442513: movsx ecx, byte ptr [0xad9cc8]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44251a: movsx edx, al
        R.eax = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 44251d: movsx eax, byte ptr [esp + 0x15]
        R.push((R.edx >>> 0)); // 442522: push edx
        R.push((R.eax >>> 0)); // 442523: push eax
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442524: movsx edx, bl
        R.push((R.ecx >>> 0)); // 442527: push ecx
        R.push((R.edx >>> 0)); // 442528: push edx
        pc = 0x44218e; continue; // 442529: jmp 0x44218e
      case 0x44252e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44252e: mov al, byte ptr [esp + 0x11]
        R.push(0xad9d00); // 442532: push 0xad9d00
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 442537: cmp al, 0x30
        if (R.zf) { pc = 0x442289; continue; } // 442539: je 0x442289
        pc = 0x44253f; continue;
      case 0x44253f:
        R.ecx = (((R.m.u8(((0xad9cc8) | 0) >>> 0)) << 24 >> 24)) | 0; // 44253f: movsx ecx, byte ptr [0xad9cc8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442546: movsx eax, al
        R.push((R.eax >>> 0)); // 442549: push eax
        pc = 0x44254a; continue;
      case 0x44254a:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44254a: movsx edx, bl
        R.push((R.ecx >>> 0)); // 44254d: push ecx
        R.push((R.edx >>> 0)); // 44254e: push edx
        pc = 0x44254f; continue;
      case 0x44254f:
        R.push(0xad9ca8); // 44254f: push 0xad9ca8
        R.push(0x98b498); // 442554: push 0x98b498
        R.push((R.esi >>> 0)); // 442559: push esi
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 44255a: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 44255f: add esp, 0x1c
        pc = 0x4425c5; continue; // 442562: jmp 0x4425c5
      case 0x442564:
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 442564: movsx ecx, byte ptr [esp + 0x12]
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 442569: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44256e: movsx eax, bl
        R.push(0xad9c70); // 442571: push 0xad9c70
        R.push((R.ecx >>> 0)); // 442576: push ecx
        R.push((R.edx >>> 0)); // 442577: push edx
        R.push((R.eax >>> 0)); // 442578: push eax
        pc = 0x44254f; continue; // 442579: jmp 0x44254f
      case 0x44257b:
        R.push(0xad9c70); // 44257b: push 0xad9c70
        pc = 0x442580; continue;
      case 0x442580:
        R.ecx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 442580: movsx ecx, byte ptr [esp + 0x15]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442585: movsx edx, bl
        R.push((R.ecx >>> 0)); // 442588: push ecx
        R.push((R.edx >>> 0)); // 442589: push edx
        pc = 0x44258a; continue;
      case 0x44258a:
        R.push(0xad9ca8); // 44258a: push 0xad9ca8
        R.push(0x98b48c); // 44258f: push 0x98b48c
        R.push((R.esi >>> 0)); // 442594: push esi
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 442595: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 44259a: add esp, 0x18
        pc = 0x4425c5; continue; // 44259d: jmp 0x4425c5
      case 0x44259f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44259f: movsx eax, bl
        R.push(0xad9c70); // 4425a2: push 0xad9c70
        R.push((R.eax >>> 0)); // 4425a7: push eax
        pc = 0x4423a5; continue; // 4425a8: jmp 0x4423a5
      case 0x4425ad:
        R.push(0xad9c70); // 4425ad: push 0xad9c70
        R.push(0xad9ca8); // 4425b2: push 0xad9ca8
        R.push(0x98b484); // 4425b7: push 0x98b484
        R.push((R.esi >>> 0)); // 4425bc: push esi
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 4425bd: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4425c2: add esp, 0x10
        pc = 0x4425c5; continue;
      case 0x4425c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4425c5: mov al, byte ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4425c7: xor ecx, ecx
        R.ebp = (R.pop()) | 0; // 4425c9: pop ebp
        R.ebx = (R.pop()) | 0; // 4425ca: pop ebx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4425cb: test al, al
        if (R.zf) { pc = 0x4425e7; continue; } // 4425cd: je 0x4425e7
        pc = 0x4425cf; continue;
      case 0x4425cf:
        R.eax = ((R.esi >>> 0)) | 0; // 4425cf: mov eax, esi
        pc = 0x4425d1; continue;
      case 0x4425d1:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x20, 8); // 4425d1: cmp byte ptr [eax], 0x20
        if (!R.zf) { pc = 0x4425d9; continue; } // 4425d4: jne 0x4425d9
        pc = 0x4425d6; continue;
      case 0x4425d6:
        R.m.w8(((R.eax) | 0) >>> 0, 0x7c); // 4425d6: mov byte ptr [eax], 0x7c
        pc = 0x4425d9; continue;
      case 0x4425d9:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4425d9: inc ecx
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4425da: movsx edx, cx
        R.eax = (((R.edx + R.esi) | 0)) | 0; // 4425dd: lea eax, [edx + esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4425e0: mov dl, byte ptr [edx + esi]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 4425e3: test dl, dl
        if (!R.zf) { pc = 0x4425d1; continue; } // 4425e5: jne 0x4425d1
        pc = 0x4425e7; continue;
      case 0x4425e7:
        R.edi = (R.pop()) | 0; // 4425e7: pop edi
        R.eax = (0x1) | 0; // 4425e8: mov eax, 1
        R.esi = (R.pop()) | 0; // 4425ed: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 4425ee: add esp, 0x224
        return R.ret(0); // 4425f4: ret 
      case 0x4425f5:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 4425f5: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 4425f9: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 442600: push eax
        R.push((R.ecx >>> 0)); // 442601: push ecx
        R.push((R.edi >>> 0)); // 442602: push edi
        R.push((R.edi >>> 0)); // 442603: push edi
        R.push(0x98b1fc); // 442604: push 0x98b1fc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442609: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 44260e: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 442611: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 442615: lea eax, [esp + 0x12c]
        R.push(0x2f3); // 44261c: push 0x2f3
        R.push((R.edx >>> 0)); // 442621: push edx
        R.push((R.eax >>> 0)); // 442622: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 442623: call 0x90d130
        R.push((R.eax >>> 0)); // 442628: push eax
        R.push(0x9870e8); // 442629: push 0x9870e8
        R.push(0xae24d0); // 44262e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442633: call 0x944c9f
        R.push((R.edi >>> 0)); // 442638: push edi
        R.push(0xae24d0); // 442639: push 0xae24d0
        R.push(0x9870e0); // 44263e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 442643: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 442648: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 44264b: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 442651: xor eax, eax
        R.edi = (R.pop()) | 0; // 442653: pop edi
        R.esi = (R.pop()) | 0; // 442654: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 442655: add esp, 0x224
        return R.ret(0); // 44265b: ret 
      default: throw new Error(`f_441c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
