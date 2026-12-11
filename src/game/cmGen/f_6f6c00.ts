// 0x6f6c00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb8d0=2tc, 6bb9a0=9tc, 6bd5b0=2tc, 6c38c0=1tc, 6c41b0=3tc, 6c87e0=9tc, 6cb650=1c, 6cd5f0=1tc, 6cd770=7tc, 6cda20=2tc, 6ceb90=3tc, 6cfc60=7tc, 6cfca0=4tc, 6cfcd0=8tc, 6cfd10=6tc, 6cfe10=5tc, 6d6f70=7tc, 6eecb0=1tc, 6f0630=0t, 6f09b0=2tc, 6f4920=4tc, 6f56c0=2tc, 6f9f90=6tc, 70d430=1tc, 7103e0=0t, 716c90=0t, 716e10=1tc, 7172d0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6f9dfc_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x34, 0x7d, 0x6f, 0x0, 0x2d, 0x7d, 0x6f, 0x0, 0x3b, 0x7d, 0x6f, 0x0, 0x26, 0x7d, 0x6f, 0x0, 0xe6, 0x85, 0x6f, 0x0, 0x46, 0x86, 0x6f, 0x0, 0x7d, 0x85, 0x6f, 0x0, 0x6, 0x86, 0x6f, 0x0, 0xa0, 0x85, 0x6f, 0x0, 0xc3, 0x85, 0x6f, 0x0, 0x14, 0x85, 0x6f, 0x0, 0x37, 0x85, 0x6f, 0x0, 0x5a, 0x85, 0x6f, 0x0, 0xf1, 0x84, 0x6f, 0x0, 0x26, 0x86, 0x6f, 0x0, 0x66, 0x86, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xa, 0xb4, 0x86, 0x6f, 0x0, 0xad, 0x86, 0x6f, 0x0, 0xbb, 0x86, 0x6f, 0x0, 0xa6, 0x86, 0x6f, 0x0, 0xef, 0x8d, 0x6f, 0x0, 0x94, 0x90, 0x6f, 0x0, 0xf7, 0x90, 0x6f, 0x0, 0xb7, 0x90, 0x6f, 0x0, 0x71, 0x90, 0x6f, 0x0, 0xd7, 0x90, 0x6f, 0x0, 0x52, 0x91, 0x6f, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3];
const RO_6f9e6c_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xa, 0xb4, 0x86, 0x6f, 0x0, 0xad, 0x86, 0x6f, 0x0, 0xbb, 0x86, 0x6f, 0x0, 0xa6, 0x86, 0x6f, 0x0, 0xef, 0x8d, 0x6f, 0x0, 0x94, 0x90, 0x6f, 0x0, 0xf7, 0x90, 0x6f, 0x0, 0xb7, 0x90, 0x6f, 0x0, 0x71, 0x90, 0x6f, 0x0, 0xd7, 0x90, 0x6f, 0x0, 0x52, 0x91, 0x6f, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0x41, 0x8f, 0x6f, 0x0, 0xa1, 0x8f, 0x6f, 0x0, 0xd8, 0x8e, 0x6f, 0x0, 0x61, 0x8f, 0x6f, 0x0, 0xfb, 0x8e, 0x6f, 0x0, 0x1e, 0x8f, 0x6f, 0x0, 0x6f, 0x8e, 0x6f, 0x0, 0x92, 0x8e, 0x6f, 0x0, 0xb5, 0x8e, 0x6f, 0x0, 0x4c, 0x8e, 0x6f, 0x0, 0x81, 0x8f, 0x6f, 0x0, 0xc1, 0x8f, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xb, 0x90, 0x6f, 0x0, 0x2d, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0];
const RO_6f9ed0_1u = [0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0x41, 0x8f, 0x6f, 0x0, 0xa1, 0x8f, 0x6f, 0x0, 0xd8, 0x8e, 0x6f, 0x0, 0x61, 0x8f, 0x6f, 0x0, 0xfb, 0x8e, 0x6f, 0x0, 0x1e, 0x8f, 0x6f, 0x0, 0x6f, 0x8e, 0x6f, 0x0, 0x92, 0x8e, 0x6f, 0x0, 0xb5, 0x8e, 0x6f, 0x0, 0x4c, 0x8e, 0x6f, 0x0, 0x81, 0x8f, 0x6f, 0x0, 0xc1, 0x8f, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xb, 0x90, 0x6f, 0x0, 0x2d, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x53, 0x55, 0x56, 0x8b, 0xf1, 0x8b, 0x4c, 0x24, 0x10, 0x57, 0x8a, 0x86, 0x2, 0x1, 0x0, 0x0, 0x8a, 0xd1, 0x2a, 0xd0, 0x8a, 0x9e, 0x3, 0x1, 0x0, 0x0, 0xf, 0xbe, 0xc2, 0x8d, 0x3c, 0x40, 0x8b, 0x44, 0x24, 0x18, 0x8a, 0xd0, 0x2a, 0xd3, 0xf, 0xbe, 0xd2, 0x8d, 0x14, 0xfa, 0x66, 0x8b, 0x2c, 0x55, 0x30, 0x7c, 0xb6, 0x0, 0x66, 0x39, 0xae, 0x9a, 0x1, 0x0, 0x0, 0x75, 0x9, 0x5f];
const RO_6f9f30_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xb, 0x90, 0x6f, 0x0, 0x2d, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0x4f, 0x90, 0x6f, 0x0, 0xb, 0x90, 0x6f, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x53, 0x55, 0x56, 0x8b, 0xf1, 0x8b, 0x4c, 0x24, 0x10, 0x57, 0x8a, 0x86, 0x2, 0x1, 0x0, 0x0, 0x8a, 0xd1, 0x2a, 0xd0, 0x8a, 0x9e, 0x3, 0x1, 0x0, 0x0, 0xf, 0xbe, 0xc2, 0x8d, 0x3c, 0x40, 0x8b, 0x44, 0x24, 0x18, 0x8a, 0xd0, 0x2a, 0xd3, 0xf, 0xbe, 0xd2, 0x8d, 0x14, 0xfa, 0x66, 0x8b, 0x2c, 0x55, 0x30, 0x7c, 0xb6, 0x0, 0x66, 0x39, 0xae, 0x9a, 0x1, 0x0, 0x0, 0x75, 0x9, 0x5f, 0x5e, 0x5d, 0xb0, 0x1, 0x5b, 0xc2, 0x18, 0x0, 0x8a, 0x54, 0x24, 0x1c, 0x84, 0xd2, 0xf, 0x84, 0xd2, 0x0, 0x0, 0x0, 0x50, 0x51, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x56, 0xe8, 0xbe, 0x19, 0xfd, 0xff, 0x84, 0xc0, 0xf, 0xbe, 0x86, 0xb, 0x1, 0x0, 0x0, 0x74, 0x1f, 0xc1, 0xe0, 0x2, 0x89, 0x44, 0x24, 0x1c, 0xdb, 0x44, 0x24, 0x1c, 0xd9, 0x44, 0x24, 0x20, 0xd8, 0xd, 0x78, 0x8a, 0x96, 0x0, 0xde, 0xc1, 0xd8, 0x5, 0xb0, 0xd7, 0x96, 0x0, 0xeb, 0x1d, 0x8d, 0xc, 0x80, 0x89, 0x4c, 0x24, 0x1c, 0xdb, 0x44, 0x24, 0x1c, 0xd9, 0x44, 0x24, 0x20, 0xd8, 0xd, 0x78, 0x8a, 0x96];

