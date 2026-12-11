// 0x6d9e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4d0=0, 66f4e0=0, 6d5b50=0, 90bde0=2, 90c120=3, 90d130=0, 944c9f=0, 944cff=8t, 944e46=1, 945667=2t, 945a09=1, 945a60=2, 945b00=2, 9469e0=1, 947311=1, 94739c=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6db1e0_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x4, 0x8b, 0xff, 0xeb, 0xa8, 0x6d, 0x0, 0x72, 0xa8, 0x6d, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x7b, 0xaa, 0x6d, 0x0, 0x8, 0xaa, 0x6d, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x18, 0x81, 0xec, 0x58, 0x2, 0x0, 0x0, 0x84, 0xc0, 0x53, 0x55, 0x56, 0x57];
const RO_6db250_1u = [0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x7b, 0xaa, 0x6d, 0x0, 0x8, 0xaa, 0x6d, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x18, 0x81, 0xec, 0x58, 0x2, 0x0, 0x0, 0x84, 0xc0, 0x53, 0x55, 0x56, 0x57, 0xf, 0x84, 0x81, 0x0, 0x0, 0x0, 0x6a, 0x5, 0xe8, 0xd3, 0x1c, 0x23, 0x0, 0x83, 0xc4, 0x4, 0x85, 0xc0, 0x75, 0x73, 0xf, 0xbe, 0x84, 0x24, 0x74, 0x2, 0x0, 0x0, 0x8b, 0xc8, 0xc1, 0xe1, 0x6, 0x3, 0xc8, 0x8d, 0xc, 0x48, 0x8d, 0x14, 0x49, 0x8b, 0x8c, 0x24, 0x6c, 0x2, 0x0, 0x0, 0x8d, 0x14, 0x91, 0xf, 0xbe, 0x8c, 0x24, 0x70, 0x2, 0x0, 0x0, 0x3, 0xd0, 0x8d, 0x34, 0xc9, 0x8d, 0xc, 0xf1, 0x8d, 0x4, 0x11, 0x8b, 0x8c, 0x24, 0x7c, 0x2, 0x0, 0x0, 0x8b, 0x90, 0x90, 0x1, 0x0, 0x0, 0x52, 0x8b, 0x94, 0x24, 0x7c, 0x2, 0x0, 0x0, 0x6a, 0x1, 0x51, 0x8b, 0x88, 0xa0, 0x1, 0x0, 0x0, 0x52, 0x8b, 0x90, 0x9c, 0x1, 0x0, 0x0, 0x8b, 0x80, 0x98, 0x1, 0x0];
const RO_6db290_1u = [0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x0, 0x1, 0x0, 0x1, 0x0, 0x1, 0x1, 0x1, 0x1, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x18, 0x81, 0xec, 0x58, 0x2, 0x0, 0x0, 0x84, 0xc0, 0x53, 0x55, 0x56, 0x57, 0xf, 0x84, 0x81, 0x0, 0x0, 0x0, 0x6a, 0x5, 0xe8, 0xd3, 0x1c, 0x23, 0x0, 0x83, 0xc4, 0x4, 0x85, 0xc0, 0x75, 0x73, 0xf, 0xbe, 0x84, 0x24, 0x74, 0x2, 0x0, 0x0, 0x8b, 0xc8, 0xc1, 0xe1, 0x6, 0x3, 0xc8, 0x8d, 0xc, 0x48, 0x8d, 0x14, 0x49, 0x8b, 0x8c, 0x24, 0x6c, 0x2, 0x0, 0x0, 0x8d, 0x14, 0x91, 0xf, 0xbe, 0x8c, 0x24, 0x70, 0x2, 0x0, 0x0, 0x3, 0xd0, 0x8d, 0x34, 0xc9, 0x8d, 0xc, 0xf1, 0x8d, 0x4, 0x11, 0x8b, 0x8c, 0x24, 0x7c, 0x2, 0x0, 0x0, 0x8b, 0x90, 0x90, 0x1, 0x0, 0x0, 0x52, 0x8b, 0x94, 0x24, 0x7c, 0x2, 0x0, 0x0, 0x6a, 0x1, 0x51, 0x8b, 0x88, 0xa0, 0x1, 0x0, 0x0, 0x52, 0x8b, 0x90, 0x9c, 0x1, 0x0, 0x0, 0x8b, 0x80, 0x98, 0x1, 0x0, 0x0, 0x51, 0x52, 0x50, 0xe8, 0xe7, 0x2d, 0xe6, 0xff, 0x83, 0xc4, 0x1c, 0x5f, 0x5e, 0x5d, 0x5b, 0x81, 0xc4, 0x58, 0x2, 0x0, 0x0, 0xc3, 0xf, 0xbe, 0x84, 0x24, 0x74, 0x2, 0x0, 0x0, 0x8b, 0xc8, 0x8b, 0xbc, 0x24, 0x6c, 0x2, 0x0, 0x0, 0xc1, 0xe1, 0x6, 0x3, 0xc8, 0x8b, 0x9c, 0x24, 0x78, 0x2, 0x0, 0x0, 0x8d, 0xc, 0x48, 0x8d, 0x14, 0x49, 0xf, 0xbe, 0x8c, 0x24, 0x70, 0x2];

