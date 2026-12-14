// 0x585ab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e3e0=7tc, 585ab0=1tc, 5999a0=1tc, 5a0590=1tc, 5e8290=9, 6826d0=1tc, 684230=0t, 68b100=22tc, 7e9180=1tc, 9058b0=2tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=4t, 945333=4, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_585ab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x585ab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x585ab0:
        R.push(0xffffffff); // 585ab0: push -1
        R.push(0x958afe); // 585ab2: push 0x958afe
        R.eax = (0) | 0; // 585ab7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 585abd: push eax
        /* fs */ // 585abe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x43c, 32)) | 0; // 585ac5: sub esp, 0x43c
        R.push((R.ebx >>> 0)); // 585acb: push ebx
        R.push((R.ebp >>> 0)); // 585acc: push ebp
        R.push((R.esi >>> 0)); // 585acd: push esi
        R.push((R.edi >>> 0)); // 585ace: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 585acf: mov ebp, ecx
        R.push(0x7); // 585ad1: push 7
        R.push(0x10); // 585ad3: push 0x10
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 585ad5: mov dword ptr [esp + 0x44], ebp
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x4); // 585ad9: mov byte ptr [esp + 0x38], 4
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, 0x1); // 585ade: mov byte ptr [esp + 0x39], 1
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, 0x2); // 585ae3: mov byte ptr [esp + 0x3a], 2
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x0); // 585ae8: mov byte ptr [esp + 0x3b], 0
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x2); // 585aed: mov byte ptr [esp + 0x40], 2
        R.m.w8(((R.esp + 0x41) | 0) >>> 0, 0x0); // 585af2: mov byte ptr [esp + 0x41], 0
        R.m.w8(((R.esp + 0x42) | 0) >>> 0, 0x0); // 585af7: mov byte ptr [esp + 0x42], 0
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x0); // 585afc: mov byte ptr [esp + 0x43], 0
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 585b01: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 585b06: add esp, 8
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 585b09: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 585b0d: test eax, eax
        if (!R.zf) { pc = 0x585b45; continue; } // 585b0f: jne 0x585b45
        pc = 0x585b11; continue;
      case 0x585b11:
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 585b11: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 585b18: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 585b1c: push eax
        R.push((R.ecx >>> 0)); // 585b1d: push ecx
        R.push(0x0); // 585b1e: push 0
        R.push(0x0); // 585b20: push 0
        R.push(0x9c4900); // 585b22: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 585b27: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 585b2c: add esp, 0x14
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 585b2f: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 585b36: lea eax, [esp + 0x4c]
        R.push(0x61c); // 585b3a: push 0x61c
        R.push((R.edx >>> 0)); // 585b3f: push edx
        pc = 0x586217; continue; // 585b40: jmp 0x586217
      case 0x585b45:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585b45: mov esi, dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585b49: xor bl, bl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 585b4b: xor edi, edi
        pc = 0x585b4d; continue;
      case 0x585b4d:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 585b4d: mov ecx, dword ptr [ebp + 0xc]
        R.push(0x0); // 585b50: push 0
        R.ecx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 585b52: mov ecx, dword ptr [edi + ecx]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 585b55: call 0x6826d0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585b5a: mov edx, dword ptr [eax]
        R.push(0x1); // 585b5c: push 1
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 585b5e: mov dword ptr [esi], edx
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, 0x0); // 585b60: mov byte ptr [esi + 6], 0
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 585b64: mov byte ptr [esi + 5], bl
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 585b67: mov byte ptr [esi + 4], 0
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 585b6b: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 585b6e: add esi, 7
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 585b71: mov ecx, dword ptr [edi + eax]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 585b74: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585b79: mov ecx, dword ptr [eax]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 585b7b: add edi, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 585b7e: mov dword ptr [esi], ecx
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, 0x1); // 585b80: mov byte ptr [esi + 6], 1
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 585b84: mov byte ptr [esi + 5], bl
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 585b87: mov byte ptr [esi + 4], 0
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 585b8b: add esi, 7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585b8e: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x8, 8); // 585b90: cmp bl, 8
        if (R.cL) { pc = 0x585b4d; continue; } // 585b93: jl 0x585b4d
        pc = 0x585b95; continue;
      case 0x585b95:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585b95: mov ecx, dword ptr [esp + 0x18]
        R.esi = (0x10) | 0; // 585b99: mov esi, 0x10
        pc = 0x585b9e; continue;
      case 0x585b9e:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585b9e: mov eax, dword ptr [esp + 0x18]
        R.edx = (0x10) | 0; // 585ba2: mov edx, 0x10
        pc = 0x585ba7; continue;
      case 0x585ba7:
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585ba7: mov edi, dword ptr [ecx]
        R.ebx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585ba9: mov ebx, dword ptr [eax]
        R.edi = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 585bab: mov edi, dword ptr [edi + 0x53]
        R.sub((R.edi >>> 0), R.m.u32(((R.ebx + 0x53) | 0) >>> 0), 32); // 585bae: cmp edi, dword ptr [ebx + 0x53]
        if (!R.zf) { pc = 0x585bb6; continue; } // 585bb1: jne 0x585bb6
        pc = 0x585bb3; continue;
      case 0x585bb3:
        R.m.w8(((R.ecx + 0x4) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx + 0x4) | 0) >>> 0), 1, 8)); // 585bb3: inc byte ptr [ecx + 4]
        pc = 0x585bb6; continue;
      case 0x585bb6:
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 585bb6: add eax, 7
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 585bb9: dec edx
        if (!R.zf) { pc = 0x585ba7; continue; } // 585bba: jne 0x585ba7
        pc = 0x585bbc; continue;
      case 0x585bbc:
        R.ecx = (R.add((R.ecx >>> 0), 0x7, 32)) | 0; // 585bbc: add ecx, 7
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 585bbf: dec esi
        if (!R.zf) { pc = 0x585b9e; continue; } // 585bc0: jne 0x585b9e
        pc = 0x585bc2; continue;
      case 0x585bc2:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585bc2: mov esi, dword ptr [esp + 0x18]
        R.push(0x5871e0); // 585bc6: push 0x5871e0
        R.push(0x7); // 585bcb: push 7
        R.push(0x10); // 585bcd: push 0x10
        R.push((R.esi >>> 0)); // 585bcf: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 585bd0: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 585bd5: add esp, 0x10
        R.ebx = (0x10) | 0; // 585bd8: mov ebx, 0x10
        pc = 0x585bdd; continue;
      case 0x585bdd:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 585bdd: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 585bdf: mov ecx, dword ptr [0xae28f0]
        R.eax = (((R.m.u8(((R.ebp + 0x50) | 0) >>> 0)) << 24 >> 24)) | 0; // 585be5: movsx eax, byte ptr [ebp + 0x50]
        R.push((R.edx >>> 0)); // 585be9: push edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585bea: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 585bec: mov ecx, dword ptr [edx + eax*4]
        R.call(0x7e9180, { n: 1, thisEcx: true, calleeClean: true }); // 585bef: call 0x7e9180
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 585bf4: add esi, 7
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 585bf7: dec ebx
        if (!R.zf) { pc = 0x585bdd; continue; } // 585bf8: jne 0x585bdd
        pc = 0x585bfa; continue;
      case 0x585bfa:
        R.push(0x7); // 585bfa: push 7
        R.push(0x10); // 585bfc: push 0x10
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 585bfe: call 0x945501
        R.edi = ((R.eax >>> 0)) | 0; // 585c03: mov edi, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 585c05: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 585c07: add esp, 8
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 585c0a: cmp edi, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 585c0c: mov dword ptr [esp + 0x24], edi
        if (!R.zf) { pc = 0x585c42; continue; } // 585c10: jne 0x585c42
        pc = 0x585c12; continue;
      case 0x585c12:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 585c12: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 585c16: lea ecx, [esp + 0x14c]
        R.push((R.eax >>> 0)); // 585c1d: push eax
        R.push((R.ecx >>> 0)); // 585c1e: push ecx
        R.push((R.esi >>> 0)); // 585c1f: push esi
        R.push((R.esi >>> 0)); // 585c20: push esi
        R.push(0x9c4900); // 585c21: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 585c26: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 585c2b: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 585c2e: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 585c32: lea eax, [esp + 0x14c]
        R.push(0x649); // 585c39: push 0x649
        R.push((R.edx >>> 0)); // 585c3e: push edx
        R.push((R.eax >>> 0)); // 585c3f: push eax
        pc = 0x585c86; continue; // 585c40: jmp 0x585c86
      case 0x585c42:
        R.push(0x7); // 585c42: push 7
        R.push(0x10); // 585c44: push 0x10
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 585c46: call 0x945501
        R.ebp = ((R.eax >>> 0)) | 0; // 585c4b: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 585c4d: add esp, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 585c50: cmp ebp, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 585c52: mov dword ptr [esp + 0x40], ebp
        if (!R.zf) { pc = 0x585cb9; continue; } // 585c56: jne 0x585cb9
        pc = 0x585c58; continue;
      case 0x585c58:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 585c58: lea ecx, [esp + 0x4c]
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 585c5c: lea edx, [esp + 0x14c]
        R.push((R.ecx >>> 0)); // 585c63: push ecx
        R.push((R.edx >>> 0)); // 585c64: push edx
        R.push((R.esi >>> 0)); // 585c65: push esi
        R.push((R.esi >>> 0)); // 585c66: push esi
        R.push(0x9c4900); // 585c67: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 585c6c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 585c71: add esp, 0x14
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 585c74: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 585c78: lea ecx, [esp + 0x14c]
        R.push(0x651); // 585c7f: push 0x651
        R.push((R.eax >>> 0)); // 585c84: push eax
        R.push((R.ecx >>> 0)); // 585c85: push ecx
        pc = 0x585c86; continue;
      case 0x585c86:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 585c86: call 0x90d130
        R.push((R.eax >>> 0)); // 585c8b: push eax
        R.push(0x9870e8); // 585c8c: push 0x9870e8
        R.push(0xae24d0); // 585c91: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 585c96: call 0x944c9f
        R.push((R.esi >>> 0)); // 585c9b: push esi
        R.push(0xae24d0); // 585c9c: push 0xae24d0
        R.push(0x9870e0); // 585ca1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 585ca6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 585cab: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 585cae: mov dword ptr [0xb67a34], esi
        pc = 0x586314; continue; // 585cb4: jmp 0x586314
      case 0x585cb9:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585cb9: mov esi, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 585cbd: mov dword ptr [esp + 0x1c], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585cc5: xor bl, bl
        pc = 0x585cc7; continue;
      case 0x585cc7:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 585cc7: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x585daa; continue; } // 585cca: je 0x585daa
        pc = 0x585cd0; continue;
      case 0x585cd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585cd0: mov al, byte ptr [esi + 6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 585cd3: test al, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585cd5: movsx ecx, bl
        if (!R.zf) { pc = 0x585ce5; continue; } // 585cd8: jne 0x585ce5
        pc = 0x585cda; continue;
      case 0x585cda:
        R.edx = (((R.ecx * 8) | 0)) | 0; // 585cda: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 585ce1: sub edx, ecx
        pc = 0x585cf1; continue; // 585ce3: jmp 0x585cf1
      case 0x585ce5:
        R.eax = (((R.ecx + 0x1) | 0)) | 0; // 585ce5: lea eax, [ecx + 1]
        R.edx = (((R.eax * 8) | 0)) | 0; // 585ce8: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585cef: sub edx, eax
        pc = 0x585cf1; continue;
      case 0x585cf1:
        R.eax = ((R.esi >>> 0)) | 0; // 585cf1: mov eax, esi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 585cf3: add edx, edi
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585cf5: mov edi, dword ptr [eax]
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 585cf7: mov dword ptr [edx], edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585cf9: mov di, word ptr [eax + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 585cfd: mov word ptr [edx + 4], di
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 585d01: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585d05: mov al, byte ptr [eax + 6]
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585d08: mov byte ptr [edx + 6], al
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 585d0b: mov dword ptr [esi], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585d11: xor al, al
        pc = 0x585d13; continue;
      case 0x585d13:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585d13: movsx edx, al
        R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.edx >>> 0), 32); // 585d16: cmp dword ptr [esp + 0x1c], edx
        if (R.zf) { pc = 0x585d32; continue; } // 585d1a: je 0x585d32
        pc = 0x585d1c; continue;
      case 0x585d1c:
        R.ebp = (((R.edx * 8) | 0)) | 0; // 585d1c: lea ebp, [edx*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 585d23: sub ebp, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585d25: mov dl, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.edi + R.ebp + 0x5) | 0) >>> 0), 8); // 585d28: cmp dl, byte ptr [edi + ebp + 5]
        if (R.zf) { pc = 0x585d3a; continue; } // 585d2c: je 0x585d3a
        pc = 0x585d2e; continue;
      case 0x585d2e:
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 585d2e: mov ebp, dword ptr [esp + 0x40]
        pc = 0x585d32; continue;
      case 0x585d32:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585d32: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 585d34: cmp al, 0x10
        if (R.cL) { pc = 0x585d13; continue; } // 585d36: jl 0x585d13
        pc = 0x585d38; continue;
      case 0x585d38:
        pc = 0x585da6; continue; // 585d38: jmp 0x585da6
      case 0x585d3a:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 585d3a: mov ebp, dword ptr [esp + 0x24]
        R.edx = (((R.ecx * 8) | 0)) | 0; // 585d3e: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 585d45: sub edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 585d47: add edx, ebp
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585d49: movsx eax, al
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 585d4c: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x585d79; continue; } // 585d4f: je 0x585d79
        pc = 0x585d51; continue;
      case 0x585d51:
        R.edx = (((R.eax * 8) | 0)) | 0; // 585d51: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585d58: sub edx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 585d5a: inc ecx
        R.eax = (((R.edx + R.edi) | 0)) | 0; // 585d5b: lea eax, [edx + edi]
        R.edx = (((R.ecx * 8) | 0)) | 0; // 585d5e: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 585d65: sub edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 585d67: mov ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 585d69: add edx, ebp
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585d6b: mov edi, dword ptr [ecx]
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 585d6d: mov dword ptr [edx], edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585d6f: mov di, word ptr [ecx + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 585d73: mov word ptr [edx + 4], di
        pc = 0x585d93; continue; // 585d77: jmp 0x585d93
      case 0x585d79:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 585d79: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 585d80: sub ecx, eax
        R.eax = (((R.ecx + R.edi) | 0)) | 0; // 585d82: lea eax, [ecx + edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 585d85: mov ecx, eax
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 585d87: mov edi, dword ptr [ecx]
        R.m.w32(((R.edx) | 0) >>> 0, (R.edi >>> 0)); // 585d89: mov dword ptr [edx], edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585d8b: mov di, word ptr [ecx + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 585d8f: mov word ptr [edx + 4], di
        pc = 0x585d93; continue;
      case 0x585d93:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585d93: mov cl, byte ptr [ecx + 6]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 585d96: mov ebp, dword ptr [esp + 0x40]
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 585d9a: mov byte ptr [edx + 6], cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 585d9d: add bl, 2
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 585da0: mov dword ptr [eax], 0
        pc = 0x585da6; continue;
      case 0x585da6:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 585da6: mov edi, dword ptr [esp + 0x24]
        pc = 0x585daa; continue;
      case 0x585daa:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585daa: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.add((R.esi >>> 0), 0x7, 32)) | 0; // 585dae: add esi, 7
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585db1: inc eax
        R.sub((R.eax >>> 0), 0x10, 32); // 585db2: cmp eax, 0x10
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 585db5: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x585cc7; continue; } // 585db9: jl 0x585cc7
        pc = 0x585dbf; continue;
      case 0x585dbf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 585dbf: xor eax, eax
        pc = 0x585dc1; continue;
      case 0x585dc1:
        R.m.w8(((R.esp + R.eax + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585dc1: mov byte ptr [esp + eax + 0x34], al
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 585dc5: inc eax
        R.sub((R.eax >>> 0), 0x4, 32); // 585dc6: cmp eax, 4
        if (R.cL) { pc = 0x585dc1; continue; } // 585dc9: jl 0x585dc1
        pc = 0x585dcb; continue;
      case 0x585dcb:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 585dcb: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x10); // 585dcf: mov dword ptr [esp + 0x28], 0x10
        pc = 0x585dd7; continue;
      case 0x585dd7:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585dd7: mov edx, dword ptr [esp + 0x20]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x4); // 585ddb: mov byte ptr [esp + 0x15], 4
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0xff); // 585de0: mov byte ptr [esp + 0x16], 0xff
        R.esi = (0x5) | 0; // 585de5: mov esi, 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585dea: mov bl, byte ptr [edx + 6]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585ded: neg bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 585def: sbb bl, bl
        R.ebx = (R.logic((R.ebx >>> 0) & 0x2, 32)) | 0; // 585df1: and ebx, 2
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 585df4: mov al, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 585df6: mov byte ptr [esp + 0x13], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 585dfa: add al, 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585dfc: mov byte ptr [esp + 0x17], al
        pc = 0x585e00; continue;
      case 0x585e00:
        R.push(0x4); // 585e00: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 585e02: call 0x90cfc0
        R.push(0x4); // 585e07: push 4
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585e09: mov byte ptr [esp + 0x1c], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 585e0d: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 585e12: movsx ecx, byte ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e17: mov dl, byte ptr [esp + ecx + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 585e1b: add esp, 8
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585e1e: movsx eax, al
        R.ecx = (((R.esp + R.ecx + 0x34) | 0)) | 0; // 585e21: lea ecx, [esp + ecx + 0x34]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 585e25: mov byte ptr [esp + 0x14], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e29: mov dl, byte ptr [esp + eax + 0x34]
        R.eax = (((R.esp + R.eax + 0x34) | 0)) | 0; // 585e2d: lea eax, [esp + eax + 0x34]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 585e31: mov byte ptr [ecx], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e33: mov cl, byte ptr [esp + 0x14]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 585e37: dec esi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 585e38: mov byte ptr [eax], cl
        if (!R.zf) { pc = 0x585e00; continue; } // 585e3a: jne 0x585e00
        pc = 0x585e3c; continue;
      case 0x585e3c:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 585e3c: lea edx, [esp + 0x34]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x4); // 585e40: mov dword ptr [esp + 0x2c], 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 585e48: mov dword ptr [esp + 0x1c], edx
        pc = 0x585e4c; continue;
      case 0x585e4c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585e4c: mov eax, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585e50: xor dl, dl
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 585e52: xor edi, edi
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 585e54: mov byte ptr [esp + 0x14], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e58: mov al, byte ptr [eax]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585e5a: movsx ecx, al
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 585e5d: shl ecx, 2
        pc = 0x585e60; continue;
      case 0x585e60:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585e60: movsx eax, dl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585e63: add eax, ecx
        R.esi = (((R.eax * 8) | 0)) | 0; // 585e65: lea esi, [eax*8]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 585e6c: sub esi, eax
        R.eax = (((R.esi + R.ebp) | 0)) | 0; // 585e6e: lea eax, [esi + ebp]
        R.esi = (R.m.u32(((R.esi + R.ebp) | 0) >>> 0)) | 0; // 585e71: mov esi, dword ptr [esi + ebp]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 585e74: test esi, esi
        if (R.zf) { pc = 0x585e9e; continue; } // 585e76: je 0x585e9e
        pc = 0x585e78; continue;
      case 0x585e78:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e78: mov bl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e7c: mov al, byte ptr [eax + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585e7f: inc bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 585e81: mov byte ptr [esp + 0x14], bl
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585e85: mov ebx, dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.ebx + 0x5) | 0) >>> 0), 8); // 585e89: cmp al, byte ptr [ebx + 5]
        if (R.zf) { pc = 0x585ea7; continue; } // 585e8c: je 0x585ea7
        pc = 0x585e8e; continue;
      case 0x585e8e:
        R.esi = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 585e8e: mov esi, dword ptr [esi + 0x53]
        R.eax = ((R.ebx >>> 0)) | 0; // 585e91: mov eax, ebx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585e93: mov eax, dword ptr [eax]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0x53) | 0) >>> 0), 32); // 585e95: cmp esi, dword ptr [eax + 0x53]
        if (R.zf) { pc = 0x585ea7; continue; } // 585e98: je 0x585ea7
        pc = 0x585e9a; continue;
      case 0x585e9a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585e9a: mov bl, byte ptr [esp + 0x13]
        pc = 0x585e9e; continue;
      case 0x585e9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585e9e: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 585ea0: cmp dl, 4
        if (R.cL) { pc = 0x585e60; continue; } // 585ea3: jl 0x585e60
        pc = 0x585ea5; continue;
      case 0x585ea5:
        pc = 0x585eb0; continue; // 585ea5: jmp 0x585eb0
      case 0x585ea7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585ea7: mov bl, byte ptr [esp + 0x13]
        R.edi = (0x1) | 0; // 585eab: mov edi, 1
        pc = 0x585eb0; continue;
      case 0x585eb0:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585eb0: movsx eax, bl
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585eb3: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 585eb5: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585ebc: sub edx, eax
        R.sub(R.m.u32(((R.edx + R.ebp) | 0) >>> 0), 0x0, 32); // 585ebe: cmp dword ptr [edx + ebp], 0
        if (R.zf) { pc = 0x585edc; continue; } // 585ec2: je 0x585edc
        pc = 0x585ec4; continue;
      case 0x585ec4:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 585ec4: movsx eax, byte ptr [esp + 0x17]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585ec9: add eax, ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 585ecb: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 585ed2: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.ebp + -0x7) | 0) >>> 0)) | 0; // 585ed4: mov eax, dword ptr [ecx + ebp - 7]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 585ed8: test eax, eax
        if (!R.zf) { pc = 0x585efa; continue; } // 585eda: jne 0x585efa
        pc = 0x585edc; continue;
      case 0x585edc:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 585edc: test edi, edi
        if (!R.zf) { pc = 0x585efa; continue; } // 585ede: jne 0x585efa
        pc = 0x585ee0; continue;
      case 0x585ee0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585ee0: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585ee4: mov cl, byte ptr [esp + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 585ee8: cmp al, cl
        if (!R.cL) { pc = 0x585efa; continue; } // 585eea: jge 0x585efa
        pc = 0x585eec; continue;
      case 0x585eec:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585eec: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585ef0: mov byte ptr [esp + 0x15], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585ef4: mov al, byte ptr [edx]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585ef6: mov byte ptr [esp + 0x16], al
        pc = 0x585efa; continue;
      case 0x585efa:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 585efa: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 585efe: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 585f02: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 585f03: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 585f04: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 585f08: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 0x585e4c; continue; } // 585f0c: jne 0x585e4c
        pc = 0x585f12; continue;
      case 0x585f12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585f12: mov al, byte ptr [esp + 0x16]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 585f16: cmp al, 0xff
        if (R.zf) { pc = 0x585f84; continue; } // 585f18: je 0x585f84
        pc = 0x585f1a; continue;
      case 0x585f1a:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585f1a: movsx ecx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585f1d: movsx eax, bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 585f20: shl ecx, 2
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585f23: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 585f25: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 585f2c: sub edx, eax
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 585f2e: lea eax, [edx + ebp]
        R.edx = (R.m.u32(((R.edx + R.ebp) | 0) >>> 0)) | 0; // 585f31: mov edx, dword ptr [edx + ebp]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 585f34: test edx, edx
        if (!R.zf) { pc = 0x585f52; continue; } // 585f36: jne 0x585f52
        pc = 0x585f38; continue;
      case 0x585f38:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585f38: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.ecx >>> 0)) | 0; // 585f3c: mov edx, ecx
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 585f3e: mov esi, dword ptr [edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 585f40: mov dword ptr [eax], esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585f42: mov si, word ptr [edx + 4]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 585f46: mov word ptr [eax + 4], si
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585f4a: mov dl, byte ptr [edx + 6]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 585f4d: mov byte ptr [eax + 6], dl
        pc = 0x585f7e; continue; // 585f50: jmp 0x585f7e
      case 0x585f52:
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 585f52: movsx eax, byte ptr [esp + 0x17]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 585f57: add eax, ecx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 585f59: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 585f60: sub ecx, eax
        R.edx = (((R.ecx + R.ebp + -0x7) | 0)) | 0; // 585f62: lea edx, [ecx + ebp - 7]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585f66: mov ecx, dword ptr [esp + 0x20]
        R.eax = ((R.ecx >>> 0)) | 0; // 585f6a: mov eax, ecx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585f6c: mov esi, dword ptr [eax]
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 585f6e: mov dword ptr [edx], esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585f70: mov si, word ptr [eax + 4]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 585f74: mov word ptr [edx + 4], si
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585f78: mov al, byte ptr [eax + 6]
        R.m.w8(((R.edx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585f7b: mov byte ptr [edx + 6], al
        pc = 0x585f7e; continue;
      case 0x585f7e:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 585f7e: mov dword ptr [ecx], 0
        pc = 0x585f84; continue;
      case 0x585f84:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 585f84: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 585f88: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0x7, 32)) | 0; // 585f8c: add ecx, 7
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 585f8f: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 585f90: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 585f94: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x585dd7; continue; } // 585f98: jne 0x585dd7
        pc = 0x585f9e; continue;
      case 0x585f9e:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 585f9e: mov edx, dword ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x45c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585fa2: mov bl, byte ptr [esp + 0x45c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 585fa9: xor esi, esi
        pc = 0x585fab; continue;
      case 0x585fab:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), 0x0, 32); // 585fab: cmp dword ptr [edx], 0
        if (R.zf) { pc = 0x585ff8; continue; } // 585fae: je 0x585ff8
        pc = 0x585fb0; continue;
      case 0x585fb0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 585fb0: cmp bl, 0x14
        if (R.cL) { pc = 0x586124; continue; } // 585fb3: jl 0x586124
        pc = 0x585fb9; continue;
      case 0x585fb9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 585fb9: xor cl, cl
        pc = 0x585fbb; continue;
      case 0x585fbb:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585fbb: movsx eax, cl
        R.edi = (((R.eax * 8) | 0)) | 0; // 585fbe: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 585fc5: sub edi, eax
        R.sub(R.m.u32(((R.edi + R.ebp) | 0) >>> 0), 0x0, 32); // 585fc7: cmp dword ptr [edi + ebp], 0
        if (R.zf) { pc = 0x585fd6; continue; } // 585fcb: je 0x585fd6
        pc = 0x585fcd; continue;
      case 0x585fcd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 585fcd: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 585fcf: cmp cl, 0x10
        if (R.cL) { pc = 0x585fbb; continue; } // 585fd2: jl 0x585fbb
        pc = 0x585fd4; continue;
      case 0x585fd4:
        pc = 0x585ff8; continue; // 585fd4: jmp 0x585ff8
      case 0x585fd6:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 585fd6: movsx eax, cl
        R.ecx = (((R.eax * 8) | 0)) | 0; // 585fd9: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 585fe0: sub ecx, eax
        R.eax = ((R.edx >>> 0)) | 0; // 585fe2: mov eax, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 585fe4: add ecx, ebp
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 585fe6: mov edi, dword ptr [eax]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 585fe8: mov dword ptr [ecx], edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 585fea: mov di, word ptr [eax + 4]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 585fee: mov word ptr [ecx + 4], di
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 585ff2: mov al, byte ptr [eax + 6]
        R.m.w8(((R.ecx + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 585ff5: mov byte ptr [ecx + 6], al
        pc = 0x585ff8; continue;
      case 0x585ff8:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 585ff8: inc esi
        R.edx = (R.add((R.edx >>> 0), 0x7, 32)) | 0; // 585ff9: add edx, 7
        R.sub((R.esi >>> 0), 0x10, 32); // 585ffc: cmp esi, 0x10
        if (R.cL) { pc = 0x585fab; continue; } // 585fff: jl 0x585fab
        pc = 0x586001; continue;
      case 0x586001:
        R.push(0x40); // 586001: push 0x40
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 586003: call 0x944e46
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 586008: mov dword ptr [esp + 0x30], eax
        R.ecx = ((R.eax >>> 0)) | 0; // 58600c: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58600e: add esp, 4
        R.eax = ((R.ebp >>> 0)) | 0; // 586011: mov eax, ebp
        R.edx = (0x10) | 0; // 586013: mov edx, 0x10
        pc = 0x586018; continue;
      case 0x586018:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 586018: mov esi, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x7, 32)) | 0; // 58601a: add eax, 7
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 58601d: mov dword ptr [ecx], esi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 58601f: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 586022: dec edx
        if (!R.zf) { pc = 0x586018; continue; } // 586023: jne 0x586018
        pc = 0x586025; continue;
      case 0x586025:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 586025: mov ebp, dword ptr [esp + 0x3c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 586029: mov byte ptr [esp + 0x13], 0
        pc = 0x58602e; continue;
      case 0x58602e:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 58602e: movsx eax, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 586033: mov edx, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 586037: mov dword ptr [esp + 0x28], eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 58603b: lea ecx, [eax*8]
        R.ebx = (0x4) | 0; // 586042: mov ebx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 586047: sub ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 586049: lea edi, [edx + ecx*4]
        pc = 0x58604c; continue;
      case 0x58604c:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58604c: mov esi, dword ptr [edi]
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 58604e: mov ecx, dword ptr [0xde1f58]
        R.push(0x1); // 586054: push 1
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 586056: mov eax, dword ptr [esi + 0x53]
        R.push((R.eax >>> 0)); // 586059: push eax
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 58605a: call 0x9058b0
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 58605f: mov ecx, dword ptr [0xae2a38]
        R.push(0x124f80); // 586065: push 0x124f80
        R.push((R.esi >>> 0)); // 58606a: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 58606b: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 586070: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 586072: call 0x5999a0
        R.push(0xfffffffe); // 586077: push -2
        R.push(0x0); // 586079: push 0
        R.push(0x44a); // 58607b: push 0x44a
        R.push(0xffffffff); // 586080: push -1
        R.push(0x0); // 586082: push 0
        R.push(0x124f80); // 586084: push 0x124f80
        R.push((R.esi >>> 0)); // 586089: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 58608a: mov ecx, ebp
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 58608c: call 0x48e3e0
        R.edi = (R.add((R.edi >>> 0), 0x7, 32)) | 0; // 586091: add edi, 7
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 586094: dec ebx
        if (!R.zf) { pc = 0x58604c; continue; } // 586095: jne 0x58604c
        pc = 0x586097; continue;
      case 0x586097:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586097: mov bl, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58609b: mov edx, dword ptr [ebp]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 58609e: lea eax, [esp + 0x44]
        R.push(0x0); // 5860a2: push 0
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 5860a4: lea ecx, [esp + 0x4c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x8, 8)) & 0xff) << 0)) | 0; // 5860a8: add bl, 8
        R.push((R.eax >>> 0)); // 5860ab: push eax
        R.push((R.ecx >>> 0)); // 5860ac: push ecx
        R.push((R.ebx >>> 0)); // 5860ad: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5860ae: mov ecx, ebp
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 5860b0: call dword ptr [edx + 0x3c]
        R.push(0xee); // 5860b3: push 0xee
        R.esi = ((R.eax >>> 0)) | 0; // 5860b8: mov esi, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5860ba: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5860bf: add esp, 4
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5860c2: mov dword ptr [esp + 0x34], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5860c6: test eax, eax
        R.m.w32(((R.esp + 0x454) | 0) >>> 0, 0x0); // 5860c8: mov dword ptr [esp + 0x454], 0
        if (R.zf) { pc = 0x586152; continue; } // 5860d3: je 0x586152
        pc = 0x5860d5; continue;
      case 0x5860d5:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5860d5: mov edx, dword ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5860d9: mov cx, word ptr [ebp + 0x40]
        R.push(0x2); // 5860dd: push 2
        R.push(0x0); // 5860df: push 0
        R.push(0xffffffff); // 5860e1: push -1
        R.push(0x8); // 5860e3: push 8
        R.push(0x0); // 5860e5: push 0
        R.push(0x2); // 5860e7: push 2
        R.push(0xf); // 5860e9: push 0xf
        R.push((R.edx >>> 0)); // 5860eb: push edx
        R.push((R.ebx >>> 0)); // 5860ec: push ebx
        R.push((R.ecx >>> 0)); // 5860ed: push ecx
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 5860ee: lea edx, [esp + 0x60]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 5860f2: lea ecx, [esp + 0x58]
        R.push((R.edx >>> 0)); // 5860f6: push edx
        R.edx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5860f7: mov edx, dword ptr [esp + 0x74]
        R.ebx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5860fb: mov ebx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 5860ff: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 586100: mov ecx, dword ptr [ebp + 4]
        R.push(0x8); // 586103: push 8
        R.push(0x1); // 586105: push 1
        R.push(0x3); // 586107: push 3
        R.push((R.edx >>> 0)); // 586109: push edx
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 58610a: mov edx, dword ptr [esp + 0x68]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 58610e: shl edx, 4
        R.push((R.esi >>> 0)); // 586111: push esi
        R.push((R.ecx >>> 0)); // 586112: push ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 586113: add edx, ebx
        R.push(0x2); // 586115: push 2
        R.push((R.edx >>> 0)); // 586117: push edx
        R.push(0x4); // 586118: push 4
        R.push((R.ebp >>> 0)); // 58611a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 58611b: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 58611d: call 0x68b100
        pc = 0x586154; continue; // 586122: jmp 0x586154
      case 0x586124:
        R.push((R.ebp >>> 0)); // 586124: push ebp
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 586125: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 58612a: mov ecx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 58612e: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 58612f: call 0x9452ca
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 586134: mov edx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 586138: push edx
        R.call(0x9452ca, { n: 3, thisEcx: true, calleeClean: false }); // 586139: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 58613e: mov ecx, dword ptr [esp + 0x48]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 586142: add esp, 0xc
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 586145: inc bl
        R.push((R.ebx >>> 0)); // 586147: push ebx
        R.call(0x585ab0, { n: 1, thisEcx: true, calleeClean: true }); // 586148: call 0x585ab0
        pc = 0x586314; continue; // 58614d: jmp 0x586314
      case 0x586152:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 586152: xor eax, eax
        pc = 0x586154; continue;
      case 0x586154:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 586154: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 586158: mov edx, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x454) | 0) >>> 0, 0xffffffff); // 58615b: mov dword ptr [esp + 0x454], 0xffffffff
        R.edi = (((R.ecx + 0x8) | 0)) | 0; // 586166: lea edi, [ecx + 8]
        R.m.w32(((R.edx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 586169: mov dword ptr [edx + edi*4], eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 58616c: mov eax, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0), 0x0, 32); // 58616f: cmp dword ptr [eax + edi*4], 0
        if (R.zf) { pc = 0x586250; continue; } // 586173: je 0x586250
        pc = 0x586179; continue;
      case 0x586179:
        R.push((R.esi >>> 0)); // 586179: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58617a: call 0x9452ca
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 58617f: mov ecx, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 586182: mov dword ptr [ebp + 0x30], edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 586185: add esp, 4
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 586188: mov ecx, dword ptr [ecx + edi*4]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 58618b: call 0x684230
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 586190: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 586194: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 586196: cmp al, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 586198: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x58602e; continue; } // 58619c: jl 0x58602e
        pc = 0x5861a2; continue;
      case 0x5861a2:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5861a2: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 5861a6: push eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5861a7: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5861ac: mov ecx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 5861b0: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5861b1: call 0x9452ca
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5861b6: mov edx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 5861ba: push edx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 5861bb: call 0x9452ca
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5861c0: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 5861c4: push eax
        R.call(0x9452ca, { n: 4, thisEcx: true, calleeClean: false }); // 5861c5: call 0x9452ca
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5861ca: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 5861d0: mov edx, dword ptr [0x9cf6f0]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5861d6: add esp, 0x10
        R.edi = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 5861d9: mov edi, dword ptr [ecx + edx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5861dc: test edi, edi
        if (!R.zf) { pc = 0x586282; continue; } // 5861de: jne 0x586282
        pc = 0x5861e4; continue;
      case 0x5861e4:
        R.eax = (((R.esp + 0x24c) | 0)) | 0; // 5861e4: lea eax, [esp + 0x24c]
        R.ecx = (((R.esp + 0x34c) | 0)) | 0; // 5861eb: lea ecx, [esp + 0x34c]
        R.push((R.eax >>> 0)); // 5861f2: push eax
        R.push((R.ecx >>> 0)); // 5861f3: push ecx
        R.push((R.edi >>> 0)); // 5861f4: push edi
        R.push((R.edi >>> 0)); // 5861f5: push edi
        R.push(0x9c4900); // 5861f6: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5861fb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 586200: add esp, 0x14
        R.edx = (((R.esp + 0x24c) | 0)) | 0; // 586203: lea edx, [esp + 0x24c]
        R.eax = (((R.esp + 0x34c) | 0)) | 0; // 58620a: lea eax, [esp + 0x34c]
        R.push(0x729); // 586211: push 0x729
        R.push((R.edx >>> 0)); // 586216: push edx
        pc = 0x586217; continue;
      case 0x586217:
        R.push((R.eax >>> 0)); // 586217: push eax
        pc = 0x586218; continue;
      case 0x586218:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 586218: call 0x90d130
        R.push((R.eax >>> 0)); // 58621d: push eax
        R.push(0x9870e8); // 58621e: push 0x9870e8
        R.push(0xae24d0); // 586223: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 586228: call 0x944c9f
        R.push(0x0); // 58622d: push 0
        R.push(0xae24d0); // 58622f: push 0xae24d0
        R.push(0x9870e0); // 586234: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 586239: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58623e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 586241: mov dword ptr [0xb67a34], 0
        pc = 0x586314; continue; // 58624b: jmp 0x586314
      case 0x586250:
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 586250: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 586254: lea eax, [esp + 0x14c]
        R.push((R.edx >>> 0)); // 58625b: push edx
        R.push((R.eax >>> 0)); // 58625c: push eax
        R.push(0x0); // 58625d: push 0
        R.push(0x0); // 58625f: push 0
        R.push(0x9c4900); // 586261: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 586266: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58626b: add esp, 0x14
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 58626e: lea ecx, [esp + 0x4c]
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 586272: lea edx, [esp + 0x14c]
        R.push(0x715); // 586279: push 0x715
        R.push((R.ecx >>> 0)); // 58627e: push ecx
        R.push((R.edx >>> 0)); // 58627f: push edx
        pc = 0x586218; continue; // 586280: jmp 0x586218
      case 0x586282:
        R.eax = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 586282: movsx eax, word ptr [edi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 586286: dec eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 586287: xor ebp, ebp
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 586289: lea ebx, [eax + eax*2]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 58628c: shl ebx, 1
        pc = 0x58628e; continue;
      case 0x58628e:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 58628e: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 586292: mov eax, dword ptr [edi + 0xa7]
        R.esi = ((R.ebx >>> 0)) | 0; // 586298: mov esi, ebx
        R.push(0x2); // 58629a: push 2
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 58629c: mov edx, dword ptr [ecx + 0xc]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 58629f: add esi, eax
        R.ebx = (R.sub((R.ebx >>> 0), 0x6, 32)) | 0; // 5862a1: sub ebx, 6
        R.ecx = (R.m.u32(((R.edx + R.ebp) | 0) >>> 0)) | 0; // 5862a4: mov ecx, dword ptr [edx + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5862a7: call 0x6826d0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5862ac: mov eax, dword ptr [eax]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5862ae: mov byte ptr [esi + 4], 0
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5862b2: mov dword ptr [esi], eax
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, 0x0); // 5862b4: mov byte ptr [esi + 5], 0
        R.eax = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 5862b8: movsx eax, word ptr [edi + 0x36]
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5862bc: mov edx, dword ptr [edi + 0x14]
        R.push(0x3); // 5862bf: push 3
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5862c1: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5862c4: mov eax, dword ptr [esi]
        R.m.w32(((R.edx + R.ecx * 2) | 0) >>> 0, (R.eax >>> 0)); // 5862c6: mov dword ptr [edx + ecx*2], eax
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5862c9: mov edx, dword ptr [edi + 0x14]
        R.eax = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 5862cc: movsx eax, word ptr [edi + 0x36]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5862d0: lea ecx, [eax + eax*2]
        R.m.w8(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0, 0x5); // 5862d3: mov byte ptr [edx + ecx*2 + 4], 5
        R.m.w16(((R.edi + 0x36) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x36) | 0) >>> 0), 1, 16)); // 5862d8: inc word ptr [edi + 0x36]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5862dc: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 5862de: mov ecx, dword ptr [0x9cf6f0]
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5862e4: mov edx, dword ptr [esp + 0x40]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.ecx >>> 0)); // 5862e8: mov dword ptr [eax + 0x1db], ecx
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 5862ee: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.ebp) | 0) >>> 0)) | 0; // 5862f1: mov ecx, dword ptr [eax + ebp]
        R.call(0x6826d0, { n: 1, thisEcx: true, calleeClean: true }); // 5862f4: call 0x6826d0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5862f9: mov ecx, dword ptr [eax]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5862fb: add ebp, 4
        R.sub((R.ebp >>> 0), 0x20, 32); // 5862fe: cmp ebp, 0x20
        R.m.w32(((R.ecx + 0x1db) | 0) >>> 0, 0xffffffff); // 586301: mov dword ptr [ecx + 0x1db], 0xffffffff
        if (R.cL) { pc = 0x58628e; continue; } // 58630b: jl 0x58628e
        pc = 0x58630d; continue;
      case 0x58630d:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58630d: mov edx, dword ptr [edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 58630f: mov ecx, edi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 586311: call dword ptr [edx + 0x5c]
        pc = 0x586314; continue;
      case 0x586314:
        R.ecx = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 586314: mov ecx, dword ptr [esp + 0x44c]
        R.edi = (R.pop()) | 0; // 58631b: pop edi
        R.esi = (R.pop()) | 0; // 58631c: pop esi
        R.ebp = (R.pop()) | 0; // 58631d: pop ebp
        R.ebx = (R.pop()) | 0; // 58631e: pop ebx
        /* fs */ // 58631f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x448, 32)) | 0; // 586326: add esp, 0x448
        return R.ret(1); // 58632c: ret 4
      default: throw new Error(`f_585ab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
