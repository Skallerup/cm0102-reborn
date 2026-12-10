// 0x686a70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 90d130=0, 944c94=12, 944c9f=0, 944cf1=3, 944cff=5t, 945e80=4c, 9469fa=1, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_686a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x686a70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x686a70:
        R.esp = (R.sub((R.esp >>> 0), 0x268, 32)) | 0; // 686a70: sub esp, 0x268
        R.push((R.ebx >>> 0)); // 686a76: push ebx
        R.push((R.ebp >>> 0)); // 686a77: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 686a78: mov ebp, ecx
        R.push((R.esi >>> 0)); // 686a7a: push esi
        R.push((R.edi >>> 0)); // 686a7b: push edi
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686a7c: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = ((R.ecx >>> 0)) | 0; // 686a80: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 686a82: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 686a83: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 686a85: sar eax, 1
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 686a87: mov dword ptr [esp + 0x38], eax
        R.eax = (((R.ecx * 4) | 0)) | 0; // 686a8b: lea eax, [ecx*4]
        R.push((R.eax >>> 0)); // 686a92: push eax
        R.call(0x944cf1, { n: 0, thisEcx: false, calleeClean: false }); // 686a93: call 0x944cf1
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686a98: movsx ecx, word ptr [ebp + 0x3e]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 686a9c: shl ecx, 2
        R.ebx = ((R.eax >>> 0)) | 0; // 686a9f: mov ebx, eax
        R.push((R.ecx >>> 0)); // 686aa1: push ecx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 686aa2: mov dword ptr [esp + 0x3c], ebx
        R.call(0x944cf1, { n: 0, thisEcx: false, calleeClean: false }); // 686aa6: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 686aab: mov esi, eax
        R.eax = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686aad: movsx eax, word ptr [ebp + 0x3e]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 686ab1: mov dword ptr [esp + 0x30], esi
        R.edx = (((R.eax * 8) | 0)) | 0; // 686ab5: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686abc: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 686abe: lea ecx, [eax + edx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 686ac1: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 686ac4: push edx
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 686ac5: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 686aca: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 686acc: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 686ace: add esp, 0xc
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 686ad1: cmp edi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 686ad3: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 686ad7: mov dword ptr [esp + 0x24], ecx
        if (R.zf) { pc = 0x6873a1; continue; } // 686adb: je 0x6873a1
        pc = 0x686ae1; continue;
      case 0x686ae1:
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 686ae1: cmp ebx, ecx
        if (R.zf) { pc = 0x6873a1; continue; } // 686ae3: je 0x6873a1
        pc = 0x686ae9; continue;
      case 0x686ae9:
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 686ae9: cmp esi, ecx
        if (R.zf) { pc = 0x6873a1; continue; } // 686aeb: je 0x6873a1
        pc = 0x686af1; continue;
      case 0x686af1:
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 686af1: cmp word ptr [ebp + 0x3e], cx
        if (R.cLE) { pc = 0x686b16; continue; } // 686af5: jle 0x686b16
        pc = 0x686af7; continue;
      case 0x686af7:
        R.edx = ((R.ebx >>> 0)) | 0; // 686af7: mov edx, ebx
        R.eax = ((R.esi >>> 0)) | 0; // 686af9: mov eax, esi
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 686afb: sub edx, esi
        pc = 0x686afd; continue;
      case 0x686afd:
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, 0x0); // 686afd: mov dword ptr [edx + eax], 0
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 686b04: mov dword ptr [eax], 0
        R.esi = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686b0a: movsx esi, word ptr [ebp + 0x3e]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 686b0e: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 686b0f: add eax, 4
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 686b12: cmp ecx, esi
        if (R.cL) { pc = 0x686afd; continue; } // 686b14: jl 0x686afd
        pc = 0x686b16; continue;
      case 0x686b16:
        R.push(0x7530); // 686b16: push 0x7530
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 686b1b: call 0x90cfc0
        R.edi = (R.m.u32(((0xdd7120) | 0) >>> 0)) | 0; // 686b20: mov edi, dword ptr [0xdd7120]
        R.esi = ((R.eax >>> 0)) | 0; // 686b26: mov esi, eax
        R.eax = (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 686b28: movsx eax, word ptr [ebp + 0x40]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 686b2c: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 686b2e: inc esi
        R.push((R.eax >>> 0)); // 686b2f: push eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.esi >>> 0)); // 686b30: mov dword ptr [esp + 0x34], esi
        R.call(0x9469fa, { n: 2, thisEcx: false, calleeClean: false }); // 686b34: call 0x9469fa
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 686b39: add esp, 8
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), 0x0, 16); // 686b3c: cmp word ptr [ebp + 0x3e], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 686b41: mov dword ptr [esp + 0x10], 0
        if (R.cLE) { pc = 0x686bf9; continue; } // 686b49: jle 0x686bf9
        pc = 0x686b4f; continue;
      case 0x686b4f:
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 686b4f: call 0x946a04
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686b54: movsx ecx, word ptr [ebp + 0x3e]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 686b58: imul ecx
        R.push(0x0); // 686b5a: push 0
        R.push(0x8000); // 686b5c: push 0x8000
        R.push((R.edx >>> 0)); // 686b61: push edx
        R.push((R.eax >>> 0)); // 686b62: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 686b63: call 0x945e80
        R.esi = ((R.eax >>> 0)) | 0; // 686b68: mov esi, eax
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 686b6a: call 0x946a04
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686b6f: movsx edx, word ptr [ebp + 0x3e]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 686b73: imul edx
        R.push(0x0); // 686b75: push 0
        R.push(0x8000); // 686b77: push 0x8000
        R.push((R.edx >>> 0)); // 686b7c: push edx
        R.push((R.eax >>> 0)); // 686b7d: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 686b7e: call 0x945e80
        R.edx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686b83: mov edx, dword ptr [ebp + 0xb1]
        R.ecx = (((R.esi * 8) | 0)) | 0; // 686b89: lea ecx, [esi*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 686b90: sub ecx, esi
        R.edi = (((R.esp + 0x3c) | 0)) | 0; // 686b92: lea edi, [esp + 0x3c]
        R.ecx = (((R.esi + R.ecx * 4) | 0)) | 0; // 686b96: lea ecx, [esi + ecx*4]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 686b99: add esi, edx
        R.ebx = (((R.esi + R.ecx * 2) | 0)) | 0; // 686b9b: lea ebx, [esi + ecx*2]
        R.ecx = (0xe) | 0; // 686b9e: mov ecx, 0xe
        R.esi = ((R.ebx >>> 0)) | 0; // 686ba3: mov esi, ebx
        R.str('rep movsd'); // 686ba5: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 686ba7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686bae: sub ecx, eax
        R.str('movsw'); // 686bb0: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686bb2: lea ecx, [eax + ecx*4]
        R.str('movsb'); // 686bb5: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 686bb6: lea eax, [eax + ecx*2]
        R.ecx = (0xe) | 0; // 686bb9: mov ecx, 0xe
        R.edi = ((R.ebx >>> 0)) | 0; // 686bbe: mov edi, ebx
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 686bc0: lea esi, [eax + edx]
        R.str('rep movsd'); // 686bc3: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 686bc5: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 686bc7: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686bc8: mov esi, dword ptr [ebp + 0xb1]
        R.edi = ((R.eax >>> 0)) | 0; // 686bce: mov edi, eax
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 686bd0: add edi, esi
        R.ecx = (0xe) | 0; // 686bd2: mov ecx, 0xe
        R.esi = (((R.esp + 0x3c) | 0)) | 0; // 686bd7: lea esi, [esp + 0x3c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686bdb: mov eax, dword ptr [esp + 0x10]
        R.str('rep movsd'); // 686bdf: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 686be1: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 686be3: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686be4: movsx edx, word ptr [ebp + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 686be8: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 686be9: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 686beb: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x686b4f; continue; } // 686bef: jl 0x686b4f
        pc = 0x686bf5; continue;
      case 0x686bf5:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 686bf5: mov esi, dword ptr [esp + 0x2c]
        pc = 0x686bf9; continue;
      case 0x686bf9:
        R.push((R.esi >>> 0)); // 686bf9: push esi
        R.call(0x9469fa, { n: 1, thisEcx: false, calleeClean: false }); // 686bfa: call 0x9469fa
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686bff: mov ax, word ptr [ebp + 0xd9]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 686c06: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 686c09: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 686c0e: test ax, ax
        if (R.zf) { pc = 0x686d4a; continue; } // 686c11: je 0x686d4a
        pc = 0x686c17; continue;
      case 0x686c17:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 686c17: xor ebx, ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 686c19: xor eax, eax
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 686c1b: cmp word ptr [ebp + 0x3e], bx
        if (R.cLE) { pc = 0x686c33; continue; } // 686c1f: jle 0x686c33
        pc = 0x686c21; continue;
      case 0x686c21:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686c21: mov ecx, dword ptr [esp + 0x18]
        pc = 0x686c25; continue;
      case 0x686c25:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 686c25: mov dword ptr [ecx], ebx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 686c27: inc eax
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686c28: movsx edx, word ptr [ebp + 0x3e]
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 686c2c: add ecx, 0x3b
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 686c2f: cmp eax, edx
        if (R.cL) { pc = 0x686c25; continue; } // 686c31: jl 0x686c25
        pc = 0x686c33; continue;
      case 0x686c33:
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 686c33: cmp word ptr [ebp + 0x3e], bx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 686c37: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x686cb0; continue; } // 686c3b: jle 0x686cb0
        pc = 0x686c3d; continue;
      case 0x686c3d:
        R.ecx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686c3d: mov ecx, dword ptr [ebp + 0xb1]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 686c43: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ecx + R.ebx) | 0) >>> 0)) | 0; // 686c46: mov edx, dword ptr [ecx + ebx]
        R.ecx = ((R.ebp >>> 0)) | 0; // 686c49: mov ecx, ebp
        R.push((R.edx >>> 0)); // 686c4b: push edx
        R.callInd(R.m.u32(((R.eax + 0xa8) | 0) >>> 0)); // 686c4c: call dword ptr [eax + 0xa8]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 686c52: movsx eax, al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686c55: test eax, eax
        if (R.cL) { pc = 0x686c9c; continue; } // 686c57: jl 0x686c9c
        pc = 0x686c59; continue;
      case 0x686c59:
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686c59: movsx ecx, word ptr [ebp + 0x3e]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686c5d: cmp eax, ecx
        if (!R.cL) { pc = 0x686c9c; continue; } // 686c5f: jge 0x686c9c
        pc = 0x686c61; continue;
      case 0x686c61:
        R.edx = (((R.eax * 8) | 0)) | 0; // 686c61: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686c68: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 686c6a: lea ecx, [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686c6d: mov edx, dword ptr [esp + 0x18]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 686c71: add edx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 2) | 0) >>> 0)) | 0; // 686c73: mov eax, dword ptr [edx + ecx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686c76: test eax, eax
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 686c78: lea edi, [edx + ecx*2]
        if (!R.zf) { pc = 0x686c9c; continue; } // 686c7b: jne 0x686c9c
        pc = 0x686c7d; continue;
      case 0x686c7d:
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686c7d: mov esi, dword ptr [ebp + 0xb1]
        R.ecx = (0xe) | 0; // 686c83: mov ecx, 0xe
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 686c88: add esi, ebx
        R.str('rep movsd'); // 686c8a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 686c8c: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 686c8e: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686c8f: mov eax, dword ptr [ebp + 0xb1]
        R.m.w32(((R.eax + R.ebx) | 0) >>> 0, 0x0); // 686c95: mov dword ptr [eax + ebx], 0
        pc = 0x686c9c; continue;
      case 0x686c9c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686c9c: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 686ca0: add ebx, 0x3b
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686ca3: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 686ca7: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686ca8: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 686caa: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x686c3d; continue; } // 686cae: jl 0x686c3d
        pc = 0x686cb0; continue;
      case 0x686cb0:
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686cb0: movsx ecx, word ptr [ebp + 0x3e]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 686cb4: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 686cb6: cmp ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 686cb8: mov dword ptr [esp + 0x10], ebx
        if (R.cLE) { pc = 0x686d1a; continue; } // 686cbc: jle 0x686d1a
        pc = 0x686cbe; continue;
      case 0x686cbe:
        R.edx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686cbe: mov edx, dword ptr [ebp + 0xb1]
        R.eax = (R.m.u32(((R.edx + R.ebx) | 0) >>> 0)) | 0; // 686cc4: mov eax, dword ptr [edx + ebx]
        R.esi = (((R.edx + R.ebx) | 0)) | 0; // 686cc7: lea esi, [edx + ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686cca: test eax, eax
        if (R.zf) { pc = 0x686d06; continue; } // 686ccc: je 0x686d06
        pc = 0x686cce; continue;
      case 0x686cce:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 686cce: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 686cd0: test ecx, ecx
        if (R.cLE) { pc = 0x686d06; continue; } // 686cd2: jle 0x686d06
        pc = 0x686cd4; continue;
      case 0x686cd4:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686cd4: mov edx, dword ptr [esp + 0x18]
        pc = 0x686cd8; continue;
      case 0x686cd8:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 686cd8: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x686ce7; continue; } // 686cdb: je 0x686ce7
        pc = 0x686cdd; continue;
      case 0x686cdd:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 686cdd: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 686cde: add edx, 0x3b
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686ce1: cmp eax, ecx
        if (R.cL) { pc = 0x686cd8; continue; } // 686ce3: jl 0x686cd8
        pc = 0x686ce5; continue;
      case 0x686ce5:
        pc = 0x686d06; continue; // 686ce5: jmp 0x686d06
      case 0x686ce7:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 686ce7: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686cee: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686cf0: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686cf3: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686cf7: add ecx, eax
        R.edi = (((R.ecx + R.edx * 2) | 0)) | 0; // 686cf9: lea edi, [ecx + edx*2]
        R.ecx = (0xe) | 0; // 686cfc: mov ecx, 0xe
        R.str('rep movsd'); // 686d01: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 686d03: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 686d05: movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x686d06; continue;
      case 0x686d06:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686d06: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 686d0a: add ebx, 0x3b
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686d0d: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 686d11: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686d12: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 686d14: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x686cbe; continue; } // 686d18: jl 0x686cbe
        pc = 0x686d1a; continue;
      case 0x686d1a:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 686d1a: xor esi, esi
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 686d1c: cmp word ptr [ebp + 0x3e], si
        if (R.cLE) { pc = 0x687344; continue; } // 686d20: jle 0x687344
        pc = 0x686d26; continue;
      case 0x686d26:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686d26: mov edi, dword ptr [esp + 0x18]
        pc = 0x686d2a; continue;
      case 0x686d2a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 686d2a: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 686d2c: mov edx, dword ptr [ebp]
        R.push((R.esi >>> 0)); // 686d2f: push esi
        R.push((R.eax >>> 0)); // 686d30: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 686d31: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0xac) | 0) >>> 0)); // 686d33: call dword ptr [edx + 0xac]
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686d39: movsx ecx, word ptr [ebp + 0x3e]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 686d3d: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 686d3e: add edi, 0x3b
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 686d41: cmp esi, ecx
        if (R.cL) { pc = 0x686d2a; continue; } // 686d43: jl 0x686d2a
        pc = 0x686d45; continue;
      case 0x686d45:
        pc = 0x687344; continue; // 686d45: jmp 0x687344
      case 0x686d4a:
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 686d4a: mov edx, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((0x9cf5dc) | 0) >>> 0)) | 0; // 686d4d: mov ecx, dword ptr [0x9cf5dc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 686d53: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686d55: cmp eax, ecx
        if (!R.zf) { pc = 0x686ec5; continue; } // 686d57: jne 0x686ec5
        pc = 0x686d5d; continue;
      case 0x686d5d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 686d5d: mov dx, word ptr [ebp + 0x3e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 686d61: or bl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 686d64: xor cl, cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0xff); // 686d66: mov byte ptr [esp + 0x17], 0xff
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 686d6b: test dx, dx
        if (R.cLE) { pc = 0x686ec5; continue; } // 686d6e: jle 0x686ec5
        pc = 0x686d74; continue;
      case 0x686d74:
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686d74: mov esi, dword ptr [ebp + 0xb1]
        pc = 0x686d7a; continue;
      case 0x686d7a:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 686d7a: movsx eax, cl
        R.edi = (((R.eax * 8) | 0)) | 0; // 686d7d: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 686d84: sub edi, eax
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 686d86: lea edi, [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 686d89: add eax, esi
        R.eax = (R.m.u32(((R.eax + R.edi * 2) | 0) >>> 0)) | 0; // 686d8b: mov eax, dword ptr [eax + edi*2]
        R.edi = (R.m.u32(((0x9d0118) | 0) >>> 0)) | 0; // 686d8e: mov edi, dword ptr [0x9d0118]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 686d94: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 686d96: cmp eax, edi
        if (!R.zf) { pc = 0x686d9e; continue; } // 686d98: jne 0x686d9e
        pc = 0x686d9a; continue;
      case 0x686d9a:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 686d9a: mov byte ptr [esp + 0x17], cl
        pc = 0x686d9e; continue;
      case 0x686d9e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d011c) | 0) >>> 0), 32); // 686d9e: cmp eax, dword ptr [0x9d011c]
        if (!R.zf) { pc = 0x686da8; continue; } // 686da4: jne 0x686da8
        pc = 0x686da6; continue;
      case 0x686da6:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 686da6: mov bl, cl
        pc = 0x686da8; continue;
      case 0x686da8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 686da8: inc cl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 686daa: movsx ax, cl
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 686dae: cmp ax, dx
        if (R.cL) { pc = 0x686d7a; continue; } // 686db1: jl 0x686d7a
        pc = 0x686db3; continue;
      case 0x686db3:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 686db3: cmp bl, 0xff
        if (R.zf) { pc = 0x686ec5; continue; } // 686db6: je 0x686ec5
        pc = 0x686dbc; continue;
      case 0x686dbc:
        R.sub(R.m.u8(((R.esp + 0x17) | 0) >>> 0), 0xff, 8); // 686dbc: cmp byte ptr [esp + 0x17], 0xff
        if (R.zf) { pc = 0x686ec5; continue; } // 686dc1: je 0x686ec5
        pc = 0x686dc7; continue;
      case 0x686dc7:
        R.push(0x2); // 686dc7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 686dc9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 686dce: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686dd1: test eax, eax
        if (R.zf) { pc = 0x686e23; continue; } // 686dd3: je 0x686e23
        pc = 0x686dd5; continue;
      case 0x686dd5:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 686dd5: movsx eax, byte ptr [esp + 0x17]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686dda: mov edi, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 686dde: mov dword ptr [esp + 0x1c], eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 686de2: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686de9: sub ecx, eax
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 686deb: movsx ebx, bl
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686dee: lea edx, [eax + ecx*4]
        R.ecx = (0xe) | 0; // 686df1: mov ecx, 0xe
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 686df6: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686df9: mov eax, dword ptr [ebp + 0xb1]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 686dff: add esi, eax
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 686e01: mov eax, dword ptr [esp + 0x27c]
        R.str('rep movsd'); // 686e08: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 686e0a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 686e0b: sub eax, edx
        R.ecx = (((R.ebx * 8) | 0)) | 0; // 686e0d: lea ecx, [ebx*8]
        R.str('movsw'); // 686e14: movsw word ptr es:[edi], word ptr [esi]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 686e16: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 686e18: sub ecx, ebx
        R.str('movsb'); // 686e1a: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 686e1b: lea edx, [ebx + ecx*4]
        R.esi = (((R.ebx + R.edx * 2) | 0)) | 0; // 686e1e: lea esi, [ebx + edx*2]
        pc = 0x686e6f; continue; // 686e21: jmp 0x686e6f
      case 0x686e23:
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 686e23: movsx ebx, bl
        R.edi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686e26: mov edi, dword ptr [ebp + 0xb1]
        R.ecx = (0xe) | 0; // 686e2c: mov ecx, 0xe
        R.edx = (((R.ebx * 8) | 0)) | 0; // 686e31: lea edx, [ebx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 686e38: sub edx, ebx
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 686e3a: lea eax, [ebx + edx*4]
        R.esi = (((R.ebx + R.eax * 2) | 0)) | 0; // 686e3d: lea esi, [ebx + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 686e40: mov eax, dword ptr [esp + 0x27c]
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 686e47: add esi, edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686e49: mov edi, dword ptr [esp + 0x18]
        R.str('rep movsd'); // 686e4d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 686e4f: movsx ecx, byte ptr [esp + 0x17]
        R.edx = R.eax < 0 ? -1 : 0; // 686e54: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 686e55: sub eax, edx
        R.edx = (((R.ecx * 8) | 0)) | 0; // 686e57: lea edx, [ecx*8]
        R.str('movsw'); // 686e5e: movsw word ptr es:[edi], word ptr [esi]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 686e60: sar eax, 1
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 686e62: sub edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 686e64: mov dword ptr [esp + 0x1c], ecx
        R.str('movsb'); // 686e68: movsb byte ptr es:[edi], byte ptr [esi]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 686e69: lea edx, [ecx + edx*4]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 686e6c: lea esi, [ecx + edx*2]
        pc = 0x686e6f; continue;
      case 0x686e6f:
        R.edi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686e6f: mov edi, dword ptr [ebp + 0xb1]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 686e75: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686e7c: sub ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 686e7e: add esi, edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x1); // 686e80: mov dword ptr [esp + 0x24], 1
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686e88: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686e8b: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686e8f: add ecx, eax
        R.edi = (((R.ecx + R.edx * 2) | 0)) | 0; // 686e91: lea edi, [ecx + edx*2]
        R.ecx = (0xe) | 0; // 686e94: mov ecx, 0xe
        R.str('rep movsd'); // 686e99: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 686e9b: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 686e9f: mov edx, dword ptr [esp + 0x1c]
        R.str('movsw'); // 686ea3: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 686ea5: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x1); // 686ea6: mov dword ptr [ecx + eax*4], 1
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 686ead: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 686eb1: mov dword ptr [ecx], 1
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, 0x1); // 686eb7: mov dword ptr [eax + edx*4], 1
        R.m.w32(((R.eax + R.ebx * 4) | 0) >>> 0, 0x1); // 686ebe: mov dword ptr [eax + ebx*4], 1
        pc = 0x686ec5; continue;
      case 0x686ec5:
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 686ec5: movsx edx, word ptr [ebp + 0x3e]
        R.eax = (((R.edx + -0x1) | 0)) | 0; // 686ec9: lea eax, [edx - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686ecc: test eax, eax
        if (R.cLE) { pc = 0x6870b4; continue; } // 686ece: jle 0x6870b4
        pc = 0x686ed4; continue;
      case 0x686ed4:
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 686ed4: mov ecx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 686ed8: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 686edc: mov dword ptr [esp + 0x20], ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 686ee0: mov ecx, dword ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 686ee4: mov esi, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 686ee8: mov dword ptr [esp + 0x10], 0
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 686ef0: lea ecx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 686ef3: mov dword ptr [esp + 0x1c], 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 686efb: mov dword ptr [esp + 0x2c], ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 686eff: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 686f06: sub ecx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 686f08: add esi, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 686f0a: lea ecx, [eax + ecx*4]
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 686f0d: lea eax, [esi + ecx*2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 686f10: mov dword ptr [esp + 0x30], eax
        pc = 0x686f14; continue;
      case 0x686f14:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 686f14: mov ecx, dword ptr [esp + 0x20]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 686f18: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x687085; continue; } // 686f1b: jne 0x687085
        pc = 0x686f21; continue;
      case 0x686f21:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 686f21: mov ebx, dword ptr [esp + 0x1c]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 686f25: cmp ebx, edx
        if (!R.cL) { pc = 0x687085; continue; } // 686f27: jge 0x687085
        pc = 0x686f2d; continue;
      case 0x686f2d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686f2d: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.ecx + 0x4) | 0)) | 0; // 686f31: lea edi, [ecx + 4]
        R.esi = (((R.eax + 0x3b) | 0)) | 0; // 686f34: lea esi, [eax + 0x3b]
        pc = 0x686f37; continue;
      case 0x686f37:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 686f37: cmp dword ptr [edi], 0
        if (!R.zf) { pc = 0x686f5e; continue; } // 686f3a: jne 0x686f5e
        pc = 0x686f3c; continue;
      case 0x686f3c:
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686f3c: mov eax, dword ptr [ebp + 0xb1]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686f42: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 686f46: mov ecx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 686f49: mov ecx, dword ptr [ecx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 686f4c: test ecx, ecx
        if (R.zf) { pc = 0x686f5e; continue; } // 686f4e: je 0x686f5e
        pc = 0x686f50; continue;
      case 0x686f50:
        R.eax = (R.m.u32(((R.eax + R.esi) | 0) >>> 0)) | 0; // 686f50: mov eax, dword ptr [eax + esi]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 686f53: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 686f56: test eax, eax
        if (R.zf) { pc = 0x686f5e; continue; } // 686f58: je 0x686f5e
        pc = 0x686f5a; continue;
      case 0x686f5a:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 686f5a: cmp ecx, eax
        if (R.zf) { pc = 0x686f6e; continue; } // 686f5c: je 0x686f6e
        pc = 0x686f5e; continue;
      case 0x686f5e:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 686f5e: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 686f5f: add edi, 4
        R.esi = (R.add((R.esi >>> 0), 0x3b, 32)) | 0; // 686f62: add esi, 0x3b
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 686f65: cmp ebx, edx
        if (R.cL) { pc = 0x686f37; continue; } // 686f67: jl 0x686f37
        pc = 0x686f69; continue;
      case 0x686f69:
        pc = 0x687085; continue; // 686f69: jmp 0x687085
      case 0x686f6e:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 686f6e: mov ecx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 686f72: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 686f76: cmp eax, ecx
        if (R.cL) { pc = 0x686fe2; continue; } // 686f78: jl 0x686fe2
        pc = 0x686f7a; continue;
      case 0x686f7a:
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 686f7a: lea edx, [esp + 0x78]
        R.eax = (((R.esp + 0x178) | 0)) | 0; // 686f7e: lea eax, [esp + 0x178]
        R.push((R.edx >>> 0)); // 686f85: push edx
        R.push((R.eax >>> 0)); // 686f86: push eax
        R.push(0x0); // 686f87: push 0
        R.push(0x0); // 686f89: push 0
        R.push(0x9f15f4); // 686f8b: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 686f90: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 686f95: add esp, 0x14
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 686f98: lea ecx, [esp + 0x78]
        R.edx = (((R.esp + 0x178) | 0)) | 0; // 686f9c: lea edx, [esp + 0x178]
        R.push(0xf76); // 686fa3: push 0xf76
        R.push((R.ecx >>> 0)); // 686fa8: push ecx
        R.push((R.edx >>> 0)); // 686fa9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 686faa: call 0x90d130
        R.push((R.eax >>> 0)); // 686faf: push eax
        R.push(0x9870e8); // 686fb0: push 0x9870e8
        R.push(0xae24d0); // 686fb5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 686fba: call 0x944c9f
        R.push(0x0); // 686fbf: push 0
        R.push(0xae24d0); // 686fc1: push 0xae24d0
        R.push(0x9870e0); // 686fc6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 686fcb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 686fd0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 686fd3: mov dword ptr [0xb67a34], 0
        pc = 0x687085; continue; // 686fdd: jmp 0x687085
      case 0x686fe2:
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 686fe2: mov esi, dword ptr [ebp + 0xb1]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 686fe8: mov edx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 686fec: mov edi, dword ptr [esp + 0x30]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 686ff0: add esi, edx
        R.ecx = (0xe) | 0; // 686ff2: mov ecx, 0xe
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 686ff7: mov eax, dword ptr [esp + 0x27c]
        R.str('rep movsd'); // 686ffe: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (((R.ebx * 8) | 0)) | 0; // 687000: lea ecx, [ebx*8]
        R.str('movsw'); // 687007: movsw word ptr es:[edi], word ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 687009: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 68700a: sub ecx, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 68700c: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68700e: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 687012: lea ecx, [ebx + ecx*4]
        R.str('movsb'); // 687015: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 687016: sar eax, 1
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 687018: mov edi, dword ptr [esp + 0x18]
        R.esi = (((R.ebx + R.ecx * 2) | 0)) | 0; // 68701c: lea esi, [ebx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 68701f: mov ecx, dword ptr [ebp + 0xb1]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 687025: add eax, edx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 687027: add esi, ecx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 687029: add edi, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 68702b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 687032: sub ecx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 687034: inc edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 687035: mov dword ptr [esp + 0x24], edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 687039: mov edx, dword ptr [esp + 0x30]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68703d: lea ecx, [eax + ecx*4]
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 687040: add edx, 0x3b
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 687043: mov dword ptr [esp + 0x30], edx
        R.edi = (((R.edi + R.ecx * 2) | 0)) | 0; // 687047: lea edi, [edi + ecx*2]
        R.ecx = (0xe) | 0; // 68704a: mov ecx, 0xe
        R.str('rep movsd'); // 68704f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 687051: mov ecx, dword ptr [esp + 0x28]
        R.str('movsw'); // 687055: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 687057: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x1); // 687058: mov dword ptr [ecx + eax*4], 1
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 68705f: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 687063: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 687067: mov dword ptr [eax], 1
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 68706d: add eax, 4
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, 0x1); // 687070: mov dword ptr [ecx + ebx*4], 1
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 687077: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 68707b: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 68707f: mov dword ptr [ecx], 1
        pc = 0x687085; continue;
      case 0x687085:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 687085: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687089: mov ebx, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68708d: movsx edx, word ptr [ebp + 0x3e]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 687091: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 687095: inc eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 687096: mov dword ptr [esp + 0x1c], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x3b, 32)) | 0; // 68709a: add ebx, 0x3b
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 68709d: add edi, 4
        R.ecx = (((R.edx + -0x1) | 0)) | 0; // 6870a0: lea ecx, [edx - 1]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6870a3: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 6870a4: mov dword ptr [esp + 0x10], ebx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6870a8: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6870aa: mov dword ptr [esp + 0x20], edi
        if (R.cL) { pc = 0x686f14; continue; } // 6870ae: jl 0x686f14
        pc = 0x6870b4; continue;
      case 0x6870b4:
        R.esi = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6870b4: movsx esi, word ptr [ebp + 0x3e]
        R.edx = (((R.esi + -0x1) | 0)) | 0; // 6870b8: lea edx, [esi - 1]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6870bb: test edx, edx
        if (R.cLE) { pc = 0x6872b1; continue; } // 6870bd: jle 0x6872b1
        pc = 0x6870c3; continue;
      case 0x6870c3:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6870c3: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6870c7: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6870cb: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6870cf: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6870d3: mov dword ptr [esp + 0x20], 0
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 6870db: mov dword ptr [esp + 0x30], 1
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6870e3: lea edx, [ecx + eax*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6870e6: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6870ed: sub ecx, eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6870ef: mov dword ptr [esp + 0x2c], edx
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6870f3: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6870f6: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6870fa: add ecx, eax
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 6870fc: lea edx, [ecx + edx*2]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6870ff: mov dword ptr [esp + 0x1c], edx
        pc = 0x687103; continue;
      case 0x687103:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687103: mov edi, dword ptr [esp + 0x10]
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 687107: cmp dword ptr [edi], 0
        if (!R.zf) { pc = 0x687282; continue; } // 68710a: jne 0x687282
        pc = 0x687110; continue;
      case 0x687110:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 687110: mov ebx, dword ptr [esp + 0x30]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 687114: cmp ebx, esi
        if (!R.cL) { pc = 0x687282; continue; } // 687116: jge 0x687282
        pc = 0x68711c; continue;
      case 0x68711c:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 68711c: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 687120: add edi, 4
        R.edx = (((R.eax + 0x3b) | 0)) | 0; // 687123: lea edx, [eax + 0x3b]
        pc = 0x687126; continue;
      case 0x687126:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 687126: cmp dword ptr [edi], 0
        if (!R.zf) { pc = 0x68715b; continue; } // 687129: jne 0x68715b
        pc = 0x68712b; continue;
      case 0x68712b:
        R.eax = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 68712b: mov eax, dword ptr [ebp + 0xb1]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 687131: mov ecx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 687135: mov ecx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 687138: mov ecx, dword ptr [ecx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 68713b: test ecx, ecx
        if (R.zf) { pc = 0x687282; continue; } // 68713d: je 0x687282
        pc = 0x687143; continue;
      case 0x687143:
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 687143: mov eax, dword ptr [eax + edx]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 687146: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 687149: test eax, eax
        if (R.zf) { pc = 0x687282; continue; } // 68714b: je 0x687282
        pc = 0x687151; continue;
      case 0x687151:
        R.sub(R.m.u32(((R.ecx + 0x48) | 0) >>> 0), (R.eax >>> 0), 32); // 687151: cmp dword ptr [ecx + 0x48], eax
        if (R.zf) { pc = 0x68716b; continue; } // 687154: je 0x68716b
        pc = 0x687156; continue;
      case 0x687156:
        R.sub(R.m.u32(((R.eax + 0x48) | 0) >>> 0), (R.ecx >>> 0), 32); // 687156: cmp dword ptr [eax + 0x48], ecx
        if (R.zf) { pc = 0x68716b; continue; } // 687159: je 0x68716b
        pc = 0x68715b; continue;
      case 0x68715b:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 68715b: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 68715c: add edi, 4
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 68715f: add edx, 0x3b
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 687162: cmp ebx, esi
        if (R.cL) { pc = 0x687126; continue; } // 687164: jl 0x687126
        pc = 0x687166; continue;
      case 0x687166:
        pc = 0x687282; continue; // 687166: jmp 0x687282
      case 0x68716b:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68716b: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 68716f: mov eax, dword ptr [esp + 0x38]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 687173: cmp ecx, eax
        if (R.cL) { pc = 0x6871df; continue; } // 687175: jl 0x6871df
        pc = 0x687177; continue;
      case 0x687177:
        R.edx = (((R.esp + 0x178) | 0)) | 0; // 687177: lea edx, [esp + 0x178]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 68717e: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 687182: push edx
        R.push((R.eax >>> 0)); // 687183: push eax
        R.push(0x0); // 687184: push 0
        R.push(0x0); // 687186: push 0
        R.push(0x9f15f4); // 687188: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68718d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687192: add esp, 0x14
        R.ecx = (((R.esp + 0x178) | 0)) | 0; // 687195: lea ecx, [esp + 0x178]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 68719c: lea edx, [esp + 0x78]
        R.push(0xfa3); // 6871a0: push 0xfa3
        R.push((R.ecx >>> 0)); // 6871a5: push ecx
        R.push((R.edx >>> 0)); // 6871a6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6871a7: call 0x90d130
        R.push((R.eax >>> 0)); // 6871ac: push eax
        R.push(0x9870e8); // 6871ad: push 0x9870e8
        R.push(0xae24d0); // 6871b2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6871b7: call 0x944c9f
        R.push(0x0); // 6871bc: push 0
        R.push(0xae24d0); // 6871be: push 0xae24d0
        R.push(0x9870e0); // 6871c3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6871c8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6871cd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6871d0: mov dword ptr [0xb67a34], 0
        pc = 0x687282; continue; // 6871da: jmp 0x687282
      case 0x6871df:
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 6871df: mov esi, dword ptr [ebp + 0xb1]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6871e5: mov edx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6871e9: mov edi, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6871ed: add esi, edx
        R.ecx = (0xe) | 0; // 6871ef: mov ecx, 0xe
        R.eax = (R.m.u32(((R.esp + 0x27c) | 0) >>> 0)) | 0; // 6871f4: mov eax, dword ptr [esp + 0x27c]
        R.str('rep movsd'); // 6871fb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (((R.ebx * 8) | 0)) | 0; // 6871fd: lea ecx, [ebx*8]
        R.str('movsw'); // 687204: movsw word ptr es:[edi], word ptr [esi]
        R.edx = R.eax < 0 ? -1 : 0; // 687206: cdq 
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 687207: sub ecx, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 687209: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 68720b: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((R.ebx + R.ecx * 4) | 0)) | 0; // 68720f: lea ecx, [ebx + ecx*4]
        R.str('movsb'); // 687212: movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 687213: sar eax, 1
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 687215: mov edi, dword ptr [esp + 0x18]
        R.esi = (((R.ebx + R.ecx * 2) | 0)) | 0; // 687219: lea esi, [ebx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 68721c: mov ecx, dword ptr [ebp + 0xb1]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 687222: add eax, edx
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 687224: add esi, ecx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 687226: add edi, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 687228: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68722f: sub ecx, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 687231: inc edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 687232: mov dword ptr [esp + 0x24], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 687236: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68723a: lea ecx, [eax + ecx*4]
        R.edx = (R.add((R.edx >>> 0), 0x3b, 32)) | 0; // 68723d: add edx, 0x3b
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 687240: mov dword ptr [esp + 0x1c], edx
        R.edi = (((R.edi + R.ecx * 2) | 0)) | 0; // 687244: lea edi, [edi + ecx*2]
        R.ecx = (0xe) | 0; // 687247: mov ecx, 0xe
        R.str('rep movsd'); // 68724c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 68724e: mov ecx, dword ptr [esp + 0x28]
        R.str('movsw'); // 687252: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 687254: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x1); // 687255: mov dword ptr [ecx + eax*4], 1
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 68725c: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 687260: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 687264: mov dword ptr [eax], 1
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 68726a: add eax, 4
        R.m.w32(((R.ecx + R.ebx * 4) | 0) >>> 0, 0x1); // 68726d: mov dword ptr [ecx + ebx*4], 1
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687274: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 687278: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 68727c: mov dword ptr [ecx], 1
        pc = 0x687282; continue;
      case 0x687282:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 687282: mov esi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 687286: mov eax, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 68728a: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), 0x3b, 32)) | 0; // 68728e: add esi, 0x3b
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 687291: mov dword ptr [esp + 0x20], esi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 687295: inc eax
        R.esi = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687296: movsx esi, word ptr [ebp + 0x3e]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 68729a: add edx, 4
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 68729d: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6872a1: mov dword ptr [esp + 0x10], edx
        R.edx = (((R.esi + -0x1) | 0)) | 0; // 6872a5: lea edx, [esi - 1]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6872a8: dec eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6872a9: cmp eax, edx
        if (R.cL) { pc = 0x687103; continue; } // 6872ab: jl 0x687103
        pc = 0x6872b1; continue;
      case 0x6872b1:
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6872b1: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6872b5: xor eax, eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6872b7: cmp ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6872b9: mov dword ptr [esp + 0x10], eax
        if (R.cLE) { pc = 0x687344; continue; } // 6872bd: jle 0x687344
        pc = 0x6872c3; continue;
      case 0x6872c3:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6872c3: mov ebx, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6872c7: mov dword ptr [esp + 0x1c], eax
        pc = 0x6872cb; continue;
      case 0x6872cb:
        R.sub(R.m.u32(((R.ebx) | 0) >>> 0), 0x0, 32); // 6872cb: cmp dword ptr [ebx], 0
        if (!R.zf) { pc = 0x687325; continue; } // 6872ce: jne 0x687325
        pc = 0x6872d0; continue;
      case 0x6872d0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6872d0: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6872d2: test ecx, ecx
        if (R.cLE) { pc = 0x687325; continue; } // 6872d4: jle 0x687325
        pc = 0x6872d6; continue;
      case 0x6872d6:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6872d6: mov edx, dword ptr [esp + 0x28]
        pc = 0x6872da; continue;
      case 0x6872da:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 6872da: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x6872e9; continue; } // 6872dd: je 0x6872e9
        pc = 0x6872df; continue;
      case 0x6872df:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6872df: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 6872e0: add edx, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6872e3: cmp eax, ecx
        if (R.cL) { pc = 0x6872da; continue; } // 6872e5: jl 0x6872da
        pc = 0x6872e7; continue;
      case 0x6872e7:
        pc = 0x687325; continue; // 6872e7: jmp 0x687325
      case 0x6872e9:
        R.esi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 6872e9: mov esi, dword ptr [ebp + 0xb1]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6872ef: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6872f3: lea ecx, [eax*8]
        R.esi = (R.add((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6872fa: add esi, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6872fc: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6872fe: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 687301: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 687305: add ecx, eax
        R.edi = (((R.ecx + R.edx * 2) | 0)) | 0; // 687307: lea edi, [ecx + edx*2]
        R.ecx = (0xe) | 0; // 68730a: mov ecx, 0xe
        R.str('rep movsd'); // 68730f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 687311: mov edx, dword ptr [esp + 0x28]
        R.str('movsw'); // 687315: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 687317: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, 0x1); // 687318: mov dword ptr [edx + eax*4], 1
        R.m.w32(((R.ebx) | 0) >>> 0, 0x1); // 68731f: mov dword ptr [ebx], 1
        pc = 0x687325; continue;
      case 0x687325:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687325: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 687329: mov edi, dword ptr [esp + 0x1c]
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 68732d: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 687331: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 687332: add edi, 0x3b
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 687335: add ebx, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 687338: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 68733a: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 68733e: mov dword ptr [esp + 0x1c], edi
        if (R.cL) { pc = 0x6872cb; continue; } // 687342: jl 0x6872cb
        pc = 0x687344; continue;
      case 0x687344:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 687344: xor edx, edx
        R.sub(R.m.u16(((R.ebp + 0x3e) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 687346: cmp word ptr [ebp + 0x3e], dx
        if (R.cLE) { pc = 0x687373; continue; } // 68734a: jle 0x687373
        pc = 0x68734c; continue;
      case 0x68734c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68734c: xor eax, eax
        pc = 0x68734e; continue;
      case 0x68734e:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68734e: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.ebp + 0xb1) | 0) >>> 0)) | 0; // 687352: mov edi, dword ptr [ebp + 0xb1]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 687358: add edi, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 68735a: inc edx
        R.esi = (((R.eax + R.ecx) | 0)) | 0; // 68735b: lea esi, [eax + ecx]
        R.ecx = (0xe) | 0; // 68735e: mov ecx, 0xe
        R.str('rep movsd'); // 687363: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 687365: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 687367: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.m.u16(((R.ebp + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687368: movsx ecx, word ptr [ebp + 0x3e]
        R.eax = (R.add((R.eax >>> 0), 0x3b, 32)) | 0; // 68736c: add eax, 0x3b
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 68736f: cmp edx, ecx
        if (R.cL) { pc = 0x68734e; continue; } // 687371: jl 0x68734e
        pc = 0x687373; continue;
      case 0x687373:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 687373: mov edx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 687377: push edx
        R.call(0x944c94, { n: 0, thisEcx: false, calleeClean: false }); // 687378: call 0x944c94
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 68737d: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 687381: push eax
        R.call(0x944c94, { n: 0, thisEcx: false, calleeClean: false }); // 687382: call 0x944c94
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 687387: mov ecx, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 68738b: push ecx
        R.call(0x944c94, { n: 3, thisEcx: false, calleeClean: false }); // 68738c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 687391: add esp, 0xc
        R.edi = (R.pop()) | 0; // 687394: pop edi
        R.esi = (R.pop()) | 0; // 687395: pop esi
        R.ebp = (R.pop()) | 0; // 687396: pop ebp
        R.ebx = (R.pop()) | 0; // 687397: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x268, 32)) | 0; // 687398: add esp, 0x268
        return R.ret(1); // 68739e: ret 4
      case 0x6873a1:
        R.edx = (((R.esp + 0x178) | 0)) | 0; // 6873a1: lea edx, [esp + 0x178]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 6873a8: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 6873ac: push edx
        R.push((R.eax >>> 0)); // 6873ad: push eax
        R.push((R.ecx >>> 0)); // 6873ae: push ecx
        R.push((R.ecx >>> 0)); // 6873af: push ecx
        R.push(0x9f15f4); // 6873b0: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6873b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6873ba: add esp, 0x14
        R.ecx = (((R.esp + 0x178) | 0)) | 0; // 6873bd: lea ecx, [esp + 0x178]
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 6873c4: lea edx, [esp + 0x78]
        R.push(0xed3); // 6873c8: push 0xed3
        R.push((R.ecx >>> 0)); // 6873cd: push ecx
        R.push((R.edx >>> 0)); // 6873ce: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6873cf: call 0x90d130
        R.push((R.eax >>> 0)); // 6873d4: push eax
        R.push(0x9870e8); // 6873d5: push 0x9870e8
        R.push(0xae24d0); // 6873da: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6873df: call 0x944c9f
        R.push(0x0); // 6873e4: push 0
        R.push(0xae24d0); // 6873e6: push 0xae24d0
        R.push(0x9870e0); // 6873eb: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 6873f0: call 0x5e8290
        R.push((R.esi >>> 0)); // 6873f5: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6873f6: mov dword ptr [0xb67a34], 0
        R.call(0x944c94, { n: 0, thisEcx: false, calleeClean: false }); // 687400: call 0x944c94
        R.push((R.ebx >>> 0)); // 687405: push ebx
        R.call(0x944c94, { n: 0, thisEcx: false, calleeClean: false }); // 687406: call 0x944c94
        R.push((R.edi >>> 0)); // 68740b: push edi
        R.call(0x944c94, { n: 12, thisEcx: false, calleeClean: false }); // 68740c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 687411: add esp, 0x30
        R.edi = (R.pop()) | 0; // 687414: pop edi
        R.esi = (R.pop()) | 0; // 687415: pop esi
        R.ebp = (R.pop()) | 0; // 687416: pop ebp
        R.ebx = (R.pop()) | 0; // 687417: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x268, 32)) | 0; // 687418: add esp, 0x268
        return R.ret(1); // 68741e: ret 4
      default: throw new Error(`f_686a70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