export function f_6f6c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f6c00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f6c00:
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 6f6c00: sub esp, 0x3c
        R.push((R.ebx >>> 0)); // 6f6c03: push ebx
        R.push((R.ebp >>> 0)); // 6f6c04: push ebp
        R.push((R.esi >>> 0)); // 6f6c05: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f6c06: mov esi, ecx
        R.push((R.edi >>> 0)); // 6f6c08: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6f6c09: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6c0b: mov al, byte ptr [esi + 0x27]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 6f6c0e: mov dword ptr [esp + 0x44], edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6c12: test al, al
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 6f6c14: mov dword ptr [esp + 0x40], edi
        if (!R.zf) { pc = 0x6f6c4c; continue; } // 6f6c18: jne 0x6f6c4c
        pc = 0x6f6c1a; continue;
      case 0x6f6c1a:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6c1a: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6f6c21: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6f6c24: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f6c25: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6c27: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6c29: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f6c2c: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6c2f: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f6c36: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f6c39: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f6c3a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6c3c: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6c3e: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6c41: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f6c43: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6f6c56; continue; // 6f6c4a: jmp 0x6f6c56
      case 0x6f6c4c:
        R.push((R.edi >>> 0)); // 6f6c4c: push edi
        R.push(0x4); // 6f6c4d: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f6c4f: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true }); // 6f6c51: call 0x6f09b0
        pc = 0x6f6c56; continue;
      case 0x6f6c56:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6c56: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 6f6c5c: mov dword ptr [esp + 0x24], edi
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6f6c60: mov byte ptr [esp + 0x1c], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6c65: mov cl, byte ptr [eax + 0x8ea9]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6f6c6b: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f6c70: mov byte ptr [esp + 0x10], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6c74: mov cl, byte ptr [esp + 0x54]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6f6c78: fstp dword ptr [esp + 0x30]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6f6c7c: cmp cl, 0xff
        if (!R.zf) { pc = 0x6f6c95; continue; } // 6f6c7f: jne 0x6f6c95
        pc = 0x6f6c81; continue;
      case 0x6f6c81:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6c81: mov dl, byte ptr [eax + 0x8ea7]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6c87: mov al, byte ptr [eax + 0x8ea8]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f6c8d: mov byte ptr [esp + 0x54], dl
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f6c91: mov byte ptr [esp + 0x58], al
        pc = 0x6f6c95; continue;
      case 0x6f6c95:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f6c95: fld dword ptr [esi + 0x4d]
        R.ftol(); // 6f6c98: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f6c9d: movsx ecx, ax
        R.eax = (0x2710) | 0; // 6f6ca0: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f6ca5: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6f6ca7: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6ca9: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 6f6cac: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f6cb1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 6f6cb3: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 6f6cb6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f6cb8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f6cbb: add edx, eax
        R.push((R.edx >>> 0)); // 6f6cbd: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6cbe: call 0x90cfc0
        R.ebx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6cc3: mov ebx, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6f6cc9: mov dword ptr [esp + 0x38], eax
        R.eax = (((R.m.u16(((R.esi + 0x19a) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f6ccd: movsx eax, word ptr [esi + 0x19a]
        R.ecx = (((R.m.u16(((R.ebx + 0x8ed8) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f6cd4: movsx ecx, word ptr [ebx + 0x8ed8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f6cdb: sub eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6cdd: add esp, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f6ce0: cdq 
        R.edi = ((R.eax >>> 0)) | 0; // 6f6ce1: mov edi, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f6ce3: xor edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6ce5: sub edi, edx
        R.sub(((R.edi >>> 0) & 0xffff), 0xb4, 16); // 6f6ce7: cmp di, 0xb4
        if (R.cLE) { pc = 0x6f6cf7; continue; } // 6f6cec: jle 0x6f6cf7
        pc = 0x6f6cee; continue;
      case 0x6f6cee:
        R.edx = (0x168) | 0; // 6f6cee: mov edx, 0x168
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6f6cf3: sub edx, edi
        R.edi = ((R.edx >>> 0)) | 0; // 6f6cf5: mov edi, edx
        pc = 0x6f6cf7; continue;
      case 0x6f6cf7:
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6cf7: movsx edx, byte ptr [esp + 0x10]
        R.eax = (0xb4) | 0; // 6f6cfc: mov eax, 0xb4
        R.ecx = (0x5) | 0; // 6f6d01: mov ecx, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f6d06: sub eax, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6d08: sub ecx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6f6d0a: shl eax, 1
        R.sub((R.ecx >>> 0), 0x1, 32); // 6f6d0c: cmp ecx, 1
        if (!R.cL) { pc = 0x6f6d16; continue; } // 6f6d0f: jge 0x6f6d16
        pc = 0x6f6d11; continue;
      case 0x6f6d11:
        R.ecx = (0x1) | 0; // 6f6d11: mov ecx, 1
        pc = 0x6f6d16; continue;
      case 0x6f6d16:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f6d16: movsx eax, ax
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f6d19: movsx ecx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 6f6d1c: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6f6d1d: idiv ecx
        R.sub(((R.edi >>> 0) & 0xffff), 0x5a, 16); // 6f6d1f: cmp di, 0x5a
        R.ecx = ((R.eax >>> 0)) | 0; // 6f6d23: mov ecx, eax
        if (!R.cL) { pc = 0x6f6d4b; continue; } // 6f6d25: jge 0x6f6d4b
        pc = 0x6f6d27; continue;
      case 0x6f6d27:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f6d27: movsx edx, di
        R.eax = (0x66666667) | 0; // 6f6d2a: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f6d2f: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6f6d31: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6f6d34: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f6d36: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f6d39: add edx, eax
        R.eax = (0xb) | 0; // 6f6d3b: mov eax, 0xb
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6d40: sub eax, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6d42: imul eax, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 6f6d45: mov dword ptr [esp + 0x38], eax
        pc = 0x6f6d51; continue; // 6f6d49: jmp 0x6f6d51
      case 0x6f6d4b:
        R.ecx = (R.add((R.ecx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f6d4b: add ecx, ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 6f6d4d: mov dword ptr [esp + 0x38], ecx
        pc = 0x6f6d51; continue;
      case 0x6f6d51:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6d51: mov cl, byte ptr [ebx + 0x8eaa]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f6d57: dec cl
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f6d59: movsx bp, cl
        R.eax = ((R.ebp >>> 0)) | 0; // 6f6d5d: mov eax, ebp
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6d5f: imul eax, ebp
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6d62: imul eax, ebp
        R.edx = ((R.eax >>> 0)) | 0; // 6f6d65: mov edx, eax
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 6f6d67: neg edx
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6f6d69: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f6d6c: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6f6d6e: mov eax, dword ptr [esp + 0x50]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f6d72: test cl, cl
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 6f6d74: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 6f6d77: mov dword ptr [esp + 0x50], edx
        if (R.zf) { pc = 0x6f6dac; continue; } // 6f6d7b: je 0x6f6dac
        pc = 0x6f6d7d; continue;
      case 0x6f6d7d:
        R.eax = (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6d7d: movsx eax, byte ptr [ebx + 1]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 6f6d81: sub eax, 2
        if (R.zf) { pc = 0x6f6d9a; continue; } // 6f6d84: je 0x6f6d9a
        pc = 0x6f6d86; continue;
      case 0x6f6d86:
        R.eax = (R.sub((R.eax >>> 0), 0x1e, 32)) | 0; // 6f6d86: sub eax, 0x1e
        if (!R.zf) { pc = 0x6f6dac; continue; } // 6f6d89: jne 0x6f6dac
        pc = 0x6f6d8b; continue;
      case 0x6f6d8b:
        R.push(0x8); // 6f6d8b: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6d8d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6d92: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6f6d95: add eax, 3
        pc = 0x6f6da5; continue; // 6f6d98: jmp 0x6f6da5
      case 0x6f6d9a:
        R.push(0x3); // 6f6d9a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6d9c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6da1: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f6da4: inc eax
        pc = 0x6f6da5; continue;
      case 0x6f6da5:
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6da5: imul eax, ebp
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x50) | 0) >>> 0), (R.eax >>> 0), 32)); // 6f6da8: sub dword ptr [esp + 0x50], eax
        pc = 0x6f6dac; continue;
      case 0x6f6dac:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6dac: mov eax, dword ptr [esi + 0x19e]
        R.sub(((R.edi >>> 0) & 0xffff), 0x5a, 16); // 6f6db2: cmp di, 0x5a
        R.ecx = (R.m.u32(((R.eax + 0xf57a) | 0) >>> 0)) | 0; // 6f6db6: mov ecx, dword ptr [eax + 0xf57a]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6f6dbc: mov dword ptr [esp + 0x48], ecx
        if (!R.cLE) { pc = 0x6f6e96; continue; } // 6f6dc0: jg 0x6f6e96
        pc = 0x6f6dc6; continue;
      case 0x6f6dc6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6dc6: mov dl, byte ptr [esi + 0x105]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6dcc: mov bl, byte ptr [esi + 0x10c]
        R.push(0xc8); // 6f6dd2: push 0xc8
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f6dd7: mov byte ptr [esp + 0x15], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6ddb: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6de0: movsx edx, byte ptr [esp + 0x15]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6de5: movsx ecx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f6de8: imul ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6deb: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f6dee: cmp ecx, eax
        if (!R.cLE) { pc = 0x6f6e3e; continue; } // 6f6df0: jg 0x6f6e3e
        pc = 0x6f6df2; continue;
      case 0x6f6df2:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6f6df2: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6f6df6: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f6dfc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f6dfe: test ah, 1
        if (!R.zf) { pc = 0x6f6e3e; continue; } // 6f6e01: jne 0x6f6e3e
        pc = 0x6f6e03; continue;
      case 0x6f6e03:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6e03: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6e09: push 0
        R.push((R.esi >>> 0)); // 6f6e0b: push esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 6f6e0c: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6e11: test al, al
        if (!R.zf) { pc = 0x6f6e3e; continue; } // 6f6e13: jne 0x6f6e3e
        pc = 0x6f6e15; continue;
      case 0x6f6e15:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6e15: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6f6e1b: cmp byte ptr [eax + 0x8ea9], 4
        if (!R.cL) { pc = 0x6f6e96; continue; } // 6f6e22: jge 0x6f6e96
        pc = 0x6f6e24; continue;
      case 0x6f6e24:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6f6e24: mov ecx, dword ptr [esp + 0x58]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6f6e28: mov edx, dword ptr [esp + 0x54]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e2c: mov al, byte ptr [esi + 0x103]
        R.push((R.ecx >>> 0)); // 6f6e32: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e33: mov cl, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 6f6e39: push edx
        R.push((R.eax >>> 0)); // 6f6e3a: push eax
        R.push((R.ecx >>> 0)); // 6f6e3b: push ecx
        pc = 0x6f6e8f; continue; // 6f6e3c: jmp 0x6f6e8f
      case 0x6f6e3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e3e: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e41: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6e47: test al, al
        if (!R.zf) { pc = 0x6f6e75; continue; } // 6f6e49: jne 0x6f6e75
        pc = 0x6f6e4b; continue;
      case 0x6f6e4b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6f6e4b: cmp cl, 9
        if (!R.cL) { pc = 0x6f6e63; continue; } // 6f6e4e: jge 0x6f6e63
        pc = 0x6f6e50; continue;
      case 0x6f6e50:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e50: mov dl, byte ptr [esi + 0x102]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6e56: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6f6e59: add eax, 3
        R.push((R.eax >>> 0)); // 6f6e5c: push eax
        R.push(0x4); // 6f6e5d: push 4
        R.push((R.ecx >>> 0)); // 6f6e5f: push ecx
        R.push((R.edx >>> 0)); // 6f6e60: push edx
        pc = 0x6f6e8f; continue; // 6f6e61: jmp 0x6f6e8f
      case 0x6f6e63:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e63: mov dl, byte ptr [esi + 0x102]
        R.eax = (0xb) | 0; // 6f6e69: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6f6e6e: push eax
        R.push(0x4); // 6f6e6f: push 4
        R.push((R.ecx >>> 0)); // 6f6e71: push ecx
        R.push((R.edx >>> 0)); // 6f6e72: push edx
        pc = 0x6f6e8f; continue; // 6f6e73: jmp 0x6f6e8f
      case 0x6f6e75:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6f6e75: cmp cl, 3
        if (R.cLE) { pc = 0x6f6e82; continue; } // 6f6e78: jle 0x6f6e82
        pc = 0x6f6e7a; continue;
      case 0x6f6e7a:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6e7a: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6f6e7d: sub eax, 3
        pc = 0x6f6e84; continue; // 6f6e80: jmp 0x6f6e84
      case 0x6f6e82:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f6e82: xor eax, eax
        pc = 0x6f6e84; continue;
      case 0x6f6e84:
        R.push((R.eax >>> 0)); // 6f6e84: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e85: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6f6e8b: push 4
        R.push((R.ecx >>> 0)); // 6f6e8d: push ecx
        R.push((R.eax >>> 0)); // 6f6e8e: push eax
        pc = 0x6f6e8f; continue;
      case 0x6f6e8f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f6e8f: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f6e91: call 0x6f4920
        pc = 0x6f6e96; continue;
      case 0x6f6e96:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e96: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6e99: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6e9b: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f6ebb; continue; } // 6f6ea1: jne 0x6f6ebb
        pc = 0x6f6ea3; continue;
      case 0x6f6ea3:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6ea3: cmp al, 2
        if (R.cL) { pc = 0x6f6ee7; continue; } // 6f6ea5: jl 0x6f6ee7
        pc = 0x6f6ea7; continue;
      case 0x6f6ea7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6ea7: cmp al, 6
        if (!R.cLE) { pc = 0x6f6ee7; continue; } // 6f6ea9: jg 0x6f6ee7
        pc = 0x6f6eab; continue;
      case 0x6f6eab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6eab: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6eb1: cmp al, 0xa
        if (R.cL) { pc = 0x6f6ee7; continue; } // 6f6eb3: jl 0x6f6ee7
        pc = 0x6f6eb5; continue;
      case 0x6f6eb5:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6eb5: cmp al, 0xb
        if (R.cLE) { pc = 0x6f6ed1; continue; } // 6f6eb7: jle 0x6f6ed1
        pc = 0x6f6eb9; continue;
      case 0x6f6eb9:
        pc = 0x6f6ee7; continue; // 6f6eb9: jmp 0x6f6ee7
      case 0x6f6ebb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6ebb: cmp al, 2
        if (R.cL) { pc = 0x6f6ee7; continue; } // 6f6ebd: jl 0x6f6ee7
        pc = 0x6f6ebf; continue;
      case 0x6f6ebf:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6ebf: cmp al, 6
        if (!R.cLE) { pc = 0x6f6ee7; continue; } // 6f6ec1: jg 0x6f6ee7
        pc = 0x6f6ec3; continue;
      case 0x6f6ec3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6ec3: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6ec9: test al, al
        if (R.cL) { pc = 0x6f6ee7; continue; } // 6f6ecb: jl 0x6f6ee7
        pc = 0x6f6ecd; continue;
      case 0x6f6ecd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6ecd: cmp al, 1
        if (!R.cLE) { pc = 0x6f6ee7; continue; } // 6f6ecf: jg 0x6f6ee7
        pc = 0x6f6ed1; continue;
      case 0x6f6ed1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6ed1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f6ed7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f6ed8: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f6edd: cmp ax, 1
        if (R.zf) { pc = 0x6f6f69; continue; } // 6f6ee1: je 0x6f6f69
        pc = 0x6f6ee7; continue;
      case 0x6f6ee7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6ee7: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6eea: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6eec: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f6f0e; continue; } // 6f6ef2: jne 0x6f6f0e
        pc = 0x6f6ef4; continue;
      case 0x6f6ef4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6ef4: cmp al, 2
        if (R.cL) { pc = 0x6f6f28; continue; } // 6f6ef6: jl 0x6f6f28
        pc = 0x6f6ef8; continue;
      case 0x6f6ef8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6ef8: cmp al, 6
        if (!R.cLE) { pc = 0x6f6f28; continue; } // 6f6efa: jg 0x6f6f28
        pc = 0x6f6efc; continue;
      case 0x6f6efc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6efc: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6f02: cmp al, 0xa
        if (R.cL) { pc = 0x6f6f28; continue; } // 6f6f04: jl 0x6f6f28
        pc = 0x6f6f06; continue;
      case 0x6f6f06:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6f06: cmp al, 0xb
        if (!R.cLE) { pc = 0x6f6f28; continue; } // 6f6f08: jg 0x6f6f28
        pc = 0x6f6f0a; continue;
      case 0x6f6f0a:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f6f0a: mov cl, 1
        pc = 0x6f6f2a; continue; // 6f6f0c: jmp 0x6f6f2a
      case 0x6f6f0e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6f0e: cmp al, 2
        if (R.cL) { pc = 0x6f6f28; continue; } // 6f6f10: jl 0x6f6f28
        pc = 0x6f6f12; continue;
      case 0x6f6f12:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6f12: cmp al, 6
        if (!R.cLE) { pc = 0x6f6f28; continue; } // 6f6f14: jg 0x6f6f28
        pc = 0x6f6f16; continue;
      case 0x6f6f16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6f16: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6f1c: test al, al
        if (R.cL) { pc = 0x6f6f28; continue; } // 6f6f1e: jl 0x6f6f28
        pc = 0x6f6f20; continue;
      case 0x6f6f20:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6f20: cmp al, 1
        if (!R.cLE) { pc = 0x6f6f28; continue; } // 6f6f22: jg 0x6f6f28
        pc = 0x6f6f24; continue;
      case 0x6f6f24:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f6f24: mov cl, 1
        pc = 0x6f6f2a; continue; // 6f6f26: jmp 0x6f6f2a
      case 0x6f6f28:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6f28: xor cl, cl
        pc = 0x6f6f2a; continue;
      case 0x6f6f2a:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f6f2a: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6f2d: movsx eax, byte ptr [edx + 0x5c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f6f31: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f6f34: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6f37: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f6f3a: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f6f3d: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f6f40: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6f6f43: shl eax, 2
        R.ecx = (((R.eax + R.edx * 8 + 0x64) | 0)) | 0; // 6f6f46: lea ecx, [eax + edx*8 + 0x64]
        R.push((R.ecx >>> 0)); // 6f6f4a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6f4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6f50: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f6f53: test eax, eax
        if (!R.zf) { pc = 0x6f6f69; continue; } // 6f6f55: jne 0x6f6f69
        pc = 0x6f6f57; continue;
      case 0x6f6f57:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f6f57: mov ax, word ptr [esi + 0x164]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x25) & 0xff) << 0)) | 0; // 6f6f5e: mov bl, 0x25
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f6f60: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue; // 6f6f64: jmp 0x6f71e8
      case 0x6f6f69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6f69: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f6f6d: cmp al, 4
        if (R.cL) { pc = 0x6f7109; continue; } // 6f6f6f: jl 0x6f7109
        pc = 0x6f6f75; continue;
      case 0x6f6f75:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6f75: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6f78: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f6f7e: test dl, dl
        if (!R.zf) { pc = 0x6f6fa0; continue; } // 6f6f80: jne 0x6f6fa0
        pc = 0x6f6f82; continue;
      case 0x6f6f82:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f6f82: cmp cl, 2
        if (R.cL) { pc = 0x6f6fb8; continue; } // 6f6f85: jl 0x6f6fb8
        pc = 0x6f6f87; continue;
      case 0x6f6f87:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f6f87: cmp cl, 6
        if (!R.cLE) { pc = 0x6f6fb8; continue; } // 6f6f8a: jg 0x6f6fb8
        pc = 0x6f6f8c; continue;
      case 0x6f6f8c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6f8c: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6f92: cmp al, 0xa
        if (R.cL) { pc = 0x6f6fb8; continue; } // 6f6f94: jl 0x6f6fb8
        pc = 0x6f6f96; continue;
      case 0x6f6f96:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6f96: cmp al, 0xb
        if (R.cLE) { pc = 0x6f7037; continue; } // 6f6f98: jle 0x6f7037
        pc = 0x6f6f9e; continue;
      case 0x6f6f9e:
        pc = 0x6f6fb8; continue; // 6f6f9e: jmp 0x6f6fb8
      case 0x6f6fa0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f6fa0: cmp cl, 2
        if (R.cL) { pc = 0x6f6fb8; continue; } // 6f6fa3: jl 0x6f6fb8
        pc = 0x6f6fa5; continue;
      case 0x6f6fa5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f6fa5: cmp cl, 6
        if (!R.cLE) { pc = 0x6f6fb8; continue; } // 6f6fa8: jg 0x6f6fb8
        pc = 0x6f6faa; continue;
      case 0x6f6faa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6faa: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6fb0: test al, al
        if (R.cL) { pc = 0x6f6fb8; continue; } // 6f6fb2: jl 0x6f6fb8
        pc = 0x6f6fb4; continue;
      case 0x6f6fb4:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6fb4: cmp al, 1
        if (R.cLE) { pc = 0x6f7037; continue; } // 6f6fb6: jle 0x6f7037
        pc = 0x6f6fb8; continue;
      case 0x6f6fb8:
        R.edi = (((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6fb8: movsx edi, byte ptr [esi + 0x10c]
        R.eax = (0x14) | 0; // 6f6fbf: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6f6fc4: sub eax, edi
        R.edi = (((R.eax * 8) | 0)) | 0; // 6f6fc6: lea edi, [eax*8]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f6fcd: sub edi, eax
        R.eax = (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f6fcf: movsx eax, word ptr [esp + 0x50]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f6fd4: cmp eax, edi
        if (R.cLE) { pc = 0x6f7037; continue; } // 6f6fd6: jle 0x6f7037
        pc = 0x6f6fd8; continue;
      case 0x6f6fd8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6fd8: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 6f6fde: push eax
        R.push((R.ecx >>> 0)); // 6f6fdf: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6fe0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f6fe6: push edx
        R.call(0x6c41b0, { n: 3, thisEcx: true, calleeClean: true }); // 6f6fe7: call 0x6c41b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6fec: test al, al
        if (R.zf) { pc = 0x6f7037; continue; } // 6f6fee: je 0x6f7037
        pc = 0x6f6ff0; continue;
      case 0x6f6ff0:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f6ff0: movsx ax, byte ptr [esi + 0x10c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6ff8: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.sub((R.eax >>> 0), 0x14, 32)) | 0; // 6f6ffe: sub eax, 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6f7001: mov bl, 0xc
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 6f7003: mov dword ptr [esp + 0x40], 1
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f700b: lea eax, [eax + eax*4]
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f700e: mov byte ptr [esp + 0x58], bl
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6f7012: shl eax, 1
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x132) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6f7014: add ax, word ptr [esi + 0x132]
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x2); // 6f701b: mov byte ptr [ecx + 0x8ea9], 2
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7022: mov edx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7028: mov cl, byte ptr [edx + 0x8ea9]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f702e: mov byte ptr [esp + 0x10], cl
        pc = 0x6f71e8; continue; // 6f7032: jmp 0x6f71e8
      case 0x6f7037:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6f7037: fld dword ptr [esi + 0x1a2]
        R.edx = (((R.m.u8(((R.esi + 0xff) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f703d: movsx edx, byte ptr [esi + 0xff]
        R.st[0] = R.st[0] * 0.01; // 6f7044: fmul qword ptr [0x967898]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6f704a: mov dword ptr [esp + 0x54], edx
        R.st[0] = R.st[0] + 0.75; // 6f704e: fadd qword ptr [0x969040]
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6f7054: fild dword ptr [esp + 0x54]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6f7058: fmulp st(1)
        R.st[0] = R.st[0] + 5.0; // 6f705a: fadd qword ptr [0x9688a0]
        R.st[0] = R.st[0] * 0.5; // 6f7060: fmul qword ptr [0x968968]
        R.ftol(); // 6f7066: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f706b: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f706d: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f7070: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7072: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f7094; continue; } // 6f7078: jne 0x6f7094
        pc = 0x6f707a; continue;
      case 0x6f707a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f707a: cmp al, 2
        if (R.cL) { pc = 0x6f70ae; continue; } // 6f707c: jl 0x6f70ae
        pc = 0x6f707e; continue;
      case 0x6f707e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f707e: cmp al, 6
        if (!R.cLE) { pc = 0x6f70ae; continue; } // 6f7080: jg 0x6f70ae
        pc = 0x6f7082; continue;
      case 0x6f7082:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7082: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f7088: cmp al, 0xa
        if (R.cL) { pc = 0x6f70ae; continue; } // 6f708a: jl 0x6f70ae
        pc = 0x6f708c; continue;
      case 0x6f708c:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f708c: cmp al, 0xb
        if (!R.cLE) { pc = 0x6f70ae; continue; } // 6f708e: jg 0x6f70ae
        pc = 0x6f7090; continue;
      case 0x6f7090:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f7090: mov cl, 1
        pc = 0x6f70b0; continue; // 6f7092: jmp 0x6f70b0
      case 0x6f7094:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7094: cmp al, 2
        if (R.cL) { pc = 0x6f70ae; continue; } // 6f7096: jl 0x6f70ae
        pc = 0x6f7098; continue;
      case 0x6f7098:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7098: cmp al, 6
        if (!R.cLE) { pc = 0x6f70ae; continue; } // 6f709a: jg 0x6f70ae
        pc = 0x6f709c; continue;
      case 0x6f709c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f709c: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f70a2: test al, al
        if (R.cL) { pc = 0x6f70ae; continue; } // 6f70a4: jl 0x6f70ae
        pc = 0x6f70a6; continue;
      case 0x6f70a6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f70a6: cmp al, 1
        if (!R.cLE) { pc = 0x6f70ae; continue; } // 6f70a8: jg 0x6f70ae
        pc = 0x6f70aa; continue;
      case 0x6f70aa:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f70aa: mov cl, 1
        pc = 0x6f70b0; continue; // 6f70ac: jmp 0x6f70b0
      case 0x6f70ae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f70ae: xor cl, cl
        pc = 0x6f70b0; continue;
      case 0x6f70b0:
        R.eax = (((R.m.u8(((R.esi + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f70b0: movsx eax, byte ptr [esi + 0x24]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f70b4: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f70b7: movsx eax, cl
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6f70ba: shl edx, 4
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f70bd: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f70c0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f70c3: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f70c6: lea eax, [eax + eax*4]
        R.ecx = (((R.edx + R.eax * 4 + 0x46) | 0)) | 0; // 6f70c9: lea ecx, [edx + eax*4 + 0x46]
        R.push((R.ecx >>> 0)); // 6f70cd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f70ce: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f70d3: movsx edx, bl
        R.push((R.edx >>> 0)); // 6f70d6: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 6f70d7: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f70d9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f70de: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f70e1: cmp eax, edi
        if (R.cLE) { pc = 0x6f70f7; continue; } // 6f70e3: jle 0x6f70f7
        pc = 0x6f70e5; continue;
      case 0x6f70e5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x176) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f70e5: mov ax, word ptr [esi + 0x176]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2e) & 0xff) << 0)) | 0; // 6f70ec: mov bl, 0x2e
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f70ee: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue; // 6f70f2: jmp 0x6f71e8
      case 0x6f70f7:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x144) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f70f7: mov ax, word ptr [esi + 0x144]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x15) & 0xff) << 0)) | 0; // 6f70fe: mov bl, 0x15
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f7100: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue; // 6f7104: jmp 0x6f71e8
      case 0x6f7109:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f7109: cmp al, 3
        if (R.zf) { pc = 0x6f7123; continue; } // 6f710b: je 0x6f7123
        pc = 0x6f710d; continue;
      case 0x6f710d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f710d: cmp al, 2
        if (R.zf) { pc = 0x6f7123; continue; } // 6f710f: je 0x6f7123
        pc = 0x6f7111; continue;
      case 0x6f7111:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x134) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f7111: mov ax, word ptr [esi + 0x134]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xd) & 0xff) << 0)) | 0; // 6f7118: mov bl, 0xd
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f711a: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue; // 6f711e: jmp 0x6f71e8
      case 0x6f7123:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7123: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7126: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7128: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x6f714e; continue; } // 6f712e: jne 0x6f714e
        pc = 0x6f7130; continue;
      case 0x6f7130:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f7130: cmp al, 0xb
        if (!R.zf) { pc = 0x6f7142; continue; } // 6f7132: jne 0x6f7142
        pc = 0x6f7134; continue;
      case 0x6f7134:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7134: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f713a: cmp al, 3
        if (R.cL) { pc = 0x6f7142; continue; } // 6f713c: jl 0x6f7142
        pc = 0x6f713e; continue;
      case 0x6f713e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f713e: cmp al, 5
        if (R.cLE) { pc = 0x6f7177; continue; } // 6f7140: jle 0x6f7177
        pc = 0x6f7142; continue;
      case 0x6f7142:
        R.push(0x0); // 6f7142: push 0
        R.push(0x0); // 6f7144: push 0
        R.push(0x0); // 6f7146: push 0
        R.push(0x0); // 6f7148: push 0
        R.push(0xb); // 6f714a: push 0xb
        pc = 0x6f716a; continue; // 6f714c: jmp 0x6f716a
      case 0x6f714e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f714e: test al, al
        if (!R.zf) { pc = 0x6f7160; continue; } // 6f7150: jne 0x6f7160
        pc = 0x6f7152; continue;
      case 0x6f7152:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7152: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f7158: cmp al, 3
        if (R.cL) { pc = 0x6f7160; continue; } // 6f715a: jl 0x6f7160
        pc = 0x6f715c; continue;
      case 0x6f715c:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f715c: cmp al, 5
        if (R.cLE) { pc = 0x6f7177; continue; } // 6f715e: jle 0x6f7177
        pc = 0x6f7160; continue;
      case 0x6f7160:
        R.push(0x0); // 6f7160: push 0
        R.push(0x0); // 6f7162: push 0
        R.push(0x0); // 6f7164: push 0
        R.push(0x0); // 6f7166: push 0
        R.push(0x0); // 6f7168: push 0
        pc = 0x6f716a; continue;
      case 0x6f716a:
        R.push(0x4); // 6f716a: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f716c: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f716e: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7173: test al, al
        if (R.zf) { pc = 0x6f71db; continue; } // 6f7175: je 0x6f71db
        pc = 0x6f7177; continue;
      case 0x6f7177:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6f7177: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 1.41); R.fpop(); // 6f717b: fcomp qword ptr [0x96d7a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f7181: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f7183: test ah, 1
        if (R.zf) { pc = 0x6f71db; continue; } // 6f7186: je 0x6f71db
        pc = 0x6f7188; continue;
      case 0x6f7188:
        R.eax = (((R.m.u16(((R.esi + 0x132) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f7188: movsx eax, word ptr [esi + 0x132]
        R.push((R.eax >>> 0)); // 6f718f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7190: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x190) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f7195: movsx ecx, word ptr [esi + 0x190]
        R.push((R.ecx >>> 0)); // 6f719c: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 6f719d: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f719f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f71a4: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f71a7: cmp eax, edi
        if (R.cLE) { pc = 0x6f71db; continue; } // 6f71a9: jle 0x6f71db
        pc = 0x6f71ab; continue;
      case 0x6f71ab:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6f71ab: fld dword ptr [esi + 0x99]
        R.ftol(); // 6f71b1: call 0x945640
        R.push((R.eax >>> 0)); // 6f71b6: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f71b7: call 0x90cfc0
        R.push(0x5); // 6f71bc: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 6f71be: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f71c0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f71c5: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6f71c8: cmp edi, eax
        if (R.cL) { pc = 0x6f71db; continue; } // 6f71ca: jl 0x6f71db
        pc = 0x6f71cc; continue;
      case 0x6f71cc:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x190) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f71cc: mov ax, word ptr [esi + 0x190]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3b) & 0xff) << 0)) | 0; // 6f71d3: mov bl, 0x3b
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f71d5: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue; // 6f71d9: jmp 0x6f71e8
      case 0x6f71db:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x132) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f71db: mov ax, word ptr [esi + 0x132]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6f71e2: mov bl, 0xc
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f71e4: mov byte ptr [esp + 0x58], bl
        pc = 0x6f71e8; continue;
      case 0x6f71e8:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f71e8: movsx edx, ax
        R.push((R.edx >>> 0)); // 6f71eb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f71ec: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 6f71f1: mov edi, eax
        R.eax = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f71f3: movsx eax, word ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 6f71f8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f71f9: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f71fe: movsx ecx, word ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 6f7203: push ecx
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f7204: sub edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7206: call 0x90cfc0
        R.edx = (((R.m.u16(((R.esp + 0x5c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f720b: movsx edx, word ptr [esp + 0x5c]
        R.push((R.edx >>> 0)); // 6f7210: push edx
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f7211: sub edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7213: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f7218: add edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6f721a: add esp, 0x10
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 6f721d: mov dword ptr [esp + 0x34], edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6f7221: mov ecx, esi
        R.edi = ((R.edi & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f7223: movsx di, bl
        R.push((R.edi >>> 0)); // 6f7227: push edi
        R.push(0xbf800000); // 6f7228: push 0xbf800000
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f722d: mov word ptr [esp + 0x40], di
        R.call(0x6f56c0, { n: 2, thisEcx: true, calleeClean: true }); // 6f7232: call 0x6f56c0
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6f7237: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 6f723b: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 6f723f: push eax
        R.push((R.ecx >>> 0)); // 6f7240: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7241: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f7247: push edi
        R.push((R.esi >>> 0)); // 6f7248: push esi
        R.call(0x6cfca0, { n: 4, thisEcx: true, calleeClean: true }); // 6f7249: call 0x6cfca0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f724e: test al, al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f7250: mov byte ptr [esp + 0x20], al
        if (R.zf) { pc = 0x6f72aa; continue; } // 6f7254: je 0x6f72aa
        pc = 0x6f7256; continue;
      case 0x6f7256:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 6f7256: fld dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 5.0; // 6f725a: fmul dword ptr [0x968990]
        R.st[0] = R.st[0] + 2.0; // 6f7260: fadd dword ptr [0x9689a8]
        R.ftol(); // 6f7266: call 0x945640
        R.push((R.eax >>> 0)); // 6f726b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f726c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7271: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7274: test eax, eax
        if (!R.zf) { pc = 0x6f7347; continue; } // 6f7276: jne 0x6f7347
        pc = 0x6f727c; continue;
      case 0x6f727c:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f727c: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f7280: mov eax, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7284: mov cl, byte ptr [esi + 0x103]
        R.push((R.edx >>> 0)); // 6f728a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f728b: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 6f7291: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f7292: mov eax, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 6f7296: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7297: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f729d: push edx
        R.push((R.eax >>> 0)); // 6f729e: push eax
        R.push(0x0); // 6f729f: push 0
        R.push(0x0); // 6f72a1: push 0
        R.push((R.esi >>> 0)); // 6f72a3: push esi
        R.push((R.edi >>> 0)); // 6f72a4: push edi
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6f72a5: call 0x6bb9a0
        pc = 0x6f72aa; continue;
      case 0x6f72aa:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f72aa: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6f72b0: mov ebp, dword ptr [esp + 0x58]
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 6f72b4: lea ecx, [esp + 0x3c]
        R.push(0x0); // 6f72b8: push 0
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, (R.esi >>> 0)); // 6f72ba: mov dword ptr [eax + 0xf582], esi
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 6f72c0: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6f72c4: push ecx
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6f72c5: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6f72c9: push edx
        R.ecx = (((R.esp + 0x1f) | 0)) | 0; // 6f72ca: lea ecx, [esp + 0x1f]
        R.push((R.eax >>> 0)); // 6f72ce: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f72cf: mov al, byte ptr [esi + 0x27]
        R.edx = (((R.esp + 0x22) | 0)) | 0; // 6f72d2: lea edx, [esp + 0x22]
        R.push((R.ecx >>> 0)); // 6f72d6: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f72d7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f72dd: push edx
        R.push((R.ebp >>> 0)); // 6f72de: push ebp
        R.push((R.eax >>> 0)); // 6f72df: push eax
        R.push((R.esi >>> 0)); // 6f72e0: push esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 6f72e1: call 0x6c87e0
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f72e6: movsx cx, byte ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6f72ec: mov edx, dword ptr [esp + 0x38]
        R.edi = ((R.eax >>> 0)) | 0; // 6f72f0: mov edi, eax
        R.push(0x0); // 6f72f2: push 0
        R.push((R.ecx >>> 0)); // 6f72f4: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f72f5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f72fb: push edi
        R.push((R.edx >>> 0)); // 6f72fc: push edx
        R.push((R.esi >>> 0)); // 6f72fd: push esi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 6f72fe: call 0x6cfe10
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7303: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f7309: test edi, edi
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, 0x0); // 6f730b: mov dword ptr [eax + 0xf582], 0
        if (R.zf) { pc = 0x6f979b; continue; } // 6f7315: je 0x6f979b
        pc = 0x6f731b; continue;
      case 0x6f731b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f731b: mov cx, word ptr [esp + 0x34]
        R.sub(R.m.u16(((R.esp + 0x24) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6f7320: cmp word ptr [esp + 0x24], cx
        if (!R.cL) { pc = 0x6f7951; continue; } // 6f7325: jge 0x6f7951
        pc = 0x6f732b; continue;
      case 0x6f732b:
        R.push(0x5); // 6f732b: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f732d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7332: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7335: test eax, eax
        if (R.zf) { pc = 0x6f7951; continue; } // 6f7337: je 0x6f7951
        pc = 0x6f733d; continue;
      case 0x6f733d:
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 6f733d: mov byte ptr [esp + 0x54], 0
        pc = 0x6f7a8f; continue; // 6f7342: jmp 0x6f7a8f
      case 0x6f7347:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7347: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f734b: test al, al
        if (R.zf) { pc = 0x6f72aa; continue; } // 6f734d: je 0x6f72aa
        pc = 0x6f7353; continue;
      case 0x6f7353:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f7353: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f7357: mov eax, dword ptr [esp + 0x28]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f735b: lea ecx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6f735f: push ecx
        R.push(0x0); // 6f7360: push 0
        R.push((R.edx >>> 0)); // 6f7362: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f7363: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6f7367: push eax
        R.push((R.ecx >>> 0)); // 6f7368: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7369: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f736f: push esi
        R.call(0x6cfd10, { n: 6, thisEcx: true, calleeClean: true }); // 6f7370: call 0x6cfd10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7375: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7378: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f737b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7381: push 0
        R.push(0xffffffff); // 6f7383: push -1
        R.push(0xffffffff); // 6f7385: push -1
        R.push((R.edx >>> 0)); // 6f7387: push edx
        R.push((R.ecx >>> 0)); // 6f7388: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7389: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f738f: push eax
        R.push(0x1fe8); // 6f7390: push 0x1fe8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7395: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f739a: movsx eax, byte ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6f739f: add eax, -2
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6f73a2: or edi, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6f73a5: cmp eax, 4
        R.ebx = (0x7) | 0; // 6f73a8: mov ebx, 7
        if (!R.cBE) { pc = 0x6f73d2; continue; } // 6f73ad: ja 0x6f73d2
        pc = 0x6f73af; continue;
      case 0x6f73af:
        pc = [0x6f73c4, 0x6f73bd, 0x6f73cb, 0x6f73d2, 0x6f73b6][R.eax >>> 0]; continue; // 6f73af: jmp dword ptr [eax*4 + 0x6f9db8]
      case 0x6f73b6:
        R.edi = (0x1ff5) | 0; // 6f73b6: mov edi, 0x1ff5
        pc = 0x6f73ec; continue; // 6f73bb: jmp 0x6f73ec
      case 0x6f73bd:
        R.edi = (0x1ff7) | 0; // 6f73bd: mov edi, 0x1ff7
        pc = 0x6f73ec; continue; // 6f73c2: jmp 0x6f73ec
      case 0x6f73c4:
        R.edi = (0x1ff9) | 0; // 6f73c4: mov edi, 0x1ff9
        pc = 0x6f73ec; continue; // 6f73c9: jmp 0x6f73ec
      case 0x6f73cb:
        R.edi = (0x1ff8) | 0; // 6f73cb: mov edi, 0x1ff8
        pc = 0x6f73ec; continue; // 6f73d0: jmp 0x6f73ec
      case 0x6f73d2:
        R.push((R.ebx >>> 0)); // 6f73d2: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f73d3: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f73d8: movsx edx, byte ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6f73dd: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f73e0: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f73e3: cmp edx, eax
        if (R.cLE) { pc = 0x6f73ec; continue; } // 6f73e5: jle 0x6f73ec
        pc = 0x6f73e7; continue;
      case 0x6f73e7:
        R.edi = (0x210a) | 0; // 6f73e7: mov edi, 0x210a
        pc = 0x6f73ec; continue;
      case 0x6f73ec:
        R.sub(R.m.u8(((R.esp + 0x20) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f73ec: cmp byte ptr [esp + 0x20], bl
        if (!R.zf) { pc = 0x6f7405; continue; } // 6f73f0: jne 0x6f7405
        pc = 0x6f73f2; continue;
      case 0x6f73f2:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f73f2: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f73f8: mov ebp, 0x1f79
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f73fd: mov byte ptr [eax + 0x8eb2], bl
        pc = 0x6f7442; continue; // 6f7403: jmp 0x6f7442
      case 0x6f7405:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7405: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f7408: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f740a: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f7513; continue; } // 6f7410: jne 0x6f7513
        pc = 0x6f7416; continue;
      case 0x6f7416:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7416: cmp al, 2
        if (R.cL) { pc = 0x6f7430; continue; } // 6f7418: jl 0x6f7430
        pc = 0x6f741a; continue;
      case 0x6f741a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f741a: cmp al, 6
        if (!R.cLE) { pc = 0x6f7430; continue; } // 6f741c: jg 0x6f7430
        pc = 0x6f741e; continue;
      case 0x6f741e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f741e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f7424: cmp al, 0xa
        if (R.cL) { pc = 0x6f7430; continue; } // 6f7426: jl 0x6f7430
        pc = 0x6f7428; continue;
      case 0x6f7428:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f7428: cmp al, 0xb
        if (R.cLE) { pc = 0x6f7539; continue; } // 6f742a: jle 0x6f7539
        pc = 0x6f7430; continue;
      case 0x6f7430:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7430: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f7436: mov ebp, 0x1f79
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6f743b: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6f7442; continue;
      case 0x6f7442:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7442: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7448: mov al, byte ptr [esi + 0x102]
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f744e: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7454: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f745a: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f7460: mov byte ptr [ecx + 0x8ea8], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7466: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7469: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f746b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f7471: sete al
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f7474: mov byte ptr [ecx + 0x8eae], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f747a: mov edx, dword ptr [esi + 0x19e]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f7480: cmp bp, 0x1f7a
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 6f7485: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x6f74b9; continue; } // 6f748f: jne 0x6f74b9
        pc = 0x6f7491; continue;
      case 0x6f7491:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7491: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7494: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f749a: test cl, cl
        R.push(0x0); // 6f749c: push 0
        R.push(0xffffffff); // 6f749e: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f74a0: sete cl
        R.push(0xffffffff); // 6f74a3: push -1
        R.push((R.ecx >>> 0)); // 6f74a5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f74a6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f74ac: push -1
        R.push((R.eax >>> 0)); // 6f74ae: push eax
        R.push(0x1f7a); // 6f74af: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f74b4: call 0x6d6f70
        pc = 0x6f74b9; continue;
      case 0x6f74b9:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6f74b9: cmp di, -1
        if (R.cLE) { pc = 0x6f76b5; continue; } // 6f74bd: jle 0x6f76b5
        pc = 0x6f74c3; continue;
      case 0x6f74c3:
        R.push(0x4); // 6f74c3: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f74c5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f74ca: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f74cd: test eax, eax
        if (!R.zf) { pc = 0x6f7672; continue; } // 6f74cf: jne 0x6f7672
        pc = 0x6f74d5; continue;
      case 0x6f74d5:
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f74d5: movsx edx, byte ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6f74da: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f74db: call 0x90cfc0
        R.push(0x14); // 6f74e0: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6f74e2: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f74e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f74e9: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f74ec: cmp ebx, eax
        if (R.cLE) { pc = 0x6f7648; continue; } // 6f74ee: jle 0x6f7648
        pc = 0x6f74f4; continue;
      case 0x6f74f4:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f74f4: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f74fa: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f74fd: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f74ff: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6f7602; continue; } // 6f7505: jne 0x6f7602
        pc = 0x6f750b; continue;
      case 0x6f750b:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6f750b: mov edx, dword ptr [edx + 0x20]
        pc = 0x6f7605; continue; // 6f750e: jmp 0x6f7605
      case 0x6f7513:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7513: cmp al, 2
        if (R.cL) { pc = 0x6f7430; continue; } // 6f7515: jl 0x6f7430
        pc = 0x6f751b; continue;
      case 0x6f751b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f751b: cmp al, 6
        if (!R.cLE) { pc = 0x6f7430; continue; } // 6f751d: jg 0x6f7430
        pc = 0x6f7523; continue;
      case 0x6f7523:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7523: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7529: test al, al
        if (R.cL) { pc = 0x6f7430; continue; } // 6f752b: jl 0x6f7430
        pc = 0x6f7531; continue;
      case 0x6f7531:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f7531: cmp al, 1
        if (!R.cLE) { pc = 0x6f7430; continue; } // 6f7533: jg 0x6f7430
        pc = 0x6f7539; continue;
      case 0x6f7539:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6f7539: cmp di, -1
        if (!R.zf) { pc = 0x6f7598; continue; } // 6f753d: jne 0x6f7598
        pc = 0x6f753f; continue;
      case 0x6f753f:
        R.push(0x4); // 6f753f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7541: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7546: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6f7549: sub eax, 0
        if (R.zf) { pc = 0x6f7570; continue; } // 6f754c: je 0x6f7570
        pc = 0x6f754e; continue;
      case 0x6f754e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f754e: dec eax
        if (!R.zf) { pc = 0x6f7598; continue; } // 6f754f: jne 0x6f7598
        pc = 0x6f7551; continue;
      case 0x6f7551:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7551: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7554: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f755a: test cl, cl
        R.push(0x0); // 6f755c: push 0
        R.push(0xffffffff); // 6f755e: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f7560: sete cl
        R.push(0xffffffff); // 6f7563: push -1
        R.push((R.ecx >>> 0)); // 6f7565: push ecx
        R.push(0xffffffff); // 6f7566: push -1
        R.push((R.eax >>> 0)); // 6f7568: push eax
        R.push(0x20ec); // 6f7569: push 0x20ec
        pc = 0x6f758d; continue; // 6f756e: jmp 0x6f758d
      case 0x6f7570:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7570: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7573: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f7579: test dl, dl
        R.push(0x0); // 6f757b: push 0
        R.push(0xffffffff); // 6f757d: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f757f: sete dl
        R.push(0xffffffff); // 6f7582: push -1
        R.push((R.edx >>> 0)); // 6f7584: push edx
        R.push(0xffffffff); // 6f7585: push -1
        R.push((R.eax >>> 0)); // 6f7587: push eax
        R.push(0x20e9); // 6f7588: push 0x20e9
        pc = 0x6f758d; continue;
      case 0x6f758d:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f758d: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7593: call 0x6d6f70
        pc = 0x6f7598; continue;
      case 0x6f7598:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7598: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (0x1f7a) | 0; // 6f759e: mov ebp, 0x1f7a
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6f75a3: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f75aa: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, 0x0); // 6f75b0: mov dword ptr [ecx + 0x478a], 0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f75ba: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6f75bd: add word ptr [esi + 0x35], 0xfe0c
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f75c3: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 6f75c7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f75c8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f75cd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f75d0: test eax, eax
        if (!R.zf) { pc = 0x6f7442; continue; } // 6f75d2: jne 0x6f7442
        pc = 0x6f75d8; continue;
      case 0x6f75d8:
        R.push(0xa); // 6f75d8: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f75da: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f75df: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f75e2: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f75e4: neg al
        R.push((R.eax >>> 0)); // 6f75e6: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f75e7: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f75ec: test al, al
        if (R.zf) { pc = 0x6f7442; continue; } // 6f75ee: je 0x6f7442
        pc = 0x6f75f4; continue;
      case 0x6f75f4:
        R.push(0x0); // 6f75f4: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f75f6: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f75f8: call 0x6eecb0
        pc = 0x6f7442; continue; // 6f75fd: jmp 0x6f7442
      case 0x6f7602:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f7602: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6f7605; continue;
      case 0x6f7605:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6f7605: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f7608: test ebx, ebx
        if (R.zf) { pc = 0x6f7648; continue; } // 6f760a: je 0x6f7648
        pc = 0x6f760c; continue;
      case 0x6f760c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f760c: test cl, cl
        if (!R.zf) { pc = 0x6f761b; continue; } // 6f760e: jne 0x6f761b
        pc = 0x6f7610; continue;
      case 0x6f7610:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f7610: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6f7616: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6f7624; continue; // 6f7619: jmp 0x6f7624
      case 0x6f761b:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f761b: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f7621: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6f7624; continue;
      case 0x6f7624:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6f7624: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6f7627: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6f7648; continue; } // 6f762b: jne 0x6f7648
        pc = 0x6f762d; continue;
      case 0x6f762d:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f762d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f7633: push 0
        R.push(0xffffffff); // 6f7635: push -1
        R.push(0xffffffff); // 6f7637: push -1
        R.push(0x0); // 6f7639: push 0
        R.push(0x0); // 6f763b: push 0
        R.push((R.eax >>> 0)); // 6f763d: push eax
        R.push(0x20f5); // 6f763e: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7643: call 0x6d6f70
        pc = 0x6f7648; continue;
      case 0x6f7648:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7648: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f764b: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f764e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7654: push 0
        R.push(0xffffffff); // 6f7656: push -1
        R.push(0xffffffff); // 6f7658: push -1
        R.push((R.edx >>> 0)); // 6f765a: push edx
        R.push((R.ecx >>> 0)); // 6f765b: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f765c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f7662: push eax
        R.push(0x2109); // 6f7663: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7668: call 0x6d6f70
        R.ebx = (0x7) | 0; // 6f766d: mov ebx, 7
        pc = 0x6f7672; continue;
      case 0x6f7672:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7672: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7675: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7678: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f767e: push 0
        R.push(0xffffffff); // 6f7680: push -1
        R.push(0xffffffff); // 6f7682: push -1
        R.push((R.edx >>> 0)); // 6f7684: push edx
        R.push((R.ecx >>> 0)); // 6f7685: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7686: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f768c: push eax
        R.push((R.edi >>> 0)); // 6f768d: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f768e: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7693: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7697: cmp al, 6
        if (R.zf) { pc = 0x6f76a7; continue; } // 6f7699: je 0x6f76a7
        pc = 0x6f769b; continue;
      case 0x6f769b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f769b: cmp al, 3
        if (R.zf) { pc = 0x6f76a7; continue; } // 6f769d: je 0x6f76a7
        pc = 0x6f769f; continue;
      case 0x6f769f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f769f: cmp al, 4
        if (R.zf) { pc = 0x6f76a7; continue; } // 6f76a1: je 0x6f76a7
        pc = 0x6f76a3; continue;
      case 0x6f76a3:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f76a3: cmp al, 5
        if (!R.zf) { pc = 0x6f76b5; continue; } // 6f76a5: jne 0x6f76b5
        pc = 0x6f76a7; continue;
      case 0x6f76a7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f76a7: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f76ad: push 0
        R.push((R.esi >>> 0)); // 6f76af: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6f76b0: call 0x6cda20
        pc = 0x6f76b5; continue;
      case 0x6f76b5:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f76b5: cmp bp, 0x1f7a
        if (R.zf) { pc = 0x6f787d; continue; } // 6f76ba: je 0x6f787d
        pc = 0x6f76c0; continue;
      case 0x6f76c0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f76c0: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f76c6: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f76c8: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f76ce: mov byte ptr [esp + 0x54], dl
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6f76d2: mov eax, dword ptr [esp + 0x54]
        R.push((R.eax >>> 0)); // 6f76d6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f76d7: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f76da: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f76dc: sete dl
        R.push((R.edx >>> 0)); // 6f76df: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6f76e0: call 0x6ceb90
        R.edi = ((R.eax >>> 0)) | 0; // 6f76e5: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f76e7: test edi, edi
        if (!R.zf) { pc = 0x6f7708; continue; } // 6f76e9: jne 0x6f7708
        pc = 0x6f76eb; continue;
      case 0x6f76eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f76eb: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f76ee: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f76f4: test cl, cl
        R.push((R.edi >>> 0)); // 6f76f6: push edi
        R.push(0xffffffff); // 6f76f7: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f76f9: sete cl
        R.push(0xffffffff); // 6f76fc: push -1
        R.push((R.ecx >>> 0)); // 6f76fe: push ecx
        R.push(0xffffffff); // 6f76ff: push -1
        R.push((R.eax >>> 0)); // 6f7701: push eax
        R.push((R.ebp >>> 0)); // 6f7702: push ebp
        pc = 0x6f7872; continue; // 6f7703: jmp 0x6f7872
      case 0x6f7708:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7708: mov al, byte ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f770c: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6f770f: push 0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f7711: cmp al, bl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7713: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f7719: push -1
        R.push(0xffffffff); // 6f771b: push -1
        if (!R.zf) { pc = 0x6f7731; continue; } // 6f771d: jne 0x6f7731
        pc = 0x6f771f; continue;
      case 0x6f771f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f771f: mov cl, byte ptr [edi + 0x2e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f7722: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f7724: sete dl
        R.push((R.edx >>> 0)); // 6f7727: push edx
        R.push((R.ecx >>> 0)); // 6f7728: push ecx
        R.push((R.eax >>> 0)); // 6f7729: push eax
        R.push(0x21e2); // 6f772a: push 0x21e2
        pc = 0x6f773b; continue; // 6f772f: jmp 0x6f773b
      case 0x6f7731:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f7731: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f7733: sete dl
        R.push((R.edx >>> 0)); // 6f7736: push edx
        R.push(0xffffffff); // 6f7737: push -1
        R.push((R.eax >>> 0)); // 6f7739: push eax
        R.push((R.ebp >>> 0)); // 6f773a: push ebp
        pc = 0x6f773b; continue;
      case 0x6f773b:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f773b: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7741: call 0x6d6f70
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f79, 16); // 6f7746: cmp bp, 0x1f79
        if (!R.zf) { pc = 0x6f787d; continue; } // 6f774b: jne 0x6f787d
        pc = 0x6f7751; continue;
      case 0x6f7751:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7751: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7755: test al, al
        if (!R.zf) { pc = 0x6f787d; continue; } // 6f7757: jne 0x6f787d
        pc = 0x6f775d; continue;
      case 0x6f775d:
        R.sub(R.m.u8(((R.esp + 0x20) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f775d: cmp byte ptr [esp + 0x20], bl
        if (!R.zf) { pc = 0x6f77ec; continue; } // 6f7761: jne 0x6f77ec
        pc = 0x6f7767; continue;
      case 0x6f7767:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7767: mov cl, byte ptr [edi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f776a: cmp cl, 1
        if (!R.zf) { pc = 0x6f7779; continue; } // 6f776d: jne 0x6f7779
        pc = 0x6f776f; continue;
      case 0x6f776f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f776f: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f7775: cmp al, 4
        if (R.cL) { pc = 0x6f778f; continue; } // 6f7777: jl 0x6f778f
        pc = 0x6f7779; continue;
      case 0x6f7779:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7779: test cl, cl
        if (!R.zf) { pc = 0x6f787d; continue; } // 6f777b: jne 0x6f787d
        pc = 0x6f7781; continue;
      case 0x6f7781:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7781: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f7787: cmp al, bl
        if (R.cLE) { pc = 0x6f787d; continue; } // 6f7789: jle 0x6f787d
        pc = 0x6f778f; continue;
      case 0x6f778f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f778f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7792: mov cl, byte ptr [edi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f7798: cmp dl, 1
        if (!R.zf) { pc = 0x6f77b5; continue; } // 6f779b: jne 0x6f77b5
        pc = 0x6f779d; continue;
      case 0x6f779d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f779d: cmp cl, 2
        if (R.cL) { pc = 0x6f77cb; continue; } // 6f77a0: jl 0x6f77cb
        pc = 0x6f77a2; continue;
      case 0x6f77a2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f77a2: cmp cl, 6
        if (!R.cLE) { pc = 0x6f77cb; continue; } // 6f77a5: jg 0x6f77cb
        pc = 0x6f77a7; continue;
      case 0x6f77a7:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f77a7: cmp al, 0xa
        if (R.cL) { pc = 0x6f77cb; continue; } // 6f77a9: jl 0x6f77cb
        pc = 0x6f77ab; continue;
      case 0x6f77ab:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f77ab: cmp al, 0xb
        if (R.cLE) { pc = 0x6f787d; continue; } // 6f77ad: jle 0x6f787d
        pc = 0x6f77b3; continue;
      case 0x6f77b3:
        pc = 0x6f77cb; continue; // 6f77b3: jmp 0x6f77cb
      case 0x6f77b5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f77b5: cmp cl, 2
        if (R.cL) { pc = 0x6f77cb; continue; } // 6f77b8: jl 0x6f77cb
        pc = 0x6f77ba; continue;
      case 0x6f77ba:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f77ba: cmp cl, 6
        if (!R.cLE) { pc = 0x6f77cb; continue; } // 6f77bd: jg 0x6f77cb
        pc = 0x6f77bf; continue;
      case 0x6f77bf:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f77bf: test al, al
        if (R.cL) { pc = 0x6f77cb; continue; } // 6f77c1: jl 0x6f77cb
        pc = 0x6f77c3; continue;
      case 0x6f77c3:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f77c3: cmp al, 1
        if (R.cLE) { pc = 0x6f787d; continue; } // 6f77c5: jle 0x6f787d
        pc = 0x6f77cb; continue;
      case 0x6f77cb:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f77cb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f77d1: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f77d3: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f77d5: mov dl, byte ptr [edi + 0x2e]
        R.push(0xffffffff); // 6f77d8: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f77da: sete cl
        R.push(0xffffffff); // 6f77dd: push -1
        R.push((R.ecx >>> 0)); // 6f77df: push ecx
        R.push((R.edx >>> 0)); // 6f77e0: push edx
        R.push((R.eax >>> 0)); // 6f77e1: push eax
        R.push(0x21e1); // 6f77e2: push 0x21e1
        pc = 0x6f7872; continue; // 6f77e7: jmp 0x6f7872
      case 0x6f77ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f77ec: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f77f2: cmp al, 2
        if (R.cL) { pc = 0x6f77fa; continue; } // 6f77f4: jl 0x6f77fa
        pc = 0x6f77f6; continue;
      case 0x6f77f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f77f6: cmp al, 6
        if (R.cLE) { pc = 0x6f7837; continue; } // 6f77f8: jle 0x6f7837
        pc = 0x6f77fa; continue;
      case 0x6f77fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f77fa: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f77fd: cmp al, 1
        if (!R.zf) { pc = 0x6f780a; continue; } // 6f77ff: jne 0x6f780a
        pc = 0x6f7801; continue;
      case 0x6f7801:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 6f7801: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x6f7816; continue; } // 6f7808: jl 0x6f7816
        pc = 0x6f780a; continue;
      case 0x6f780a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f780a: test al, al
        if (!R.zf) { pc = 0x6f7837; continue; } // 6f780c: jne 0x6f7837
        pc = 0x6f780e; continue;
      case 0x6f780e:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f780e: cmp byte ptr [edi + 0x103], bl
        if (R.cLE) { pc = 0x6f7837; continue; } // 6f7814: jle 0x6f7837
        pc = 0x6f7816; continue;
      case 0x6f7816:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7816: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7819: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f781c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7822: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7824: test cl, cl
        R.push(0xffffffff); // 6f7826: push -1
        R.push(0xffffffff); // 6f7828: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f782a: sete cl
        R.push((R.ecx >>> 0)); // 6f782d: push ecx
        R.push((R.edx >>> 0)); // 6f782e: push edx
        R.push((R.eax >>> 0)); // 6f782f: push eax
        R.push(0x21df); // 6f7830: push 0x21df
        pc = 0x6f7872; continue; // 6f7835: jmp 0x6f7872
      case 0x6f7837:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7837: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f783a: cmp al, 1
        if (!R.zf) { pc = 0x6f7847; continue; } // 6f783c: jne 0x6f7847
        pc = 0x6f783e; continue;
      case 0x6f783e:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 6f783e: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x6f7853; continue; } // 6f7845: jl 0x6f7853
        pc = 0x6f7847; continue;
      case 0x6f7847:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7847: test al, al
        if (!R.zf) { pc = 0x6f787d; continue; } // 6f7849: jne 0x6f787d
        pc = 0x6f784b; continue;
      case 0x6f784b:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f784b: cmp byte ptr [edi + 0x103], bl
        if (R.cLE) { pc = 0x6f787d; continue; } // 6f7851: jle 0x6f787d
        pc = 0x6f7853; continue;
      case 0x6f7853:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7853: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7856: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7859: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f785f: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7861: test cl, cl
        R.push(0xffffffff); // 6f7863: push -1
        R.push(0xffffffff); // 6f7865: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f7867: sete cl
        R.push((R.ecx >>> 0)); // 6f786a: push ecx
        R.push((R.edx >>> 0)); // 6f786b: push edx
        R.push((R.eax >>> 0)); // 6f786c: push eax
        R.push(0x21e0); // 6f786d: push 0x21e0
        pc = 0x6f7872; continue;
      case 0x6f7872:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7872: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7878: call 0x6d6f70
        pc = 0x6f787d; continue;
      case 0x6f787d:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6f787d: mov eax, dword ptr [esp + 0x58]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7881: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f7887: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f7888: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f788d: test al, al
        if (!R.zf) { pc = 0x6f8cea; continue; } // 6f788f: jne 0x6f8cea
        pc = 0x6f7895; continue;
      case 0x6f7895:
        R.push(0x9); // 6f7895: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7897: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f789c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f789f: test eax, eax
        if (!R.zf) { pc = 0x6f7947; continue; } // 6f78a1: jne 0x6f7947
        pc = 0x6f78a7; continue;
      case 0x6f78a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f78a7: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f78aa: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f78b0: push 0
        R.push(0xffffffff); // 6f78b2: push -1
        R.push(0xffffffff); // 6f78b4: push -1
        R.push((R.ecx >>> 0)); // 6f78b6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f78b7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f78bd: push -1
        R.push((R.eax >>> 0)); // 6f78bf: push eax
        R.push(0x20df); // 6f78c0: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f78c5: call 0x6d6f70
        R.push(0x3); // 6f78ca: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f78cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f78d1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f78d4: test eax, eax
        if (!R.zf) { pc = 0x6f78fb; continue; } // 6f78d6: jne 0x6f78fb
        pc = 0x6f78d8; continue;
      case 0x6f78d8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f78d8: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f78db: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f78e1: push 0
        R.push(0xffffffff); // 6f78e3: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f78e5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f78eb: push -1
        R.push((R.edx >>> 0)); // 6f78ed: push edx
        R.push(0xffffffff); // 6f78ee: push -1
        R.push((R.eax >>> 0)); // 6f78f0: push eax
        R.push(0x20e0); // 6f78f1: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f78f6: call 0x6d6f70
        pc = 0x6f78fb; continue;
      case 0x6f78fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f78fb: mov al, byte ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f78ff: cmp al, 6
        if (R.zf) { pc = 0x6f7916; continue; } // 6f7901: je 0x6f7916
        pc = 0x6f7903; continue;
      case 0x6f7903:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f7903: cmp al, 3
        if (R.zf) { pc = 0x6f7916; continue; } // 6f7905: je 0x6f7916
        pc = 0x6f7907; continue;
      case 0x6f7907:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f7907: cmp al, 4
        if (R.zf) { pc = 0x6f7916; continue; } // 6f7909: je 0x6f7916
        pc = 0x6f790b; continue;
      case 0x6f790b:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f790b: cmp al, 5
        if (R.zf) { pc = 0x6f7916; continue; } // 6f790d: je 0x6f7916
        pc = 0x6f790f; continue;
      case 0x6f790f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f790f: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6f7947; continue; } // 6f7914: jne 0x6f7947
        pc = 0x6f7916; continue;
      case 0x6f7916:
        R.push(0x2); // 6f7916: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7918: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f791d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7920: test eax, eax
        if (!R.zf) { pc = 0x6f7947; continue; } // 6f7922: jne 0x6f7947
        pc = 0x6f7924; continue;
      case 0x6f7924:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7924: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7927: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f792d: push 0
        R.push(0xffffffff); // 6f792f: push -1
        R.push(0xffffffff); // 6f7931: push -1
        R.push((R.ecx >>> 0)); // 6f7933: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7934: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f793a: push -1
        R.push((R.eax >>> 0)); // 6f793c: push eax
        R.push(0x20d9); // 6f793d: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7942: call 0x6d6f70
        pc = 0x6f7947; continue;
      case 0x6f7947:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f7947: mov edx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6f794b: push edx
        pc = 0x6f8cd5; continue; // 6f794c: jmp 0x6f8cd5
      case 0x6f7951:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6f7951: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6f7955: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6f7959: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6f795a: mov edx, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f795e: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6f7962: push eax
        R.push((R.ecx >>> 0)); // 6f7963: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7964: mov ecx, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f796a: push -1
        R.push((R.edx >>> 0)); // 6f796c: push edx
        R.push((R.esi >>> 0)); // 6f796d: push esi
        R.push((R.edi >>> 0)); // 6f796e: push edi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 6f796f: call 0x6cfc60
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7974: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f797a: mov byte ptr [esp + 0x54], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f797e: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7984: test al, al
        if (R.zf) { pc = 0x6f7a2a; continue; } // 6f7986: je 0x6f7a2a
        pc = 0x6f798c; continue;
      case 0x6f798c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f798c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f798f: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7991: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x6f79b9; continue; } // 6f7997: jne 0x6f79b9
        pc = 0x6f7999; continue;
      case 0x6f7999:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7999: cmp al, 2
        if (R.cL) { pc = 0x6f7a2a; continue; } // 6f799b: jl 0x6f7a2a
        pc = 0x6f79a1; continue;
      case 0x6f79a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f79a1: cmp al, 6
        if (!R.cLE) { pc = 0x6f7a2a; continue; } // 6f79a3: jg 0x6f7a2a
        pc = 0x6f79a9; continue;
      case 0x6f79a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f79a9: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f79af: cmp al, 0xa
        if (R.cL) { pc = 0x6f7a2a; continue; } // 6f79b1: jl 0x6f7a2a
        pc = 0x6f79b3; continue;
      case 0x6f79b3:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f79b3: cmp al, 0xb
        if (R.cLE) { pc = 0x6f79cf; continue; } // 6f79b5: jle 0x6f79cf
        pc = 0x6f79b7; continue;
      case 0x6f79b7:
        pc = 0x6f7a2a; continue; // 6f79b7: jmp 0x6f7a2a
      case 0x6f79b9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f79b9: cmp al, 2
        if (R.cL) { pc = 0x6f7a2a; continue; } // 6f79bb: jl 0x6f7a2a
        pc = 0x6f79bd; continue;
      case 0x6f79bd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f79bd: cmp al, 6
        if (!R.cLE) { pc = 0x6f7a2a; continue; } // 6f79bf: jg 0x6f7a2a
        pc = 0x6f79c1; continue;
      case 0x6f79c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f79c1: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f79c7: test al, al
        if (R.cL) { pc = 0x6f7a2a; continue; } // 6f79c9: jl 0x6f7a2a
        pc = 0x6f79cb; continue;
      case 0x6f79cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f79cb: cmp al, 1
        if (!R.cLE) { pc = 0x6f7a2a; continue; } // 6f79cd: jg 0x6f7a2a
        pc = 0x6f79cf; continue;
      case 0x6f79cf:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f79cf: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6f79d3: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f79d4: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f79d9: test al, al
        if (!R.zf) { pc = 0x6f79f7; continue; } // 6f79db: jne 0x6f79f7
        pc = 0x6f79dd; continue;
      case 0x6f79dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f79dd: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f79e1: test al, al
        if (!R.zf) { pc = 0x6f79f7; continue; } // 6f79e3: jne 0x6f79f7
        pc = 0x6f79e5; continue;
      case 0x6f79e5:
        R.ecx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f79e5: movsx ecx, word ptr [edi + 0x31]
        R.push((R.ecx >>> 0)); // 6f79e9: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f79ea: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f79ef: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f79f2: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f7a2a; continue; } // 6f79f5: jge 0x6f7a2a
        pc = 0x6f79f7; continue;
      case 0x6f79f7:
        R.push(0x3); // 6f79f7: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f79f9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f79fe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7a01: test eax, eax
        if (R.zf) { pc = 0x6f7a2a; continue; } // 6f7a03: je 0x6f7a2a
        pc = 0x6f7a05; continue;
      case 0x6f7a05:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a05: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a08: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7a0b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7a11: push 0
        R.push(0xffffffff); // 6f7a13: push -1
        R.push(0xffffffff); // 6f7a15: push -1
        R.push((R.edx >>> 0)); // 6f7a17: push edx
        R.push((R.ecx >>> 0)); // 6f7a18: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7a19: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f7a1f: push eax
        R.push(0x2168); // 6f7a20: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7a25: call 0x6d6f70
        pc = 0x6f7a2a; continue;
      case 0x6f7a2a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a2a: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7a2e: test al, al
        if (R.zf) { pc = 0x6f7a8f; continue; } // 6f7a30: je 0x6f7a8f
        pc = 0x6f7a32; continue;
      case 0x6f7a32:
        R.push(0x1e); // 6f7a32: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7a34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7a39: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7a3c: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6f7a3e: mov eax, dword ptr [esp + 0x3c]
        if (!R.zf) { pc = 0x6f7b20; continue; } // 6f7a42: jne 0x6f7b20
        pc = 0x6f7a48; continue;
      case 0x6f7a48:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7a48: test al, al
        if (!R.zf) { pc = 0x6f7b20; continue; } // 6f7a4a: jne 0x6f7b20
        pc = 0x6f7a50; continue;
      case 0x6f7a50:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f7a50: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f7a54: mov eax, dword ptr [esp + 0x28]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a58: mov cl, byte ptr [esi + 0x103]
        R.push((R.edx >>> 0)); // 6f7a5e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a5f: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 6f7a65: push eax
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6f7a66: mov eax, dword ptr [esp + 0x5c]
        R.push((R.ecx >>> 0)); // 6f7a6a: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f7a6b: movsx cx, byte ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 6f7a71: push edx
        R.push((R.eax >>> 0)); // 6f7a72: push eax
        R.push(0x0); // 6f7a73: push 0
        R.push((R.esi >>> 0)); // 6f7a75: push esi
        R.push((R.edi >>> 0)); // 6f7a76: push edi
        R.push((R.ecx >>> 0)); // 6f7a77: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7a78: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6f7a7e: call 0x6bb9a0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7a83: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7a87: test al, al
        if (!R.zf) { pc = 0x6f8458; continue; } // 6f7a89: jne 0x6f8458
        pc = 0x6f7a8f; continue;
      case 0x6f7a8f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f7a8f: mov cx, word ptr [esp + 0x34]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 6f7a94: cmp cx, word ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x6f7aad; continue; } // 6f7a99: jg 0x6f7aad
        pc = 0x6f7a9b; continue;
      case 0x6f7a9b:
        R.push(0x5); // 6f7a9b: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7a9d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7aa2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7aa5: test eax, eax
        if (!R.zf) { pc = 0x6f8411; continue; } // 6f7aa7: jne 0x6f8411
        pc = 0x6f7aad; continue;
      case 0x6f7aad:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6f7aad: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6f7ab1: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 6f7ab5: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f7ab6: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6f7aba: push eax
        R.push((R.ecx >>> 0)); // 6f7abb: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7abc: mov ecx, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f7ac2: push -1
        R.push((R.ebp >>> 0)); // 6f7ac4: push ebp
        R.push((R.edi >>> 0)); // 6f7ac5: push edi
        R.push((R.esi >>> 0)); // 6f7ac6: push esi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 6f7ac7: call 0x6cfc60
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7acc: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f7ad2: mov byte ptr [esp + 0x54], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ad6: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7adc: test al, al
        if (R.zf) { pc = 0x6f8411; continue; } // 6f7ade: je 0x6f8411
        pc = 0x6f7ae4; continue;
      case 0x6f7ae4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ae4: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f7ae7: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ae9: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f83a4; continue; } // 6f7aef: jne 0x6f83a4
        pc = 0x6f7af5; continue;
      case 0x6f7af5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7af5: cmp al, 2
        if (R.cL) { pc = 0x6f8411; continue; } // 6f7af7: jl 0x6f8411
        pc = 0x6f7afd; continue;
      case 0x6f7afd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7afd: cmp al, 6
        if (!R.cLE) { pc = 0x6f8411; continue; } // 6f7aff: jg 0x6f8411
        pc = 0x6f7b05; continue;
      case 0x6f7b05:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b05: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f7b0b: cmp al, 0xa
        if (R.cL) { pc = 0x6f8411; continue; } // 6f7b0d: jl 0x6f8411
        pc = 0x6f7b13; continue;
      case 0x6f7b13:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f7b13: cmp al, 0xb
        if (R.cLE) { pc = 0x6f83ba; continue; } // 6f7b15: jle 0x6f83ba
        pc = 0x6f7b1b; continue;
      case 0x6f7b1b:
        pc = 0x6f8411; continue; // 6f7b1b: jmp 0x6f8411
      case 0x6f7b20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b20: mov cl, byte ptr [esp + 0x54]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7b24: test cl, cl
        if (R.zf) { pc = 0x6f7a8f; continue; } // 6f7b26: je 0x6f7a8f
        pc = 0x6f7b2c; continue;
      case 0x6f7b2c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f7b2c: mov edx, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f7b30: lea ecx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 6f7b34: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f7b35: mov edx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6f7b39: push ecx
        R.push((R.eax >>> 0)); // 6f7b3a: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6f7b3b: mov eax, dword ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 6f7b3f: push edx
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 6f7b40: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 6f7b44: push eax
        R.push((R.ecx >>> 0)); // 6f7b45: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7b46: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f7b4c: push esi
        R.push((R.edi >>> 0)); // 6f7b4d: push edi
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 6f7b4e: call 0x6cfcd0
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f7b53: movsx eax, byte ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f7b58: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6f7b59: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6f7ce6; continue; } // 6f7b5c: ja 0x6f7ce6
        pc = 0x6f7b62; continue;
      case 0x6f7b62:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f7b62: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f9dfc_1u, 0x6f9dfc, 1, ((R.eax + 0x6f9dfc) | 0))) & 0xff) << 0)) | 0; // 6f7b64: mov dl, byte ptr [eax + 0x6f9dfc]
        pc = [0x6f7c66, 0x6f7cc6, 0x6f7bfd, 0x6f7c86, 0x6f7c20, 0x6f7c43, 0x6f7b94, 0x6f7bb7, 0x6f7bda, 0x6f7b71, 0x6f7ca6, 0x6f7ce6][R.edx >>> 0]; continue; // 6f7b6a: jmp dword ptr [edx*4 + 0x6f9dcc]
      case 0x6f7b71:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b71: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b74: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7b77: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7b7d: push 0
        R.push((R.ecx >>> 0)); // 6f7b7f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b80: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7b83: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b84: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7b87: push ecx
        R.push((R.edx >>> 0)); // 6f7b88: push edx
        R.push((R.eax >>> 0)); // 6f7b89: push eax
        R.push(0x1fea); // 6f7b8a: push 0x1fea
        pc = 0x6f7d04; continue; // 6f7b8f: jmp 0x6f7d04
      case 0x6f7b94:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b94: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7b97: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7b9a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7ba0: push 0
        R.push((R.ecx >>> 0)); // 6f7ba2: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ba3: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7ba6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ba7: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7baa: push ecx
        R.push((R.edx >>> 0)); // 6f7bab: push edx
        R.push((R.eax >>> 0)); // 6f7bac: push eax
        R.push(0x1feb); // 6f7bad: push 0x1feb
        pc = 0x6f7d04; continue; // 6f7bb2: jmp 0x6f7d04
      case 0x6f7bb7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bb7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bba: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7bbd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7bc3: push 0
        R.push((R.ecx >>> 0)); // 6f7bc5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bc6: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7bc9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bca: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7bcd: push ecx
        R.push((R.edx >>> 0)); // 6f7bce: push edx
        R.push((R.eax >>> 0)); // 6f7bcf: push eax
        R.push(0x1fec); // 6f7bd0: push 0x1fec
        pc = 0x6f7d04; continue; // 6f7bd5: jmp 0x6f7d04
      case 0x6f7bda:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bda: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bdd: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7be0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7be6: push 0
        R.push((R.ecx >>> 0)); // 6f7be8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7be9: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7bec: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bed: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7bf0: push ecx
        R.push((R.edx >>> 0)); // 6f7bf1: push edx
        R.push((R.eax >>> 0)); // 6f7bf2: push eax
        R.push(0x1fed); // 6f7bf3: push 0x1fed
        pc = 0x6f7d04; continue; // 6f7bf8: jmp 0x6f7d04
      case 0x6f7bfd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7bfd: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c00: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7c03: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7c09: push 0
        R.push((R.ecx >>> 0)); // 6f7c0b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c0c: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7c0f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c10: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7c13: push ecx
        R.push((R.edx >>> 0)); // 6f7c14: push edx
        R.push((R.eax >>> 0)); // 6f7c15: push eax
        R.push(0x1fee); // 6f7c16: push 0x1fee
        pc = 0x6f7d04; continue; // 6f7c1b: jmp 0x6f7d04
      case 0x6f7c20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c20: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c23: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7c26: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7c2c: push 0
        R.push((R.ecx >>> 0)); // 6f7c2e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c2f: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7c32: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c33: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7c36: push ecx
        R.push((R.edx >>> 0)); // 6f7c37: push edx
        R.push((R.eax >>> 0)); // 6f7c38: push eax
        R.push(0x1ff2); // 6f7c39: push 0x1ff2
        pc = 0x6f7d04; continue; // 6f7c3e: jmp 0x6f7d04
      case 0x6f7c43:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c43: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c46: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7c49: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7c4f: push 0
        R.push((R.ecx >>> 0)); // 6f7c51: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c52: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7c55: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c56: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7c59: push ecx
        R.push((R.edx >>> 0)); // 6f7c5a: push edx
        R.push((R.eax >>> 0)); // 6f7c5b: push eax
        R.push(0x1fef); // 6f7c5c: push 0x1fef
        pc = 0x6f7d04; continue; // 6f7c61: jmp 0x6f7d04
      case 0x6f7c66:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c66: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c69: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7c6c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7c72: push 0
        R.push((R.ecx >>> 0)); // 6f7c74: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c75: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7c78: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c79: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7c7c: push ecx
        R.push((R.edx >>> 0)); // 6f7c7d: push edx
        R.push((R.eax >>> 0)); // 6f7c7e: push eax
        R.push(0x1ff1); // 6f7c7f: push 0x1ff1
        pc = 0x6f7d04; continue; // 6f7c84: jmp 0x6f7d04
      case 0x6f7c86:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c86: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c89: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7c8c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7c92: push 0
        R.push((R.ecx >>> 0)); // 6f7c94: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c95: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7c98: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7c99: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7c9c: push ecx
        R.push((R.edx >>> 0)); // 6f7c9d: push edx
        R.push((R.eax >>> 0)); // 6f7c9e: push eax
        R.push(0x1ff0); // 6f7c9f: push 0x1ff0
        pc = 0x6f7d04; continue; // 6f7ca4: jmp 0x6f7d04
      case 0x6f7ca6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ca6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ca9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7cac: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7cb2: push 0
        R.push((R.ecx >>> 0)); // 6f7cb4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cb5: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7cb8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cb9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7cbc: push ecx
        R.push((R.edx >>> 0)); // 6f7cbd: push edx
        R.push((R.eax >>> 0)); // 6f7cbe: push eax
        R.push(0x1ff3); // 6f7cbf: push 0x1ff3
        pc = 0x6f7d04; continue; // 6f7cc4: jmp 0x6f7d04
      case 0x6f7cc6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cc6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cc9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7ccc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7cd2: push 0
        R.push((R.ecx >>> 0)); // 6f7cd4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cd5: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7cd8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cd9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7cdc: push ecx
        R.push((R.edx >>> 0)); // 6f7cdd: push edx
        R.push((R.eax >>> 0)); // 6f7cde: push eax
        R.push(0x1ff4); // 6f7cdf: push 0x1ff4
        pc = 0x6f7d04; continue; // 6f7ce4: jmp 0x6f7d04
      case 0x6f7ce6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ce6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ce9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7cec: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7cf2: push 0
        R.push((R.ecx >>> 0)); // 6f7cf4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cf5: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f7cf8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7cf9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f7cfc: push ecx
        R.push((R.edx >>> 0)); // 6f7cfd: push edx
        R.push((R.eax >>> 0)); // 6f7cfe: push eax
        R.push(0x1fe9); // 6f7cff: push 0x1fe9
        pc = 0x6f7d04; continue;
      case 0x6f7d04:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7d04: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7d0a: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f7d0f: movsx eax, byte ptr [esp + 0x54]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6f7d14: add eax, -2
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 6f7d17: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 6f7d1a: cmp eax, 3
        if (!R.cBE) { pc = 0x6f7d42; continue; } // 6f7d1d: ja 0x6f7d42
        pc = 0x6f7d1f; continue;
      case 0x6f7d1f:
        pc = [0x6f7d34, 0x6f7d2d, 0x6f7d3b, 0x6f7d26][R.eax >>> 0]; continue; // 6f7d1f: jmp dword ptr [eax*4 + 0x6f9e2c]
      case 0x6f7d26:
        R.ebp = (0x1ff6) | 0; // 6f7d26: mov ebp, 0x1ff6
        pc = 0x6f7d5d; continue; // 6f7d2b: jmp 0x6f7d5d
      case 0x6f7d2d:
        R.ebp = (0x1ff7) | 0; // 6f7d2d: mov ebp, 0x1ff7
        pc = 0x6f7d5d; continue; // 6f7d32: jmp 0x6f7d5d
      case 0x6f7d34:
        R.ebp = (0x1ff9) | 0; // 6f7d34: mov ebp, 0x1ff9
        pc = 0x6f7d5d; continue; // 6f7d39: jmp 0x6f7d5d
      case 0x6f7d3b:
        R.ebp = (0x1ff8) | 0; // 6f7d3b: mov ebp, 0x1ff8
        pc = 0x6f7d5d; continue; // 6f7d40: jmp 0x6f7d5d
      case 0x6f7d42:
        R.push(0x7); // 6f7d42: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7d44: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f7d49: movsx ecx, byte ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6f7d4e: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7d51: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f7d54: cmp ecx, eax
        if (R.cLE) { pc = 0x6f7d5d; continue; } // 6f7d56: jle 0x6f7d5d
        pc = 0x6f7d58; continue;
      case 0x6f7d58:
        R.ebp = (0x210a) | 0; // 6f7d58: mov ebp, 0x210a
        pc = 0x6f7d5d; continue;
      case 0x6f7d5d:
        R.sub(R.m.u8(((R.esp + 0x54) | 0) >>> 0), 0x7, 8); // 6f7d5d: cmp byte ptr [esp + 0x54], 7
        if (!R.zf) { pc = 0x6f7d7c; continue; } // 6f7d62: jne 0x6f7d7c
        pc = 0x6f7d64; continue;
      case 0x6f7d64:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7d64: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6f7d6a: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f7d6f: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 6f7d73: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x6f7dbd; continue; // 6f7d7a: jmp 0x6f7dbd
      case 0x6f7d7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7d7c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7d7f: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7d81: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f7e7b; continue; } // 6f7d87: jne 0x6f7e7b
        pc = 0x6f7d8d; continue;
      case 0x6f7d8d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7d8d: cmp al, 2
        if (R.cL) { pc = 0x6f7da7; continue; } // 6f7d8f: jl 0x6f7da7
        pc = 0x6f7d91; continue;
      case 0x6f7d91:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7d91: cmp al, 6
        if (!R.cLE) { pc = 0x6f7da7; continue; } // 6f7d93: jg 0x6f7da7
        pc = 0x6f7d95; continue;
      case 0x6f7d95:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7d95: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f7d9b: cmp al, 0xa
        if (R.cL) { pc = 0x6f7da7; continue; } // 6f7d9d: jl 0x6f7da7
        pc = 0x6f7d9f; continue;
      case 0x6f7d9f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f7d9f: cmp al, 0xb
        if (R.cLE) { pc = 0x6f7ea1; continue; } // 6f7da1: jle 0x6f7ea1
        pc = 0x6f7da7; continue;
      case 0x6f7da7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7da7: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6f7dad: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f7db2: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6f7db6: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6f7dbd; continue;
      case 0x6f7dbd:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7dbd: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7dc3: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f7dc9: cmp bx, 0x1f7a
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f7dce: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7dd4: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7dda: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f7de0: mov byte ptr [ecx + 0x8ea8], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7de6: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7dec: mov cl, byte ptr [esi + 0x27]
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f7def: mov byte ptr [eax + 0x8eae], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7df5: mov edx, dword ptr [esi + 0x19e]
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 6f7dfb: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x6f7e2a; continue; } // 6f7e05: jne 0x6f7e2a
        pc = 0x6f7e07; continue;
      case 0x6f7e07:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e07: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7e0a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7e10: push 0
        R.push(0xffffffff); // 6f7e12: push -1
        R.push(0xffffffff); // 6f7e14: push -1
        R.push((R.ecx >>> 0)); // 6f7e16: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7e17: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f7e1d: push -1
        R.push((R.eax >>> 0)); // 6f7e1f: push eax
        R.push(0x1f7a); // 6f7e20: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7e25: call 0x6d6f70
        pc = 0x6f7e2a; continue;
      case 0x6f7e2a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 6f7e2a: cmp bp, -1
        if (R.cLE) { pc = 0x6f8086; continue; } // 6f7e2e: jle 0x6f8086
        pc = 0x6f7e34; continue;
      case 0x6f7e34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e34: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2c, 8); // 6f7e38: cmp al, 0x2c
        if (R.zf) { pc = 0x6f7e44; continue; } // 6f7e3a: je 0x6f7e44
        pc = 0x6f7e3c; continue;
      case 0x6f7e3c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6f7e3c: cmp al, 0x2f
        if (!R.zf) { pc = 0x6f7f8f; continue; } // 6f7e3e: jne 0x6f7f8f
        pc = 0x6f7e44; continue;
      case 0x6f7e44:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e44: mov cl, byte ptr [esp + 0x18]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7e48: test cl, cl
        if (R.zf) { pc = 0x6f7f8f; continue; } // 6f7e4a: je 0x6f7f8f
        pc = 0x6f7e50; continue;
      case 0x6f7e50:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e50: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e53: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 6f7e56: push 0
        R.push((R.edx >>> 0)); // 6f7e58: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e59: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f7e5c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e5d: mov cl, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6f7e60: cmp al, 0x2f
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7e62: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f7e68: push edx
        R.push((R.ecx >>> 0)); // 6f7e69: push ecx
        R.push((R.eax >>> 0)); // 6f7e6a: push eax
        if (!R.zf) { pc = 0x6f7f60; continue; } // 6f7e6b: jne 0x6f7f60
        pc = 0x6f7e71; continue;
      case 0x6f7e71:
        R.push(0x21da); // 6f7e71: push 0x21da
        pc = 0x6f7f65; continue; // 6f7e76: jmp 0x6f7f65
      case 0x6f7e7b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f7e7b: cmp al, 2
        if (R.cL) { pc = 0x6f7da7; continue; } // 6f7e7d: jl 0x6f7da7
        pc = 0x6f7e83; continue;
      case 0x6f7e83:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7e83: cmp al, 6
        if (!R.cLE) { pc = 0x6f7da7; continue; } // 6f7e85: jg 0x6f7da7
        pc = 0x6f7e8b; continue;
      case 0x6f7e8b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7e8b: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7e91: test al, al
        if (R.cL) { pc = 0x6f7da7; continue; } // 6f7e93: jl 0x6f7da7
        pc = 0x6f7e99; continue;
      case 0x6f7e99:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f7e99: cmp al, 1
        if (!R.cLE) { pc = 0x6f7da7; continue; } // 6f7e9b: jg 0x6f7da7
        pc = 0x6f7ea1; continue;
      case 0x6f7ea1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 6f7ea1: cmp bp, -1
        if (!R.zf) { pc = 0x6f7ef6; continue; } // 6f7ea5: jne 0x6f7ef6
        pc = 0x6f7ea7; continue;
      case 0x6f7ea7:
        R.push(0x4); // 6f7ea7: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7ea9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7eae: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6f7eb1: sub eax, 0
        if (R.zf) { pc = 0x6f7ed3; continue; } // 6f7eb4: je 0x6f7ed3
        pc = 0x6f7eb6; continue;
      case 0x6f7eb6:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f7eb6: dec eax
        if (!R.zf) { pc = 0x6f7ef6; continue; } // 6f7eb7: jne 0x6f7ef6
        pc = 0x6f7eb9; continue;
      case 0x6f7eb9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7eb9: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7ebc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7ec2: push 0
        R.push(0xffffffff); // 6f7ec4: push -1
        R.push(0xffffffff); // 6f7ec6: push -1
        R.push((R.ecx >>> 0)); // 6f7ec8: push ecx
        R.push(0xffffffff); // 6f7ec9: push -1
        R.push((R.eax >>> 0)); // 6f7ecb: push eax
        R.push(0x20ec); // 6f7ecc: push 0x20ec
        pc = 0x6f7eeb; continue; // 6f7ed1: jmp 0x6f7eeb
      case 0x6f7ed3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7ed3: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7ed6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f7edc: push 0
        R.push(0xffffffff); // 6f7ede: push -1
        R.push(0xffffffff); // 6f7ee0: push -1
        R.push((R.edx >>> 0)); // 6f7ee2: push edx
        R.push(0xffffffff); // 6f7ee3: push -1
        R.push((R.eax >>> 0)); // 6f7ee5: push eax
        R.push(0x20e9); // 6f7ee6: push 0x20e9
        pc = 0x6f7eeb; continue;
      case 0x6f7eeb:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7eeb: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7ef1: call 0x6d6f70
        pc = 0x6f7ef6; continue;
      case 0x6f7ef6:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7ef6: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 6f7efc: mov ebx, 0x1f7a
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f7f01: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6f7f05: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7f0c: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 6f7f12: mov dword ptr [ecx + 0x478a], esi
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6f7f18: mov edx, dword ptr [edi + 0x69]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6f7f1b: add word ptr [edi + 0x35], 0xfe0c
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f7f21: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 6f7f25: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7f26: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7f2b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7f2e: test eax, eax
        if (!R.zf) { pc = 0x6f7dbd; continue; } // 6f7f30: jne 0x6f7dbd
        pc = 0x6f7f36; continue;
      case 0x6f7f36:
        R.push(0xa); // 6f7f36: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7f38: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7f3d: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f7f40: mov ecx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f7f42: neg al
        R.push((R.eax >>> 0)); // 6f7f44: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f7f45: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f7f4a: test al, al
        if (R.zf) { pc = 0x6f7dbd; continue; } // 6f7f4c: je 0x6f7dbd
        pc = 0x6f7f52; continue;
      case 0x6f7f52:
        R.push(0x0); // 6f7f52: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f7f54: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f7f56: call 0x6eecb0
        pc = 0x6f7dbd; continue; // 6f7f5b: jmp 0x6f7dbd
      case 0x6f7f60:
        R.push(0x21d9); // 6f7f60: push 0x21d9
        pc = 0x6f7f65; continue;
      case 0x6f7f65:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7f65: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f7f6b: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7f70: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f7f74: cmp al, 6
        if (R.zf) { pc = 0x6f7f8b; continue; } // 6f7f76: je 0x6f7f8b
        pc = 0x6f7f78; continue;
      case 0x6f7f78:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f7f78: cmp al, 3
        if (R.zf) { pc = 0x6f7f8b; continue; } // 6f7f7a: je 0x6f7f8b
        pc = 0x6f7f7c; continue;
      case 0x6f7f7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f7f7c: cmp al, 4
        if (R.zf) { pc = 0x6f7f8b; continue; } // 6f7f7e: je 0x6f7f8b
        pc = 0x6f7f80; continue;
      case 0x6f7f80:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f7f80: cmp al, 5
        if (R.zf) { pc = 0x6f7f8b; continue; } // 6f7f82: je 0x6f7f8b
        pc = 0x6f7f84; continue;
      case 0x6f7f84:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f7f84: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6f7f8f; continue; } // 6f7f89: jne 0x6f7f8f
        pc = 0x6f7f8b; continue;
      case 0x6f7f8b:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f7f8b: mov byte ptr [edi + 0x16], 1
        pc = 0x6f7f8f; continue;
      case 0x6f7f8f:
        R.push(0x4); // 6f7f8f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7f91: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f7f96: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f7f99: test eax, eax
        if (!R.zf) { pc = 0x6f8043; continue; } // 6f7f9b: jne 0x6f8043
        pc = 0x6f7fa1; continue;
      case 0x6f7fa1:
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f7fa1: movsx edx, byte ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6f7fa6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7fa7: call 0x90cfc0
        R.push(0x14); // 6f7fac: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6f7fae: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f7fb0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f7fb5: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f7fb8: cmp ebx, eax
        if (R.cLE) { pc = 0x6f801a; continue; } // 6f7fba: jle 0x6f801a
        pc = 0x6f7fbc; continue;
      case 0x6f7fbc:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f7fbc: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f7fc2: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7fc5: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f7fc7: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6f7fd4; continue; } // 6f7fcd: jne 0x6f7fd4
        pc = 0x6f7fcf; continue;
      case 0x6f7fcf:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6f7fcf: mov edx, dword ptr [edx + 0x20]
        pc = 0x6f7fd7; continue; // 6f7fd2: jmp 0x6f7fd7
      case 0x6f7fd4:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f7fd4: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6f7fd7; continue;
      case 0x6f7fd7:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6f7fd7: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f7fda: test ebx, ebx
        if (R.zf) { pc = 0x6f801a; continue; } // 6f7fdc: je 0x6f801a
        pc = 0x6f7fde; continue;
      case 0x6f7fde:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f7fde: test cl, cl
        if (!R.zf) { pc = 0x6f7fed; continue; } // 6f7fe0: jne 0x6f7fed
        pc = 0x6f7fe2; continue;
      case 0x6f7fe2:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f7fe2: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6f7fe8: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6f7ff6; continue; // 6f7feb: jmp 0x6f7ff6
      case 0x6f7fed:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f7fed: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f7ff3: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6f7ff6; continue;
      case 0x6f7ff6:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6f7ff6: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6f7ff9: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6f801a; continue; } // 6f7ffd: jne 0x6f801a
        pc = 0x6f7fff; continue;
      case 0x6f7fff:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f7fff: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f8005: push 0
        R.push(0xffffffff); // 6f8007: push -1
        R.push(0xffffffff); // 6f8009: push -1
        R.push(0x0); // 6f800b: push 0
        R.push(0x0); // 6f800d: push 0
        R.push((R.eax >>> 0)); // 6f800f: push eax
        R.push(0x20f5); // 6f8010: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8015: call 0x6d6f70
        pc = 0x6f801a; continue;
      case 0x6f801a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f801a: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f801d: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8020: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8026: push 0
        R.push(0xffffffff); // 6f8028: push -1
        R.push(0xffffffff); // 6f802a: push -1
        R.push((R.edx >>> 0)); // 6f802c: push edx
        R.push((R.ecx >>> 0)); // 6f802d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f802e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f8034: push eax
        R.push(0x2109); // 6f8035: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f803a: call 0x6d6f70
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6f803f: mov ebx, dword ptr [esp + 0x50]
        pc = 0x6f8043; continue;
      case 0x6f8043:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8043: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8046: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8049: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f804f: push 0
        R.push(0xffffffff); // 6f8051: push -1
        R.push(0xffffffff); // 6f8053: push -1
        R.push((R.edx >>> 0)); // 6f8055: push edx
        R.push((R.ecx >>> 0)); // 6f8056: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8057: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f805d: push eax
        R.push((R.ebp >>> 0)); // 6f805e: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f805f: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8064: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8068: cmp al, 6
        if (R.zf) { pc = 0x6f8078; continue; } // 6f806a: je 0x6f8078
        pc = 0x6f806c; continue;
      case 0x6f806c:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f806c: cmp al, 3
        if (R.zf) { pc = 0x6f8078; continue; } // 6f806e: je 0x6f8078
        pc = 0x6f8070; continue;
      case 0x6f8070:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8070: cmp al, 4
        if (R.zf) { pc = 0x6f8078; continue; } // 6f8072: je 0x6f8078
        pc = 0x6f8074; continue;
      case 0x6f8074:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f8074: cmp al, 5
        if (!R.zf) { pc = 0x6f8086; continue; } // 6f8076: jne 0x6f8086
        pc = 0x6f8078; continue;
      case 0x6f8078:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8078: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f807e: push 0
        R.push((R.edi >>> 0)); // 6f8080: push edi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6f8081: call 0x6cda20
        pc = 0x6f8086; continue;
      case 0x6f8086:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f8086: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x6f821e; continue; } // 6f808b: je 0x6f821e
        pc = 0x6f8091; continue;
      case 0x6f8091:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8091: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8097: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8099: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f809f: mov byte ptr [esp + 0x54], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f80a3: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6f80a6: mov eax, dword ptr [esp + 0x54]
        R.push((R.eax >>> 0)); // 6f80aa: push eax
        R.push((R.edx >>> 0)); // 6f80ab: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6f80ac: call 0x6ceb90
        R.ebp = ((R.eax >>> 0)) | 0; // 6f80b1: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6f80b3: test ebp, ebp
        if (!R.zf) { pc = 0x6f80cf; continue; } // 6f80b5: jne 0x6f80cf
        pc = 0x6f80b7; continue;
      case 0x6f80b7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f80b7: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f80ba: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 6f80c0: push ebp
        R.push(0xffffffff); // 6f80c1: push -1
        R.push(0xffffffff); // 6f80c3: push -1
        R.push((R.ecx >>> 0)); // 6f80c5: push ecx
        R.push(0xffffffff); // 6f80c6: push -1
        R.push((R.eax >>> 0)); // 6f80c8: push eax
        R.push((R.ebx >>> 0)); // 6f80c9: push ebx
        pc = 0x6f8213; continue; // 6f80ca: jmp 0x6f8213
      case 0x6f80cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f80cf: mov al, byte ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f80d3: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6f80d6: push 0
        R.push(0xffffffff); // 6f80d8: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f80da: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f80dc: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f80e2: push -1
        R.push((R.edx >>> 0)); // 6f80e4: push edx
        if (!R.zf) { pc = 0x6f80f3; continue; } // 6f80e5: jne 0x6f80f3
        pc = 0x6f80e7; continue;
      case 0x6f80e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f80e7: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6f80ea: push ecx
        R.push((R.eax >>> 0)); // 6f80eb: push eax
        R.push(0x21e2); // 6f80ec: push 0x21e2
        pc = 0x6f80f7; continue; // 6f80f1: jmp 0x6f80f7
      case 0x6f80f3:
        R.push(0xffffffff); // 6f80f3: push -1
        R.push((R.eax >>> 0)); // 6f80f5: push eax
        R.push((R.ebx >>> 0)); // 6f80f6: push ebx
        pc = 0x6f80f7; continue;
      case 0x6f80f7:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f80f7: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f80fd: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 6f8102: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x6f821e; continue; } // 6f8107: jne 0x6f821e
        pc = 0x6f810d; continue;
      case 0x6f810d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f810d: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8111: test al, al
        if (!R.zf) { pc = 0x6f821e; continue; } // 6f8113: jne 0x6f821e
        pc = 0x6f8119; continue;
      case 0x6f8119:
        R.sub(R.m.u8(((R.esp + 0x54) | 0) >>> 0), 0x7, 8); // 6f8119: cmp byte ptr [esp + 0x54], 7
        if (!R.zf) { pc = 0x6f8199; continue; } // 6f811e: jne 0x6f8199
        pc = 0x6f8120; continue;
      case 0x6f8120:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8120: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f8123: cmp dl, 1
        if (!R.zf) { pc = 0x6f8132; continue; } // 6f8126: jne 0x6f8132
        pc = 0x6f8128; continue;
      case 0x6f8128:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8128: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f812e: cmp al, 4
        if (R.cL) { pc = 0x6f8148; continue; } // 6f8130: jl 0x6f8148
        pc = 0x6f8132; continue;
      case 0x6f8132:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f8132: test dl, dl
        if (!R.zf) { pc = 0x6f821e; continue; } // 6f8134: jne 0x6f821e
        pc = 0x6f813a; continue;
      case 0x6f813a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f813a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f8140: cmp al, 7
        if (R.cLE) { pc = 0x6f821e; continue; } // 6f8142: jle 0x6f821e
        pc = 0x6f8148; continue;
      case 0x6f8148:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8148: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f814e: test dl, dl
        if (!R.zf) { pc = 0x6f816a; continue; } // 6f8150: jne 0x6f816a
        pc = 0x6f8152; continue;
      case 0x6f8152:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f8152: cmp cl, 2
        if (R.cL) { pc = 0x6f8180; continue; } // 6f8155: jl 0x6f8180
        pc = 0x6f8157; continue;
      case 0x6f8157:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f8157: cmp cl, 6
        if (!R.cLE) { pc = 0x6f8180; continue; } // 6f815a: jg 0x6f8180
        pc = 0x6f815c; continue;
      case 0x6f815c:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f815c: cmp al, 0xa
        if (R.cL) { pc = 0x6f8180; continue; } // 6f815e: jl 0x6f8180
        pc = 0x6f8160; continue;
      case 0x6f8160:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f8160: cmp al, 0xb
        if (R.cLE) { pc = 0x6f821e; continue; } // 6f8162: jle 0x6f821e
        pc = 0x6f8168; continue;
      case 0x6f8168:
        pc = 0x6f8180; continue; // 6f8168: jmp 0x6f8180
      case 0x6f816a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f816a: cmp cl, 2
        if (R.cL) { pc = 0x6f8180; continue; } // 6f816d: jl 0x6f8180
        pc = 0x6f816f; continue;
      case 0x6f816f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f816f: cmp cl, 6
        if (!R.cLE) { pc = 0x6f8180; continue; } // 6f8172: jg 0x6f8180
        pc = 0x6f8174; continue;
      case 0x6f8174:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8174: test al, al
        if (R.cL) { pc = 0x6f8180; continue; } // 6f8176: jl 0x6f8180
        pc = 0x6f8178; continue;
      case 0x6f8178:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8178: cmp al, 1
        if (R.cLE) { pc = 0x6f821e; continue; } // 6f817a: jle 0x6f821e
        pc = 0x6f8180; continue;
      case 0x6f8180:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8180: mov cl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8183: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8189: push 0
        R.push(0xffffffff); // 6f818b: push -1
        R.push(0xffffffff); // 6f818d: push -1
        R.push((R.edx >>> 0)); // 6f818f: push edx
        R.push((R.ecx >>> 0)); // 6f8190: push ecx
        R.push((R.eax >>> 0)); // 6f8191: push eax
        R.push(0x21e1); // 6f8192: push 0x21e1
        pc = 0x6f8213; continue; // 6f8197: jmp 0x6f8213
      case 0x6f8199:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8199: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f819f: cmp al, 2
        if (R.cL) { pc = 0x6f81a7; continue; } // 6f81a1: jl 0x6f81a7
        pc = 0x6f81a3; continue;
      case 0x6f81a3:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f81a3: cmp al, 6
        if (R.cLE) { pc = 0x6f81de; continue; } // 6f81a5: jle 0x6f81de
        pc = 0x6f81a7; continue;
      case 0x6f81a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f81a7: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f81aa: cmp cl, 1
        if (!R.zf) { pc = 0x6f81b8; continue; } // 6f81ad: jne 0x6f81b8
        pc = 0x6f81af; continue;
      case 0x6f81af:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6f81af: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6f81c5; continue; } // 6f81b6: jl 0x6f81c5
        pc = 0x6f81b8; continue;
      case 0x6f81b8:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f81b8: test cl, cl
        if (!R.zf) { pc = 0x6f81de; continue; } // 6f81ba: jne 0x6f81de
        pc = 0x6f81bc; continue;
      case 0x6f81bc:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6f81bc: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6f81de; continue; } // 6f81c3: jle 0x6f81de
        pc = 0x6f81c5; continue;
      case 0x6f81c5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f81c5: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f81c8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f81ce: push 0
        R.push(0xffffffff); // 6f81d0: push -1
        R.push(0xffffffff); // 6f81d2: push -1
        R.push((R.ecx >>> 0)); // 6f81d4: push ecx
        R.push((R.edx >>> 0)); // 6f81d5: push edx
        R.push((R.eax >>> 0)); // 6f81d6: push eax
        R.push(0x21df); // 6f81d7: push 0x21df
        pc = 0x6f8213; continue; // 6f81dc: jmp 0x6f8213
      case 0x6f81de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f81de: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f81e1: cmp cl, 1
        if (!R.zf) { pc = 0x6f81ef; continue; } // 6f81e4: jne 0x6f81ef
        pc = 0x6f81e6; continue;
      case 0x6f81e6:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6f81e6: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6f81fc; continue; } // 6f81ed: jl 0x6f81fc
        pc = 0x6f81ef; continue;
      case 0x6f81ef:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f81ef: test cl, cl
        if (!R.zf) { pc = 0x6f821e; continue; } // 6f81f1: jne 0x6f821e
        pc = 0x6f81f3; continue;
      case 0x6f81f3:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6f81f3: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6f821e; continue; } // 6f81fa: jle 0x6f821e
        pc = 0x6f81fc; continue;
      case 0x6f81fc:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f81fc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8202: push 0
        R.push(0xffffffff); // 6f8204: push -1
        R.push(0xffffffff); // 6f8206: push -1
        R.push((R.ecx >>> 0)); // 6f8208: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8209: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6f820c: push ecx
        R.push((R.eax >>> 0)); // 6f820d: push eax
        R.push(0x21e0); // 6f820e: push 0x21e0
        pc = 0x6f8213; continue;
      case 0x6f8213:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8213: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8219: call 0x6d6f70
        pc = 0x6f821e; continue;
      case 0x6f821e:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f821e: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8222: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f8228: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f8229: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f822e: test al, al
        if (!R.zf) { pc = 0x6f8395; continue; } // 6f8230: jne 0x6f8395
        pc = 0x6f8236; continue;
      case 0x6f8236:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8236: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f823a: test al, al
        if (R.zf) { pc = 0x6f82ba; continue; } // 6f823c: je 0x6f82ba
        pc = 0x6f823e; continue;
      case 0x6f823e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f823e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8241: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8244: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f824a: push 0
        R.push(0xffffffff); // 6f824c: push -1
        R.push(0xffffffff); // 6f824e: push -1
        R.push((R.ecx >>> 0)); // 6f8250: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8251: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f8257: push edx
        R.push((R.eax >>> 0)); // 6f8258: push eax
        R.push(0x20dd); // 6f8259: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f825e: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8263: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8267: cmp al, 4
        if (R.zf) { pc = 0x6f826f; continue; } // 6f8269: je 0x6f826f
        pc = 0x6f826b; continue;
      case 0x6f826b:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f826b: cmp al, 5
        if (!R.zf) { pc = 0x6f8273; continue; } // 6f826d: jne 0x6f8273
        pc = 0x6f826f; continue;
      case 0x6f826f:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f826f: mov byte ptr [edi + 0x16], 1
        pc = 0x6f8273; continue;
      case 0x6f8273:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8273: cmp al, 6
        if (R.zf) { pc = 0x6f828e; continue; } // 6f8275: je 0x6f828e
        pc = 0x6f8277; continue;
      case 0x6f8277:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f8277: cmp al, 3
        if (R.zf) { pc = 0x6f828e; continue; } // 6f8279: je 0x6f828e
        pc = 0x6f827b; continue;
      case 0x6f827b:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f827b: cmp al, 4
        if (R.zf) { pc = 0x6f828e; continue; } // 6f827d: je 0x6f828e
        pc = 0x6f827f; continue;
      case 0x6f827f:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f827f: cmp al, 5
        if (R.zf) { pc = 0x6f828e; continue; } // 6f8281: je 0x6f828e
        pc = 0x6f8283; continue;
      case 0x6f8283:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f8283: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6f837b; continue; } // 6f8288: jne 0x6f837b
        pc = 0x6f828e; continue;
      case 0x6f828e:
        R.push(0x2); // 6f828e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8290: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8295: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8298: test eax, eax
        if (!R.zf) { pc = 0x6f837b; continue; } // 6f829a: jne 0x6f837b
        pc = 0x6f82a0; continue;
      case 0x6f82a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f82a0: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f82a3: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f82a9: test cl, cl
        R.push(0x0); // 6f82ab: push 0
        R.push(0xffffffff); // 6f82ad: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f82af: sete cl
        R.push(0xffffffff); // 6f82b2: push -1
        R.push((R.ecx >>> 0)); // 6f82b4: push ecx
        pc = 0x6f8368; continue; // 6f82b5: jmp 0x6f8368
      case 0x6f82ba:
        R.push(0x9); // 6f82ba: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f82bc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f82c1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f82c4: test eax, eax
        if (!R.zf) { pc = 0x6f837b; continue; } // 6f82c6: jne 0x6f837b
        pc = 0x6f82cc; continue;
      case 0x6f82cc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f82cc: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f82cf: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f82d5: test dl, dl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f82d7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f82dd: push 0
        R.push(0xffffffff); // 6f82df: push -1
        R.push(0xffffffff); // 6f82e1: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f82e3: sete dl
        R.push((R.edx >>> 0)); // 6f82e6: push edx
        R.push(0xffffffff); // 6f82e7: push -1
        R.push((R.eax >>> 0)); // 6f82e9: push eax
        R.push(0x20df); // 6f82ea: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f82ef: call 0x6d6f70
        R.push(0x3); // 6f82f4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f82f6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f82fb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f82fe: test eax, eax
        if (!R.zf) { pc = 0x6f832a; continue; } // 6f8300: jne 0x6f832a
        pc = 0x6f8302; continue;
      case 0x6f8302:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8302: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8305: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f830b: test cl, cl
        R.push(0x0); // 6f830d: push 0
        R.push(0xffffffff); // 6f830f: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8311: sete cl
        R.push(0xffffffff); // 6f8314: push -1
        R.push((R.ecx >>> 0)); // 6f8316: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8317: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f831d: push -1
        R.push((R.eax >>> 0)); // 6f831f: push eax
        R.push(0x20e0); // 6f8320: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8325: call 0x6d6f70
        pc = 0x6f832a; continue;
      case 0x6f832a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f832a: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f832e: cmp al, 6
        if (R.zf) { pc = 0x6f8345; continue; } // 6f8330: je 0x6f8345
        pc = 0x6f8332; continue;
      case 0x6f8332:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f8332: cmp al, 3
        if (R.zf) { pc = 0x6f8345; continue; } // 6f8334: je 0x6f8345
        pc = 0x6f8336; continue;
      case 0x6f8336:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8336: cmp al, 4
        if (R.zf) { pc = 0x6f8345; continue; } // 6f8338: je 0x6f8345
        pc = 0x6f833a; continue;
      case 0x6f833a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f833a: cmp al, 5
        if (R.zf) { pc = 0x6f8345; continue; } // 6f833c: je 0x6f8345
        pc = 0x6f833e; continue;
      case 0x6f833e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f833e: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6f837b; continue; } // 6f8343: jne 0x6f837b
        pc = 0x6f8345; continue;
      case 0x6f8345:
        R.push(0x2); // 6f8345: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8347: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f834c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f834f: test eax, eax
        if (!R.zf) { pc = 0x6f837b; continue; } // 6f8351: jne 0x6f837b
        pc = 0x6f8353; continue;
      case 0x6f8353:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8353: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8356: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f835c: test cl, cl
        R.push(0x0); // 6f835e: push 0
        R.push(0xffffffff); // 6f8360: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8362: sete dl
        R.push(0xffffffff); // 6f8365: push -1
        R.push((R.edx >>> 0)); // 6f8367: push edx
        pc = 0x6f8368; continue;
      case 0x6f8368:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8368: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f836e: push -1
        R.push((R.eax >>> 0)); // 6f8370: push eax
        R.push(0x20d9); // 6f8371: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8376: call 0x6d6f70
        pc = 0x6f837b; continue;
      case 0x6f837b:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f837b: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f837f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f8385: push eax
        R.push((R.edi >>> 0)); // 6f8386: push edi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 6f8387: call 0x6bb8d0
        R.push(0x0); // 6f838c: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f838e: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6f8390: call 0x716e10
        pc = 0x6f8395; continue;
      case 0x6f8395:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6f8395: add word ptr [edi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 6f839a: pop edi
        R.esi = (R.pop()) | 0; // 6f839b: pop esi
        R.ebp = (R.pop()) | 0; // 6f839c: pop ebp
        R.ebx = (R.pop()) | 0; // 6f839d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6f839e: add esp, 0x3c
        return R.ret(3); // 6f83a1: ret 0xc
      case 0x6f83a4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f83a4: cmp al, 2
        if (R.cL) { pc = 0x6f8411; continue; } // 6f83a6: jl 0x6f8411
        pc = 0x6f83a8; continue;
      case 0x6f83a8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f83a8: cmp al, 6
        if (!R.cLE) { pc = 0x6f8411; continue; } // 6f83aa: jg 0x6f8411
        pc = 0x6f83ac; continue;
      case 0x6f83ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f83ac: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f83b2: test al, al
        if (R.cL) { pc = 0x6f8411; continue; } // 6f83b4: jl 0x6f8411
        pc = 0x6f83b6; continue;
      case 0x6f83b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f83b6: cmp al, 1
        if (!R.cLE) { pc = 0x6f8411; continue; } // 6f83b8: jg 0x6f8411
        pc = 0x6f83ba; continue;
      case 0x6f83ba:
        R.push((R.ebp >>> 0)); // 6f83ba: push ebp
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f83bb: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f83c0: test al, al
        if (!R.zf) { pc = 0x6f83de; continue; } // 6f83c2: jne 0x6f83de
        pc = 0x6f83c4; continue;
      case 0x6f83c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f83c4: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f83c8: test al, al
        if (!R.zf) { pc = 0x6f83de; continue; } // 6f83ca: jne 0x6f83de
        pc = 0x6f83cc; continue;
      case 0x6f83cc:
        R.edx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f83cc: movsx edx, word ptr [edi + 0x31]
        R.push((R.edx >>> 0)); // 6f83d0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f83d1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f83d6: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f83d9: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f8411; continue; } // 6f83dc: jge 0x6f8411
        pc = 0x6f83de; continue;
      case 0x6f83de:
        R.push(0x3); // 6f83de: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f83e0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f83e5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f83e8: test eax, eax
        if (R.zf) { pc = 0x6f8411; continue; } // 6f83ea: je 0x6f8411
        pc = 0x6f83ec; continue;
      case 0x6f83ec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f83ec: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f83ef: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f83f2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f83f8: push 0
        R.push(0xffffffff); // 6f83fa: push -1
        R.push(0xffffffff); // 6f83fc: push -1
        R.push((R.ecx >>> 0)); // 6f83fe: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f83ff: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f8405: push edx
        R.push((R.eax >>> 0)); // 6f8406: push eax
        R.push(0x2168); // 6f8407: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f840c: call 0x6d6f70
        pc = 0x6f8411; continue;
      case 0x6f8411:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8411: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8415: test al, al
        if (R.zf) { pc = 0x6f845d; continue; } // 6f8417: je 0x6f845d
        pc = 0x6f8419; continue;
      case 0x6f8419:
        R.push(0xa); // 6f8419: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f841b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8420: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8423: test eax, eax
        if (!R.zf) { pc = 0x6f84a5; continue; } // 6f8425: jne 0x6f84a5
        pc = 0x6f8427; continue;
      case 0x6f8427:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f8427: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f842b: mov ecx, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f842f: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 6f8435: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8436: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6f843c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6f843d: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.edx >>> 0)); // 6f8441: push edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6f8442: mov edx, dword ptr [esp + 0x44]
        R.push((R.eax >>> 0)); // 6f8446: push eax
        R.push((R.ecx >>> 0)); // 6f8447: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8448: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f844e: push 0
        R.push((R.edi >>> 0)); // 6f8450: push edi
        R.push((R.esi >>> 0)); // 6f8451: push esi
        R.push((R.edx >>> 0)); // 6f8452: push edx
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6f8453: call 0x6bb9a0
        pc = 0x6f8458; continue;
      case 0x6f8458:
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 6f8458: mov byte ptr [esp + 0x54], 0
        pc = 0x6f845d; continue;
      case 0x6f845d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f845d: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8461: test al, al
        if (R.zf) { pc = 0x6f8d1e; continue; } // 6f8463: je 0x6f8d1e
        pc = 0x6f8469; continue;
      case 0x6f8469:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8469: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f846c: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f846e: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f8cf9; continue; } // 6f8474: jne 0x6f8cf9
        pc = 0x6f847a; continue;
      case 0x6f847a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f847a: cmp al, 2
        if (R.cL) { pc = 0x6f8d0f; continue; } // 6f847c: jl 0x6f8d0f
        pc = 0x6f8482; continue;
      case 0x6f8482:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8482: cmp al, 6
        if (!R.cLE) { pc = 0x6f8d0f; continue; } // 6f8484: jg 0x6f8d0f
        pc = 0x6f848a; continue;
      case 0x6f848a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f848a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f8490: cmp al, 0xa
        if (R.cL) { pc = 0x6f8d0f; continue; } // 6f8492: jl 0x6f8d0f
        pc = 0x6f8498; continue;
      case 0x6f8498:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f8498: cmp al, 0xb
        if (R.cLE) { pc = 0x6f8d17; continue; } // 6f849a: jle 0x6f8d17
        pc = 0x6f84a0; continue;
      case 0x6f84a0:
        pc = 0x6f8d0f; continue; // 6f84a0: jmp 0x6f8d0f
      case 0x6f84a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f84a5: mov al, byte ptr [esp + 0x54]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f84a9: test al, al
        if (R.zf) { pc = 0x6f845d; continue; } // 6f84ab: je 0x6f845d
        pc = 0x6f84ad; continue;
      case 0x6f84ad:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f84ad: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f84b1: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6f84b5: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6f84b9: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f84ba: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6f84be: push ecx
        R.push(0x0); // 6f84bf: push 0
        R.push((R.edx >>> 0)); // 6f84c1: push edx
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 6f84c2: lea ecx, [esp + 0x64]
        R.push((R.eax >>> 0)); // 6f84c6: push eax
        R.push((R.ecx >>> 0)); // 6f84c7: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f84c8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f84ce: push edi
        R.push((R.esi >>> 0)); // 6f84cf: push esi
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 6f84d0: call 0x6cfcd0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f84d5: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f84d8: dec eax
        R.sub((R.eax >>> 0), 0x37, 32); // 6f84d9: cmp eax, 0x37
        if (!R.cBE) { pc = 0x6f8666; continue; } // 6f84dc: ja 0x6f8666
        pc = 0x6f84e2; continue;
      case 0x6f84e2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f84e2: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f9e6c_1u, 0x6f9e6c, 1, ((R.eax + 0x6f9e6c) | 0))) & 0xff) << 0)) | 0; // 6f84e4: mov dl, byte ptr [eax + 0x6f9e6c]
        pc = [0x6f85e6, 0x6f8646, 0x6f857d, 0x6f8606, 0x6f85a0, 0x6f85c3, 0x6f8514, 0x6f8537, 0x6f855a, 0x6f84f1, 0x6f8626, 0x6f8666][R.edx >>> 0]; continue; // 6f84ea: jmp dword ptr [edx*4 + 0x6f9e3c]
      case 0x6f84f1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f84f1: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f84f4: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f84f7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f84fd: push 0
        R.push((R.ecx >>> 0)); // 6f84ff: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8500: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8503: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8504: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f8507: push ecx
        R.push((R.edx >>> 0)); // 6f8508: push edx
        R.push((R.eax >>> 0)); // 6f8509: push eax
        R.push(0x1fea); // 6f850a: push 0x1fea
        pc = 0x6f8684; continue; // 6f850f: jmp 0x6f8684
      case 0x6f8514:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8514: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8517: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f851a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8520: push 0
        R.push((R.ecx >>> 0)); // 6f8522: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8523: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8526: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8527: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f852a: push ecx
        R.push((R.edx >>> 0)); // 6f852b: push edx
        R.push((R.eax >>> 0)); // 6f852c: push eax
        R.push(0x1feb); // 6f852d: push 0x1feb
        pc = 0x6f8684; continue; // 6f8532: jmp 0x6f8684
      case 0x6f8537:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8537: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f853a: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f853d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8543: push 0
        R.push((R.ecx >>> 0)); // 6f8545: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8546: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8549: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f854a: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f854d: push ecx
        R.push((R.edx >>> 0)); // 6f854e: push edx
        R.push((R.eax >>> 0)); // 6f854f: push eax
        R.push(0x1fec); // 6f8550: push 0x1fec
        pc = 0x6f8684; continue; // 6f8555: jmp 0x6f8684
      case 0x6f855a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f855a: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f855d: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8560: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8566: push 0
        R.push((R.ecx >>> 0)); // 6f8568: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8569: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f856c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f856d: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f8570: push ecx
        R.push((R.edx >>> 0)); // 6f8571: push edx
        R.push((R.eax >>> 0)); // 6f8572: push eax
        R.push(0x1fed); // 6f8573: push 0x1fed
        pc = 0x6f8684; continue; // 6f8578: jmp 0x6f8684
      case 0x6f857d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f857d: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8580: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8583: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8589: push 0
        R.push((R.ecx >>> 0)); // 6f858b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f858c: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f858f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8590: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f8593: push ecx
        R.push((R.edx >>> 0)); // 6f8594: push edx
        R.push((R.eax >>> 0)); // 6f8595: push eax
        R.push(0x1fee); // 6f8596: push 0x1fee
        pc = 0x6f8684; continue; // 6f859b: jmp 0x6f8684
      case 0x6f85a0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85a0: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85a3: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f85a6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f85ac: push 0
        R.push((R.ecx >>> 0)); // 6f85ae: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85af: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f85b2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85b3: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f85b6: push ecx
        R.push((R.edx >>> 0)); // 6f85b7: push edx
        R.push((R.eax >>> 0)); // 6f85b8: push eax
        R.push(0x1ff2); // 6f85b9: push 0x1ff2
        pc = 0x6f8684; continue; // 6f85be: jmp 0x6f8684
      case 0x6f85c3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85c3: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85c6: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f85c9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f85cf: push 0
        R.push((R.ecx >>> 0)); // 6f85d1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85d2: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f85d5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85d6: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f85d9: push ecx
        R.push((R.edx >>> 0)); // 6f85da: push edx
        R.push((R.eax >>> 0)); // 6f85db: push eax
        R.push(0x1fef); // 6f85dc: push 0x1fef
        pc = 0x6f8684; continue; // 6f85e1: jmp 0x6f8684
      case 0x6f85e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85e6: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85e9: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f85ec: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f85f2: push 0
        R.push((R.ecx >>> 0)); // 6f85f4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85f5: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f85f8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f85f9: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f85fc: push ecx
        R.push((R.edx >>> 0)); // 6f85fd: push edx
        R.push((R.eax >>> 0)); // 6f85fe: push eax
        R.push(0x1ff1); // 6f85ff: push 0x1ff1
        pc = 0x6f8684; continue; // 6f8604: jmp 0x6f8684
      case 0x6f8606:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8606: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8609: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f860c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8612: push 0
        R.push((R.ecx >>> 0)); // 6f8614: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8615: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8618: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8619: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f861c: push ecx
        R.push((R.edx >>> 0)); // 6f861d: push edx
        R.push((R.eax >>> 0)); // 6f861e: push eax
        R.push(0x1ff0); // 6f861f: push 0x1ff0
        pc = 0x6f8684; continue; // 6f8624: jmp 0x6f8684
      case 0x6f8626:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8626: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8629: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f862c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8632: push 0
        R.push((R.ecx >>> 0)); // 6f8634: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8635: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8638: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8639: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f863c: push ecx
        R.push((R.edx >>> 0)); // 6f863d: push edx
        R.push((R.eax >>> 0)); // 6f863e: push eax
        R.push(0x1ff3); // 6f863f: push 0x1ff3
        pc = 0x6f8684; continue; // 6f8644: jmp 0x6f8684
      case 0x6f8646:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8646: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8649: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f864c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8652: push 0
        R.push((R.ecx >>> 0)); // 6f8654: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8655: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8658: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8659: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f865c: push ecx
        R.push((R.edx >>> 0)); // 6f865d: push edx
        R.push((R.eax >>> 0)); // 6f865e: push eax
        R.push(0x1ff4); // 6f865f: push 0x1ff4
        pc = 0x6f8684; continue; // 6f8664: jmp 0x6f8684
      case 0x6f8666:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8666: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8669: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f866c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8672: push 0
        R.push((R.ecx >>> 0)); // 6f8674: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8675: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f8678: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8679: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f867c: push ecx
        R.push((R.edx >>> 0)); // 6f867d: push edx
        R.push((R.eax >>> 0)); // 6f867e: push eax
        R.push(0x1fe9); // 6f867f: push 0x1fe9
        pc = 0x6f8684; continue;
      case 0x6f8684:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8684: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f868a: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f868f: movsx eax, byte ptr [esp + 0x54]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6f8694: add eax, -2
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 6f8697: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 6f869a: cmp eax, 3
        if (!R.cBE) { pc = 0x6f86c2; continue; } // 6f869d: ja 0x6f86c2
        pc = 0x6f869f; continue;
      case 0x6f869f:
        pc = [0x6f86b4, 0x6f86ad, 0x6f86bb, 0x6f86a6][R.eax >>> 0]; continue; // 6f869f: jmp dword ptr [eax*4 + 0x6f9ea4]
      case 0x6f86a6:
        R.ebp = (0x1ff6) | 0; // 6f86a6: mov ebp, 0x1ff6
        pc = 0x6f86dd; continue; // 6f86ab: jmp 0x6f86dd
      case 0x6f86ad:
        R.ebp = (0x1ff7) | 0; // 6f86ad: mov ebp, 0x1ff7
        pc = 0x6f86dd; continue; // 6f86b2: jmp 0x6f86dd
      case 0x6f86b4:
        R.ebp = (0x1ff9) | 0; // 6f86b4: mov ebp, 0x1ff9
        pc = 0x6f86dd; continue; // 6f86b9: jmp 0x6f86dd
      case 0x6f86bb:
        R.ebp = (0x1ff8) | 0; // 6f86bb: mov ebp, 0x1ff8
        pc = 0x6f86dd; continue; // 6f86c0: jmp 0x6f86dd
      case 0x6f86c2:
        R.push(0x7); // 6f86c2: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f86c4: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f86c9: movsx ecx, byte ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6f86ce: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f86d1: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f86d4: cmp ecx, eax
        if (R.cLE) { pc = 0x6f86dd; continue; } // 6f86d6: jle 0x6f86dd
        pc = 0x6f86d8; continue;
      case 0x6f86d8:
        R.ebp = (0x210a) | 0; // 6f86d8: mov ebp, 0x210a
        pc = 0x6f86dd; continue;
      case 0x6f86dd:
        R.sub(R.m.u8(((R.esp + 0x54) | 0) >>> 0), 0x7, 8); // 6f86dd: cmp byte ptr [esp + 0x54], 7
        if (!R.zf) { pc = 0x6f86fc; continue; } // 6f86e2: jne 0x6f86fc
        pc = 0x6f86e4; continue;
      case 0x6f86e4:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f86e4: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6f86ea: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f86ef: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 6f86f3: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x6f873d; continue; // 6f86fa: jmp 0x6f873d
      case 0x6f86fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f86fc: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f86ff: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8701: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f880e; continue; } // 6f8707: jne 0x6f880e
        pc = 0x6f870d; continue;
      case 0x6f870d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f870d: cmp al, 2
        if (R.cL) { pc = 0x6f8727; continue; } // 6f870f: jl 0x6f8727
        pc = 0x6f8711; continue;
      case 0x6f8711:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8711: cmp al, 6
        if (!R.cLE) { pc = 0x6f8727; continue; } // 6f8713: jg 0x6f8727
        pc = 0x6f8715; continue;
      case 0x6f8715:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8715: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f871b: cmp al, 0xa
        if (R.cL) { pc = 0x6f8727; continue; } // 6f871d: jl 0x6f8727
        pc = 0x6f871f; continue;
      case 0x6f871f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f871f: cmp al, 0xb
        if (R.cLE) { pc = 0x6f8834; continue; } // 6f8721: jle 0x6f8834
        pc = 0x6f8727; continue;
      case 0x6f8727:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8727: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6f872d: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f8732: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6f8736: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6f873d; continue;
      case 0x6f873d:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f873d: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8743: mov al, byte ptr [esi + 0x102]
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f8749: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f874f: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8755: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f875b: mov byte ptr [ecx + 0x8ea8], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8761: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8764: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8766: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f876c: sete al
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f876f: mov byte ptr [ecx + 0x8eae], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8775: mov edx, dword ptr [esi + 0x19e]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f877b: cmp bx, 0x1f7a
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 6f8780: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x6f87b4; continue; } // 6f878a: jne 0x6f87b4
        pc = 0x6f878c; continue;
      case 0x6f878c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f878c: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f878f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8795: test cl, cl
        R.push(0x0); // 6f8797: push 0
        R.push(0xffffffff); // 6f8799: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f879b: sete cl
        R.push(0xffffffff); // 6f879e: push -1
        R.push((R.ecx >>> 0)); // 6f87a0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f87a1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f87a7: push -1
        R.push((R.eax >>> 0)); // 6f87a9: push eax
        R.push(0x1f7a); // 6f87aa: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f87af: call 0x6d6f70
        pc = 0x6f87b4; continue;
      case 0x6f87b4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 6f87b4: cmp bp, -1
        if (R.cLE) { pc = 0x6f89af; continue; } // 6f87b8: jle 0x6f89af
        pc = 0x6f87be; continue;
      case 0x6f87be:
        R.push(0x4); // 6f87be: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f87c0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f87c5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f87c8: test eax, eax
        if (!R.zf) { pc = 0x6f896c; continue; } // 6f87ca: jne 0x6f896c
        pc = 0x6f87d0; continue;
      case 0x6f87d0:
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f87d0: movsx edx, byte ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 6f87d5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f87d6: call 0x90cfc0
        R.push(0x14); // 6f87db: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6f87dd: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f87df: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f87e4: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f87e7: cmp ebx, eax
        if (R.cLE) { pc = 0x6f8943; continue; } // 6f87e9: jle 0x6f8943
        pc = 0x6f87ef; continue;
      case 0x6f87ef:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f87ef: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f87f5: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f87f8: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f87fa: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6f88fd; continue; } // 6f8800: jne 0x6f88fd
        pc = 0x6f8806; continue;
      case 0x6f8806:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6f8806: mov edx, dword ptr [edx + 0x20]
        pc = 0x6f8900; continue; // 6f8809: jmp 0x6f8900
      case 0x6f880e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f880e: cmp al, 2
        if (R.cL) { pc = 0x6f8727; continue; } // 6f8810: jl 0x6f8727
        pc = 0x6f8816; continue;
      case 0x6f8816:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8816: cmp al, 6
        if (!R.cLE) { pc = 0x6f8727; continue; } // 6f8818: jg 0x6f8727
        pc = 0x6f881e; continue;
      case 0x6f881e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f881e: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8824: test al, al
        if (R.cL) { pc = 0x6f8727; continue; } // 6f8826: jl 0x6f8727
        pc = 0x6f882c; continue;
      case 0x6f882c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f882c: cmp al, 1
        if (!R.cLE) { pc = 0x6f8727; continue; } // 6f882e: jg 0x6f8727
        pc = 0x6f8834; continue;
      case 0x6f8834:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 6f8834: cmp bp, -1
        if (!R.zf) { pc = 0x6f8893; continue; } // 6f8838: jne 0x6f8893
        pc = 0x6f883a; continue;
      case 0x6f883a:
        R.push(0x4); // 6f883a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f883c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8841: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6f8844: sub eax, 0
        if (R.zf) { pc = 0x6f886b; continue; } // 6f8847: je 0x6f886b
        pc = 0x6f8849; continue;
      case 0x6f8849:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f8849: dec eax
        if (!R.zf) { pc = 0x6f8893; continue; } // 6f884a: jne 0x6f8893
        pc = 0x6f884c; continue;
      case 0x6f884c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f884c: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f884f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f8855: test bl, bl
        R.push(0x0); // 6f8857: push 0
        R.push(0xffffffff); // 6f8859: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f885b: sete cl
        R.push(0xffffffff); // 6f885e: push -1
        R.push((R.ecx >>> 0)); // 6f8860: push ecx
        R.push(0xffffffff); // 6f8861: push -1
        R.push((R.eax >>> 0)); // 6f8863: push eax
        R.push(0x20ec); // 6f8864: push 0x20ec
        pc = 0x6f8888; continue; // 6f8869: jmp 0x6f8888
      case 0x6f886b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f886b: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f886e: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f8874: test dl, dl
        R.push(0x0); // 6f8876: push 0
        R.push(0xffffffff); // 6f8878: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f887a: sete dl
        R.push(0xffffffff); // 6f887d: push -1
        R.push((R.edx >>> 0)); // 6f887f: push edx
        R.push(0xffffffff); // 6f8880: push -1
        R.push((R.eax >>> 0)); // 6f8882: push eax
        R.push(0x20e9); // 6f8883: push 0x20e9
        pc = 0x6f8888; continue;
      case 0x6f8888:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8888: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f888e: call 0x6d6f70
        pc = 0x6f8893; continue;
      case 0x6f8893:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8893: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 6f8899: mov ebx, 0x1f7a
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 6f889e: mov dword ptr [esp + 0x50], ebx
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6f88a2: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f88a9: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.edi >>> 0)); // 6f88af: mov dword ptr [ecx + 0x478a], edi
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f88b5: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6f88b8: add word ptr [esi + 0x35], 0xfe0c
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f88be: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 6f88c2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f88c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f88c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f88cb: test eax, eax
        if (!R.zf) { pc = 0x6f873d; continue; } // 6f88cd: jne 0x6f873d
        pc = 0x6f88d3; continue;
      case 0x6f88d3:
        R.push(0xa); // 6f88d3: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f88d5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f88da: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f88dd: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f88df: neg al
        R.push((R.eax >>> 0)); // 6f88e1: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f88e2: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f88e7: test al, al
        if (R.zf) { pc = 0x6f873d; continue; } // 6f88e9: je 0x6f873d
        pc = 0x6f88ef; continue;
      case 0x6f88ef:
        R.push(0x0); // 6f88ef: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f88f1: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f88f3: call 0x6eecb0
        pc = 0x6f873d; continue; // 6f88f8: jmp 0x6f873d
      case 0x6f88fd:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f88fd: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6f8900; continue;
      case 0x6f8900:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6f8900: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f8903: test ebx, ebx
        if (R.zf) { pc = 0x6f8943; continue; } // 6f8905: je 0x6f8943
        pc = 0x6f8907; continue;
      case 0x6f8907:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8907: test cl, cl
        if (!R.zf) { pc = 0x6f8916; continue; } // 6f8909: jne 0x6f8916
        pc = 0x6f890b; continue;
      case 0x6f890b:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f890b: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6f8911: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6f891f; continue; // 6f8914: jmp 0x6f891f
      case 0x6f8916:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f8916: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f891c: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6f891f; continue;
      case 0x6f891f:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6f891f: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6f8922: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6f8943; continue; } // 6f8926: jne 0x6f8943
        pc = 0x6f8928; continue;
      case 0x6f8928:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8928: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f892e: push 0
        R.push(0xffffffff); // 6f8930: push -1
        R.push(0xffffffff); // 6f8932: push -1
        R.push(0x0); // 6f8934: push 0
        R.push(0x0); // 6f8936: push 0
        R.push((R.eax >>> 0)); // 6f8938: push eax
        R.push(0x20f5); // 6f8939: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f893e: call 0x6d6f70
        pc = 0x6f8943; continue;
      case 0x6f8943:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8943: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8946: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8949: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f894f: push 0
        R.push(0xffffffff); // 6f8951: push -1
        R.push(0xffffffff); // 6f8953: push -1
        R.push((R.edx >>> 0)); // 6f8955: push edx
        R.push((R.ecx >>> 0)); // 6f8956: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8957: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f895d: push eax
        R.push(0x2109); // 6f895e: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8963: call 0x6d6f70
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6f8968: mov ebx, dword ptr [esp + 0x50]
        pc = 0x6f896c; continue;
      case 0x6f896c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f896c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f896f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8972: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8978: push 0
        R.push(0xffffffff); // 6f897a: push -1
        R.push(0xffffffff); // 6f897c: push -1
        R.push((R.edx >>> 0)); // 6f897e: push edx
        R.push((R.ecx >>> 0)); // 6f897f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8980: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f8986: push eax
        R.push((R.ebp >>> 0)); // 6f8987: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8988: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f898d: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8991: cmp al, 6
        if (R.zf) { pc = 0x6f89a1; continue; } // 6f8993: je 0x6f89a1
        pc = 0x6f8995; continue;
      case 0x6f8995:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f8995: cmp al, 3
        if (R.zf) { pc = 0x6f89a1; continue; } // 6f8997: je 0x6f89a1
        pc = 0x6f8999; continue;
      case 0x6f8999:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8999: cmp al, 4
        if (R.zf) { pc = 0x6f89a1; continue; } // 6f899b: je 0x6f89a1
        pc = 0x6f899d; continue;
      case 0x6f899d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f899d: cmp al, 5
        if (!R.zf) { pc = 0x6f89af; continue; } // 6f899f: jne 0x6f89af
        pc = 0x6f89a1; continue;
      case 0x6f89a1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f89a1: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f89a7: push 0
        R.push((R.esi >>> 0)); // 6f89a9: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6f89aa: call 0x6cda20
        pc = 0x6f89af; continue;
      case 0x6f89af:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f89af: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x6f8b7a; continue; } // 6f89b4: je 0x6f8b7a
        pc = 0x6f89ba; continue;
      case 0x6f89ba:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f89ba: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f89c0: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f89c2: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f89c8: mov byte ptr [esp + 0x54], dl
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6f89cc: mov eax, dword ptr [esp + 0x54]
        R.push((R.eax >>> 0)); // 6f89d0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f89d1: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f89d4: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f89d6: sete dl
        R.push((R.edx >>> 0)); // 6f89d9: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6f89da: call 0x6ceb90
        R.ebp = ((R.eax >>> 0)) | 0; // 6f89df: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6f89e1: test ebp, ebp
        if (!R.zf) { pc = 0x6f8a02; continue; } // 6f89e3: jne 0x6f8a02
        pc = 0x6f89e5; continue;
      case 0x6f89e5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f89e5: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f89e8: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f89ee: test cl, cl
        R.push((R.ebp >>> 0)); // 6f89f0: push ebp
        R.push(0xffffffff); // 6f89f1: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f89f3: sete cl
        R.push(0xffffffff); // 6f89f6: push -1
        R.push((R.ecx >>> 0)); // 6f89f8: push ecx
        R.push(0xffffffff); // 6f89f9: push -1
        R.push((R.eax >>> 0)); // 6f89fb: push eax
        R.push((R.ebx >>> 0)); // 6f89fc: push ebx
        pc = 0x6f8b6f; continue; // 6f89fd: jmp 0x6f8b6f
      case 0x6f8a02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a02: mov al, byte ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a06: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6f8a09: push 0
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f8a0b: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8a0d: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f8a13: push -1
        R.push(0xffffffff); // 6f8a15: push -1
        if (!R.zf) { pc = 0x6f8a2b; continue; } // 6f8a17: jne 0x6f8a2b
        pc = 0x6f8a19; continue;
      case 0x6f8a19:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a19: mov cl, byte ptr [ebp + 0x2e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f8a1c: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8a1e: sete dl
        R.push((R.edx >>> 0)); // 6f8a21: push edx
        R.push((R.ecx >>> 0)); // 6f8a22: push ecx
        R.push((R.eax >>> 0)); // 6f8a23: push eax
        R.push(0x21e2); // 6f8a24: push 0x21e2
        pc = 0x6f8a35; continue; // 6f8a29: jmp 0x6f8a35
      case 0x6f8a2b:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f8a2b: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8a2d: sete dl
        R.push((R.edx >>> 0)); // 6f8a30: push edx
        R.push(0xffffffff); // 6f8a31: push -1
        R.push((R.eax >>> 0)); // 6f8a33: push eax
        R.push((R.ebx >>> 0)); // 6f8a34: push ebx
        pc = 0x6f8a35; continue;
      case 0x6f8a35:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8a35: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8a3b: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 6f8a40: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x6f8b7a; continue; } // 6f8a45: jne 0x6f8b7a
        pc = 0x6f8a4b; continue;
      case 0x6f8a4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a4b: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8a4f: test al, al
        if (!R.zf) { pc = 0x6f8b7a; continue; } // 6f8a51: jne 0x6f8b7a
        pc = 0x6f8a57; continue;
      case 0x6f8a57:
        R.sub(R.m.u8(((R.esp + 0x54) | 0) >>> 0), 0x7, 8); // 6f8a57: cmp byte ptr [esp + 0x54], 7
        if (!R.zf) { pc = 0x6f8ae7; continue; } // 6f8a5c: jne 0x6f8ae7
        pc = 0x6f8a62; continue;
      case 0x6f8a62:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a62: mov cl, byte ptr [ebp + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f8a65: cmp cl, 1
        if (!R.zf) { pc = 0x6f8a74; continue; } // 6f8a68: jne 0x6f8a74
        pc = 0x6f8a6a; continue;
      case 0x6f8a6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a6a: mov al, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8a70: cmp al, 4
        if (R.cL) { pc = 0x6f8a8a; continue; } // 6f8a72: jl 0x6f8a8a
        pc = 0x6f8a74; continue;
      case 0x6f8a74:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8a74: test cl, cl
        if (!R.zf) { pc = 0x6f8b7a; continue; } // 6f8a76: jne 0x6f8b7a
        pc = 0x6f8a7c; continue;
      case 0x6f8a7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a7c: mov al, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f8a82: cmp al, 7
        if (R.cLE) { pc = 0x6f8b7a; continue; } // 6f8a84: jle 0x6f8b7a
        pc = 0x6f8a8a; continue;
      case 0x6f8a8a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a8a: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8a8d: mov cl, byte ptr [ebp + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f8a93: cmp dl, 1
        if (!R.zf) { pc = 0x6f8ab0; continue; } // 6f8a96: jne 0x6f8ab0
        pc = 0x6f8a98; continue;
      case 0x6f8a98:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f8a98: cmp cl, 2
        if (R.cL) { pc = 0x6f8ac6; continue; } // 6f8a9b: jl 0x6f8ac6
        pc = 0x6f8a9d; continue;
      case 0x6f8a9d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f8a9d: cmp cl, 6
        if (!R.cLE) { pc = 0x6f8ac6; continue; } // 6f8aa0: jg 0x6f8ac6
        pc = 0x6f8aa2; continue;
      case 0x6f8aa2:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f8aa2: cmp al, 0xa
        if (R.cL) { pc = 0x6f8ac6; continue; } // 6f8aa4: jl 0x6f8ac6
        pc = 0x6f8aa6; continue;
      case 0x6f8aa6:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f8aa6: cmp al, 0xb
        if (R.cLE) { pc = 0x6f8b7a; continue; } // 6f8aa8: jle 0x6f8b7a
        pc = 0x6f8aae; continue;
      case 0x6f8aae:
        pc = 0x6f8ac6; continue; // 6f8aae: jmp 0x6f8ac6
      case 0x6f8ab0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f8ab0: cmp cl, 2
        if (R.cL) { pc = 0x6f8ac6; continue; } // 6f8ab3: jl 0x6f8ac6
        pc = 0x6f8ab5; continue;
      case 0x6f8ab5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f8ab5: cmp cl, 6
        if (!R.cLE) { pc = 0x6f8ac6; continue; } // 6f8ab8: jg 0x6f8ac6
        pc = 0x6f8aba; continue;
      case 0x6f8aba:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8aba: test al, al
        if (R.cL) { pc = 0x6f8ac6; continue; } // 6f8abc: jl 0x6f8ac6
        pc = 0x6f8abe; continue;
      case 0x6f8abe:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8abe: cmp al, 1
        if (R.cLE) { pc = 0x6f8b7a; continue; } // 6f8ac0: jle 0x6f8b7a
        pc = 0x6f8ac6; continue;
      case 0x6f8ac6:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8ac6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8acc: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f8ace: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ad0: mov dl, byte ptr [ebp + 0x2e]
        R.push(0xffffffff); // 6f8ad3: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8ad5: sete cl
        R.push(0xffffffff); // 6f8ad8: push -1
        R.push((R.ecx >>> 0)); // 6f8ada: push ecx
        R.push((R.edx >>> 0)); // 6f8adb: push edx
        R.push((R.eax >>> 0)); // 6f8adc: push eax
        R.push(0x21e1); // 6f8add: push 0x21e1
        pc = 0x6f8b6f; continue; // 6f8ae2: jmp 0x6f8b6f
      case 0x6f8ae7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ae7: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f8aed: cmp al, 2
        if (R.cL) { pc = 0x6f8af5; continue; } // 6f8aef: jl 0x6f8af5
        pc = 0x6f8af1; continue;
      case 0x6f8af1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8af1: cmp al, 6
        if (R.cLE) { pc = 0x6f8b33; continue; } // 6f8af3: jle 0x6f8b33
        pc = 0x6f8af5; continue;
      case 0x6f8af5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8af5: mov al, byte ptr [ebp + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8af8: cmp al, 1
        if (!R.zf) { pc = 0x6f8b05; continue; } // 6f8afa: jne 0x6f8b05
        pc = 0x6f8afc; continue;
      case 0x6f8afc:
        R.sub(R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 0x4, 8); // 6f8afc: cmp byte ptr [ebp + 0x103], 4
        if (R.cL) { pc = 0x6f8b12; continue; } // 6f8b03: jl 0x6f8b12
        pc = 0x6f8b05; continue;
      case 0x6f8b05:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8b05: test al, al
        if (!R.zf) { pc = 0x6f8b33; continue; } // 6f8b07: jne 0x6f8b33
        pc = 0x6f8b09; continue;
      case 0x6f8b09:
        R.sub(R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 0x7, 8); // 6f8b09: cmp byte ptr [ebp + 0x103], 7
        if (R.cLE) { pc = 0x6f8b33; continue; } // 6f8b10: jle 0x6f8b33
        pc = 0x6f8b12; continue;
      case 0x6f8b12:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b12: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b15: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8b18: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8b1e: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8b20: test cl, cl
        R.push(0xffffffff); // 6f8b22: push -1
        R.push(0xffffffff); // 6f8b24: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8b26: sete cl
        R.push((R.ecx >>> 0)); // 6f8b29: push ecx
        R.push((R.edx >>> 0)); // 6f8b2a: push edx
        R.push((R.eax >>> 0)); // 6f8b2b: push eax
        R.push(0x21df); // 6f8b2c: push 0x21df
        pc = 0x6f8b6f; continue; // 6f8b31: jmp 0x6f8b6f
      case 0x6f8b33:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b33: mov al, byte ptr [ebp + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8b36: cmp al, 1
        if (!R.zf) { pc = 0x6f8b43; continue; } // 6f8b38: jne 0x6f8b43
        pc = 0x6f8b3a; continue;
      case 0x6f8b3a:
        R.sub(R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 0x4, 8); // 6f8b3a: cmp byte ptr [ebp + 0x103], 4
        if (R.cL) { pc = 0x6f8b50; continue; } // 6f8b41: jl 0x6f8b50
        pc = 0x6f8b43; continue;
      case 0x6f8b43:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8b43: test al, al
        if (!R.zf) { pc = 0x6f8b7a; continue; } // 6f8b45: jne 0x6f8b7a
        pc = 0x6f8b47; continue;
      case 0x6f8b47:
        R.sub(R.m.u8(((R.ebp + 0x103) | 0) >>> 0), 0x7, 8); // 6f8b47: cmp byte ptr [ebp + 0x103], 7
        if (R.cLE) { pc = 0x6f8b7a; continue; } // 6f8b4e: jle 0x6f8b7a
        pc = 0x6f8b50; continue;
      case 0x6f8b50:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b50: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b53: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8b56: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8b5c: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8b5e: test cl, cl
        R.push(0xffffffff); // 6f8b60: push -1
        R.push(0xffffffff); // 6f8b62: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8b64: sete cl
        R.push((R.ecx >>> 0)); // 6f8b67: push ecx
        R.push((R.edx >>> 0)); // 6f8b68: push edx
        R.push((R.eax >>> 0)); // 6f8b69: push eax
        R.push(0x21e0); // 6f8b6a: push 0x21e0
        pc = 0x6f8b6f; continue;
      case 0x6f8b6f:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8b6f: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8b75: call 0x6d6f70
        pc = 0x6f8b7a; continue;
      case 0x6f8b7a:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6f8b7a: mov eax, dword ptr [esp + 0x58]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8b7e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f8b84: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f8b85: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8b8a: test al, al
        if (!R.zf) { pc = 0x6f8cea; continue; } // 6f8b8c: jne 0x6f8cea
        pc = 0x6f8b92; continue;
      case 0x6f8b92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b92: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8b96: test al, al
        if (R.zf) { pc = 0x6f8c1e; continue; } // 6f8b98: je 0x6f8c1e
        pc = 0x6f8b9e; continue;
      case 0x6f8b9e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8b9e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ba1: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8ba4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8baa: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f8bac: test cl, cl
        R.push(0xffffffff); // 6f8bae: push -1
        R.push(0xffffffff); // 6f8bb0: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f8bb2: sete cl
        R.push((R.ecx >>> 0)); // 6f8bb5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8bb6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f8bbc: push edx
        R.push((R.eax >>> 0)); // 6f8bbd: push eax
        R.push(0x20dd); // 6f8bbe: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8bc3: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8bc8: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8bcc: cmp al, 6
        if (R.zf) { pc = 0x6f8bd8; continue; } // 6f8bce: je 0x6f8bd8
        pc = 0x6f8bd0; continue;
      case 0x6f8bd0:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8bd0: cmp al, 4
        if (R.zf) { pc = 0x6f8bd8; continue; } // 6f8bd2: je 0x6f8bd8
        pc = 0x6f8bd4; continue;
      case 0x6f8bd4:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f8bd4: cmp al, 5
        if (!R.zf) { pc = 0x6f8bdc; continue; } // 6f8bd6: jne 0x6f8bdc
        pc = 0x6f8bd8; continue;
      case 0x6f8bd8:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f8bd8: mov byte ptr [edi + 0x16], 1
        pc = 0x6f8bdc; continue;
      case 0x6f8bdc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8bdc: cmp al, 6
        if (R.zf) { pc = 0x6f8bf7; continue; } // 6f8bde: je 0x6f8bf7
        pc = 0x6f8be0; continue;
      case 0x6f8be0:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f8be0: cmp al, 3
        if (R.zf) { pc = 0x6f8bf7; continue; } // 6f8be2: je 0x6f8bf7
        pc = 0x6f8be4; continue;
      case 0x6f8be4:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8be4: cmp al, 4
        if (R.zf) { pc = 0x6f8bf7; continue; } // 6f8be6: je 0x6f8bf7
        pc = 0x6f8be8; continue;
      case 0x6f8be8:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f8be8: cmp al, 5
        if (R.zf) { pc = 0x6f8bf7; continue; } // 6f8bea: je 0x6f8bf7
        pc = 0x6f8bec; continue;
      case 0x6f8bec:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f8bec: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6f8cd0; continue; } // 6f8bf1: jne 0x6f8cd0
        pc = 0x6f8bf7; continue;
      case 0x6f8bf7:
        R.push(0x3); // 6f8bf7: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8bf9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8bfe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8c01: test eax, eax
        if (R.zf) { pc = 0x6f8cd0; continue; } // 6f8c03: je 0x6f8cd0
        pc = 0x6f8c09; continue;
      case 0x6f8c09:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8c09: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8c0c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8c12: push 0
        R.push(0xffffffff); // 6f8c14: push -1
        R.push(0xffffffff); // 6f8c16: push -1
        R.push((R.ecx >>> 0)); // 6f8c18: push ecx
        pc = 0x6f8cbd; continue; // 6f8c19: jmp 0x6f8cbd
      case 0x6f8c1e:
        R.push(0x9); // 6f8c1e: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8c20: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8c25: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8c28: test eax, eax
        if (!R.zf) { pc = 0x6f8cd0; continue; } // 6f8c2a: jne 0x6f8cd0
        pc = 0x6f8c30; continue;
      case 0x6f8c30:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8c30: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8c33: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8c39: push 0
        R.push(0xffffffff); // 6f8c3b: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8c3d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f8c43: push -1
        R.push((R.edx >>> 0)); // 6f8c45: push edx
        R.push(0xffffffff); // 6f8c46: push -1
        R.push((R.eax >>> 0)); // 6f8c48: push eax
        R.push(0x20df); // 6f8c49: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8c4e: call 0x6d6f70
        R.push(0x3); // 6f8c53: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8c55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8c5a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8c5d: test eax, eax
        if (!R.zf) { pc = 0x6f8c84; continue; } // 6f8c5f: jne 0x6f8c84
        pc = 0x6f8c61; continue;
      case 0x6f8c61:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8c61: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8c64: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8c6a: push 0
        R.push(0xffffffff); // 6f8c6c: push -1
        R.push(0xffffffff); // 6f8c6e: push -1
        R.push((R.ecx >>> 0)); // 6f8c70: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8c71: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f8c77: push -1
        R.push((R.eax >>> 0)); // 6f8c79: push eax
        R.push(0x20e0); // 6f8c7a: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8c7f: call 0x6d6f70
        pc = 0x6f8c84; continue;
      case 0x6f8c84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8c84: mov al, byte ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8c88: cmp al, 6
        if (R.zf) { pc = 0x6f8c9f; continue; } // 6f8c8a: je 0x6f8c9f
        pc = 0x6f8c8c; continue;
      case 0x6f8c8c:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f8c8c: cmp al, 3
        if (R.zf) { pc = 0x6f8c9f; continue; } // 6f8c8e: je 0x6f8c9f
        pc = 0x6f8c90; continue;
      case 0x6f8c90:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8c90: cmp al, 4
        if (R.zf) { pc = 0x6f8c9f; continue; } // 6f8c92: je 0x6f8c9f
        pc = 0x6f8c94; continue;
      case 0x6f8c94:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f8c94: cmp al, 5
        if (R.zf) { pc = 0x6f8c9f; continue; } // 6f8c96: je 0x6f8c9f
        pc = 0x6f8c98; continue;
      case 0x6f8c98:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6f8c98: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6f8cd0; continue; } // 6f8c9d: jne 0x6f8cd0
        pc = 0x6f8c9f; continue;
      case 0x6f8c9f:
        R.push(0x2); // 6f8c9f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8ca1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8ca6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8ca9: test eax, eax
        if (R.zf) { pc = 0x6f8cd0; continue; } // 6f8cab: je 0x6f8cd0
        pc = 0x6f8cad; continue;
      case 0x6f8cad:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8cad: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8cb0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8cb6: push 0
        R.push(0xffffffff); // 6f8cb8: push -1
        R.push(0xffffffff); // 6f8cba: push -1
        R.push((R.edx >>> 0)); // 6f8cbc: push edx
        pc = 0x6f8cbd; continue;
      case 0x6f8cbd:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8cbd: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f8cc3: push -1
        R.push((R.eax >>> 0)); // 6f8cc5: push eax
        R.push(0x20d9); // 6f8cc6: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8ccb: call 0x6d6f70
        pc = 0x6f8cd0; continue;
      case 0x6f8cd0:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f8cd0: mov eax, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6f8cd4: push eax
        pc = 0x6f8cd5; continue;
      case 0x6f8cd5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8cd5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f8cdb: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 6f8cdc: call 0x6bb8d0
        R.push(0x0); // 6f8ce1: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f8ce3: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6f8ce5: call 0x716e10
        pc = 0x6f8cea; continue;
      case 0x6f8cea:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6f8cea: add word ptr [esi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 6f8cef: pop edi
        R.esi = (R.pop()) | 0; // 6f8cf0: pop esi
        R.ebp = (R.pop()) | 0; // 6f8cf1: pop ebp
        R.ebx = (R.pop()) | 0; // 6f8cf2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6f8cf3: add esp, 0x3c
        return R.ret(3); // 6f8cf6: ret 0xc
      case 0x6f8cf9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f8cf9: cmp al, 2
        if (R.cL) { pc = 0x6f8d0f; continue; } // 6f8cfb: jl 0x6f8d0f
        pc = 0x6f8cfd; continue;
      case 0x6f8cfd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8cfd: cmp al, 6
        if (!R.cLE) { pc = 0x6f8d0f; continue; } // 6f8cff: jg 0x6f8d0f
        pc = 0x6f8d01; continue;
      case 0x6f8d01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8d01: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8d07: test al, al
        if (R.cL) { pc = 0x6f8d0f; continue; } // 6f8d09: jl 0x6f8d0f
        pc = 0x6f8d0b; continue;
      case 0x6f8d0b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8d0b: cmp al, 1
        if (R.cLE) { pc = 0x6f8d17; continue; } // 6f8d0d: jle 0x6f8d17
        pc = 0x6f8d0f; continue;
      case 0x6f8d0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8d0f: mov al, byte ptr [esp + 0x3c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8d13: test al, al
        if (R.zf) { pc = 0x6f8d1e; continue; } // 6f8d15: je 0x6f8d1e
        pc = 0x6f8d17; continue;
      case 0x6f8d17:
        R.ebp = (0x1) | 0; // 6f8d17: mov ebp, 1
        pc = 0x6f8d22; continue; // 6f8d1c: jmp 0x6f8d22
      case 0x6f8d1e:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6f8d1e: mov ebp, dword ptr [esp + 0x44]
        pc = 0x6f8d22; continue;
      case 0x6f8d22:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f8d22: movsx cx, byte ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8d28: mov al, byte ptr [esp + 0x10]
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f8d2c: mov word ptr [edi + 0x198], cx
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f8d33: cmp al, 4
        if (R.zf) { pc = 0x6f8d71; continue; } // 6f8d35: je 0x6f8d71
        pc = 0x6f8d37; continue;
      case 0x6f8d37:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8d37: mov bl, byte ptr [edi + 4]
        R.push((R.edi >>> 0)); // 6f8d3a: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f8d3b: inc bl
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f8d3d: mov byte ptr [edi + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8d40: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f8d46: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 6f8d4b: test al, 0x30
        if (R.zf) { pc = 0x6f8d6c; continue; } // 6f8d4d: je 0x6f8d6c
        pc = 0x6f8d4f; continue;
      case 0x6f8d4f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8d4f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f8d55: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f8d56: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6f8d5b: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f8d60: test ax, ax
        if (R.zf) { pc = 0x6f8d6c; continue; } // 6f8d63: je 0x6f8d6c
        pc = 0x6f8d65; continue;
      case 0x6f8d65:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffc5, 16)); // 6f8d65: add word ptr [edi + 0x35], -0x3b
        pc = 0x6f8d71; continue; // 6f8d6a: jmp 0x6f8d71
      case 0x6f8d6c:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffba, 16)); // 6f8d6c: add word ptr [edi + 0x35], -0x46
        pc = 0x6f8d71; continue;
      case 0x6f8d71:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6f8d71: mov ebx, dword ptr [esp + 0x34]
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 6f8d75: cmp bx, word ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x6f979b; continue; } // 6f8d7a: jg 0x6f979b
        pc = 0x6f8d80; continue;
      case 0x6f8d80:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f8d80: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8d84: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f8d8a: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f8d8b: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8d90: test al, al
        if (!R.zf) { pc = 0x6f8dae; continue; } // 6f8d92: jne 0x6f8dae
        pc = 0x6f8d94; continue;
      case 0x6f8d94:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8d94: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8d98: test al, al
        if (!R.zf) { pc = 0x6f8dae; continue; } // 6f8d9a: jne 0x6f8dae
        pc = 0x6f8d9c; continue;
      case 0x6f8d9c:
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f8d9c: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 6f8da0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8da1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8da6: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f8da9: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f8dd1; continue; } // 6f8dac: jge 0x6f8dd1
        pc = 0x6f8dae; continue;
      case 0x6f8dae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8dae: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8db1: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8db3: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x6f8e0a; continue; } // 6f8db9: jne 0x6f8e0a
        pc = 0x6f8dbb; continue;
      case 0x6f8dbb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f8dbb: cmp al, 2
        if (R.cL) { pc = 0x6f8dd1; continue; } // 6f8dbd: jl 0x6f8dd1
        pc = 0x6f8dbf; continue;
      case 0x6f8dbf:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8dbf: cmp al, 6
        if (!R.cLE) { pc = 0x6f8dd1; continue; } // 6f8dc1: jg 0x6f8dd1
        pc = 0x6f8dc3; continue;
      case 0x6f8dc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8dc3: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f8dc9: cmp al, 0xa
        if (R.cL) { pc = 0x6f8dd1; continue; } // 6f8dcb: jl 0x6f8dd1
        pc = 0x6f8dcd; continue;
      case 0x6f8dcd:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f8dcd: cmp al, 0xb
        if (R.cLE) { pc = 0x6f8e20; continue; } // 6f8dcf: jle 0x6f8e20
        pc = 0x6f8dd1; continue;
      case 0x6f8dd1:
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f8dd1: movsx eax, byte ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f8dd6: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6f8dd7: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6f9152; continue; } // 6f8dda: ja 0x6f9152
        pc = 0x6f8de0; continue;
      case 0x6f8de0:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f8de0: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6f9ed0_1u, 0x6f9ed0, 1, ((R.eax + 0x6f9ed0) | 0))) & 0xff) << 0)) | 0; // 6f8de2: mov cl, byte ptr [eax + 0x6f9ed0]
        pc = [0x6f8def, 0x6f9094, 0x6f90f7, 0x6f90b7, 0x6f9071, 0x6f90d7, 0x6f9152][R.ecx >>> 0]; continue; // 6f8de8: jmp dword ptr [ecx*4 + 0x6f9eb4]
      case 0x6f8def:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6f8def: mov edx, dword ptr [esp + 0x24]
        R.ecx = ((R.edi >>> 0)) | 0; // 6f8df3: mov ecx, edi
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6f8df5: sub edx, ebx
        R.push((R.edx >>> 0)); // 6f8df7: push edx
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 6f8df8: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8dfd: test eax, eax
        if (R.zf) { pc = 0x6f9dad; continue; } // 6f8dff: je 0x6f9dad
        pc = 0x6f8e05; continue;
      case 0x6f8e05:
        pc = 0x6f9152; continue; // 6f8e05: jmp 0x6f9152
      case 0x6f8e0a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f8e0a: cmp al, 2
        if (R.cL) { pc = 0x6f8dd1; continue; } // 6f8e0c: jl 0x6f8dd1
        pc = 0x6f8e0e; continue;
      case 0x6f8e0e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f8e0e: cmp al, 6
        if (!R.cLE) { pc = 0x6f8dd1; continue; } // 6f8e10: jg 0x6f8dd1
        pc = 0x6f8e12; continue;
      case 0x6f8e12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e12: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f8e18: test al, al
        if (R.cL) { pc = 0x6f8dd1; continue; } // 6f8e1a: jl 0x6f8dd1
        pc = 0x6f8e1c; continue;
      case 0x6f8e1c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f8e1c: cmp al, 1
        if (!R.cLE) { pc = 0x6f8dd1; continue; } // 6f8e1e: jg 0x6f8dd1
        pc = 0x6f8e20; continue;
      case 0x6f8e20:
        R.push(0x2); // 6f8e20: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8e22: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8e27: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f8e2a: test eax, eax
        if (!R.zf) { pc = 0x6f8dd1; continue; } // 6f8e2c: jne 0x6f8dd1
        pc = 0x6f8e2e; continue;
      case 0x6f8e2e:
        R.eax = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f8e2e: movsx eax, byte ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f8e33: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6f8e34: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6f8fc1; continue; } // 6f8e37: ja 0x6f8fc1
        pc = 0x6f8e3d; continue;
      case 0x6f8e3d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f8e3d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_6f9f30_1u, 0x6f9f30, 1, ((R.eax + 0x6f9f30) | 0))) & 0xff) << 0)) | 0; // 6f8e3f: mov cl, byte ptr [eax + 0x6f9f30]
        pc = [0x6f8f41, 0x6f8fa1, 0x6f8ed8, 0x6f8f61, 0x6f8efb, 0x6f8f1e, 0x6f8e6f, 0x6f8e92, 0x6f8eb5, 0x6f8e4c, 0x6f8f81, 0x6f8fc1][R.ecx >>> 0]; continue; // 6f8e45: jmp dword ptr [ecx*4 + 0x6f9f00]
      case 0x6f8e4c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e4c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e4f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8e52: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8e58: push 0
        R.push((R.edx >>> 0)); // 6f8e5a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e5b: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8e5e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e5f: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8e62: push edx
        R.push((R.ecx >>> 0)); // 6f8e63: push ecx
        R.push((R.eax >>> 0)); // 6f8e64: push eax
        R.push(0x1fea); // 6f8e65: push 0x1fea
        pc = 0x6f8fdf; continue; // 6f8e6a: jmp 0x6f8fdf
      case 0x6f8e6f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e6f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e72: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8e75: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8e7b: push 0
        R.push((R.edx >>> 0)); // 6f8e7d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e7e: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8e81: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e82: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8e85: push edx
        R.push((R.ecx >>> 0)); // 6f8e86: push ecx
        R.push((R.eax >>> 0)); // 6f8e87: push eax
        R.push(0x1feb); // 6f8e88: push 0x1feb
        pc = 0x6f8fdf; continue; // 6f8e8d: jmp 0x6f8fdf
      case 0x6f8e92:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e92: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8e95: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8e98: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8e9e: push 0
        R.push((R.edx >>> 0)); // 6f8ea0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ea1: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8ea4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ea5: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8ea8: push edx
        R.push((R.ecx >>> 0)); // 6f8ea9: push ecx
        R.push((R.eax >>> 0)); // 6f8eaa: push eax
        R.push(0x1fec); // 6f8eab: push 0x1fec
        pc = 0x6f8fdf; continue; // 6f8eb0: jmp 0x6f8fdf
      case 0x6f8eb5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8eb5: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8eb8: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8ebb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8ec1: push 0
        R.push((R.edx >>> 0)); // 6f8ec3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ec4: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8ec7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ec8: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8ecb: push edx
        R.push((R.ecx >>> 0)); // 6f8ecc: push ecx
        R.push((R.eax >>> 0)); // 6f8ecd: push eax
        R.push(0x1fed); // 6f8ece: push 0x1fed
        pc = 0x6f8fdf; continue; // 6f8ed3: jmp 0x6f8fdf
      case 0x6f8ed8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ed8: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8edb: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8ede: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8ee4: push 0
        R.push((R.edx >>> 0)); // 6f8ee6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8ee7: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8eea: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8eeb: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8eee: push edx
        R.push((R.ecx >>> 0)); // 6f8eef: push ecx
        R.push((R.eax >>> 0)); // 6f8ef0: push eax
        R.push(0x1fee); // 6f8ef1: push 0x1fee
        pc = 0x6f8fdf; continue; // 6f8ef6: jmp 0x6f8fdf
      case 0x6f8efb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8efb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8efe: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8f01: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8f07: push 0
        R.push((R.edx >>> 0)); // 6f8f09: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f0a: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8f0d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f0e: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8f11: push edx
        R.push((R.ecx >>> 0)); // 6f8f12: push ecx
        R.push((R.eax >>> 0)); // 6f8f13: push eax
        R.push(0x1ff2); // 6f8f14: push 0x1ff2
        pc = 0x6f8fdf; continue; // 6f8f19: jmp 0x6f8fdf
      case 0x6f8f1e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f1e: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f21: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8f24: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8f2a: push 0
        R.push((R.edx >>> 0)); // 6f8f2c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f2d: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8f30: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f31: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8f34: push edx
        R.push((R.ecx >>> 0)); // 6f8f35: push ecx
        R.push((R.eax >>> 0)); // 6f8f36: push eax
        R.push(0x1fef); // 6f8f37: push 0x1fef
        pc = 0x6f8fdf; continue; // 6f8f3c: jmp 0x6f8fdf
      case 0x6f8f41:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f41: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f44: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8f47: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8f4d: push 0
        R.push((R.edx >>> 0)); // 6f8f4f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f50: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8f53: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f54: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8f57: push edx
        R.push((R.ecx >>> 0)); // 6f8f58: push ecx
        R.push((R.eax >>> 0)); // 6f8f59: push eax
        R.push(0x1ff1); // 6f8f5a: push 0x1ff1
        pc = 0x6f8fdf; continue; // 6f8f5f: jmp 0x6f8fdf
      case 0x6f8f61:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f61: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f64: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8f67: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8f6d: push 0
        R.push((R.edx >>> 0)); // 6f8f6f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f70: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8f73: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f74: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8f77: push edx
        R.push((R.ecx >>> 0)); // 6f8f78: push ecx
        R.push((R.eax >>> 0)); // 6f8f79: push eax
        R.push(0x1ff0); // 6f8f7a: push 0x1ff0
        pc = 0x6f8fdf; continue; // 6f8f7f: jmp 0x6f8fdf
      case 0x6f8f81:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f81: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f84: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8f87: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8f8d: push 0
        R.push((R.edx >>> 0)); // 6f8f8f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f90: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8f93: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8f94: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8f97: push edx
        R.push((R.ecx >>> 0)); // 6f8f98: push ecx
        R.push((R.eax >>> 0)); // 6f8f99: push eax
        R.push(0x1ff3); // 6f8f9a: push 0x1ff3
        pc = 0x6f8fdf; continue; // 6f8f9f: jmp 0x6f8fdf
      case 0x6f8fa1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fa1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fa4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8fa7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8fad: push 0
        R.push((R.edx >>> 0)); // 6f8faf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fb0: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8fb3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fb4: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8fb7: push edx
        R.push((R.ecx >>> 0)); // 6f8fb8: push ecx
        R.push((R.eax >>> 0)); // 6f8fb9: push eax
        R.push(0x1ff4); // 6f8fba: push 0x1ff4
        pc = 0x6f8fdf; continue; // 6f8fbf: jmp 0x6f8fdf
      case 0x6f8fc1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fc1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fc4: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f8fc7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f8fcd: push 0
        R.push((R.edx >>> 0)); // 6f8fcf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fd0: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 6f8fd3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f8fd4: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f8fd7: push edx
        R.push((R.ecx >>> 0)); // 6f8fd8: push ecx
        R.push((R.eax >>> 0)); // 6f8fd9: push eax
        R.push(0x1fe9); // 6f8fda: push 0x1fe9
        pc = 0x6f8fdf; continue;
      case 0x6f8fdf:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f8fdf: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f8fe5: call 0x6d6f70
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x4, 8); // 6f8fea: cmp byte ptr [esp + 0x10], 4
        if (!R.cL) { pc = 0x6f9152; continue; } // 6f8fef: jge 0x6f9152
        pc = 0x6f8ff5; continue;
      case 0x6f8ff5:
        R.push(0x32); // 6f8ff5: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f8ff7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f8ffc: add esp, 4
        R.sub((R.eax >>> 0), 0x9, 32); // 6f8fff: cmp eax, 9
        if (!R.cBE) { pc = 0x6f904f; continue; } // 6f9002: ja 0x6f904f
        pc = 0x6f9004; continue;
      case 0x6f9004:
        pc = [0x6f900b, 0x6f902d, 0x6f900b, 0x6f904f, 0x6f904f, 0x6f900b, 0x6f900b, 0x6f904f, 0x6f904f, 0x6f900b][R.eax >>> 0]; continue; // 6f9004: jmp dword ptr [eax*4 + 0x6f9f60]
      case 0x6f900b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f900b: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f900e: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f9014: test dl, dl
        R.push(0x0); // 6f9016: push 0
        R.push(0xffffffff); // 6f9018: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f901a: sete dl
        R.push(0xffffffff); // 6f901d: push -1
        R.push((R.edx >>> 0)); // 6f901f: push edx
        R.push(0xffffffff); // 6f9020: push -1
        R.push((R.eax >>> 0)); // 6f9022: push eax
        R.push(0x20eb); // 6f9023: push 0x20eb
        pc = 0x6f9147; continue; // 6f9028: jmp 0x6f9147
      case 0x6f902d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f902d: mov cl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9030: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f9036: test cl, cl
        R.push(0x0); // 6f9038: push 0
        R.push(0xffffffff); // 6f903a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f903c: sete cl
        R.push(0xffffffff); // 6f903f: push -1
        R.push((R.ecx >>> 0)); // 6f9041: push ecx
        R.push(0xffffffff); // 6f9042: push -1
        R.push((R.eax >>> 0)); // 6f9044: push eax
        R.push(0x20ea); // 6f9045: push 0x20ea
        pc = 0x6f9147; continue; // 6f904a: jmp 0x6f9147
      case 0x6f904f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f904f: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9052: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f9058: test dl, dl
        R.push(0x0); // 6f905a: push 0
        R.push(0xffffffff); // 6f905c: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f905e: sete dl
        R.push(0xffffffff); // 6f9061: push -1
        R.push((R.edx >>> 0)); // 6f9063: push edx
        R.push(0xffffffff); // 6f9064: push -1
        R.push((R.eax >>> 0)); // 6f9066: push eax
        R.push(0x20e8); // 6f9067: push 0x20e8
        pc = 0x6f9147; continue; // 6f906c: jmp 0x6f9147
      case 0x6f9071:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9071: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9074: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9077: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f907d: push 0
        R.push((R.ecx >>> 0)); // 6f907f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9080: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f9083: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9084: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f9087: push ecx
        R.push((R.edx >>> 0)); // 6f9088: push edx
        R.push((R.eax >>> 0)); // 6f9089: push eax
        R.push(0x1f61); // 6f908a: push 0x1f61
        pc = 0x6f9147; continue; // 6f908f: jmp 0x6f9147
      case 0x6f9094:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9094: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9097: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f909a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f90a0: push 0
        R.push((R.ecx >>> 0)); // 6f90a2: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90a3: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f90a6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90a7: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f90aa: push ecx
        R.push((R.edx >>> 0)); // 6f90ab: push edx
        R.push((R.eax >>> 0)); // 6f90ac: push eax
        R.push(0x1f62); // 6f90ad: push 0x1f62
        pc = 0x6f9147; continue; // 6f90b2: jmp 0x6f9147
      case 0x6f90b7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90b7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90ba: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f90bd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f90c3: push 0
        R.push((R.ecx >>> 0)); // 6f90c5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90c6: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f90c9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90ca: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f90cd: push ecx
        R.push((R.edx >>> 0)); // 6f90ce: push edx
        R.push((R.eax >>> 0)); // 6f90cf: push eax
        R.push(0x2150); // 6f90d0: push 0x2150
        pc = 0x6f9147; continue; // 6f90d5: jmp 0x6f9147
      case 0x6f90d7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90d7: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90da: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f90dd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f90e3: push 0
        R.push((R.ecx >>> 0)); // 6f90e5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90e6: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f90e9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f90ea: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f90ed: push ecx
        R.push((R.edx >>> 0)); // 6f90ee: push edx
        R.push((R.eax >>> 0)); // 6f90ef: push eax
        R.push(0x1f64); // 6f90f0: push 0x1f64
        pc = 0x6f9147; continue; // 6f90f5: jmp 0x6f9147
      case 0x6f90f7:
        R.push(0x6); // 6f90f7: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f90f9: call 0x90cfc0
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6f90fe: mov dword ptr [esp + 0x54], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9102: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6f9105: fild dword ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9109: mov dl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f910c: add esp, 4
        R.st[0] = R.st[0] + R.f32(((R.edi + 0xad) | 0)); // 6f910f: fadd dword ptr [edi + 0xad]
        R.push(0x0); // 6f9115: push 0
        R.push((R.ecx >>> 0)); // 6f9117: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9118: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f911b: push edx
        R.st[0] = R.st[0] + 3.0; // 6f911c: fadd dword ptr [0x969584]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9122: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f9125: push ecx
        R.push((R.edx >>> 0)); // 6f9126: push edx
        R.fcom(R.st[0], R.f32(((R.esi + 0xad) | 0))); R.fpop(); // 6f9127: fcomp dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f912d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f912f: test ah, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9132: mov eax, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f9138: push eax
        if (R.zf) { pc = 0x6f9142; continue; } // 6f9139: je 0x6f9142
        pc = 0x6f913b; continue;
      case 0x6f913b:
        R.push(0x2164); // 6f913b: push 0x2164
        pc = 0x6f9147; continue; // 6f9140: jmp 0x6f9147
      case 0x6f9142:
        R.push(0x1f5d); // 6f9142: push 0x1f5d
        pc = 0x6f9147; continue;
      case 0x6f9147:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f9147: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f914d: call 0x6d6f70
        pc = 0x6f9152; continue;
      case 0x6f9152:
        R.ecx = ((R.edi >>> 0)) | 0; // 6f9152: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f9154: call 0x6f0630
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6f9159: mov eax, dword ptr [esp + 0x24]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6f915d: sub eax, ebx
        R.eax = (R.add((R.eax >>> 0), 0xffffff38, 32)) | 0; // 6f915f: add eax, 0xffffff38
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f9164: cmp ax, 0xc8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f9168: mov word ptr [edi + 0x19c], ax
        if (R.cLE) { pc = 0x6f917c; continue; } // 6f916f: jle 0x6f917c
        pc = 0x6f9171; continue;
      case 0x6f9171:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6f9171: mov word ptr [edi + 0x19c], 0xc8
        pc = 0x6f918b; continue; // 6f917a: jmp 0x6f918b
      case 0x6f917c:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f917c: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f918b; continue; } // 6f9180: jge 0x6f918b
        pc = 0x6f9182; continue;
      case 0x6f9182:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xff38); // 6f9182: mov word ptr [edi + 0x19c], 0xff38
        pc = 0x6f918b; continue;
      case 0x6f918b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f918b: mov al, byte ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x0); // 6f918f: mov byte ptr [esp + 0x50], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 6f9194: cmp al, 0x13
        R.ecx = (0x64) | 0; // 6f9196: mov ecx, 0x64
        if (R.zf) { pc = 0x6f91ac; continue; } // 6f919b: je 0x6f91ac
        pc = 0x6f919d; continue;
      case 0x6f919d:
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 6f919d: cmp al, 0x21
        if (R.zf) { pc = 0x6f91a5; continue; } // 6f919f: je 0x6f91a5
        pc = 0x6f91a1; continue;
      case 0x6f91a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6f91a1: cmp al, 0x2d
        if (!R.zf) { pc = 0x6f91b1; continue; } // 6f91a3: jne 0x6f91b1
        pc = 0x6f91a5; continue;
      case 0x6f91a5:
        R.ecx = (0xfa) | 0; // 6f91a5: mov ecx, 0xfa
        pc = 0x6f91b1; continue; // 6f91aa: jmp 0x6f91b1
      case 0x6f91ac:
        R.ecx = (0x190) | 0; // 6f91ac: mov ecx, 0x190
        pc = 0x6f91b1; continue;
      case 0x6f91b1:
        R.sub(R.m.u16(((R.edi + 0x19c) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6f91b1: cmp word ptr [edi + 0x19c], cx
        if (!R.cL) { pc = 0x6f9275; continue; } // 6f91b8: jge 0x6f9275
        pc = 0x6f91be; continue;
      case 0x6f91be:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f91be: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f91c4: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f91ca: cmp al, 4
        if (R.zf) { pc = 0x6f9275; continue; } // 6f91cc: je 0x6f9275
        pc = 0x6f91d2; continue;
      case 0x6f91d2:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f91d2: cmp al, 0xff
        if (R.zf) { pc = 0x6f9275; continue; } // 6f91d4: je 0x6f9275
        pc = 0x6f91da; continue;
      case 0x6f91da:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f91da: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f91dd: mov al, byte ptr [esi + 0x103]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f91e3: test dl, dl
        R.push(0x0); // 6f91e5: push 0
        R.push(0x1); // 6f91e7: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f91e9: sete dl
        R.push(0x0); // 6f91ec: push 0
        R.push((R.edx >>> 0)); // 6f91ee: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f91ef: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 6f91f5: push 1
        R.push((R.eax >>> 0)); // 6f91f7: push eax
        R.push((R.edx >>> 0)); // 6f91f8: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 6f91f9: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f91fe: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9204: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f920a: test cl, cl
        if (!R.zf) { pc = 0x6f9261; continue; } // 6f920c: jne 0x6f9261
        pc = 0x6f920e; continue;
      case 0x6f920e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f920e: mov cl, byte ptr [edi + 0x10d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9214: mov bl, byte ptr [edi + 0x10c]
        R.push(0xa); // 6f921a: push 0xa
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f921c: mov byte ptr [esp + 0x54], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9220: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x54) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9225: movsx edx, byte ptr [esp + 0x54]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f922a: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f922c: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6f922e: setg cl
        R.ebp = (0x3) | 0; // 6f9231: mov ebp, 3
        R.push(0xa); // 6f9236: push 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f9238: sub ebp, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f923a: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f923f: movsx edx, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f9242: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f9244: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6f9246: setg cl
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f9249: sub ebp, ecx
        R.push((R.ebp >>> 0)); // 6f924b: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f924c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6f9251: add esp, 0xc
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f9254: mov byte ptr [edi + 0x2b], al
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, 0x1); // 6f9257: mov byte ptr [esp + 0x50], 1
        pc = 0x6f94b2; continue; // 6f925c: jmp 0x6f94b2
      case 0x6f9261:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6f9261: test ebp, ebp
        if (R.zf) { pc = 0x6f94b2; continue; } // 6f9263: je 0x6f94b2
        pc = 0x6f9269; continue;
      case 0x6f9269:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f9269: mov ecx, esi
        R.call(0x716c90, { n: 0, thisEcx: true, calleeClean: false }); // 6f926b: call 0x716c90
        pc = 0x6f94b2; continue; // 6f9270: jmp 0x6f94b2
      case 0x6f9275:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9275: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f927b: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f9281: cmp al, 4
        if (!R.cL) { pc = 0x6f9290; continue; } // 6f9283: jge 0x6f9290
        pc = 0x6f9285; continue;
      case 0x6f9285:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f9285: cmp al, 0xff
        if (R.cLE) { pc = 0x6f9290; continue; } // 6f9287: jle 0x6f9290
        pc = 0x6f9289; continue;
      case 0x6f9289:
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x0); // 6f9289: mov byte ptr [ecx + 0x8ea9], 0
        pc = 0x6f9290; continue;
      case 0x6f9290:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9290: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9293: test al, al
        if (!R.zf) { pc = 0x6f92d6; continue; } // 6f9295: jne 0x6f92d6
        pc = 0x6f9297; continue;
      case 0x6f9297:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9297: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6f929d: cmp byte ptr [edx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6f92d6; continue; } // 6f92a4: je 0x6f92d6
        pc = 0x6f92a6; continue;
      case 0x6f92a6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f92a6: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6f92ac: cmp cl, 9
        if (!R.cL) { pc = 0x6f92c4; continue; } // 6f92af: jge 0x6f92c4
        pc = 0x6f92b1; continue;
      case 0x6f92b1:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f92b1: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6f92b4: add eax, 3
        R.push((R.eax >>> 0)); // 6f92b7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f92b8: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6f92be: push 4
        R.push((R.ecx >>> 0)); // 6f92c0: push ecx
        R.push((R.eax >>> 0)); // 6f92c1: push eax
        pc = 0x6f92f6; continue; // 6f92c2: jmp 0x6f92f6
      case 0x6f92c4:
        R.eax = (0xb) | 0; // 6f92c4: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6f92c9: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f92ca: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6f92d0: push 4
        R.push((R.ecx >>> 0)); // 6f92d2: push ecx
        R.push((R.eax >>> 0)); // 6f92d3: push eax
        pc = 0x6f92f6; continue; // 6f92d4: jmp 0x6f92f6
      case 0x6f92d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f92d6: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6f92dc: cmp cl, 3
        if (R.cLE) { pc = 0x6f92e9; continue; } // 6f92df: jle 0x6f92e9
        pc = 0x6f92e1; continue;
      case 0x6f92e1:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f92e1: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6f92e4: sub eax, 3
        pc = 0x6f92eb; continue; // 6f92e7: jmp 0x6f92eb
      case 0x6f92e9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f92e9: xor eax, eax
        pc = 0x6f92eb; continue;
      case 0x6f92eb:
        R.push((R.eax >>> 0)); // 6f92eb: push eax
        R.push(0x4); // 6f92ec: push 4
        R.push((R.ecx >>> 0)); // 6f92ee: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f92ef: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6f92f5: push ecx
        pc = 0x6f92f6; continue;
      case 0x6f92f6:
        R.ecx = ((R.edi >>> 0)) | 0; // 6f92f6: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f92f8: call 0x6f4920
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f92fd: mov edx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 6f9303: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f9308: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f930f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f9311: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f9313: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 6f9315: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f9317: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f931a: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f931c: mov al, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6f9320: cmp al, 0x15
        if (!R.zf) { pc = 0x6f93f8; continue; } // 6f9322: jne 0x6f93f8
        pc = 0x6f9328; continue;
      case 0x6f9328:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9328: mov al, byte ptr [edi + 7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f932b: test al, al
        if (R.zf) { pc = 0x6f934f; continue; } // 6f932d: je 0x6f934f
        pc = 0x6f932f; continue;
      case 0x6f932f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f932f: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f9331: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9336: mov cl, byte ptr [edi + 8]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 6f9339: mov dword ptr [esp + 0x54], ecx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6f933d: fild dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6f9341: mov dword ptr [esp + 0x54], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x54) | 0) >>> 0); // 6f9345: fidiv dword ptr [esp + 0x54]
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6f9349: fstp dword ptr [esp + 0x54]
        pc = 0x6f9357; continue; // 6f934d: jmp 0x6f9357
      case 0x6f934f:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x0); // 6f934f: mov dword ptr [esp + 0x54], 0
        pc = 0x6f9357; continue;
      case 0x6f9357:
        R.push(0x14); // 6f9357: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9359: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 6f935e: add al, 0x37
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9360: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f9363: cmp bl, al
        if (R.cLE) { pc = 0x6f94b2; continue; } // 6f9365: jle 0x6f94b2
        pc = 0x6f936b; continue;
      case 0x6f936b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f936b: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f936e: test cl, cl
        if (R.zf) { pc = 0x6f9380; continue; } // 6f9370: je 0x6f9380
        pc = 0x6f9372; continue;
      case 0x6f9372:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f9372: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9378: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x6f938c; continue; // 6f937e: jmp 0x6f938c
      case 0x6f9380:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f9380: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9386: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x6f938c; continue;
      case 0x6f938c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f938c: test al, al
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f938e: jne 0x6f94b2
        pc = 0x6f9394; continue;
      case 0x6f9394:
        R.fpush(R.f32(((R.esp + 0x54) | 0))); // 6f9394: fld dword ptr [esp + 0x54]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f9398: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f939e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f93a0: test ah, 0x41
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f93a3: jne 0x6f94b2
        pc = 0x6f93a9; continue;
      case 0x6f93a9:
        R.sub(R.m.u8(((R.edi + 0x8) | 0) >>> 0), 0x3, 8); // 6f93a9: cmp byte ptr [edi + 8], 3
        if (R.cBE) { pc = 0x6f94b2; continue; } // 6f93ad: jbe 0x6f94b2
        pc = 0x6f93b3; continue;
      case 0x6f93b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93b3: mov al, byte ptr [edi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f93b6: test al, al
        if (R.zf) { pc = 0x6f94b2; continue; } // 6f93b8: je 0x6f94b2
        pc = 0x6f93be; continue;
      case 0x6f93be:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f93be: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f94b2; continue; } // 6f93c4: jle 0x6f94b2
        pc = 0x6f93ca; continue;
      case 0x6f93ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93ca: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f93d0: test al, al
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f93d2: jne 0x6f94b2
        pc = 0x6f93d8; continue;
      case 0x6f93d8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93d8: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f93db: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f93e1: push 0
        R.push((R.edx >>> 0)); // 6f93e3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93e4: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f93e7: push edx
        R.push((R.ecx >>> 0)); // 6f93e8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93e9: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f93ec: push ecx
        R.push((R.eax >>> 0)); // 6f93ed: push eax
        R.push(0x21ce); // 6f93ee: push 0x21ce
        pc = 0x6f94a0; continue; // 6f93f3: jmp 0x6f94a0
      case 0x6f93f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f93f8: mov al, byte ptr [edi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f93fb: test al, al
        if (R.zf) { pc = 0x6f941f; continue; } // 6f93fd: je 0x6f941f
        pc = 0x6f93ff; continue;
      case 0x6f93ff:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f93ff: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f9401: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9406: mov dl, byte ptr [edi + 5]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6f9409: mov dword ptr [esp + 0x54], edx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6f940d: fild dword ptr [esp + 0x54]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6f9411: mov dword ptr [esp + 0x54], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x54) | 0) >>> 0); // 6f9415: fidiv dword ptr [esp + 0x54]
        R.m.wf32(((R.esp + 0x54) | 0) >>> 0, R.st[0]); R.fpop(); // 6f9419: fstp dword ptr [esp + 0x54]
        pc = 0x6f9427; continue; // 6f941d: jmp 0x6f9427
      case 0x6f941f:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x0); // 6f941f: mov dword ptr [esp + 0x54], 0
        pc = 0x6f9427; continue;
      case 0x6f9427:
        R.push(0x14); // 6f9427: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9429: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 6f942e: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9430: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f9433: cmp bl, al
        if (R.cLE) { pc = 0x6f94b2; continue; } // 6f9435: jle 0x6f94b2
        pc = 0x6f9437; continue;
      case 0x6f9437:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9437: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f943a: test cl, cl
        if (R.zf) { pc = 0x6f944c; continue; } // 6f943c: je 0x6f944c
        pc = 0x6f943e; continue;
      case 0x6f943e:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f943e: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9444: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x6f9458; continue; // 6f944a: jmp 0x6f9458
      case 0x6f944c:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f944c: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9452: mov al, byte ptr [edx + 0xf5f3]
        pc = 0x6f9458; continue;
      case 0x6f9458:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9458: test al, al
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f945a: jne 0x6f94b2
        pc = 0x6f945c; continue;
      case 0x6f945c:
        R.fpush(R.f32(((R.esp + 0x54) | 0))); // 6f945c: fld dword ptr [esp + 0x54]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f9460: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f9466: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f9468: test ah, 0x41
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f946b: jne 0x6f94b2
        pc = 0x6f946d; continue;
      case 0x6f946d:
        R.sub(R.m.u8(((R.edi + 0x6) | 0) >>> 0), 0x1, 8); // 6f946d: cmp byte ptr [edi + 6], 1
        if (R.cBE) { pc = 0x6f94b2; continue; } // 6f9471: jbe 0x6f94b2
        pc = 0x6f9473; continue;
      case 0x6f9473:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f9473: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f94b2; continue; } // 6f9479: jle 0x6f94b2
        pc = 0x6f947b; continue;
      case 0x6f947b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f947b: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9481: test al, al
        if (!R.zf) { pc = 0x6f94b2; continue; } // 6f9483: jne 0x6f94b2
        pc = 0x6f9485; continue;
      case 0x6f9485:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9485: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9488: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f948e: push 0
        R.push((R.edx >>> 0)); // 6f9490: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9491: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f9494: push edx
        R.push((R.ecx >>> 0)); // 6f9495: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9496: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f9499: push ecx
        R.push((R.eax >>> 0)); // 6f949a: push eax
        R.push(0x21cd); // 6f949b: push 0x21cd
        pc = 0x6f94a0; continue;
      case 0x6f94a0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f94a0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f94a6: call 0x6d6f70
        R.m.w8(((R.edi + 0xfd) | 0) >>> 0, 0x1); // 6f94ab: mov byte ptr [edi + 0xfd], 1
        pc = 0x6f94b2; continue;
      case 0x6f94b2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f94b2: mov dl, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f94b6: mov bl, byte ptr [esi + 0x2b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f94b9: add bl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f94bb: mov cl, byte ptr [esp + 0x10]
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f94bf: mov byte ptr [esi + 0x2b], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f94c2: mov bl, byte ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f94c6: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f94c8: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6f94ca: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xb0, 8)) & 0xff) << 0)) | 0; // 6f94cc: and al, 0xb0
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6f94ce: add eax, 0xc8
        R.ebp = ((R.eax >>> 0)) | 0; // 6f94d3: mov ebp, eax
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16)); // 6f94d5: add word ptr [edi + 0x35], bp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f94d9: mov ax, word ptr [edi + 0x35]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 6f94dd: cmp cl, 4
        if (R.zf) { pc = 0x6f962d; continue; } // 6f94e0: je 0x6f962d
        pc = 0x6f94e6; continue;
      case 0x6f94e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f94e6: mov cl, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f94e9: inc cl
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f94eb: mov byte ptr [edi + 5], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f94ee: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f94f4: test ecx, ecx
        if (R.zf) { pc = 0x6f9500; continue; } // 6f94f6: je 0x6f9500
        pc = 0x6f94f8; continue;
      case 0x6f94f8:
        R.push((R.edi >>> 0)); // 6f94f8: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f94f9: call 0x6c38c0
        pc = 0x6f9502; continue; // 6f94fe: jmp 0x6f9502
      case 0x6f9500:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f9500: xor eax, eax
        pc = 0x6f9502; continue;
      case 0x6f9502:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f9502: test al, 4
        if (!R.zf) { pc = 0x6f9528; continue; } // 6f9504: jne 0x6f9528
        pc = 0x6f9506; continue;
      case 0x6f9506:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f9506: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f950c: test ecx, ecx
        if (R.zf) { pc = 0x6f9518; continue; } // 6f950e: je 0x6f9518
        pc = 0x6f9510; continue;
      case 0x6f9510:
        R.push((R.edi >>> 0)); // 6f9510: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9511: call 0x6c38c0
        pc = 0x6f951a; continue; // 6f9516: jmp 0x6f951a
      case 0x6f9518:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f9518: xor eax, eax
        pc = 0x6f951a; continue;
      case 0x6f951a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6f951a: test al, 2
        if (!R.zf) { pc = 0x6f9528; continue; } // 6f951c: jne 0x6f9528
        pc = 0x6f951e; continue;
      case 0x6f951e:
        R.ecx = (((R.ebp + R.ebp) | 0)) | 0; // 6f951e: lea ecx, [ebp + ebp]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6f9522: add word ptr [edi + 0x35], cx
        pc = 0x6f952c; continue; // 6f9526: jmp 0x6f952c
      case 0x6f9528:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16)); // 6f9528: add word ptr [edi + 0x35], bp
        pc = 0x6f952c; continue;
      case 0x6f952c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f952c: mov dl, byte ptr [edi + 0x27]
        R.eax = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f952f: movsx eax, byte ptr [edi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9536: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f9538: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 6f953a: and edx, 0xb
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f953d: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f9540: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f9542: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f9543: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f9545: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f9547: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f954a: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f954d: movsx eax, byte ptr [edi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f9554: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f9557: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f9558: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f955a: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f955c: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f955f: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f9561: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f9568: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f956e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f9570: test ah, 0x41
        if (!R.zf) { pc = 0x6f9589; continue; } // 6f9573: jne 0x6f9589
        pc = 0x6f9575; continue;
      case 0x6f9575:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f9575: mov ecx, dword ptr [edi + 0x19e]
        R.push((R.edi >>> 0)); // 6f957b: push edi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f957c: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9581: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f9583: je 0x6f9753
        pc = 0x6f9589; continue;
      case 0x6f9589:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9589: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f958c: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f958e: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x6f95b4; continue; } // 6f9594: jne 0x6f95b4
        pc = 0x6f9596; continue;
      case 0x6f9596:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f9596: cmp al, 0xb
        if (!R.zf) { pc = 0x6f95a8; continue; } // 6f9598: jne 0x6f95a8
        pc = 0x6f959a; continue;
      case 0x6f959a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f959a: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f95a0: cmp al, 3
        if (R.cL) { pc = 0x6f95a8; continue; } // 6f95a2: jl 0x6f95a8
        pc = 0x6f95a4; continue;
      case 0x6f95a4:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f95a4: cmp al, 5
        if (R.cLE) { pc = 0x6f95e1; continue; } // 6f95a6: jle 0x6f95e1
        pc = 0x6f95a8; continue;
      case 0x6f95a8:
        R.push(0x0); // 6f95a8: push 0
        R.push(0x0); // 6f95aa: push 0
        R.push(0x0); // 6f95ac: push 0
        R.push(0x0); // 6f95ae: push 0
        R.push(0xb); // 6f95b0: push 0xb
        pc = 0x6f95d0; continue; // 6f95b2: jmp 0x6f95d0
      case 0x6f95b4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f95b4: test al, al
        if (!R.zf) { pc = 0x6f95c6; continue; } // 6f95b6: jne 0x6f95c6
        pc = 0x6f95b8; continue;
      case 0x6f95b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f95b8: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f95be: cmp al, 3
        if (R.cL) { pc = 0x6f95c6; continue; } // 6f95c0: jl 0x6f95c6
        pc = 0x6f95c2; continue;
      case 0x6f95c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f95c2: cmp al, 5
        if (R.cLE) { pc = 0x6f95e1; continue; } // 6f95c4: jle 0x6f95e1
        pc = 0x6f95c6; continue;
      case 0x6f95c6:
        R.push(0x0); // 6f95c6: push 0
        R.push(0x0); // 6f95c8: push 0
        R.push(0x0); // 6f95ca: push 0
        R.push(0x0); // 6f95cc: push 0
        R.push(0x0); // 6f95ce: push 0
        pc = 0x6f95d0; continue;
      case 0x6f95d0:
        R.push(0x4); // 6f95d0: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f95d2: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f95d4: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f95d9: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f95db: je 0x6f9753
        pc = 0x6f95e1; continue;
      case 0x6f95e1:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f95e1: movsx eax, byte ptr [edi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f95e5: mov cl, byte ptr [edi + 6]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x12c, 16)); // 6f95e8: add word ptr [edi + 0x35], 0x12c
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f95ee: lea eax, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f95f1: inc cl
        R.m.w8(((R.edi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f95f3: mov byte ptr [edi + 6], cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f95f6: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax + 0x46) | 0)) | 0; // 6f95f9: lea ecx, [eax + eax + 0x46]
        R.push((R.ecx >>> 0)); // 6f95fd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f95fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9603: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9606: test eax, eax
        if (!R.zf) { pc = 0x6f9753; continue; } // 6f9608: jne 0x6f9753
        pc = 0x6f960e; continue;
      case 0x6f960e:
        R.push(0x3); // 6f960e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9610: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9615: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f9618: mov ecx, edi
        R.push((R.eax >>> 0)); // 6f961a: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f961b: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9620: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f9622: je 0x6f9753
        pc = 0x6f9628; continue;
      case 0x6f9628:
        pc = 0x6f974a; continue; // 6f9628: jmp 0x6f974a
      case 0x6f962d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f962d: mov dl, byte ptr [edi + 7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9630: mov cl, byte ptr [edi + 8]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9633: inc dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9635: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 6f9637: add eax, 0x28
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, 0x7b); // 6f963a: mov word ptr [edi + 0x198], 0x7b
        R.m.w8(((R.edi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f9643: mov byte ptr [edi + 7], dl
        R.m.w8(((R.edi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f9646: mov byte ptr [edi + 8], cl
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f9649: mov word ptr [edi + 0x35], ax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f964d: mov dl, byte ptr [esi + 7]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff6, 16)); // 6f9650: add word ptr [esi + 0x35], -0xa
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9655: inc dl
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f9657: mov byte ptr [esi + 7], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f965a: mov dl, byte ptr [edi + 0x27]
        R.eax = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f965d: movsx eax, byte ptr [edi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9664: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f9666: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 6f9668: and edx, 0xb
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f966b: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f966e: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f9670: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f9671: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f9673: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f9675: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f9678: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f967b: movsx eax, byte ptr [edi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f9682: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f9685: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f9686: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f9688: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f968a: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f968d: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f968f: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f9696: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f969c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f969e: test ah, 0x41
        if (!R.zf) { pc = 0x6f96b7; continue; } // 6f96a1: jne 0x6f96b7
        pc = 0x6f96a3; continue;
      case 0x6f96a3:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f96a3: mov ecx, dword ptr [edi + 0x19e]
        R.push((R.edi >>> 0)); // 6f96a9: push edi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f96aa: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f96af: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f96b1: je 0x6f9753
        pc = 0x6f96b7; continue;
      case 0x6f96b7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f96b7: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f96ba: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f96bc: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x6f96e2; continue; } // 6f96c2: jne 0x6f96e2
        pc = 0x6f96c4; continue;
      case 0x6f96c4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f96c4: cmp al, 0xb
        if (!R.zf) { pc = 0x6f96d6; continue; } // 6f96c6: jne 0x6f96d6
        pc = 0x6f96c8; continue;
      case 0x6f96c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f96c8: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f96ce: cmp al, 3
        if (R.cL) { pc = 0x6f96d6; continue; } // 6f96d0: jl 0x6f96d6
        pc = 0x6f96d2; continue;
      case 0x6f96d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f96d2: cmp al, 5
        if (R.cLE) { pc = 0x6f970b; continue; } // 6f96d4: jle 0x6f970b
        pc = 0x6f96d6; continue;
      case 0x6f96d6:
        R.push(0x0); // 6f96d6: push 0
        R.push(0x0); // 6f96d8: push 0
        R.push(0x0); // 6f96da: push 0
        R.push(0x0); // 6f96dc: push 0
        R.push(0xb); // 6f96de: push 0xb
        pc = 0x6f96fe; continue; // 6f96e0: jmp 0x6f96fe
      case 0x6f96e2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f96e2: test al, al
        if (!R.zf) { pc = 0x6f96f4; continue; } // 6f96e4: jne 0x6f96f4
        pc = 0x6f96e6; continue;
      case 0x6f96e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f96e6: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f96ec: cmp al, 3
        if (R.cL) { pc = 0x6f96f4; continue; } // 6f96ee: jl 0x6f96f4
        pc = 0x6f96f0; continue;
      case 0x6f96f0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f96f0: cmp al, 5
        if (R.cLE) { pc = 0x6f970b; continue; } // 6f96f2: jle 0x6f970b
        pc = 0x6f96f4; continue;
      case 0x6f96f4:
        R.push(0x0); // 6f96f4: push 0
        R.push(0x0); // 6f96f6: push 0
        R.push(0x0); // 6f96f8: push 0
        R.push(0x0); // 6f96fa: push 0
        R.push(0x0); // 6f96fc: push 0
        pc = 0x6f96fe; continue;
      case 0x6f96fe:
        R.push(0x4); // 6f96fe: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f9700: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f9702: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9707: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f9709: je 0x6f9753
        pc = 0x6f970b; continue;
      case 0x6f970b:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f970b: movsx eax, byte ptr [edi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f970f: mov cl, byte ptr [edi + 9]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x12c, 16)); // 6f9712: add word ptr [edi + 0x35], 0x12c
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f9718: lea eax, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f971b: inc cl
        R.m.w8(((R.edi + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f971d: mov byte ptr [edi + 9], cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f9720: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax + 0x46) | 0)) | 0; // 6f9723: lea ecx, [eax + eax + 0x46]
        R.push((R.ecx >>> 0)); // 6f9727: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9728: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f972d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9730: test eax, eax
        if (!R.zf) { pc = 0x6f9753; continue; } // 6f9732: jne 0x6f9753
        pc = 0x6f9734; continue;
      case 0x6f9734:
        R.push(0x2); // 6f9734: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9736: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f973b: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f973e: mov ecx, edi
        R.push((R.eax >>> 0)); // 6f9740: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9741: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9746: test al, al
        if (R.zf) { pc = 0x6f9753; continue; } // 6f9748: je 0x6f9753
        pc = 0x6f974a; continue;
      case 0x6f974a:
        R.push(0x0); // 6f974a: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f974c: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f974e: call 0x6eecb0
        pc = 0x6f9753; continue;
      case 0x6f9753:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f9753: test bl, bl
        if (R.zf) { pc = 0x6f9dad; continue; } // 6f9755: je 0x6f9dad
        pc = 0x6f975b; continue;
      case 0x6f975b:
        R.push(0x7); // 6f975b: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f975d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9762: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9765: test eax, eax
        if (!R.zf) { pc = 0x6f9dad; continue; } // 6f9767: jne 0x6f9dad
        pc = 0x6f976d; continue;
      case 0x6f976d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f976d: mov dl, byte ptr [edi + 0x27]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9770: mov esi, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f9776: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9777: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6f977a: mov ecx, dword ptr [esi + 0x8f7a]
        R.push(0xffffffff); // 6f9780: push -1
        R.push(0xffffffff); // 6f9782: push -1
        R.push((R.edx >>> 0)); // 6f9784: push edx
        R.push((R.eax >>> 0)); // 6f9785: push eax
        R.push((R.esi >>> 0)); // 6f9786: push esi
        R.push(0x1f41); // 6f9787: push 0x1f41
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f978c: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6f9791: pop edi
        R.esi = (R.pop()) | 0; // 6f9792: pop esi
        R.ebp = (R.pop()) | 0; // 6f9793: pop ebp
        R.ebx = (R.pop()) | 0; // 6f9794: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6f9795: add esp, 0x3c
        return R.ret(3); // 6f9798: ret 0xc
      case 0x6f979b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f979b: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f979d: call 0x6f0630
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6f97a2: mov ebx, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f97a6: mov cx, word ptr [esp + 0x38]
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f97ab: movsx edx, bx
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x4, 16)); // 6f97ae: add word ptr [esi + 0x35], 4
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f97b3: mov ebp, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 6f97b9: mov dword ptr [esp + 0x54], edx
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6f97bd: mov word ptr [esi + 0x198], cx
        R.fpush(R.m.s32(((R.esp + 0x54) | 0) >>> 0)); // 6f97c4: fild dword ptr [esp + 0x54]
        R.st[0] = R.st[0] * -0.18181818181818182; // 6f97c8: fmul qword ptr [0x96d7a0]
        R.ftol(); // 6f97ce: call 0x945640
        R.ecx = (R.m.u32(((R.ebp + 0x4782) | 0) >>> 0)) | 0; // 6f97d3: mov ecx, dword ptr [ebp + 0x4782]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f97d9: sub ecx, eax
        R.m.w32(((R.ebp + 0x4782) | 0) >>> 0, (R.ecx >>> 0)); // 6f97db: mov dword ptr [ebp + 0x4782], ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f97e1: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.ecx + 0x4786) | 0) >>> 0)) | 0; // 6f97e7: mov edx, dword ptr [ecx + 0x4786]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f97ed: sub edx, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f97ef: test edi, edi
        R.m.w32(((R.ecx + 0x4786) | 0) >>> 0, (R.edx >>> 0)); // 6f97f1: mov dword ptr [ecx + 0x4786], edx
        if (R.zf) { pc = 0x6f9805; continue; } // 6f97f7: je 0x6f9805
        pc = 0x6f97f9; continue;
      case 0x6f97f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f97f9: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f97fd: mov cl, byte ptr [edi + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9800: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f9802: mov byte ptr [edi + 0x2b], cl
        pc = 0x6f9805; continue;
      case 0x6f9805:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9805: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f9809: cmp al, 4
        if (!R.zf) { pc = 0x6f9ac5; continue; } // 6f980b: jne 0x6f9ac5
        pc = 0x6f9811; continue;
      case 0x6f9811:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f9811: test edi, edi
        if (R.zf) { pc = 0x6f9a81; continue; } // 6f9813: je 0x6f9a81
        pc = 0x6f9819; continue;
      case 0x6f9819:
        R.ebp = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f9819: mov ebp, dword ptr [esi + 0x6d]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6f981c: test ebp, ebp
        if (R.zf) { pc = 0x6f98cc; continue; } // 6f981e: je 0x6f98cc
        pc = 0x6f9824; continue;
      case 0x6f9824:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f9824: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9827: test eax, eax
        if (R.zf) { pc = 0x6f986b; continue; } // 6f9829: je 0x6f986b
        pc = 0x6f982b; continue;
      case 0x6f982b:
        R.push(0x3); // 6f982b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f982d: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9832: movsx ecx, byte ptr [ebp + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9836: add esp, 4
        R.edx = (((R.eax + R.ecx + 0x3) | 0)) | 0; // 6f9839: lea edx, [eax + ecx + 3]
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f983d: mov eax, dword ptr [edi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9840: movsx ecx, byte ptr [eax + 0x2e]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6f9844: cmp edx, ecx
        if (!R.cL) { pc = 0x6f986b; continue; } // 6f9846: jge 0x6f986b
        pc = 0x6f9848; continue;
      case 0x6f9848:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9848: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f984b: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f984e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9854: push 0
        R.push((R.edx >>> 0)); // 6f9856: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9857: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f985a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f985b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f985e: push edx
        R.push((R.ecx >>> 0)); // 6f985f: push ecx
        R.push((R.eax >>> 0)); // 6f9860: push eax
        R.push(0x2164); // 6f9861: push 0x2164
        pc = 0x6f992e; continue; // 6f9866: jmp 0x6f992e
      case 0x6f986b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6f986b: test ebp, ebp
        if (R.zf) { pc = 0x6f98cc; continue; } // 6f986d: je 0x6f98cc
        pc = 0x6f986f; continue;
      case 0x6f986f:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f986f: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9872: test eax, eax
        if (R.zf) { pc = 0x6f98cc; continue; } // 6f9874: je 0x6f98cc
        pc = 0x6f9876; continue;
      case 0x6f9876:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f9876: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f987c: test ecx, ecx
        if (R.zf) { pc = 0x6f988c; continue; } // 6f987e: je 0x6f988c
        pc = 0x6f9880; continue;
      case 0x6f9880:
        R.push((R.edi >>> 0)); // 6f9880: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9881: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f9886: cmp ax, 1
        if (R.zf) { pc = 0x6f98cc; continue; } // 6f988a: je 0x6f98cc
        pc = 0x6f988c; continue;
      case 0x6f988c:
        R.push(0x3); // 6f988c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f988e: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f9893: mov edx, dword ptr [edi + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9896: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9899: movsx ecx, byte ptr [edx + 0x2e]
        R.edx = (((R.eax + R.ecx + 0x5) | 0)) | 0; // 6f989d: lea edx, [eax + ecx + 5]
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6f98a1: mov eax, dword ptr [esi + 0x6d]
        R.ecx = (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f98a4: movsx ecx, byte ptr [eax + 0x2e]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6f98a8: cmp ecx, edx
        if (R.cLE) { pc = 0x6f98cc; continue; } // 6f98aa: jle 0x6f98cc
        pc = 0x6f98ac; continue;
      case 0x6f98ac:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98ac: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98af: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f98b2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f98b8: push 0
        R.push((R.edx >>> 0)); // 6f98ba: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98bb: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f98be: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98bf: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f98c2: push edx
        R.push((R.ecx >>> 0)); // 6f98c3: push ecx
        R.push((R.eax >>> 0)); // 6f98c4: push eax
        R.push(0x21cb); // 6f98c5: push 0x21cb
        pc = 0x6f992e; continue; // 6f98ca: jmp 0x6f992e
      case 0x6f98cc:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f98cc: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f98d2: test ecx, ecx
        if (R.zf) { pc = 0x6f9910; continue; } // 6f98d4: je 0x6f9910
        pc = 0x6f98d6; continue;
      case 0x6f98d6:
        R.push((R.edi >>> 0)); // 6f98d6: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f98d7: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f98dc: cmp ax, 1
        if (!R.zf) { pc = 0x6f9910; continue; } // 6f98e0: jne 0x6f9910
        pc = 0x6f98e2; continue;
      case 0x6f98e2:
        R.push(0x5); // 6f98e2: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f98e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f98e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f98ec: test eax, eax
        if (R.zf) { pc = 0x6f9910; continue; } // 6f98ee: je 0x6f9910
        pc = 0x6f98f0; continue;
      case 0x6f98f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98f0: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98f3: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f98f6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f98fc: push 0
        R.push((R.edx >>> 0)); // 6f98fe: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f98ff: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f9902: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9903: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f9906: push edx
        R.push((R.ecx >>> 0)); // 6f9907: push ecx
        R.push((R.eax >>> 0)); // 6f9908: push eax
        R.push(0x214f); // 6f9909: push 0x214f
        pc = 0x6f992e; continue; // 6f990e: jmp 0x6f992e
      case 0x6f9910:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9910: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9913: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9916: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f991c: push 0
        R.push((R.edx >>> 0)); // 6f991e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f991f: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f9922: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9923: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f9926: push edx
        R.push((R.ecx >>> 0)); // 6f9927: push ecx
        R.push((R.eax >>> 0)); // 6f9928: push eax
        R.push(0x1f5d); // 6f9929: push 0x1f5d
        pc = 0x6f992e; continue;
      case 0x6f992e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f992e: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f9934: call 0x6d6f70
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x7b); // 6f9939: mov word ptr [esi + 0x198], 0x7b
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9942: mov cl, byte ptr [edi + 7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9945: inc cl
        R.m.w8(((R.edi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f9947: mov byte ptr [edi + 7], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f994a: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f9950: test ecx, ecx
        if (R.zf) { pc = 0x6f995c; continue; } // 6f9952: je 0x6f995c
        pc = 0x6f9954; continue;
      case 0x6f9954:
        R.push((R.edi >>> 0)); // 6f9954: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9955: call 0x6c38c0
        pc = 0x6f995e; continue; // 6f995a: jmp 0x6f995e
      case 0x6f995c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f995c: xor eax, eax
        pc = 0x6f995e; continue;
      case 0x6f995e:
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 6f995e: dec ax
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6f9960: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6f9963: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x24e, 32)) | 0; // 6f9965: and eax, 0x24e
        R.eax = (R.add((R.eax >>> 0), 0xfffffda8, 32)) | 0; // 6f996a: add eax, 0xfffffda8
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6f996f: add word ptr [edi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9973: mov al, byte ptr [esi + 7]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9976: mov dl, byte ptr [esi + 8]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x28, 16)); // 6f9979: add word ptr [esi + 0x35], 0x28
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f997e: inc al
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9980: inc dl
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f9982: mov byte ptr [esi + 7], al
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f9985: mov byte ptr [esi + 8], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9988: mov dl, byte ptr [edi + 0x27]
        R.eax = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f998b: movsx eax, byte ptr [edi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f9992: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f9994: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 6f9996: and edx, 0xb
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f9999: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f999c: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f999e: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f999f: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f99a1: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f99a3: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f99a6: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f99a9: movsx eax, byte ptr [edi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f99b0: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f99b3: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f99b4: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f99b6: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f99b8: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f99bb: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f99bd: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f99c4: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f99ca: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f99cc: test ah, 0x41
        if (!R.zf) { pc = 0x6f99e5; continue; } // 6f99cf: jne 0x6f99e5
        pc = 0x6f99d1; continue;
      case 0x6f99d1:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f99d1: mov ecx, dword ptr [edi + 0x19e]
        R.push((R.edi >>> 0)); // 6f99d7: push edi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f99d8: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f99dd: test al, al
        if (R.zf) { pc = 0x6f9a81; continue; } // 6f99df: je 0x6f9a81
        pc = 0x6f99e5; continue;
      case 0x6f99e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f99e5: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f99e8: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f99ea: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x6f9a10; continue; } // 6f99f0: jne 0x6f9a10
        pc = 0x6f99f2; continue;
      case 0x6f99f2:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f99f2: cmp al, 0xb
        if (!R.zf) { pc = 0x6f9a04; continue; } // 6f99f4: jne 0x6f9a04
        pc = 0x6f99f6; continue;
      case 0x6f99f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f99f6: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f99fc: cmp al, 3
        if (R.cL) { pc = 0x6f9a04; continue; } // 6f99fe: jl 0x6f9a04
        pc = 0x6f9a00; continue;
      case 0x6f9a00:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f9a00: cmp al, 5
        if (R.cLE) { pc = 0x6f9a39; continue; } // 6f9a02: jle 0x6f9a39
        pc = 0x6f9a04; continue;
      case 0x6f9a04:
        R.push(0x0); // 6f9a04: push 0
        R.push(0x0); // 6f9a06: push 0
        R.push(0x0); // 6f9a08: push 0
        R.push(0x0); // 6f9a0a: push 0
        R.push(0xb); // 6f9a0c: push 0xb
        pc = 0x6f9a2c; continue; // 6f9a0e: jmp 0x6f9a2c
      case 0x6f9a10:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9a10: test al, al
        if (!R.zf) { pc = 0x6f9a22; continue; } // 6f9a12: jne 0x6f9a22
        pc = 0x6f9a14; continue;
      case 0x6f9a14:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9a14: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f9a1a: cmp al, 3
        if (R.cL) { pc = 0x6f9a22; continue; } // 6f9a1c: jl 0x6f9a22
        pc = 0x6f9a1e; continue;
      case 0x6f9a1e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f9a1e: cmp al, 5
        if (R.cLE) { pc = 0x6f9a39; continue; } // 6f9a20: jle 0x6f9a39
        pc = 0x6f9a22; continue;
      case 0x6f9a22:
        R.push(0x0); // 6f9a22: push 0
        R.push(0x0); // 6f9a24: push 0
        R.push(0x0); // 6f9a26: push 0
        R.push(0x0); // 6f9a28: push 0
        R.push(0x0); // 6f9a2a: push 0
        pc = 0x6f9a2c; continue;
      case 0x6f9a2c:
        R.push(0x4); // 6f9a2c: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f9a2e: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 6f9a30: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9a35: test al, al
        if (R.zf) { pc = 0x6f9a81; continue; } // 6f9a37: je 0x6f9a81
        pc = 0x6f9a39; continue;
      case 0x6f9a39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9a39: mov cl, byte ptr [esi + 9]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x12c, 16)); // 6f9a3c: add word ptr [esi + 0x35], 0x12c
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f9a42: inc cl
        R.m.w8(((R.esi + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f9a44: mov byte ptr [esi + 9], cl
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9a47: movsx eax, byte ptr [edi + 0x17]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f9a4b: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f9a4e: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax + 0x46) | 0)) | 0; // 6f9a51: lea ecx, [eax + eax + 0x46]
        R.push((R.ecx >>> 0)); // 6f9a55: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9a56: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9a5b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9a5e: test eax, eax
        if (!R.zf) { pc = 0x6f9a81; continue; } // 6f9a60: jne 0x6f9a81
        pc = 0x6f9a62; continue;
      case 0x6f9a62:
        R.push(0x2); // 6f9a62: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9a64: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9a69: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f9a6c: mov ecx, edi
        R.push((R.eax >>> 0)); // 6f9a6e: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9a6f: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9a74: test al, al
        if (R.zf) { pc = 0x6f9a81; continue; } // 6f9a76: je 0x6f9a81
        pc = 0x6f9a78; continue;
      case 0x6f9a78:
        R.push(0x0); // 6f9a78: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f9a7a: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f9a7c: call 0x6eecb0
        pc = 0x6f9a81; continue;
      case 0x6f9a81:
        R.ebx = (R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32)) | 0; // 6f9a81: sub ebx, dword ptr [esp + 0x24]
        R.ebx = (R.sub((R.ebx >>> 0), 0xc8, 32)) | 0; // 6f9a85: sub ebx, 0xc8
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16)); // 6f9a8b: add word ptr [esi + 0x19c], bx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f9a92: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f9a99: cmp ax, 0xc8
        if (R.cLE) { pc = 0x6f9aad; continue; } // 6f9a9d: jle 0x6f9aad
        pc = 0x6f9a9f; continue;
      case 0x6f9a9f:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6f9a9f: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x6f9cc9; continue; // 6f9aa8: jmp 0x6f9cc9
      case 0x6f9aad:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f9aad: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f9cc9; continue; } // 6f9ab1: jge 0x6f9cc9
        pc = 0x6f9ab7; continue;
      case 0x6f9ab7:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 6f9ab7: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x6f9cc9; continue; // 6f9ac0: jmp 0x6f9cc9
      case 0x6f9ac5:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6f9ac5: mov ecx, dword ptr [esp + 0x40]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f9ac9: test ecx, ecx
        if (R.zf) { pc = 0x6f9af7; continue; } // 6f9acb: je 0x6f9af7
        pc = 0x6f9acd; continue;
      case 0x6f9acd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9acd: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9ad0: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9ad3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9ad9: push 0
        R.push(0xffffffff); // 6f9adb: push -1
        R.push(0xffffffff); // 6f9add: push -1
        R.push((R.edx >>> 0)); // 6f9adf: push edx
        R.push((R.ecx >>> 0)); // 6f9ae0: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f9ae1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f9ae7: push eax
        R.push(0x216e); // 6f9ae8: push 0x216e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f9aed: call 0x6d6f70
        pc = 0x6f9c70; continue; // 6f9af2: jmp 0x6f9c70
      case 0x6f9af7:
        R.sub(R.m.u32(((R.esp + 0x48) | 0) >>> 0), (R.esi >>> 0), 32); // 6f9af7: cmp dword ptr [esp + 0x48], esi
        if (!R.zf) { pc = 0x6f9c38; continue; } // 6f9afb: jne 0x6f9c38
        pc = 0x6f9b01; continue;
      case 0x6f9b01:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f9b01: cmp al, 2
        if (!R.cL) { pc = 0x6f9c38; continue; } // 6f9b03: jge 0x6f9c38
        pc = 0x6f9b09; continue;
      case 0x6f9b09:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b09: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f9b0f: test cl, cl
        if (R.zf) { pc = 0x6f9b18; continue; } // 6f9b11: je 0x6f9b18
        pc = 0x6f9b13; continue;
      case 0x6f9b13:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6f9b13: cmp cl, 0xb
        if (!R.zf) { pc = 0x6f9b34; continue; } // 6f9b16: jne 0x6f9b34
        pc = 0x6f9b18; continue;
      case 0x6f9b18:
        R.edx = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9b18: movsx edx, byte ptr [esi + 0x102]
        R.eax = (0x4) | 0; // 6f9b1f: mov eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f9b24: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6f9b26: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f9b27: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f9b29: sub eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 6f9b2b: cmp eax, 1
        if (!R.cLE) { pc = 0x6f9c38; continue; } // 6f9b2e: jg 0x6f9c38
        pc = 0x6f9b34; continue;
      case 0x6f9b34:
        R.sub(R.m.u16(((R.esp + 0x50) | 0) >>> 0), 0xfe0c, 16); // 6f9b34: cmp word ptr [esp + 0x50], 0xfe0c
        if (!R.cL) { pc = 0x6f9b5c; continue; } // 6f9b3b: jge 0x6f9b5c
        pc = 0x6f9b3d; continue;
      case 0x6f9b3d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b3d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b40: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9b43: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9b49: push 0
        R.push(0xffffffff); // 6f9b4b: push -1
        R.push(0xffffffff); // 6f9b4d: push -1
        R.push((R.ecx >>> 0)); // 6f9b4f: push ecx
        R.push((R.edx >>> 0)); // 6f9b50: push edx
        R.push((R.eax >>> 0)); // 6f9b51: push eax
        R.push(0x21cc); // 6f9b52: push 0x21cc
        pc = 0x6f9bfc; continue; // 6f9b57: jmp 0x6f9bfc
      case 0x6f9b5c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b5c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9b5f: test al, al
        if (!R.zf) { pc = 0x6f9b68; continue; } // 6f9b61: jne 0x6f9b68
        pc = 0x6f9b63; continue;
      case 0x6f9b63:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6f9b63: cmp cl, 3
        if (R.cL) { pc = 0x6f9b71; continue; } // 6f9b66: jl 0x6f9b71
        pc = 0x6f9b68; continue;
      case 0x6f9b68:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f9b68: cmp al, 1
        if (!R.zf) { pc = 0x6f9b9b; continue; } // 6f9b6a: jne 0x6f9b9b
        pc = 0x6f9b6c; continue;
      case 0x6f9b6c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 6f9b6c: cmp cl, 8
        if (R.cLE) { pc = 0x6f9b9b; continue; } // 6f9b6f: jle 0x6f9b9b
        pc = 0x6f9b71; continue;
      case 0x6f9b71:
        R.push(0x2); // 6f9b71: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9b73: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9b78: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9b7b: test eax, eax
        if (R.zf) { pc = 0x6f9b9b; continue; } // 6f9b7d: je 0x6f9b9b
        pc = 0x6f9b7f; continue;
      case 0x6f9b7f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b7f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b82: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9b85: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9b8b: push 0
        R.push(0xffffffff); // 6f9b8d: push -1
        R.push(0xffffffff); // 6f9b8f: push -1
        R.push((R.ecx >>> 0)); // 6f9b91: push ecx
        R.push((R.edx >>> 0)); // 6f9b92: push edx
        R.push((R.eax >>> 0)); // 6f9b93: push eax
        R.push(0x21db); // 6f9b94: push 0x21db
        pc = 0x6f9bfc; continue; // 6f9b99: jmp 0x6f9bfc
      case 0x6f9b9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9b9b: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f9b9e: cmp al, 1
        if (!R.zf) { pc = 0x6f9bab; continue; } // 6f9ba0: jne 0x6f9bab
        pc = 0x6f9ba2; continue;
      case 0x6f9ba2:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f9ba2: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f9bb8; continue; } // 6f9ba9: jge 0x6f9bb8
        pc = 0x6f9bab; continue;
      case 0x6f9bab:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9bab: test al, al
        if (!R.zf) { pc = 0x6f9be2; continue; } // 6f9bad: jne 0x6f9be2
        pc = 0x6f9baf; continue;
      case 0x6f9baf:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f9baf: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f9be2; continue; } // 6f9bb6: jge 0x6f9be2
        pc = 0x6f9bb8; continue;
      case 0x6f9bb8:
        R.push(0x2); // 6f9bb8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9bba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9bbf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f9bc2: test eax, eax
        if (R.zf) { pc = 0x6f9be2; continue; } // 6f9bc4: je 0x6f9be2
        pc = 0x6f9bc6; continue;
      case 0x6f9bc6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9bc6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9bc9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9bcc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9bd2: push 0
        R.push(0xffffffff); // 6f9bd4: push -1
        R.push(0xffffffff); // 6f9bd6: push -1
        R.push((R.ecx >>> 0)); // 6f9bd8: push ecx
        R.push((R.edx >>> 0)); // 6f9bd9: push edx
        R.push((R.eax >>> 0)); // 6f9bda: push eax
        R.push(0x21dc); // 6f9bdb: push 0x21dc
        pc = 0x6f9bfc; continue; // 6f9be0: jmp 0x6f9bfc
      case 0x6f9be2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9be2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9be5: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9be8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f9bee: push 0
        R.push(0xffffffff); // 6f9bf0: push -1
        R.push(0xffffffff); // 6f9bf2: push -1
        R.push((R.ecx >>> 0)); // 6f9bf4: push ecx
        R.push((R.edx >>> 0)); // 6f9bf5: push edx
        R.push((R.eax >>> 0)); // 6f9bf6: push eax
        R.push(0x1f47); // 6f9bf7: push 0x1f47
        pc = 0x6f9bfc; continue;
      case 0x6f9bfc:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f9bfc: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f9c02: call 0x6d6f70
        R.ebx = (R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32)) | 0; // 6f9c07: sub ebx, dword ptr [esp + 0x24]
        R.ebx = (R.sub((R.ebx >>> 0), 0xc8, 32)) | 0; // 6f9c0b: sub ebx, 0xc8
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16)); // 6f9c11: add word ptr [esi + 0x19c], bx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f9c18: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f9c1f: cmp ax, 0xc8
        if (R.cLE) { pc = 0x6f9c30; continue; } // 6f9c23: jle 0x6f9c30
        pc = 0x6f9c25; continue;
      case 0x6f9c25:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6f9c25: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x6f9c70; continue; // 6f9c2e: jmp 0x6f9c70
      case 0x6f9c30:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f9c30: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f9c70; continue; } // 6f9c34: jge 0x6f9c70
        pc = 0x6f9c36; continue;
      case 0x6f9c36:
        pc = 0x6f9c67; continue; // 6f9c36: jmp 0x6f9c67
      case 0x6f9c38:
        R.ebx = (R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32)) | 0; // 6f9c38: sub ebx, dword ptr [esp + 0x24]
        R.ebx = (R.sub((R.ebx >>> 0), 0xc8, 32)) | 0; // 6f9c3c: sub ebx, 0xc8
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16)); // 6f9c42: add word ptr [esi + 0x19c], bx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f9c49: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f9c50: cmp ax, 0xc8
        if (R.cLE) { pc = 0x6f9c61; continue; } // 6f9c54: jle 0x6f9c61
        pc = 0x6f9c56; continue;
      case 0x6f9c56:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6f9c56: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x6f9c70; continue; // 6f9c5f: jmp 0x6f9c70
      case 0x6f9c61:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f9c61: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f9c70; continue; } // 6f9c65: jge 0x6f9c70
        pc = 0x6f9c67; continue;
      case 0x6f9c67:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 6f9c67: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x6f9c70; continue;
      case 0x6f9c70:
        R.eax = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f9c70: movsx eax, word ptr [esi + 0x19c]
        R.push((R.eax >>> 0)); // 6f9c77: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9c78: call 0x90cfc0
        R.push(0xc8); // 6f9c7d: push 0xc8
        R.edi = ((R.eax >>> 0)) | 0; // 6f9c82: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9c84: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f9c89: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6f9c8c: cmp edi, eax
        if (R.cL) { pc = 0x6f9cd0; continue; } // 6f9c8e: jl 0x6f9cd0
        pc = 0x6f9c90; continue;
      case 0x6f9c90:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x4, 8); // 6f9c90: cmp byte ptr [esp + 0x10], 4
        if (!R.cL) { pc = 0x6f9cc9; continue; } // 6f9c95: jge 0x6f9cc9
        pc = 0x6f9c97; continue;
      case 0x6f9c97:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9c97: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x1a7) | 0) >>> 0, 0x1); // 6f9c9d: mov byte ptr [ecx + 0x1a7], 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9ca4: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (0x64) | 0; // 6f9caa: mov ecx, 0x64
        R.edi = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f9caf: mov edi, dword ptr [eax + 0x4782]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f9cb5: add edi, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edi >>> 0)); // 6f9cb7: mov dword ptr [eax + 0x4782], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9cbd: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4786) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6f9cc3: add dword ptr [eax + 0x4786], ecx
        pc = 0x6f9cc9; continue;
      case 0x6f9cc9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f9cc9: mov ecx, esi
        R.call(0x7103e0, { n: 0, thisEcx: true, calleeClean: false }); // 6f9ccb: call 0x7103e0
        pc = 0x6f9cd0; continue;
      case 0x6f9cd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9cd0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9cd3: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9cd5: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f9cf9; continue; } // 6f9cdb: jne 0x6f9cf9
        pc = 0x6f9cdd; continue;
      case 0x6f9cdd:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f9cdd: cmp al, 2
        if (R.cL) { pc = 0x6f9d13; continue; } // 6f9cdf: jl 0x6f9d13
        pc = 0x6f9ce1; continue;
      case 0x6f9ce1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f9ce1: cmp al, 6
        if (!R.cLE) { pc = 0x6f9d13; continue; } // 6f9ce3: jg 0x6f9d13
        pc = 0x6f9ce5; continue;
      case 0x6f9ce5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9ce5: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f9ceb: cmp al, 0xa
        if (R.cL) { pc = 0x6f9d13; continue; } // 6f9ced: jl 0x6f9d13
        pc = 0x6f9cef; continue;
      case 0x6f9cef:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f9cef: cmp al, 0xb
        if (R.cLE) { pc = 0x6f9dad; continue; } // 6f9cf1: jle 0x6f9dad
        pc = 0x6f9cf7; continue;
      case 0x6f9cf7:
        pc = 0x6f9d13; continue; // 6f9cf7: jmp 0x6f9d13
      case 0x6f9cf9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f9cf9: cmp al, 2
        if (R.cL) { pc = 0x6f9d13; continue; } // 6f9cfb: jl 0x6f9d13
        pc = 0x6f9cfd; continue;
      case 0x6f9cfd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f9cfd: cmp al, 6
        if (!R.cLE) { pc = 0x6f9d13; continue; } // 6f9cff: jg 0x6f9d13
        pc = 0x6f9d01; continue;
      case 0x6f9d01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9d01: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f9d07: test al, al
        if (R.cL) { pc = 0x6f9d13; continue; } // 6f9d09: jl 0x6f9d13
        pc = 0x6f9d0b; continue;
      case 0x6f9d0b:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f9d0b: cmp al, 1
        if (R.cLE) { pc = 0x6f9dad; continue; } // 6f9d0d: jle 0x6f9dad
        pc = 0x6f9d13; continue;
      case 0x6f9d13:
        R.edx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f9d13: movsx edx, word ptr [esi + 0x31]
        R.push((R.edx >>> 0)); // 6f9d17: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f9d18: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f9d1d: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f9d20: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f9dad; continue; } // 6f9d23: jge 0x6f9dad
        pc = 0x6f9d29; continue;
      case 0x6f9d29:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6f9d29: fld dword ptr [esi + 0x1a2]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6f9d2f: fmul dword ptr [0x96d3b8]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f9d35: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 6f9d38: mov edx, 0x19
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f9d3d: fst dword ptr [esi + 0x1a2]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f9d43: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f9d47: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f9d49: shl edx, 1
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 6f9d4b: mov dword ptr [esp + 0x50], edx
        R.fpush(R.m.s32(((R.esp + 0x50) | 0) >>> 0)); // 6f9d4f: fild dword ptr [esp + 0x50]
        R.m.wf32(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6f9d53: fstp dword ptr [esp + 0x50]
        R.fcom(R.st[0], R.f32(((R.esp + 0x50) | 0))); // 6f9d57: fcom dword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f9d5b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f9d5d: test ah, 0x41
        if (R.zf) { pc = 0x6f9d68; continue; } // 6f9d60: je 0x6f9d68
        pc = 0x6f9d62; continue;
      case 0x6f9d62:
        R.fpop(); // 6f9d62: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x50) | 0))); // 6f9d64: fld dword ptr [esp + 0x50]
        pc = 0x6f9d68; continue;
      case 0x6f9d68:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f9d68: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 6f9d6e: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f9d74: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f9d76: test ah, 0x41
        if (!R.zf) { pc = 0x6f9d85; continue; } // 6f9d79: jne 0x6f9d85
        pc = 0x6f9d7b; continue;
      case 0x6f9d7b:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 6f9d7b: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x6f9d85; continue;
      case 0x6f9d85:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f9d85: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f9d88: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f9d8e: test bl, bl
        R.push(0x0); // 6f9d90: push 0
        R.push(0xffffffff); // 6f9d92: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f9d94: sete cl
        R.push(0xffffffff); // 6f9d97: push -1
        R.push((R.ecx >>> 0)); // 6f9d99: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f9d9a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f9da0: push -1
        R.push((R.eax >>> 0)); // 6f9da2: push eax
        R.push(0x211d); // 6f9da3: push 0x211d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f9da8: call 0x6d6f70
        pc = 0x6f9dad; continue;
      case 0x6f9dad:
        R.edi = (R.pop()) | 0; // 6f9dad: pop edi
        R.esi = (R.pop()) | 0; // 6f9dae: pop esi
        R.ebp = (R.pop()) | 0; // 6f9daf: pop ebp
        R.ebx = (R.pop()) | 0; // 6f9db0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6f9db1: add esp, 0x3c
        return R.ret(3); // 6f9db4: ret 0xc
      default: throw new Error(`f_6f6c00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
