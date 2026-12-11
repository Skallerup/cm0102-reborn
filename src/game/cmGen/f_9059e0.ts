// 0x9059e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5453f0=0t, 545880=0t, 90bde0=2, 90cba0=2, 945a09=1, 945a60=3, 945b00=2, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9059e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9059e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9059e0:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 9059e0: sub esp, 0x28
        R.eax = (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 9059e3: movsx eax, word ptr [esp + 0x30]
        R.push((R.esi >>> 0)); // 9059e8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9059e9: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9059eb: mov ecx, dword ptr [esp + 0x30]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 9059ef: lea eax, [eax + eax*2]
        R.push((R.edi >>> 0)); // 9059f2: push edi
        R.push(0x9899fc); // 9059f3: push 0x9899fc
        R.edx = (((R.ecx + R.eax * 4 + -0xc) | 0)) | 0; // 9059f8: lea edx, [ecx + eax*4 - 0xc]
        R.push(0xaa1a64); // 9059fc: push 0xaa1a64
        R.push(0x9b5348); // 905a01: push 0x9b5348
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 905a06: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 905a0a: mov dword ptr [esp + 0x20], edx
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 905a0e: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905a13: add esp, 8
        R.push((R.eax >>> 0)); // 905a16: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 905a17: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 905a1c: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905a1e: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 905a21: test edi, edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 905a23: mov dword ptr [esp + 8], edi
        if (R.zf) { pc = 0x905c4b; continue; } // 905a27: je 0x905c4b
        pc = 0x905a2d; continue;
      case 0x905a2d:
        R.push((R.ebx >>> 0)); // 905a2d: push ebx
        R.push((R.ebp >>> 0)); // 905a2e: push ebp
        R.push(0xde1f64); // 905a2f: push 0xde1f64
        R.push((R.edi >>> 0)); // 905a34: push edi
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905a35: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905a3a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905a3d: test eax, eax
        if (R.zf) { pc = 0x905c40; continue; } // 905a3f: je 0x905c40
        pc = 0x905a45; continue;
      case 0x905a45:
        R.sub(R.m.u8(((0xde1f64) | 0) >>> 0), 0x2a, 8); // 905a45: cmp byte ptr [0xde1f64], 0x2a
        if (!R.zf) { pc = 0x905c21; continue; } // 905a4c: jne 0x905c21
        pc = 0x905a52; continue;
      case 0x905a52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905a52: mov al, byte ptr [esi + 0x438]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 905a58: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 905a5a: test al, al
        if (R.cLE) { pc = 0x905ab1; continue; } // 905a5c: jle 0x905ab1
        pc = 0x905a5e; continue;
      case 0x905a5e:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905a5e: movsx eax, bl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 905a61: lea eax, [eax + eax*8]
        R.ecx = (R.m.u32(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0)) | 0; // 905a64: mov ecx, dword ptr [esi + eax*2 + 4]
        R.push((R.ecx >>> 0)); // 905a68: push ecx
        R.call(0x5453f0, { n: 0, thisEcx: true, calleeClean: false }); // 905a69: call 0x5453f0
        R.push((R.eax >>> 0)); // 905a6e: push eax
        R.push(0xde1f64); // 905a6f: push 0xde1f64
        R.call(0x945a60, { n: 3, thisEcx: false, calleeClean: false }); // 905a74: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 905a79: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905a7c: test eax, eax
        if (!R.zf) { pc = 0x905a9f; continue; } // 905a7e: jne 0x905a9f
        pc = 0x905a80; continue;
      case 0x905a80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905a80: mov al, byte ptr [esi + 0x438]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 905a86: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 905a88: cmp bl, al
        if (R.cL) { pc = 0x905a5e; continue; } // 905a8a: jl 0x905a5e
        pc = 0x905a8c; continue;
      case 0x905a8c:
        R.push(0xde1f64); // 905a8c: push 0xde1f64
        R.push((R.edi >>> 0)); // 905a91: push edi
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905a92: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905a97: add esp, 8
        pc = 0x905c21; continue; // 905a9a: jmp 0x905c21
      case 0x905a9f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905a9f: movsx eax, bl
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 905aa2: lea edx, [eax + eax*8]
        R.ebp = (R.m.u32(((R.esi + R.edx * 2 + 0x4) | 0) >>> 0)) | 0; // 905aa5: mov ebp, dword ptr [esi + edx*2 + 4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 905aa9: test ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 905aab: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x905ac4; continue; } // 905aaf: jne 0x905ac4
        pc = 0x905ab1; continue;
      case 0x905ab1:
        R.push(0xde1f64); // 905ab1: push 0xde1f64
        R.push((R.edi >>> 0)); // 905ab6: push edi
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905ab7: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905abc: add esp, 8
        pc = 0x905c21; continue; // 905abf: jmp 0x905c21
      case 0x905ac4:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 905ac4: mov eax, dword ptr [ebp]
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 905ac7: mov ebx, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 905acb: mov dword ptr [esp + 0x24], eax
        R.push(0x905ce0); // 905acf: push 0x905ce0
        R.eax = (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) << 16 >> 16)) | 0; // 905ad4: movsx eax, word ptr [esp + 0x44]
        R.push(0xc); // 905ad9: push 0xc
        R.push((R.eax >>> 0)); // 905adb: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 905adc: lea ecx, [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 905ae0: push ebx
        R.push((R.ecx >>> 0)); // 905ae1: push ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0xff); // 905ae2: mov byte ptr [esp + 0x3c], 0xff
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 905ae7: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 905aec: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905aef: test eax, eax
        if (!R.zf) { pc = 0x905b06; continue; } // 905af1: jne 0x905b06
        pc = 0x905af3; continue;
      case 0x905af3:
        R.push(0xde1f64); // 905af3: push 0xde1f64
        R.push((R.edi >>> 0)); // 905af8: push edi
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905af9: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905afe: add esp, 8
        pc = 0x905c21; continue; // 905b01: jmp 0x905c21
      case 0x905b06:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 905b06: cmp eax, ebx
        if (R.cBE) { pc = 0x905b6b; continue; } // 905b08: jbe 0x905b6b
        pc = 0x905b0a; continue;
      case 0x905b0a:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x29) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 905b0a: mov di, word ptr [esp + 0x29]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905b0f: mov bl, byte ptr [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 905b13: mov esi, dword ptr [esp + 0x24]
        pc = 0x905b17; continue;
      case 0x905b17:
        R.edx = (R.m.u32(((R.eax + -0x8) | 0) >>> 0)) | 0; // 905b17: mov edx, dword ptr [eax - 8]
        R.eax = (R.sub((R.eax >>> 0), 0xc, 32)) | 0; // 905b1a: sub eax, 0xc
        R.ecx = ((R.esi >>> 0)) | 0; // 905b1d: mov ecx, esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 905b1f: sub ecx, edx
        if (!R.zf) { pc = 0x905b50; continue; } // 905b21: jne 0x905b50
        pc = 0x905b23; continue;
      case 0x905b23:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 905b23: cmp bl, 0xff
        if (R.zf) { pc = 0x905b58; continue; } // 905b26: je 0x905b58
        pc = 0x905b28; continue;
      case 0x905b28:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905b28: mov dl, byte ptr [eax + 8]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 905b2b: cmp dl, 0xff
        if (R.zf) { pc = 0x905b58; continue; } // 905b2e: je 0x905b58
        pc = 0x905b30; continue;
      case 0x905b30:
        R.ecx = (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 905b30: movsx ecx, word ptr [eax + 9]
        R.ebp = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 905b34: movsx ebp, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 905b37: sub ecx, ebp
        if (!R.zf) { pc = 0x905b50; continue; } // 905b39: jne 0x905b50
        pc = 0x905b3b; continue;
      case 0x905b3b:
        R.ebp = (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 905b3b: movsx ebp, byte ptr [eax + 0xb]
        R.ecx = (((R.m.u8(((R.esp + 0x2b) | 0) >>> 0)) << 24 >> 24)) | 0; // 905b3f: movsx ecx, byte ptr [esp + 0x2b]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 905b44: sub ecx, ebp
        if (!R.zf) { pc = 0x905b50; continue; } // 905b46: jne 0x905b50
        pc = 0x905b48; continue;
      case 0x905b48:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905b48: movsx ecx, dl
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905b4b: movsx edx, bl
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 905b4e: sub ecx, edx
        pc = 0x905b50; continue;
      case 0x905b50:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 905b50: test ecx, ecx
        if (!R.zf) { pc = 0x905b60; continue; } // 905b52: jne 0x905b60
        pc = 0x905b54; continue;
      case 0x905b54:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905b54: mov ebp, dword ptr [esp + 0x14]
        pc = 0x905b58; continue;
      case 0x905b58:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 905b58: cmp eax, dword ptr [esp + 0x3c]
        if (!R.cBE) { pc = 0x905b17; continue; } // 905b5c: ja 0x905b17
        pc = 0x905b5e; continue;
      case 0x905b5e:
        pc = 0x905b67; continue; // 905b5e: jmp 0x905b67
      case 0x905b60:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905b60: mov ebp, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 905b64: add eax, 0xc
        pc = 0x905b67; continue;
      case 0x905b67:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 905b67: mov esi, dword ptr [esp + 0x18]
        pc = 0x905b6b; continue;
      case 0x905b6b:
        R.edi = ((R.eax >>> 0)) | 0; // 905b6b: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 905b6d: mov eax, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 905b71: push 0xde1f64
        R.push((R.eax >>> 0)); // 905b76: push eax
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905b77: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905b7c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905b7f: test eax, eax
        if (R.zf) { pc = 0x905c3c; continue; } // 905b81: je 0x905c3c
        pc = 0x905b87; continue;
      case 0x905b87:
        R.sub(R.m.u8(((0xde1f64) | 0) >>> 0), 0x2a, 8); // 905b87: cmp byte ptr [0xde1f64], 0x2a
        if (R.zf) { pc = 0x905c1d; continue; } // 905b8e: je 0x905c1d
        pc = 0x905b94; continue;
      case 0x905b94:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 905b94: mov ebx, dword ptr [esp + 0x1c]
        R.esi = ((R.edi >>> 0)) | 0; // 905b98: mov esi, edi
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 905b9a: cmp edi, ebx
        if (!R.cf) { pc = 0x905bfa; continue; } // 905b9c: jae 0x905bfa
        pc = 0x905b9e; continue;
      case 0x905b9e:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 905b9e: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 905ba0: push ecx
        R.call(0x545880, { n: 0, thisEcx: true, calleeClean: false }); // 905ba1: call 0x545880
        R.push((R.eax >>> 0)); // 905ba6: push eax
        R.push(0xde1f64); // 905ba7: push 0xde1f64
        R.call(0x945a60, { n: 3, thisEcx: false, calleeClean: false }); // 905bac: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 905bb1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905bb4: test eax, eax
        if (!R.zf) { pc = 0x905bc9; continue; } // 905bb6: jne 0x905bc9
        pc = 0x905bb8; continue;
      case 0x905bb8:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 905bb8: mov edx, dword ptr [esi + 0xc]
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 905bbb: add esi, 0xc
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 905bbe: cmp dword ptr [edx + 0x53], ebp
        if (!R.zf) { pc = 0x905bfa; continue; } // 905bc1: jne 0x905bfa
        pc = 0x905bc3; continue;
      case 0x905bc3:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 905bc3: cmp esi, ebx
        if (R.cf) { pc = 0x905b9e; continue; } // 905bc5: jb 0x905b9e
        pc = 0x905bc7; continue;
      case 0x905bc7:
        pc = 0x905bfa; continue; // 905bc7: jmp 0x905bfa
      case 0x905bc9:
        R.edx = ((R.edi >>> 0)) | 0; // 905bc9: mov edx, edi
        R.ebx = ((R.edi >>> 0)) | 0; // 905bcb: mov ebx, edi
        R.edi = (R.add((R.edi >>> 0), 0xc, 32)) | 0; // 905bcd: add edi, 0xc
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 905bd0: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 905bd2: mov ecx, dword ptr [edx + 4]
        R.edx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 905bd5: mov edx, dword ptr [edx + 8]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 905bd8: mov dword ptr [esp + 0x34], edx
        R.edx = ((R.esi >>> 0)) | 0; // 905bdc: mov edx, esi
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 905bde: mov ebp, dword ptr [edx]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ebp >>> 0)); // 905be0: mov dword ptr [ebx], ebp
        R.ebp = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 905be2: mov ebp, dword ptr [edx + 4]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 905be5: mov dword ptr [ebx + 4], ebp
        R.edx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 905be8: mov edx, dword ptr [edx + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 905beb: mov dword ptr [ebx + 8], edx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 905bee: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 905bf0: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 905bf4: mov dword ptr [esi + 4], ecx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 905bf7: mov dword ptr [esi + 8], eax
        pc = 0x905bfa; continue;
      case 0x905bfa:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 905bfa: mov ecx, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 905bfe: push 0xde1f64
        R.push((R.ecx >>> 0)); // 905c03: push ecx
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 905c04: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 905c09: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905c0c: test eax, eax
        if (R.zf) { pc = 0x905c3c; continue; } // 905c0e: je 0x905c3c
        pc = 0x905c10; continue;
      case 0x905c10:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905c10: mov ebp, dword ptr [esp + 0x14]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 905c14: mov esi, dword ptr [esp + 0x18]
        pc = 0x905b87; continue; // 905c18: jmp 0x905b87
      case 0x905c1d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 905c1d: mov edi, dword ptr [esp + 0x10]
        pc = 0x905c21; continue;
      case 0x905c21:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905c21: test eax, eax
        if (!R.zf) { pc = 0x905a45; continue; } // 905c23: jne 0x905a45
        pc = 0x905c29; continue;
      case 0x905c29:
        R.push((R.edi >>> 0)); // 905c29: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 905c2a: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 905c2f: add esp, 4
        R.ebp = (R.pop()) | 0; // 905c32: pop ebp
        R.ebx = (R.pop()) | 0; // 905c33: pop ebx
        R.edi = (R.pop()) | 0; // 905c34: pop edi
        R.esi = (R.pop()) | 0; // 905c35: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 905c36: add esp, 0x28
        return R.ret(2); // 905c39: ret 8
      case 0x905c3c:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 905c3c: mov edi, dword ptr [esp + 0x10]
        pc = 0x905c40; continue;
      case 0x905c40:
        R.push((R.edi >>> 0)); // 905c40: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 905c41: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 905c46: add esp, 4
        R.ebp = (R.pop()) | 0; // 905c49: pop ebp
        R.ebx = (R.pop()) | 0; // 905c4a: pop ebx
        pc = 0x905c4b; continue;
      case 0x905c4b:
        R.edi = (R.pop()) | 0; // 905c4b: pop edi
        R.esi = (R.pop()) | 0; // 905c4c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 905c4d: add esp, 0x28
        return R.ret(2); // 905c50: ret 8
      default: throw new Error(`f_9059e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
