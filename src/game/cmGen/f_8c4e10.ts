// 0x8c4e10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 53b3d0=1, 600a50=5, 68d1b0=0t, 7875e0=1c, 8bf680=3tc, 8bfcb0=3tc, 8c34e0=2tc, 8c6220=3tc, 8e1150=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c4e10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c4e10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c4e10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8c4e10: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 8c4e14: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 8c4e17: push ebx
        R.push((R.ebp >>> 0)); // 8c4e18: push ebp
        R.push((R.esi >>> 0)); // 8c4e19: push esi
        R.push((R.edi >>> 0)); // 8c4e1a: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c4e1b: mov ebp, ecx
        R.push((R.eax >>> 0)); // 8c4e1d: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 8c4e1e: call 0x53b3d0
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8c4e23: mov eax, dword ptr [eax + 0x53]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c4e26: add esp, 4
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c4e29: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8c4e2b: xor cl, cl
        R.edx = (((R.ebp + 0x8ac) | 0)) | 0; // 8c4e2d: lea edx, [ebp + 0x8ac]
        pc = 0x8c4e33; continue;
      case 0x8c4e33:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c4e33: mov esi, dword ptr [edx]
        R.sub(R.m.u32(((R.esi + 0xa) | 0) >>> 0), (R.eax >>> 0), 32); // 8c4e35: cmp dword ptr [esi + 0xa], eax
        if (R.zf) { pc = 0x8c4e85; continue; } // 8c4e38: je 0x8c4e85
        pc = 0x8c4e3a; continue;
      case 0x8c4e3a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c4e3a: inc cl
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 8c4e3c: add edx, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x1c, 8); // 8c4e3f: cmp cl, 0x1c
        if (R.cL) { pc = 0x8c4e33; continue; } // 8c4e42: jl 0x8c4e33
        pc = 0x8c4e44; continue;
      case 0x8c4e44:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c4e44: mov dword ptr [esp + 0x10], ebx
        pc = 0x8c4e48; continue;
      case 0x8c4e48:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c4e48: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c4e4b: xor eax, eax
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8c4e4d: cmp ecx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c4e4f: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x8c53f7; continue; } // 8c4e53: jle 0x8c53f7
        pc = 0x8c4e59; continue;
      case 0x8c4e59:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c4e59: mov edx, dword ptr [ebp]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8c4e5c: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c4e5f: mov dword ptr [esp + 0x14], eax
        R.esi = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 8c4e63: mov esi, dword ptr [eax + edx]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8c4e66: cmp esi, ebx
        if (R.zf) { pc = 0x8c53e3; continue; } // 8c4e68: je 0x8c53e3
        pc = 0x8c4e6e; continue;
      case 0x8c4e6e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4e6e: mov cl, byte ptr [esi + 0x2c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xe, 8); // 8c4e71: cmp cl, 0xe
        if (!R.zf) { pc = 0x8c4e8d; continue; } // 8c4e74: jne 0x8c4e8d
        pc = 0x8c4e76; continue;
      case 0x8c4e76:
        R.push(0x1); // 8c4e76: push 1
        R.push((R.esi >>> 0)); // 8c4e78: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4e79: mov ecx, ebp
        R.call(0x8c34e0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4e7b: call 0x8c34e0
        pc = 0x8c53e3; continue; // 8c4e80: jmp 0x8c53e3
      case 0x8c4e85:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c4e85: mov ecx, dword ptr [edx]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8c4e87: mov dword ptr [esp + 0x10], ecx
        pc = 0x8c4e48; continue; // 8c4e8b: jmp 0x8c4e48
      case 0x8c4e8d:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4e8d: mov eax, dword ptr [esi + 8]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4e90: mov edi, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4e96: add edi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4e98: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4e9b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4e9e: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c4ea0: mov eax, dword ptr [esp + 0x20]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 8c4ea4: lea edx, [edi + edx*4]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 8c4ea7: cmp dword ptr [edx + 0x53], eax
        if (!R.zf) { pc = 0x8c50f3; continue; } // 8c4eaa: jne 0x8c50f3
        pc = 0x8c4eb0; continue;
      case 0x8c4eb0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 8c4eb0: cmp cl, 2
        if (R.zf) { pc = 0x8c4ece; continue; } // 8c4eb3: je 0x8c4ece
        pc = 0x8c4eb5; continue;
      case 0x8c4eb5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 8c4eb5: cmp cl, 3
        if (R.zf) { pc = 0x8c4ece; continue; } // 8c4eb8: je 0x8c4ece
        pc = 0x8c4eba; continue;
      case 0x8c4eba:
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 8c4eba: cmp cl, 0x14
        if (R.zf) { pc = 0x8c4ece; continue; } // 8c4ebd: je 0x8c4ece
        pc = 0x8c4ebf; continue;
      case 0x8c4ebf:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 8c4ebf: cmp cl, 0xf
        if (R.zf) { pc = 0x8c4ed7; continue; } // 8c4ec2: je 0x8c4ed7
        pc = 0x8c4ec4; continue;
      case 0x8c4ec4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x10, 8); // 8c4ec4: cmp cl, 0x10
        if (R.zf) { pc = 0x8c4ece; continue; } // 8c4ec7: je 0x8c4ece
        pc = 0x8c4ec9; continue;
      case 0x8c4ec9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 8c4ec9: cmp cl, 4
        if (!R.zf) { pc = 0x8c4ee1; continue; } // 8c4ecc: jne 0x8c4ee1
        pc = 0x8c4ece; continue;
      case 0x8c4ece:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 8c4ece: cmp cl, 0xf
        if (!R.zf) { pc = 0x8c50f3; continue; } // 8c4ed1: jne 0x8c50f3
        pc = 0x8c4ed7; continue;
      case 0x8c4ed7:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c4ed7: cmp byte ptr [esi + 0x2e], 3
        if (!R.cf) { pc = 0x8c50f3; continue; } // 8c4edb: jae 0x8c50f3
        pc = 0x8c4ee1; continue;
      case 0x8c4ee1:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4ee1: mov eax, dword ptr [esi + 0xc]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ee4: lea edi, [eax + eax*4]
        R.eax = (((R.eax + R.edi * 2) | 0)) | 0; // 8c4ee7: lea eax, [eax + edi*2]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4eea: mov edi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ef0: lea eax, [eax + eax*4]
        R.sub(R.m.u32(((R.edi + R.eax * 2 + 0x61) | 0) >>> 0), (R.ebx >>> 0), 32); // 8c4ef3: cmp dword ptr [edi + eax*2 + 0x61], ebx
        if (R.zf) { pc = 0x8c50f3; continue; } // 8c4ef7: je 0x8c50f3
        pc = 0x8c4efd; continue;
      case 0x8c4efd:
        R.logic(R.m.u8(((R.esi + 0x30) | 0) >>> 0) & 0xf, 8); // 8c4efd: test byte ptr [esi + 0x30], 0xf
        if (!R.zf) { pc = 0x8c50f3; continue; } // 8c4f01: jne 0x8c50f3
        pc = 0x8c4f07; continue;
      case 0x8c4f07:
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 8c4f07: cmp cl, 0x13
        if (R.zf) { pc = 0x8c50f3; continue; } // 8c4f0a: je 0x8c50f3
        pc = 0x8c4f10; continue;
      case 0x8c4f10:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c4f10: mov ecx, dword ptr [esp + 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8c4f14: cmp ecx, ebx
        if (R.zf) { pc = 0x8c4f2d; continue; } // 8c4f16: je 0x8c4f2d
        pc = 0x8c4f18; continue;
      case 0x8c4f18:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c4f18: mov eax, dword ptr [ecx]
        R.push((R.ebx >>> 0)); // 8c4f1a: push ebx
        R.push(0xae2c90); // 8c4f1b: push 0xae2c90
        R.push((R.edx >>> 0)); // 8c4f20: push edx
        R.push((R.esi >>> 0)); // 8c4f21: push esi
        R.callInd(R.m.u32(((R.eax + 0xc) | 0) >>> 0)); // 8c4f22: call dword ptr [eax + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4f25: test eax, eax
        if (!R.zf) { pc = 0x8c50f3; continue; } // 8c4f27: jne 0x8c50f3
        pc = 0x8c4f2d; continue;
      case 0x8c4f2d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4f2d: mov cl, byte ptr [esi + 0x30]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4f30: mov eax, dword ptr [esi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf1, 8)) & 0xff) << 0)) | 0; // 8c4f33: and cl, 0xf1
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 8c4f36: mov byte ptr [esi + 0x2c], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 8c4f3a: or cl, 1
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4f3d: lea edx, [eax + eax*8]
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c4f40: mov byte ptr [esi + 0x30], cl
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4f43: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4f49: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4f4c: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4f4e: add ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4f50: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4f53: lea edx, [ecx + edx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4f56: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 8c4f59: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4f5a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4f5d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4f60: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4f65: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4f68: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4f69: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c4f6f: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4f74: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c4f77: mov byte ptr [esi + 0x10], bl
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c4f7a: cmp eax, ebx
        if (R.zf) { pc = 0x8c4fc6; continue; } // 8c4f7c: je 0x8c4fc6
        pc = 0x8c4f7e; continue;
      case 0x8c4f7e:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4f7e: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c4f81: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4f84: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4f87: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4f8c: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c4f8e: cmp edi, ebx
        if (R.zf) { pc = 0x8c4fc6; continue; } // 8c4f90: je 0x8c4fc6
        pc = 0x8c4f92; continue;
      case 0x8c4f92:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c4f92: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8c4f95: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c4f96: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4f98: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4f9b: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4f9e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4fa1: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4fa6: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4fa9: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4faa: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8c4fb0: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c4fb5: mov byte ptr [edi + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4fb8: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4fbb: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4fc0: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c4fc2: cmp edi, ebx
        if (!R.zf) { pc = 0x8c4f92; continue; } // 8c4fc4: jne 0x8c4f92
        pc = 0x8c4fc6; continue;
      case 0x8c4fc6:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4fc6: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4fc9: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4fcf: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4fd1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4fd4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4fd7: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4fd9: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c4fdc: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8c4fe2: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c4fe3: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4fe8: test eax, eax
        if (!R.zf) { pc = 0x8c50b5; continue; } // 8c4fea: jne 0x8c50b5
        pc = 0x8c4ff0; continue;
      case 0x8c4ff0:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4ff0: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ff3: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4ff6: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ff9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4ffc: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5001: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c5004: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c5005: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c500b: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5010: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c5012: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c50a0; continue; } // 8c5017: je 0x8c50a0
        pc = 0x8c501d; continue;
      case 0x8c501d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c501d: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c5020: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c5023: cmp dl, 5
        if (R.zf) { pc = 0x8c50a0; continue; } // 8c5026: je 0x8c50a0
        pc = 0x8c5028; continue;
      case 0x8c5028:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5028: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c502b: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5031: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c5033: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c5036: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5039: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c503b: lea eax, [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c503e: cmp eax, ebx
        if (R.zf) { pc = 0x8c50a0; continue; } // 8c5040: je 0x8c50a0
        pc = 0x8c5042; continue;
      case 0x8c5042:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c5042: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5045: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c5048: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c504b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c504e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5053: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c5056: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c5057: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c505d: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5062: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c5064: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c508e; continue; } // 8c5069: je 0x8c508e
        pc = 0x8c506b; continue;
      case 0x8c506b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c506b: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c506e: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c5071: cmp dl, 5
        if (R.zf) { pc = 0x8c508e; continue; } // 8c5074: je 0x8c508e
        pc = 0x8c5076; continue;
      case 0x8c5076:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5076: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c5079: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c507f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c5082: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5085: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5087: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c5089: lea eax, [edx + ecx*4]
        pc = 0x8c5090; continue; // 8c508c: jmp 0x8c5090
      case 0x8c508e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c508e: xor eax, eax
        pc = 0x8c5090; continue;
      case 0x8c5090:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c5090: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8c5096: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c5097: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c509c: test eax, eax
        if (!R.zf) { pc = 0x8c50b5; continue; } // 8c509e: jne 0x8c50b5
        pc = 0x8c50a0; continue;
      case 0x8c50a0:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c50a0: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c50a4: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 8c50a7: push ebx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c50a8: add eax, edx
        R.push((R.ebx >>> 0)); // 8c50aa: push ebx
        R.push((R.eax >>> 0)); // 8c50ab: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c50ac: mov ecx, ebp
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c50ae: call 0x8bfcb0
        pc = 0x8c50c2; continue; // 8c50b3: jmp 0x8c50c2
      case 0x8c50b5:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c50b5: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c50b9: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8c50bb: push eax
        R.push((R.esi >>> 0)); // 8c50bc: push esi
        R.call(0x8e1150, { n: 2, thisEcx: false, calleeClean: true }); // 8c50bd: call 0x8e1150
        pc = 0x8c50c2; continue;
      case 0x8c50c2:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c50c2: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c50c5: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c50cb: add edx, eax
        R.push((R.ebx >>> 0)); // 8c50cd: push ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c50ce: lea ecx, [eax + eax*8]
        R.push((R.ebx >>> 0)); // 8c50d1: push ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c50d2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c50d5: add ecx, eax
        R.push(0x1); // 8c50d7: push 1
        R.push((R.ebx >>> 0)); // 8c50d9: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c50da: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c50dd: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c50de: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c50e3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c50e6: test eax, eax
        if (!R.zf) { pc = 0x8c53e3; continue; } // 8c50e8: jne 0x8c53e3
        pc = 0x8c50ee; continue;
      case 0x8c50ee:
        pc = 0x8c53d4; continue; // 8c50ee: jmp 0x8c53d4
      case 0x8c50f3:
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 8c50f3: cmp dword ptr [esi + 4], ebx
        if (R.zf) { pc = 0x8c53e3; continue; } // 8c50f6: je 0x8c53e3
        pc = 0x8c50fc; continue;
      case 0x8c50fc:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c50fc: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c50ff: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c5102: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5105: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c5108: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c510d: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c5110: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c5111: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c5117: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c511c: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c511e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c53e3; continue; } // 8c5123: je 0x8c53e3
        pc = 0x8c5129; continue;
      case 0x8c5129:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5129: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c512c: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5132: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c5134: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c5137: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c513a: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c513c: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c513f: cmp eax, ebx
        if (R.zf) { pc = 0x8c53e3; continue; } // 8c5141: je 0x8c53e3
        pc = 0x8c5147; continue;
      case 0x8c5147:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c5147: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c514a: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5150: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5153: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5156: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c5159: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c515c: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c5162: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c5163: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5168: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c516a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c5189; continue; } // 8c516f: je 0x8c5189
        pc = 0x8c5171; continue;
      case 0x8c5171:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5171: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c5174: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c517a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c517d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5180: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5182: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c5184: lea eax, [edx + ecx*4]
        pc = 0x8c518b; continue; // 8c5187: jmp 0x8c518b
      case 0x8c5189:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c5189: xor eax, eax
        pc = 0x8c518b; continue;
      case 0x8c518b:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c518b: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8c518f: mov edx, dword ptr [eax + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8c5192: cmp edx, ecx
        if (!R.zf) { pc = 0x8c53e3; continue; } // 8c5194: jne 0x8c53e3
        pc = 0x8c519a; continue;
      case 0x8c519a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c519a: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c519d: cmp al, 2
        if (R.zf) { pc = 0x8c51b5; continue; } // 8c519f: je 0x8c51b5
        pc = 0x8c51a1; continue;
      case 0x8c51a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c51a1: cmp al, 3
        if (R.zf) { pc = 0x8c51b5; continue; } // 8c51a3: je 0x8c51b5
        pc = 0x8c51a5; continue;
      case 0x8c51a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c51a5: cmp al, 0x14
        if (R.zf) { pc = 0x8c51b5; continue; } // 8c51a7: je 0x8c51b5
        pc = 0x8c51a9; continue;
      case 0x8c51a9:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c51a9: cmp al, 0xf
        if (R.zf) { pc = 0x8c51bd; continue; } // 8c51ab: je 0x8c51bd
        pc = 0x8c51ad; continue;
      case 0x8c51ad:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c51ad: cmp al, 0x10
        if (R.zf) { pc = 0x8c51b5; continue; } // 8c51af: je 0x8c51b5
        pc = 0x8c51b1; continue;
      case 0x8c51b1:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c51b1: cmp al, 4
        if (!R.zf) { pc = 0x8c51c7; continue; } // 8c51b3: jne 0x8c51c7
        pc = 0x8c51b5; continue;
      case 0x8c51b5:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c51b5: cmp al, 0xf
        if (!R.zf) { pc = 0x8c53e3; continue; } // 8c51b7: jne 0x8c53e3
        pc = 0x8c51bd; continue;
      case 0x8c51bd:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c51bd: cmp byte ptr [esi + 0x2e], 3
        if (!R.cf) { pc = 0x8c53e3; continue; } // 8c51c1: jae 0x8c53e3
        pc = 0x8c51c7; continue;
      case 0x8c51c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 8c51c7: cmp al, 0x13
        if (R.zf) { pc = 0x8c53e3; continue; } // 8c51c9: je 0x8c53e3
        pc = 0x8c51cf; continue;
      case 0x8c51cf:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c51cf: mov edi, dword ptr [esp + 0x10]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c51d3: cmp edi, ebx
        if (R.zf) { pc = 0x8c5232; continue; } // 8c51d5: je 0x8c5232
        pc = 0x8c51d7; continue;
      case 0x8c51d7:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c51d7: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c51da: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c51e0: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c51e3: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c51e6: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c51e9: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c51ec: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c51f2: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c51f3: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c51f8: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c51fa: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c5219; continue; } // 8c51ff: je 0x8c5219
        pc = 0x8c5201; continue;
      case 0x8c5201:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5201: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c5204: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c520a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c520d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5210: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5212: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c5214: lea eax, [edx + ecx*4]
        pc = 0x8c521b; continue; // 8c5217: jmp 0x8c521b
      case 0x8c5219:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c5219: xor eax, eax
        pc = 0x8c521b; continue;
      case 0x8c521b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c521b: mov edx, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 8c521d: push ebx
        R.push(0xae2c90); // 8c521e: push 0xae2c90
        R.push((R.eax >>> 0)); // 8c5223: push eax
        R.push((R.esi >>> 0)); // 8c5224: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c5225: mov ecx, edi
        R.callInd(R.m.u32(((R.edx + 0xc) | 0) >>> 0)); // 8c5227: call dword ptr [edx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c522a: test eax, eax
        if (!R.zf) { pc = 0x8c53e3; continue; } // 8c522c: jne 0x8c53e3
        pc = 0x8c5232; continue;
      case 0x8c5232:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c5232: mov al, byte ptr [esi + 0x30]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x1); // 8c5235: mov byte ptr [esi + 0x2c], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf1, 8)) & 0xff) << 0)) | 0; // 8c5239: and al, 0xf1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 8c523b: or al, 1
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c523d: mov byte ptr [esi + 0x30], al
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c5240: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c5243: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c5249: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c524c: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c524e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5251: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c5253: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c5256: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c5257: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c525a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c525d: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5260: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c5263: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5268: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c526b: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c526c: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c5272: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c5277: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c527a: mov byte ptr [esi + 0x10], bl
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c527d: cmp eax, ebx
        if (R.zf) { pc = 0x8c52c9; continue; } // 8c527f: je 0x8c52c9
        pc = 0x8c5281; continue;
      case 0x8c5281:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c5281: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c5284: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c5287: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c528a: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c528f: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c5291: cmp edi, ebx
        if (R.zf) { pc = 0x8c52c9; continue; } // 8c5293: je 0x8c52c9
        pc = 0x8c5295; continue;
      case 0x8c5295:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c5295: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8c5298: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c5299: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c529b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c529e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c52a1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c52a4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c52a9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c52ac: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c52ad: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8c52b3: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c52b8: mov byte ptr [edi + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c52bb: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c52be: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c52c3: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8c52c5: cmp edi, ebx
        if (!R.zf) { pc = 0x8c5295; continue; } // 8c52c7: jne 0x8c5295
        pc = 0x8c52c9; continue;
      case 0x8c52c9:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c52c9: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c52cc: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c52d2: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c52d4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c52d7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c52da: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c52dc: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c52df: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 8c52e5: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c52e6: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c52eb: test eax, eax
        if (!R.zf) { pc = 0x8c539f; continue; } // 8c52ed: jne 0x8c539f
        pc = 0x8c52f3; continue;
      case 0x8c52f3:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c52f3: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c52f6: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c52f9: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c52fc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c52ff: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5304: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c5307: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c5308: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c530e: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5313: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c5315: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c538a; continue; } // 8c531a: je 0x8c538a
        pc = 0x8c531c; continue;
      case 0x8c531c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c531c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c531f: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5325: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c5327: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c532a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c532d: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c532f: lea eax, [ecx + edx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5332: cmp eax, ebx
        if (R.zf) { pc = 0x8c538a; continue; } // 8c5334: je 0x8c538a
        pc = 0x8c5336; continue;
      case 0x8c5336:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c5336: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c5339: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c533f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c5342: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c5345: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c5348: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c534b: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c5351: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c5352: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8c5357: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c5359: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c5378; continue; } // 8c535e: je 0x8c5378
        pc = 0x8c5360; continue;
      case 0x8c5360:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c5360: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c5363: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c5369: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c536c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c536f: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c5371: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c5373: lea eax, [edx + ecx*4]
        pc = 0x8c537a; continue; // 8c5376: jmp 0x8c537a
      case 0x8c5378:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c5378: xor eax, eax
        pc = 0x8c537a; continue;
      case 0x8c537a:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c537a: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8c5380: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c5381: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c5386: test eax, eax
        if (!R.zf) { pc = 0x8c539f; continue; } // 8c5388: jne 0x8c539f
        pc = 0x8c538a; continue;
      case 0x8c538a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c538a: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c538e: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 8c5391: push ebx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8c5392: add eax, edx
        R.push((R.ebx >>> 0)); // 8c5394: push ebx
        R.push((R.eax >>> 0)); // 8c5395: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c5396: mov ecx, ebp
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c5398: call 0x8bf680
        pc = 0x8c53ac; continue; // 8c539d: jmp 0x8c53ac
      case 0x8c539f:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c539f: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c53a3: mov ecx, ebp
        R.push((R.eax >>> 0)); // 8c53a5: push eax
        R.push((R.esi >>> 0)); // 8c53a6: push esi
        R.call(0x8e1150, { n: 2, thisEcx: false, calleeClean: true }); // 8c53a7: call 0x8e1150
        pc = 0x8c53ac; continue;
      case 0x8c53ac:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c53ac: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c53af: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c53b5: add edx, eax
        R.push((R.ebx >>> 0)); // 8c53b7: push ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c53b8: lea ecx, [eax + eax*8]
        R.push((R.ebx >>> 0)); // 8c53bb: push ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c53bc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c53bf: add ecx, eax
        R.push(0x1); // 8c53c1: push 1
        R.push((R.ebx >>> 0)); // 8c53c3: push ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c53c4: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c53c7: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c53c8: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c53cd: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c53d0: test eax, eax
        if (!R.zf) { pc = 0x8c53e3; continue; } // 8c53d2: jne 0x8c53e3
        pc = 0x8c53d4; continue;
      case 0x8c53d4:
        R.push((R.ebx >>> 0)); // 8c53d4: push ebx
        R.push(0x1); // 8c53d5: push 1
        R.push((R.esi >>> 0)); // 8c53d7: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c53d8: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 8c53da: mov byte ptr [esi + 0x2c], 3
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c53de: call 0x8c6220
        pc = 0x8c53e3; continue;
      case 0x8c53e3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c53e3: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c53e7: mov ecx, dword ptr [ebp + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8c53ea: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c53eb: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c53ed: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x8c4e59; continue; } // 8c53f1: jl 0x8c4e59
        pc = 0x8c53f7; continue;
      case 0x8c53f7:
        R.edi = (R.pop()) | 0; // 8c53f7: pop edi
        R.esi = (R.pop()) | 0; // 8c53f8: pop esi
        R.ebp = (R.pop()) | 0; // 8c53f9: pop ebp
        R.ebx = (R.pop()) | 0; // 8c53fa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c53fb: add esp, 0xc
        return R.ret(1); // 8c53fe: ret 4
      default: throw new Error(`f_8c4e10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