export function f_6d9e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d9e50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d9e50:
        R.esp = (R.sub((R.esp >>> 0), 0x60c, 32)) | 0; // 6d9e50: sub esp, 0x60c
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 6d9e56: call 0x66f4d0
        R.sub(R.m.u32(((0xa1599c) | 0) >>> 0), (R.eax >>> 0), 32); // 6d9e5b: cmp dword ptr [0xa1599c], eax
        if (R.zf) { pc = 0x6d9e68; continue; } // 6d9e61: je 0x6d9e68
        pc = 0x6d9e63; continue;
      case 0x6d9e63:
        R.call(0x6d5b50, { n: 0, thisEcx: false, calleeClean: false }); // 6d9e63: call 0x6d5b50
        pc = 0x6d9e68; continue;
      case 0x6d9e68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb6b723) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d9e68: mov al, byte ptr [0xb6b723]
        R.push((R.ebx >>> 0)); // 6d9e6d: push ebx
        R.push((R.ebp >>> 0)); // 6d9e6e: push ebp
        R.push((R.esi >>> 0)); // 6d9e6f: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6d9e70: xor esi, esi
        R.push((R.edi >>> 0)); // 6d9e72: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d9e73: test al, al
        if (!R.zf) { pc = 0x6db190; continue; } // 6d9e75: jne 0x6db190
        pc = 0x6d9e7b; continue;
      case 0x6d9e7b:
        R.eax = (0xb68789) | 0; // 6d9e7b: mov eax, 0xb68789
        pc = 0x6d9e80; continue;
      case 0x6d9e80:
        R.m.w8(((R.eax + -0x1) | 0) >>> 0, 0xff); // 6d9e80: mov byte ptr [eax - 1], 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6d9e84: mov byte ptr [eax], 0
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x0); // 6d9e87: mov byte ptr [eax + 1], 0
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 6d9e8b: mov byte ptr [eax + 2], 0
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x0); // 6d9e8f: mov byte ptr [eax + 6], 0
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x0); // 6d9e93: mov byte ptr [eax + 3], 0
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x0); // 6d9e97: mov byte ptr [eax + 4], 0
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 6d9e9b: mov byte ptr [eax + 5], 0
        R.m.w32(((R.eax + 0x7) | 0) >>> 0, (R.esi >>> 0)); // 6d9e9f: mov dword ptr [eax + 7], esi
        R.m.w16(((R.eax + 0xb) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6d9ea2: mov word ptr [eax + 0xb], si
        R.m.w32(((R.eax + 0xd) | 0) >>> 0, (R.esi >>> 0)); // 6d9ea6: mov dword ptr [eax + 0xd], esi
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 6d9ea9: add eax, 0x12
        R.sub((R.eax >>> 0), 0xb6b723, 32); // 6d9eac: cmp eax, 0xb6b723
        if (R.cL) { pc = 0x6d9e80; continue; } // 6d9eb1: jl 0x6d9e80
        pc = 0x6d9eb3; continue;
      case 0x6d9eb3:
        R.call(0x66f4d0, { n: 0, thisEcx: false, calleeClean: false }); // 6d9eb3: call 0x66f4d0
        R.m.w32(((0xa1599c) | 0) >>> 0, (R.eax >>> 0)); // 6d9eb8: mov dword ptr [0xa1599c], eax
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6d9ebd: add eax, -2
        R.sub((R.eax >>> 0), 0xa, 32); // 6d9ec0: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6d9f8c; continue; } // 6d9ec3: ja 0x6d9f8c
        pc = 0x6d9ec9; continue;
      case 0x6d9ec9:
        pc = [0x6d9ed0, 0x6d9edc, 0x6d9ee8, 0x6d9ef4, 0x6d9f30, 0x6d9f00, 0x6d9f0c, 0x6d9f18, 0x6d9f24, 0x6d9f3c, 0x6d9f48][R.eax >>> 0]; continue; // 6d9ec9: jmp dword ptr [eax*4 + 0x6db19c]
      case 0x6d9ed0:
        R.push(0x9899fc); // 6d9ed0: push 0x9899fc
        R.push(0xa15cec); // 6d9ed5: push 0xa15cec
        pc = 0x6d9f52; continue; // 6d9eda: jmp 0x6d9f52
      case 0x6d9edc:
        R.push(0x9899fc); // 6d9edc: push 0x9899fc
        R.push(0xa15cdc); // 6d9ee1: push 0xa15cdc
        pc = 0x6d9f52; continue; // 6d9ee6: jmp 0x6d9f52
      case 0x6d9ee8:
        R.push(0x9899fc); // 6d9ee8: push 0x9899fc
        R.push(0xa15ccc); // 6d9eed: push 0xa15ccc
        pc = 0x6d9f52; continue; // 6d9ef2: jmp 0x6d9f52
      case 0x6d9ef4:
        R.push(0x9899fc); // 6d9ef4: push 0x9899fc
        R.push(0xa15cbc); // 6d9ef9: push 0xa15cbc
        pc = 0x6d9f52; continue; // 6d9efe: jmp 0x6d9f52
      case 0x6d9f00:
        R.push(0x9899fc); // 6d9f00: push 0x9899fc
        R.push(0xa15cac); // 6d9f05: push 0xa15cac
        pc = 0x6d9f52; continue; // 6d9f0a: jmp 0x6d9f52
      case 0x6d9f0c:
        R.push(0x9899fc); // 6d9f0c: push 0x9899fc
        R.push(0xa15c9c); // 6d9f11: push 0xa15c9c
        pc = 0x6d9f52; continue; // 6d9f16: jmp 0x6d9f52
      case 0x6d9f18:
        R.push(0x9899fc); // 6d9f18: push 0x9899fc
        R.push(0xa15c8c); // 6d9f1d: push 0xa15c8c
        pc = 0x6d9f52; continue; // 6d9f22: jmp 0x6d9f52
      case 0x6d9f24:
        R.push(0x9899fc); // 6d9f24: push 0x9899fc
        R.push(0xa15c7c); // 6d9f29: push 0xa15c7c
        pc = 0x6d9f52; continue; // 6d9f2e: jmp 0x6d9f52
      case 0x6d9f30:
        R.push(0x9899fc); // 6d9f30: push 0x9899fc
        R.push(0xa15c6c); // 6d9f35: push 0xa15c6c
        pc = 0x6d9f52; continue; // 6d9f3a: jmp 0x6d9f52
      case 0x6d9f3c:
        R.push(0x9899fc); // 6d9f3c: push 0x9899fc
        R.push(0xa15c5c); // 6d9f41: push 0xa15c5c
        pc = 0x6d9f52; continue; // 6d9f46: jmp 0x6d9f52
      case 0x6d9f48:
        R.push(0x9899fc); // 6d9f48: push 0x9899fc
        R.push(0xa15c4c); // 6d9f4d: push 0xa15c4c
        pc = 0x6d9f52; continue;
      case 0x6d9f52:
        R.push(0x9b5348); // 6d9f52: push 0x9b5348
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d9f57: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9f5c: add esp, 8
        R.push((R.eax >>> 0)); // 6d9f5f: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 6d9f60: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 6d9f65: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9f67: add esp, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 6d9f6a: cmp ebp, esi
        if (R.zf) { pc = 0x6d9f90; continue; } // 6d9f6c: je 0x6d9f90
        pc = 0x6d9f6e; continue;
      case 0x6d9f6e:
        R.m.w8(((0xb6b723) | 0) >>> 0, 0x1); // 6d9f6e: mov byte ptr [0xb6b723], 1
        pc = 0x6d9f75; continue;
      case 0x6d9f75:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d9f75: mov al, byte ptr [ebp + 0xc]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6d9f78: or edi, 0xffffffff
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6d9f7b: test al, 0x10
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6d9f7d: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x6daaac; continue; } // 6d9f81: jne 0x6daaac
        pc = 0x6d9f87; continue;
      case 0x6d9f87:
        pc = 0x6da03d; continue; // 6d9f87: jmp 0x6da03d
      case 0x6d9f8c:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d9f8c: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6d9f90; continue;
      case 0x6d9f90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb6b723) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d9f90: mov al, byte ptr [0xb6b723]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d9f95: test al, al
        if (!R.zf) { pc = 0x6d9f75; continue; } // 6d9f97: jne 0x6d9f75
        pc = 0x6d9f99; continue;
      case 0x6d9f99:
        R.push(0x9899fc); // 6d9f99: push 0x9899fc
        R.push(0xa15c3c); // 6d9f9e: push 0xa15c3c
        R.push(0x9b5348); // 6d9fa3: push 0x9b5348
        R.m.w8(((0xb6b723) | 0) >>> 0, 0x1); // 6d9fa8: mov byte ptr [0xb6b723], 1
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6d9faf: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9fb4: add esp, 8
        R.push((R.eax >>> 0)); // 6d9fb7: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 6d9fb8: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 6d9fbd: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d9fbf: add esp, 8
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 6d9fc2: cmp ebp, esi
        if (!R.zf) { pc = 0x6d9f75; continue; } // 6d9fc4: jne 0x6d9f75
        pc = 0x6d9fc6; continue;
      case 0x6d9fc6:
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 6d9fc6: lea eax, [esp + 0x31c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 6d9fcd: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 6d9fd4: push eax
        R.push((R.ecx >>> 0)); // 6d9fd5: push ecx
        R.push((R.esi >>> 0)); // 6d9fd6: push esi
        R.push((R.esi >>> 0)); // 6d9fd7: push esi
        R.push(0xa159b0); // 6d9fd8: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6d9fdd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6d9fe2: add esp, 0x14
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 6d9fe5: lea edx, [esp + 0x31c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 6d9fec: lea eax, [esp + 0x21c]
        R.push(0xcc4); // 6d9ff3: push 0xcc4
        R.push((R.edx >>> 0)); // 6d9ff8: push edx
        R.push((R.eax >>> 0)); // 6d9ff9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6d9ffa: call 0x90d130
        R.push((R.eax >>> 0)); // 6d9fff: push eax
        R.push(0x9870e8); // 6da000: push 0x9870e8
        R.push(0xae24d0); // 6da005: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6da00a: call 0x944c9f
        R.push((R.esi >>> 0)); // 6da00f: push esi
        R.push(0xae24d0); // 6da010: push 0xae24d0
        R.push(0x9870e0); // 6da015: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6da01a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6da01f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6da022: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6da028: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6da02d: call 0x5a8f60
        R.push(0xffffffff); // 6da032: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6da034: call 0x945934
        pc = 0x6da039; continue;
      case 0x6da039:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6da039: mov edi, dword ptr [esp + 0x10]
        pc = 0x6da03d; continue;
      case 0x6da03d:
        R.push((R.ebp >>> 0)); // 6da03d: push ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6da03e: xor esi, esi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da040: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da045: add esp, 4
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da048: cmp eax, -1
        if (R.zf) { pc = 0x6daaa2; continue; } // 6da04b: je 0x6daaa2
        pc = 0x6da051; continue;
      case 0x6da051:
        R.ecx = (((R.eax + -0xd) | 0)) | 0; // 6da051: lea ecx, [eax - 0xd]
        R.sub((R.ecx >>> 0), 0x65, 32); // 6da054: cmp ecx, 0x65
        if (!R.cBE) { pc = 0x6daa8a; continue; } // 6da057: ja 0x6daa8a
        pc = 0x6da05d; continue;
      case 0x6da05d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6da05d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6db1e0_1u, 0x6db1e0, 1, ((R.ecx + 0x6db1e0) | 0))) & 0xff) << 0)) | 0; // 6da05f: mov dl, byte ptr [ecx + 0x6db1e0]
        pc = [0x6daaa2, 0x6da06c, 0x6da4e2, 0x6da767, 0x6da8fd, 0x6daa8a][R.edx >>> 0]; continue; // 6da065: jmp dword ptr [edx*4 + 0x6db1c8]
      case 0x6da06c:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 6da06c: cmp edi, -1
        if (R.zf) { pc = 0x6da0a9; continue; } // 6da06f: je 0x6da0a9
        pc = 0x6da071; continue;
      case 0x6da071:
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 6da071: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6da074: shl eax, 1
        R.ebx = (R.m.u32(((R.eax + 0xb68790) | 0) >>> 0)) | 0; // 6da076: mov ebx, dword ptr [eax + 0xb68790]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 6da07c: cmp ebx, esi
        if (R.zf) { pc = 0x6dab25; continue; } // 6da07e: je 0x6dab25
        pc = 0x6da084; continue;
      case 0x6da084:
        R.edx = (((R.m.u16(((R.eax + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da084: movsx edx, word ptr [eax + 0xb68794]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6da08b: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 6da08d: cmp edx, esi
        if (R.cLE) { pc = 0x6da0a9; continue; } // 6da08f: jle 0x6da0a9
        pc = 0x6da091; continue;
      case 0x6da091:
        R.eax = (((R.ebx + 0x108) | 0)) | 0; // 6da091: lea eax, [ebx + 0x108]
        pc = 0x6da097; continue;
      case 0x6da097:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 6da097: cmp dword ptr [eax], esi
        if (R.zf) { pc = 0x6daba2; continue; } // 6da099: je 0x6daba2
        pc = 0x6da09f; continue;
      case 0x6da09f:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6da09f: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x110, 32)) | 0; // 6da0a0: add eax, 0x110
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6da0a5: cmp ecx, edx
        if (R.cL) { pc = 0x6da097; continue; } // 6da0a7: jl 0x6da097
        pc = 0x6da0a9; continue;
      case 0x6da0a9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da0a9: xor edi, edi
        pc = 0x6da0ab; continue;
      case 0x6da0ab:
        R.push((R.ebp >>> 0)); // 6da0ab: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da0ac: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da0b1: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da0b4: cmp eax, 0x20
        if (R.zf) { pc = 0x6da0be; continue; } // 6da0b7: je 0x6da0be
        pc = 0x6da0b9; continue;
      case 0x6da0b9:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da0b9: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da0c3; continue; } // 6da0bc: jne 0x6da0c3
        pc = 0x6da0be; continue;
      case 0x6da0be:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da0be: cmp eax, -1
        if (!R.zf) { pc = 0x6da0ab; continue; } // 6da0c1: jne 0x6da0ab
        pc = 0x6da0c3; continue;
      case 0x6da0c3:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da0c3: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da0e7; continue; } // 6da0c6: je 0x6da0e7
        pc = 0x6da0c8; continue;
      case 0x6da0c8:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da0c8: cmp eax, 0xa
        if (R.zf) { pc = 0x6da0e7; continue; } // 6da0cb: je 0x6da0e7
        pc = 0x6da0cd; continue;
      case 0x6da0cd:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da0cd: cmp eax, -1
        if (R.zf) { pc = 0x6da0e7; continue; } // 6da0d0: je 0x6da0e7
        pc = 0x6da0d2; continue;
      case 0x6da0d2:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da0d2: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da0d8: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da0d9: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da0da: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da0df: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da0e2: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da0c8; continue; } // 6da0e5: jne 0x6da0c8
        pc = 0x6da0e7; continue;
      case 0x6da0e7:
        R.push(0xde1f64); // 6da0e7: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da0ec: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x947311, { n: 1, thisEcx: false, calleeClean: false }); // 6da0f3: call 0x947311
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da0f8: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6da0fb: cmp eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6da0fd: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x6dac1f; continue; } // 6da101: jl 0x6dac1f
        pc = 0x6da107; continue;
      case 0x6da107:
        R.sub((R.eax >>> 0), 0x2a5, 32); // 6da107: cmp eax, 0x2a5
        if (!R.cL) { pc = 0x6dac1f; continue; } // 6da10c: jge 0x6dac1f
        pc = 0x6da112; continue;
      case 0x6da112:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da112: xor edi, edi
        pc = 0x6da114; continue;
      case 0x6da114:
        R.push((R.ebp >>> 0)); // 6da114: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da115: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da11a: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da11d: cmp eax, 0x20
        if (R.zf) { pc = 0x6da127; continue; } // 6da120: je 0x6da127
        pc = 0x6da122; continue;
      case 0x6da122:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da122: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da12c; continue; } // 6da125: jne 0x6da12c
        pc = 0x6da127; continue;
      case 0x6da127:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da127: cmp eax, -1
        if (!R.zf) { pc = 0x6da114; continue; } // 6da12a: jne 0x6da114
        pc = 0x6da12c; continue;
      case 0x6da12c:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da12c: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da150; continue; } // 6da12f: je 0x6da150
        pc = 0x6da131; continue;
      case 0x6da131:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da131: cmp eax, 0xa
        if (R.zf) { pc = 0x6da150; continue; } // 6da134: je 0x6da150
        pc = 0x6da136; continue;
      case 0x6da136:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da136: cmp eax, -1
        if (R.zf) { pc = 0x6da150; continue; } // 6da139: je 0x6da150
        pc = 0x6da13b; continue;
      case 0x6da13b:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da13b: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da141: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da142: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da143: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da148: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da14b: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da131; continue; } // 6da14e: jne 0x6da131
        pc = 0x6da150; continue;
      case 0x6da150:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6da150: mov esi, dword ptr [esp + 0x10]
        R.push(0xde1f64); // 6da154: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da159: mov byte ptr [edi + 0xde1f64], 0
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 6da160: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 6da163: shl esi, 1
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da165: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da16a: push ebp
        R.m.w8(((R.esi + 0xb68788) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da16b: mov byte ptr [esi + 0xb68788], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da171: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da173: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da178: add esp, 8
        pc = 0x6da17b; continue;
      case 0x6da17b:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da17b: cmp eax, 0x20
        if (R.zf) { pc = 0x6da185; continue; } // 6da17e: je 0x6da185
        pc = 0x6da180; continue;
      case 0x6da180:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da180: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da195; continue; } // 6da183: jne 0x6da195
        pc = 0x6da185; continue;
      case 0x6da185:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da185: cmp eax, -1
        if (R.zf) { pc = 0x6da195; continue; } // 6da188: je 0x6da195
        pc = 0x6da18a; continue;
      case 0x6da18a:
        R.push((R.ebp >>> 0)); // 6da18a: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da18b: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da190: add esp, 4
        pc = 0x6da17b; continue; // 6da193: jmp 0x6da17b
      case 0x6da195:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da195: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da1b9; continue; } // 6da198: je 0x6da1b9
        pc = 0x6da19a; continue;
      case 0x6da19a:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da19a: cmp eax, 0xa
        if (R.zf) { pc = 0x6da1b9; continue; } // 6da19d: je 0x6da1b9
        pc = 0x6da19f; continue;
      case 0x6da19f:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da19f: cmp eax, -1
        if (R.zf) { pc = 0x6da1b9; continue; } // 6da1a2: je 0x6da1b9
        pc = 0x6da1a4; continue;
      case 0x6da1a4:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da1a4: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da1aa: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da1ab: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da1ac: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da1b1: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da1b4: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da19a; continue; } // 6da1b7: jne 0x6da19a
        pc = 0x6da1b9; continue;
      case 0x6da1b9:
        R.push(0xde1f64); // 6da1b9: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da1be: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da1c5: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da1ca: push ebp
        R.m.w8(((R.esi + 0xb68789) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da1cb: mov byte ptr [esi + 0xb68789], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da1d1: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da1d3: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da1d8: add esp, 8
        pc = 0x6da1db; continue;
      case 0x6da1db:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da1db: cmp eax, 0x20
        if (R.zf) { pc = 0x6da1e5; continue; } // 6da1de: je 0x6da1e5
        pc = 0x6da1e0; continue;
      case 0x6da1e0:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da1e0: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da1f5; continue; } // 6da1e3: jne 0x6da1f5
        pc = 0x6da1e5; continue;
      case 0x6da1e5:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da1e5: cmp eax, -1
        if (R.zf) { pc = 0x6da1f5; continue; } // 6da1e8: je 0x6da1f5
        pc = 0x6da1ea; continue;
      case 0x6da1ea:
        R.push((R.ebp >>> 0)); // 6da1ea: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da1eb: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da1f0: add esp, 4
        pc = 0x6da1db; continue; // 6da1f3: jmp 0x6da1db
      case 0x6da1f5:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da1f5: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da219; continue; } // 6da1f8: je 0x6da219
        pc = 0x6da1fa; continue;
      case 0x6da1fa:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da1fa: cmp eax, 0xa
        if (R.zf) { pc = 0x6da219; continue; } // 6da1fd: je 0x6da219
        pc = 0x6da1ff; continue;
      case 0x6da1ff:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da1ff: cmp eax, -1
        if (R.zf) { pc = 0x6da219; continue; } // 6da202: je 0x6da219
        pc = 0x6da204; continue;
      case 0x6da204:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da204: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da20a: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da20b: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da20c: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da211: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da214: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da1fa; continue; } // 6da217: jne 0x6da1fa
        pc = 0x6da219; continue;
      case 0x6da219:
        R.push(0xde1f64); // 6da219: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da21e: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da225: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da22a: push ebp
        R.m.w8(((R.esi + 0xb6878a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da22b: mov byte ptr [esi + 0xb6878a], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da231: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da233: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da238: add esp, 8
        pc = 0x6da23b; continue;
      case 0x6da23b:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da23b: cmp eax, 0x20
        if (R.zf) { pc = 0x6da245; continue; } // 6da23e: je 0x6da245
        pc = 0x6da240; continue;
      case 0x6da240:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da240: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da255; continue; } // 6da243: jne 0x6da255
        pc = 0x6da245; continue;
      case 0x6da245:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da245: cmp eax, -1
        if (R.zf) { pc = 0x6da255; continue; } // 6da248: je 0x6da255
        pc = 0x6da24a; continue;
      case 0x6da24a:
        R.push((R.ebp >>> 0)); // 6da24a: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da24b: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da250: add esp, 4
        pc = 0x6da23b; continue; // 6da253: jmp 0x6da23b
      case 0x6da255:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da255: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da279; continue; } // 6da258: je 0x6da279
        pc = 0x6da25a; continue;
      case 0x6da25a:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da25a: cmp eax, 0xa
        if (R.zf) { pc = 0x6da279; continue; } // 6da25d: je 0x6da279
        pc = 0x6da25f; continue;
      case 0x6da25f:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da25f: cmp eax, -1
        if (R.zf) { pc = 0x6da279; continue; } // 6da262: je 0x6da279
        pc = 0x6da264; continue;
      case 0x6da264:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da264: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da26a: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da26b: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da26c: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da271: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da274: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da25a; continue; } // 6da277: jne 0x6da25a
        pc = 0x6da279; continue;
      case 0x6da279:
        R.push(0xde1f64); // 6da279: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da27e: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da285: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da28a: push ebp
        R.m.w8(((R.esi + 0xb6878b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da28b: mov byte ptr [esi + 0xb6878b], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da291: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da293: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da298: add esp, 8
        pc = 0x6da29b; continue;
      case 0x6da29b:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da29b: cmp eax, 0x20
        if (R.zf) { pc = 0x6da2a5; continue; } // 6da29e: je 0x6da2a5
        pc = 0x6da2a0; continue;
      case 0x6da2a0:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da2a0: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da2b5; continue; } // 6da2a3: jne 0x6da2b5
        pc = 0x6da2a5; continue;
      case 0x6da2a5:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da2a5: cmp eax, -1
        if (R.zf) { pc = 0x6da2b5; continue; } // 6da2a8: je 0x6da2b5
        pc = 0x6da2aa; continue;
      case 0x6da2aa:
        R.push((R.ebp >>> 0)); // 6da2aa: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da2ab: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da2b0: add esp, 4
        pc = 0x6da29b; continue; // 6da2b3: jmp 0x6da29b
      case 0x6da2b5:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da2b5: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da2d9; continue; } // 6da2b8: je 0x6da2d9
        pc = 0x6da2ba; continue;
      case 0x6da2ba:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da2ba: cmp eax, 0xa
        if (R.zf) { pc = 0x6da2d9; continue; } // 6da2bd: je 0x6da2d9
        pc = 0x6da2bf; continue;
      case 0x6da2bf:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da2bf: cmp eax, -1
        if (R.zf) { pc = 0x6da2d9; continue; } // 6da2c2: je 0x6da2d9
        pc = 0x6da2c4; continue;
      case 0x6da2c4:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da2c4: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da2ca: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da2cb: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da2cc: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da2d1: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da2d4: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da2ba; continue; } // 6da2d7: jne 0x6da2ba
        pc = 0x6da2d9; continue;
      case 0x6da2d9:
        R.push(0xde1f64); // 6da2d9: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da2de: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 1, thisEcx: false, calleeClean: false }); // 6da2e5: call 0x94739c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da2ea: add esp, 4
        R.m.w8(((R.esi + 0xb6878c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da2ed: mov byte ptr [esi + 0xb6878c], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da2f3: test al, al
        if (!R.cL) { pc = 0x6da2fe; continue; } // 6da2f5: jge 0x6da2fe
        pc = 0x6da2f7; continue;
      case 0x6da2f7:
        R.m.w8(((R.esi + 0xb6878c) | 0) >>> 0, 0x0); // 6da2f7: mov byte ptr [esi + 0xb6878c], 0
        pc = 0x6da2fe; continue;
      case 0x6da2fe:
        R.sub(R.m.u8(((R.esi + 0xb6878c) | 0) >>> 0), 0xc, 8); // 6da2fe: cmp byte ptr [esi + 0xb6878c], 0xc
        if (R.cL) { pc = 0x6da30e; continue; } // 6da305: jl 0x6da30e
        pc = 0x6da307; continue;
      case 0x6da307:
        R.m.w8(((R.esi + 0xb6878c) | 0) >>> 0, 0xb); // 6da307: mov byte ptr [esi + 0xb6878c], 0xb
        pc = 0x6da30e; continue;
      case 0x6da30e:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da30e: xor edi, edi
        pc = 0x6da310; continue;
      case 0x6da310:
        R.push((R.ebp >>> 0)); // 6da310: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da311: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da316: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da319: cmp eax, 0x20
        if (R.zf) { pc = 0x6da323; continue; } // 6da31c: je 0x6da323
        pc = 0x6da31e; continue;
      case 0x6da31e:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da31e: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da328; continue; } // 6da321: jne 0x6da328
        pc = 0x6da323; continue;
      case 0x6da323:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da323: cmp eax, -1
        if (!R.zf) { pc = 0x6da310; continue; } // 6da326: jne 0x6da310
        pc = 0x6da328; continue;
      case 0x6da328:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da328: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da34c; continue; } // 6da32b: je 0x6da34c
        pc = 0x6da32d; continue;
      case 0x6da32d:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da32d: cmp eax, 0xa
        if (R.zf) { pc = 0x6da34c; continue; } // 6da330: je 0x6da34c
        pc = 0x6da332; continue;
      case 0x6da332:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da332: cmp eax, -1
        if (R.zf) { pc = 0x6da34c; continue; } // 6da335: je 0x6da34c
        pc = 0x6da337; continue;
      case 0x6da337:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da337: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da33d: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da33e: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da33f: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da344: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da347: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da32d; continue; } // 6da34a: jne 0x6da32d
        pc = 0x6da34c; continue;
      case 0x6da34c:
        R.push(0xde1f64); // 6da34c: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da351: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da358: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da35d: push ebp
        R.m.w8(((R.esi + 0xb6878d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da35e: mov byte ptr [esi + 0xb6878d], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da364: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da366: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da36b: add esp, 8
        pc = 0x6da36e; continue;
      case 0x6da36e:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da36e: cmp eax, 0x20
        if (R.zf) { pc = 0x6da378; continue; } // 6da371: je 0x6da378
        pc = 0x6da373; continue;
      case 0x6da373:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da373: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da388; continue; } // 6da376: jne 0x6da388
        pc = 0x6da378; continue;
      case 0x6da378:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da378: cmp eax, -1
        if (R.zf) { pc = 0x6da388; continue; } // 6da37b: je 0x6da388
        pc = 0x6da37d; continue;
      case 0x6da37d:
        R.push((R.ebp >>> 0)); // 6da37d: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da37e: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da383: add esp, 4
        pc = 0x6da36e; continue; // 6da386: jmp 0x6da36e
      case 0x6da388:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da388: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da3ac; continue; } // 6da38b: je 0x6da3ac
        pc = 0x6da38d; continue;
      case 0x6da38d:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da38d: cmp eax, 0xa
        if (R.zf) { pc = 0x6da3ac; continue; } // 6da390: je 0x6da3ac
        pc = 0x6da392; continue;
      case 0x6da392:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da392: cmp eax, -1
        if (R.zf) { pc = 0x6da3ac; continue; } // 6da395: je 0x6da3ac
        pc = 0x6da397; continue;
      case 0x6da397:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da397: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da39d: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da39e: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da39f: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da3a4: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da3a7: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da38d; continue; } // 6da3aa: jne 0x6da38d
        pc = 0x6da3ac; continue;
      case 0x6da3ac:
        R.push(0xde1f64); // 6da3ac: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da3b1: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da3b8: call 0x94739c
        R.push((R.ebp >>> 0)); // 6da3bd: push ebp
        R.m.w8(((R.esi + 0xb6878e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da3be: mov byte ptr [esi + 0xb6878e], al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da3c4: xor edi, edi
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da3c6: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da3cb: add esp, 8
        pc = 0x6da3ce; continue;
      case 0x6da3ce:
        R.ebx = ((R.eax >>> 0)) | 0; // 6da3ce: mov ebx, eax
        R.sub((R.ebx >>> 0), 0x20, 32); // 6da3d0: cmp ebx, 0x20
        if (R.zf) { pc = 0x6da3da; continue; } // 6da3d3: je 0x6da3da
        pc = 0x6da3d5; continue;
      case 0x6da3d5:
        R.sub((R.ebx >>> 0), 0xd, 32); // 6da3d5: cmp ebx, 0xd
        if (!R.zf) { pc = 0x6da3ea; continue; } // 6da3d8: jne 0x6da3ea
        pc = 0x6da3da; continue;
      case 0x6da3da:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 6da3da: cmp ebx, -1
        if (R.zf) { pc = 0x6da3ea; continue; } // 6da3dd: je 0x6da3ea
        pc = 0x6da3df; continue;
      case 0x6da3df:
        R.push((R.ebp >>> 0)); // 6da3df: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da3e0: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da3e5: add esp, 4
        pc = 0x6da3ce; continue; // 6da3e8: jmp 0x6da3ce
      case 0x6da3ea:
        R.sub((R.ebx >>> 0), 0x2c, 32); // 6da3ea: cmp ebx, 0x2c
        if (R.zf) { pc = 0x6da410; continue; } // 6da3ed: je 0x6da410
        pc = 0x6da3ef; continue;
      case 0x6da3ef:
        R.sub((R.ebx >>> 0), 0xa, 32); // 6da3ef: cmp ebx, 0xa
        if (R.zf) { pc = 0x6da410; continue; } // 6da3f2: je 0x6da410
        pc = 0x6da3f4; continue;
      case 0x6da3f4:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 6da3f4: cmp ebx, -1
        if (R.zf) { pc = 0x6da410; continue; } // 6da3f7: je 0x6da410
        pc = 0x6da3f9; continue;
      case 0x6da3f9:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6da3f9: mov byte ptr [edi + 0xde1f64], bl
        R.push((R.ebp >>> 0)); // 6da3ff: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da400: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da401: call 0x9469e0
        R.ebx = ((R.eax >>> 0)) | 0; // 6da406: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da408: add esp, 4
        R.sub((R.ebx >>> 0), 0x2c, 32); // 6da40b: cmp ebx, 0x2c
        if (!R.zf) { pc = 0x6da3ef; continue; } // 6da40e: jne 0x6da3ef
        pc = 0x6da410; continue;
      case 0x6da410:
        R.push(0xde1f64); // 6da410: push 0xde1f64
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da415: mov byte ptr [edi + 0xde1f64], 0
        R.call(0x94739c, { n: 1, thisEcx: false, calleeClean: false }); // 6da41c: call 0x94739c
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da421: add esp, 4
        R.sub((R.ebx >>> 0), 0xa, 32); // 6da424: cmp ebx, 0xa
        R.m.w8(((R.esi + 0xb6878f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da427: mov byte ptr [esi + 0xb6878f], al
        if (R.zf) { pc = 0x6da444; continue; } // 6da42d: je 0x6da444
        pc = 0x6da42f; continue;
      case 0x6da42f:
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 6da42f: cmp ebx, -1
        if (R.zf) { pc = 0x6da444; continue; } // 6da432: je 0x6da444
        pc = 0x6da434; continue;
      case 0x6da434:
        R.push((R.ebp >>> 0)); // 6da434: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da435: call 0x9469e0
        R.ebx = ((R.eax >>> 0)) | 0; // 6da43a: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da43c: add esp, 4
        R.sub((R.ebx >>> 0), 0xa, 32); // 6da43f: cmp ebx, 0xa
        if (!R.zf) { pc = 0x6da42f; continue; } // 6da442: jne 0x6da42f
        pc = 0x6da444; continue;
      case 0x6da444:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb6878a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6da444: mov al, byte ptr [esi + 0xb6878a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da44a: test al, al
        if (R.zf) { pc = 0x6daaa2; continue; } // 6da44c: je 0x6daaa2
        pc = 0x6da452; continue;
      case 0x6da452:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb68788) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6da452: mov al, byte ptr [esi + 0xb68788]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da458: test al, al
        if (!R.zf) { pc = 0x6daaa2; continue; } // 6da45a: jne 0x6daaa2
        pc = 0x6da460; continue;
      case 0x6da460:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6da460: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 6da464: push eax
        R.push(0xa15bf0); // 6da465: push 0xa15bf0
        R.push(0xde1f64); // 6da46a: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6da46f: call 0x944c9f
        R.ecx = (((R.esp + 0x228) | 0)) | 0; // 6da474: lea ecx, [esp + 0x228]
        R.edx = (((R.esp + 0x328) | 0)) | 0; // 6da47b: lea edx, [esp + 0x328]
        R.push((R.ecx >>> 0)); // 6da482: push ecx
        R.push((R.edx >>> 0)); // 6da483: push edx
        R.push(0x0); // 6da484: push 0
        R.push(0x0); // 6da486: push 0
        R.push(0xa159b0); // 6da488: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6da48d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6da492: add esp, 0x20
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 6da495: lea eax, [esp + 0x21c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 6da49c: lea ecx, [esp + 0x31c]
        R.push(0xd40); // 6da4a3: push 0xd40
        R.push((R.eax >>> 0)); // 6da4a8: push eax
        R.push((R.ecx >>> 0)); // 6da4a9: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6da4aa: call 0x90d130
        R.push((R.eax >>> 0)); // 6da4af: push eax
        R.push(0x9870e8); // 6da4b0: push 0x9870e8
        R.push(0xae24d0); // 6da4b5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6da4ba: call 0x944c9f
        R.push(0x0); // 6da4bf: push 0
        R.push(0xae24d0); // 6da4c1: push 0xae24d0
        R.push(0x9870e0); // 6da4c6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6da4cb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6da4d0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6da4d3: mov dword ptr [0xb67a34], 0
        pc = 0x6daaa2; continue; // 6da4dd: jmp 0x6daaa2
      case 0x6da4e2:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 6da4e2: cmp edi, -1
        if (R.zf) { pc = 0x6dac9c; continue; } // 6da4e5: je 0x6dac9c
        pc = 0x6da4eb; continue;
      case 0x6da4eb:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6da4eb: mov esi, dword ptr [esp + 0x10]
        R.esi = (((R.esi + R.esi * 8) | 0)) | 0; // 6da4ef: lea esi, [esi + esi*8]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 6da4f2: shl esi, 1
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da4f4: movsx eax, word ptr [esi + 0xb68794]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6da4fb: inc eax
        R.edx = ((R.eax >>> 0)) | 0; // 6da4fc: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da4fe: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da501: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0xb68790) | 0) >>> 0)) | 0; // 6da503: mov eax, dword ptr [esi + 0xb68790]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da509: shl edx, 4
        R.push((R.edx >>> 0)); // 6da50c: push edx
        R.push((R.eax >>> 0)); // 6da50d: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 6da50e: call 0x945667
        R.edi = ((R.eax >>> 0)) | 0; // 6da513: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da515: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6da518: test edi, edi
        if (R.zf) { pc = 0x6dad09; continue; } // 6da51a: je 0x6dad09
        pc = 0x6da520; continue;
      case 0x6da520:
        R.m.w32(((R.esi + 0xb68790) | 0) >>> 0, (R.edi >>> 0)); // 6da520: mov dword ptr [esi + 0xb68790], edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6da526: xor ebx, ebx
        pc = 0x6da528; continue;
      case 0x6da528:
        R.push((R.ebp >>> 0)); // 6da528: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da529: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da52e: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da531: cmp eax, 0x20
        if (R.zf) { pc = 0x6da53b; continue; } // 6da534: je 0x6da53b
        pc = 0x6da536; continue;
      case 0x6da536:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da536: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da540; continue; } // 6da539: jne 0x6da540
        pc = 0x6da53b; continue;
      case 0x6da53b:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da53b: cmp eax, -1
        if (!R.zf) { pc = 0x6da528; continue; } // 6da53e: jne 0x6da528
        pc = 0x6da540; continue;
      case 0x6da540:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da540: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da564; continue; } // 6da543: je 0x6da564
        pc = 0x6da545; continue;
      case 0x6da545:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da545: cmp eax, 0xa
        if (R.zf) { pc = 0x6da564; continue; } // 6da548: je 0x6da564
        pc = 0x6da54a; continue;
      case 0x6da54a:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da54a: cmp eax, -1
        if (R.zf) { pc = 0x6da564; continue; } // 6da54d: je 0x6da564
        pc = 0x6da54f; continue;
      case 0x6da54f:
        R.m.w8(((R.ebx + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da54f: mov byte ptr [ebx + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da555: push ebp
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6da556: inc ebx
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da557: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da55c: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da55f: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da545; continue; } // 6da562: jne 0x6da545
        pc = 0x6da564; continue;
      case 0x6da564:
        R.push(0xde1f64); // 6da564: push 0xde1f64
        R.m.w8(((R.ebx + 0xde1f64) | 0) >>> 0, 0x0); // 6da569: mov byte ptr [ebx + 0xde1f64], 0
        R.call(0x94739c, { n: 1, thisEcx: false, calleeClean: false }); // 6da570: call 0x94739c
        R.ecx = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da575: movsx ecx, word ptr [esi + 0xb68794]
        R.edx = ((R.ecx >>> 0)) | 0; // 6da57c: mov edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da57e: add esp, 4
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da581: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da584: add edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da586: shl edx, 4
        R.m.w16(((R.edx + R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6da589: mov word ptr [edx + edi], ax
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da58d: movsx eax, word ptr [esi + 0xb68794]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da594: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da596: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da599: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da59b: shl ecx, 4
        R.eax = (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da59e: movsx eax, word ptr [ecx + edi]
        R.ecx = (R.m.u32(((R.esi + 0xb68796) | 0) >>> 0)) | 0; // 6da5a2: mov ecx, dword ptr [esi + 0xb68796]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6da5a8: cmp ecx, eax
        if (R.cLE) { pc = 0x6da5ae; continue; } // 6da5aa: jle 0x6da5ae
        pc = 0x6da5ac; continue;
      case 0x6da5ac:
        R.eax = ((R.ecx >>> 0)) | 0; // 6da5ac: mov eax, ecx
        pc = 0x6da5ae; continue;
      case 0x6da5ae:
        R.m.w32(((R.esi + 0xb68796) | 0) >>> 0, (R.eax >>> 0)); // 6da5ae: mov dword ptr [esi + 0xb68796], eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6da5b4: xor ebx, ebx
        pc = 0x6da5b6; continue;
      case 0x6da5b6:
        R.push((R.ebp >>> 0)); // 6da5b6: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da5b7: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da5bc: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da5bf: cmp eax, 0x20
        if (R.zf) { pc = 0x6da5c9; continue; } // 6da5c2: je 0x6da5c9
        pc = 0x6da5c4; continue;
      case 0x6da5c4:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da5c4: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da5ce; continue; } // 6da5c7: jne 0x6da5ce
        pc = 0x6da5c9; continue;
      case 0x6da5c9:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da5c9: cmp eax, -1
        if (!R.zf) { pc = 0x6da5b6; continue; } // 6da5cc: jne 0x6da5b6
        pc = 0x6da5ce; continue;
      case 0x6da5ce:
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da5ce: cmp eax, 0x2c
        if (R.zf) { pc = 0x6da5f2; continue; } // 6da5d1: je 0x6da5f2
        pc = 0x6da5d3; continue;
      case 0x6da5d3:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da5d3: cmp eax, 0xa
        if (R.zf) { pc = 0x6da5f2; continue; } // 6da5d6: je 0x6da5f2
        pc = 0x6da5d8; continue;
      case 0x6da5d8:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da5d8: cmp eax, -1
        if (R.zf) { pc = 0x6da5f2; continue; } // 6da5db: je 0x6da5f2
        pc = 0x6da5dd; continue;
      case 0x6da5dd:
        R.m.w8(((R.ebx + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da5dd: mov byte ptr [ebx + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da5e3: push ebp
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6da5e4: inc ebx
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da5e5: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da5ea: add esp, 4
        R.sub((R.eax >>> 0), 0x2c, 32); // 6da5ed: cmp eax, 0x2c
        if (!R.zf) { pc = 0x6da5d3; continue; } // 6da5f0: jne 0x6da5d3
        pc = 0x6da5f2; continue;
      case 0x6da5f2:
        R.push(0xde1f64); // 6da5f2: push 0xde1f64
        R.m.w8(((R.ebx + 0xde1f64) | 0) >>> 0, 0x0); // 6da5f7: mov byte ptr [ebx + 0xde1f64], 0
        R.call(0x94739c, { n: 0, thisEcx: false, calleeClean: false }); // 6da5fe: call 0x94739c
        R.ecx = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da603: movsx ecx, word ptr [esi + 0xb68794]
        R.edx = ((R.ecx >>> 0)) | 0; // 6da60a: mov edx, ecx
        R.push((R.ebp >>> 0)); // 6da60c: push ebp
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da60d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da610: add edx, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6da612: xor ebx, ebx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da614: shl edx, 4
        R.m.w16(((R.edx + R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6da617: mov word ptr [edx + edi + 2], ax
        R.call(0x9469e0, { n: 2, thisEcx: false, calleeClean: false }); // 6da61c: call 0x9469e0
        R.ecx = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da621: movsx ecx, word ptr [esi + 0xb68794]
        R.edx = ((R.ecx >>> 0)) | 0; // 6da628: mov edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da62a: add esp, 8
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da62d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da630: add edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da632: shl edx, 4
        R.m.w8(((R.edx + R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6da635: mov byte ptr [edx + edi + 4], bl
        pc = 0x6da639; continue;
      case 0x6da639:
        R.sub((R.eax >>> 0), 0x20, 32); // 6da639: cmp eax, 0x20
        if (R.zf) { pc = 0x6da643; continue; } // 6da63c: je 0x6da643
        pc = 0x6da63e; continue;
      case 0x6da63e:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da63e: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da653; continue; } // 6da641: jne 0x6da653
        pc = 0x6da643; continue;
      case 0x6da643:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da643: cmp eax, -1
        if (R.zf) { pc = 0x6da653; continue; } // 6da646: je 0x6da653
        pc = 0x6da648; continue;
      case 0x6da648:
        R.push((R.ebp >>> 0)); // 6da648: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da649: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da64e: add esp, 4
        pc = 0x6da639; continue; // 6da651: jmp 0x6da639
      case 0x6da653:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da653: cmp eax, 0xa
        if (R.zf) { pc = 0x6da683; continue; } // 6da656: je 0x6da683
        pc = 0x6da658; continue;
      case 0x6da658:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da658: cmp eax, -1
        if (R.zf) { pc = 0x6da683; continue; } // 6da65b: je 0x6da683
        pc = 0x6da65d; continue;
      case 0x6da65d:
        R.ecx = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da65d: movsx ecx, word ptr [esi + 0xb68794]
        R.edx = ((R.ecx >>> 0)) | 0; // 6da664: mov edx, ecx
        R.push((R.ebp >>> 0)); // 6da666: push ebp
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da667: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da66a: add edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da66c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6da66f: add edx, edi
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6da671: inc ebx
        R.m.w8(((R.edx + R.ebx + 0x3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da672: mov byte ptr [edx + ebx + 3], al
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da676: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da67b: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6da67e: cmp eax, 0xa
        if (!R.zf) { pc = 0x6da658; continue; } // 6da681: jne 0x6da658
        pc = 0x6da683; continue;
      case 0x6da683:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da683: movsx eax, word ptr [esi + 0xb68794]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da68a: mov ecx, eax
        R.push(0xa15be0); // 6da68c: push 0xa15be0
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da691: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da694: add ecx, eax
        R.push(0xae2c98); // 6da696: push 0xae2c98
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da69b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6da69e: add ecx, edi
        R.m.w8(((R.ecx + R.ebx + 0x4) | 0) >>> 0, 0x0); // 6da6a0: mov byte ptr [ecx + ebx + 4], 0
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 6da6a5: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da6aa: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6da6ad: test eax, eax
        if (R.zf) { pc = 0x6da729; continue; } // 6da6af: je 0x6da729
        pc = 0x6da6b1; continue;
      case 0x6da6b1:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6da6b1: test ebx, ebx
        if (R.zf) { pc = 0x6da729; continue; } // 6da6b3: je 0x6da729
        pc = 0x6da6b5; continue;
      case 0x6da6b5:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da6b5: movsx eax, word ptr [esi + 0xb68794]
        R.edx = ((R.eax >>> 0)) | 0; // 6da6bc: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da6be: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da6c1: add edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da6c3: shl edx, 4
        R.eax = (((R.edx + R.edi + 0x4) | 0)) | 0; // 6da6c6: lea eax, [edx + edi + 4]
        R.push((R.eax >>> 0)); // 6da6ca: push eax
        R.push(0x9c382c); // 6da6cb: push 0x9c382c
        R.call(0x90bde0, { n: 0, thisEcx: false, calleeClean: false }); // 6da6d0: call 0x90bde0
        R.push((R.eax >>> 0)); // 6da6d5: push eax
        R.call(0x90c120, { n: 3, thisEcx: false, calleeClean: false }); // 6da6d6: call 0x90c120
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6da6db: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6da6de: test eax, eax
        if (!R.zf) { pc = 0x6da729; continue; } // 6da6e0: jne 0x6da729
        pc = 0x6da6e2; continue;
      case 0x6da6e2:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da6e2: movsx eax, word ptr [esi + 0xb68794]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da6e9: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da6eb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da6ee: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da6f0: shl ecx, 4
        R.edx = (((R.ecx + R.edi + 0x4) | 0)) | 0; // 6da6f3: lea edx, [ecx + edi + 4]
        R.push((R.edx >>> 0)); // 6da6f7: push edx
        R.push(0x9c382c); // 6da6f8: push 0x9c382c
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 6da6fd: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6da702: add esp, 8
        R.push((R.eax >>> 0)); // 6da705: push eax
        R.push(0xa15bac); // 6da706: push 0xa15bac
        R.push(0xde1f64); // 6da70b: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6da710: call 0x944c9f
        R.push(0x0); // 6da715: push 0
        R.push(0xde1f64); // 6da717: push 0xde1f64
        R.push(0x9870e0); // 6da71c: push 0x9870e0
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 6da721: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6da726: add esp, 0x18
        pc = 0x6da729; continue;
      case 0x6da729:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da729: movsx eax, word ptr [esi + 0xb68794]
        R.edx = ((R.eax >>> 0)) | 0; // 6da730: mov edx, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6da732: xor ecx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da734: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da737: add edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da739: shl edx, 4
        R.m.w32(((R.edx + R.edi + 0x108) | 0) >>> 0, (R.ecx >>> 0)); // 6da73c: mov dword ptr [edx + edi + 0x108], ecx
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da743: movsx eax, word ptr [esi + 0xb68794]
        R.edx = ((R.eax >>> 0)) | 0; // 6da74a: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da74c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da74f: add edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6da751: shl edx, 4
        R.m.w32(((R.edx + R.edi + 0x10c) | 0) >>> 0, (R.ecx >>> 0)); // 6da754: mov dword ptr [edx + edi + 0x10c], ecx
        R.m.w16(((R.esi + 0xb68794) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0xb68794) | 0) >>> 0), 1, 16)); // 6da75b: inc word ptr [esi + 0xb68794]
        pc = 0x6daaa2; continue; // 6da762: jmp 0x6daaa2
      case 0x6da767:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 6da767: cmp edi, -1
        if (R.zf) { pc = 0x6dad7d; continue; } // 6da76a: je 0x6dad7d
        pc = 0x6da770; continue;
      case 0x6da770:
        R.esi = (((R.edi + R.edi * 8) | 0)) | 0; // 6da770: lea esi, [edi + edi*8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da773: xor edi, edi
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 6da775: shl esi, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6da777: mov ax, word ptr [esi + 0xb68794]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6da77e: cmp ax, di
        if (R.zf) { pc = 0x6dadea; continue; } // 6da781: je 0x6dadea
        pc = 0x6da787; continue;
      case 0x6da787:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6da787: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + 0xb68790) | 0) >>> 0)) | 0; // 6da78a: mov edx, dword ptr [esi + 0xb68790]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da790: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da792: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da795: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da797: shl ecx, 4
        R.sub(R.m.u32(((R.ecx + R.edx + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 6da79a: cmp dword ptr [ecx + edx - 8], edi
        if (!R.zf) { pc = 0x6dae57; continue; } // 6da79e: jne 0x6dae57
        pc = 0x6da7a4; continue;
      case 0x6da7a4:
        R.push((R.ebp >>> 0)); // 6da7a4: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da7a5: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da7aa: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da7ad: cmp eax, 0x20
        if (R.zf) { pc = 0x6da7b7; continue; } // 6da7b0: je 0x6da7b7
        pc = 0x6da7b2; continue;
      case 0x6da7b2:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da7b2: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da7bc; continue; } // 6da7b5: jne 0x6da7bc
        pc = 0x6da7b7; continue;
      case 0x6da7b7:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da7b7: cmp eax, -1
        if (!R.zf) { pc = 0x6da7a4; continue; } // 6da7ba: jne 0x6da7a4
        pc = 0x6da7bc; continue;
      case 0x6da7bc:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da7bc: cmp eax, 0xa
        if (R.zf) { pc = 0x6da7db; continue; } // 6da7bf: je 0x6da7db
        pc = 0x6da7c1; continue;
      case 0x6da7c1:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da7c1: cmp eax, -1
        if (R.zf) { pc = 0x6da7db; continue; } // 6da7c4: je 0x6da7db
        pc = 0x6da7c6; continue;
      case 0x6da7c6:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da7c6: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da7cc: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da7cd: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da7ce: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da7d3: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6da7d6: cmp eax, 0xa
        if (!R.zf) { pc = 0x6da7c1; continue; } // 6da7d9: jne 0x6da7c1
        pc = 0x6da7db; continue;
      case 0x6da7db:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da7db: mov byte ptr [edi + 0xde1f64], 0
        R.edi = (0xde1f64) | 0; // 6da7e2: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6da7e7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6da7ea: xor eax, eax
        R.str('repne scasb'); // 6da7ec: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6da7ee: not ecx
        R.push((R.ecx >>> 0)); // 6da7f0: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6da7f1: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 6da7f6: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da7f8: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6da7fb: test ebx, ebx
        if (R.zf) { pc = 0x6daec4; continue; } // 6da7fd: je 0x6daec4
        pc = 0x6da803; continue;
      case 0x6da803:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da803: movsx eax, word ptr [esi + 0xb68794]
        R.edx = (R.m.u32(((R.esi + 0xb68790) | 0) >>> 0)) | 0; // 6da80a: mov edx, dword ptr [esi + 0xb68790]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da810: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da812: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da815: add ecx, eax
        R.edi = (0xde1f64) | 0; // 6da817: mov edi, 0xde1f64
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da81c: shl ecx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6da81f: xor eax, eax
        R.m.w32(((R.ecx + R.edx + -0x8) | 0) >>> 0, (R.ebx >>> 0)); // 6da821: mov dword ptr [ecx + edx - 8], ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6da825: or ecx, 0xffffffff
        R.str('repne scasb'); // 6da828: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6da82a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da82c: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6da82e: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6da830: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 6da832: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6da834: shr ecx, 2
        R.str('rep movsd'); // 6da837: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da839: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6da83b: and ecx, 3
        R.str('rep movsb'); // 6da83e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6da840: mov al, byte ptr [ebx]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6da842: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da844: test al, al
        if (R.zf) { pc = 0x6daaa2; continue; } // 6da846: je 0x6daaa2
        pc = 0x6da84c; continue;
      case 0x6da84c:
        R.sub(R.m.u8(((R.ebx + R.esi) | 0) >>> 0), 0x3c, 8); // 6da84c: cmp byte ptr [ebx + esi], 0x3c
        if (!R.zf) { pc = 0x6da8eb; continue; } // 6da850: jne 0x6da8eb
        pc = 0x6da856; continue;
      case 0x6da856:
        R.eax = (((R.m.u8(((R.ebx + R.esi + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6da856: movsx eax, byte ptr [ebx + esi + 1]
        R.edi = (((R.eax + -0x43) | 0)) | 0; // 6da85b: lea edi, [eax - 0x43]
        R.sub((R.edi >>> 0), 0x36, 32); // 6da85e: cmp edi, 0x36
        if (!R.cBE) { pc = 0x6da872; continue; } // 6da861: ja 0x6da872
        pc = 0x6da863; continue;
      case 0x6da863:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6da863: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6db250_1u, 0x6db250, 1, ((R.edi + 0x6db250) | 0))) & 0xff) << 0)) | 0; // 6da865: mov cl, byte ptr [edi + 0x6db250]
        pc = [0x6da8eb, 0x6da872][R.ecx >>> 0]; continue; // 6da86b: jmp dword ptr [ecx*4 + 0x6db248]
      case 0x6da872:
        R.push((R.eax >>> 0)); // 6da872: push eax
        R.push(0xa15b74); // 6da873: push 0xa15b74
        R.push(0xde1f64); // 6da878: push 0xde1f64
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 6da87d: call 0x66f4e0
        R.edx = (((R.esp + 0x528) | 0)) | 0; // 6da882: lea edx, [esp + 0x528]
        R.eax = (((R.esp + 0x428) | 0)) | 0; // 6da889: lea eax, [esp + 0x428]
        R.push((R.edx >>> 0)); // 6da890: push edx
        R.push((R.eax >>> 0)); // 6da891: push eax
        R.push(0x0); // 6da892: push 0
        R.push(0x0); // 6da894: push 0
        R.push(0xa159b0); // 6da896: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6da89b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6da8a0: add esp, 0x20
        R.ecx = (((R.esp + 0x51c) | 0)) | 0; // 6da8a3: lea ecx, [esp + 0x51c]
        R.edx = (((R.esp + 0x41c) | 0)) | 0; // 6da8aa: lea edx, [esp + 0x41c]
        R.push(0xdc3); // 6da8b1: push 0xdc3
        R.push((R.ecx >>> 0)); // 6da8b6: push ecx
        R.push((R.edx >>> 0)); // 6da8b7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6da8b8: call 0x90d130
        R.push((R.eax >>> 0)); // 6da8bd: push eax
        R.push(0x9870e8); // 6da8be: push 0x9870e8
        R.push(0xae24d0); // 6da8c3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6da8c8: call 0x944c9f
        R.push(0x0); // 6da8cd: push 0
        R.push(0xae24d0); // 6da8cf: push 0xae24d0
        R.push(0x9870e0); // 6da8d4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6da8d9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6da8de: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6da8e1: mov dword ptr [0xb67a34], 0
        pc = 0x6da8eb; continue;
      case 0x6da8eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6da8eb: mov al, byte ptr [ebx + esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6da8ef: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da8f0: test al, al
        if (!R.zf) { pc = 0x6da84c; continue; } // 6da8f2: jne 0x6da84c
        pc = 0x6da8f8; continue;
      case 0x6da8f8:
        pc = 0x6daaa2; continue; // 6da8f8: jmp 0x6daaa2
      case 0x6da8fd:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 6da8fd: cmp edi, -1
        if (R.zf) { pc = 0x6daf38; continue; } // 6da900: je 0x6daf38
        pc = 0x6da906; continue;
      case 0x6da906:
        R.esi = (((R.edi + R.edi * 8) | 0)) | 0; // 6da906: lea esi, [edi + edi*8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6da909: xor edi, edi
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 6da90b: shl esi, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6da90d: mov ax, word ptr [esi + 0xb68794]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6da914: cmp ax, di
        if (R.zf) { pc = 0x6dafa5; continue; } // 6da917: je 0x6dafa5
        pc = 0x6da91d; continue;
      case 0x6da91d:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6da91d: movsx eax, ax
        R.edx = (R.m.u32(((R.esi + 0xb68790) | 0) >>> 0)) | 0; // 6da920: mov edx, dword ptr [esi + 0xb68790]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da926: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da928: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da92b: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da92d: shl ecx, 4
        R.sub(R.m.u32(((R.ecx + R.edx + -0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 6da930: cmp dword ptr [ecx + edx - 4], edi
        if (!R.zf) { pc = 0x6db012; continue; } // 6da934: jne 0x6db012
        pc = 0x6da93a; continue;
      case 0x6da93a:
        R.push((R.ebp >>> 0)); // 6da93a: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da93b: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da940: add esp, 4
        R.sub((R.eax >>> 0), 0x20, 32); // 6da943: cmp eax, 0x20
        if (R.zf) { pc = 0x6da94d; continue; } // 6da946: je 0x6da94d
        pc = 0x6da948; continue;
      case 0x6da948:
        R.sub((R.eax >>> 0), 0xd, 32); // 6da948: cmp eax, 0xd
        if (!R.zf) { pc = 0x6da952; continue; } // 6da94b: jne 0x6da952
        pc = 0x6da94d; continue;
      case 0x6da94d:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da94d: cmp eax, -1
        if (!R.zf) { pc = 0x6da93a; continue; } // 6da950: jne 0x6da93a
        pc = 0x6da952; continue;
      case 0x6da952:
        R.sub((R.eax >>> 0), 0xa, 32); // 6da952: cmp eax, 0xa
        if (R.zf) { pc = 0x6da971; continue; } // 6da955: je 0x6da971
        pc = 0x6da957; continue;
      case 0x6da957:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6da957: cmp eax, -1
        if (R.zf) { pc = 0x6da971; continue; } // 6da95a: je 0x6da971
        pc = 0x6da95c; continue;
      case 0x6da95c:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6da95c: mov byte ptr [edi + 0xde1f64], al
        R.push((R.ebp >>> 0)); // 6da962: push ebp
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6da963: inc edi
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6da964: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da969: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6da96c: cmp eax, 0xa
        if (!R.zf) { pc = 0x6da957; continue; } // 6da96f: jne 0x6da957
        pc = 0x6da971; continue;
      case 0x6da971:
        R.m.w8(((R.edi + 0xde1f64) | 0) >>> 0, 0x0); // 6da971: mov byte ptr [edi + 0xde1f64], 0
        R.edi = (0xde1f64) | 0; // 6da978: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6da97d: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6da980: xor eax, eax
        R.str('repne scasb'); // 6da982: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6da984: not ecx
        R.push((R.ecx >>> 0)); // 6da986: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6da987: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 6da98c: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6da98e: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6da991: test ebx, ebx
        if (R.zf) { pc = 0x6db07f; continue; } // 6da993: je 0x6db07f
        pc = 0x6da999; continue;
      case 0x6da999:
        R.eax = (((R.m.u16(((R.esi + 0xb68794) | 0) >>> 0)) << 16 >> 16)) | 0; // 6da999: movsx eax, word ptr [esi + 0xb68794]
        R.edx = (R.m.u32(((R.esi + 0xb68790) | 0) >>> 0)) | 0; // 6da9a0: mov edx, dword ptr [esi + 0xb68790]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da9a6: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da9a8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6da9ab: add ecx, eax
        R.edi = (0xde1f64) | 0; // 6da9ad: mov edi, 0xde1f64
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6da9b2: shl ecx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6da9b5: xor eax, eax
        R.m.w32(((R.ecx + R.edx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 6da9b7: mov dword ptr [ecx + edx - 4], ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6da9bb: or ecx, 0xffffffff
        R.str('repne scasb'); // 6da9be: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 6da9c0: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6da9c2: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 6da9c4: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 6da9c6: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 6da9c8: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6da9ca: shr ecx, 2
        R.str('rep movsd'); // 6da9cd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 6da9cf: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6da9d1: and ecx, 3
        R.str('rep movsb'); // 6da9d4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6da9d6: mov al, byte ptr [ebx]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6da9d8: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6da9da: test al, al
        if (R.zf) { pc = 0x6daaa2; continue; } // 6da9dc: je 0x6daaa2
        pc = 0x6da9e2; continue;
      case 0x6da9e2:
        R.sub(R.m.u8(((R.ebx + R.esi) | 0) >>> 0), 0x3c, 8); // 6da9e2: cmp byte ptr [ebx + esi], 0x3c
        if (!R.zf) { pc = 0x6daa7b; continue; } // 6da9e6: jne 0x6daa7b
        pc = 0x6da9ec; continue;
      case 0x6da9ec:
        R.eax = (((R.m.u8(((R.ebx + R.esi + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6da9ec: movsx eax, byte ptr [ebx + esi + 1]
        R.edi = (((R.eax + -0x43) | 0)) | 0; // 6da9f1: lea edi, [eax - 0x43]
        R.sub((R.edi >>> 0), 0x36, 32); // 6da9f4: cmp edi, 0x36
        if (!R.cBE) { pc = 0x6daa08; continue; } // 6da9f7: ja 0x6daa08
        pc = 0x6da9f9; continue;
      case 0x6da9f9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6da9f9: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6db290_1u, 0x6db290, 1, ((R.edi + 0x6db290) | 0))) & 0xff) << 0)) | 0; // 6da9fb: mov cl, byte ptr [edi + 0x6db290]
        pc = [0x6daa7b, 0x6daa08][R.ecx >>> 0]; continue; // 6daa01: jmp dword ptr [ecx*4 + 0x6db288]
      case 0x6daa08:
        R.push((R.eax >>> 0)); // 6daa08: push eax
        R.push(0xa15b74); // 6daa09: push 0xa15b74
        R.push(0xde1f64); // 6daa0e: push 0xde1f64
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 6daa13: call 0x66f4e0
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 6daa18: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6daa1f: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 6daa23: push edx
        R.push((R.eax >>> 0)); // 6daa24: push eax
        R.push(0x0); // 6daa25: push 0
        R.push(0x0); // 6daa27: push 0
        R.push(0xa159b0); // 6daa29: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6daa2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6daa33: add esp, 0x20
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6daa36: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6daa3d: lea edx, [esp + 0x1c]
        R.push(0xe12); // 6daa41: push 0xe12
        R.push((R.ecx >>> 0)); // 6daa46: push ecx
        R.push((R.edx >>> 0)); // 6daa47: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6daa48: call 0x90d130
        R.push((R.eax >>> 0)); // 6daa4d: push eax
        R.push(0x9870e8); // 6daa4e: push 0x9870e8
        R.push(0xae24d0); // 6daa53: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6daa58: call 0x944c9f
        R.push(0x0); // 6daa5d: push 0
        R.push(0xae24d0); // 6daa5f: push 0xae24d0
        R.push(0x9870e0); // 6daa64: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6daa69: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6daa6e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6daa71: mov dword ptr [0xb67a34], 0
        pc = 0x6daa7b; continue;
      case 0x6daa7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6daa7b: mov al, byte ptr [ebx + esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6daa7f: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6daa80: test al, al
        if (!R.zf) { pc = 0x6da9e2; continue; } // 6daa82: jne 0x6da9e2
        pc = 0x6daa88; continue;
      case 0x6daa88:
        pc = 0x6daaa2; continue; // 6daa88: jmp 0x6daaa2
      case 0x6daa8a:
        R.sub((R.eax >>> 0), 0xa, 32); // 6daa8a: cmp eax, 0xa
        if (R.zf) { pc = 0x6daaa2; continue; } // 6daa8d: je 0x6daaa2
        pc = 0x6daa8f; continue;
      case 0x6daa8f:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6daa8f: cmp eax, -1
        if (R.zf) { pc = 0x6daaa2; continue; } // 6daa92: je 0x6daaa2
        pc = 0x6daa94; continue;
      case 0x6daa94:
        R.push((R.ebp >>> 0)); // 6daa94: push ebp
        R.call(0x9469e0, { n: 1, thisEcx: false, calleeClean: false }); // 6daa95: call 0x9469e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6daa9a: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6daa9d: cmp eax, 0xa
        if (!R.zf) { pc = 0x6daa8f; continue; } // 6daaa0: jne 0x6daa8f
        pc = 0x6daaa2; continue;
      case 0x6daaa2:
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x10, 8); // 6daaa2: test byte ptr [ebp + 0xc], 0x10
        if (R.zf) { pc = 0x6da039; continue; } // 6daaa6: je 0x6da039
        pc = 0x6daaac; continue;
      case 0x6daaac:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6daaac: xor edi, edi
        R.esi = (0xb68790) | 0; // 6daaae: mov esi, 0xb68790
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6daab3: mov dword ptr [esp + 0x18], edi
        pc = 0x6daab7; continue;
      case 0x6daab7:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), (R.edi >>> 0), 32); // 6daab7: cmp dword ptr [esi], edi
        if (R.zf) { pc = 0x6db0f3; continue; } // 6daab9: je 0x6db0f3
        pc = 0x6daabf; continue;
      case 0x6daabf:
        R.eax = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 6daabf: mov eax, dword ptr [esi + 6]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6daac2: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6daac6: mov dword ptr [esp + 0x14], edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6daaca: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6daacd: shl ecx, 1
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.ecx >>> 0)); // 6daacf: mov dword ptr [esi + 6], ecx
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 6daad2: cmp word ptr [esi + 4], di
        if (R.cLE) { pc = 0x6dab19; continue; } // 6daad6: jle 0x6dab19
        pc = 0x6daad8; continue;
      case 0x6daad8:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6daad8: mov ecx, dword ptr [esi]
        pc = 0x6daada; continue;
      case 0x6daada:
        R.eax = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 6daada: mov eax, dword ptr [esi + 6]
        R.ebx = (((R.m.u16(((R.edi + R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6daadd: movsx ebx, word ptr [edi + ecx]
        R.edx = R.eax < 0 ? -1 : 0; // 6daae1: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6daae2: idiv ebx
        R.edi = (R.add((R.edi >>> 0), 0x110, 32)) | 0; // 6daae4: add edi, 0x110
        R.m.w16(((R.edi + R.ecx + -0x110) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6daaea: mov word ptr [edi + ecx - 0x110], ax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6daaf2: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6daaf4: mov eax, dword ptr [esp + 0x10]
        R.edx = (((R.m.u16(((R.ecx + R.edi + -0x110) | 0) >>> 0)) << 16 >> 16)) | 0; // 6daaf8: movsx edx, word ptr [ecx + edi - 0x110]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6dab00: add eax, edx
        R.edx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6dab02: movsx edx, word ptr [esi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6dab06: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6dab0a: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6dab0e: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6dab0f: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6dab11: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x6daada; continue; } // 6dab15: jl 0x6daada
        pc = 0x6dab17; continue;
      case 0x6dab17:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6dab17: xor edi, edi
        pc = 0x6dab19; continue;
      case 0x6dab19:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6dab19: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 6dab1d: mov dword ptr [esi + 6], eax
        pc = 0x6db16f; continue; // 6dab20: jmp 0x6db16f
      case 0x6dab25:
        R.push((R.edi >>> 0)); // 6dab25: push edi
        R.push(0xa15b38); // 6dab26: push 0xa15b38
        R.push(0xde1f64); // 6dab2b: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dab30: call 0x944c9f
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6dab35: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6dab39: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 6dab40: push eax
        R.push((R.ecx >>> 0)); // 6dab41: push ecx
        R.push((R.esi >>> 0)); // 6dab42: push esi
        R.push((R.esi >>> 0)); // 6dab43: push esi
        R.push(0xa159b0); // 6dab44: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6dab49: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6dab4e: add esp, 0x20
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6dab51: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6dab55: lea eax, [esp + 0x11c]
        R.push(0xcdf); // 6dab5c: push 0xcdf
        R.push((R.edx >>> 0)); // 6dab61: push edx
        R.push((R.eax >>> 0)); // 6dab62: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dab63: call 0x90d130
        R.push((R.eax >>> 0)); // 6dab68: push eax
        R.push(0x9870e8); // 6dab69: push 0x9870e8
        R.push(0xae24d0); // 6dab6e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dab73: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dab78: push esi
        R.push(0xae24d0); // 6dab79: push 0xae24d0
        R.push(0x9870e0); // 6dab7e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dab83: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dab88: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dab8b: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dab91: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dab96: call 0x5a8f60
        R.push(0xffffffff); // 6dab9b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dab9d: call 0x945934
        pc = 0x6daba2; continue;
      case 0x6daba2:
        R.push((R.edi >>> 0)); // 6daba2: push edi
        R.push(0xa15af0); // 6daba3: push 0xa15af0
        R.push(0xde1f64); // 6daba8: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dabad: call 0x944c9f
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6dabb2: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 6dabb6: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 6dabbd: push ecx
        R.push((R.edx >>> 0)); // 6dabbe: push edx
        R.push((R.esi >>> 0)); // 6dabbf: push esi
        R.push((R.esi >>> 0)); // 6dabc0: push esi
        R.push(0xa159b0); // 6dabc1: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6dabc6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6dabcb: add esp, 0x20
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dabce: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6dabd2: lea ecx, [esp + 0x11c]
        R.push(0xcea); // 6dabd9: push 0xcea
        R.push((R.eax >>> 0)); // 6dabde: push eax
        R.push((R.ecx >>> 0)); // 6dabdf: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dabe0: call 0x90d130
        R.push((R.eax >>> 0)); // 6dabe5: push eax
        R.push(0x9870e8); // 6dabe6: push 0x9870e8
        R.push(0xae24d0); // 6dabeb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dabf0: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dabf5: push esi
        R.push(0xae24d0); // 6dabf6: push 0xae24d0
        R.push(0x9870e0); // 6dabfb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dac00: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dac05: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dac08: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dac0e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dac13: call 0x5a8f60
        R.push(0xffffffff); // 6dac18: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dac1a: call 0x945934
        pc = 0x6dac1f; continue;
      case 0x6dac1f:
        R.push((R.eax >>> 0)); // 6dac1f: push eax
        R.push(0xa15aa0); // 6dac20: push 0xa15aa0
        R.push(0xde1f64); // 6dac25: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dac2a: call 0x944c9f
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6dac2f: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6dac33: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 6dac3a: push edx
        R.push((R.eax >>> 0)); // 6dac3b: push eax
        R.push((R.esi >>> 0)); // 6dac3c: push esi
        R.push((R.esi >>> 0)); // 6dac3d: push esi
        R.push(0xa159b0); // 6dac3e: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6dac43: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6dac48: add esp, 0x20
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6dac4b: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6dac4f: lea edx, [esp + 0x11c]
        R.push(0xcfb); // 6dac56: push 0xcfb
        R.push((R.ecx >>> 0)); // 6dac5b: push ecx
        R.push((R.edx >>> 0)); // 6dac5c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dac5d: call 0x90d130
        R.push((R.eax >>> 0)); // 6dac62: push eax
        R.push(0x9870e8); // 6dac63: push 0x9870e8
        R.push(0xae24d0); // 6dac68: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dac6d: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dac72: push esi
        R.push(0xae24d0); // 6dac73: push 0xae24d0
        R.push(0x9870e0); // 6dac78: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dac7d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dac82: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dac85: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dac8b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dac90: call 0x5a8f60
        R.push(0xffffffff); // 6dac95: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dac97: call 0x945934
        pc = 0x6dac9c; continue;
      case 0x6dac9c:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dac9c: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6daca0: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 6daca7: push eax
        R.push((R.ecx >>> 0)); // 6daca8: push ecx
        R.push((R.esi >>> 0)); // 6daca9: push esi
        R.push((R.esi >>> 0)); // 6dacaa: push esi
        R.push(0xa159b0); // 6dacab: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dacb0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dacb5: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6dacb8: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6dacbc: lea eax, [esp + 0x11c]
        R.push(0xd49); // 6dacc3: push 0xd49
        R.push((R.edx >>> 0)); // 6dacc8: push edx
        R.push((R.eax >>> 0)); // 6dacc9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dacca: call 0x90d130
        R.push((R.eax >>> 0)); // 6daccf: push eax
        R.push(0x9870e8); // 6dacd0: push 0x9870e8
        R.push(0xae24d0); // 6dacd5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dacda: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dacdf: push esi
        R.push(0xae24d0); // 6dace0: push 0xae24d0
        R.push(0x9870e0); // 6dace5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dacea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dacef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dacf2: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dacf8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dacfd: call 0x5a8f60
        R.push(0xffffffff); // 6dad02: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dad04: call 0x945934
        pc = 0x6dad09; continue;
      case 0x6dad09:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6dad09: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6dad0d: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 6dad14: push ecx
        R.push((R.edx >>> 0)); // 6dad15: push edx
        R.push(0x0); // 6dad16: push 0
        R.push(0x0); // 6dad18: push 0
        R.push(0xa159b0); // 6dad1a: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dad1f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dad24: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dad27: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6dad2b: lea ecx, [esp + 0x11c]
        R.push(0xd50); // 6dad32: push 0xd50
        R.push((R.eax >>> 0)); // 6dad37: push eax
        R.push((R.ecx >>> 0)); // 6dad38: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dad39: call 0x90d130
        R.push((R.eax >>> 0)); // 6dad3e: push eax
        R.push(0x9870e8); // 6dad3f: push 0x9870e8
        R.push(0xae24d0); // 6dad44: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dad49: call 0x944c9f
        R.push(0x0); // 6dad4e: push 0
        R.push(0xae24d0); // 6dad50: push 0xae24d0
        R.push(0x9870e0); // 6dad55: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dad5a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dad5f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6dad62: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dad6c: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dad71: call 0x5a8f60
        R.push(0xffffffff); // 6dad76: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dad78: call 0x945934
        pc = 0x6dad7d; continue;
      case 0x6dad7d:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6dad7d: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6dad81: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 6dad88: push edx
        R.push((R.eax >>> 0)); // 6dad89: push eax
        R.push((R.esi >>> 0)); // 6dad8a: push esi
        R.push((R.esi >>> 0)); // 6dad8b: push esi
        R.push(0xa159b0); // 6dad8c: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dad91: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dad96: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6dad99: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6dad9d: lea edx, [esp + 0x11c]
        R.push(0xd80); // 6dada4: push 0xd80
        R.push((R.ecx >>> 0)); // 6dada9: push ecx
        R.push((R.edx >>> 0)); // 6dadaa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dadab: call 0x90d130
        R.push((R.eax >>> 0)); // 6dadb0: push eax
        R.push(0x9870e8); // 6dadb1: push 0x9870e8
        R.push(0xae24d0); // 6dadb6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dadbb: call 0x944c9f
        R.push((R.esi >>> 0)); // 6dadc0: push esi
        R.push(0xae24d0); // 6dadc1: push 0xae24d0
        R.push(0x9870e0); // 6dadc6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dadcb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dadd0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6dadd3: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dadd9: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dadde: call 0x5a8f60
        R.push(0xffffffff); // 6dade3: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dade5: call 0x945934
        pc = 0x6dadea; continue;
      case 0x6dadea:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dadea: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6dadee: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 6dadf5: push eax
        R.push((R.ecx >>> 0)); // 6dadf6: push ecx
        R.push((R.edi >>> 0)); // 6dadf7: push edi
        R.push((R.edi >>> 0)); // 6dadf8: push edi
        R.push(0xa159b0); // 6dadf9: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dadfe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dae03: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6dae06: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6dae0a: lea eax, [esp + 0x11c]
        R.push(0xd82); // 6dae11: push 0xd82
        R.push((R.edx >>> 0)); // 6dae16: push edx
        R.push((R.eax >>> 0)); // 6dae17: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dae18: call 0x90d130
        R.push((R.eax >>> 0)); // 6dae1d: push eax
        R.push(0x9870e8); // 6dae1e: push 0x9870e8
        R.push(0xae24d0); // 6dae23: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dae28: call 0x944c9f
        R.push((R.edi >>> 0)); // 6dae2d: push edi
        R.push(0xae24d0); // 6dae2e: push 0xae24d0
        R.push(0x9870e0); // 6dae33: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6dae38: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6dae3d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6dae40: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6dae46: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6dae4b: call 0x5a8f60
        R.push(0xffffffff); // 6dae50: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dae52: call 0x945934
        pc = 0x6dae57; continue;
      case 0x6dae57:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6dae57: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6dae5b: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 6dae62: push ecx
        R.push((R.edx >>> 0)); // 6dae63: push edx
        R.push((R.edi >>> 0)); // 6dae64: push edi
        R.push((R.edi >>> 0)); // 6dae65: push edi
        R.push(0xa159b0); // 6dae66: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dae6b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dae70: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dae73: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6dae77: lea ecx, [esp + 0x11c]
        R.push(0xd84); // 6dae7e: push 0xd84
        R.push((R.eax >>> 0)); // 6dae83: push eax
        R.push((R.ecx >>> 0)); // 6dae84: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dae85: call 0x90d130
        R.push((R.eax >>> 0)); // 6dae8a: push eax
        R.push(0x9870e8); // 6dae8b: push 0x9870e8
        R.push(0xae24d0); // 6dae90: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dae95: call 0x944c9f
        R.push((R.edi >>> 0)); // 6dae9a: push edi
        R.push(0xae24d0); // 6dae9b: push 0xae24d0
        R.push(0x9870e0); // 6daea0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6daea5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6daeaa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6daead: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6daeb3: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6daeb8: call 0x5a8f60
        R.push(0xffffffff); // 6daebd: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6daebf: call 0x945934
        pc = 0x6daec4; continue;
      case 0x6daec4:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6daec4: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6daec8: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 6daecf: push edx
        R.push((R.eax >>> 0)); // 6daed0: push eax
        R.push(0x0); // 6daed1: push 0
        R.push(0x0); // 6daed3: push 0
        R.push(0xa159b0); // 6daed5: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6daeda: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6daedf: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6daee2: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6daee6: lea edx, [esp + 0x11c]
        R.push(0xd97); // 6daeed: push 0xd97
        R.push((R.ecx >>> 0)); // 6daef2: push ecx
        R.push((R.edx >>> 0)); // 6daef3: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6daef4: call 0x90d130
        R.push((R.eax >>> 0)); // 6daef9: push eax
        R.push(0x9870e8); // 6daefa: push 0x9870e8
        R.push(0xae24d0); // 6daeff: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6daf04: call 0x944c9f
        R.push(0x0); // 6daf09: push 0
        R.push(0xae24d0); // 6daf0b: push 0xae24d0
        R.push(0x9870e0); // 6daf10: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6daf15: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6daf1a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6daf1d: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6daf27: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6daf2c: call 0x5a8f60
        R.push(0xffffffff); // 6daf31: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6daf33: call 0x945934
        pc = 0x6daf38; continue;
      case 0x6daf38:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6daf38: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6daf3c: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 6daf43: push eax
        R.push((R.ecx >>> 0)); // 6daf44: push ecx
        R.push((R.esi >>> 0)); // 6daf45: push esi
        R.push((R.esi >>> 0)); // 6daf46: push esi
        R.push(0xa159b0); // 6daf47: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6daf4c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6daf51: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6daf54: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6daf58: lea eax, [esp + 0x11c]
        R.push(0xdcf); // 6daf5f: push 0xdcf
        R.push((R.edx >>> 0)); // 6daf64: push edx
        R.push((R.eax >>> 0)); // 6daf65: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6daf66: call 0x90d130
        R.push((R.eax >>> 0)); // 6daf6b: push eax
        R.push(0x9870e8); // 6daf6c: push 0x9870e8
        R.push(0xae24d0); // 6daf71: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6daf76: call 0x944c9f
        R.push((R.esi >>> 0)); // 6daf7b: push esi
        R.push(0xae24d0); // 6daf7c: push 0xae24d0
        R.push(0x9870e0); // 6daf81: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6daf86: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6daf8b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6daf8e: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6daf94: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6daf99: call 0x5a8f60
        R.push(0xffffffff); // 6daf9e: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6dafa0: call 0x945934
        pc = 0x6dafa5; continue;
      case 0x6dafa5:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6dafa5: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6dafa9: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 6dafb0: push ecx
        R.push((R.edx >>> 0)); // 6dafb1: push edx
        R.push((R.edi >>> 0)); // 6dafb2: push edi
        R.push((R.edi >>> 0)); // 6dafb3: push edi
        R.push(0xa159b0); // 6dafb4: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6dafb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6dafbe: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6dafc1: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6dafc5: lea ecx, [esp + 0x11c]
        R.push(0xdd1); // 6dafcc: push 0xdd1
        R.push((R.eax >>> 0)); // 6dafd1: push eax
        R.push((R.ecx >>> 0)); // 6dafd2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6dafd3: call 0x90d130
        R.push((R.eax >>> 0)); // 6dafd8: push eax
        R.push(0x9870e8); // 6dafd9: push 0x9870e8
        R.push(0xae24d0); // 6dafde: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6dafe3: call 0x944c9f
        R.push((R.edi >>> 0)); // 6dafe8: push edi
        R.push(0xae24d0); // 6dafe9: push 0xae24d0
        R.push(0x9870e0); // 6dafee: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6daff3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6daff8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6daffb: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db001: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db006: call 0x5a8f60
        R.push(0xffffffff); // 6db00b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db00d: call 0x945934
        pc = 0x6db012; continue;
      case 0x6db012:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6db012: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6db016: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 6db01d: push edx
        R.push((R.eax >>> 0)); // 6db01e: push eax
        R.push((R.edi >>> 0)); // 6db01f: push edi
        R.push((R.edi >>> 0)); // 6db020: push edi
        R.push(0xa159b0); // 6db021: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db026: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db02b: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6db02e: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6db032: lea edx, [esp + 0x11c]
        R.push(0xdd3); // 6db039: push 0xdd3
        R.push((R.ecx >>> 0)); // 6db03e: push ecx
        R.push((R.edx >>> 0)); // 6db03f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db040: call 0x90d130
        R.push((R.eax >>> 0)); // 6db045: push eax
        R.push(0x9870e8); // 6db046: push 0x9870e8
        R.push(0xae24d0); // 6db04b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db050: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db055: push edi
        R.push(0xae24d0); // 6db056: push 0xae24d0
        R.push(0x9870e0); // 6db05b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db060: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db065: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db068: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db06e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db073: call 0x5a8f60
        R.push(0xffffffff); // 6db078: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db07a: call 0x945934
        pc = 0x6db07f; continue;
      case 0x6db07f:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6db07f: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6db083: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 6db08a: push eax
        R.push((R.ecx >>> 0)); // 6db08b: push ecx
        R.push(0x0); // 6db08c: push 0
        R.push(0x0); // 6db08e: push 0
        R.push(0xa159b0); // 6db090: push 0xa159b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6db095: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6db09a: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 6db09d: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 6db0a1: lea eax, [esp + 0x11c]
        R.push(0xde6); // 6db0a8: push 0xde6
        R.push((R.edx >>> 0)); // 6db0ad: push edx
        R.push((R.eax >>> 0)); // 6db0ae: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db0af: call 0x90d130
        R.push((R.eax >>> 0)); // 6db0b4: push eax
        R.push(0x9870e8); // 6db0b5: push 0x9870e8
        R.push(0xae24d0); // 6db0ba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db0bf: call 0x944c9f
        R.push(0x0); // 6db0c4: push 0
        R.push(0xae24d0); // 6db0c6: push 0xae24d0
        R.push(0x9870e0); // 6db0cb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db0d0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db0d5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6db0d8: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 6db0e2: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6db0e7: call 0x5a8f60
        R.push(0xffffffff); // 6db0ec: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 6db0ee: call 0x945934
        pc = 0x6db0f3; continue;
      case 0x6db0f3:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6db0f3: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esi) | 0) >>> 0, 0xb68670); // 6db0f7: mov dword ptr [esi], 0xb68670
        R.push((R.ecx >>> 0)); // 6db0fd: push ecx
        R.push(0xa15b38); // 6db0fe: push 0xa15b38
        R.push(0xde1f64); // 6db103: push 0xde1f64
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, 0x1); // 6db108: mov word ptr [esi + 4], 1
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db10e: call 0x944c9f
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6db113: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6db117: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 6db11e: push edx
        R.push((R.eax >>> 0)); // 6db11f: push eax
        R.push((R.edi >>> 0)); // 6db120: push edi
        R.push((R.edi >>> 0)); // 6db121: push edi
        R.push(0xa159b0); // 6db122: push 0xa159b0
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6db127: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6db12c: add esp, 0x20
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6db12f: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6db133: lea edx, [esp + 0x11c]
        R.push(0xe46); // 6db13a: push 0xe46
        R.push((R.ecx >>> 0)); // 6db13f: push ecx
        R.push((R.edx >>> 0)); // 6db140: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6db141: call 0x90d130
        R.push((R.eax >>> 0)); // 6db146: push eax
        R.push(0x9870e8); // 6db147: push 0x9870e8
        R.push(0xae24d0); // 6db14c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6db151: call 0x944c9f
        R.push((R.edi >>> 0)); // 6db156: push edi
        R.push(0xae24d0); // 6db157: push 0xae24d0
        R.push(0x9870e0); // 6db15c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6db161: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6db166: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6db169: mov dword ptr [0xb67a34], edi
        pc = 0x6db16f; continue;
      case 0x6db16f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6db16f: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x12, 32)) | 0; // 6db173: add esi, 0x12
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6db176: inc edx
        R.sub((R.esi >>> 0), 0xb6b72a, 32); // 6db177: cmp esi, 0xb6b72a
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6db17d: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x6daab7; continue; } // 6db181: jl 0x6daab7
        pc = 0x6db187; continue;
      case 0x6db187:
        R.push((R.ebp >>> 0)); // 6db187: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 6db188: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6db18d: add esp, 4
        pc = 0x6db190; continue;
      case 0x6db190:
        R.edi = (R.pop()) | 0; // 6db190: pop edi
        R.esi = (R.pop()) | 0; // 6db191: pop esi
        R.ebp = (R.pop()) | 0; // 6db192: pop ebp
        R.ebx = (R.pop()) | 0; // 6db193: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x60c, 32)) | 0; // 6db194: add esp, 0x60c
        return R.ret(0); // 6db19a: ret 
      default: throw new Error(`f_6d9e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
