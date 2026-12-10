// 0x8c3eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cab0=2tc, 5e8290=6, 66f4e0=0, 90bde0=2, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 9452ca=1t, 945a09=1, 945b00=2, 945ce6=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c3eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c3eb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c3eb0:
        R.push(0xffffffff); // 8c3eb0: push -1
        R.push(0x963c4b); // 8c3eb2: push 0x963c4b
        R.eax = (0) | 0; // 8c3eb7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c3ebd: push eax
        /* fs */ // 8c3ebe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x420, 32)) | 0; // 8c3ec5: sub esp, 0x420
        R.push((R.ebx >>> 0)); // 8c3ecb: push ebx
        R.push((R.ebp >>> 0)); // 8c3ecc: push ebp
        R.push((R.esi >>> 0)); // 8c3ecd: push esi
        R.push((R.edi >>> 0)); // 8c3ece: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c3ecf: mov edi, ecx
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 8c3ed1: lea eax, [esp + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c3ed5: xor ebx, ebx
        R.push(0x34); // 8c3ed7: push 0x34
        R.push((R.eax >>> 0)); // 8c3ed9: push eax
        R.ecx = (0xae2c90) | 0; // 8c3eda: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 8c3edf: mov dword ptr [esp + 0x2c], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8c3ee3: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 8c3ee7: mov dword ptr [esp + 0x1c], ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8c3eeb: xor esi, esi
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 8c3eed: call 0x54cab0
        R.eax = (R.m.u32(((R.edi + 0x86a) | 0) >>> 0)) | 0; // 8c3ef2: mov eax, dword ptr [edi + 0x86a]
        R.ebp = (R.m.u32(((R.edi + 0x862) | 0) >>> 0)) | 0; // 8c3ef8: mov ebp, dword ptr [edi + 0x862]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c3efe: cmp eax, ebx
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, (R.ebx >>> 0)); // 8c3f00: mov dword ptr [esp + 0x438], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 8c3f07: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 8c3f0b: mov dword ptr [esp + 0x1c], ebp
        if (R.cLE) { pc = 0x8c41a5; continue; } // 8c3f0f: jle 0x8c41a5
        pc = 0x8c3f15; continue;
      case 0x8c3f15:
        R.ecx = (((R.ebp + 0x1f) | 0)) | 0; // 8c3f15: lea ecx, [ebp + 0x1f]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8c3f18: mov dword ptr [esp + 0x20], ecx
        pc = 0x8c3f1c; continue;
      case 0x8c3f1c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3f1c: mov ax, word ptr [ecx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3f1f: mov dx, word ptr [esp + 0x2a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 8c3f24: cmp dx, ax
        if (!R.cBE) { pc = 0x8c3f4b; continue; } // 8c3f27: ja 0x8c3f4b
        pc = 0x8c3f29; continue;
      case 0x8c3f29:
        if (R.cf) { pc = 0x8c4081; continue; } // 8c3f29: jb 0x8c4081
        pc = 0x8c3f2f; continue;
      case 0x8c3f2f:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c3f2f: mov bp, word ptr [esp + 0x28]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c3f34: xor edx, edx
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.ecx + -0x2) | 0) >>> 0), 16); // 8c3f36: cmp bp, word ptr [ecx - 2]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c3f3a: setg dl
        R.ecx = ((R.edx >>> 0)) | 0; // 8c3f3d: mov ecx, edx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8c3f3f: cmp ecx, ebx
        if (R.zf) { pc = 0x8c4081; continue; } // 8c3f41: je 0x8c4081
        pc = 0x8c3f47; continue;
      case 0x8c3f47:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c3f47: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x8c3f4b; continue;
      case 0x8c3f4b:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 8c3f4b: cmp ax, word ptr [esp + 0x14]
        if (R.zf) { pc = 0x8c3fdf; continue; } // 8c3f50: je 0x8c3fdf
        pc = 0x8c3f56; continue;
      case 0x8c3f56:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c3f56: cmp esi, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c3f58: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x8c3f67; continue; } // 8c3f5c: je 0x8c3f67
        pc = 0x8c3f5e; continue;
      case 0x8c3f5e:
        R.push((R.esi >>> 0)); // 8c3f5e: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 8c3f5f: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c3f64: add esp, 4
        pc = 0x8c3f67; continue;
      case 0x8c3f67:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3f67: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 8c3f6b: and eax, 0xffff
        R.push((R.eax >>> 0)); // 8c3f70: push eax
        R.push(0xa8ea38); // 8c3f71: push 0xa8ea38
        R.push(0xde1f64); // 8c3f76: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 8c3f7b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c3f80: add esp, 0xc
        R.push(0x9c79b0); // 8c3f83: push 0x9c79b0
        R.push(0xde1f64); // 8c3f88: push 0xde1f64
        R.push(0x987da0); // 8c3f8d: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 8c3f92: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c3f97: add esp, 8
        R.push((R.eax >>> 0)); // 8c3f9a: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 8c3f9b: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 8c3fa0: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c3fa2: add esp, 8
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c3fa5: cmp esi, ebx
        if (!R.zf) { pc = 0x8c3fe3; continue; } // 8c3fa7: jne 0x8c3fe3
        pc = 0x8c3fa9; continue;
      case 0x8c3fa9:
        R.ecx = (((R.esp + 0x330) | 0)) | 0; // 8c3fa9: lea ecx, [esp + 0x330]
        R.edx = (((R.esp + 0x230) | 0)) | 0; // 8c3fb0: lea edx, [esp + 0x230]
        R.push((R.ecx >>> 0)); // 8c3fb7: push ecx
        R.push((R.edx >>> 0)); // 8c3fb8: push edx
        R.push((R.ebx >>> 0)); // 8c3fb9: push ebx
        R.push((R.ebx >>> 0)); // 8c3fba: push ebx
        R.push(0xa8d514); // 8c3fbb: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c3fc0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3fc5: add esp, 0x14
        R.eax = (((R.esp + 0x330) | 0)) | 0; // 8c3fc8: lea eax, [esp + 0x330]
        R.ecx = (((R.esp + 0x230) | 0)) | 0; // 8c3fcf: lea ecx, [esp + 0x230]
        R.push(0x1332); // 8c3fd6: push 0x1332
        R.push((R.eax >>> 0)); // 8c3fdb: push eax
        R.push((R.ecx >>> 0)); // 8c3fdc: push ecx
        pc = 0x8c4024; continue; // 8c3fdd: jmp 0x8c4024
      case 0x8c3fdf:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c3fdf: cmp esi, ebx
        if (R.zf) { pc = 0x8c4054; continue; } // 8c3fe1: je 0x8c4054
        pc = 0x8c3fe3; continue;
      case 0x8c3fe3:
        R.push((R.esi >>> 0)); // 8c3fe3: push esi
        R.push(0x1); // 8c3fe4: push 1
        R.push(0x25); // 8c3fe6: push 0x25
        R.push((R.ebp >>> 0)); // 8c3fe8: push ebp
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 8c3fe9: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c3fee: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 8c3ff1: cmp eax, 1
        if (R.zf) { pc = 0x8c4054; continue; } // 8c3ff4: je 0x8c4054
        pc = 0x8c3ff6; continue;
      case 0x8c3ff6:
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 8c3ff6: lea edx, [esp + 0x130]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 8c3ffd: lea eax, [esp + 0x30]
        R.push((R.edx >>> 0)); // 8c4001: push edx
        R.push((R.eax >>> 0)); // 8c4002: push eax
        R.push((R.ebx >>> 0)); // 8c4003: push ebx
        R.push((R.ebx >>> 0)); // 8c4004: push ebx
        R.push(0xa8d514); // 8c4005: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c400a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c400f: add esp, 0x14
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 8c4012: lea ecx, [esp + 0x130]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8c4019: lea edx, [esp + 0x30]
        R.push(0x133c); // 8c401d: push 0x133c
        R.push((R.ecx >>> 0)); // 8c4022: push ecx
        R.push((R.edx >>> 0)); // 8c4023: push edx
        pc = 0x8c4024; continue;
      case 0x8c4024:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c4024: call 0x90d130
        R.push((R.eax >>> 0)); // 8c4029: push eax
        R.push(0x9870e8); // 8c402a: push 0x9870e8
        R.push(0xae24d0); // 8c402f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c4034: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8c4039: push ebx
        R.push(0xae24d0); // 8c403a: push 0xae24d0
        R.push(0x9870e0); // 8c403f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c4044: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c4049: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8c404c: mov dword ptr [0xb67a34], ebx
        pc = 0x8c4058; continue; // 8c4052: jmp 0x8c4058
      case 0x8c4054:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 1, 32)); // 8c4054: inc dword ptr [esp + 0x10]
        pc = 0x8c4058; continue;
      case 0x8c4058:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c4058: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c405c: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.edi + 0x86a) | 0) >>> 0)) | 0; // 8c4060: mov edx, dword ptr [edi + 0x86a]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8c4066: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x25, 32)) | 0; // 8c4067: add ebp, 0x25
        R.ecx = (R.add((R.ecx >>> 0), 0x25, 32)) | 0; // 8c406a: add ecx, 0x25
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8c406d: cmp eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c406f: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 8c4073: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8c4077: mov dword ptr [esp + 0x20], ecx
        if (R.cL) { pc = 0x8c3f1c; continue; } // 8c407b: jl 0x8c3f1c
        pc = 0x8c4081; continue;
      case 0x8c4081:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c4081: cmp esi, ebx
        if (R.zf) { pc = 0x8c408e; continue; } // 8c4083: je 0x8c408e
        pc = 0x8c4085; continue;
      case 0x8c4085:
        R.push((R.esi >>> 0)); // 8c4085: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 8c4086: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c408b: add esp, 4
        pc = 0x8c408e; continue;
      case 0x8c408e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c408e: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c4092: cmp eax, ebx
        if (R.zf) { pc = 0x8c41a5; continue; } // 8c4094: je 0x8c41a5
        pc = 0x8c409a; continue;
      case 0x8c409a:
        R.ebx = (R.m.u32(((R.edi + 0x86a) | 0) >>> 0)) | 0; // 8c409a: mov ebx, dword ptr [edi + 0x86a]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c40a0: sub ebx, eax
        R.ebx = (R.add((R.ebx >>> 0), 0x64, 32)) | 0; // 8c40a2: add ebx, 0x64
        R.eax = (((R.ebx + R.ebx * 8) | 0)) | 0; // 8c40a5: lea eax, [ebx + ebx*8]
        R.ecx = (((R.ebx + R.eax * 4) | 0)) | 0; // 8c40a8: lea ecx, [ebx + eax*4]
        R.push((R.ecx >>> 0)); // 8c40ab: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8c40ac: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 8c40b1: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c40b3: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c40b6: test ebp, ebp
        if (!R.zf) { pc = 0x8c4144; continue; } // 8c40b8: jne 0x8c4144
        pc = 0x8c40be; continue;
      case 0x8c40be:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8c40be: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 8c40c2: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 8c40c9: push edx
        R.push((R.eax >>> 0)); // 8c40ca: push eax
        R.push((R.ebp >>> 0)); // 8c40cb: push ebp
        R.push((R.ebp >>> 0)); // 8c40cc: push ebp
        R.push(0xa8d514); // 8c40cd: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c40d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c40d7: add esp, 0x14
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c40da: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 8c40de: lea edx, [esp + 0x130]
        R.push(0xa8e9dc); // 8c40e5: push 0xa8e9dc
        R.push(0x135d); // 8c40ea: push 0x135d
        R.push((R.ecx >>> 0)); // 8c40ef: push ecx
        R.push((R.edx >>> 0)); // 8c40f0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c40f1: call 0x90d130
        R.push((R.eax >>> 0)); // 8c40f6: push eax
        R.push(0x9a8120); // 8c40f7: push 0x9a8120
        R.push(0xae24d0); // 8c40fc: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8c4101: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c4106: add esp, 0x1c
        R.push(0x9a8108); // 8c4109: push 0x9a8108
        R.push(0xae28bc); // 8c410e: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8c4113: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c4118: add esp, 8
        R.push(0xae24d0); // 8c411b: push 0xae24d0
        R.push(0x9a7ff8); // 8c4120: push 0x9a7ff8
        R.push(0xae26c4); // 8c4125: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8c412a: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 8c412f: push ebp
        R.push(0xae26c4); // 8c4130: push 0xae26c4
        R.push(0xae28bc); // 8c4135: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8c413a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8c413f: add esp, 0x18
        pc = 0x8c41a5; continue; // 8c4142: jmp 0x8c41a5
      case 0x8c4144:
        R.eax = (R.m.u32(((R.edi + 0x86a) | 0) >>> 0)) | 0; // 8c4144: mov eax, dword ptr [edi + 0x86a]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c414a: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c414e: sub eax, edx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4150: lea ecx, [eax + eax*8]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8c4153: lea ecx, [eax + ecx*4]
        R.eax = (((R.edx + R.edx * 8) | 0)) | 0; // 8c4156: lea eax, [edx + edx*8]
        R.esi = (((R.edx + R.eax * 4) | 0)) | 0; // 8c4159: lea esi, [edx + eax*4]
        R.edx = (R.m.u32(((R.edi + 0x862) | 0) >>> 0)) | 0; // 8c415c: mov edx, dword ptr [edi + 0x862]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 8c4162: add esi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 8c4164: mov edx, ecx
        R.edi = ((R.ebp >>> 0)) | 0; // 8c4166: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 8c4168: shr ecx, 2
        R.str('rep movsd'); // 8c416b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 8c416d: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 8c416f: and ecx, 3
        R.str('rep movsb'); // 8c4172: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c4174: mov esi, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esi + 0x862) | 0) >>> 0)) | 0; // 8c4178: mov eax, dword ptr [esi + 0x862]
        R.push((R.eax >>> 0)); // 8c417e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8c417f: call 0x9452ca
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c4184: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x86a) | 0) >>> 0)) | 0; // 8c4188: mov eax, dword ptr [esi + 0x86a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c418e: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c4191: sub eax, ecx
        R.m.w32(((R.esi + 0x862) | 0) >>> 0, (R.ebp >>> 0)); // 8c4193: mov dword ptr [esi + 0x862], ebp
        R.m.w32(((R.esi + 0x86a) | 0) >>> 0, (R.eax >>> 0)); // 8c4199: mov dword ptr [esi + 0x86a], eax
        R.m.w32(((R.esi + 0x866) | 0) >>> 0, (R.ebx >>> 0)); // 8c419f: mov dword ptr [esi + 0x866], ebx
        pc = 0x8c41a5; continue;
      case 0x8c41a5:
        R.ecx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 8c41a5: mov ecx, dword ptr [esp + 0x430]
        R.edi = (R.pop()) | 0; // 8c41ac: pop edi
        R.esi = (R.pop()) | 0; // 8c41ad: pop esi
        R.ebp = (R.pop()) | 0; // 8c41ae: pop ebp
        R.ebx = (R.pop()) | 0; // 8c41af: pop ebx
        /* fs */ // 8c41b0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x42c, 32)) | 0; // 8c41b7: add esp, 0x42c
        return R.ret(0); // 8c41bd: ret 
      default: throw new Error(`f_8c3eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
