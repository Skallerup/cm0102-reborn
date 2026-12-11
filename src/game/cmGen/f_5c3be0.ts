// 0x5c3be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a3f0=0t, 54c5b0=2tc, 54c8e0=2tc, 5c5310=1tc, 5c6e00=10tc, 5e8290=9, 66f4e0=2, 68d020=0t, 68d0d0=2tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c3be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c3be0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c3be0:
        R.push(0xffffffff); // 5c3be0: push -1
        R.push(0x959f5f); // 5c3be2: push 0x959f5f
        R.eax = (0) | 0; // 5c3be7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c3bed: push eax
        /* fs */ // 5c3bee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x240, 32)) | 0; // 5c3bf5: sub esp, 0x240
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3bfb: mov al, byte ptr [esp + 0x254]
        R.push((R.ebx >>> 0)); // 5c3c02: push ebx
        R.push((R.ebp >>> 0)); // 5c3c03: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 5c3c04: mov ebx, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5c3c06: xor ebp, ebp
        R.push((R.esi >>> 0)); // 5c3c08: push esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c3c09: test al, al
        R.push((R.edi >>> 0)); // 5c3c0b: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5c3c0c: mov dword ptr [esp + 0x20], ebx
        R.esi = (0x16d) | 0; // 5c3c10: mov esi, 0x16d
        if (R.cLE) { pc = 0x5c3c45; continue; } // 5c3c15: jle 0x5c3c45
        pc = 0x5c3c17; continue;
      case 0x5c3c17:
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5c3c17: mov edx, dword ptr [esp + 0x260]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3c1e: movsx edi, al
        pc = 0x5c3c21; continue;
      case 0x5c3c21:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c3c21: mov ecx, dword ptr [edx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3c23: mov ax, word ptr [ecx + 0xe]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5c3c27: cmp ax, 0xffff
        if (R.zf) { pc = 0x5c3c3f; continue; } // 5c3c2b: je 0x5c3c3f
        pc = 0x5c3c2d; continue;
      case 0x5c3c2d:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5c3c2d: cmp ax, bp
        if (R.cLE) { pc = 0x5c3c34; continue; } // 5c3c30: jle 0x5c3c34
        pc = 0x5c3c32; continue;
      case 0x5c3c32:
        R.ebp = ((R.eax >>> 0)) | 0; // 5c3c32: mov ebp, eax
        pc = 0x5c3c34; continue;
      case 0x5c3c34:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3c34: mov cx, word ptr [ecx + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c3c38: cmp cx, si
        if (!R.cL) { pc = 0x5c3c3f; continue; } // 5c3c3b: jge 0x5c3c3f
        pc = 0x5c3c3d; continue;
      case 0x5c3c3d:
        R.esi = ((R.ecx >>> 0)) | 0; // 5c3c3d: mov esi, ecx
        pc = 0x5c3c3f; continue;
      case 0x5c3c3f:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 5c3c3f: add edx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5c3c42: dec edi
        if (!R.zf) { pc = 0x5c3c21; continue; } // 5c3c43: jne 0x5c3c21
        pc = 0x5c3c45; continue;
      case 0x5c3c45:
        R.eax = (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c3c45: movsx eax, byte ptr [esp + 0x268]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c3c4d: cmp eax, 0xb
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c3c50: mov dword ptr [esp + 0x24], eax
        if (!R.cBE) { pc = 0x5c3c65; continue; } // 5c3c54: ja 0x5c3c65
        pc = 0x5c3c56; continue;
      case 0x5c3c56:
        pc = [0x5c3cc8, 0x5c3c5d, 0x5c3c61, 0x5c3cc8, 0x5c3cc8, 0x5c3c65, 0x5c3c65, 0x5c3c65, 0x5c3c65, 0x5c3c65, 0x5c3c5d, 0x5c3cc8][R.eax >>> 0]; continue; // 5c3c56: jmp dword ptr [eax*4 + 0x5c3fd4]
      case 0x5c3c5d:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c3c5d: mov al, 2
        pc = 0x5c3cca; continue; // 5c3c5f: jmp 0x5c3cca
      case 0x5c3c61:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c3c61: mov al, 3
        pc = 0x5c3cca; continue; // 5c3c63: jmp 0x5c3cca
      case 0x5c3c65:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 5c3c65: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 5c3c69: lea ecx, [esp + 0x150]
        R.push((R.eax >>> 0)); // 5c3c70: push eax
        R.push((R.ecx >>> 0)); // 5c3c71: push ecx
        R.push(0x0); // 5c3c72: push 0
        R.push(0x0); // 5c3c74: push 0
        R.push(0x9cd0a0); // 5c3c76: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c3c7b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c3c80: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5c3c83: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 5c3c87: lea eax, [esp + 0x150]
        R.push(0xf18); // 5c3c8e: push 0xf18
        R.push((R.edx >>> 0)); // 5c3c93: push edx
        R.push((R.eax >>> 0)); // 5c3c94: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c3c95: call 0x90d130
        R.push((R.eax >>> 0)); // 5c3c9a: push eax
        R.push(0x9870e8); // 5c3c9b: push 0x9870e8
        R.push(0xae24d0); // 5c3ca0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c3ca5: call 0x944c9f
        R.push(0x0); // 5c3caa: push 0
        R.push(0xae24d0); // 5c3cac: push 0xae24d0
        R.push(0x9870e0); // 5c3cb1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c3cb6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c3cbb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c3cbe: mov dword ptr [0xb67a34], 0
        pc = 0x5c3cc8; continue;
      case 0x5c3cc8:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c3cc8: mov al, 1
        pc = 0x5c3cca; continue;
      case 0x5c3cca:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c3cca: movsx cx, al
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c3cce: sub esi, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5c3cd0: cmp bp, si
        if (R.cL) { pc = 0x5c3cdc; continue; } // 5c3cd3: jl 0x5c3cdc
        pc = 0x5c3cd5; continue;
      case 0x5c3cd5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3cd5: xor eax, eax
        pc = 0x5c3fb9; continue; // 5c3cd7: jmp 0x5c3fb9
      case 0x5c3cdc:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5c3cdc: lea edx, [esp + 0x10]
        R.push((R.esi >>> 0)); // 5c3ce0: push esi
        R.push((R.edx >>> 0)); // 5c3ce1: push edx
        R.ecx = (((R.ebx + 0xa7) | 0)) | 0; // 5c3ce2: lea ecx, [ebx + 0xa7]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3ce8: call 0x54c5b0
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c3ced: movsx eax, si
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c3cf0: movsx ecx, bp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c3cf3: sub eax, ecx
        R.m.w32(((R.esp + 0x258) | 0) >>> 0, 0x0); // 5c3cf5: mov dword ptr [esp + 0x258], 0
        R.sub((R.eax >>> 0), 0x6, 32); // 5c3d00: cmp eax, 6
        if (R.cLE) { pc = 0x5c3d42; continue; } // 5c3d03: jle 0x5c3d42
        pc = 0x5c3d05; continue;
      case 0x5c3d05:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c3d05: lea ecx, [esp + 0x10]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5c3d09: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5c3d0e: cmp ax, 5
        if (R.zf) { pc = 0x5c3d42; continue; } // 5c3d12: je 0x5c3d42
        pc = 0x5c3d14; continue;
      case 0x5c3d14:
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 5c3d14: lea edx, [esp + 0x40]
        R.push(0x1); // 5c3d18: push 1
        R.push((R.edx >>> 0)); // 5c3d1a: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c3d1b: lea ecx, [esp + 0x18]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3d1f: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5c3d24: push eax
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 5c3d25: lea eax, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5c3d29: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c3d2a: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c3d2e: call 0x417c10
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5c3d33: lea ecx, [esp + 0x10]
        R.call(0x54a3f0, { n: 0, thisEcx: true, calleeClean: false }); // 5c3d37: call 0x54a3f0
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 5c3d3c: cmp ax, 5
        if (!R.zf) { pc = 0x5c3d14; continue; } // 5c3d40: jne 0x5c3d14
        pc = 0x5c3d42; continue;
      case 0x5c3d42:
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5c3d42: mov edx, dword ptr [esp + 0x260]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c3d49: mov edi, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5c3d4f: mov ecx, dword ptr [edx]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c3d51: mov eax, dword ptr [ecx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c3d53: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c3d56: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3d59: add ecx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5c3d5b: add eax, edi
        R.ebp = (((R.eax + R.ecx * 4) | 0)) | 0; // 5c3d5d: lea ebp, [eax + ecx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x264) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3d60: mov al, byte ptr [esp + 0x264]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c3d67: test al, al
        if (R.cLE) { pc = 0x5c3d97; continue; } // 5c3d69: jle 0x5c3d97
        pc = 0x5c3d6b; continue;
      case 0x5c3d6b:
        R.esi = (((R.esp + 0x30) | 0)) | 0; // 5c3d6b: lea esi, [esp + 0x30]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c3d6f: lea ecx, [esp + 0x30]
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5c3d73: sub edx, esi
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3d75: movsx esi, al
        pc = 0x5c3d78; continue;
      case 0x5c3d78:
        R.eax = (R.m.u32(((R.edx + R.ecx) | 0) >>> 0)) | 0; // 5c3d78: mov eax, dword ptr [edx + ecx]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5c3d7b: add ecx, 4
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c3d7e: mov eax, dword ptr [eax]
        R.ebx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c3d80: lea ebx, [eax + eax*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 5c3d83: shl ebx, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c3d86: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5c3d88: add eax, edi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5c3d8a: dec esi
        R.eax = (((R.eax + R.ebx * 4) | 0)) | 0; // 5c3d8b: lea eax, [eax + ebx*4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 5c3d8e: mov dword ptr [ecx - 4], eax
        if (!R.zf) { pc = 0x5c3d78; continue; } // 5c3d91: jne 0x5c3d78
        pc = 0x5c3d93; continue;
      case 0x5c3d93:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c3d93: mov ebx, dword ptr [esp + 0x20]
        pc = 0x5c3d97; continue;
      case 0x5c3d97:
        R.sub(R.m.u8(((R.esp + 0x268) | 0) >>> 0), 0x1, 8); // 5c3d97: cmp byte ptr [esp + 0x268], 1
        if (!R.zf) { pc = 0x5c3ddf; continue; } // 5c3d9f: jne 0x5c3ddf
        pc = 0x5c3da1; continue;
      case 0x5c3da1:
        R.push(0x9cd0e0); // 5c3da1: push 0x9cd0e0
        R.push(0xde1f64); // 5c3da6: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5c3dab: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x26c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c3db0: movsx dx, byte ptr [esp + 0x26c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c3db9: add esp, 8
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c3dbc: lea ecx, [esp + 0x30]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c3dc0: lea eax, [esp + 0x10]
        R.m.w8(((0xde1f7c) | 0) >>> 0, 0x0); // 5c3dc4: mov byte ptr [0xde1f7c], 0
        R.push(0xde1f64); // 5c3dcb: push 0xde1f64
        R.push((R.ecx >>> 0)); // 5c3dd0: push ecx
        R.push((R.edx >>> 0)); // 5c3dd1: push edx
        R.push(0x1); // 5c3dd2: push 1
        R.push(0x0); // 5c3dd4: push 0
        R.push(0x1); // 5c3dd6: push 1
        R.push(0x0); // 5c3dd8: push 0
        R.push((R.eax >>> 0)); // 5c3dda: push eax
        R.push(0x1); // 5c3ddb: push 1
        pc = 0x5c3e21; continue; // 5c3ddd: jmp 0x5c3e21
      case 0x5c3ddf:
        R.push(0x9cd0d0); // 5c3ddf: push 0x9cd0d0
        R.push(0xde1f64); // 5c3de4: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5c3de9: call 0x66f4e0
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x26c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c3dee: movsx dx, byte ptr [esp + 0x26c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c3df7: add esp, 8
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c3dfa: lea ecx, [esp + 0x30]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c3dfe: lea eax, [esp + 0x10]
        R.m.w8(((0xde1f7c) | 0) >>> 0, 0x0); // 5c3e02: mov byte ptr [0xde1f7c], 0
        R.push(0xde1f64); // 5c3e09: push 0xde1f64
        R.push((R.ecx >>> 0)); // 5c3e0e: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x270) | 0) >>> 0)) | 0; // 5c3e0f: mov ecx, dword ptr [esp + 0x270]
        R.push((R.edx >>> 0)); // 5c3e16: push edx
        R.push(0x0); // 5c3e17: push 0
        R.push(0x0); // 5c3e19: push 0
        R.push(0x1); // 5c3e1b: push 1
        R.push(0x3); // 5c3e1d: push 3
        R.push((R.eax >>> 0)); // 5c3e1f: push eax
        R.push((R.ecx >>> 0)); // 5c3e20: push ecx
        pc = 0x5c3e21; continue;
      case 0x5c3e21:
        R.push((R.ebp >>> 0)); // 5c3e21: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c3e22: mov ecx, ebx
        R.call(0x5c6e00, { n: 10, thisEcx: true, calleeClean: true }); // 5c3e24: call 0x5c6e00
        R.push((R.eax >>> 0)); // 5c3e29: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 5c3e2a: mov ecx, ebx
        R.call(0x5c5310, { n: 1, thisEcx: true, calleeClean: true }); // 5c3e2c: call 0x5c5310
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x264) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3e31: mov bl, byte ptr [esp + 0x264]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5c3e38: test bl, bl
        if (R.cLE) { pc = 0x5c3ea2; continue; } // 5c3e3a: jle 0x5c3ea2
        pc = 0x5c3e3c; continue;
      case 0x5c3e3c:
        R.esi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5c3e3c: mov esi, dword ptr [esp + 0x260]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3e43: movsx edi, bl
        pc = 0x5c3e46; continue;
      case 0x5c3e46:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3e46: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx + 0x12) | 0) >>> 0)) | 0; // 5c3e48: mov eax, dword ptr [edx + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3e4b: test eax, eax
        if (!R.zf) { pc = 0x5c3e81; continue; } // 5c3e4d: jne 0x5c3e81
        pc = 0x5c3e4f; continue;
      case 0x5c3e4f:
        R.push(0xe); // 5c3e4f: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c3e51: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c3e56: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c3e59: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3e5d: test eax, eax
        R.m.w8(((R.esp + 0x258) | 0) >>> 0, 0x1); // 5c3e5f: mov byte ptr [esp + 0x258], 1
        if (R.zf) { pc = 0x5c3e72; continue; } // 5c3e67: je 0x5c3e72
        pc = 0x5c3e69; continue;
      case 0x5c3e69:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c3e69: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c3e6b: call 0x68d020
        pc = 0x5c3e74; continue; // 5c3e70: jmp 0x5c3e74
      case 0x5c3e72:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3e72: xor eax, eax
        pc = 0x5c3e74; continue;
      case 0x5c3e74:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3e74: mov ecx, dword ptr [esi]
        R.m.w8(((R.esp + 0x258) | 0) >>> 0, 0x0); // 5c3e76: mov byte ptr [esp + 0x258], 0
        R.m.w32(((R.ecx + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c3e7e: mov dword ptr [ecx + 0x12], eax
        pc = 0x5c3e81; continue;
      case 0x5c3e81:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x268) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3e81: mov al, byte ptr [esp + 0x268]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c3e88: cmp al, 1
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3e8a: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c3e8c: mov cl, byte ptr [eax + 4]
        if (!R.zf) { pc = 0x5c3e96; continue; } // 5c3e8f: jne 0x5c3e96
        pc = 0x5c3e91; continue;
      case 0x5c3e91:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5c3e91: add cl, 2
        pc = 0x5c3e99; continue; // 5c3e94: jmp 0x5c3e99
      case 0x5c3e96:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5c3e96: add cl, 3
        pc = 0x5c3e99; continue;
      case 0x5c3e99:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c3e99: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5c3e9c: dec edi
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c3e9d: mov byte ptr [eax + 4], cl
        if (!R.zf) { pc = 0x5c3e46; continue; } // 5c3ea0: jne 0x5c3e46
        pc = 0x5c3ea2; continue;
      case 0x5c3ea2:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c3ea2: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), 0xb, 32); // 5c3ea6: cmp eax, 0xb
        if (!R.cBE) { pc = 0x5c3eba; continue; } // 5c3ea9: ja 0x5c3eba
        pc = 0x5c3eab; continue;
      case 0x5c3eab:
        pc = [0x5c3f1d, 0x5c3eb2, 0x5c3eb6, 0x5c3f1d, 0x5c3f1d, 0x5c3eba, 0x5c3eba, 0x5c3eba, 0x5c3eba, 0x5c3eba, 0x5c3eb2, 0x5c3f1d][R.eax >>> 0]; continue; // 5c3eab: jmp dword ptr [eax*4 + 0x5c4004]
      case 0x5c3eb2:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 5c3eb2: mov al, 2
        pc = 0x5c3f1f; continue; // 5c3eb4: jmp 0x5c3f1f
      case 0x5c3eb6:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c3eb6: mov al, 3
        pc = 0x5c3f1f; continue; // 5c3eb8: jmp 0x5c3f1f
      case 0x5c3eba:
        R.edx = (((R.esp + 0x150) | 0)) | 0; // 5c3eba: lea edx, [esp + 0x150]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 5c3ec1: lea eax, [esp + 0x50]
        R.push((R.edx >>> 0)); // 5c3ec5: push edx
        R.push((R.eax >>> 0)); // 5c3ec6: push eax
        R.push(0x0); // 5c3ec7: push 0
        R.push(0x0); // 5c3ec9: push 0
        R.push(0x9cd0a0); // 5c3ecb: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c3ed0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c3ed5: add esp, 0x14
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 5c3ed8: lea ecx, [esp + 0x150]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5c3edf: lea edx, [esp + 0x50]
        R.push(0xf18); // 5c3ee3: push 0xf18
        R.push((R.ecx >>> 0)); // 5c3ee8: push ecx
        R.push((R.edx >>> 0)); // 5c3ee9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c3eea: call 0x90d130
        R.push((R.eax >>> 0)); // 5c3eef: push eax
        R.push(0x9870e8); // 5c3ef0: push 0x9870e8
        R.push(0xae24d0); // 5c3ef5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c3efa: call 0x944c9f
        R.push(0x0); // 5c3eff: push 0
        R.push(0xae24d0); // 5c3f01: push 0xae24d0
        R.push(0x9870e0); // 5c3f06: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c3f0b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c3f10: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c3f13: mov dword ptr [0xb67a34], 0
        pc = 0x5c3f1d; continue;
      case 0x5c3f1d:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c3f1d: mov al, 1
        pc = 0x5c3f1f; continue;
      case 0x5c3f1f:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c3f1f: movsx ax, al
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5c3f23: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5c3f27: push eax
        R.push((R.ecx >>> 0)); // 5c3f28: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c3f29: lea ecx, [esp + 0x18]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3f2d: call 0x54c5b0
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c3f32: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c3f36: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5c3f3a: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c3f3e: mov dword ptr [esp + 0x1c], eax
        R.m.w8(((R.esp + 0x258) | 0) >>> 0, 0x3); // 5c3f42: mov byte ptr [esp + 0x258], 3
        pc = 0x5c3f4a; continue;
      case 0x5c3f4a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3f4a: mov ax, word ptr [esp + 0x2a]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3f4f: mov cx, word ptr [esp + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c3f54: cmp ax, cx
        if (!R.cBE) { pc = 0x5c3f6e; continue; } // 5c3f57: ja 0x5c3f6e
        pc = 0x5c3f59; continue;
      case 0x5c3f59:
        if (R.cf) { pc = 0x5c3fb4; continue; } // 5c3f59: jb 0x5c3fb4
        pc = 0x5c3f5b; continue;
      case 0x5c3f5b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c3f5b: mov cx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c3f60: xor eax, eax
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c3f62: cmp word ptr [esp + 0x28], cx
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c3f67: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c3f6a: test eax, eax
        if (R.zf) { pc = 0x5c3fb4; continue; } // 5c3f6c: je 0x5c3fb4
        pc = 0x5c3f6e; continue;
      case 0x5c3f6e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5c3f6e: test bl, bl
        if (R.cLE) { pc = 0x5c3f93; continue; } // 5c3f70: jle 0x5c3f93
        pc = 0x5c3f72; continue;
      case 0x5c3f72:
        R.esi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 5c3f72: mov esi, dword ptr [esp + 0x260]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c3f79: movsx edi, bl
        pc = 0x5c3f7c; continue;
      case 0x5c3f7c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c3f7c: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5c3f7e: lea edx, [esp + 0x18]
        R.push(0x8); // 5c3f82: push 8
        R.push((R.edx >>> 0)); // 5c3f84: push edx
        R.ecx = (R.m.u32(((R.eax + 0x12) | 0) >>> 0)) | 0; // 5c3f85: mov ecx, dword ptr [eax + 0x12]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3f88: call 0x68d0d0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5c3f8d: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5c3f90: dec edi
        if (!R.zf) { pc = 0x5c3f7c; continue; } // 5c3f91: jne 0x5c3f7c
        pc = 0x5c3f93; continue;
      case 0x5c3f93:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 5c3f93: lea ecx, [esp + 0x48]
        R.push(0x1); // 5c3f97: push 1
        R.push((R.ecx >>> 0)); // 5c3f99: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c3f9a: lea ecx, [esp + 0x20]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c3f9e: call 0x54c5b0
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 5c3fa3: lea edx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 5c3fa7: push eax
        R.push((R.edx >>> 0)); // 5c3fa8: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5c3fa9: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c3fad: call 0x417c10
        pc = 0x5c3f4a; continue; // 5c3fb2: jmp 0x5c3f4a
      case 0x5c3fb4:
        R.eax = (0x1) | 0; // 5c3fb4: mov eax, 1
        pc = 0x5c3fb9; continue;
      case 0x5c3fb9:
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 5c3fb9: mov ecx, dword ptr [esp + 0x250]
        R.edi = (R.pop()) | 0; // 5c3fc0: pop edi
        R.esi = (R.pop()) | 0; // 5c3fc1: pop esi
        R.ebp = (R.pop()) | 0; // 5c3fc2: pop ebp
        R.ebx = (R.pop()) | 0; // 5c3fc3: pop ebx
        /* fs */ // 5c3fc4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24c, 32)) | 0; // 5c3fcb: add esp, 0x24c
        return R.ret(3); // 5c3fd1: ret 0xc
      default: throw new Error(`f_5c3be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
