// 0x6f09f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 5e8290=9, 600a50=5, 68d0d0=2tc, 6bb8d0=2tc, 6bb9a0=9tc, 6bce20=3tc, 6c38c0=1tc, 6c38f0=1tc, 6c3950=4tcf, 6c87e0=9tc, 6cb650=1c, 6cb910=1c, 6cb930=2c, 6cd490=1tc, 6cd5f0=1tc, 6cd770=7tc, 6cda20=2tc, 6ceb90=3tc, 6cfc60=7tc, 6cfcd0=8tc, 6cfe10=5tc, 6d6f70=7tc, 6eecb0=1tc, 6f0630=0t, 6f09b0=2tcf, 6f4920=4tc, 6f56c0=2tc, 6fa140=2tc, 70d430=1tc, 714d40=0t, 716c90=0t, 716e10=1tc, 7172d0=1tc, 7c1e30=4tcf, 90d130=0, 944c9f=0, 944cff=8t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_6f42d4_1u = [0x0, 0x0, 0x3, 0x3, 0x3, 0x3, 0x3, 0x1, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x3, 0x2, 0x75, 0x15, 0x6f, 0x0, 0xd5, 0x15, 0x6f, 0x0, 0xc, 0x15, 0x6f, 0x0, 0x95, 0x15, 0x6f, 0x0, 0x2f, 0x15, 0x6f, 0x0, 0x52, 0x15, 0x6f, 0x0, 0xa3, 0x14, 0x6f, 0x0, 0xc6, 0x14, 0x6f, 0x0, 0xe9, 0x14, 0x6f, 0x0, 0x80, 0x14, 0x6f, 0x0, 0xb5, 0x15, 0x6f, 0x0, 0xf5, 0x15, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x47, 0x16, 0x6f, 0x0, 0x40, 0x16, 0x6f, 0x0, 0x4e, 0x16, 0x6f, 0x0, 0x39, 0x16, 0x6f, 0x0, 0x7c, 0x1f, 0x6f, 0x0, 0x10, 0x22, 0x6f, 0x0, 0x30, 0x22, 0x6f, 0x0, 0xf0, 0x21, 0x6f, 0x0, 0x50, 0x22, 0x6f, 0x0, 0x79, 0x22, 0x6f, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x4, 0x4, 0x2, 0x1, 0x8d, 0x49, 0x0, 0xce, 0x20, 0x6f, 0x0, 0x2e, 0x21, 0x6f, 0x0, 0x65, 0x20, 0x6f, 0x0, 0xee, 0x20, 0x6f, 0x0, 0x88, 0x20, 0x6f, 0x0, 0xab, 0x20, 0x6f, 0x0, 0xfc, 0x1f, 0x6f, 0x0, 0x1f, 0x20, 0x6f, 0x0, 0x42, 0x20, 0x6f, 0x0, 0xd9, 0x1f, 0x6f, 0x0];
const RO_6f4324_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x47, 0x16, 0x6f, 0x0, 0x40, 0x16, 0x6f, 0x0, 0x4e, 0x16, 0x6f, 0x0, 0x39, 0x16, 0x6f, 0x0, 0x7c, 0x1f, 0x6f, 0x0, 0x10, 0x22, 0x6f, 0x0, 0x30, 0x22, 0x6f, 0x0, 0xf0, 0x21, 0x6f, 0x0, 0x50, 0x22, 0x6f, 0x0, 0x79, 0x22, 0x6f, 0x0, 0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x4, 0x4, 0x2, 0x1, 0x8d, 0x49, 0x0, 0xce, 0x20, 0x6f, 0x0, 0x2e, 0x21, 0x6f, 0x0, 0x65, 0x20, 0x6f, 0x0, 0xee, 0x20, 0x6f, 0x0, 0x88, 0x20, 0x6f, 0x0, 0xab, 0x20, 0x6f, 0x0, 0xfc, 0x1f, 0x6f, 0x0, 0x1f, 0x20, 0x6f, 0x0, 0x42, 0x20, 0x6f, 0x0, 0xd9, 0x1f, 0x6f, 0x0, 0xe, 0x21, 0x6f, 0x0, 0x4e, 0x21, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8d, 0x21, 0x6f, 0x0, 0xaf, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0];
const RO_6f437c_1u = [0x0, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x1, 0x2, 0x5, 0x5, 0x5, 0x5, 0x5, 0x5, 0x3, 0x4, 0x4, 0x2, 0x1, 0x8d, 0x49, 0x0, 0xce, 0x20, 0x6f, 0x0, 0x2e, 0x21, 0x6f, 0x0, 0x65, 0x20, 0x6f, 0x0, 0xee, 0x20, 0x6f, 0x0, 0x88, 0x20, 0x6f, 0x0, 0xab, 0x20, 0x6f, 0x0, 0xfc, 0x1f, 0x6f, 0x0, 0x1f, 0x20, 0x6f, 0x0, 0x42, 0x20, 0x6f, 0x0, 0xd9, 0x1f, 0x6f, 0x0, 0xe, 0x21, 0x6f, 0x0, 0x4e, 0x21, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8d, 0x21, 0x6f, 0x0, 0xaf, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xa7, 0x3c, 0x6f, 0x0, 0xb1, 0x3c, 0x6f, 0x0, 0xc5, 0x3c, 0x6f, 0x0, 0xbb, 0x3c, 0x6f, 0x0, 0xcf, 0x3c, 0x6f, 0x0, 0xd9, 0x3c, 0x6f, 0x0, 0xe3, 0x3c, 0x6f, 0x0, 0x0, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6];
const RO_6f43dc_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8d, 0x21, 0x6f, 0x0, 0xaf, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xd1, 0x21, 0x6f, 0x0, 0x8d, 0x21, 0x6f, 0x0, 0xa7, 0x3c, 0x6f, 0x0, 0xb1, 0x3c, 0x6f, 0x0, 0xc5, 0x3c, 0x6f, 0x0, 0xbb, 0x3c, 0x6f, 0x0, 0xcf, 0x3c, 0x6f, 0x0, 0xd9, 0x3c, 0x6f, 0x0, 0xe3, 0x3c, 0x6f, 0x0, 0x0, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x5, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x56, 0x8b, 0xf1, 0x57, 0xd9, 0x46, 0x4d, 0xd8, 0xd, 0x58, 0xd7, 0x96, 0x0, 0xe8, 0x8e, 0x11, 0x25, 0x0, 0xf, 0xbe, 0x8e, 0xe, 0x1, 0x0, 0x0, 0xf, 0xbf, 0xc0, 0x8d, 0x54, 0x8, 0xe7, 0x52, 0xe8, 0xfa, 0x8a, 0x21, 0x0, 0xd9, 0x46, 0x4d, 0xd8, 0xd, 0x58, 0xd7, 0x96, 0x0, 0x8b, 0xf8, 0xe8, 0x6a, 0x11, 0x25, 0x0, 0xf, 0xbe, 0x8e, 0xe, 0x1, 0x0];
const RO_6f4454_1u = [0x0, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x5, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x56, 0x8b, 0xf1, 0x57, 0xd9, 0x46, 0x4d, 0xd8, 0xd, 0x58, 0xd7, 0x96, 0x0, 0xe8, 0x8e, 0x11, 0x25, 0x0, 0xf, 0xbe, 0x8e, 0xe, 0x1, 0x0, 0x0, 0xf, 0xbf, 0xc0, 0x8d, 0x54, 0x8, 0xe7, 0x52, 0xe8, 0xfa, 0x8a, 0x21, 0x0, 0xd9, 0x46, 0x4d, 0xd8, 0xd, 0x58, 0xd7, 0x96, 0x0, 0x8b, 0xf8, 0xe8, 0x6a, 0x11, 0x25, 0x0, 0xf, 0xbe, 0x8e, 0xe, 0x1, 0x0, 0x0, 0xf, 0xbf, 0xc0, 0x8d, 0x54, 0x8, 0xe7, 0x52, 0xe8, 0xd6, 0x8a, 0x21, 0x0, 0x83, 0xc4, 0x8, 0x3b, 0xc7, 0x7f, 0x2, 0x8b, 0xc7, 0x88, 0x86, 0x4, 0x1, 0x0, 0x0, 0xf, 0xbe, 0x86, 0x10, 0x1, 0x0, 0x0, 0x50, 0xe8, 0xba, 0x8a, 0x21, 0x0, 0xf, 0xbe, 0x8e, 0x10, 0x1, 0x0, 0x0, 0x51, 0x8b, 0xf8, 0xe8, 0xab, 0x8a, 0x21, 0x0, 0x83, 0xc4, 0x8, 0x3b, 0xc7, 0x7f, 0x2, 0x8b, 0xc7, 0xf, 0xbe, 0x96, 0x11, 0x1, 0x0, 0x0, 0x52, 0x88, 0x86, 0xa, 0x1, 0x0, 0x0, 0xe8, 0x8f, 0x8a, 0x21, 0x0, 0x88, 0x86, 0x7, 0x1, 0x0, 0x0, 0xf, 0xbe, 0x86, 0x12, 0x1, 0x0, 0x0, 0x50, 0xe8, 0x7c, 0x8a, 0x21, 0x0, 0xf, 0xbe, 0x8e, 0x13, 0x1, 0x0, 0x0, 0x51, 0x88, 0x86, 0x8, 0x1, 0x0, 0x0, 0xe8, 0x69];

export function f_6f09f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f09f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f09f0:
        R.esp = (R.sub((R.esp >>> 0), 0x25c, 32)) | 0; // 6f09f0: sub esp, 0x25c
        R.push((R.ebx >>> 0)); // 6f09f6: push ebx
        R.push((R.ebp >>> 0)); // 6f09f7: push ebp
        R.push((R.esi >>> 0)); // 6f09f8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f09f9: mov esi, ecx
        R.ebp = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 6f09fb: mov ebp, dword ptr [esp + 0x274]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0a02: xor edx, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a04: mov bl, byte ptr [esi + 0x2b]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a07: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a0d: mov cl, byte ptr [esi + 0x103]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0a13: inc bl
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f0a15: mov byte ptr [esi + 0x2b], bl
        R.ebx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 6f0a18: mov ebx, dword ptr [esp + 0x26c]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f0a1f: cmp bl, al
        R.push((R.edi >>> 0)); // 6f0a21: push edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 6f0a22: mov dword ptr [esp + 0x38], edx
        R.m.w8(((R.esp + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0a26: mov byte ptr [esp + 0x3e], al
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f0a2a: mov byte ptr [esp + 0x36], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f0a2e: mov byte ptr [esp + 0x13], dl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f0a32: mov byte ptr [esp + 0x30], dl
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f0a36: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x6f0af7; continue; } // 6f0a3a: jne 0x6f0af7
        pc = 0x6f0a40; continue;
      case 0x6f0a40:
        R.sub(R.m.u8(((R.esp + 0x274) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 6f0a40: cmp byte ptr [esp + 0x274], cl
        if (!R.zf) { pc = 0x6f0af7; continue; } // 6f0a47: jne 0x6f0af7
        pc = 0x6f0a4d; continue;
      case 0x6f0a4d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xf, 16); // 6f0a4d: cmp bp, 0xf
        if (R.zf) { pc = 0x6f0af7; continue; } // 6f0a51: je 0x6f0af7
        pc = 0x6f0a57; continue;
      case 0x6f0a57:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x100, 16); // 6f0a57: cmp bp, 0x100
        if (R.zf) { pc = 0x6f0af7; continue; } // 6f0a5c: je 0x6f0af7
        pc = 0x6f0a62; continue;
      case 0x6f0a62:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a62: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f0a68: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f0a6a: test cl, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0a6c: mov byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x6f42b6; continue; } // 6f0a70: jle 0x6f42b6
        pc = 0x6f0a76; continue;
      case 0x6f0a76:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a76: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0a7c: mov dl, byte ptr [esi + 0x102]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0a82: movsx eax, al
        R.push((R.ecx >>> 0)); // 6f0a85: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0a86: mov ecx, dword ptr [esi + 0x19e]
        R.edi = (((R.esi + R.eax * 4 + 0x1ae) | 0)) | 0; // 6f0a8c: lea edi, [esi + eax*4 + 0x1ae]
        R.push((R.edx >>> 0)); // 6f0a93: push edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f0a94: mov eax, dword ptr [edi]
        R.push((R.eax >>> 0)); // 6f0a96: push eax
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 6f0a97: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0a9c: test al, al
        if (R.zf) { pc = 0x6f0ad6; continue; } // 6f0a9e: je 0x6f0ad6
        pc = 0x6f0aa0; continue;
      case 0x6f0aa0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0aa0: mov cl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0aa6: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 6f0aac: push 0x384
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f0ab1: mov byte ptr [esp + 0x17], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0ab5: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0aba: movsx edx, byte ptr [esp + 0x17]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0abf: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0ac2: imul edx, ecx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 6f0ac5: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0ac8: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f0acb: cmp edx, eax
        if (!R.cLE) { pc = 0x6f0ad6; continue; } // 6f0acd: jg 0x6f0ad6
        pc = 0x6f0acf; continue;
      case 0x6f0acf:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f0acf: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 6f0ad1: call 0x714d40
        pc = 0x6f0ad6; continue;
      case 0x6f0ad6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0ad6: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0ada: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0ae0: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f0ae2: cmp al, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0ae4: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x6f0a76; continue; } // 6f0ae8: jl 0x6f0a76
        pc = 0x6f0aea; continue;
      case 0x6f0aea:
        R.edi = (R.pop()) | 0; // 6f0aea: pop edi
        R.esi = (R.pop()) | 0; // 6f0aeb: pop esi
        R.ebp = (R.pop()) | 0; // 6f0aec: pop ebp
        R.ebx = (R.pop()) | 0; // 6f0aed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f0aee: add esp, 0x25c
        return R.ret(5); // 6f0af4: ret 0x14
      case 0x6f0af7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0af7: mov ecx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6f0afd: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x6f0b11; continue; } // 6f0b03: je 0x6f0b11
        pc = 0x6f0b05; continue;
      case 0x6f0b05:
        R.push(0x1); // 6f0b05: push 1
        R.push(0xffffffff); // 6f0b07: push -1
        R.push((R.edx >>> 0)); // 6f0b09: push edx
        R.push((R.ebp >>> 0)); // 6f0b0a: push ebp
        R.push((R.esi >>> 0)); // 6f0b0b: push esi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 6f0b0c: call 0x6cfe10
        pc = 0x6f0b11; continue;
      case 0x6f0b11:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0b11: mov edx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.edx + 0xf582) | 0) >>> 0), 32); // 6f0b17: cmp esi, dword ptr [edx + 0xf582]
        if (R.zf) { pc = 0x6f0c1d; continue; } // 6f0b1d: je 0x6f0c1d
        pc = 0x6f0b23; continue;
      case 0x6f0b23:
        R.eax = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 6f0b23: mov eax, dword ptr [esp + 0x274]
        R.ecx = ((R.esi >>> 0)) | 0; // 6f0b2a: mov ecx, esi
        R.push((R.eax >>> 0)); // 6f0b2c: push eax
        R.push((R.ebx >>> 0)); // 6f0b2d: push ebx
        R.call(0x6fa140, { n: 2, thisEcx: true, calleeClean: true }); // 6f0b2e: call 0x6fa140
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0b33: test al, al
        if (!R.zf) { pc = 0x6f0c1d; continue; } // 6f0b35: jne 0x6f0c1d
        pc = 0x6f0b3b; continue;
      case 0x6f0b3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b3b: mov al, byte ptr [esi + 0x10c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0b41: test al, al
        if (!R.zf) { pc = 0x6f0c1d; continue; } // 6f0b43: jne 0x6f0c1d
        pc = 0x6f0b49; continue;
      case 0x6f0b49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b49: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0b4f: test al, al
        if (!R.zf) { pc = 0x6f0c1d; continue; } // 6f0b51: jne 0x6f0c1d
        pc = 0x6f0b57; continue;
      case 0x6f0b57:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x105) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b57: mov al, byte ptr [esi + 0x105]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0b5d: test al, al
        if (!R.zf) { pc = 0x6f0c1d; continue; } // 6f0b5f: jne 0x6f0c1d
        pc = 0x6f0b65; continue;
      case 0x6f0b65:
        R.ecx = (R.m.u32(((R.esp + 0x274) | 0) >>> 0)) | 0; // 6f0b65: mov ecx, dword ptr [esp + 0x274]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b6c: mov dl, byte ptr [esi + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b72: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6f0b78: push ecx
        R.push((R.ebx >>> 0)); // 6f0b79: push ebx
        R.push((R.edx >>> 0)); // 6f0b7a: push edx
        R.push((R.eax >>> 0)); // 6f0b7b: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6f0b7c: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f0b7e: call 0x6f4920
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b83: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f0b89: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f0b8b: test cl, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0b8d: mov byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x6f0c07; continue; } // 6f0b91: jle 0x6f0c07
        pc = 0x6f0b93; continue;
      case 0x6f0b93:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b93: mov dl, byte ptr [esi + 0x103]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0b99: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0b9c: mov al, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 6f0ba2: push edx
        R.edi = (((R.esi + R.ecx * 4 + 0x1ae) | 0)) | 0; // 6f0ba3: lea edi, [esi + ecx*4 + 0x1ae]
        R.push((R.eax >>> 0)); // 6f0baa: push eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f0bab: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 6f0bad: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0bae: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 6f0bb4: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0bb9: test al, al
        if (R.zf) { pc = 0x6f0bf3; continue; } // 6f0bbb: je 0x6f0bf3
        pc = 0x6f0bbd; continue;
      case 0x6f0bbd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0bbd: mov dl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0bc3: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 6f0bc9: push 0x384
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f0bce: mov byte ptr [esp + 0x17], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0bd2: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0bd7: movsx ecx, byte ptr [esp + 0x17]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0bdc: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0bdf: imul ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 6f0be2: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0be5: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f0be8: cmp ecx, eax
        if (!R.cLE) { pc = 0x6f0bf3; continue; } // 6f0bea: jg 0x6f0bf3
        pc = 0x6f0bec; continue;
      case 0x6f0bec:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f0bec: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 6f0bee: call 0x714d40
        pc = 0x6f0bf3; continue;
      case 0x6f0bf3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0bf3: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0bf7: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0bfd: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f0bff: cmp al, cl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0c01: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x6f0b93; continue; } // 6f0c05: jl 0x6f0b93
        pc = 0x6f0c07; continue;
      case 0x6f0c07:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6f); // 6f0c07: mov word ptr [esi + 0x198], 0x6f
        R.edi = (R.pop()) | 0; // 6f0c10: pop edi
        R.esi = (R.pop()) | 0; // 6f0c11: pop esi
        R.ebp = (R.pop()) | 0; // 6f0c12: pop ebp
        R.ebx = (R.pop()) | 0; // 6f0c13: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f0c14: add esp, 0x25c
        return R.ret(5); // 6f0c1a: ret 0x14
      case 0x6f0c1d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c1d: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c23: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0c29: cmp al, bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0c2b: mov byte ptr [esp + 0x14], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f0c2f: mov byte ptr [esp + 0x12], cl
        if (!R.cL) { pc = 0x6f0c39; continue; } // 6f0c33: jge 0x6f0c39
        pc = 0x6f0c35; continue;
      case 0x6f0c35:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0c35: inc al
        pc = 0x6f0c3d; continue; // 6f0c37: jmp 0x6f0c3d
      case 0x6f0c39:
        if (R.cLE) { pc = 0x6f0c41; continue; } // 6f0c39: jle 0x6f0c41
        pc = 0x6f0c3b; continue;
      case 0x6f0c3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f0c3b: dec al
        pc = 0x6f0c3d; continue;
      case 0x6f0c3d:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0c3d: mov byte ptr [esp + 0x14], al
        pc = 0x6f0c41; continue;
      case 0x6f0c41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c41: mov al, byte ptr [esp + 0x274]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f0c48: cmp cl, al
        if (!R.cL) { pc = 0x6f0c50; continue; } // 6f0c4a: jge 0x6f0c50
        pc = 0x6f0c4c; continue;
      case 0x6f0c4c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0c4c: inc cl
        pc = 0x6f0c54; continue; // 6f0c4e: jmp 0x6f0c54
      case 0x6f0c50:
        if (R.cLE) { pc = 0x6f0c58; continue; } // 6f0c50: jle 0x6f0c58
        pc = 0x6f0c52; continue;
      case 0x6f0c52:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f0c52: dec cl
        pc = 0x6f0c54; continue;
      case 0x6f0c54:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f0c54: mov byte ptr [esp + 0x12], cl
        pc = 0x6f0c58; continue;
      case 0x6f0c58:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0c58: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 6f0c5e: cmp esi, dword ptr [eax + 0xf582]
        if (R.zf) { pc = 0x6f0cbd; continue; } // 6f0c64: je 0x6f0cbd
        pc = 0x6f0c66; continue;
      case 0x6f0c66:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c66: mov cl, byte ptr [esi + 0x104]
        R.push(0x3e8); // 6f0c6c: push 0x3e8
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f0c71: mov byte ptr [esp + 0x27], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0c75: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c7a: mov cl, byte ptr [esp + 0x27]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0c7e: add esp, 4
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0c81: movsx edx, cl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0c84: movsx ecx, cl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0c87: imul edx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f0c8a: cmp edx, eax
        if (R.cLE) { pc = 0x6f0cbd; continue; } // 6f0c8c: jle 0x6f0cbd
        pc = 0x6f0c8e; continue;
      case 0x6f0c8e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0c8e: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f0c92: cmp al, bl
        if (!R.cL) { pc = 0x6f0c9a; continue; } // 6f0c94: jge 0x6f0c9a
        pc = 0x6f0c96; continue;
      case 0x6f0c96:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0c96: inc al
        pc = 0x6f0c9e; continue; // 6f0c98: jmp 0x6f0c9e
      case 0x6f0c9a:
        if (R.cLE) { pc = 0x6f0ca2; continue; } // 6f0c9a: jle 0x6f0ca2
        pc = 0x6f0c9c; continue;
      case 0x6f0c9c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f0c9c: dec al
        pc = 0x6f0c9e; continue;
      case 0x6f0c9e:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0c9e: mov byte ptr [esp + 0x14], al
        pc = 0x6f0ca2; continue;
      case 0x6f0ca2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0ca2: mov al, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x274) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0ca6: mov cl, byte ptr [esp + 0x274]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f0cad: cmp al, cl
        if (!R.cL) { pc = 0x6f0cb5; continue; } // 6f0caf: jge 0x6f0cb5
        pc = 0x6f0cb1; continue;
      case 0x6f0cb1:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f0cb1: inc al
        pc = 0x6f0cb9; continue; // 6f0cb3: jmp 0x6f0cb9
      case 0x6f0cb5:
        if (R.cLE) { pc = 0x6f0cbd; continue; } // 6f0cb5: jle 0x6f0cbd
        pc = 0x6f0cb7; continue;
      case 0x6f0cb7:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f0cb7: dec al
        pc = 0x6f0cb9; continue;
      case 0x6f0cb9:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f0cb9: mov byte ptr [esp + 0x12], al
        pc = 0x6f0cbd; continue;
      case 0x6f0cbd:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0cbd: mov edx, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.edx + 0xf582) | 0) >>> 0), 32); // 6f0cc3: cmp esi, dword ptr [edx + 0xf582]
        if (!R.zf) { pc = 0x6f3a67; continue; } // 6f0cc9: jne 0x6f3a67
        pc = 0x6f0ccf; continue;
      case 0x6f0ccf:
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f0ccf: fld dword ptr [esi + 0x4d]
        R.ftol(); // 6f0cd2: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0cd7: movsx ecx, ax
        R.eax = (0x2710) | 0; // 6f0cda: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f0cdf: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6f0ce1: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0ce3: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 6f0ce6: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0ceb: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 6f0ced: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 6f0cf0: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f0cf2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0cf5: add edx, eax
        R.push((R.edx >>> 0)); // 6f0cf7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0cf8: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 6f0cfd: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0cff: mov al, byte ptr [esp + 0x280]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0d06: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0d09: test al, al
        if (R.zf) { pc = 0x6f0d4c; continue; } // 6f0d0b: je 0x6f0d4c
        pc = 0x6f0d0d; continue;
      case 0x6f0d0d:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 6f0d0d: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] + 20.0; // 6f0d13: fadd qword ptr [0x968ea8]
        R.ftol(); // 6f0d19: call 0x945640
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6f0d1e: add word ptr [esi + 0x19c], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f0d25: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f0d2c: cmp ax, 0xc8
        if (R.cLE) { pc = 0x6f0d3d; continue; } // 6f0d30: jle 0x6f0d3d
        pc = 0x6f0d32; continue;
      case 0x6f0d32:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6f0d32: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x6f0d4c; continue; // 6f0d3b: jmp 0x6f0d4c
      case 0x6f0d3d:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f0d3d: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f0d4c; continue; } // 6f0d41: jge 0x6f0d4c
        pc = 0x6f0d43; continue;
      case 0x6f0d43:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 6f0d43: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x6f0d4c; continue;
      case 0x6f0d4c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xf, 16); // 6f0d4c: cmp bp, 0xf
        if (!R.zf) { pc = 0x6f0d5b; continue; } // 6f0d50: jne 0x6f0d5b
        pc = 0x6f0d52; continue;
      case 0x6f0d52:
        R.ecx = (((R.m.u16(((R.esi + 0x138) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0d52: movsx ecx, word ptr [esi + 0x138]
        pc = 0x6f0d71; continue; // 6f0d59: jmp 0x6f0d71
      case 0x6f0d5b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 6f0d5b: cmp bp, 0x12
        if (!R.zf) { pc = 0x6f0d6a; continue; } // 6f0d5f: jne 0x6f0d6a
        pc = 0x6f0d61; continue;
      case 0x6f0d61:
        R.ecx = (((R.m.u16(((R.esi + 0x13e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0d61: movsx ecx, word ptr [esi + 0x13e]
        pc = 0x6f0d71; continue; // 6f0d68: jmp 0x6f0d71
      case 0x6f0d6a:
        R.ecx = (((R.m.u16(((R.esi + 0x13c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0d6a: movsx ecx, word ptr [esi + 0x13c]
        pc = 0x6f0d71; continue;
      case 0x6f0d71:
        R.eax = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0d71: movsx eax, word ptr [esi + 0x19c]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f0d78: movsx edx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0d7b: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0d7d: add ecx, eax
        R.push((R.ecx >>> 0)); // 6f0d7f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0d80: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0d85: mov ecx, dword ptr [esi + 0x19e]
        R.edi = ((R.eax >>> 0)) | 0; // 6f0d8b: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0d8d: add esp, 4
        R.eax = (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0d90: movsx eax, byte ptr [ecx + 1]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f0d94: dec eax
        R.sub((R.eax >>> 0), 0x1f, 32); // 6f0d95: cmp eax, 0x1f
        if (!R.cBE) { pc = 0x6f0de0; continue; } // 6f0d98: ja 0x6f0de0
        pc = 0x6f0d9a; continue;
      case 0x6f0d9a:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0d9a: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f42d4_1u, 0x6f42d4, 1, ((R.eax + 0x6f42d4) | 0))) & 0xff) << 0)) | 0; // 6f0d9c: mov dl, byte ptr [eax + 0x6f42d4]
        pc = [0x6f0da9, 0x6f0db8, 0x6f0dcd, 0x6f0de0][R.edx >>> 0]; continue; // 6f0da2: jmp dword ptr [edx*4 + 0x6f42c4]
      case 0x6f0da9:
        R.push(0x3); // 6f0da9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0dab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0db0: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6f0db3: or ecx, 0xffffffff
        pc = 0x6f0ddc; continue; // 6f0db6: jmp 0x6f0ddc
      case 0x6f0db8:
        R.push(0x5); // 6f0db8: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0dba: call 0x90cfc0
        R.edx = (0xfffffffe) | 0; // 6f0dbf: mov edx, 0xfffffffe
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0dc4: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0dc7: sub edx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0dc9: add edi, edx
        pc = 0x6f0de0; continue; // 6f0dcb: jmp 0x6f0de0
      case 0x6f0dcd:
        R.push(0x8); // 6f0dcd: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0dcf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0dd4: add esp, 4
        R.ecx = (0xfffffffd) | 0; // 6f0dd7: mov ecx, 0xfffffffd
        pc = 0x6f0ddc; continue;
      case 0x6f0ddc:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0ddc: sub ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f0dde: add edi, ecx
        pc = 0x6f0de0; continue;
      case 0x6f0de0:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0de0: mov edx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0de6: mov cl, byte ptr [edx + 0x8ea9]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0dec: movsx eax, cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0def: movsx edx, cl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0df2: imul eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0df5: movsx ecx, cl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 6f0df8: imul eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f0dfb: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f0dfe: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f0e01: shl edx, 1
        R.push((R.edx >>> 0)); // 6f0e03: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0e04: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f0e09: movsx ecx, word ptr [esi + 0x29]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0e0d: sub edi, eax
        R.eax = (0x66666667) | 0; // 6f0e0f: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0e14: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 6f0e16: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 6f0e19: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f0e1b: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + -0x1e) | 0)) | 0; // 6f0e1e: lea ecx, [edx + eax - 0x1e]
        R.push((R.ecx >>> 0)); // 6f0e22: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0e23: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f0e28: add esp, 8
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0e2b: add edi, eax
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 6f0e2d: lea edx, [esp + 0x48]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6f0e31: lea eax, [esp + 0x28]
        R.push(0x0); // 6f0e35: push 0
        R.push((R.edx >>> 0)); // 6f0e37: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 6f0e38: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 6f0e3c: push eax
        R.edx = (((R.esp + 0x3b) | 0)) | 0; // 6f0e3d: lea edx, [esp + 0x3b]
        R.push((R.ecx >>> 0)); // 6f0e41: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0e42: mov cl, byte ptr [esi + 0x27]
        R.eax = (((R.esp + 0x47) | 0)) | 0; // 6f0e45: lea eax, [esp + 0x47]
        R.push((R.edx >>> 0)); // 6f0e49: push edx
        R.push((R.eax >>> 0)); // 6f0e4a: push eax
        R.push((R.ebp >>> 0)); // 6f0e4b: push ebp
        R.push((R.ecx >>> 0)); // 6f0e4c: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0e4d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f0e53: push esi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 6f0e54: mov dword ptr [esp + 0x3c], edi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 6f0e58: call 0x6c87e0
        R.edi = ((R.eax >>> 0)) | 0; // 6f0e5d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f0e5f: test edi, edi
        if (R.zf) { pc = 0x6f0e7a; continue; } // 6f0e61: je 0x6f0e7a
        pc = 0x6f0e63; continue;
      case 0x6f0e63:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f0e63: movsx dx, byte ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0e69: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f0e6f: push 0
        R.push((R.edx >>> 0)); // 6f0e71: push edx
        R.push((R.edi >>> 0)); // 6f0e72: push edi
        R.push((R.ebp >>> 0)); // 6f0e73: push ebp
        R.push((R.esi >>> 0)); // 6f0e74: push esi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 6f0e75: call 0x6cfe10
        pc = 0x6f0e7a; continue;
      case 0x6f0e7a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f0e7a: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 6f0e81: cmp ax, 0x12
        if (R.zf) { pc = 0x6f124f; continue; } // 6f0e85: je 0x6f124f
        pc = 0x6f0e8b; continue;
      case 0x6f0e8b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 6f0e8b: cmp ax, 0x11
        if (R.zf) { pc = 0x6f124f; continue; } // 6f0e8f: je 0x6f124f
        pc = 0x6f0e95; continue;
      case 0x6f0e95:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 6f0e95: cmp ax, 0x10
        if (R.zf) { pc = 0x6f124f; continue; } // 6f0e99: je 0x6f124f
        pc = 0x6f0e9f; continue;
      case 0x6f0e9f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 6f0e9f: cmp ax, 0xf
        if (R.zf) { pc = 0x6f124f; continue; } // 6f0ea3: je 0x6f124f
        pc = 0x6f0ea9; continue;
      case 0x6f0ea9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0ea9: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f0eaf: test ecx, ecx
        if (R.zf) { pc = 0x6f0ec3; continue; } // 6f0eb1: je 0x6f0ec3
        pc = 0x6f0eb3; continue;
      case 0x6f0eb3:
        R.push((R.esi >>> 0)); // 6f0eb3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f0eb4: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f0eb9: cmp ax, 1
        if (R.zf) { pc = 0x6f124f; continue; } // 6f0ebd: je 0x6f124f
        pc = 0x6f0ec3; continue;
      case 0x6f0ec3:
        R.push(0x14); // 6f0ec3: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f0ec5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f0eca: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f0ecd: test eax, eax
        if (!R.zf) { pc = 0x6f124f; continue; } // 6f0ecf: jne 0x6f124f
        pc = 0x6f0ed5; continue;
      case 0x6f0ed5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0ed5: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0ed8: test al, al
        if (!R.zf) { pc = 0x6f0f0e; continue; } // 6f0eda: jne 0x6f0f0e
        pc = 0x6f0edc; continue;
      case 0x6f0edc:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0edc: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6f0ee3: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6f0ee6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0ee7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0ee9: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0eeb: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f0eee: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0ef1: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f0ef8: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f0efb: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0efc: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0efe: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0f00: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0f03: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f0f05: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6f0f19; continue; // 6f0f0c: jmp 0x6f0f19
      case 0x6f0f0e:
        R.push(0x0); // 6f0f0e: push 0
        R.push(0x4); // 6f0f10: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f0f12: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6f0f14: call 0x6f09b0
        pc = 0x6f0f19; continue;
      case 0x6f0f19:
        R.st[0] = R.st[0] * 9.0; // 6f0f19: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 6f0f1f: fadd qword ptr [0x968e18]
        R.ftol(); // 6f0f25: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0f2a: movsx ecx, al
        R.eax = (0x66666667) | 0; // 6f0f2d: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0f32: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f0f34: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f0f36: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f0f38: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f0f3b: add edx, eax
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 6f0f3d: lea ecx, [edx + edx*4]
        R.sub((R.ecx >>> 0), 0x1, 32); // 6f0f40: cmp ecx, 1
        if (!R.cL) { pc = 0x6f0f49; continue; } // 6f0f43: jge 0x6f0f49
        pc = 0x6f0f45; continue;
      case 0x6f0f45:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f0f45: mov bl, 1
        pc = 0x6f0fb9; continue; // 6f0f47: jmp 0x6f0fb9
      case 0x6f0f49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0f49: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0f4c: test al, al
        if (!R.zf) { pc = 0x6f0f82; continue; } // 6f0f4e: jne 0x6f0f82
        pc = 0x6f0f50; continue;
      case 0x6f0f50:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0f50: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6f0f57: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6f0f5a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0f5b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0f5d: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0f5f: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f0f62: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f0f65: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f0f6c: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f0f6f: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f0f70: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0f72: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0f74: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f0f77: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f0f79: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6f0f8d; continue; // 6f0f80: jmp 0x6f0f8d
      case 0x6f0f82:
        R.push(0x0); // 6f0f82: push 0
        R.push(0x4); // 6f0f84: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f0f86: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6f0f88: call 0x6f09b0
        pc = 0x6f0f8d; continue;
      case 0x6f0f8d:
        R.st[0] = R.st[0] * 9.0; // 6f0f8d: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 6f0f93: fadd qword ptr [0x968e18]
        R.ftol(); // 6f0f99: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0f9e: movsx ecx, al
        R.eax = (0x66666667) | 0; // 6f0fa1: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f0fa6: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f0fa8: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6f0faa: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 6f0fac: mov eax, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6f0fae: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f0fb1: add eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6f0fb3: mov dl, 5
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 6f0fb5: imul dl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f0fb7: mov bl, al
        pc = 0x6f0fb9; continue;
      case 0x6f0fb9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0fb9: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0fbc: test al, al
        if (!R.zf) { pc = 0x6f0fcb; continue; } // 6f0fbe: jne 0x6f0fcb
        pc = 0x6f0fc0; continue;
      case 0x6f0fc0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0fc0: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x7, 8); // 6f0fc6: cmp dl, 7
        if (!R.cLE) { pc = 0x6f0fe2; continue; } // 6f0fc9: jg 0x6f0fe2
        pc = 0x6f0fcb; continue;
      case 0x6f0fcb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f0fcb: cmp al, 1
        if (!R.zf) { pc = 0x6f10ca; continue; } // 6f0fcd: jne 0x6f10ca
        pc = 0x6f0fd3; continue;
      case 0x6f0fd3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f0fd3: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 6f0fd9: cmp dl, 4
        if (!R.cL) { pc = 0x6f10bd; continue; } // 6f0fdc: jge 0x6f10bd
        pc = 0x6f0fe2; continue;
      case 0x6f0fe2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f0fe2: test al, al
        if (!R.zf) { pc = 0x6f0fef; continue; } // 6f0fe4: jne 0x6f0fef
        pc = 0x6f0fe6; continue;
      case 0x6f0fe6:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f0fe6: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6f0ffc; continue; } // 6f0fed: jl 0x6f0ffc
        pc = 0x6f0fef; continue;
      case 0x6f0fef:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f0fef: cmp al, 1
        if (!R.zf) { pc = 0x6f1020; continue; } // 6f0ff1: jne 0x6f1020
        pc = 0x6f0ff3; continue;
      case 0x6f0ff3:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f0ff3: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6f1020; continue; } // 6f0ffa: jle 0x6f1020
        pc = 0x6f0ffc; continue;
      case 0x6f0ffc:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f0ffc: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f0fff: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1005: push edx
        R.push(0xffffffff); // 6f1006: push -1
        R.push(0xffffffff); // 6f1008: push -1
        R.push((R.eax >>> 0)); // 6f100a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f100b: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f100e: push eax
        R.push((R.ecx >>> 0)); // 6f100f: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f1010: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2160); // 6f1016: push 0x2160
        pc = 0x6f124a; continue; // 6f101b: jmp 0x6f124a
      case 0x6f1020:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1020: test al, al
        if (!R.zf) { pc = 0x6f102d; continue; } // 6f1022: jne 0x6f102d
        pc = 0x6f1024; continue;
      case 0x6f1024:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f1024: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6f103a; continue; } // 6f102b: jg 0x6f103a
        pc = 0x6f102d; continue;
      case 0x6f102d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f102d: cmp al, 1
        if (!R.zf) { pc = 0x6f105e; continue; } // 6f102f: jne 0x6f105e
        pc = 0x6f1031; continue;
      case 0x6f1031:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f1031: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6f105e; continue; } // 6f1038: jge 0x6f105e
        pc = 0x6f103a; continue;
      case 0x6f103a:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f103a: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f103d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1043: push edx
        R.push(0xffffffff); // 6f1044: push -1
        R.push(0xffffffff); // 6f1046: push -1
        R.push((R.eax >>> 0)); // 6f1048: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1049: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f104c: push eax
        R.push((R.ecx >>> 0)); // 6f104d: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f104e: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2162); // 6f1054: push 0x2162
        pc = 0x6f124a; continue; // 6f1059: jmp 0x6f124a
      case 0x6f105e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f105e: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1064: test al, al
        if (!R.zf) { pc = 0x6f1082; continue; } // 6f1066: jne 0x6f1082
        pc = 0x6f1068; continue;
      case 0x6f1068:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f1068: cmp cl, 2
        if (R.cL) { pc = 0x6f1099; continue; } // 6f106b: jl 0x6f1099
        pc = 0x6f106d; continue;
      case 0x6f106d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f106d: cmp cl, 6
        if (!R.cLE) { pc = 0x6f1099; continue; } // 6f1070: jg 0x6f1099
        pc = 0x6f1072; continue;
      case 0x6f1072:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6f1072: cmp dl, 0xa
        if (R.cL) { pc = 0x6f1099; continue; } // 6f1075: jl 0x6f1099
        pc = 0x6f1077; continue;
      case 0x6f1077:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6f1077: cmp dl, 0xb
        if (R.cLE) { pc = 0x6f124f; continue; } // 6f107a: jle 0x6f124f
        pc = 0x6f1080; continue;
      case 0x6f1080:
        pc = 0x6f1099; continue; // 6f1080: jmp 0x6f1099
      case 0x6f1082:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f1082: cmp cl, 2
        if (R.cL) { pc = 0x6f1099; continue; } // 6f1085: jl 0x6f1099
        pc = 0x6f1087; continue;
      case 0x6f1087:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f1087: cmp cl, 6
        if (!R.cLE) { pc = 0x6f1099; continue; } // 6f108a: jg 0x6f1099
        pc = 0x6f108c; continue;
      case 0x6f108c:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f108c: test dl, dl
        if (R.cL) { pc = 0x6f1099; continue; } // 6f108e: jl 0x6f1099
        pc = 0x6f1090; continue;
      case 0x6f1090:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f1090: cmp dl, 1
        if (R.cLE) { pc = 0x6f124f; continue; } // 6f1093: jle 0x6f124f
        pc = 0x6f1099; continue;
      case 0x6f1099:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f1099: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f109c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f10a2: push edx
        R.push(0xffffffff); // 6f10a3: push -1
        R.push(0xffffffff); // 6f10a5: push -1
        R.push((R.eax >>> 0)); // 6f10a7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f10a8: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f10ab: push eax
        R.push((R.ecx >>> 0)); // 6f10ac: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f10ad: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2161); // 6f10b3: push 0x2161
        pc = 0x6f124a; continue; // 6f10b8: jmp 0x6f124a
      case 0x6f10bd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f10bd: cmp al, 1
        if (!R.zf) { pc = 0x6f10ca; continue; } // 6f10bf: jne 0x6f10ca
        pc = 0x6f10c1; continue;
      case 0x6f10c1:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6f10c1: cmp byte ptr [esi + 0x103], 7
        if (!R.cLE) { pc = 0x6f10df; continue; } // 6f10c8: jg 0x6f10df
        pc = 0x6f10ca; continue;
      case 0x6f10ca:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f10ca: test al, al
        if (!R.zf) { pc = 0x6f118c; continue; } // 6f10cc: jne 0x6f118c
        pc = 0x6f10d2; continue;
      case 0x6f10d2:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6f10d2: cmp byte ptr [esi + 0x103], 4
        if (!R.cL) { pc = 0x6f117f; continue; } // 6f10d9: jge 0x6f117f
        pc = 0x6f10df; continue;
      case 0x6f10df:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f10df: test al, al
        if (!R.zf) { pc = 0x6f10ec; continue; } // 6f10e1: jne 0x6f10ec
        pc = 0x6f10e3; continue;
      case 0x6f10e3:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f10e3: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6f10f9; continue; } // 6f10ea: jl 0x6f10f9
        pc = 0x6f10ec; continue;
      case 0x6f10ec:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f10ec: cmp al, 1
        if (!R.zf) { pc = 0x6f111d; continue; } // 6f10ee: jne 0x6f111d
        pc = 0x6f10f0; continue;
      case 0x6f10f0:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f10f0: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6f111d; continue; } // 6f10f7: jle 0x6f111d
        pc = 0x6f10f9; continue;
      case 0x6f10f9:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f10f9: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f10fc: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1102: push edx
        R.push(0xffffffff); // 6f1103: push -1
        R.push(0xffffffff); // 6f1105: push -1
        R.push((R.eax >>> 0)); // 6f1107: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1108: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f110b: push eax
        R.push((R.ecx >>> 0)); // 6f110c: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f110d: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215a); // 6f1113: push 0x215a
        pc = 0x6f124a; continue; // 6f1118: jmp 0x6f124a
      case 0x6f111d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f111d: test al, al
        if (!R.zf) { pc = 0x6f112a; continue; } // 6f111f: jne 0x6f112a
        pc = 0x6f1121; continue;
      case 0x6f1121:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f1121: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6f1137; continue; } // 6f1128: jg 0x6f1137
        pc = 0x6f112a; continue;
      case 0x6f112a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f112a: cmp al, 1
        if (!R.zf) { pc = 0x6f115b; continue; } // 6f112c: jne 0x6f115b
        pc = 0x6f112e; continue;
      case 0x6f112e:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f112e: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6f115b; continue; } // 6f1135: jge 0x6f115b
        pc = 0x6f1137; continue;
      case 0x6f1137:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f1137: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f113a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1140: push edx
        R.push(0xffffffff); // 6f1141: push -1
        R.push(0xffffffff); // 6f1143: push -1
        R.push((R.eax >>> 0)); // 6f1145: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1146: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f1149: push eax
        R.push((R.ecx >>> 0)); // 6f114a: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f114b: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215c); // 6f1151: push 0x215c
        pc = 0x6f124a; continue; // 6f1156: jmp 0x6f124a
      case 0x6f115b:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f115b: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f115e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1164: push edx
        R.push(0xffffffff); // 6f1165: push -1
        R.push(0xffffffff); // 6f1167: push -1
        R.push((R.eax >>> 0)); // 6f1169: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f116a: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f116d: push eax
        R.push((R.ecx >>> 0)); // 6f116e: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f116f: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215b); // 6f1175: push 0x215b
        pc = 0x6f124a; continue; // 6f117a: jmp 0x6f124a
      case 0x6f117f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f117f: test al, al
        if (!R.zf) { pc = 0x6f118c; continue; } // 6f1181: jne 0x6f118c
        pc = 0x6f1183; continue;
      case 0x6f1183:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f1183: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6f1199; continue; } // 6f118a: jl 0x6f1199
        pc = 0x6f118c; continue;
      case 0x6f118c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f118c: cmp al, 1
        if (!R.zf) { pc = 0x6f11bd; continue; } // 6f118e: jne 0x6f11bd
        pc = 0x6f1190; continue;
      case 0x6f1190:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f1190: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6f11bd; continue; } // 6f1197: jle 0x6f11bd
        pc = 0x6f1199; continue;
      case 0x6f1199:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f1199: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f119c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f11a2: push edx
        R.push(0xffffffff); // 6f11a3: push -1
        R.push(0xffffffff); // 6f11a5: push -1
        R.push((R.eax >>> 0)); // 6f11a7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f11a8: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f11ab: push eax
        R.push((R.ecx >>> 0)); // 6f11ac: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f11ad: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215d); // 6f11b3: push 0x215d
        pc = 0x6f124a; continue; // 6f11b8: jmp 0x6f124a
      case 0x6f11bd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f11bd: test al, al
        if (!R.zf) { pc = 0x6f11ca; continue; } // 6f11bf: jne 0x6f11ca
        pc = 0x6f11c1; continue;
      case 0x6f11c1:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6f11c1: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6f11d7; continue; } // 6f11c8: jg 0x6f11d7
        pc = 0x6f11ca; continue;
      case 0x6f11ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f11ca: cmp al, 1
        if (!R.zf) { pc = 0x6f11f8; continue; } // 6f11cc: jne 0x6f11f8
        pc = 0x6f11ce; continue;
      case 0x6f11ce:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6f11ce: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6f11f8; continue; } // 6f11d5: jge 0x6f11f8
        pc = 0x6f11d7; continue;
      case 0x6f11d7:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f11d7: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f11da: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f11e0: push edx
        R.push(0xffffffff); // 6f11e1: push -1
        R.push(0xffffffff); // 6f11e3: push -1
        R.push((R.eax >>> 0)); // 6f11e5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f11e6: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f11e9: push eax
        R.push((R.ecx >>> 0)); // 6f11ea: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f11eb: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215f); // 6f11f1: push 0x215f
        pc = 0x6f124a; continue; // 6f11f6: jmp 0x6f124a
      case 0x6f11f8:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f11f8: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f11ff: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f1202: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f1203: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f1205: sub eax, edx
        R.sub((R.eax >>> 0), 0x2, 32); // 6f1207: cmp eax, 2
        if (!R.cL) { pc = 0x6f124f; continue; } // 6f120a: jge 0x6f124f
        pc = 0x6f120c; continue;
      case 0x6f120c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f120c: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1212: cmp al, 5
        if (R.zf) { pc = 0x6f121a; continue; } // 6f1214: je 0x6f121a
        pc = 0x6f1216; continue;
      case 0x6f1216:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1216: cmp al, 6
        if (!R.zf) { pc = 0x6f124f; continue; } // 6f1218: jne 0x6f124f
        pc = 0x6f121a; continue;
      case 0x6f121a:
        R.push(0x2); // 6f121a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f121c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1221: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1224: test eax, eax
        if (R.zf) { pc = 0x6f124f; continue; } // 6f1226: je 0x6f124f
        pc = 0x6f1228; continue;
      case 0x6f1228:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1228: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f122b: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f1231: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 6f1234: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1235: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 6f1238: push -1
        R.push(0xffffffff); // 6f123a: push -1
        R.push((R.edx >>> 0)); // 6f123c: push edx
        R.push((R.ecx >>> 0)); // 6f123d: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f123e: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f1244: push eax
        R.push(0x215e); // 6f1245: push 0x215e
        pc = 0x6f124a; continue;
      case 0x6f124a:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f124a: call 0x6d6f70
        pc = 0x6f124f; continue;
      case 0x6f124f:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f124f: test edi, edi
        if (R.zf) { pc = 0x6f1ea2; continue; } // 6f1251: je 0x6f1ea2
        pc = 0x6f1257; continue;
      case 0x6f1257:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f1257: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f125d: test ecx, ecx
        if (R.zf) { pc = 0x6f126d; continue; } // 6f125f: je 0x6f126d
        pc = 0x6f1261; continue;
      case 0x6f1261:
        R.push((R.edi >>> 0)); // 6f1261: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f1262: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f1267: cmp ax, 1
        if (R.zf) { pc = 0x6f1296; continue; } // 6f126b: je 0x6f1296
        pc = 0x6f126d; continue;
      case 0x6f126d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f126d: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1270: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1273: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1279: push 0
        R.push((R.edx >>> 0)); // 6f127b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f127c: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f127f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1280: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f1283: push edx
        R.push((R.ecx >>> 0)); // 6f1284: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1285: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f128b: push eax
        R.push(0x1f4d); // 6f128c: push 0x1f4d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1291: call 0x6d6f70
        pc = 0x6f1296; continue;
      case 0x6f1296:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f1296: mov ebp, dword ptr [esp + 0x18]
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 6f129a: cmp word ptr [esp + 0x38], bp
        if (!R.cL) { pc = 0x6f12fc; continue; } // 6f129f: jge 0x6f12fc
        pc = 0x6f12a1; continue;
      case 0x6f12a1:
        R.push(0x5); // 6f12a1: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f12a3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f12a8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f12ab: test eax, eax
        if (R.zf) { pc = 0x6f12fc; continue; } // 6f12ad: je 0x6f12fc
        pc = 0x6f12af; continue;
      case 0x6f12af:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 6f12af: mov byte ptr [esp + 0x24], 0
        pc = 0x6f12b4; continue;
      case 0x6f12b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f12b4: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f12b8: test al, al
        if (R.zf) { pc = 0x6f1e59; continue; } // 6f12ba: je 0x6f1e59
        pc = 0x6f12c0; continue;
      case 0x6f12c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f12c0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f12c3: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f12c5: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f1e33; continue; } // 6f12cb: jne 0x6f1e33
        pc = 0x6f12d1; continue;
      case 0x6f12d1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f12d1: cmp al, 2
        if (R.cL) { pc = 0x6f1e49; continue; } // 6f12d3: jl 0x6f1e49
        pc = 0x6f12d9; continue;
      case 0x6f12d9:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f12d9: cmp al, 6
        if (!R.cLE) { pc = 0x6f1e49; continue; } // 6f12db: jg 0x6f1e49
        pc = 0x6f12e1; continue;
      case 0x6f12e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f12e1: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f12e7: cmp al, 0xa
        if (R.cL) { pc = 0x6f1e49; continue; } // 6f12e9: jl 0x6f1e49
        pc = 0x6f12ef; continue;
      case 0x6f12ef:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f12ef: cmp al, 0xb
        if (R.cLE) { pc = 0x6f1e51; continue; } // 6f12f1: jle 0x6f1e51
        pc = 0x6f12f7; continue;
      case 0x6f12f7:
        pc = 0x6f1e49; continue; // 6f12f7: jmp 0x6f1e49
      case 0x6f12fc:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 6f12fc: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 6f1300: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 6f1304: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f1305: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 6f1309: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 6f130d: push eax
        R.push((R.ecx >>> 0)); // 6f130e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f130f: mov ecx, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f1315: push -1
        R.push((R.edx >>> 0)); // 6f1317: push edx
        R.push((R.esi >>> 0)); // 6f1318: push esi
        R.push((R.edi >>> 0)); // 6f1319: push edi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 6f131a: call 0x6cfc60
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f131f: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f1325: mov byte ptr [esp + 0x24], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1329: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f132f: test al, al
        if (R.zf) { pc = 0x6f13d5; continue; } // 6f1331: je 0x6f13d5
        pc = 0x6f1337; continue;
      case 0x6f1337:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1337: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f133a: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f133c: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x6f1364; continue; } // 6f1342: jne 0x6f1364
        pc = 0x6f1344; continue;
      case 0x6f1344:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1344: cmp al, 2
        if (R.cL) { pc = 0x6f13d5; continue; } // 6f1346: jl 0x6f13d5
        pc = 0x6f134c; continue;
      case 0x6f134c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f134c: cmp al, 6
        if (!R.cLE) { pc = 0x6f13d5; continue; } // 6f134e: jg 0x6f13d5
        pc = 0x6f1354; continue;
      case 0x6f1354:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1354: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f135a: cmp al, 0xa
        if (R.cL) { pc = 0x6f13d5; continue; } // 6f135c: jl 0x6f13d5
        pc = 0x6f135e; continue;
      case 0x6f135e:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f135e: cmp al, 0xb
        if (R.cLE) { pc = 0x6f137a; continue; } // 6f1360: jle 0x6f137a
        pc = 0x6f1362; continue;
      case 0x6f1362:
        pc = 0x6f13d5; continue; // 6f1362: jmp 0x6f13d5
      case 0x6f1364:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1364: cmp al, 2
        if (R.cL) { pc = 0x6f13d5; continue; } // 6f1366: jl 0x6f13d5
        pc = 0x6f1368; continue;
      case 0x6f1368:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1368: cmp al, 6
        if (!R.cLE) { pc = 0x6f13d5; continue; } // 6f136a: jg 0x6f13d5
        pc = 0x6f136c; continue;
      case 0x6f136c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f136c: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1372: test al, al
        if (R.cL) { pc = 0x6f13d5; continue; } // 6f1374: jl 0x6f13d5
        pc = 0x6f1376; continue;
      case 0x6f1376:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f1376: cmp al, 1
        if (!R.cLE) { pc = 0x6f13d5; continue; } // 6f1378: jg 0x6f13d5
        pc = 0x6f137a; continue;
      case 0x6f137a:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f137a: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 6f137e: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f137f: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1384: test al, al
        if (!R.zf) { pc = 0x6f13a2; continue; } // 6f1386: jne 0x6f13a2
        pc = 0x6f1388; continue;
      case 0x6f1388:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1388: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f138c: test al, al
        if (!R.zf) { pc = 0x6f13a2; continue; } // 6f138e: jne 0x6f13a2
        pc = 0x6f1390; continue;
      case 0x6f1390:
        R.ecx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f1390: movsx ecx, word ptr [edi + 0x31]
        R.push((R.ecx >>> 0)); // 6f1394: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1395: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f139a: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f139d: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f13d5; continue; } // 6f13a0: jge 0x6f13d5
        pc = 0x6f13a2; continue;
      case 0x6f13a2:
        R.push(0x3); // 6f13a2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f13a4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f13a9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f13ac: test eax, eax
        if (R.zf) { pc = 0x6f13d5; continue; } // 6f13ae: je 0x6f13d5
        pc = 0x6f13b0; continue;
      case 0x6f13b0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f13b0: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f13b3: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f13b6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f13bc: push 0
        R.push(0xffffffff); // 6f13be: push -1
        R.push(0xffffffff); // 6f13c0: push -1
        R.push((R.edx >>> 0)); // 6f13c2: push edx
        R.push((R.ecx >>> 0)); // 6f13c3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f13c4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f13ca: push eax
        R.push(0x2168); // 6f13cb: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f13d0: call 0x6d6f70
        pc = 0x6f13d5; continue;
      case 0x6f13d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f13d5: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f13d9: test al, al
        if (R.zf) { pc = 0x6f12b4; continue; } // 6f13db: je 0x6f12b4
        pc = 0x6f13e1; continue;
      case 0x6f13e1:
        R.push(0x1e); // 6f13e1: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f13e3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f13e8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f13eb: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6f13ed: mov eax, dword ptr [esp + 0x48]
        if (!R.zf) { pc = 0x6f142f; continue; } // 6f13f1: jne 0x6f142f
        pc = 0x6f13f3; continue;
      case 0x6f13f3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f13f3: test al, al
        if (!R.zf) { pc = 0x6f142f; continue; } // 6f13f5: jne 0x6f142f
        pc = 0x6f13f7; continue;
      case 0x6f13f7:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6f13f7: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6f13fb: mov eax, dword ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f13ff: mov cl, byte ptr [esi + 0x103]
        R.push((R.edx >>> 0)); // 6f1405: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1406: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 6f140c: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6f140d: mov eax, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 6f1411: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f1412: movsx cx, byte ptr [esp + 0x34]
        R.push((R.edx >>> 0)); // 6f1418: push edx
        R.push((R.eax >>> 0)); // 6f1419: push eax
        R.push(0x0); // 6f141a: push 0
        R.push((R.esi >>> 0)); // 6f141c: push esi
        R.push((R.edi >>> 0)); // 6f141d: push edi
        R.push((R.ecx >>> 0)); // 6f141e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f141f: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6f1425: call 0x6bb9a0
        pc = 0x6f1e59; continue; // 6f142a: jmp 0x6f1e59
      case 0x6f142f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f142f: mov cl, byte ptr [esp + 0x24]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1433: test cl, cl
        if (R.zf) { pc = 0x6f12b4; continue; } // 6f1435: je 0x6f12b4
        pc = 0x6f143b; continue;
      case 0x6f143b:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6f143b: mov edx, dword ptr [esp + 0x30]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 6f143f: lea ecx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6f1443: push edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6f1444: mov edx, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 6f1448: push ecx
        R.push((R.eax >>> 0)); // 6f1449: push eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6f144a: mov eax, dword ptr [esp + 0x50]
        R.push((R.edx >>> 0)); // 6f144e: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 6f144f: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 6f1453: push eax
        R.push((R.ecx >>> 0)); // 6f1454: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1455: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f145b: push esi
        R.push((R.edi >>> 0)); // 6f145c: push edi
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 6f145d: call 0x6cfcd0
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f1462: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f1467: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6f1468: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6f15f5; continue; } // 6f146b: ja 0x6f15f5
        pc = 0x6f1471; continue;
      case 0x6f1471:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f1471: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f4324_1u, 0x6f4324, 1, ((R.eax + 0x6f4324) | 0))) & 0xff) << 0)) | 0; // 6f1473: mov dl, byte ptr [eax + 0x6f4324]
        pc = [0x6f1575, 0x6f15d5, 0x6f150c, 0x6f1595, 0x6f152f, 0x6f1552, 0x6f14a3, 0x6f14c6, 0x6f14e9, 0x6f1480, 0x6f15b5, 0x6f15f5][R.edx >>> 0]; continue; // 6f1479: jmp dword ptr [edx*4 + 0x6f42f4]
      case 0x6f1480:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1480: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1483: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1486: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f148c: push 0
        R.push((R.ecx >>> 0)); // 6f148e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f148f: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1492: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1493: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1496: push ecx
        R.push((R.edx >>> 0)); // 6f1497: push edx
        R.push((R.eax >>> 0)); // 6f1498: push eax
        R.push(0x1fea); // 6f1499: push 0x1fea
        pc = 0x6f1613; continue; // 6f149e: jmp 0x6f1613
      case 0x6f14a3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14a3: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14a6: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f14a9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f14af: push 0
        R.push((R.ecx >>> 0)); // 6f14b1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14b2: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f14b5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14b6: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f14b9: push ecx
        R.push((R.edx >>> 0)); // 6f14ba: push edx
        R.push((R.eax >>> 0)); // 6f14bb: push eax
        R.push(0x1feb); // 6f14bc: push 0x1feb
        pc = 0x6f1613; continue; // 6f14c1: jmp 0x6f1613
      case 0x6f14c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14c6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14c9: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f14cc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f14d2: push 0
        R.push((R.ecx >>> 0)); // 6f14d4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14d5: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f14d8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14d9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f14dc: push ecx
        R.push((R.edx >>> 0)); // 6f14dd: push edx
        R.push((R.eax >>> 0)); // 6f14de: push eax
        R.push(0x1fec); // 6f14df: push 0x1fec
        pc = 0x6f1613; continue; // 6f14e4: jmp 0x6f1613
      case 0x6f14e9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14e9: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14ec: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f14ef: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f14f5: push 0
        R.push((R.ecx >>> 0)); // 6f14f7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14f8: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f14fb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f14fc: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f14ff: push ecx
        R.push((R.edx >>> 0)); // 6f1500: push edx
        R.push((R.eax >>> 0)); // 6f1501: push eax
        R.push(0x1fed); // 6f1502: push 0x1fed
        pc = 0x6f1613; continue; // 6f1507: jmp 0x6f1613
      case 0x6f150c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f150c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f150f: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1512: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1518: push 0
        R.push((R.ecx >>> 0)); // 6f151a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f151b: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f151e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f151f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1522: push ecx
        R.push((R.edx >>> 0)); // 6f1523: push edx
        R.push((R.eax >>> 0)); // 6f1524: push eax
        R.push(0x1fee); // 6f1525: push 0x1fee
        pc = 0x6f1613; continue; // 6f152a: jmp 0x6f1613
      case 0x6f152f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f152f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1532: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1535: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f153b: push 0
        R.push((R.ecx >>> 0)); // 6f153d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f153e: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1541: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1542: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1545: push ecx
        R.push((R.edx >>> 0)); // 6f1546: push edx
        R.push((R.eax >>> 0)); // 6f1547: push eax
        R.push(0x1ff2); // 6f1548: push 0x1ff2
        pc = 0x6f1613; continue; // 6f154d: jmp 0x6f1613
      case 0x6f1552:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1552: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1555: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1558: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f155e: push 0
        R.push((R.ecx >>> 0)); // 6f1560: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1561: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1564: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1565: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1568: push ecx
        R.push((R.edx >>> 0)); // 6f1569: push edx
        R.push((R.eax >>> 0)); // 6f156a: push eax
        R.push(0x1fef); // 6f156b: push 0x1fef
        pc = 0x6f1613; continue; // 6f1570: jmp 0x6f1613
      case 0x6f1575:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1575: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1578: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f157b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1581: push 0
        R.push((R.ecx >>> 0)); // 6f1583: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1584: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1587: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1588: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f158b: push ecx
        R.push((R.edx >>> 0)); // 6f158c: push edx
        R.push((R.eax >>> 0)); // 6f158d: push eax
        R.push(0x1ff1); // 6f158e: push 0x1ff1
        pc = 0x6f1613; continue; // 6f1593: jmp 0x6f1613
      case 0x6f1595:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1595: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1598: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f159b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f15a1: push 0
        R.push((R.ecx >>> 0)); // 6f15a3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15a4: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f15a7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15a8: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f15ab: push ecx
        R.push((R.edx >>> 0)); // 6f15ac: push edx
        R.push((R.eax >>> 0)); // 6f15ad: push eax
        R.push(0x1ff0); // 6f15ae: push 0x1ff0
        pc = 0x6f1613; continue; // 6f15b3: jmp 0x6f1613
      case 0x6f15b5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15b5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15b8: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f15bb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f15c1: push 0
        R.push((R.ecx >>> 0)); // 6f15c3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15c4: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f15c7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15c8: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f15cb: push ecx
        R.push((R.edx >>> 0)); // 6f15cc: push edx
        R.push((R.eax >>> 0)); // 6f15cd: push eax
        R.push(0x1ff3); // 6f15ce: push 0x1ff3
        pc = 0x6f1613; continue; // 6f15d3: jmp 0x6f1613
      case 0x6f15d5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15d5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15d8: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f15db: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f15e1: push 0
        R.push((R.ecx >>> 0)); // 6f15e3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15e4: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f15e7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15e8: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f15eb: push ecx
        R.push((R.edx >>> 0)); // 6f15ec: push edx
        R.push((R.eax >>> 0)); // 6f15ed: push eax
        R.push(0x1ff4); // 6f15ee: push 0x1ff4
        pc = 0x6f1613; continue; // 6f15f3: jmp 0x6f1613
      case 0x6f15f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15f5: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f15f8: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f15fb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1601: push 0
        R.push((R.ecx >>> 0)); // 6f1603: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1604: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1607: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1608: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f160b: push ecx
        R.push((R.edx >>> 0)); // 6f160c: push edx
        R.push((R.eax >>> 0)); // 6f160d: push eax
        R.push(0x1fe9); // 6f160e: push 0x1fe9
        pc = 0x6f1613; continue;
      case 0x6f1613:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1613: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1619: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f161e: movsx eax, byte ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6f1623: add eax, -2
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 6f1626: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 6f1629: cmp eax, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6f162c: mov dword ptr [esp + 0x18], ebx
        if (!R.cBE) { pc = 0x6f1655; continue; } // 6f1630: ja 0x6f1655
        pc = 0x6f1632; continue;
      case 0x6f1632:
        pc = [0x6f1647, 0x6f1640, 0x6f164e, 0x6f1639][R.eax >>> 0]; continue; // 6f1632: jmp dword ptr [eax*4 + 0x6f4354]
      case 0x6f1639:
        R.ebx = (0x1ff6) | 0; // 6f1639: mov ebx, 0x1ff6
        pc = 0x6f1670; continue; // 6f163e: jmp 0x6f1670
      case 0x6f1640:
        R.ebx = (0x1ff7) | 0; // 6f1640: mov ebx, 0x1ff7
        pc = 0x6f1670; continue; // 6f1645: jmp 0x6f1670
      case 0x6f1647:
        R.ebx = (0x1ff9) | 0; // 6f1647: mov ebx, 0x1ff9
        pc = 0x6f1670; continue; // 6f164c: jmp 0x6f1670
      case 0x6f164e:
        R.ebx = (0x1ff8) | 0; // 6f164e: mov ebx, 0x1ff8
        pc = 0x6f1670; continue; // 6f1653: jmp 0x6f1670
      case 0x6f1655:
        R.push(0x7); // 6f1655: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1657: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f165c: movsx ecx, byte ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6f1661: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1664: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f1667: cmp ecx, eax
        if (R.cLE) { pc = 0x6f1674; continue; } // 6f1669: jle 0x6f1674
        pc = 0x6f166b; continue;
      case 0x6f166b:
        R.ebx = (0x210a) | 0; // 6f166b: mov ebx, 0x210a
        pc = 0x6f1670; continue;
      case 0x6f1670:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6f1670: mov dword ptr [esp + 0x18], ebx
        pc = 0x6f1674; continue;
      case 0x6f1674:
        R.sub(R.m.u8(((R.esp + 0x24) | 0) >>> 0), 0x7, 8); // 6f1674: cmp byte ptr [esp + 0x24], 7
        if (!R.zf) { pc = 0x6f1696; continue; } // 6f1679: jne 0x6f1696
        pc = 0x6f167b; continue;
      case 0x6f167b:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f167b: mov edx, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f1681: mov ebp, 0x1f79
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6f1686: mov dword ptr [esp + 0x14], ebp
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 6f168a: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x6f17c2; continue; // 6f1691: jmp 0x6f17c2
      case 0x6f1696:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1696: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1699: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f169b: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f16d4; continue; } // 6f16a1: jne 0x6f16d4
        pc = 0x6f16a3; continue;
      case 0x6f16a3:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f16a3: cmp al, 2
        if (R.cL) { pc = 0x6f16b9; continue; } // 6f16a5: jl 0x6f16b9
        pc = 0x6f16a7; continue;
      case 0x6f16a7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f16a7: cmp al, 6
        if (!R.cLE) { pc = 0x6f16b9; continue; } // 6f16a9: jg 0x6f16b9
        pc = 0x6f16ab; continue;
      case 0x6f16ab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f16ab: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f16b1: cmp al, 0xa
        if (R.cL) { pc = 0x6f16b9; continue; } // 6f16b3: jl 0x6f16b9
        pc = 0x6f16b5; continue;
      case 0x6f16b5:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f16b5: cmp al, 0xb
        if (R.cLE) { pc = 0x6f16ea; continue; } // 6f16b7: jle 0x6f16ea
        pc = 0x6f16b9; continue;
      case 0x6f16b9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f16b9: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f16bf: mov ebp, 0x1f79
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6f16c4: mov dword ptr [esp + 0x14], ebp
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6f16c8: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6f17c2; continue; // 6f16cf: jmp 0x6f17c2
      case 0x6f16d4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f16d4: cmp al, 2
        if (R.cL) { pc = 0x6f16b9; continue; } // 6f16d6: jl 0x6f16b9
        pc = 0x6f16d8; continue;
      case 0x6f16d8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f16d8: cmp al, 6
        if (!R.cLE) { pc = 0x6f16b9; continue; } // 6f16da: jg 0x6f16b9
        pc = 0x6f16dc; continue;
      case 0x6f16dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f16dc: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f16e2: test al, al
        if (R.cL) { pc = 0x6f16b9; continue; } // 6f16e4: jl 0x6f16b9
        pc = 0x6f16e6; continue;
      case 0x6f16e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f16e6: cmp al, 1
        if (!R.cLE) { pc = 0x6f16b9; continue; } // 6f16e8: jg 0x6f16b9
        pc = 0x6f16ea; continue;
      case 0x6f16ea:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6f16ea: cmp bx, -1
        if (!R.zf) { pc = 0x6f173f; continue; } // 6f16ee: jne 0x6f173f
        pc = 0x6f16f0; continue;
      case 0x6f16f0:
        R.push(0x4); // 6f16f0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f16f2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f16f7: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6f16fa: sub eax, 0
        if (R.zf) { pc = 0x6f171c; continue; } // 6f16fd: je 0x6f171c
        pc = 0x6f16ff; continue;
      case 0x6f16ff:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f16ff: dec eax
        if (!R.zf) { pc = 0x6f173f; continue; } // 6f1700: jne 0x6f173f
        pc = 0x6f1702; continue;
      case 0x6f1702:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1702: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1705: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f170b: push 0
        R.push(0xffffffff); // 6f170d: push -1
        R.push(0xffffffff); // 6f170f: push -1
        R.push((R.ecx >>> 0)); // 6f1711: push ecx
        R.push(0xffffffff); // 6f1712: push -1
        R.push((R.eax >>> 0)); // 6f1714: push eax
        R.push(0x20ec); // 6f1715: push 0x20ec
        pc = 0x6f1734; continue; // 6f171a: jmp 0x6f1734
      case 0x6f171c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f171c: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f171f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1725: push 0
        R.push(0xffffffff); // 6f1727: push -1
        R.push(0xffffffff); // 6f1729: push -1
        R.push((R.edx >>> 0)); // 6f172b: push edx
        R.push(0xffffffff); // 6f172c: push -1
        R.push((R.eax >>> 0)); // 6f172e: push eax
        R.push(0x20e9); // 6f172f: push 0x20e9
        pc = 0x6f1734; continue;
      case 0x6f1734:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1734: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f173a: call 0x6d6f70
        pc = 0x6f173f; continue;
      case 0x6f173f:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f173f: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (0x1f7a) | 0; // 6f1745: mov ebp, 0x1f7a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 6f174a: mov dword ptr [esp + 0x14], ebp
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6f174e: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1755: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 6f175b: mov dword ptr [ecx + 0x478a], esi
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6f1761: mov edx, dword ptr [edi + 0x69]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6f1764: add word ptr [edi + 0x35], 0xfe0c
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f176a: movsx eax, byte ptr [edx + 0x5a]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 6f176e: add eax, 6
        R.push((R.eax >>> 0)); // 6f1771: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1772: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1777: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f177a: test eax, eax
        if (!R.zf) { pc = 0x6f179f; continue; } // 6f177c: jne 0x6f179f
        pc = 0x6f177e; continue;
      case 0x6f177e:
        R.push(0x8); // 6f177e: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1780: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1785: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f1788: mov ecx, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f178a: neg al
        R.push((R.eax >>> 0)); // 6f178c: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f178d: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1792: test al, al
        if (R.zf) { pc = 0x6f179f; continue; } // 6f1794: je 0x6f179f
        pc = 0x6f1796; continue;
      case 0x6f1796:
        R.push(0x0); // 6f1796: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f1798: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f179a: call 0x6eecb0
        pc = 0x6f179f; continue;
      case 0x6f179f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f179f: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f17a2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f17a8: push 0
        R.push(0xffffffff); // 6f17aa: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f17ac: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f17b2: push -1
        R.push((R.edx >>> 0)); // 6f17b4: push edx
        R.push(0xffffffff); // 6f17b5: push -1
        R.push((R.eax >>> 0)); // 6f17b7: push eax
        R.push(0x1f7a); // 6f17b8: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f17bd: call 0x6d6f70
        pc = 0x6f17c2; continue;
      case 0x6f17c2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 6f17c2: cmp bx, -1
        if (R.cLE) { pc = 0x6f1ac7; continue; } // 6f17c6: jle 0x6f1ac7
        pc = 0x6f17cc; continue;
      case 0x6f17cc:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f17cc: mov eax, dword ptr [edi + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6f17cf: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6f17d5: push 0x40d00000
        R.push(0x2); // 6f17da: push 2
        R.push(0xb); // 6f17dc: push 0xb
        R.push((R.eax >>> 0)); // 6f17de: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6f17df: call 0x7c1e30
        R.ftol(); // 6f17e4: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f17e9: mov bl, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f17eb: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f17f1: test eax, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f17f3: mov byte ptr [esp + 0x13], bl
        if (R.zf) { pc = 0x6f1955; continue; } // 6f17f7: je 0x6f1955
        pc = 0x6f17fd; continue;
      case 0x6f17fd:
        R.ecx = (R.m.u32(((R.eax + 0x478e) | 0) >>> 0)) | 0; // 6f17fd: mov ecx, dword ptr [eax + 0x478e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f1803: test ecx, ecx
        if (R.zf) { pc = 0x6f1955; continue; } // 6f1805: je 0x6f1955
        pc = 0x6f180b; continue;
      case 0x6f180b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f180b: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f180f: cmp al, 5
        if (R.zf) { pc = 0x6f181b; continue; } // 6f1811: je 0x6f181b
        pc = 0x6f1813; continue;
      case 0x6f1813:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1813: cmp al, 4
        if (!R.zf) { pc = 0x6f1955; continue; } // 6f1815: jne 0x6f1955
        pc = 0x6f181b; continue;
      case 0x6f181b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f181b: mov al, byte ptr [esp + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f181f: cmp al, 0xa
        if (R.zf) { pc = 0x6f182f; continue; } // 6f1821: je 0x6f182f
        pc = 0x6f1823; continue;
      case 0x6f1823:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1823: cmp al, 5
        if (R.zf) { pc = 0x6f182f; continue; } // 6f1825: je 0x6f182f
        pc = 0x6f1827; continue;
      case 0x6f1827:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f1827: cmp al, 0xb
        if (!R.zf) { pc = 0x6f1955; continue; } // 6f1829: jne 0x6f1955
        pc = 0x6f182f; continue;
      case 0x6f182f:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6f182f: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1832: test eax, eax
        if (R.zf) { pc = 0x6f1955; continue; } // 6f1834: je 0x6f1955
        pc = 0x6f183a; continue;
      case 0x6f183a:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6f183a: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6f1840: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6f1842: cmp edx, ecx
        if (!R.cL) { pc = 0x6f1955; continue; } // 6f1844: jge 0x6f1955
        pc = 0x6f184a; continue;
      case 0x6f184a:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f184a: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f184d: test eax, eax
        if (R.zf) { pc = 0x6f1859; continue; } // 6f184f: je 0x6f1859
        pc = 0x6f1851; continue;
      case 0x6f1851:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 6f1851: cmp dword ptr [eax], ecx
        if (!R.cL) { pc = 0x6f1955; continue; } // 6f1853: jge 0x6f1955
        pc = 0x6f1859; continue;
      case 0x6f1859:
        R.eax = (R.m.u32(((R.edi + 0xf9) | 0) >>> 0)) | 0; // 6f1859: mov eax, dword ptr [edi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f185f: test eax, eax
        if (R.zf) { pc = 0x6f1955; continue; } // 6f1861: je 0x6f1955
        pc = 0x6f1867; continue;
      case 0x6f1867:
        R.push(0x0); // 6f1867: push 0
        R.push(0x0); // 6f1869: push 0
        R.push(0x1); // 6f186b: push 1
        R.push(0x0); // 6f186d: push 0
        R.push((R.eax >>> 0)); // 6f186f: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6f1870: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6f1875: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1878: test eax, eax
        if (!R.zf) { pc = 0x6f1955; continue; } // 6f187a: jne 0x6f1955
        pc = 0x6f1880; continue;
      case 0x6f1880:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6f1880: mov ecx, dword ptr [edi + 0x69]
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f1883: movsx ebp, bl
        R.edx = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f1886: movsx edx, byte ptr [ecx + 0x5b]
        R.eax = (((R.ebp + 0xa) | 0)) | 0; // 6f188a: lea eax, [ebp + 0xa]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f188d: cmp edx, eax
        if (!R.cL) { pc = 0x6f1955; continue; } // 6f188f: jge 0x6f1955
        pc = 0x6f1895; continue;
      case 0x6f1895:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1895: mov cl, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6f1899: mov bl, 0xf
        R.push(0x5); // 6f189b: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f189d: sub bl, cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f189f: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f18a4: mov ecx, dword ptr [edi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f18a7: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f18a9: add esp, 4
        R.sub(R.m.u8(((R.ecx + 0x1c) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6f18ac: cmp byte ptr [ecx + 0x1c], al
        if (R.cLE) { pc = 0x6f1955; continue; } // 6f18af: jle 0x6f1955
        pc = 0x6f18b5; continue;
      case 0x6f18b5:
        R.push(0x5); // 6f18b5: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f18b7: call 0x90cfc0
        R.edx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f18bc: mov edx, dword ptr [edi + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f18bf: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f18c1: add esp, 4
        R.sub(R.m.u8(((R.edx + 0x25) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6f18c4: cmp byte ptr [edx + 0x25], al
        if (R.cLE) { pc = 0x6f1955; continue; } // 6f18c7: jle 0x6f1955
        pc = 0x6f18cd; continue;
      case 0x6f18cd:
        R.push(0xdac); // 6f18cd: push 0xdac
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f18d2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6f18d7: mov ecx, dword ptr [edi + 0x6d]
        R.eax = (R.add((R.eax >>> 0), 0xbb8, 32)) | 0; // 6f18da: add eax, 0xbb8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f18df: add esp, 4
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6f18e2: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 0x6f1955; continue; } // 6f18e6: jle 0x6f1955
        pc = 0x6f18e8; continue;
      case 0x6f18e8:
        R.push(0x3); // 6f18e8: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f18ea: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f18ef: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f18f2: inc eax
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6f18f3: cmp ebp, eax
        if (R.cLE) { pc = 0x6f1955; continue; } // 6f18f5: jle 0x6f1955
        pc = 0x6f18f7; continue;
      case 0x6f18f7:
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 6f18f7: mov edx, dword ptr [edi + 0x69]
        R.ecx = (R.m.u32(((R.edi + 0xf9) | 0) >>> 0)) | 0; // 6f18fa: mov ecx, dword ptr [edi + 0xf9]
        R.push(0x19); // 6f1900: push 0x19
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6f1902: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 6f1904: mov dword ptr [esp + 0x54], eax
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6f1908: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f190a: mov eax, dword ptr [esi + 0x69]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 6f190d: mov dword ptr [esp + 0x58], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1911: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6f1914: mov ecx, dword ptr [eax]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 6f1916: lea eax, [esp + 0x54]
        R.m.w32(((R.esp + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 6f191a: mov dword ptr [esp + 0x69], ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f191e: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x0); // 6f1924: mov byte ptr [esp + 0x60], 0
        R.m.w8(((R.esp + 0x61) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f1929: mov byte ptr [esp + 0x61], dl
        R.m.w8(((R.esp + 0x62) | 0) >>> 0, 0x0); // 6f192d: mov byte ptr [esp + 0x62], 0
        R.m.w32(((R.esp + 0x63) | 0) >>> 0, 0xffffffff); // 6f1932: mov dword ptr [esp + 0x63], 0xffffffff
        R.m.w16(((R.esp + 0x67) | 0) >>> 0, 0x82); // 6f193a: mov word ptr [esp + 0x67], 0x82
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x0); // 6f1941: mov dword ptr [esp + 0x5c], 0
        R.ecx = (R.m.u32(((R.ecx + 0x478e) | 0) >>> 0)) | 0; // 6f1949: mov ecx, dword ptr [ecx + 0x478e]
        R.push((R.eax >>> 0)); // 6f194f: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6f1950: call 0x68d0d0
        pc = 0x6f1955; continue;
      case 0x6f1955:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1955: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x2c, 8); // 6f1959: cmp al, 0x2c
        if (R.zf) { pc = 0x6f1961; continue; } // 6f195b: je 0x6f1961
        pc = 0x6f195d; continue;
      case 0x6f195d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6f195d: cmp al, 0x2f
        if (!R.zf) { pc = 0x6f19cc; continue; } // 6f195f: jne 0x6f19cc
        pc = 0x6f1961; continue;
      case 0x6f1961:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1961: mov cl, byte ptr [esp + 0x30]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1965: test cl, cl
        if (R.zf) { pc = 0x6f19cc; continue; } // 6f1967: je 0x6f19cc
        pc = 0x6f1969; continue;
      case 0x6f1969:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1969: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f196c: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 6f196f: push 0
        R.push((R.edx >>> 0)); // 6f1971: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1972: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f1975: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1976: mov cl, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6f1979: cmp al, 0x2f
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f197b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1981: push edx
        R.push((R.ecx >>> 0)); // 6f1982: push ecx
        R.push((R.eax >>> 0)); // 6f1983: push eax
        if (!R.zf) { pc = 0x6f198d; continue; } // 6f1984: jne 0x6f198d
        pc = 0x6f1986; continue;
      case 0x6f1986:
        R.push(0x21da); // 6f1986: push 0x21da
        pc = 0x6f1992; continue; // 6f198b: jmp 0x6f1992
      case 0x6f198d:
        R.push(0x21d9); // 6f198d: push 0x21d9
        pc = 0x6f1992; continue;
      case 0x6f1992:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1992: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1998: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f199d: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f19a1: cmp al, 6
        if (R.zf) { pc = 0x6f19c2; continue; } // 6f19a3: je 0x6f19c2
        pc = 0x6f19a5; continue;
      case 0x6f19a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f19a5: cmp al, 3
        if (R.zf) { pc = 0x6f19c2; continue; } // 6f19a7: je 0x6f19c2
        pc = 0x6f19a9; continue;
      case 0x6f19a9:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f19a9: cmp al, 4
        if (R.zf) { pc = 0x6f19c2; continue; } // 6f19ab: je 0x6f19c2
        pc = 0x6f19ad; continue;
      case 0x6f19ad:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f19ad: cmp al, 5
        if (R.zf) { pc = 0x6f19c2; continue; } // 6f19af: je 0x6f19c2
        pc = 0x6f19b1; continue;
      case 0x6f19b1:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f19b1: mov ebp, dword ptr [esp + 0x14]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f19b5: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6f19d0; continue; } // 6f19ba: jne 0x6f19d0
        pc = 0x6f19bc; continue;
      case 0x6f19bc:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f19bc: mov byte ptr [edi + 0x16], 1
        pc = 0x6f19d0; continue; // 6f19c0: jmp 0x6f19d0
      case 0x6f19c2:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f19c2: mov ebp, dword ptr [esp + 0x14]
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f19c6: mov byte ptr [edi + 0x16], 1
        pc = 0x6f19d0; continue; // 6f19ca: jmp 0x6f19d0
      case 0x6f19cc:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f19cc: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6f19d0; continue;
      case 0x6f19d0:
        R.push(0x4); // 6f19d0: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f19d2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f19d7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f19da: test eax, eax
        if (!R.zf) { pc = 0x6f1a80; continue; } // 6f19dc: jne 0x6f1a80
        pc = 0x6f19e2; continue;
      case 0x6f19e2:
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f19e2: movsx edx, byte ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 6f19e7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f19e8: call 0x90cfc0
        R.push(0x14); // 6f19ed: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6f19ef: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f19f1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f19f6: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f19f9: cmp ebx, eax
        if (R.cLE) { pc = 0x6f1a5b; continue; } // 6f19fb: jle 0x6f1a5b
        pc = 0x6f19fd; continue;
      case 0x6f19fd:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f19fd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1a03: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1a06: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f1a08: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6f1a15; continue; } // 6f1a0e: jne 0x6f1a15
        pc = 0x6f1a10; continue;
      case 0x6f1a10:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6f1a10: mov edx, dword ptr [edx + 0x20]
        pc = 0x6f1a18; continue; // 6f1a13: jmp 0x6f1a18
      case 0x6f1a15:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f1a15: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6f1a18; continue;
      case 0x6f1a18:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6f1a18: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f1a1b: test ebx, ebx
        if (R.zf) { pc = 0x6f1a5b; continue; } // 6f1a1d: je 0x6f1a5b
        pc = 0x6f1a1f; continue;
      case 0x6f1a1f:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1a1f: test cl, cl
        if (!R.zf) { pc = 0x6f1a2e; continue; } // 6f1a21: jne 0x6f1a2e
        pc = 0x6f1a23; continue;
      case 0x6f1a23:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f1a23: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6f1a29: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6f1a37; continue; // 6f1a2c: jmp 0x6f1a37
      case 0x6f1a2e:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f1a2e: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f1a34: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6f1a37; continue;
      case 0x6f1a37:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6f1a37: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6f1a3a: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6f1a5b; continue; } // 6f1a3e: jne 0x6f1a5b
        pc = 0x6f1a40; continue;
      case 0x6f1a40:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1a40: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f1a46: push 0
        R.push(0xffffffff); // 6f1a48: push -1
        R.push(0xffffffff); // 6f1a4a: push -1
        R.push(0x0); // 6f1a4c: push 0
        R.push(0x0); // 6f1a4e: push 0
        R.push((R.eax >>> 0)); // 6f1a50: push eax
        R.push(0x20f5); // 6f1a51: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1a56: call 0x6d6f70
        pc = 0x6f1a5b; continue;
      case 0x6f1a5b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1a5b: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1a5e: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1a61: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1a67: push 0
        R.push(0xffffffff); // 6f1a69: push -1
        R.push(0xffffffff); // 6f1a6b: push -1
        R.push((R.edx >>> 0)); // 6f1a6d: push edx
        R.push((R.ecx >>> 0)); // 6f1a6e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1a6f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f1a75: push eax
        R.push(0x2109); // 6f1a76: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1a7b: call 0x6d6f70
        pc = 0x6f1a80; continue;
      case 0x6f1a80:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1a80: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1a83: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1a86: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1a8c: push 0
        R.push(0xffffffff); // 6f1a8e: push -1
        R.push(0xffffffff); // 6f1a90: push -1
        R.push((R.edx >>> 0)); // 6f1a92: push edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f1a93: mov edx, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 6f1a97: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1a98: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f1a9e: push eax
        R.push((R.edx >>> 0)); // 6f1a9f: push edx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1aa0: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1aa5: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1aa9: cmp al, 6
        if (R.zf) { pc = 0x6f1ab9; continue; } // 6f1aab: je 0x6f1ab9
        pc = 0x6f1aad; continue;
      case 0x6f1aad:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f1aad: cmp al, 3
        if (R.zf) { pc = 0x6f1ab9; continue; } // 6f1aaf: je 0x6f1ab9
        pc = 0x6f1ab1; continue;
      case 0x6f1ab1:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1ab1: cmp al, 4
        if (R.zf) { pc = 0x6f1ab9; continue; } // 6f1ab3: je 0x6f1ab9
        pc = 0x6f1ab5; continue;
      case 0x6f1ab5:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1ab5: cmp al, 5
        if (!R.zf) { pc = 0x6f1ac7; continue; } // 6f1ab7: jne 0x6f1ac7
        pc = 0x6f1ab9; continue;
      case 0x6f1ab9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1ab9: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1abf: push 0
        R.push((R.edi >>> 0)); // 6f1ac1: push edi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6f1ac2: call 0x6cda20
        pc = 0x6f1ac7; continue;
      case 0x6f1ac7:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f1ac7: cmp bp, 0x1f7a
        if (R.zf) { pc = 0x6f1c5f; continue; } // 6f1acc: je 0x6f1c5f
        pc = 0x6f1ad2; continue;
      case 0x6f1ad2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1ad2: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1ad8: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ada: mov al, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f1ae0: mov byte ptr [esp + 0x20], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ae4: mov al, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6f1ae7: mov edx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6f1aeb: push edx
        R.push((R.eax >>> 0)); // 6f1aec: push eax
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6f1aed: call 0x6ceb90
        R.ebx = ((R.eax >>> 0)) | 0; // 6f1af2: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f1af4: test ebx, ebx
        if (!R.zf) { pc = 0x6f1b10; continue; } // 6f1af6: jne 0x6f1b10
        pc = 0x6f1af8; continue;
      case 0x6f1af8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1af8: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1afb: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ebx >>> 0)); // 6f1b01: push ebx
        R.push(0xffffffff); // 6f1b02: push -1
        R.push(0xffffffff); // 6f1b04: push -1
        R.push((R.ecx >>> 0)); // 6f1b06: push ecx
        R.push(0xffffffff); // 6f1b07: push -1
        R.push((R.eax >>> 0)); // 6f1b09: push eax
        R.push((R.ebp >>> 0)); // 6f1b0a: push ebp
        pc = 0x6f1c54; continue; // 6f1b0b: jmp 0x6f1c54
      case 0x6f1b10:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b10: mov al, byte ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b14: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6f1b17: push 0
        R.push(0xffffffff); // 6f1b19: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f1b1b: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1b1d: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f1b23: push -1
        R.push((R.edx >>> 0)); // 6f1b25: push edx
        if (!R.zf) { pc = 0x6f1b34; continue; } // 6f1b26: jne 0x6f1b34
        pc = 0x6f1b28; continue;
      case 0x6f1b28:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b28: mov cl, byte ptr [ebx + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1b2b: push ecx
        R.push((R.eax >>> 0)); // 6f1b2c: push eax
        R.push(0x21e2); // 6f1b2d: push 0x21e2
        pc = 0x6f1b38; continue; // 6f1b32: jmp 0x6f1b38
      case 0x6f1b34:
        R.push(0xffffffff); // 6f1b34: push -1
        R.push((R.eax >>> 0)); // 6f1b36: push eax
        R.push((R.ebp >>> 0)); // 6f1b37: push ebp
        pc = 0x6f1b38; continue;
      case 0x6f1b38:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1b38: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1b3e: call 0x6d6f70
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f79, 16); // 6f1b43: cmp bp, 0x1f79
        if (!R.zf) { pc = 0x6f1c5f; continue; } // 6f1b48: jne 0x6f1c5f
        pc = 0x6f1b4e; continue;
      case 0x6f1b4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b4e: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1b52: test al, al
        if (!R.zf) { pc = 0x6f1c5f; continue; } // 6f1b54: jne 0x6f1c5f
        pc = 0x6f1b5a; continue;
      case 0x6f1b5a:
        R.sub(R.m.u8(((R.esp + 0x24) | 0) >>> 0), 0x7, 8); // 6f1b5a: cmp byte ptr [esp + 0x24], 7
        if (!R.zf) { pc = 0x6f1bda; continue; } // 6f1b5f: jne 0x6f1bda
        pc = 0x6f1b61; continue;
      case 0x6f1b61:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b61: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f1b64: cmp dl, 1
        if (!R.zf) { pc = 0x6f1b73; continue; } // 6f1b67: jne 0x6f1b73
        pc = 0x6f1b69; continue;
      case 0x6f1b69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b69: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1b6f: cmp al, 4
        if (R.cL) { pc = 0x6f1b89; continue; } // 6f1b71: jl 0x6f1b89
        pc = 0x6f1b73; continue;
      case 0x6f1b73:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f1b73: test dl, dl
        if (!R.zf) { pc = 0x6f1c5f; continue; } // 6f1b75: jne 0x6f1c5f
        pc = 0x6f1b7b; continue;
      case 0x6f1b7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b7b: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6f1b81: cmp al, 7
        if (R.cLE) { pc = 0x6f1c5f; continue; } // 6f1b83: jle 0x6f1c5f
        pc = 0x6f1b89; continue;
      case 0x6f1b89:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1b89: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f1b8f: test dl, dl
        if (!R.zf) { pc = 0x6f1bab; continue; } // 6f1b91: jne 0x6f1bab
        pc = 0x6f1b93; continue;
      case 0x6f1b93:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f1b93: cmp cl, 2
        if (R.cL) { pc = 0x6f1bc1; continue; } // 6f1b96: jl 0x6f1bc1
        pc = 0x6f1b98; continue;
      case 0x6f1b98:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f1b98: cmp cl, 6
        if (!R.cLE) { pc = 0x6f1bc1; continue; } // 6f1b9b: jg 0x6f1bc1
        pc = 0x6f1b9d; continue;
      case 0x6f1b9d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f1b9d: cmp al, 0xa
        if (R.cL) { pc = 0x6f1bc1; continue; } // 6f1b9f: jl 0x6f1bc1
        pc = 0x6f1ba1; continue;
      case 0x6f1ba1:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f1ba1: cmp al, 0xb
        if (R.cLE) { pc = 0x6f1c5f; continue; } // 6f1ba3: jle 0x6f1c5f
        pc = 0x6f1ba9; continue;
      case 0x6f1ba9:
        pc = 0x6f1bc1; continue; // 6f1ba9: jmp 0x6f1bc1
      case 0x6f1bab:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f1bab: cmp cl, 2
        if (R.cL) { pc = 0x6f1bc1; continue; } // 6f1bae: jl 0x6f1bc1
        pc = 0x6f1bb0; continue;
      case 0x6f1bb0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f1bb0: cmp cl, 6
        if (!R.cLE) { pc = 0x6f1bc1; continue; } // 6f1bb3: jg 0x6f1bc1
        pc = 0x6f1bb5; continue;
      case 0x6f1bb5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1bb5: test al, al
        if (R.cL) { pc = 0x6f1bc1; continue; } // 6f1bb7: jl 0x6f1bc1
        pc = 0x6f1bb9; continue;
      case 0x6f1bb9:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f1bb9: cmp al, 1
        if (R.cLE) { pc = 0x6f1c5f; continue; } // 6f1bbb: jle 0x6f1c5f
        pc = 0x6f1bc1; continue;
      case 0x6f1bc1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1bc1: mov cl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1bc4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1bca: push 0
        R.push(0xffffffff); // 6f1bcc: push -1
        R.push(0xffffffff); // 6f1bce: push -1
        R.push((R.edx >>> 0)); // 6f1bd0: push edx
        R.push((R.ecx >>> 0)); // 6f1bd1: push ecx
        R.push((R.eax >>> 0)); // 6f1bd2: push eax
        R.push(0x21e1); // 6f1bd3: push 0x21e1
        pc = 0x6f1c54; continue; // 6f1bd8: jmp 0x6f1c54
      case 0x6f1bda:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1bda: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1be0: cmp al, 2
        if (R.cL) { pc = 0x6f1be8; continue; } // 6f1be2: jl 0x6f1be8
        pc = 0x6f1be4; continue;
      case 0x6f1be4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1be4: cmp al, 6
        if (R.cLE) { pc = 0x6f1c1f; continue; } // 6f1be6: jle 0x6f1c1f
        pc = 0x6f1be8; continue;
      case 0x6f1be8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1be8: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f1beb: cmp cl, 1
        if (!R.zf) { pc = 0x6f1bf9; continue; } // 6f1bee: jne 0x6f1bf9
        pc = 0x6f1bf0; continue;
      case 0x6f1bf0:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6f1bf0: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6f1c06; continue; } // 6f1bf7: jl 0x6f1c06
        pc = 0x6f1bf9; continue;
      case 0x6f1bf9:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1bf9: test cl, cl
        if (!R.zf) { pc = 0x6f1c1f; continue; } // 6f1bfb: jne 0x6f1c1f
        pc = 0x6f1bfd; continue;
      case 0x6f1bfd:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6f1bfd: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6f1c1f; continue; } // 6f1c04: jle 0x6f1c1f
        pc = 0x6f1c06; continue;
      case 0x6f1c06:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c06: mov dl, byte ptr [ebx + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1c09: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1c0f: push 0
        R.push(0xffffffff); // 6f1c11: push -1
        R.push(0xffffffff); // 6f1c13: push -1
        R.push((R.ecx >>> 0)); // 6f1c15: push ecx
        R.push((R.edx >>> 0)); // 6f1c16: push edx
        R.push((R.eax >>> 0)); // 6f1c17: push eax
        R.push(0x21df); // 6f1c18: push 0x21df
        pc = 0x6f1c54; continue; // 6f1c1d: jmp 0x6f1c54
      case 0x6f1c1f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c1f: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f1c22: cmp cl, 1
        if (!R.zf) { pc = 0x6f1c30; continue; } // 6f1c25: jne 0x6f1c30
        pc = 0x6f1c27; continue;
      case 0x6f1c27:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6f1c27: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6f1c3d; continue; } // 6f1c2e: jl 0x6f1c3d
        pc = 0x6f1c30; continue;
      case 0x6f1c30:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1c30: test cl, cl
        if (!R.zf) { pc = 0x6f1c5f; continue; } // 6f1c32: jne 0x6f1c5f
        pc = 0x6f1c34; continue;
      case 0x6f1c34:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6f1c34: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6f1c5f; continue; } // 6f1c3b: jle 0x6f1c5f
        pc = 0x6f1c3d; continue;
      case 0x6f1c3d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1c3d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1c43: push 0
        R.push(0xffffffff); // 6f1c45: push -1
        R.push(0xffffffff); // 6f1c47: push -1
        R.push((R.ecx >>> 0)); // 6f1c49: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c4a: mov cl, byte ptr [ebx + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1c4d: push ecx
        R.push((R.eax >>> 0)); // 6f1c4e: push eax
        R.push(0x21e0); // 6f1c4f: push 0x21e0
        pc = 0x6f1c54; continue;
      case 0x6f1c54:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1c54: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1c5a: call 0x6d6f70
        pc = 0x6f1c5f; continue;
      case 0x6f1c5f:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f1c5f: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1c63: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f1c69: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f1c6a: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1c6f: test al, al
        if (!R.zf) { pc = 0x6f1dde; continue; } // 6f1c71: jne 0x6f1dde
        pc = 0x6f1c77; continue;
      case 0x6f1c77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c77: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1c7b: test al, al
        if (R.zf) { pc = 0x6f1d03; continue; } // 6f1c7d: je 0x6f1d03
        pc = 0x6f1c83; continue;
      case 0x6f1c83:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c83: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1c86: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1c89: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1c8f: push 0
        R.push(0xffffffff); // 6f1c91: push -1
        R.push(0xffffffff); // 6f1c93: push -1
        R.push((R.ecx >>> 0)); // 6f1c95: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1c96: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f1c9c: push edx
        R.push((R.eax >>> 0)); // 6f1c9d: push eax
        R.push(0x20dd); // 6f1c9e: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1ca3: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ca8: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1cac: cmp al, 4
        if (R.zf) { pc = 0x6f1cb4; continue; } // 6f1cae: je 0x6f1cb4
        pc = 0x6f1cb0; continue;
      case 0x6f1cb0:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1cb0: cmp al, 5
        if (!R.zf) { pc = 0x6f1cbc; continue; } // 6f1cb2: jne 0x6f1cbc
        pc = 0x6f1cb4; continue;
      case 0x6f1cb4:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 6f1cb4: mov byte ptr [edi + 0x16], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1cb8: mov al, byte ptr [esp + 0x24]
        pc = 0x6f1cbc; continue;
      case 0x6f1cbc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1cbc: cmp al, 6
        if (R.zf) { pc = 0x6f1cd7; continue; } // 6f1cbe: je 0x6f1cd7
        pc = 0x6f1cc0; continue;
      case 0x6f1cc0:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f1cc0: cmp al, 3
        if (R.zf) { pc = 0x6f1cd7; continue; } // 6f1cc2: je 0x6f1cd7
        pc = 0x6f1cc4; continue;
      case 0x6f1cc4:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1cc4: cmp al, 4
        if (R.zf) { pc = 0x6f1cd7; continue; } // 6f1cc6: je 0x6f1cd7
        pc = 0x6f1cc8; continue;
      case 0x6f1cc8:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1cc8: cmp al, 5
        if (R.zf) { pc = 0x6f1cd7; continue; } // 6f1cca: je 0x6f1cd7
        pc = 0x6f1ccc; continue;
      case 0x6f1ccc:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f1ccc: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6f1dc4; continue; } // 6f1cd1: jne 0x6f1dc4
        pc = 0x6f1cd7; continue;
      case 0x6f1cd7:
        R.push(0x2); // 6f1cd7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1cd9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1cde: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1ce1: test eax, eax
        if (!R.zf) { pc = 0x6f1dc4; continue; } // 6f1ce3: jne 0x6f1dc4
        pc = 0x6f1ce9; continue;
      case 0x6f1ce9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ce9: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1cec: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1cf2: test cl, cl
        R.push(0x0); // 6f1cf4: push 0
        R.push(0xffffffff); // 6f1cf6: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f1cf8: sete cl
        R.push(0xffffffff); // 6f1cfb: push -1
        R.push((R.ecx >>> 0)); // 6f1cfd: push ecx
        pc = 0x6f1db1; continue; // 6f1cfe: jmp 0x6f1db1
      case 0x6f1d03:
        R.push(0x9); // 6f1d03: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1d05: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1d0a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1d0d: test eax, eax
        if (!R.zf) { pc = 0x6f1dc4; continue; } // 6f1d0f: jne 0x6f1dc4
        pc = 0x6f1d15; continue;
      case 0x6f1d15:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1d15: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1d18: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f1d1e: test dl, dl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1d20: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f1d26: push 0
        R.push(0xffffffff); // 6f1d28: push -1
        R.push(0xffffffff); // 6f1d2a: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f1d2c: sete dl
        R.push((R.edx >>> 0)); // 6f1d2f: push edx
        R.push(0xffffffff); // 6f1d30: push -1
        R.push((R.eax >>> 0)); // 6f1d32: push eax
        R.push(0x20df); // 6f1d33: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1d38: call 0x6d6f70
        R.push(0x3); // 6f1d3d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1d3f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1d44: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1d47: test eax, eax
        if (!R.zf) { pc = 0x6f1d73; continue; } // 6f1d49: jne 0x6f1d73
        pc = 0x6f1d4b; continue;
      case 0x6f1d4b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1d4b: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1d4e: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f1d54: test bl, bl
        R.push(0x0); // 6f1d56: push 0
        R.push(0xffffffff); // 6f1d58: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f1d5a: sete cl
        R.push(0xffffffff); // 6f1d5d: push -1
        R.push((R.ecx >>> 0)); // 6f1d5f: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1d60: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f1d66: push -1
        R.push((R.eax >>> 0)); // 6f1d68: push eax
        R.push(0x20e0); // 6f1d69: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1d6e: call 0x6d6f70
        pc = 0x6f1d73; continue;
      case 0x6f1d73:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1d73: mov al, byte ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1d77: cmp al, 6
        if (R.zf) { pc = 0x6f1d8e; continue; } // 6f1d79: je 0x6f1d8e
        pc = 0x6f1d7b; continue;
      case 0x6f1d7b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f1d7b: cmp al, 3
        if (R.zf) { pc = 0x6f1d8e; continue; } // 6f1d7d: je 0x6f1d8e
        pc = 0x6f1d7f; continue;
      case 0x6f1d7f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f1d7f: cmp al, 4
        if (R.zf) { pc = 0x6f1d8e; continue; } // 6f1d81: je 0x6f1d8e
        pc = 0x6f1d83; continue;
      case 0x6f1d83:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f1d83: cmp al, 5
        if (R.zf) { pc = 0x6f1d8e; continue; } // 6f1d85: je 0x6f1d8e
        pc = 0x6f1d87; continue;
      case 0x6f1d87:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f1d87: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6f1dc4; continue; } // 6f1d8c: jne 0x6f1dc4
        pc = 0x6f1d8e; continue;
      case 0x6f1d8e:
        R.push(0x2); // 6f1d8e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1d90: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1d95: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1d98: test eax, eax
        if (!R.zf) { pc = 0x6f1dc4; continue; } // 6f1d9a: jne 0x6f1dc4
        pc = 0x6f1d9c; continue;
      case 0x6f1d9c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1d9c: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1d9f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f1da5: test cl, cl
        R.push(0x0); // 6f1da7: push 0
        R.push(0xffffffff); // 6f1da9: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f1dab: sete dl
        R.push(0xffffffff); // 6f1dae: push -1
        R.push((R.edx >>> 0)); // 6f1db0: push edx
        pc = 0x6f1db1; continue;
      case 0x6f1db1:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f1db1: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f1db7: push -1
        R.push((R.eax >>> 0)); // 6f1db9: push eax
        R.push(0x20d9); // 6f1dba: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f1dbf: call 0x6d6f70
        pc = 0x6f1dc4; continue;
      case 0x6f1dc4:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6f1dc4: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1dc8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f1dce: push eax
        R.push((R.edi >>> 0)); // 6f1dcf: push edi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 6f1dd0: call 0x6bb8d0
        R.push(0x0); // 6f1dd5: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f1dd7: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6f1dd9: call 0x716e10
        pc = 0x6f1dde; continue;
      case 0x6f1dde:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1dde: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1de4: mov dl, byte ptr [esi + 0x102]
        R.m.w8(((R.ecx + 0x8ea7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f1dea: mov byte ptr [ecx + 0x8ea7], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1df0: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1df6: mov cl, byte ptr [esi + 0x103]
        R.m.w8(((R.eax + 0x8ea8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f1dfc: mov byte ptr [eax + 0x8ea8], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1e02: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1e08: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f1e0b: mov byte ptr [edx + 0x8eae], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1e11: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, 0x0); // 6f1e17: mov dword ptr [ecx + 0xf582], 0
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6f1e21: add word ptr [edi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 6f1e26: pop edi
        R.esi = (R.pop()) | 0; // 6f1e27: pop esi
        R.ebp = (R.pop()) | 0; // 6f1e28: pop ebp
        R.ebx = (R.pop()) | 0; // 6f1e29: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f1e2a: add esp, 0x25c
        return R.ret(5); // 6f1e30: ret 0x14
      case 0x6f1e33:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1e33: cmp al, 2
        if (R.cL) { pc = 0x6f1e49; continue; } // 6f1e35: jl 0x6f1e49
        pc = 0x6f1e37; continue;
      case 0x6f1e37:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1e37: cmp al, 6
        if (!R.cLE) { pc = 0x6f1e49; continue; } // 6f1e39: jg 0x6f1e49
        pc = 0x6f1e3b; continue;
      case 0x6f1e3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1e3b: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1e41: test al, al
        if (R.cL) { pc = 0x6f1e49; continue; } // 6f1e43: jl 0x6f1e49
        pc = 0x6f1e45; continue;
      case 0x6f1e45:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f1e45: cmp al, 1
        if (R.cLE) { pc = 0x6f1e51; continue; } // 6f1e47: jle 0x6f1e51
        pc = 0x6f1e49; continue;
      case 0x6f1e49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1e49: mov al, byte ptr [esp + 0x48]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1e4d: test al, al
        if (R.zf) { pc = 0x6f1e59; continue; } // 6f1e4f: je 0x6f1e59
        pc = 0x6f1e51; continue;
      case 0x6f1e51:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 6f1e51: mov dword ptr [esp + 0x1c], 1
        pc = 0x6f1e59; continue;
      case 0x6f1e59:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6f1e59: movsx dx, byte ptr [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1e5f: mov bl, byte ptr [edi + 4]
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f1e62: mov word ptr [edi + 0x198], dx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f1e69: inc bl
        R.push((R.edi >>> 0)); // 6f1e6b: push edi
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f1e6c: mov byte ptr [edi + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1e6f: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f1e75: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 6f1e7a: test al, 0x30
        if (R.zf) { pc = 0x6f1e9b; continue; } // 6f1e7c: je 0x6f1e9b
        pc = 0x6f1e7e; continue;
      case 0x6f1e7e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1e7e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f1e84: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f1e85: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6f1e8a: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6f1e8f: test ax, ax
        if (R.zf) { pc = 0x6f1e9b; continue; } // 6f1e92: je 0x6f1e9b
        pc = 0x6f1e94; continue;
      case 0x6f1e94:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffc5, 16)); // 6f1e94: add word ptr [edi + 0x35], -0x3b
        pc = 0x6f1ea6; continue; // 6f1e99: jmp 0x6f1ea6
      case 0x6f1e9b:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffba, 16)); // 6f1e9b: add word ptr [edi + 0x35], -0x46
        pc = 0x6f1ea6; continue; // 6f1ea0: jmp 0x6f1ea6
      case 0x6f1ea2:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f1ea2: mov ebp, dword ptr [esp + 0x18]
        pc = 0x6f1ea6; continue;
      case 0x6f1ea6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ea6: mov al, byte ptr [esi + 0x1d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1ea9: test al, al
        if (!R.zf) { pc = 0x6f39af; continue; } // 6f1eab: jne 0x6f39af
        pc = 0x6f1eb1; continue;
      case 0x6f1eb1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1eb1: mov bl, byte ptr [esp + 0x280]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f1eb8: cmp bl, 4
        if (R.zf) { pc = 0x6f1efa; continue; } // 6f1ebb: je 0x6f1efa
        pc = 0x6f1ebd; continue;
      case 0x6f1ebd:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1, 16); // 6f1ebd: cmp bp, 1
        if (!R.cL) { pc = 0x6f1efa; continue; } // 6f1ec1: jge 0x6f1efa
        pc = 0x6f1ec3; continue;
      case 0x6f1ec3:
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6f1ec3: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * 5.0; // 6f1ec9: fmul dword ptr [0x968990]
        R.st[0] = R.st[0] + 75.0; // 6f1ecf: fadd dword ptr [0x96d750]
        R.ftol(); // 6f1ed5: call 0x945640
        R.push((R.eax >>> 0)); // 6f1eda: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1edb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1ee0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1ee3: test eax, eax
        if (!R.zf) { pc = 0x6f1efa; continue; } // 6f1ee5: jne 0x6f1efa
        pc = 0x6f1ee7; continue;
      case 0x6f1ee7:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f1ee7: test edi, edi
        if (R.zf) { pc = 0x6f39af; continue; } // 6f1ee9: je 0x6f39af
        pc = 0x6f1eef; continue;
      case 0x6f1eef:
        R.sub(R.m.u16(((R.esp + 0x38) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 6f1eef: cmp word ptr [esp + 0x38], bp
        if (R.cL) { pc = 0x6f39af; continue; } // 6f1ef4: jl 0x6f39af
        pc = 0x6f1efa; continue;
      case 0x6f1efa:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f1efa: test edi, edi
        if (R.zf) { pc = 0x6f283a; continue; } // 6f1efc: je 0x6f283a
        pc = 0x6f1f02; continue;
      case 0x6f1f02:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 6f1f02: cmp bp, word ptr [esp + 0x38]
        if (!R.cLE) { pc = 0x6f283a; continue; } // 6f1f07: jg 0x6f283a
        pc = 0x6f1f0d; continue;
      case 0x6f1f0d:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6f1f0d: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1f11: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f1f17: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f1f18: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1f1d: test al, al
        if (!R.zf) { pc = 0x6f1f3b; continue; } // 6f1f1f: jne 0x6f1f3b
        pc = 0x6f1f21; continue;
      case 0x6f1f21:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1f21: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1f25: test al, al
        if (!R.zf) { pc = 0x6f1f3b; continue; } // 6f1f27: jne 0x6f1f3b
        pc = 0x6f1f29; continue;
      case 0x6f1f29:
        R.ecx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f1f29: movsx ecx, word ptr [edi + 0x31]
        R.push((R.ecx >>> 0)); // 6f1f2d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1f2e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1f33: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f1f36: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f1f5e; continue; } // 6f1f39: jge 0x6f1f5e
        pc = 0x6f1f3b; continue;
      case 0x6f1f3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1f3b: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f1f3e: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1f40: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x6f1f97; continue; } // 6f1f46: jne 0x6f1f97
        pc = 0x6f1f48; continue;
      case 0x6f1f48:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1f48: cmp al, 2
        if (R.cL) { pc = 0x6f1f5e; continue; } // 6f1f4a: jl 0x6f1f5e
        pc = 0x6f1f4c; continue;
      case 0x6f1f4c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1f4c: cmp al, 6
        if (!R.cLE) { pc = 0x6f1f5e; continue; } // 6f1f4e: jg 0x6f1f5e
        pc = 0x6f1f50; continue;
      case 0x6f1f50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1f50: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f1f56: cmp al, 0xa
        if (R.cL) { pc = 0x6f1f5e; continue; } // 6f1f58: jl 0x6f1f5e
        pc = 0x6f1f5a; continue;
      case 0x6f1f5a:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f1f5a: cmp al, 0xb
        if (R.cLE) { pc = 0x6f1fad; continue; } // 6f1f5c: jle 0x6f1fad
        pc = 0x6f1f5e; continue;
      case 0x6f1f5e:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f1f5e: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f1f63: dec eax
        R.sub((R.eax >>> 0), 0x2c, 32); // 6f1f64: cmp eax, 0x2c
        if (!R.cBE) { pc = 0x6f2279; continue; } // 6f1f67: ja 0x6f2279
        pc = 0x6f1f6d; continue;
      case 0x6f1f6d:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f1f6d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f437c_1u, 0x6f437c, 1, ((R.eax + 0x6f437c) | 0))) & 0xff) << 0)) | 0; // 6f1f6f: mov dl, byte ptr [eax + 0x6f437c]
        pc = [0x6f1f7c, 0x6f2210, 0x6f2230, 0x6f21f0, 0x6f2250, 0x6f2279][R.edx >>> 0]; continue; // 6f1f75: jmp dword ptr [edx*4 + 0x6f4364]
      case 0x6f1f7c:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6f1f7c: mov eax, dword ptr [esp + 0x38]
        R.ecx = ((R.edi >>> 0)) | 0; // 6f1f80: mov ecx, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6f1f82: sub eax, ebp
        R.push((R.eax >>> 0)); // 6f1f84: push eax
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 6f1f85: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1f8a: test eax, eax
        if (R.zf) { pc = 0x6f42b6; continue; } // 6f1f8c: je 0x6f42b6
        pc = 0x6f1f92; continue;
      case 0x6f1f92:
        pc = 0x6f2279; continue; // 6f1f92: jmp 0x6f2279
      case 0x6f1f97:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f1f97: cmp al, 2
        if (R.cL) { pc = 0x6f1f5e; continue; } // 6f1f99: jl 0x6f1f5e
        pc = 0x6f1f9b; continue;
      case 0x6f1f9b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f1f9b: cmp al, 6
        if (!R.cLE) { pc = 0x6f1f5e; continue; } // 6f1f9d: jg 0x6f1f5e
        pc = 0x6f1f9f; continue;
      case 0x6f1f9f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1f9f: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f1fa5: test al, al
        if (R.cL) { pc = 0x6f1f5e; continue; } // 6f1fa7: jl 0x6f1f5e
        pc = 0x6f1fa9; continue;
      case 0x6f1fa9:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f1fa9: cmp al, 1
        if (!R.cLE) { pc = 0x6f1f5e; continue; } // 6f1fab: jg 0x6f1f5e
        pc = 0x6f1fad; continue;
      case 0x6f1fad:
        R.push(0x2); // 6f1fad: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f1faf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f1fb4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f1fb7: test eax, eax
        if (!R.zf) { pc = 0x6f1f5e; continue; } // 6f1fb9: jne 0x6f1f5e
        pc = 0x6f1fbb; continue;
      case 0x6f1fbb:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f1fbb: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f1fc0: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6f1fc1: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6f214e; continue; } // 6f1fc4: ja 0x6f214e
        pc = 0x6f1fca; continue;
      case 0x6f1fca:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f1fca: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f43dc_1u, 0x6f43dc, 1, ((R.eax + 0x6f43dc) | 0))) & 0xff) << 0)) | 0; // 6f1fcc: mov dl, byte ptr [eax + 0x6f43dc]
        pc = [0x6f20ce, 0x6f212e, 0x6f2065, 0x6f20ee, 0x6f2088, 0x6f20ab, 0x6f1ffc, 0x6f201f, 0x6f2042, 0x6f1fd9, 0x6f210e, 0x6f214e][R.edx >>> 0]; continue; // 6f1fd2: jmp dword ptr [edx*4 + 0x6f43ac]
      case 0x6f1fd9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1fd9: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1fdc: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f1fdf: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f1fe5: push 0
        R.push((R.ecx >>> 0)); // 6f1fe7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1fe8: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f1feb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1fec: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f1fef: push ecx
        R.push((R.edx >>> 0)); // 6f1ff0: push edx
        R.push((R.eax >>> 0)); // 6f1ff1: push eax
        R.push(0x1fea); // 6f1ff2: push 0x1fea
        pc = 0x6f216c; continue; // 6f1ff7: jmp 0x6f216c
      case 0x6f1ffc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1ffc: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f1fff: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2002: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2008: push 0
        R.push((R.ecx >>> 0)); // 6f200a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f200b: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f200e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f200f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2012: push ecx
        R.push((R.edx >>> 0)); // 6f2013: push edx
        R.push((R.eax >>> 0)); // 6f2014: push eax
        R.push(0x1feb); // 6f2015: push 0x1feb
        pc = 0x6f216c; continue; // 6f201a: jmp 0x6f216c
      case 0x6f201f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f201f: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2022: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2025: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f202b: push 0
        R.push((R.ecx >>> 0)); // 6f202d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f202e: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2031: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2032: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2035: push ecx
        R.push((R.edx >>> 0)); // 6f2036: push edx
        R.push((R.eax >>> 0)); // 6f2037: push eax
        R.push(0x1fec); // 6f2038: push 0x1fec
        pc = 0x6f216c; continue; // 6f203d: jmp 0x6f216c
      case 0x6f2042:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2042: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2045: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2048: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f204e: push 0
        R.push((R.ecx >>> 0)); // 6f2050: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2051: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2054: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2055: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2058: push ecx
        R.push((R.edx >>> 0)); // 6f2059: push edx
        R.push((R.eax >>> 0)); // 6f205a: push eax
        R.push(0x1fed); // 6f205b: push 0x1fed
        pc = 0x6f216c; continue; // 6f2060: jmp 0x6f216c
      case 0x6f2065:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2065: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2068: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f206b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2071: push 0
        R.push((R.ecx >>> 0)); // 6f2073: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2074: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2077: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2078: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f207b: push ecx
        R.push((R.edx >>> 0)); // 6f207c: push edx
        R.push((R.eax >>> 0)); // 6f207d: push eax
        R.push(0x1fee); // 6f207e: push 0x1fee
        pc = 0x6f216c; continue; // 6f2083: jmp 0x6f216c
      case 0x6f2088:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2088: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f208b: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f208e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2094: push 0
        R.push((R.ecx >>> 0)); // 6f2096: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2097: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f209a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f209b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f209e: push ecx
        R.push((R.edx >>> 0)); // 6f209f: push edx
        R.push((R.eax >>> 0)); // 6f20a0: push eax
        R.push(0x1ff2); // 6f20a1: push 0x1ff2
        pc = 0x6f216c; continue; // 6f20a6: jmp 0x6f216c
      case 0x6f20ab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20ab: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20ae: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f20b1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f20b7: push 0
        R.push((R.ecx >>> 0)); // 6f20b9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20ba: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f20bd: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20be: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f20c1: push ecx
        R.push((R.edx >>> 0)); // 6f20c2: push edx
        R.push((R.eax >>> 0)); // 6f20c3: push eax
        R.push(0x1fef); // 6f20c4: push 0x1fef
        pc = 0x6f216c; continue; // 6f20c9: jmp 0x6f216c
      case 0x6f20ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20ce: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20d1: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f20d4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f20da: push 0
        R.push((R.ecx >>> 0)); // 6f20dc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20dd: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f20e0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20e1: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f20e4: push ecx
        R.push((R.edx >>> 0)); // 6f20e5: push edx
        R.push((R.eax >>> 0)); // 6f20e6: push eax
        R.push(0x1ff1); // 6f20e7: push 0x1ff1
        pc = 0x6f216c; continue; // 6f20ec: jmp 0x6f216c
      case 0x6f20ee:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20ee: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20f1: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f20f4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f20fa: push 0
        R.push((R.ecx >>> 0)); // 6f20fc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f20fd: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2100: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2101: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2104: push ecx
        R.push((R.edx >>> 0)); // 6f2105: push edx
        R.push((R.eax >>> 0)); // 6f2106: push eax
        R.push(0x1ff0); // 6f2107: push 0x1ff0
        pc = 0x6f216c; continue; // 6f210c: jmp 0x6f216c
      case 0x6f210e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f210e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2111: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2114: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f211a: push 0
        R.push((R.ecx >>> 0)); // 6f211c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f211d: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2120: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2121: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2124: push ecx
        R.push((R.edx >>> 0)); // 6f2125: push edx
        R.push((R.eax >>> 0)); // 6f2126: push eax
        R.push(0x1ff3); // 6f2127: push 0x1ff3
        pc = 0x6f216c; continue; // 6f212c: jmp 0x6f216c
      case 0x6f212e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f212e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2131: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2134: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f213a: push 0
        R.push((R.ecx >>> 0)); // 6f213c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f213d: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2140: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2141: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2144: push ecx
        R.push((R.edx >>> 0)); // 6f2145: push edx
        R.push((R.eax >>> 0)); // 6f2146: push eax
        R.push(0x1ff4); // 6f2147: push 0x1ff4
        pc = 0x6f216c; continue; // 6f214c: jmp 0x6f216c
      case 0x6f214e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f214e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2151: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2154: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f215a: push 0
        R.push((R.ecx >>> 0)); // 6f215c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f215d: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2160: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2161: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2164: push ecx
        R.push((R.edx >>> 0)); // 6f2165: push edx
        R.push((R.eax >>> 0)); // 6f2166: push eax
        R.push(0x1fe9); // 6f2167: push 0x1fe9
        pc = 0x6f216c; continue;
      case 0x6f216c:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f216c: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2172: call 0x6d6f70
        R.push(0x32); // 6f2177: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2179: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f217e: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 6f2181: cmp eax, 0xa
        if (!R.cBE) { pc = 0x6f21d1; continue; } // 6f2184: ja 0x6f21d1
        pc = 0x6f2186; continue;
      case 0x6f2186:
        pc = [0x6f218d, 0x6f21af, 0x6f218d, 0x6f21d1, 0x6f218d, 0x6f21d1, 0x6f218d, 0x6f21d1, 0x6f218d, 0x6f21d1, 0x6f218d][R.eax >>> 0]; continue; // 6f2186: jmp dword ptr [eax*4 + 0x6f440c]
      case 0x6f218d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f218d: mov bl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2190: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f2196: test bl, bl
        R.push(0x0); // 6f2198: push 0
        R.push(0xffffffff); // 6f219a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f219c: sete cl
        R.push(0xffffffff); // 6f219f: push -1
        R.push((R.ecx >>> 0)); // 6f21a1: push ecx
        R.push(0xffffffff); // 6f21a2: push -1
        R.push((R.eax >>> 0)); // 6f21a4: push eax
        R.push(0x20eb); // 6f21a5: push 0x20eb
        pc = 0x6f226e; continue; // 6f21aa: jmp 0x6f226e
      case 0x6f21af:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f21af: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f21b2: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f21b8: test dl, dl
        R.push(0x0); // 6f21ba: push 0
        R.push(0xffffffff); // 6f21bc: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f21be: sete dl
        R.push(0xffffffff); // 6f21c1: push -1
        R.push((R.edx >>> 0)); // 6f21c3: push edx
        R.push(0xffffffff); // 6f21c4: push -1
        R.push((R.eax >>> 0)); // 6f21c6: push eax
        R.push(0x20ea); // 6f21c7: push 0x20ea
        pc = 0x6f226e; continue; // 6f21cc: jmp 0x6f226e
      case 0x6f21d1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f21d1: mov bl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f21d4: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f21da: test bl, bl
        R.push(0x0); // 6f21dc: push 0
        R.push(0xffffffff); // 6f21de: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f21e0: sete cl
        R.push(0xffffffff); // 6f21e3: push -1
        R.push((R.ecx >>> 0)); // 6f21e5: push ecx
        R.push(0xffffffff); // 6f21e6: push -1
        R.push((R.eax >>> 0)); // 6f21e8: push eax
        R.push(0x20e8); // 6f21e9: push 0x20e8
        pc = 0x6f226e; continue; // 6f21ee: jmp 0x6f226e
      case 0x6f21f0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f21f0: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f21f3: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f21f6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f21fc: push 0
        R.push((R.ecx >>> 0)); // 6f21fe: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f21ff: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2202: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2203: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2206: push ecx
        R.push((R.edx >>> 0)); // 6f2207: push edx
        R.push((R.eax >>> 0)); // 6f2208: push eax
        R.push(0x1f61); // 6f2209: push 0x1f61
        pc = 0x6f226e; continue; // 6f220e: jmp 0x6f226e
      case 0x6f2210:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2210: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2213: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2216: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f221c: push 0
        R.push((R.ecx >>> 0)); // 6f221e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f221f: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2222: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2223: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2226: push ecx
        R.push((R.edx >>> 0)); // 6f2227: push edx
        R.push((R.eax >>> 0)); // 6f2228: push eax
        R.push(0x1f62); // 6f2229: push 0x1f62
        pc = 0x6f226e; continue; // 6f222e: jmp 0x6f226e
      case 0x6f2230:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2230: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2233: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2236: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f223c: push 0
        R.push((R.ecx >>> 0)); // 6f223e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f223f: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2242: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2243: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2246: push ecx
        R.push((R.edx >>> 0)); // 6f2247: push edx
        R.push((R.eax >>> 0)); // 6f2248: push eax
        R.push(0x2150); // 6f2249: push 0x2150
        pc = 0x6f226e; continue; // 6f224e: jmp 0x6f226e
      case 0x6f2250:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2250: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2253: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2256: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f225c: push 0
        R.push((R.ecx >>> 0)); // 6f225e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f225f: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6f2262: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2263: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2266: push ecx
        R.push((R.edx >>> 0)); // 6f2267: push edx
        R.push((R.eax >>> 0)); // 6f2268: push eax
        R.push(0x1f64); // 6f2269: push 0x1f64
        pc = 0x6f226e; continue;
      case 0x6f226e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f226e: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2274: call 0x6d6f70
        pc = 0x6f2279; continue;
      case 0x6f2279:
        R.ecx = ((R.edi >>> 0)) | 0; // 6f2279: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f227b: call 0x6f0630
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2280: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2283: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f2289: cmp cl, 1
        if (!R.zf) { pc = 0x6f22c6; continue; } // 6f228c: jne 0x6f22c6
        pc = 0x6f228e; continue;
      case 0x6f228e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f228e: cmp al, 2
        if (R.cL) { pc = 0x6f22a4; continue; } // 6f2290: jl 0x6f22a4
        pc = 0x6f2292; continue;
      case 0x6f2292:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f2292: cmp al, 6
        if (!R.cLE) { pc = 0x6f22a4; continue; } // 6f2294: jg 0x6f22a4
        pc = 0x6f2296; continue;
      case 0x6f2296:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2296: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f229c: cmp al, 0xa
        if (R.cL) { pc = 0x6f22a4; continue; } // 6f229e: jl 0x6f22a4
        pc = 0x6f22a0; continue;
      case 0x6f22a0:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f22a0: cmp al, 0xb
        if (R.cLE) { pc = 0x6f22dc; continue; } // 6f22a2: jle 0x6f22dc
        pc = 0x6f22a4; continue;
      case 0x6f22a4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f22a4: test cl, cl
        if (!R.zf) { pc = 0x6f22b1; continue; } // 6f22a6: jne 0x6f22b1
        pc = 0x6f22a8; continue;
      case 0x6f22a8:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6f22a8: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6f22bf; continue; } // 6f22af: jl 0x6f22bf
        pc = 0x6f22b1; continue;
      case 0x6f22b1:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f22b1: cmp cl, 1
        if (!R.zf) { pc = 0x6f2323; continue; } // 6f22b4: jne 0x6f2323
        pc = 0x6f22b6; continue;
      case 0x6f22b6:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6f22b6: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x6f2323; continue; } // 6f22bd: jle 0x6f2323
        pc = 0x6f22bf; continue;
      case 0x6f22bf:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff9c, 16)); // 6f22bf: add word ptr [esi + 0x35], -0x64
        pc = 0x6f2328; continue; // 6f22c4: jmp 0x6f2328
      case 0x6f22c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f22c6: cmp al, 2
        if (R.cL) { pc = 0x6f22a4; continue; } // 6f22c8: jl 0x6f22a4
        pc = 0x6f22ca; continue;
      case 0x6f22ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f22ca: cmp al, 6
        if (!R.cLE) { pc = 0x6f22a4; continue; } // 6f22cc: jg 0x6f22a4
        pc = 0x6f22ce; continue;
      case 0x6f22ce:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f22ce: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f22d4: test al, al
        if (R.cL) { pc = 0x6f22a4; continue; } // 6f22d6: jl 0x6f22a4
        pc = 0x6f22d8; continue;
      case 0x6f22d8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f22d8: cmp al, 1
        if (!R.cLE) { pc = 0x6f22a4; continue; } // 6f22da: jg 0x6f22a4
        pc = 0x6f22dc; continue;
      case 0x6f22dc:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f22dc: mov eax, dword ptr [esi + 0x69]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff06, 16)); // 6f22df: add word ptr [esi + 0x35], 0xff06
        R.eax = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f22e5: movsx eax, byte ptr [eax + 0x5a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f22e9: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f22ec: lea ecx, [eax + eax*4]
        R.edx = (((R.ecx + R.ecx + 0x14) | 0)) | 0; // 6f22ef: lea edx, [ecx + ecx + 0x14]
        R.push((R.edx >>> 0)); // 6f22f3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f22f4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f22f9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f22fc: test eax, eax
        if (!R.zf) { pc = 0x6f2328; continue; } // 6f22fe: jne 0x6f2328
        pc = 0x6f2300; continue;
      case 0x6f2300:
        R.push(0x3); // 6f2300: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2302: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2307: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f230a: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f230c: neg al
        R.push((R.eax >>> 0)); // 6f230e: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f230f: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2314: test al, al
        if (R.zf) { pc = 0x6f2328; continue; } // 6f2316: je 0x6f2328
        pc = 0x6f2318; continue;
      case 0x6f2318:
        R.push(0x0); // 6f2318: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f231a: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f231c: call 0x6eecb0
        pc = 0x6f2328; continue; // 6f2321: jmp 0x6f2328
      case 0x6f2323:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffec, 16)); // 6f2323: add word ptr [esi + 0x35], -0x14
        pc = 0x6f2328; continue;
      case 0x6f2328:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6f2328: mov eax, dword ptr [esp + 0x38]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6f232c: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), 0xffffff38, 32)) | 0; // 6f232e: add eax, 0xffffff38
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f2333: cmp ax, 0xc8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6f2337: mov word ptr [edi + 0x19c], ax
        if (R.cLE) { pc = 0x6f234b; continue; } // 6f233e: jle 0x6f234b
        pc = 0x6f2340; continue;
      case 0x6f2340:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 6f2340: mov word ptr [edi + 0x19c], 0xc8
        pc = 0x6f235a; continue; // 6f2349: jmp 0x6f235a
      case 0x6f234b:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f234b: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f235a; continue; } // 6f234f: jge 0x6f235a
        pc = 0x6f2351; continue;
      case 0x6f2351:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xff38); // 6f2351: mov word ptr [edi + 0x19c], 0xff38
        pc = 0x6f235a; continue;
      case 0x6f235a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f235a: mov al, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6f235e: mov byte ptr [esp + 0x12], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 6f2363: cmp al, 0x13
        R.ecx = (0x64) | 0; // 6f2365: mov ecx, 0x64
        if (R.zf) { pc = 0x6f237b; continue; } // 6f236a: je 0x6f237b
        pc = 0x6f236c; continue;
      case 0x6f236c:
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 6f236c: cmp al, 0x21
        if (R.zf) { pc = 0x6f2374; continue; } // 6f236e: je 0x6f2374
        pc = 0x6f2370; continue;
      case 0x6f2370:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6f2370: cmp al, 0x2d
        if (!R.zf) { pc = 0x6f2380; continue; } // 6f2372: jne 0x6f2380
        pc = 0x6f2374; continue;
      case 0x6f2374:
        R.ecx = (0xfa) | 0; // 6f2374: mov ecx, 0xfa
        pc = 0x6f2380; continue; // 6f2379: jmp 0x6f2380
      case 0x6f237b:
        R.ecx = (0x190) | 0; // 6f237b: mov ecx, 0x190
        pc = 0x6f2380; continue;
      case 0x6f2380:
        R.sub(R.m.u16(((R.edi + 0x19c) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6f2380: cmp word ptr [edi + 0x19c], cx
        if (!R.cL) { pc = 0x6f2448; continue; } // 6f2387: jge 0x6f2448
        pc = 0x6f238d; continue;
      case 0x6f238d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f238d: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2393: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f2399: cmp al, 4
        if (R.zf) { pc = 0x6f2448; continue; } // 6f239b: je 0x6f2448
        pc = 0x6f23a1; continue;
      case 0x6f23a1:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f23a1: cmp al, 0xff
        if (R.zf) { pc = 0x6f2448; continue; } // 6f23a3: je 0x6f2448
        pc = 0x6f23a9; continue;
      case 0x6f23a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23a9: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 6f23ac: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f23ae: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23b0: mov al, byte ptr [esi + 0x103]
        R.push(0x1); // 6f23b6: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f23b8: sete dl
        R.push(0x0); // 6f23bb: push 0
        R.push((R.edx >>> 0)); // 6f23bd: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23be: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 6f23c4: push 1
        R.push((R.eax >>> 0)); // 6f23c6: push eax
        R.push((R.edx >>> 0)); // 6f23c7: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 6f23c8: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f23cd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23d3: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f23d9: test cl, cl
        if (!R.zf) { pc = 0x6f2430; continue; } // 6f23db: jne 0x6f2430
        pc = 0x6f23dd; continue;
      case 0x6f23dd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23dd: mov cl, byte ptr [edi + 0x10d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f23e3: mov bl, byte ptr [edi + 0x10c]
        R.push(0xa); // 6f23e9: push 0xa
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f23eb: mov byte ptr [esp + 0x17], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f23ef: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f23f4: movsx edx, byte ptr [esp + 0x17]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f23f9: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f23fb: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6f23fd: setg cl
        R.ebp = (0x3) | 0; // 6f2400: mov ebp, 3
        R.push(0xa); // 6f2405: push 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2407: sub ebp, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2409: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f240e: movsx edx, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f2411: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f2413: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6f2415: setg cl
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2418: sub ebp, ecx
        R.push((R.ebp >>> 0)); // 6f241a: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f241b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6f2420: add esp, 0xc
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f2423: mov byte ptr [edi + 0x2b], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6f2426: mov byte ptr [esp + 0x12], 1
        pc = 0x6f2685; continue; // 6f242b: jmp 0x6f2685
      case 0x6f2430:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f2430: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f2434: test eax, eax
        if (R.zf) { pc = 0x6f2685; continue; } // 6f2436: je 0x6f2685
        pc = 0x6f243c; continue;
      case 0x6f243c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f243c: mov ecx, esi
        R.call(0x716c90, { n: 0, thisEcx: true, calleeClean: false }); // 6f243e: call 0x716c90
        pc = 0x6f2685; continue; // 6f2443: jmp 0x6f2685
      case 0x6f2448:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2448: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f244e: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f2454: cmp al, 4
        if (!R.cL) { pc = 0x6f2463; continue; } // 6f2456: jge 0x6f2463
        pc = 0x6f2458; continue;
      case 0x6f2458:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f2458: cmp al, 0xff
        if (R.cLE) { pc = 0x6f2463; continue; } // 6f245a: jle 0x6f2463
        pc = 0x6f245c; continue;
      case 0x6f245c:
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x0); // 6f245c: mov byte ptr [ecx + 0x8ea9], 0
        pc = 0x6f2463; continue;
      case 0x6f2463:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2463: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2466: test al, al
        if (!R.zf) { pc = 0x6f24a9; continue; } // 6f2468: jne 0x6f24a9
        pc = 0x6f246a; continue;
      case 0x6f246a:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f246a: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6f2470: cmp byte ptr [edx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6f24a9; continue; } // 6f2477: je 0x6f24a9
        pc = 0x6f2479; continue;
      case 0x6f2479:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2479: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6f247f: cmp cl, 9
        if (!R.cL) { pc = 0x6f2497; continue; } // 6f2482: jge 0x6f2497
        pc = 0x6f2484; continue;
      case 0x6f2484:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2484: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6f2487: add eax, 3
        R.push((R.eax >>> 0)); // 6f248a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f248b: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6f2491: push 4
        R.push((R.ecx >>> 0)); // 6f2493: push ecx
        R.push((R.eax >>> 0)); // 6f2494: push eax
        pc = 0x6f24c9; continue; // 6f2495: jmp 0x6f24c9
      case 0x6f2497:
        R.eax = (0xb) | 0; // 6f2497: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6f249c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f249d: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6f24a3: push 4
        R.push((R.ecx >>> 0)); // 6f24a5: push ecx
        R.push((R.eax >>> 0)); // 6f24a6: push eax
        pc = 0x6f24c9; continue; // 6f24a7: jmp 0x6f24c9
      case 0x6f24a9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f24a9: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6f24af: cmp cl, 3
        if (R.cLE) { pc = 0x6f24bc; continue; } // 6f24b2: jle 0x6f24bc
        pc = 0x6f24b4; continue;
      case 0x6f24b4:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f24b4: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6f24b7: sub eax, 3
        pc = 0x6f24be; continue; // 6f24ba: jmp 0x6f24be
      case 0x6f24bc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f24bc: xor eax, eax
        pc = 0x6f24be; continue;
      case 0x6f24be:
        R.push((R.eax >>> 0)); // 6f24be: push eax
        R.push(0x4); // 6f24bf: push 4
        R.push((R.ecx >>> 0)); // 6f24c1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f24c2: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6f24c8: push ecx
        pc = 0x6f24c9; continue;
      case 0x6f24c9:
        R.ecx = ((R.edi >>> 0)) | 0; // 6f24c9: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f24cb: call 0x6f4920
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f24d0: mov edx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 6f24d6: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f24db: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f24e2: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f24e4: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f24e6: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 6f24e8: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f24ea: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f24ed: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f24ef: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6f24f3: cmp al, 0x15
        if (!R.zf) { pc = 0x6f25cb; continue; } // 6f24f5: jne 0x6f25cb
        pc = 0x6f24fb; continue;
      case 0x6f24fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f24fb: mov al, byte ptr [edi + 7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f24fe: test al, al
        if (R.zf) { pc = 0x6f2522; continue; } // 6f2500: je 0x6f2522
        pc = 0x6f2502; continue;
      case 0x6f2502:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f2502: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f2504: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2509: mov cl, byte ptr [edi + 8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f250c: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f2510: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f2514: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6f2518: fidiv dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6f251c: fstp dword ptr [esp + 0x1c]
        pc = 0x6f252a; continue; // 6f2520: jmp 0x6f252a
      case 0x6f2522:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6f2522: mov dword ptr [esp + 0x1c], 0
        pc = 0x6f252a; continue;
      case 0x6f252a:
        R.push(0x14); // 6f252a: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f252c: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 6f2531: add al, 0x37
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2533: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f2536: cmp bl, al
        if (R.cLE) { pc = 0x6f2685; continue; } // 6f2538: jle 0x6f2685
        pc = 0x6f253e; continue;
      case 0x6f253e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f253e: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2541: test cl, cl
        if (R.zf) { pc = 0x6f2553; continue; } // 6f2543: je 0x6f2553
        pc = 0x6f2545; continue;
      case 0x6f2545:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f2545: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f254b: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x6f255f; continue; // 6f2551: jmp 0x6f255f
      case 0x6f2553:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f2553: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2559: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x6f255f; continue;
      case 0x6f255f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f255f: test al, al
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f2561: jne 0x6f2685
        pc = 0x6f2567; continue;
      case 0x6f2567:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6f2567: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f256b: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2571: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f2573: test ah, 0x41
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f2576: jne 0x6f2685
        pc = 0x6f257c; continue;
      case 0x6f257c:
        R.sub(R.m.u8(((R.edi + 0x8) | 0) >>> 0), 0x3, 8); // 6f257c: cmp byte ptr [edi + 8], 3
        if (R.cBE) { pc = 0x6f2685; continue; } // 6f2580: jbe 0x6f2685
        pc = 0x6f2586; continue;
      case 0x6f2586:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2586: mov al, byte ptr [edi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2589: test al, al
        if (R.zf) { pc = 0x6f2685; continue; } // 6f258b: je 0x6f2685
        pc = 0x6f2591; continue;
      case 0x6f2591:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f2591: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f2685; continue; } // 6f2597: jle 0x6f2685
        pc = 0x6f259d; continue;
      case 0x6f259d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f259d: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f25a3: test al, al
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f25a5: jne 0x6f2685
        pc = 0x6f25ab; continue;
      case 0x6f25ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f25ab: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f25ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f25b4: push 0
        R.push((R.edx >>> 0)); // 6f25b6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f25b7: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f25ba: push edx
        R.push((R.ecx >>> 0)); // 6f25bb: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f25bc: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f25bf: push ecx
        R.push((R.eax >>> 0)); // 6f25c0: push eax
        R.push(0x21ce); // 6f25c1: push 0x21ce
        pc = 0x6f2673; continue; // 6f25c6: jmp 0x6f2673
      case 0x6f25cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f25cb: mov al, byte ptr [edi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f25ce: test al, al
        if (R.zf) { pc = 0x6f25f2; continue; } // 6f25d0: je 0x6f25f2
        pc = 0x6f25d2; continue;
      case 0x6f25d2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f25d2: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f25d4: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f25d9: mov dl, byte ptr [edi + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f25dc: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f25e0: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6f25e4: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6f25e8: fidiv dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6f25ec: fstp dword ptr [esp + 0x1c]
        pc = 0x6f25fa; continue; // 6f25f0: jmp 0x6f25fa
      case 0x6f25f2:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 6f25f2: mov dword ptr [esp + 0x1c], 0
        pc = 0x6f25fa; continue;
      case 0x6f25fa:
        R.push(0x14); // 6f25fa: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f25fc: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 6f2601: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2603: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f2606: cmp bl, al
        if (R.cLE) { pc = 0x6f2685; continue; } // 6f2608: jle 0x6f2685
        pc = 0x6f260a; continue;
      case 0x6f260a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f260a: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f260d: test cl, cl
        if (R.zf) { pc = 0x6f261f; continue; } // 6f260f: je 0x6f261f
        pc = 0x6f2611; continue;
      case 0x6f2611:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f2611: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2617: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x6f262b; continue; // 6f261d: jmp 0x6f262b
      case 0x6f261f:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f261f: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2625: mov al, byte ptr [edx + 0xf5f3]
        pc = 0x6f262b; continue;
      case 0x6f262b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f262b: test al, al
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f262d: jne 0x6f2685
        pc = 0x6f262f; continue;
      case 0x6f262f:
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6f262f: fld dword ptr [esp + 0x1c]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f2633: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2639: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f263b: test ah, 0x41
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f263e: jne 0x6f2685
        pc = 0x6f2640; continue;
      case 0x6f2640:
        R.sub(R.m.u8(((R.edi + 0x6) | 0) >>> 0), 0x1, 8); // 6f2640: cmp byte ptr [edi + 6], 1
        if (R.cBE) { pc = 0x6f2685; continue; } // 6f2644: jbe 0x6f2685
        pc = 0x6f2646; continue;
      case 0x6f2646:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f2646: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f2685; continue; } // 6f264c: jle 0x6f2685
        pc = 0x6f264e; continue;
      case 0x6f264e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f264e: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2654: test al, al
        if (!R.zf) { pc = 0x6f2685; continue; } // 6f2656: jne 0x6f2685
        pc = 0x6f2658; continue;
      case 0x6f2658:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2658: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f265b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2661: push 0
        R.push((R.edx >>> 0)); // 6f2663: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2664: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f2667: push edx
        R.push((R.ecx >>> 0)); // 6f2668: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2669: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f266c: push ecx
        R.push((R.eax >>> 0)); // 6f266d: push eax
        R.push(0x21cd); // 6f266e: push 0x21cd
        pc = 0x6f2673; continue;
      case 0x6f2673:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f2673: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2679: call 0x6d6f70
        R.m.w8(((R.edi + 0xfd) | 0) >>> 0, 0x1); // 6f267e: mov byte ptr [edi + 0xfd], 1
        pc = 0x6f2685; continue;
      case 0x6f2685:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2685: mov cl, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f2688: inc cl
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f268a: mov byte ptr [edi + 5], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f268d: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f2693: test ecx, ecx
        if (R.zf) { pc = 0x6f269f; continue; } // 6f2695: je 0x6f269f
        pc = 0x6f2697; continue;
      case 0x6f2697:
        R.push((R.edi >>> 0)); // 6f2697: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2698: call 0x6c38c0
        pc = 0x6f26a1; continue; // 6f269d: jmp 0x6f26a1
      case 0x6f269f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f269f: xor eax, eax
        pc = 0x6f26a1; continue;
      case 0x6f26a1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f26a1: test al, 4
        if (!R.zf) { pc = 0x6f26d6; continue; } // 6f26a3: jne 0x6f26d6
        pc = 0x6f26a5; continue;
      case 0x6f26a5:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f26a5: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f26ab: test ecx, ecx
        if (R.zf) { pc = 0x6f26b7; continue; } // 6f26ad: je 0x6f26b7
        pc = 0x6f26af; continue;
      case 0x6f26af:
        R.push((R.edi >>> 0)); // 6f26af: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f26b0: call 0x6c38c0
        pc = 0x6f26b9; continue; // 6f26b5: jmp 0x6f26b9
      case 0x6f26b7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f26b7: xor eax, eax
        pc = 0x6f26b9; continue;
      case 0x6f26b9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6f26b9: test al, 2
        if (!R.zf) { pc = 0x6f26d6; continue; } // 6f26bb: jne 0x6f26d6
        pc = 0x6f26bd; continue;
      case 0x6f26bd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f26bd: mov bl, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f26c1: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f26c3: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6f26c5: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffb0, 32)) | 0; // 6f26c7: and edx, 0xffffffb0
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 6f26ca: add edx, 0xc8
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f26d0: shl edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f26d2: mov eax, edx
        pc = 0x6f26e7; continue; // 6f26d4: jmp 0x6f26e7
      case 0x6f26d6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f26d6: mov bl, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f26da: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f26dc: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6f26de: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xb0, 8)) & 0xff) << 0)) | 0; // 6f26e0: and al, 0xb0
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6f26e2: add eax, 0xc8
        pc = 0x6f26e7; continue;
      case 0x6f26e7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f26e7: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f26ea: test cl, cl
        if (!R.zf) { pc = 0x6f26f7; continue; } // 6f26ec: jne 0x6f26f7
        pc = 0x6f26ee; continue;
      case 0x6f26ee:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6f26ee: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6f2733; continue; } // 6f26f5: jl 0x6f2733
        pc = 0x6f26f7; continue;
      case 0x6f26f7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f26f7: cmp cl, 1
        if (!R.zf) { pc = 0x6f2710; continue; } // 6f26fa: jne 0x6f2710
        pc = 0x6f26fc; continue;
      case 0x6f26fc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f26fc: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x8, 8); // 6f2702: cmp dl, 8
        if (!R.cLE) { pc = 0x6f2733; continue; } // 6f2705: jg 0x6f2733
        pc = 0x6f2707; continue;
      case 0x6f2707:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f2707: cmp cl, cl
        if (!R.zf) { pc = 0x6f2710; continue; } // 6f2709: jne 0x6f2710
        pc = 0x6f270b; continue;
      case 0x6f270b:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 6f270b: cmp dl, 3
        if (R.cL) { pc = 0x6f2733; continue; } // 6f270e: jl 0x6f2733
        pc = 0x6f2710; continue;
      case 0x6f2710:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2710: test cl, cl
        if (!R.zf) { pc = 0x6f271d; continue; } // 6f2712: jne 0x6f271d
        pc = 0x6f2714; continue;
      case 0x6f2714:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6f2714: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x6f2733; continue; } // 6f271b: jg 0x6f2733
        pc = 0x6f271d; continue;
      case 0x6f271d:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f271d: movsx ecx, ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6f2720: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f2724: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 0.85; // 6f2728: fmul qword ptr [0x969520]
        R.ftol(); // 6f272e: call 0x945640
        pc = 0x6f2733; continue;
      case 0x6f2733:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6f2733: add word ptr [edi + 0x35], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2737: mov al, byte ptr [esp + 0x27c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f273e: test al, al
        if (!R.zf) { pc = 0x6f279b; continue; } // 6f2740: jne 0x6f279b
        pc = 0x6f2742; continue;
      case 0x6f2742:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2742: mov dl, byte ptr [edi + 0x27]
        R.eax = (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f2745: movsx eax, byte ptr [edi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f274c: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f274e: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 6f2750: and edx, 0xb
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2753: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2756: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f2758: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f2759: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f275b: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f275d: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f2760: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f2763: movsx eax, byte ptr [edi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6f276a: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6f276d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f276e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f2770: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2772: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f2775: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6f2777: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f277e: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2784: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f2786: test ah, 0x41
        if (!R.zf) { pc = 0x6f279b; continue; } // 6f2789: jne 0x6f279b
        pc = 0x6f278b; continue;
      case 0x6f278b:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f278b: mov ecx, dword ptr [edi + 0x19e]
        R.push((R.edi >>> 0)); // 6f2791: push edi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2792: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2797: test al, al
        if (R.zf) { pc = 0x6f27e3; continue; } // 6f2799: je 0x6f27e3
        pc = 0x6f279b; continue;
      case 0x6f279b:
        R.eax = (((R.m.u8(((R.edi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f279b: movsx eax, byte ptr [edi + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f279f: mov cl, byte ptr [edi + 6]
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x12c, 16)); // 6f27a2: add word ptr [edi + 0x35], 0x12c
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f27a8: lea eax, [eax + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f27ab: inc cl
        R.m.w8(((R.edi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f27ad: mov byte ptr [edi + 6], cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f27b0: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax + 0x32) | 0)) | 0; // 6f27b3: lea ecx, [eax + eax + 0x32]
        R.push((R.ecx >>> 0)); // 6f27b7: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f27b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f27bd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f27c0: test eax, eax
        if (!R.zf) { pc = 0x6f27e3; continue; } // 6f27c2: jne 0x6f27e3
        pc = 0x6f27c4; continue;
      case 0x6f27c4:
        R.push(0x5); // 6f27c4: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f27c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f27cb: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6f27ce: mov ecx, edi
        R.push((R.eax >>> 0)); // 6f27d0: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f27d1: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f27d6: test al, al
        if (R.zf) { pc = 0x6f27e3; continue; } // 6f27d8: je 0x6f27e3
        pc = 0x6f27da; continue;
      case 0x6f27da:
        R.push(0x0); // 6f27da: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 6f27dc: mov ecx, edi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f27de: call 0x6eecb0
        pc = 0x6f27e3; continue;
      case 0x6f27e3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f27e3: mov dl, byte ptr [esp + 0x37]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f27e7: mov cl, byte ptr [esi + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f27ea: add cl, dl
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f27ec: test bl, bl
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f27ee: mov byte ptr [esi + 0x2b], cl
        if (R.zf) { pc = 0x6f42b6; continue; } // 6f27f1: je 0x6f42b6
        pc = 0x6f27f7; continue;
      case 0x6f27f7:
        R.push(0x7); // 6f27f7: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f27f9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f27fe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f2801: test eax, eax
        if (!R.zf) { pc = 0x6f42b6; continue; } // 6f2803: jne 0x6f42b6
        pc = 0x6f2809; continue;
      case 0x6f2809:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2809: mov cl, byte ptr [edi + 0x2e]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f280c: mov esi, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f2812: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2813: mov al, byte ptr [edi + 0x27]
        R.push(0xffffffff); // 6f2816: push -1
        R.push(0xffffffff); // 6f2818: push -1
        R.push((R.eax >>> 0)); // 6f281a: push eax
        R.push((R.ecx >>> 0)); // 6f281b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6f281c: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6f2822: push esi
        R.push(0x1f41); // 6f2823: push 0x1f41
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2828: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6f282d: pop edi
        R.esi = (R.pop()) | 0; // 6f282e: pop esi
        R.ebp = (R.pop()) | 0; // 6f282f: pop ebp
        R.ebx = (R.pop()) | 0; // 6f2830: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f2831: add esp, 0x25c
        return R.ret(5); // 6f2837: ret 0x14
      case 0x6f283a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f283a: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f283d: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f283f: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f2863; continue; } // 6f2845: jne 0x6f2863
        pc = 0x6f2847; continue;
      case 0x6f2847:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2847: cmp al, 2
        if (R.cL) { pc = 0x6f287d; continue; } // 6f2849: jl 0x6f287d
        pc = 0x6f284b; continue;
      case 0x6f284b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f284b: cmp al, 6
        if (!R.cLE) { pc = 0x6f287d; continue; } // 6f284d: jg 0x6f287d
        pc = 0x6f284f; continue;
      case 0x6f284f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f284f: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f2855: cmp al, 0xa
        if (R.cL) { pc = 0x6f287d; continue; } // 6f2857: jl 0x6f287d
        pc = 0x6f2859; continue;
      case 0x6f2859:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f2859: cmp al, 0xb
        if (R.cLE) { pc = 0x6f2917; continue; } // 6f285b: jle 0x6f2917
        pc = 0x6f2861; continue;
      case 0x6f2861:
        pc = 0x6f287d; continue; // 6f2861: jmp 0x6f287d
      case 0x6f2863:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2863: cmp al, 2
        if (R.cL) { pc = 0x6f287d; continue; } // 6f2865: jl 0x6f287d
        pc = 0x6f2867; continue;
      case 0x6f2867:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f2867: cmp al, 6
        if (!R.cLE) { pc = 0x6f287d; continue; } // 6f2869: jg 0x6f287d
        pc = 0x6f286b; continue;
      case 0x6f286b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f286b: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2871: test al, al
        if (R.cL) { pc = 0x6f287d; continue; } // 6f2873: jl 0x6f287d
        pc = 0x6f2875; continue;
      case 0x6f2875:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2875: cmp al, 1
        if (R.cLE) { pc = 0x6f2917; continue; } // 6f2877: jle 0x6f2917
        pc = 0x6f287d; continue;
      case 0x6f287d:
        R.edx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f287d: movsx edx, word ptr [esi + 0x31]
        R.push((R.edx >>> 0)); // 6f2881: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2882: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2887: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6f288a: cmp eax, -0xa
        if (!R.cL) { pc = 0x6f2917; continue; } // 6f288d: jge 0x6f2917
        pc = 0x6f2893; continue;
      case 0x6f2893:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6f2893: fld dword ptr [esi + 0x1a2]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6f2899: fmul dword ptr [0x96d3b8]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f289f: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 6f28a2: mov edx, 0x19
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f28a7: fst dword ptr [esi + 0x1a2]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f28ad: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f28b1: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6f28b3: shl edx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f28b5: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f28b9: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 6f28bd: fstp dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x1c) | 0))); // 6f28c1: fcom dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f28c5: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f28c7: test ah, 0x41
        if (R.zf) { pc = 0x6f28d2; continue; } // 6f28ca: je 0x6f28d2
        pc = 0x6f28cc; continue;
      case 0x6f28cc:
        R.fpop(); // 6f28cc: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 6f28ce: fld dword ptr [esp + 0x1c]
        pc = 0x6f28d2; continue;
      case 0x6f28d2:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6f28d2: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 6f28d8: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f28de: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f28e0: test ah, 0x41
        if (!R.zf) { pc = 0x6f28ef; continue; } // 6f28e3: jne 0x6f28ef
        pc = 0x6f28e5; continue;
      case 0x6f28e5:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 6f28e5: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x6f28ef; continue;
      case 0x6f28ef:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f28ef: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f28f2: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f28f8: test cl, cl
        R.push(0x0); // 6f28fa: push 0
        R.push(0xffffffff); // 6f28fc: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f28fe: sete cl
        R.push(0xffffffff); // 6f2901: push -1
        R.push((R.ecx >>> 0)); // 6f2903: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f2904: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f290a: push -1
        R.push((R.eax >>> 0)); // 6f290c: push eax
        R.push(0x211d); // 6f290d: push 0x211d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2912: call 0x6d6f70
        pc = 0x6f2917; continue;
      case 0x6f2917:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2917: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f291a: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6f2920: cmp al, 0xff
        R.m.w8(((R.ecx + 0x8eab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f2922: mov byte ptr [ecx + 0x8eab], al
        if (R.zf) { pc = 0x6f2958; continue; } // 6f2928: je 0x6f2958
        pc = 0x6f292a; continue;
      case 0x6f292a:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f292a: movsx edx, al
        R.m.w8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0, R.incdec(R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0), 1, 8)); // 6f292d: inc byte ptr [edx + ecx + 0x8d46]
        R.edx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 6f2934: lea edx, [edx + ecx + 0x8d46]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f293b: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f293d: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f293f: sete dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2942: mov al, byte ptr [edx + ecx + 0x8d46]
        R.ecx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 6f2949: lea ecx, [edx + ecx + 0x8d46]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2950: test al, al
        if (R.cLE) { pc = 0x6f2958; continue; } // 6f2952: jle 0x6f2958
        pc = 0x6f2954; continue;
      case 0x6f2954:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6f2954: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f2956: mov byte ptr [ecx], al
        pc = 0x6f2958; continue;
      case 0x6f2958:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2958: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f295b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2961: movsx eax, al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2964: mov dl, byte ptr [eax + ecx + 0x8d46]
        R.eax = (((R.eax + R.ecx + 0x8d46) | 0)) | 0; // 6f296b: lea eax, [eax + ecx + 0x8d46]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 6f2972: add dl, 5
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f2975: mov byte ptr [eax], dl
        R.eax = (((R.m.u16(((R.esp + 0x38) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f2977: movsx eax, word ptr [esp + 0x38]
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 6f297c: add eax, 0x32
        R.sub((R.eax >>> 0), 0xfa, 32); // 6f297f: cmp eax, 0xfa
        if (!R.cLE) { pc = 0x6f298b; continue; } // 6f2984: jg 0x6f298b
        pc = 0x6f2986; continue;
      case 0x6f2986:
        R.eax = (0xfa) | 0; // 6f2986: mov eax, 0xfa
        pc = 0x6f298b; continue;
      case 0x6f298b:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f298b: movsx ecx, ax
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f298e: movsx edx, bp
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2991: sub edx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6f2993: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6f2997: fild dword ptr [esp + 0x1c]
        R.fpush(R.f32(((R.esi + 0xe5) | 0))); // 6f299b: fld dword ptr [esi + 0xe5]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x95) | 0)); // 6f29a1: fmul dword ptr [esi + 0x95]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6f29a7: faddp st(1)
        R.fpush(0.0); // 6f29a9: fld dword ptr [0x968970]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6f29af: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f29b1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f29b3: test ah, 1
        if (R.zf) { pc = 0x6f29c0; continue; } // 6f29b6: je 0x6f29c0
        pc = 0x6f29b8; continue;
      case 0x6f29b8:
        R.fpop(); // 6f29b8: fstp st(0)
        R.fpush(0.0); // 6f29ba: fld dword ptr [0x968970]
        pc = 0x6f29c0; continue;
      case 0x6f29c0:
        R.ftol(); // 6f29c0: call 0x945640
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6f29c5: add word ptr [esi + 0x19c], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f29cc: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6f29d3: cmp ax, 0xc8
        if (R.cLE) { pc = 0x6f29e4; continue; } // 6f29d7: jle 0x6f29e4
        pc = 0x6f29d9; continue;
      case 0x6f29d9:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6f29d9: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x6f29f3; continue; // 6f29e2: jmp 0x6f29f3
      case 0x6f29e4:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f29e4: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f29f3; continue; } // 6f29e8: jge 0x6f29f3
        pc = 0x6f29ea; continue;
      case 0x6f29ea:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 6f29ea: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x6f29f3; continue;
      case 0x6f29f3:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f29f3: movsx eax, byte ptr [esi + 0x102]
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f29fa: movsx edx, byte ptr [esi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f2a01: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2a04: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = ((R.ecx >>> 0)) | 0; // 6f2a0a: mov ebp, ecx
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6f2a0c: lea eax, [edx + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2a0f: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2a12: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f2a14: sete dl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2a17: movsx edx, dl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f2a1a: lea eax, [eax + eax*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6f2a1d: add ebp, edx
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6f2a1f: lea eax, [eax + eax*8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + R.eax * 2 + 0x21b6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2a22: mov dl, byte ptr [ebp + eax*2 + 0x21b6]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2a29: test dl, dl
        if (!R.zf) { pc = 0x6f2a60; continue; } // 6f2a2b: jne 0x6f2a60
        pc = 0x6f2a2d; continue;
      case 0x6f2a2d:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), 0x32, 16)); // 6f2a2d: add word ptr [esi + 0x19c], 0x32
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f2a35: mov ax, word ptr [esi + 0x19c]
        R.ebp = (0xc8) | 0; // 6f2a3c: mov ebp, 0xc8
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6f2a41: cmp ax, bp
        if (R.cLE) { pc = 0x6f2a4f; continue; } // 6f2a44: jle 0x6f2a4f
        pc = 0x6f2a46; continue;
      case 0x6f2a46:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6f2a46: mov word ptr [esi + 0x19c], bp
        pc = 0x6f2a65; continue; // 6f2a4d: jmp 0x6f2a65
      case 0x6f2a4f:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6f2a4f: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6f2a65; continue; } // 6f2a53: jge 0x6f2a65
        pc = 0x6f2a55; continue;
      case 0x6f2a55:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 6f2a55: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x6f2a65; continue; // 6f2a5e: jmp 0x6f2a65
      case 0x6f2a60:
        R.ebp = (0xc8) | 0; // 6f2a60: mov ebp, 0xc8
        pc = 0x6f2a65; continue;
      case 0x6f2a65:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f2a65: test edi, edi
        if (R.zf) { pc = 0x6f2b7e; continue; } // 6f2a67: je 0x6f2b7e
        pc = 0x6f2a6d; continue;
      case 0x6f2a6d:
        R.sub(R.m.u16(((R.esp + 0x278) | 0) >>> 0), 0xf, 16); // 6f2a6d: cmp word ptr [esp + 0x278], 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2a76: mov al, byte ptr [esp + 0x2f]
        if (R.zf) { pc = 0x6f2ad4; continue; } // 6f2a7a: je 0x6f2ad4
        pc = 0x6f2a7c; continue;
      case 0x6f2a7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2a7c: cmp al, 2
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2a7e: movsx eax, al
        if (!R.cLE) { pc = 0x6f2a88; continue; } // 6f2a81: jg 0x6f2a88
        pc = 0x6f2a83; continue;
      case 0x6f2a83:
        R.eax = (0x2) | 0; // 6f2a83: mov eax, 2
        pc = 0x6f2a88; continue;
      case 0x6f2a88:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2a88: mov cl, byte ptr [edi + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f2a8b: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f2a8d: mov byte ptr [edi + 0x2b], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f2a90: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f2a96: test ecx, ecx
        if (R.zf) { pc = 0x6f2b13; continue; } // 6f2a98: je 0x6f2b13
        pc = 0x6f2a9a; continue;
      case 0x6f2a9a:
        R.push((R.edi >>> 0)); // 6f2a9a: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2a9b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f2aa0: cmp ax, 1
        if (!R.zf) { pc = 0x6f2b13; continue; } // 6f2aa4: jne 0x6f2b13
        pc = 0x6f2aa6; continue;
      case 0x6f2aa6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2aa6: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x1a4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f2aac: mov byte ptr [ecx + 0x1a4], al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2ab2: mov eax, dword ptr [esi + 0x19e]
        R.edx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f2ab8: mov edx, dword ptr [eax + 0x4782]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6f2abe: add edx, ebp
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edx >>> 0)); // 6f2ac0: mov dword ptr [eax + 0x4782], edx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2ac6: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4786) | 0) >>> 0), (R.ebp >>> 0), 32)); // 6f2acc: add dword ptr [eax + 0x4786], ebp
        pc = 0x6f2b38; continue; // 6f2ad2: jmp 0x6f2b38
      case 0x6f2ad4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2ad4: mov cl, byte ptr [edi + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f2ad7: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f2ad9: mov byte ptr [edi + 0x2b], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2adc: mov cl, byte ptr [esi + 0x11]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2adf: mov eax, dword ptr [esi + 0x19e]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x4b, 16)); // 6f2ae5: add word ptr [esi + 0x35], 0x4b
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f2aea: inc cl
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f2aec: mov byte ptr [esi + 0x11], cl
        R.ebp = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f2aef: mov ebp, dword ptr [eax + 0x4782]
        R.ecx = (0x12c) | 0; // 6f2af5: mov ecx, 0x12c
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2afa: add ebp, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 6f2afc: mov dword ptr [eax + 0x4782], ebp
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2b02: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4786) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6f2b08: add dword ptr [eax + 0x4786], ecx
        pc = 0x6f2ba2; continue; // 6f2b0e: jmp 0x6f2ba2
      case 0x6f2b13:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2b13: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (0x190) | 0; // 6f2b19: mov ecx, 0x190
        R.ebp = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f2b1e: mov ebp, dword ptr [eax + 0x4782]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f2b24: add ebp, ecx
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 6f2b26: mov dword ptr [eax + 0x4782], ebp
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2b2c: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4786) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6f2b32: add dword ptr [eax + 0x4786], ecx
        pc = 0x6f2b38; continue;
      case 0x6f2b38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2b38: mov al, byte ptr [esi + 0x11]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x64, 16)); // 6f2b3b: add word ptr [esi + 0x35], 0x64
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f2b40: inc al
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f2b42: mov byte ptr [esi + 0x11], al
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f2b45: movsx eax, byte ptr [esi + 0x17]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f2b49: inc eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f2b4a: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6f2b4d: shl edx, 2
        R.push((R.edx >>> 0)); // 6f2b50: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2b51: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2b56: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f2b59: test eax, eax
        if (!R.zf) { pc = 0x6f2ba2; continue; } // 6f2b5b: jne 0x6f2ba2
        pc = 0x6f2b5d; continue;
      case 0x6f2b5d:
        R.push(0x5); // 6f2b5d: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2b5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2b64: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f2b67: mov ecx, esi
        R.push((R.eax >>> 0)); // 6f2b69: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2b6a: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2b6f: test al, al
        if (R.zf) { pc = 0x6f2ba2; continue; } // 6f2b71: je 0x6f2ba2
        pc = 0x6f2b73; continue;
      case 0x6f2b73:
        R.push(0x0); // 6f2b73: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f2b75: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2b77: call 0x6eecb0
        pc = 0x6f2ba2; continue; // 6f2b7c: jmp 0x6f2ba2
      case 0x6f2b7e:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x9, 16)); // 6f2b7e: add word ptr [esi + 0x35], 9
        R.ebp = (R.m.u32(((R.ecx + 0x4782) | 0) >>> 0)) | 0; // 6f2b83: mov ebp, dword ptr [ecx + 0x4782]
        R.edx = (0x24) | 0; // 6f2b89: mov edx, 0x24
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6f2b8e: add ebp, edx
        R.m.w32(((R.ecx + 0x4782) | 0) >>> 0, (R.ebp >>> 0)); // 6f2b90: mov dword ptr [ecx + 0x4782], ebp
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2b96: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4786) | 0) >>> 0), (R.edx >>> 0), 32)); // 6f2b9c: add dword ptr [eax + 0x4786], edx
        pc = 0x6f2ba2; continue;
      case 0x6f2ba2:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2ba2: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u16(((R.esp + 0x278) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f2ba8: movsx ecx, word ptr [esp + 0x278]
        R.m.w8(((R.eax + 0x8ea9) | 0) >>> 0, 0x0); // 6f2bb0: mov byte ptr [eax + 0x8ea9], 0
        R.eax = ((R.ecx >>> 0)) | 0; // 6f2bb7: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), 0xf, 32)) | 0; // 6f2bb9: sub eax, 0xf
        if (R.zf) { pc = 0x6f395b; continue; } // 6f2bbc: je 0x6f395b
        pc = 0x6f2bc2; continue;
      case 0x6f2bc2:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 6f2bc2: sub eax, 2
        if (R.zf) { pc = 0x6f320e; continue; } // 6f2bc5: je 0x6f320e
        pc = 0x6f2bcb; continue;
      case 0x6f2bcb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f2bcb: dec eax
        if (R.zf) { pc = 0x6f2c46; continue; } // 6f2bcc: je 0x6f2c46
        pc = 0x6f2bce; continue;
      case 0x6f2bce:
        R.push((R.ecx >>> 0)); // 6f2bce: push ecx
        R.push(0xa16084); // 6f2bcf: push 0xa16084
        R.push(0xde1f64); // 6f2bd4: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6f2bd9: call 0x944c9f
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 6f2bde: lea ecx, [esp + 0x78]
        R.edx = (((R.esp + 0x178) | 0)) | 0; // 6f2be2: lea edx, [esp + 0x178]
        R.push((R.ecx >>> 0)); // 6f2be9: push ecx
        R.push((R.edx >>> 0)); // 6f2bea: push edx
        R.push(0x0); // 6f2beb: push 0
        R.push(0x0); // 6f2bed: push 0
        R.push(0xa16058); // 6f2bef: push 0xa16058
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 6f2bf4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 6f2bf9: add esp, 0x20
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 6f2bfc: lea eax, [esp + 0x6c]
        R.ecx = (((R.esp + 0x16c) | 0)) | 0; // 6f2c00: lea ecx, [esp + 0x16c]
        R.push(0xfd3); // 6f2c07: push 0xfd3
        R.push((R.eax >>> 0)); // 6f2c0c: push eax
        R.push((R.ecx >>> 0)); // 6f2c0d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6f2c0e: call 0x90d130
        R.push((R.eax >>> 0)); // 6f2c13: push eax
        R.push(0x9870e8); // 6f2c14: push 0x9870e8
        R.push(0xae24d0); // 6f2c19: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6f2c1e: call 0x944c9f
        R.push(0x0); // 6f2c23: push 0
        R.push(0xae24d0); // 6f2c25: push 0xae24d0
        R.push(0x9870e0); // 6f2c2a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6f2c2f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6f2c34: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6f2c37: mov dword ptr [0xb67a34], 0
        pc = 0x6f3a67; continue; // 6f2c41: jmp 0x6f3a67
      case 0x6f2c46:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2c46: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2c49: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2c4f: test dl, dl
        if (!R.zf) { pc = 0x6f2c6d; continue; } // 6f2c51: jne 0x6f2c6d
        pc = 0x6f2c53; continue;
      case 0x6f2c53:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f2c53: cmp cl, 2
        if (R.cL) { pc = 0x6f2c85; continue; } // 6f2c56: jl 0x6f2c85
        pc = 0x6f2c58; continue;
      case 0x6f2c58:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2c58: cmp cl, 6
        if (!R.cLE) { pc = 0x6f2c85; continue; } // 6f2c5b: jg 0x6f2c85
        pc = 0x6f2c5d; continue;
      case 0x6f2c5d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2c5d: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f2c63: cmp al, 0xa
        if (R.cL) { pc = 0x6f2c85; continue; } // 6f2c65: jl 0x6f2c85
        pc = 0x6f2c67; continue;
      case 0x6f2c67:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f2c67: cmp al, 0xb
        if (R.cLE) { pc = 0x6f2c8a; continue; } // 6f2c69: jle 0x6f2c8a
        pc = 0x6f2c6b; continue;
      case 0x6f2c6b:
        pc = 0x6f2c85; continue; // 6f2c6b: jmp 0x6f2c85
      case 0x6f2c6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f2c6d: cmp cl, 2
        if (R.cL) { pc = 0x6f2c85; continue; } // 6f2c70: jl 0x6f2c85
        pc = 0x6f2c72; continue;
      case 0x6f2c72:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2c72: cmp cl, 6
        if (!R.cLE) { pc = 0x6f2c85; continue; } // 6f2c75: jg 0x6f2c85
        pc = 0x6f2c77; continue;
      case 0x6f2c77:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2c77: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2c7d: test al, al
        if (R.cL) { pc = 0x6f2c85; continue; } // 6f2c7f: jl 0x6f2c85
        pc = 0x6f2c81; continue;
      case 0x6f2c81:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2c81: cmp al, 1
        if (R.cLE) { pc = 0x6f2c8a; continue; } // 6f2c83: jle 0x6f2c8a
        pc = 0x6f2c85; continue;
      case 0x6f2c85:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f2c85: cmp bl, 4
        if (!R.zf) { pc = 0x6f2c92; continue; } // 6f2c88: jne 0x6f2c92
        pc = 0x6f2c8a; continue;
      case 0x6f2c8a:
        R.m.w8(((R.esp + 0x27c) | 0) >>> 0, 0x0); // 6f2c8a: mov byte ptr [esp + 0x27c], 0
        pc = 0x6f2c92; continue;
      case 0x6f2c92:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f2c92: test edi, edi
        if (R.zf) { pc = 0x6f2eac; continue; } // 6f2c94: je 0x6f2eac
        pc = 0x6f2c9a; continue;
      case 0x6f2c9a:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f2c9a: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f2ca0: test ecx, ecx
        if (R.zf) { pc = 0x6f2cb4; continue; } // 6f2ca2: je 0x6f2cb4
        pc = 0x6f2ca4; continue;
      case 0x6f2ca4:
        R.push((R.edi >>> 0)); // 6f2ca4: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f2ca5: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f2caa: cmp ax, 1
        if (R.zf) { pc = 0x6f2d3b; continue; } // 6f2cae: je 0x6f2d3b
        pc = 0x6f2cb4; continue;
      case 0x6f2cb4:
        R.fpush(R.f32(((R.esi + 0x71) | 0))); // 6f2cb4: fld dword ptr [esi + 0x71]
        R.fcom(R.st[0], 15.0); R.fpop(); // 6f2cb7: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2cbd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f2cbf: test ah, 0x41
        if (R.zf) { pc = 0x6f2cd7; continue; } // 6f2cc2: je 0x6f2cd7
        pc = 0x6f2cc4; continue;
      case 0x6f2cc4:
        R.fpush(R.f32(((R.esi + 0x71) | 0))); // 6f2cc4: fld dword ptr [esi + 0x71]
        R.st[0] = R.st[0] - R.f32(((R.edi + 0x71) | 0)); // 6f2cc7: fsub dword ptr [edi + 0x71]
        R.fcom(R.st[0], 10.0); R.fpop(); // 6f2cca: fcomp dword ptr [0x968a78]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2cd0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f2cd2: test ah, 0x41
        if (!R.zf) { pc = 0x6f2d1b; continue; } // 6f2cd5: jne 0x6f2d1b
        pc = 0x6f2cd7; continue;
      case 0x6f2cd7:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6f2cd7: fld dword ptr [esi + 0x95]
        R.ftol(); // 6f2cdd: call 0x945640
        R.push((R.eax >>> 0)); // 6f2ce2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2ce3: call 0x90cfc0
        R.push(0x1e); // 6f2ce8: push 0x1e
        R.ebx = ((R.eax >>> 0)) | 0; // 6f2cea: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2cec: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f2cf1: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f2cf4: cmp ebx, eax
        if (!R.cL) { pc = 0x6f2d1b; continue; } // 6f2cf6: jge 0x6f2d1b
        pc = 0x6f2cf8; continue;
      case 0x6f2cf8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2cf8: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2cfb: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2cfe: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2d04: push 0
        R.push((R.edx >>> 0)); // 6f2d06: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d07: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f2d0a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d0b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f2d0e: push edx
        R.push((R.ecx >>> 0)); // 6f2d0f: push ecx
        R.push((R.eax >>> 0)); // 6f2d10: push eax
        R.push(0x2173); // 6f2d11: push 0x2173
        pc = 0x6f2dae; continue; // 6f2d16: jmp 0x6f2dae
      case 0x6f2d1b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d1b: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d1e: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2d21: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2d27: push 0
        R.push((R.edx >>> 0)); // 6f2d29: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d2a: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6f2d2d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d2e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f2d31: push edx
        R.push((R.ecx >>> 0)); // 6f2d32: push ecx
        R.push((R.eax >>> 0)); // 6f2d33: push eax
        R.push(0x1f4a); // 6f2d34: push 0x1f4a
        pc = 0x6f2dae; continue; // 6f2d39: jmp 0x6f2dae
      case 0x6f2d3b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d3b: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d3e: mov al, byte ptr [esi + 0x102]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2d44: test cl, cl
        if (!R.zf) { pc = 0x6f2d60; continue; } // 6f2d46: jne 0x6f2d60
        pc = 0x6f2d48; continue;
      case 0x6f2d48:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2d48: cmp al, 2
        if (R.cL) { pc = 0x6f2d76; continue; } // 6f2d4a: jl 0x6f2d76
        pc = 0x6f2d4c; continue;
      case 0x6f2d4c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f2d4c: cmp al, 6
        if (!R.cLE) { pc = 0x6f2d76; continue; } // 6f2d4e: jg 0x6f2d76
        pc = 0x6f2d50; continue;
      case 0x6f2d50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d50: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f2d56: cmp al, 0xa
        if (R.cL) { pc = 0x6f2d76; continue; } // 6f2d58: jl 0x6f2d76
        pc = 0x6f2d5a; continue;
      case 0x6f2d5a:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f2d5a: cmp al, 0xb
        if (R.cLE) { pc = 0x6f2d93; continue; } // 6f2d5c: jle 0x6f2d93
        pc = 0x6f2d5e; continue;
      case 0x6f2d5e:
        pc = 0x6f2d76; continue; // 6f2d5e: jmp 0x6f2d76
      case 0x6f2d60:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2d60: cmp al, 2
        if (R.cL) { pc = 0x6f2d76; continue; } // 6f2d62: jl 0x6f2d76
        pc = 0x6f2d64; continue;
      case 0x6f2d64:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f2d64: cmp al, 6
        if (!R.cLE) { pc = 0x6f2d76; continue; } // 6f2d66: jg 0x6f2d76
        pc = 0x6f2d68; continue;
      case 0x6f2d68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d68: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2d6e: test al, al
        if (R.cL) { pc = 0x6f2d76; continue; } // 6f2d70: jl 0x6f2d76
        pc = 0x6f2d72; continue;
      case 0x6f2d72:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2d72: cmp al, 1
        if (R.cLE) { pc = 0x6f2d93; continue; } // 6f2d74: jle 0x6f2d93
        pc = 0x6f2d76; continue;
      case 0x6f2d76:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d76: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2d79: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2d7f: push 0
        R.push((R.edx >>> 0)); // 6f2d81: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d82: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f2d85: push edx
        R.push((R.ecx >>> 0)); // 6f2d86: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d87: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2d8a: push ecx
        R.push((R.eax >>> 0)); // 6f2d8b: push eax
        R.push(0x2158); // 6f2d8c: push 0x2158
        pc = 0x6f2dae; continue; // 6f2d91: jmp 0x6f2dae
      case 0x6f2d93:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d93: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2d96: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2d9c: push 0
        R.push((R.edx >>> 0)); // 6f2d9e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2d9f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f2da2: push edx
        R.push((R.ecx >>> 0)); // 6f2da3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2da4: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f2da7: push ecx
        R.push((R.eax >>> 0)); // 6f2da8: push eax
        R.push(0x1f55); // 6f2da9: push 0x1f55
        pc = 0x6f2dae; continue;
      case 0x6f2dae:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f2dae: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2db4: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2db9: mov al, byte ptr [esp + 0x27c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2dc0: test al, al
        if (R.zf) { pc = 0x6f3a67; continue; } // 6f2dc2: je 0x6f3a67
        pc = 0x6f2dc8; continue;
      case 0x6f2dc8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2dc8: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f2dcb: cmp cl, 1
        if (!R.zf) { pc = 0x6f2dda; continue; } // 6f2dce: jne 0x6f2dda
        pc = 0x6f2dd0; continue;
      case 0x6f2dd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2dd0: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f2dd6: cmp al, 3
        if (R.cL) { pc = 0x6f2df0; continue; } // 6f2dd8: jl 0x6f2df0
        pc = 0x6f2dda; continue;
      case 0x6f2dda:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2dda: test cl, cl
        if (!R.zf) { pc = 0x6f3a67; continue; } // 6f2ddc: jne 0x6f3a67
        pc = 0x6f2de2; continue;
      case 0x6f2de2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2de2: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6f2de8: cmp al, 8
        if (R.cLE) { pc = 0x6f3a67; continue; } // 6f2dea: jle 0x6f3a67
        pc = 0x6f2df0; continue;
      case 0x6f2df0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2df0: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 6f2df6: push 1
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2df8: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2dfa: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f2e00: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f2e01: sete al
        R.push((R.edx >>> 0)); // 6f2e04: push edx
        R.push((R.eax >>> 0)); // 6f2e05: push eax
        R.call(0x6c3950, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6f2e06: call 0x6c3950
        R.fcom(R.st[0], 1.5); R.fpop(); // 6f2e0b: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f2e11: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f2e13: test ah, 0x41
        if (!R.zf) { pc = 0x6f3a67; continue; } // 6f2e16: jne 0x6f3a67
        pc = 0x6f2e1c; continue;
      case 0x6f2e1c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2e1c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2e1f: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f2e21: sete cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f2e24: movsx eax, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f2e27: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6f2e2a: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f2e2d: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6f2e2f: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f2e32: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6f2e35: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2e38: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x9766) | 0) >>> 0)) | 0; // 6f2e3e: mov ecx, dword ptr [edx + eax + 0x9766]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x4, 8); // 6f2e45: test ch, 4
        if (R.zf) { pc = 0x6f2e82; continue; } // 6f2e48: je 0x6f2e82
        pc = 0x6f2e4a; continue;
      case 0x6f2e4a:
        R.push(0x2); // 6f2e4a: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f2e4c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f2e51: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f2e54: test eax, eax
        if (!R.zf) { pc = 0x6f2e82; continue; } // 6f2e56: jne 0x6f2e82
        pc = 0x6f2e58; continue;
      case 0x6f2e58:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2e58: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2e5b: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2e5e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2e64: push 0
        R.push(0xffffffff); // 6f2e66: push -1
        R.push(0xffffffff); // 6f2e68: push -1
        R.push((R.ecx >>> 0)); // 6f2e6a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f2e6b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f2e71: push edx
        R.push((R.eax >>> 0)); // 6f2e72: push eax
        R.push(0x20de); // 6f2e73: push 0x20de
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2e78: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f2e7d: jmp 0x6f3a67
      case 0x6f2e82:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2e82: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2e85: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2e88: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2e8e: push 0
        R.push(0xffffffff); // 6f2e90: push -1
        R.push(0xffffffff); // 6f2e92: push -1
        R.push((R.ecx >>> 0)); // 6f2e94: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f2e95: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f2e9b: push edx
        R.push((R.eax >>> 0)); // 6f2e9c: push eax
        R.push(0x1f45); // 6f2e9d: push 0x1f45
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2ea2: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f2ea7: jmp 0x6f3a67
      case 0x6f2eac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2eac: mov al, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2eb0: test dl, dl
        if (!R.zf) { pc = 0x6f2eca; continue; } // 6f2eb2: jne 0x6f2eca
        pc = 0x6f2eb4; continue;
      case 0x6f2eb4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2eb4: cmp al, 2
        if (R.cL) { pc = 0x6f2f30; continue; } // 6f2eb6: jl 0x6f2f30
        pc = 0x6f2eb8; continue;
      case 0x6f2eb8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f2eb8: cmp al, 6
        if (!R.cLE) { pc = 0x6f2f30; continue; } // 6f2eba: jg 0x6f2f30
        pc = 0x6f2ebc; continue;
      case 0x6f2ebc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2ebc: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f2ec0: cmp al, 0xa
        if (R.cL) { pc = 0x6f2f30; continue; } // 6f2ec2: jl 0x6f2f30
        pc = 0x6f2ec4; continue;
      case 0x6f2ec4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f2ec4: cmp al, 0xb
        if (R.cLE) { pc = 0x6f2ee1; continue; } // 6f2ec6: jle 0x6f2ee1
        pc = 0x6f2ec8; continue;
      case 0x6f2ec8:
        pc = 0x6f2f30; continue; // 6f2ec8: jmp 0x6f2f30
      case 0x6f2eca:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f2eca: cmp al, 2
        if (R.cL) { pc = 0x6f2f30; continue; } // 6f2ecc: jl 0x6f2f30
        pc = 0x6f2ece; continue;
      case 0x6f2ece:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x6, 8); // 6f2ece: cmp byte ptr [esp + 0x14], 6
        if (!R.cLE) { pc = 0x6f2f30; continue; } // 6f2ed3: jg 0x6f2f30
        pc = 0x6f2ed5; continue;
      case 0x6f2ed5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2ed5: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2ed9: test al, al
        if (R.cL) { pc = 0x6f2f30; continue; } // 6f2edb: jl 0x6f2f30
        pc = 0x6f2edd; continue;
      case 0x6f2edd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2edd: cmp al, 1
        if (!R.cLE) { pc = 0x6f2f30; continue; } // 6f2edf: jg 0x6f2f30
        pc = 0x6f2ee1; continue;
      case 0x6f2ee1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2ee1: mov al, byte ptr [esi + 0x103]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2ee7: test dl, dl
        if (!R.zf) { pc = 0x6f2f0e; continue; } // 6f2ee9: jne 0x6f2f0e
        pc = 0x6f2eeb; continue;
      case 0x6f2eeb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f2eeb: cmp cl, 2
        if (R.cL) { pc = 0x6f3599; continue; } // 6f2eee: jl 0x6f3599
        pc = 0x6f2ef4; continue;
      case 0x6f2ef4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2ef4: cmp cl, 6
        if (!R.cLE) { pc = 0x6f3599; continue; } // 6f2ef7: jg 0x6f3599
        pc = 0x6f2efd; continue;
      case 0x6f2efd:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f2efd: cmp al, 0xa
        if (R.cL) { pc = 0x6f3599; continue; } // 6f2eff: jl 0x6f3599
        pc = 0x6f2f05; continue;
      case 0x6f2f05:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f2f05: cmp al, 0xb
        if (R.cLE) { pc = 0x6f2f30; continue; } // 6f2f07: jle 0x6f2f30
        pc = 0x6f2f09; continue;
      case 0x6f2f09:
        pc = 0x6f3599; continue; // 6f2f09: jmp 0x6f3599
      case 0x6f2f0e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f2f0e: cmp cl, 2
        if (R.cL) { pc = 0x6f3599; continue; } // 6f2f11: jl 0x6f3599
        pc = 0x6f2f17; continue;
      case 0x6f2f17:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2f17: cmp cl, 6
        if (!R.cLE) { pc = 0x6f3599; continue; } // 6f2f1a: jg 0x6f3599
        pc = 0x6f2f20; continue;
      case 0x6f2f20:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2f20: test al, al
        if (R.cL) { pc = 0x6f3599; continue; } // 6f2f22: jl 0x6f3599
        pc = 0x6f2f28; continue;
      case 0x6f2f28:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2f28: cmp al, 1
        if (!R.cLE) { pc = 0x6f3599; continue; } // 6f2f2a: jg 0x6f3599
        pc = 0x6f2f30; continue;
      case 0x6f2f30:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f2f30: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2f34: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f2f3a: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f2f3b: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2f40: test al, al
        if (R.zf) { pc = 0x6f2f78; continue; } // 6f2f42: je 0x6f2f78
        pc = 0x6f2f44; continue;
      case 0x6f2f44:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2f44: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2f47: mov dl, byte ptr [esp + 0x12]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f2f4b: test cl, cl
        if (!R.zf) { pc = 0x6f2f60; continue; } // 6f2f4d: jne 0x6f2f60
        pc = 0x6f2f4f; continue;
      case 0x6f2f4f:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6f2f4f: cmp dl, 0xb
        if (!R.zf) { pc = 0x6f2f60; continue; } // 6f2f52: jne 0x6f2f60
        pc = 0x6f2f54; continue;
      case 0x6f2f54:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6f2f54: cmp byte ptr [esi + 0x103], dl
        if (R.cL) { pc = 0x6f35ff; continue; } // 6f2f5a: jl 0x6f35ff
        pc = 0x6f2f60; continue;
      case 0x6f2f60:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f2f60: cmp cl, 1
        if (!R.zf) { pc = 0x6f2f7c; continue; } // 6f2f63: jne 0x6f2f7c
        pc = 0x6f2f65; continue;
      case 0x6f2f65:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f2f65: test dl, dl
        if (!R.zf) { pc = 0x6f2f7c; continue; } // 6f2f67: jne 0x6f2f7c
        pc = 0x6f2f69; continue;
      case 0x6f2f69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2f69: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2f6f: test al, al
        if (R.cLE) { pc = 0x6f2f7c; continue; } // 6f2f71: jle 0x6f2f7c
        pc = 0x6f2f73; continue;
      case 0x6f2f73:
        pc = 0x6f35ff; continue; // 6f2f73: jmp 0x6f35ff
      case 0x6f2f78:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2f78: mov dl, byte ptr [esp + 0x12]
        pc = 0x6f2f7c; continue;
      case 0x6f2f7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2f7c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2f7f: test al, al
        if (!R.zf) { pc = 0x6f2f90; continue; } // 6f2f81: jne 0x6f2f90
        pc = 0x6f2f83; continue;
      case 0x6f2f83:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6f2f83: cmp dl, 6
        if (!R.zf) { pc = 0x6f2f90; continue; } // 6f2f86: jne 0x6f2f90
        pc = 0x6f2f88; continue;
      case 0x6f2f88:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6f2f88: cmp byte ptr [esi + 0x103], dl
        if (R.cL) { pc = 0x6f2fa1; continue; } // 6f2f8e: jl 0x6f2fa1
        pc = 0x6f2f90; continue;
      case 0x6f2f90:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2f90: cmp al, 1
        if (!R.zf) { pc = 0x6f2fd7; continue; } // 6f2f92: jne 0x6f2fd7
        pc = 0x6f2f94; continue;
      case 0x6f2f94:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 6f2f94: cmp dl, 5
        if (!R.zf) { pc = 0x6f2fc8; continue; } // 6f2f97: jne 0x6f2fc8
        pc = 0x6f2f99; continue;
      case 0x6f2f99:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6f2f99: cmp byte ptr [esi + 0x103], dl
        if (R.cLE) { pc = 0x6f2fc8; continue; } // 6f2f9f: jle 0x6f2fc8
        pc = 0x6f2fa1; continue;
      case 0x6f2fa1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f2fa1: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f2fa7: push 0
        R.push(0xffffffff); // 6f2fa9: push -1
        R.push(0xffffffff); // 6f2fab: push -1
        R.push((R.eax >>> 0)); // 6f2fad: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2fae: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f2fb1: push eax
        R.push((R.ecx >>> 0)); // 6f2fb2: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f2fb3: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1f51); // 6f2fb9: push 0x1f51
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f2fbe: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f2fc3: jmp 0x6f3a67
      case 0x6f2fc8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2fc8: cmp al, 1
        if (!R.zf) { pc = 0x6f2fd7; continue; } // 6f2fca: jne 0x6f2fd7
        pc = 0x6f2fcc; continue;
      case 0x6f2fcc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2fcc: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2fd2: cmp cl, 6
        if (!R.cL) { pc = 0x6f2fe6; continue; } // 6f2fd5: jge 0x6f2fe6
        pc = 0x6f2fd7; continue;
      case 0x6f2fd7:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2fd7: test al, al
        if (!R.zf) { pc = 0x6f2ffe; continue; } // 6f2fd9: jne 0x6f2ffe
        pc = 0x6f2fdb; continue;
      case 0x6f2fdb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f2fdb: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f2fe1: cmp cl, 6
        if (!R.cL) { pc = 0x6f2ffe; continue; } // 6f2fe4: jge 0x6f2ffe
        pc = 0x6f2fe6; continue;
      case 0x6f2fe6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f2fe6: test al, al
        if (!R.zf) { pc = 0x6f2ff2; continue; } // 6f2fe8: jne 0x6f2ff2
        pc = 0x6f2fea; continue;
      case 0x6f2fea:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f2fea: cmp dl, cl
        if (R.cL) { pc = 0x6f36a0; continue; } // 6f2fec: jl 0x6f36a0
        pc = 0x6f2ff2; continue;
      case 0x6f2ff2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2ff2: cmp al, 1
        if (!R.zf) { pc = 0x6f300b; continue; } // 6f2ff4: jne 0x6f300b
        pc = 0x6f2ff6; continue;
      case 0x6f2ff6:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f2ff6: cmp dl, cl
        if (!R.cLE) { pc = 0x6f36a0; continue; } // 6f2ff8: jg 0x6f36a0
        pc = 0x6f2ffe; continue;
      case 0x6f2ffe:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f2ffe: cmp al, 1
        if (!R.zf) { pc = 0x6f300b; continue; } // 6f3000: jne 0x6f300b
        pc = 0x6f3002; continue;
      case 0x6f3002:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6f3002: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6f3018; continue; } // 6f3009: jl 0x6f3018
        pc = 0x6f300b; continue;
      case 0x6f300b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f300b: test al, al
        if (!R.zf) { pc = 0x6f3060; continue; } // 6f300d: jne 0x6f3060
        pc = 0x6f300f; continue;
      case 0x6f300f:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6f300f: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x6f3060; continue; } // 6f3016: jle 0x6f3060
        pc = 0x6f3018; continue;
      case 0x6f3018:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3018: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f301e: cmp al, 2
        if (R.cL) { pc = 0x6f3026; continue; } // 6f3020: jl 0x6f3026
        pc = 0x6f3022; continue;
      case 0x6f3022:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f3022: cmp al, 6
        if (R.cLE) { pc = 0x6f3060; continue; } // 6f3024: jle 0x6f3060
        pc = 0x6f3026; continue;
      case 0x6f3026:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3026: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f302c: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f302d: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3032: test al, al
        if (!R.zf) { pc = 0x6f3060; continue; } // 6f3034: jne 0x6f3060
        pc = 0x6f3036; continue;
      case 0x6f3036:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3036: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3039: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f303c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3042: push 0
        R.push(0xffffffff); // 6f3044: push -1
        R.push(0xffffffff); // 6f3046: push -1
        R.push((R.ecx >>> 0)); // 6f3048: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3049: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f304f: push edx
        R.push((R.eax >>> 0)); // 6f3050: push eax
        R.push(0x1f4e); // 6f3051: push 0x1f4e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3056: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f305b: jmp 0x6f3a67
      case 0x6f3060:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3060: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f3066: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f3067: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f306c: test al, al
        if (R.zf) { pc = 0x6f30a3; continue; } // 6f306e: je 0x6f30a3
        pc = 0x6f3070; continue;
      case 0x6f3070:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3070: mov cl, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3073: mov bl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3077: test cl, cl
        if (!R.zf) { pc = 0x6f308c; continue; } // 6f3079: jne 0x6f308c
        pc = 0x6f307b; continue;
      case 0x6f307b:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f307b: cmp bl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6f308c; continue; } // 6f3081: jge 0x6f308c
        pc = 0x6f3083; continue;
      case 0x6f3083:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6f3083: cmp bl, 2
        if (R.cL) { pc = 0x6f3763; continue; } // 6f3086: jl 0x6f3763
        pc = 0x6f308c; continue;
      case 0x6f308c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f308c: cmp cl, 1
        if (!R.zf) { pc = 0x6f30a7; continue; } // 6f308f: jne 0x6f30a7
        pc = 0x6f3091; continue;
      case 0x6f3091:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f3091: cmp bl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6f30a7; continue; } // 6f3097: jle 0x6f30a7
        pc = 0x6f3099; continue;
      case 0x6f3099:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f3099: cmp bl, 6
        if (R.cLE) { pc = 0x6f30a7; continue; } // 6f309c: jle 0x6f30a7
        pc = 0x6f309e; continue;
      case 0x6f309e:
        pc = 0x6f3763; continue; // 6f309e: jmp 0x6f3763
      case 0x6f30a3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f30a3: mov bl, byte ptr [esp + 0x14]
        pc = 0x6f30a7; continue;
      case 0x6f30a7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f30a7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f30ad: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f30ae: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f30b3: test al, al
        if (R.zf) { pc = 0x6f30e5; continue; } // 6f30b5: je 0x6f30e5
        pc = 0x6f30b7; continue;
      case 0x6f30b7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f30b7: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f30ba: test cl, cl
        if (!R.zf) { pc = 0x6f30cf; continue; } // 6f30bc: jne 0x6f30cf
        pc = 0x6f30be; continue;
      case 0x6f30be:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f30be: cmp bl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6f30cf; continue; } // 6f30c4: jle 0x6f30cf
        pc = 0x6f30c6; continue;
      case 0x6f30c6:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f30c6: cmp bl, 6
        if (!R.cLE) { pc = 0x6f37c4; continue; } // 6f30c9: jg 0x6f37c4
        pc = 0x6f30cf; continue;
      case 0x6f30cf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f30cf: cmp cl, 1
        if (!R.zf) { pc = 0x6f30e5; continue; } // 6f30d2: jne 0x6f30e5
        pc = 0x6f30d4; continue;
      case 0x6f30d4:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f30d4: cmp bl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6f30e5; continue; } // 6f30da: jge 0x6f30e5
        pc = 0x6f30dc; continue;
      case 0x6f30dc:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6f30dc: cmp bl, 2
        if (R.cL) { pc = 0x6f37c4; continue; } // 6f30df: jl 0x6f37c4
        pc = 0x6f30e5; continue;
      case 0x6f30e5:
        R.eax = (R.m.u32(((R.esi + 0x1ae) | 0) >>> 0)) | 0; // 6f30e5: mov eax, dword ptr [esi + 0x1ae]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f30eb: test eax, eax
        if (R.zf) { pc = 0x6f3166; continue; } // 6f30ed: je 0x6f3166
        pc = 0x6f30ef; continue;
      case 0x6f30ef:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f30ef: mov cl, byte ptr [eax + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f30f5: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f30fb: cmp cl, dl
        if (!R.zf) { pc = 0x6f3166; continue; } // 6f30fd: jne 0x6f3166
        pc = 0x6f30ff; continue;
      case 0x6f30ff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f30ff: mov dl, byte ptr [eax + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3105: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f310b: cmp dl, cl
        if (!R.zf) { pc = 0x6f3166; continue; } // 6f310d: jne 0x6f3166
        pc = 0x6f310f; continue;
      case 0x6f310f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f310f: mov bl, byte ptr [eax + 0x10a]
        R.push(0x3); // 6f3115: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f3117: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f311c: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f311f: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f3122: cmp ecx, eax
        if (R.cLE) { pc = 0x6f3166; continue; } // 6f3124: jle 0x6f3166
        pc = 0x6f3126; continue;
      case 0x6f3126:
        R.edi = (R.m.u32(((R.esi + 0x1ae) | 0) >>> 0)) | 0; // 6f3126: mov edi, dword ptr [esi + 0x1ae]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f312c: test edi, edi
        if (R.zf) { pc = 0x6f3136; continue; } // 6f312e: je 0x6f3136
        pc = 0x6f3130; continue;
      case 0x6f3130:
        R.sub(R.m.u8(((R.edi + 0x2b) | 0) >>> 0), 0x2, 8); // 6f3130: cmp byte ptr [edi + 0x2b], 2
        if (!R.cL) { pc = 0x6f3166; continue; } // 6f3134: jge 0x6f3166
        pc = 0x6f3136; continue;
      case 0x6f3136:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3136: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3139: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f313f: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f3141: sete dl
        R.push(0x0); // 6f3144: push 0
        R.push((R.edx >>> 0)); // 6f3146: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3147: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f314a: push edx
        R.push((R.eax >>> 0)); // 6f314b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f314c: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f314f: push eax
        R.push((R.ecx >>> 0)); // 6f3150: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f3151: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2172); // 6f3157: push 0x2172
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f315c: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3161: jmp 0x6f3a67
      case 0x6f3166:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f3166: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 6f316d: cmp ax, 0x12
        if (R.zf) { pc = 0x6f3931; continue; } // 6f3171: je 0x6f3931
        pc = 0x6f3177; continue;
      case 0x6f3177:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 6f3177: cmp ax, 0x11
        if (R.zf) { pc = 0x6f3931; continue; } // 6f317b: je 0x6f3931
        pc = 0x6f3181; continue;
      case 0x6f3181:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3181: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3184: mov al, byte ptr [esi + 0x102]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f318a: test cl, cl
        if (!R.zf) { pc = 0x6f31aa; continue; } // 6f318c: jne 0x6f31aa
        pc = 0x6f318e; continue;
      case 0x6f318e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f318e: cmp al, 2
        if (R.cL) { pc = 0x6f31c4; continue; } // 6f3190: jl 0x6f31c4
        pc = 0x6f3192; continue;
      case 0x6f3192:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f3192: cmp al, 6
        if (!R.cLE) { pc = 0x6f31c4; continue; } // 6f3194: jg 0x6f31c4
        pc = 0x6f3196; continue;
      case 0x6f3196:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3196: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f319c: cmp al, 0xa
        if (R.cL) { pc = 0x6f31c4; continue; } // 6f319e: jl 0x6f31c4
        pc = 0x6f31a0; continue;
      case 0x6f31a0:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f31a0: cmp al, 0xb
        if (R.cLE) { pc = 0x6f390a; continue; } // 6f31a2: jle 0x6f390a
        pc = 0x6f31a8; continue;
      case 0x6f31a8:
        pc = 0x6f31c4; continue; // 6f31a8: jmp 0x6f31c4
      case 0x6f31aa:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f31aa: cmp al, 2
        if (R.cL) { pc = 0x6f31c4; continue; } // 6f31ac: jl 0x6f31c4
        pc = 0x6f31ae; continue;
      case 0x6f31ae:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f31ae: cmp al, 6
        if (!R.cLE) { pc = 0x6f31c4; continue; } // 6f31b0: jg 0x6f31c4
        pc = 0x6f31b2; continue;
      case 0x6f31b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f31b2: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f31b8: test al, al
        if (R.cL) { pc = 0x6f31c4; continue; } // 6f31ba: jl 0x6f31c4
        pc = 0x6f31bc; continue;
      case 0x6f31bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f31bc: cmp al, 1
        if (R.cLE) { pc = 0x6f390a; continue; } // 6f31be: jle 0x6f390a
        pc = 0x6f31c4; continue;
      case 0x6f31c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f31c4: mov dl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f31ca: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f31cc: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f31d2: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f31d3: sete al
        R.push((R.eax >>> 0)); // 6f31d6: push eax
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 6f31d7: call 0x6cb930
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f31dc: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f31df: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f31e2: push 0
        R.push(0xffffffff); // 6f31e4: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f31e6: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f31e8: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f31ee: push -1
        R.push((R.ecx >>> 0)); // 6f31f0: push ecx
        R.push((R.edx >>> 0)); // 6f31f1: push edx
        R.push((R.eax >>> 0)); // 6f31f2: push eax
        if (R.zf) { pc = 0x6f3291; continue; } // 6f31f3: je 0x6f3291
        pc = 0x6f31f9; continue;
      case 0x6f31f9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f31f9: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x20d3); // 6f31ff: push 0x20d3
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3204: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3209: jmp 0x6f3a67
      case 0x6f320e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f320e: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3211: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3217: test dl, dl
        if (!R.zf) { pc = 0x6f3235; continue; } // 6f3219: jne 0x6f3235
        pc = 0x6f321b; continue;
      case 0x6f321b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f321b: cmp cl, 2
        if (R.cL) { pc = 0x6f324d; continue; } // 6f321e: jl 0x6f324d
        pc = 0x6f3220; continue;
      case 0x6f3220:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f3220: cmp cl, 6
        if (!R.cLE) { pc = 0x6f324d; continue; } // 6f3223: jg 0x6f324d
        pc = 0x6f3225; continue;
      case 0x6f3225:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3225: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f322b: cmp al, 0xa
        if (R.cL) { pc = 0x6f324d; continue; } // 6f322d: jl 0x6f324d
        pc = 0x6f322f; continue;
      case 0x6f322f:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f322f: cmp al, 0xb
        if (R.cLE) { pc = 0x6f3268; continue; } // 6f3231: jle 0x6f3268
        pc = 0x6f3233; continue;
      case 0x6f3233:
        pc = 0x6f324d; continue; // 6f3233: jmp 0x6f324d
      case 0x6f3235:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f3235: cmp cl, 2
        if (R.cL) { pc = 0x6f324d; continue; } // 6f3238: jl 0x6f324d
        pc = 0x6f323a; continue;
      case 0x6f323a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f323a: cmp cl, 6
        if (!R.cLE) { pc = 0x6f324d; continue; } // 6f323d: jg 0x6f324d
        pc = 0x6f323f; continue;
      case 0x6f323f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f323f: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3245: test al, al
        if (R.cL) { pc = 0x6f324d; continue; } // 6f3247: jl 0x6f324d
        pc = 0x6f3249; continue;
      case 0x6f3249:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f3249: cmp al, 1
        if (R.cLE) { pc = 0x6f3268; continue; } // 6f324b: jle 0x6f3268
        pc = 0x6f324d; continue;
      case 0x6f324d:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f324d: cmp dl, 1
        if (!R.zf) { pc = 0x6f325b; continue; } // 6f3250: jne 0x6f325b
        pc = 0x6f3252; continue;
      case 0x6f3252:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f3252: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f3268; continue; } // 6f3259: jge 0x6f3268
        pc = 0x6f325b; continue;
      case 0x6f325b:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f325b: test dl, dl
        if (!R.zf) { pc = 0x6f3270; continue; } // 6f325d: jne 0x6f3270
        pc = 0x6f325f; continue;
      case 0x6f325f:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 6f325f: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x6f3270; continue; } // 6f3266: jge 0x6f3270
        pc = 0x6f3268; continue;
      case 0x6f3268:
        R.m.w8(((R.esp + 0x27c) | 0) >>> 0, 0x0); // 6f3268: mov byte ptr [esp + 0x27c], 0
        pc = 0x6f3270; continue;
      case 0x6f3270:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f3270: cmp bl, 4
        if (!R.zf) { pc = 0x6f32c0; continue; } // 6f3273: jne 0x6f32c0
        pc = 0x6f3275; continue;
      case 0x6f3275:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0xf, 16); // 6f3275: cmp word ptr [esi + 0x198], 0xf
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f327d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3283: push 0
        R.push(0xffffffff); // 6f3285: push -1
        R.push(0xffffffff); // 6f3287: push -1
        R.push((R.edx >>> 0)); // 6f3289: push edx
        if (!R.zf) { pc = 0x6f32a6; continue; } // 6f328a: jne 0x6f32a6
        pc = 0x6f328c; continue;
      case 0x6f328c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f328c: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f328f: push ecx
        R.push((R.eax >>> 0)); // 6f3290: push eax
        pc = 0x6f3291; continue;
      case 0x6f3291:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3291: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x20d2); // 6f3297: push 0x20d2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f329c: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f32a1: jmp 0x6f3a67
      case 0x6f32a6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f32a6: mov dl, byte ptr [esi + 0x2e]
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f32a9: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f32af: push edx
        R.push((R.eax >>> 0)); // 6f32b0: push eax
        R.push(0x2009); // 6f32b1: push 0x2009
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f32b6: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f32bb: jmp 0x6f3a67
      case 0x6f32c0:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f32c0: test edi, edi
        if (R.zf) { pc = 0x6f347d; continue; } // 6f32c2: je 0x6f347d
        pc = 0x6f32c8; continue;
      case 0x6f32c8:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6f32c8: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f32ce: test ecx, ecx
        if (R.zf) { pc = 0x6f32e2; continue; } // 6f32d0: je 0x6f32e2
        pc = 0x6f32d2; continue;
      case 0x6f32d2:
        R.push((R.edi >>> 0)); // 6f32d2: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f32d3: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f32d8: cmp ax, 1
        if (R.zf) { pc = 0x6f3369; continue; } // 6f32dc: je 0x6f3369
        pc = 0x6f32e2; continue;
      case 0x6f32e2:
        R.fpush(R.f32(((R.esi + 0x71) | 0))); // 6f32e2: fld dword ptr [esi + 0x71]
        R.fcom(R.st[0], 15.0); R.fpop(); // 6f32e5: fcomp dword ptr [0x96b020]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f32eb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f32ed: test ah, 0x41
        if (R.zf) { pc = 0x6f3305; continue; } // 6f32f0: je 0x6f3305
        pc = 0x6f32f2; continue;
      case 0x6f32f2:
        R.fpush(R.f32(((R.esi + 0x71) | 0))); // 6f32f2: fld dword ptr [esi + 0x71]
        R.st[0] = R.st[0] - R.f32(((R.edi + 0x71) | 0)); // 6f32f5: fsub dword ptr [edi + 0x71]
        R.fcom(R.st[0], 10.0); R.fpop(); // 6f32f8: fcomp dword ptr [0x968a78]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f32fe: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f3300: test ah, 0x41
        if (!R.zf) { pc = 0x6f3349; continue; } // 6f3303: jne 0x6f3349
        pc = 0x6f3305; continue;
      case 0x6f3305:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 6f3305: fld dword ptr [esi + 0x95]
        R.ftol(); // 6f330b: call 0x945640
        R.push((R.eax >>> 0)); // 6f3310: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f3311: call 0x90cfc0
        R.push(0x1e); // 6f3316: push 0x1e
        R.ebx = ((R.eax >>> 0)) | 0; // 6f3318: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f331a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f331f: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f3322: cmp ebx, eax
        if (!R.cL) { pc = 0x6f3349; continue; } // 6f3324: jge 0x6f3349
        pc = 0x6f3326; continue;
      case 0x6f3326:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3326: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3329: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f332c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3332: push 0
        R.push((R.ecx >>> 0)); // 6f3334: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3335: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f3338: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3339: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f333c: push ecx
        R.push((R.edx >>> 0)); // 6f333d: push edx
        R.push((R.eax >>> 0)); // 6f333e: push eax
        R.push(0x2173); // 6f333f: push 0x2173
        pc = 0x6f33dc; continue; // 6f3344: jmp 0x6f33dc
      case 0x6f3349:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3349: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f334c: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f334f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3355: push 0
        R.push((R.ecx >>> 0)); // 6f3357: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3358: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f335b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f335c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f335f: push ecx
        R.push((R.edx >>> 0)); // 6f3360: push edx
        R.push((R.eax >>> 0)); // 6f3361: push eax
        R.push(0x1f4a); // 6f3362: push 0x1f4a
        pc = 0x6f33dc; continue; // 6f3367: jmp 0x6f33dc
      case 0x6f3369:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3369: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f336c: mov al, byte ptr [esi + 0x102]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3372: test cl, cl
        if (!R.zf) { pc = 0x6f338e; continue; } // 6f3374: jne 0x6f338e
        pc = 0x6f3376; continue;
      case 0x6f3376:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f3376: cmp al, 2
        if (R.cL) { pc = 0x6f33a4; continue; } // 6f3378: jl 0x6f33a4
        pc = 0x6f337a; continue;
      case 0x6f337a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f337a: cmp al, 6
        if (!R.cLE) { pc = 0x6f33a4; continue; } // 6f337c: jg 0x6f33a4
        pc = 0x6f337e; continue;
      case 0x6f337e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f337e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f3384: cmp al, 0xa
        if (R.cL) { pc = 0x6f33a4; continue; } // 6f3386: jl 0x6f33a4
        pc = 0x6f3388; continue;
      case 0x6f3388:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f3388: cmp al, 0xb
        if (R.cLE) { pc = 0x6f33c1; continue; } // 6f338a: jle 0x6f33c1
        pc = 0x6f338c; continue;
      case 0x6f338c:
        pc = 0x6f33a4; continue; // 6f338c: jmp 0x6f33a4
      case 0x6f338e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f338e: cmp al, 2
        if (R.cL) { pc = 0x6f33a4; continue; } // 6f3390: jl 0x6f33a4
        pc = 0x6f3392; continue;
      case 0x6f3392:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f3392: cmp al, 6
        if (!R.cLE) { pc = 0x6f33a4; continue; } // 6f3394: jg 0x6f33a4
        pc = 0x6f3396; continue;
      case 0x6f3396:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3396: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f339c: test al, al
        if (R.cL) { pc = 0x6f33a4; continue; } // 6f339e: jl 0x6f33a4
        pc = 0x6f33a0; continue;
      case 0x6f33a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f33a0: cmp al, 1
        if (R.cLE) { pc = 0x6f33c1; continue; } // 6f33a2: jle 0x6f33c1
        pc = 0x6f33a4; continue;
      case 0x6f33a4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33a4: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f33a7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f33ad: push 0
        R.push((R.edx >>> 0)); // 6f33af: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33b0: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f33b3: push edx
        R.push((R.ecx >>> 0)); // 6f33b4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33b5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f33b8: push ecx
        R.push((R.eax >>> 0)); // 6f33b9: push eax
        R.push(0x2158); // 6f33ba: push 0x2158
        pc = 0x6f33dc; continue; // 6f33bf: jmp 0x6f33dc
      case 0x6f33c1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33c1: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f33c4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f33ca: push 0
        R.push((R.edx >>> 0)); // 6f33cc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33cd: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f33d0: push edx
        R.push((R.ecx >>> 0)); // 6f33d1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33d2: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f33d5: push ecx
        R.push((R.eax >>> 0)); // 6f33d6: push eax
        R.push(0x1f55); // 6f33d7: push 0x1f55
        pc = 0x6f33dc; continue;
      case 0x6f33dc:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f33dc: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f33e2: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33e7: mov al, byte ptr [esp + 0x27c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f33ee: test al, al
        if (R.zf) { pc = 0x6f3a67; continue; } // 6f33f0: je 0x6f3a67
        pc = 0x6f33f6; continue;
      case 0x6f33f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33f6: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33f9: mov dl, byte ptr [esi + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f33ff: mov al, byte ptr [esi + 0x102]
        R.push(0x1); // 6f3405: push 1
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3407: test cl, cl
        R.push((R.edx >>> 0)); // 6f3409: push edx
        R.push((R.eax >>> 0)); // 6f340a: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f340b: sete cl
        R.push((R.ecx >>> 0)); // 6f340e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f340f: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c3950, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6f3415: call 0x6c3950
        R.fcom(R.st[0], 1.5); R.fpop(); // 6f341a: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f3420: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f3422: test ah, 0x41
        if (!R.zf) { pc = 0x6f3a67; continue; } // 6f3425: jne 0x6f3a67
        pc = 0x6f342b; continue;
      case 0x6f342b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f342b: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f342e: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3434: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f3436: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3439: movsx eax, al
        R.push(0x0); // 6f343c: push 0
        R.push(0xffffffff); // 6f343e: push -1
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3440: lea edi, [eax + eax*4]
        R.push(0xffffffff); // 6f3443: push -1
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 6f3445: shl edi, 5
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f3448: sub edi, eax
        R.push((R.edx >>> 0)); // 6f344a: push edx
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 6f344b: lea edi, [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f344e: add eax, ecx
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 6f3450: lea edi, [edi + edi*4]
        R.ebx = (R.m.u32(((R.eax + R.edi * 2 + 0x9766) | 0) >>> 0)) | 0; // 6f3453: mov ebx, dword ptr [eax + edi*2 + 0x9766]
        R.logic(((R.ebx >>> 8) & 0xff) & 0x4, 8); // 6f345a: test bh, 4
        if (R.zf) { pc = 0x6f3502; continue; } // 6f345d: je 0x6f3502
        pc = 0x6f3463; continue;
      case 0x6f3463:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3463: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f3466: push edx
        R.push((R.ecx >>> 0)); // 6f3467: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f3468: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x20de); // 6f346e: push 0x20de
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3473: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3478: jmp 0x6f3a67
      case 0x6f347d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f347d: mov al, byte ptr [esp + 0x27c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3484: test al, al
        if (R.zf) { pc = 0x6f351c; continue; } // 6f3486: je 0x6f351c
        pc = 0x6f348c; continue;
      case 0x6f348c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f348c: mov al, byte ptr [esi + 0x103]
        R.push(0x1); // 6f3492: push 1
        R.push((R.eax >>> 0)); // 6f3494: push eax
        R.push((R.ecx >>> 0)); // 6f3495: push ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3496: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f3498: sete cl
        R.push((R.ecx >>> 0)); // 6f349b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f349c: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c3950, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6f34a2: call 0x6c3950
        R.fcom(R.st[0], 1.5); R.fpop(); // 6f34a7: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f34ad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f34af: test ah, 0x41
        if (!R.zf) { pc = 0x6f351c; continue; } // 6f34b2: jne 0x6f351c
        pc = 0x6f34b4; continue;
      case 0x6f34b4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f34b4: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f34b7: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f34bd: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f34bf: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f34c2: movsx eax, al
        R.push(0x0); // 6f34c5: push 0
        R.push(0xffffffff); // 6f34c7: push -1
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 6f34c9: lea edi, [eax + eax*4]
        R.push(0xffffffff); // 6f34cc: push -1
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 6f34ce: shl edi, 5
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f34d1: sub edi, eax
        R.push((R.edx >>> 0)); // 6f34d3: push edx
        R.edi = (((R.eax + R.edi * 4) | 0)) | 0; // 6f34d4: lea edi, [eax + edi*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f34d7: add eax, ecx
        R.edi = (((R.edi + R.edi * 4) | 0)) | 0; // 6f34d9: lea edi, [edi + edi*4]
        R.ebx = (R.m.u32(((R.eax + R.edi * 2 + 0x9766) | 0) >>> 0)) | 0; // 6f34dc: mov ebx, dword ptr [eax + edi*2 + 0x9766]
        R.logic(((R.ebx >>> 8) & 0xff) & 0x4, 8); // 6f34e3: test bh, 4
        if (R.zf) { pc = 0x6f3502; continue; } // 6f34e6: je 0x6f3502
        pc = 0x6f34e8; continue;
      case 0x6f34e8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f34e8: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f34eb: push edx
        R.push((R.ecx >>> 0)); // 6f34ec: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f34ed: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x20de); // 6f34f3: push 0x20de
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f34f8: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f34fd: jmp 0x6f3a67
      case 0x6f3502:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3502: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f3505: push eax
        R.push((R.ecx >>> 0)); // 6f3506: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f3507: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1f45); // 6f350d: push 0x1f45
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3512: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3517: jmp 0x6f3a67
      case 0x6f351c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f351c: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f351f: mov al, byte ptr [esp + 0x14]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3523: test dl, dl
        if (!R.zf) { pc = 0x6f354b; continue; } // 6f3525: jne 0x6f354b
        pc = 0x6f3527; continue;
      case 0x6f3527:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f3527: cmp al, 2
        if (R.cL) { pc = 0x6f35c0; continue; } // 6f3529: jl 0x6f35c0
        pc = 0x6f352f; continue;
      case 0x6f352f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f352f: cmp al, 6
        if (!R.cLE) { pc = 0x6f35c0; continue; } // 6f3531: jg 0x6f35c0
        pc = 0x6f3537; continue;
      case 0x6f3537:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3537: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6f353b: cmp bl, 0xa
        if (R.cL) { pc = 0x6f35c4; continue; } // 6f353e: jl 0x6f35c4
        pc = 0x6f3544; continue;
      case 0x6f3544:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6f3544: cmp bl, 0xb
        if (R.cLE) { pc = 0x6f3564; continue; } // 6f3547: jle 0x6f3564
        pc = 0x6f3549; continue;
      case 0x6f3549:
        pc = 0x6f35c4; continue; // 6f3549: jmp 0x6f35c4
      case 0x6f354b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f354b: cmp al, 2
        if (R.cL) { pc = 0x6f35c0; continue; } // 6f354d: jl 0x6f35c0
        pc = 0x6f354f; continue;
      case 0x6f354f:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x6, 8); // 6f354f: cmp byte ptr [esp + 0x14], 6
        if (!R.cLE) { pc = 0x6f35c0; continue; } // 6f3554: jg 0x6f35c0
        pc = 0x6f3556; continue;
      case 0x6f3556:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3556: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f355a: test al, al
        if (R.cL) { pc = 0x6f35c0; continue; } // 6f355c: jl 0x6f35c0
        pc = 0x6f355e; continue;
      case 0x6f355e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f355e: cmp al, 1
        if (!R.cLE) { pc = 0x6f35c0; continue; } // 6f3560: jg 0x6f35c0
        pc = 0x6f3562; continue;
      case 0x6f3562:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f3562: mov bl, al
        pc = 0x6f3564; continue;
      case 0x6f3564:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3564: mov cl, byte ptr [esi + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f356a: mov al, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3570: test dl, dl
        if (!R.zf) { pc = 0x6f3588; continue; } // 6f3572: jne 0x6f3588
        pc = 0x6f3574; continue;
      case 0x6f3574:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f3574: cmp al, 2
        if (R.cL) { pc = 0x6f3599; continue; } // 6f3576: jl 0x6f3599
        pc = 0x6f3578; continue;
      case 0x6f3578:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f3578: cmp al, 6
        if (!R.cLE) { pc = 0x6f3599; continue; } // 6f357a: jg 0x6f3599
        pc = 0x6f357c; continue;
      case 0x6f357c:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6f357c: cmp cl, 0xa
        if (R.cL) { pc = 0x6f3599; continue; } // 6f357f: jl 0x6f3599
        pc = 0x6f3581; continue;
      case 0x6f3581:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6f3581: cmp cl, 0xb
        if (R.cLE) { pc = 0x6f35c4; continue; } // 6f3584: jle 0x6f35c4
        pc = 0x6f3586; continue;
      case 0x6f3586:
        pc = 0x6f3599; continue; // 6f3586: jmp 0x6f3599
      case 0x6f3588:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f3588: cmp al, 2
        if (R.cL) { pc = 0x6f3599; continue; } // 6f358a: jl 0x6f3599
        pc = 0x6f358c; continue;
      case 0x6f358c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f358c: cmp al, 6
        if (!R.cLE) { pc = 0x6f3599; continue; } // 6f358e: jg 0x6f3599
        pc = 0x6f3590; continue;
      case 0x6f3590:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3590: test cl, cl
        if (R.cL) { pc = 0x6f3599; continue; } // 6f3592: jl 0x6f3599
        pc = 0x6f3594; continue;
      case 0x6f3594:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f3594: cmp cl, 1
        if (R.cLE) { pc = 0x6f35c4; continue; } // 6f3597: jle 0x6f35c4
        pc = 0x6f3599; continue;
      case 0x6f3599:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3599: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f359c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f35a2: push 0
        R.push(0xffffffff); // 6f35a4: push -1
        R.push(0xffffffff); // 6f35a6: push -1
        R.push((R.edx >>> 0)); // 6f35a8: push edx
        R.push((R.ecx >>> 0)); // 6f35a9: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f35aa: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f35b0: push eax
        R.push(0x1f50); // 6f35b1: push 0x1f50
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f35b6: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f35bb: jmp 0x6f3a67
      case 0x6f35c0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f35c0: mov bl, byte ptr [esp + 0x12]
        pc = 0x6f35c4; continue;
      case 0x6f35c4:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6f35c4: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f35c8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f35ce: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f35cf: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f35d4: test al, al
        if (R.zf) { pc = 0x6f3626; continue; } // 6f35d6: je 0x6f3626
        pc = 0x6f35d8; continue;
      case 0x6f35d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f35d8: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f35db: test cl, cl
        if (!R.zf) { pc = 0x6f35ec; continue; } // 6f35dd: jne 0x6f35ec
        pc = 0x6f35df; continue;
      case 0x6f35df:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6f35df: cmp bl, 0xb
        if (!R.zf) { pc = 0x6f35ec; continue; } // 6f35e2: jne 0x6f35ec
        pc = 0x6f35e4; continue;
      case 0x6f35e4:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f35e4: cmp byte ptr [esi + 0x103], bl
        if (R.cL) { pc = 0x6f35ff; continue; } // 6f35ea: jl 0x6f35ff
        pc = 0x6f35ec; continue;
      case 0x6f35ec:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f35ec: cmp cl, 1
        if (!R.zf) { pc = 0x6f3626; continue; } // 6f35ef: jne 0x6f3626
        pc = 0x6f35f1; continue;
      case 0x6f35f1:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f35f1: test bl, bl
        if (!R.zf) { pc = 0x6f3626; continue; } // 6f35f3: jne 0x6f3626
        pc = 0x6f35f5; continue;
      case 0x6f35f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f35f5: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f35fb: test al, al
        if (R.cLE) { pc = 0x6f3626; continue; } // 6f35fd: jle 0x6f3626
        pc = 0x6f35ff; continue;
      case 0x6f35ff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f35ff: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3602: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3608: push 0
        R.push(0xffffffff); // 6f360a: push -1
        R.push(0xffffffff); // 6f360c: push -1
        R.push((R.ecx >>> 0)); // 6f360e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f360f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f3615: push edx
        R.push((R.eax >>> 0)); // 6f3616: push eax
        R.push(0x2156); // 6f3617: push 0x2156
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f361c: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3621: jmp 0x6f3a67
      case 0x6f3626:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3626: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3629: test al, al
        if (!R.zf) { pc = 0x6f363a; continue; } // 6f362b: jne 0x6f363a
        pc = 0x6f362d; continue;
      case 0x6f362d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f362d: cmp bl, 6
        if (!R.zf) { pc = 0x6f363a; continue; } // 6f3630: jne 0x6f363a
        pc = 0x6f3632; continue;
      case 0x6f3632:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f3632: cmp byte ptr [esi + 0x103], bl
        if (R.cL) { pc = 0x6f364b; continue; } // 6f3638: jl 0x6f364b
        pc = 0x6f363a; continue;
      case 0x6f363a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f363a: cmp al, 1
        if (!R.zf) { pc = 0x6f3681; continue; } // 6f363c: jne 0x6f3681
        pc = 0x6f363e; continue;
      case 0x6f363e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6f363e: cmp bl, 5
        if (!R.zf) { pc = 0x6f3672; continue; } // 6f3641: jne 0x6f3672
        pc = 0x6f3643; continue;
      case 0x6f3643:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f3643: cmp byte ptr [esi + 0x103], bl
        if (R.cLE) { pc = 0x6f3672; continue; } // 6f3649: jle 0x6f3672
        pc = 0x6f364b; continue;
      case 0x6f364b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f364b: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3651: push 0
        R.push(0xffffffff); // 6f3653: push -1
        R.push(0xffffffff); // 6f3655: push -1
        R.push((R.eax >>> 0)); // 6f3657: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3658: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f365b: push eax
        R.push((R.ecx >>> 0)); // 6f365c: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f365d: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1f51); // 6f3663: push 0x1f51
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3668: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f366d: jmp 0x6f3a67
      case 0x6f3672:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f3672: cmp al, 1
        if (!R.zf) { pc = 0x6f3681; continue; } // 6f3674: jne 0x6f3681
        pc = 0x6f3676; continue;
      case 0x6f3676:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3676: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f367c: cmp cl, 6
        if (!R.cL) { pc = 0x6f3690; continue; } // 6f367f: jge 0x6f3690
        pc = 0x6f3681; continue;
      case 0x6f3681:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3681: test al, al
        if (!R.zf) { pc = 0x6f36c7; continue; } // 6f3683: jne 0x6f36c7
        pc = 0x6f3685; continue;
      case 0x6f3685:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3685: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f368b: cmp cl, 6
        if (!R.cL) { pc = 0x6f36c7; continue; } // 6f368e: jge 0x6f36c7
        pc = 0x6f3690; continue;
      case 0x6f3690:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3690: test al, al
        if (!R.zf) { pc = 0x6f3698; continue; } // 6f3692: jne 0x6f3698
        pc = 0x6f3694; continue;
      case 0x6f3694:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f3694: cmp bl, cl
        if (R.cL) { pc = 0x6f36a0; continue; } // 6f3696: jl 0x6f36a0
        pc = 0x6f3698; continue;
      case 0x6f3698:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f3698: cmp al, 1
        if (!R.zf) { pc = 0x6f36d4; continue; } // 6f369a: jne 0x6f36d4
        pc = 0x6f369c; continue;
      case 0x6f369c:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f369c: cmp bl, cl
        if (R.cLE) { pc = 0x6f36c7; continue; } // 6f369e: jle 0x6f36c7
        pc = 0x6f36a0; continue;
      case 0x6f36a0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f36a0: mov dl, byte ptr [esi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f36a3: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f36a9: push 0
        R.push(0xffffffff); // 6f36ab: push -1
        R.push(0xffffffff); // 6f36ad: push -1
        R.push((R.eax >>> 0)); // 6f36af: push eax
        R.push((R.edx >>> 0)); // 6f36b0: push edx
        R.push((R.ecx >>> 0)); // 6f36b1: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f36b2: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x1f54); // 6f36b8: push 0x1f54
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f36bd: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f36c2: jmp 0x6f3a67
      case 0x6f36c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f36c7: cmp al, 1
        if (!R.zf) { pc = 0x6f36d4; continue; } // 6f36c9: jne 0x6f36d4
        pc = 0x6f36cb; continue;
      case 0x6f36cb:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6f36cb: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6f36e1; continue; } // 6f36d2: jl 0x6f36e1
        pc = 0x6f36d4; continue;
      case 0x6f36d4:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f36d4: test al, al
        if (!R.zf) { pc = 0x6f3729; continue; } // 6f36d6: jne 0x6f3729
        pc = 0x6f36d8; continue;
      case 0x6f36d8:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6f36d8: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x6f3729; continue; } // 6f36df: jle 0x6f3729
        pc = 0x6f36e1; continue;
      case 0x6f36e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f36e1: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f36e7: cmp al, 2
        if (R.cL) { pc = 0x6f36ef; continue; } // 6f36e9: jl 0x6f36ef
        pc = 0x6f36eb; continue;
      case 0x6f36eb:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f36eb: cmp al, 6
        if (R.cLE) { pc = 0x6f3729; continue; } // 6f36ed: jle 0x6f3729
        pc = 0x6f36ef; continue;
      case 0x6f36ef:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f36ef: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f36f5: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f36f6: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f36fb: test al, al
        if (!R.zf) { pc = 0x6f3729; continue; } // 6f36fd: jne 0x6f3729
        pc = 0x6f36ff; continue;
      case 0x6f36ff:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f36ff: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3702: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3705: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f370b: push 0
        R.push(0xffffffff); // 6f370d: push -1
        R.push(0xffffffff); // 6f370f: push -1
        R.push((R.ecx >>> 0)); // 6f3711: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3712: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f3718: push edx
        R.push((R.eax >>> 0)); // 6f3719: push eax
        R.push(0x1f4e); // 6f371a: push 0x1f4e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f371f: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3724: jmp 0x6f3a67
      case 0x6f3729:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3729: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f372f: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f3730: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3735: test al, al
        if (R.zf) { pc = 0x6f378a; continue; } // 6f3737: je 0x6f378a
        pc = 0x6f3739; continue;
      case 0x6f3739:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3739: mov cl, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f373c: mov bl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3740: test cl, cl
        if (!R.zf) { pc = 0x6f3751; continue; } // 6f3742: jne 0x6f3751
        pc = 0x6f3744; continue;
      case 0x6f3744:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f3744: cmp bl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6f3751; continue; } // 6f374a: jge 0x6f3751
        pc = 0x6f374c; continue;
      case 0x6f374c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6f374c: cmp bl, 2
        if (R.cL) { pc = 0x6f3763; continue; } // 6f374f: jl 0x6f3763
        pc = 0x6f3751; continue;
      case 0x6f3751:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f3751: cmp cl, 1
        if (!R.zf) { pc = 0x6f378e; continue; } // 6f3754: jne 0x6f378e
        pc = 0x6f3756; continue;
      case 0x6f3756:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f3756: cmp bl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6f378e; continue; } // 6f375c: jle 0x6f378e
        pc = 0x6f375e; continue;
      case 0x6f375e:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f375e: cmp bl, 6
        if (R.cLE) { pc = 0x6f378e; continue; } // 6f3761: jle 0x6f378e
        pc = 0x6f3763; continue;
      case 0x6f3763:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3763: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3769: push 0
        R.push(0xffffffff); // 6f376b: push -1
        R.push(0xffffffff); // 6f376d: push -1
        R.push((R.ecx >>> 0)); // 6f376f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3770: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f3773: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3774: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f377a: push eax
        R.push(0x1f52); // 6f377b: push 0x1f52
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3780: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3785: jmp 0x6f3a67
      case 0x6f378a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f378a: mov bl, byte ptr [esp + 0x14]
        pc = 0x6f378e; continue;
      case 0x6f378e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f378e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f3794: push edi
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6f3795: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f379a: test al, al
        if (R.zf) { pc = 0x6f37eb; continue; } // 6f379c: je 0x6f37eb
        pc = 0x6f379e; continue;
      case 0x6f379e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f379e: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f37a1: test cl, cl
        if (!R.zf) { pc = 0x6f37b2; continue; } // 6f37a3: jne 0x6f37b2
        pc = 0x6f37a5; continue;
      case 0x6f37a5:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f37a5: cmp bl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6f37b2; continue; } // 6f37ab: jle 0x6f37b2
        pc = 0x6f37ad; continue;
      case 0x6f37ad:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f37ad: cmp bl, 6
        if (!R.cLE) { pc = 0x6f37c4; continue; } // 6f37b0: jg 0x6f37c4
        pc = 0x6f37b2; continue;
      case 0x6f37b2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f37b2: cmp cl, 1
        if (!R.zf) { pc = 0x6f37eb; continue; } // 6f37b5: jne 0x6f37eb
        pc = 0x6f37b7; continue;
      case 0x6f37b7:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6f37b7: cmp bl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6f37eb; continue; } // 6f37bd: jge 0x6f37eb
        pc = 0x6f37bf; continue;
      case 0x6f37bf:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6f37bf: cmp bl, 2
        if (!R.cL) { pc = 0x6f37eb; continue; } // 6f37c2: jge 0x6f37eb
        pc = 0x6f37c4; continue;
      case 0x6f37c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f37c4: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f37c7: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f37cd: push 0
        R.push(0xffffffff); // 6f37cf: push -1
        R.push(0xffffffff); // 6f37d1: push -1
        R.push((R.ecx >>> 0)); // 6f37d3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f37d4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f37da: push edx
        R.push((R.eax >>> 0)); // 6f37db: push eax
        R.push(0x1f53); // 6f37dc: push 0x1f53
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f37e1: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f37e6: jmp 0x6f3a67
      case 0x6f37eb:
        R.eax = (R.m.u32(((R.esi + 0x1ae) | 0) >>> 0)) | 0; // 6f37eb: mov eax, dword ptr [esi + 0x1ae]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f37f1: test eax, eax
        if (R.zf) { pc = 0x6f386c; continue; } // 6f37f3: je 0x6f386c
        pc = 0x6f37f5; continue;
      case 0x6f37f5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f37f5: mov cl, byte ptr [eax + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f37fb: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f3801: cmp cl, dl
        if (!R.zf) { pc = 0x6f386c; continue; } // 6f3803: jne 0x6f386c
        pc = 0x6f3805; continue;
      case 0x6f3805:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3805: mov dl, byte ptr [eax + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f380b: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f3811: cmp dl, cl
        if (!R.zf) { pc = 0x6f386c; continue; } // 6f3813: jne 0x6f386c
        pc = 0x6f3815; continue;
      case 0x6f3815:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3815: mov bl, byte ptr [eax + 0x10a]
        R.push(0x3); // 6f381b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f381d: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3822: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f3825: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f3828: cmp ecx, eax
        if (R.cLE) { pc = 0x6f386c; continue; } // 6f382a: jle 0x6f386c
        pc = 0x6f382c; continue;
      case 0x6f382c:
        R.edi = (R.m.u32(((R.esi + 0x1ae) | 0) >>> 0)) | 0; // 6f382c: mov edi, dword ptr [esi + 0x1ae]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f3832: test edi, edi
        if (R.zf) { pc = 0x6f383c; continue; } // 6f3834: je 0x6f383c
        pc = 0x6f3836; continue;
      case 0x6f3836:
        R.sub(R.m.u8(((R.edi + 0x2b) | 0) >>> 0), 0x2, 8); // 6f3836: cmp byte ptr [edi + 0x2b], 2
        if (!R.cL) { pc = 0x6f386c; continue; } // 6f383a: jge 0x6f386c
        pc = 0x6f383c; continue;
      case 0x6f383c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f383c: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f383f: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3845: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f3847: sete dl
        R.push(0x0); // 6f384a: push 0
        R.push((R.edx >>> 0)); // 6f384c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f384d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6f3850: push edx
        R.push((R.eax >>> 0)); // 6f3851: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3852: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6f3855: push eax
        R.push((R.ecx >>> 0)); // 6f3856: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f3857: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2172); // 6f385d: push 0x2172
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3862: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3867: jmp 0x6f3a67
      case 0x6f386c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f386c: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 6f3873: cmp ax, 0x12
        if (R.zf) { pc = 0x6f3931; continue; } // 6f3877: je 0x6f3931
        pc = 0x6f387d; continue;
      case 0x6f387d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 6f387d: cmp ax, 0x11
        if (R.zf) { pc = 0x6f3931; continue; } // 6f3881: je 0x6f3931
        pc = 0x6f3887; continue;
      case 0x6f3887:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3887: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f388a: mov al, byte ptr [esi + 0x102]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3890: test cl, cl
        if (!R.zf) { pc = 0x6f38f4; continue; } // 6f3892: jne 0x6f38f4
        pc = 0x6f3894; continue;
      case 0x6f3894:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f3894: cmp al, 2
        if (R.cL) { pc = 0x6f38aa; continue; } // 6f3896: jl 0x6f38aa
        pc = 0x6f3898; continue;
      case 0x6f3898:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f3898: cmp al, 6
        if (!R.cLE) { pc = 0x6f38aa; continue; } // 6f389a: jg 0x6f38aa
        pc = 0x6f389c; continue;
      case 0x6f389c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f389c: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f38a2: cmp al, 0xa
        if (R.cL) { pc = 0x6f38aa; continue; } // 6f38a4: jl 0x6f38aa
        pc = 0x6f38a6; continue;
      case 0x6f38a6:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f38a6: cmp al, 0xb
        if (R.cLE) { pc = 0x6f390a; continue; } // 6f38a8: jle 0x6f390a
        pc = 0x6f38aa; continue;
      case 0x6f38aa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f38aa: mov dl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f38b0: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f38b2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f38b8: push edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f38b9: sete al
        R.push((R.eax >>> 0)); // 6f38bc: push eax
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 6f38bd: call 0x6cb930
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f38c2: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f38c5: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f38c8: push 0
        R.push(0xffffffff); // 6f38ca: push -1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f38cc: test al, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f38ce: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f38d4: push -1
        R.push((R.ecx >>> 0)); // 6f38d6: push ecx
        R.push((R.edx >>> 0)); // 6f38d7: push edx
        R.push((R.eax >>> 0)); // 6f38d8: push eax
        if (R.zf) { pc = 0x6f3291; continue; } // 6f38d9: je 0x6f3291
        pc = 0x6f38df; continue;
      case 0x6f38df:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f38df: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x20d3); // 6f38e5: push 0x20d3
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f38ea: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f38ef: jmp 0x6f3a67
      case 0x6f38f4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f38f4: cmp al, 2
        if (R.cL) { pc = 0x6f38aa; continue; } // 6f38f6: jl 0x6f38aa
        pc = 0x6f38f8; continue;
      case 0x6f38f8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f38f8: cmp al, 6
        if (!R.cLE) { pc = 0x6f38aa; continue; } // 6f38fa: jg 0x6f38aa
        pc = 0x6f38fc; continue;
      case 0x6f38fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f38fc: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3902: test al, al
        if (R.cL) { pc = 0x6f38aa; continue; } // 6f3904: jl 0x6f38aa
        pc = 0x6f3906; continue;
      case 0x6f3906:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f3906: cmp al, 1
        if (!R.cLE) { pc = 0x6f38aa; continue; } // 6f3908: jg 0x6f38aa
        pc = 0x6f390a; continue;
      case 0x6f390a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f390a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3910: push 0
        R.push(0xffffffff); // 6f3912: push -1
        R.push(0xffffffff); // 6f3914: push -1
        R.push((R.ecx >>> 0)); // 6f3916: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3917: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f391a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f391b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f3921: push eax
        R.push(0x20d1); // 6f3922: push 0x20d1
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3927: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f392c: jmp 0x6f3a67
      case 0x6f3931:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3931: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3934: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3937: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f393d: push 0
        R.push(0xffffffff); // 6f393f: push -1
        R.push(0xffffffff); // 6f3941: push -1
        R.push((R.ecx >>> 0)); // 6f3943: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3944: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f394a: push edx
        R.push((R.eax >>> 0)); // 6f394b: push eax
        R.push(0x1f4c); // 6f394c: push 0x1f4c
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3951: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3956: jmp 0x6f3a67
      case 0x6f395b:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f395b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f3961: push 0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f3963: test edi, edi
        if (R.zf) { pc = 0x6f398d; continue; } // 6f3965: je 0x6f398d
        pc = 0x6f3967; continue;
      case 0x6f3967:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3967: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f396a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f396d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f396e: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f3971: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3972: mov dl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f3975: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3976: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f397c: push edx
        R.push((R.eax >>> 0)); // 6f397d: push eax
        R.push(0x1f49); // 6f397e: push 0x1f49
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3983: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f3988: jmp 0x6f3a67
      case 0x6f398d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f398d: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3990: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 6f3993: push -1
        R.push(0xffffffff); // 6f3995: push -1
        R.push((R.ecx >>> 0)); // 6f3997: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3998: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f399e: push edx
        R.push((R.eax >>> 0)); // 6f399f: push eax
        R.push(0x1f48); // 6f39a0: push 0x1f48
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f39a5: call 0x6d6f70
        pc = 0x6f3a67; continue; // 6f39aa: jmp 0x6f3a67
      case 0x6f39af:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f39af: mov eax, dword ptr [esi + 0x19e]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6f39b5: xor edi, edi
        R.push(0x2); // 6f39b7: push 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x1); // 6f39b9: mov byte ptr [esp + 0x17], 1
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.edi >>> 0)); // 6f39be: mov dword ptr [eax + 0x4786], edi
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f39c4: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, 0xff); // 6f39ca: mov byte ptr [ecx + 0x8eae], 0xff
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f39d1: mov edx, dword ptr [esi + 0x19e]
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, (R.edi >>> 0)); // 6f39d7: mov dword ptr [edx + 0xf582], edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f39dd: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x1a7) | 0) >>> 0, 0x0); // 6f39e3: mov byte ptr [eax + 0x1a7], 0
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f39ea: mov word ptr [esi + 0x29], di
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f39ee: mov word ptr [esi + 0x19c], di
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f39f5: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f39fa: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f39fd: mov dl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f3a00: add esp, 4
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff6a, 16)); // 6f3a03: add word ptr [esi + 0x35], 0xff6a
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f3a09: inc al
        R.push((R.edi >>> 0)); // 6f3a0b: push edi
        R.push(0xffffffff); // 6f3a0c: push -1
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f3a0e: mov byte ptr [esi + 0x2b], al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3a11: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f3a17: push -1
        R.push((R.ecx >>> 0)); // 6f3a19: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f3a1a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f3a20: push edx
        R.push((R.eax >>> 0)); // 6f3a21: push eax
        R.push(0x1f42); // 6f3a22: push 0x1f42
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f3a27: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f3a2c: mov eax, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3a2f: movsx eax, byte ptr [eax + 0x5a]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6f3a33: inc eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3a34: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 6f3a37: shl ecx, 2
        R.push((R.ecx >>> 0)); // 6f3a3a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f3a3b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f3a40: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f3a43: test eax, eax
        if (!R.zf) { pc = 0x6f3a67; continue; } // 6f3a45: jne 0x6f3a67
        pc = 0x6f3a47; continue;
      case 0x6f3a47:
        R.push(0x3); // 6f3a47: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f3a49: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f3a4e: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f3a51: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3a53: neg al
        R.push((R.eax >>> 0)); // 6f3a55: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3a56: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3a5b: test al, al
        if (R.zf) { pc = 0x6f3a67; continue; } // 6f3a5d: je 0x6f3a67
        pc = 0x6f3a5f; continue;
      case 0x6f3a5f:
        R.push((R.edi >>> 0)); // 6f3a5f: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6f3a60: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3a62: call 0x6eecb0
        pc = 0x6f3a67; continue;
      case 0x6f3a67:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3a67: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3a6d: mov cl, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f3a71: cmp al, cl
        if (!R.zf) { pc = 0x6f3a87; continue; } // 6f3a73: jne 0x6f3a87
        pc = 0x6f3a75; continue;
      case 0x6f3a75:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3a75: mov dl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3a79: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f3a7f: cmp cl, dl
        if (R.zf) { pc = 0x6f3b8f; continue; } // 6f3a81: je 0x6f3b8f
        pc = 0x6f3a87; continue;
      case 0x6f3a87:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3a87: mov bl, byte ptr [esi + 0x28]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6f3a8a: cmp bl, 0xff
        if (R.cLE) { pc = 0x6f3b42; continue; } // 6f3a8d: jle 0x6f3b42
        pc = 0x6f3a93; continue;
      case 0x6f3a93:
        R.edx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3a93: movsx edx, byte ptr [esi + 0x103]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3a9a: movsx eax, al
        R.edi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3a9d: movsx edi, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6f3aa2: lea eax, [eax + eax*2]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3aa5: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3aab: movsx ebx, bl
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6f3aae: lea eax, [edx + eax*4]
        R.edx = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ab1: movsx edx, byte ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3ab6: lea eax, [eax + eax*4]
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 6f3ab9: lea edx, [edx + edx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6f3abc: lea eax, [eax + eax*8]
        R.edx = (((R.edi + R.edx * 4) | 0)) | 0; // 6f3abf: lea edx, [edi + edx*4]
        R.eax = (((R.ecx + R.eax * 2 + 0x215e) | 0)) | 0; // 6f3ac2: lea eax, [ecx + eax*2 + 0x215e]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6f3ac9: lea edx, [edx + edx*4]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 6f3acc: lea edx, [edx + edx*8]
        R.edi = (((R.ecx + R.edx * 2 + 0x215e) | 0)) | 0; // 6f3acf: lea edi, [ecx + edx*2 + 0x215e]
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ad6: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f3ada: lea edx, [ecx + ecx*4]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 6f3add: lea edx, [ecx + edx*2]
        R.ecx = (((R.m.u8(((R.ecx + R.eax + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ae0: movsx ecx, byte ptr [ecx + eax + 0x58]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3ae5: add ecx, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3ae7: add ebx, edx
        R.edx = (R.m.u32(((R.eax + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 6f3ae9: mov edx, dword ptr [eax + ecx*4 - 4]
        R.m.w32(((R.eax + R.ebx * 4) | 0) >>> 0, (R.edx >>> 0)); // 6f3aed: mov dword ptr [eax + ebx*4], edx
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3af0: movsx ecx, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3af4: mov dl, byte ptr [ecx + eax + 0x58]
        R.ecx = (((R.ecx + R.eax + 0x58) | 0)) | 0; // 6f3af8: lea ecx, [ecx + eax + 0x58]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f3afc: dec dl
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f3afe: mov byte ptr [ecx], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b00: mov dl, byte ptr [esi + 0x28]
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b03: movsx ecx, byte ptr [esi + 0x27]
        R.ebx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f3b07: lea ebx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ebx * 2) | 0)) | 0; // 6f3b0a: lea ecx, [ecx + ebx*2]
        R.ebx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3b0d: movsx ebx, dl
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6f3b10: add ecx, ebx
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 6f3b12: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f3b15: test eax, eax
        if (R.zf) { pc = 0x6f3b1c; continue; } // 6f3b17: je 0x6f3b1c
        pc = 0x6f3b19; continue;
      case 0x6f3b19:
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f3b19: mov byte ptr [eax + 0x28], dl
        pc = 0x6f3b1c; continue;
      case 0x6f3b1c:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b1c: movsx edx, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b20: mov cl, byte ptr [edx + edi + 0x58]
        R.eax = (((R.edx + R.edi + 0x58) | 0)) | 0; // 6f3b24: lea eax, [edx + edi + 0x58]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f3b28: mov byte ptr [esi + 0x28], cl
        R.m.w8(((R.eax) | 0) >>> 0, R.incdec(R.m.u8(((R.eax) | 0) >>> 0), 1, 8)); // 6f3b2b: inc byte ptr [eax]
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b2d: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b31: movsx ecx, byte ptr [esi + 0x28]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3b35: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f3b38: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f3b3b: add eax, ecx
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 6f3b3d: mov dword ptr [edi + eax*4], esi
        pc = 0x6f3b8f; continue; // 6f3b40: jmp 0x6f3b8f
      case 0x6f3b42:
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b42: movsx eax, byte ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6f3b47: lea edx, [eax + eax*2]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b4a: movsx eax, byte ptr [esp + 0x12]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6f3b4f: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3b52: mov edx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3b58: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6f3b5b: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b5e: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.edx + R.ecx * 2 + 0x215e) | 0)) | 0; // 6f3b62: lea ecx, [edx + ecx*2 + 0x215e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b69: mov dl, byte ptr [eax + ecx + 0x58]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f3b6d: mov byte ptr [esi + 0x28], dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b70: mov bl, byte ptr [eax + ecx + 0x58]
        R.eax = (((R.eax + R.ecx + 0x58) | 0)) | 0; // 6f3b74: lea eax, [eax + ecx + 0x58]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f3b78: inc bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f3b7a: mov byte ptr [eax], bl
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b7c: movsx eax, byte ptr [esi + 0x27]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3b80: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f3b83: lea eax, [eax + edx*2]
        R.edx = (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3b86: movsx edx, byte ptr [esi + 0x28]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3b8a: add eax, edx
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.esi >>> 0)); // 6f3b8c: mov dword ptr [ecx + eax*4], esi
        pc = 0x6f3b8f; continue;
      case 0x6f3b8f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b8f: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b92: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3b96: mov bl, byte ptr [esp + 0x12]
        R.m.w8(((R.esi + 0x102) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f3b9a: mov byte ptr [esi + 0x102], al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f3ba0: test dl, dl
        R.m.w8(((R.esi + 0x103) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f3ba2: mov byte ptr [esi + 0x103], bl
        if (!R.zf) { pc = 0x6f3bd0; continue; } // 6f3ba8: jne 0x6f3bd0
        pc = 0x6f3baa; continue;
      case 0x6f3baa:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3baa: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf596) | 0) >>> 0)) | 0; // 6f3bb0: mov eax, dword ptr [ecx + 0xf596]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f3bb6: test eax, eax
        if (R.zf) { pc = 0x6f3bc2; continue; } // 6f3bb8: je 0x6f3bc2
        pc = 0x6f3bba; continue;
      case 0x6f3bba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3bba: mov al, byte ptr [eax + 0x103]
        pc = 0x6f3bc4; continue; // 6f3bc0: jmp 0x6f3bc4
      case 0x6f3bc2:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6f3bc2: or al, 0xff
        pc = 0x6f3bc4; continue;
      case 0x6f3bc4:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f3bc4: cmp al, bl
        if (!R.cL) { pc = 0x6f3bd0; continue; } // 6f3bc6: jge 0x6f3bd0
        pc = 0x6f3bc8; continue;
      case 0x6f3bc8:
        R.m.w32(((R.ecx + 0xf596) | 0) >>> 0, (R.esi >>> 0)); // 6f3bc8: mov dword ptr [ecx + 0xf596], esi
        pc = 0x6f3bf9; continue; // 6f3bce: jmp 0x6f3bf9
      case 0x6f3bd0:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f3bd0: cmp dl, 1
        if (!R.zf) { pc = 0x6f3bf9; continue; } // 6f3bd3: jne 0x6f3bf9
        pc = 0x6f3bd5; continue;
      case 0x6f3bd5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3bd5: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf59a) | 0) >>> 0)) | 0; // 6f3bdb: mov eax, dword ptr [ecx + 0xf59a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f3be1: test eax, eax
        if (R.zf) { pc = 0x6f3bed; continue; } // 6f3be3: je 0x6f3bed
        pc = 0x6f3be5; continue;
      case 0x6f3be5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3be5: mov al, byte ptr [eax + 0x103]
        pc = 0x6f3bef; continue; // 6f3beb: jmp 0x6f3bef
      case 0x6f3bed:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 6f3bed: mov al, 9
        pc = 0x6f3bef; continue;
      case 0x6f3bef:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f3bef: cmp al, bl
        if (R.cLE) { pc = 0x6f3bf9; continue; } // 6f3bf1: jle 0x6f3bf9
        pc = 0x6f3bf3; continue;
      case 0x6f3bf3:
        R.m.w32(((R.ecx + 0xf59a) | 0) >>> 0, (R.esi >>> 0)); // 6f3bf3: mov dword ptr [ecx + 0xf59a], esi
        pc = 0x6f3bf9; continue;
      case 0x6f3bf9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3bf9: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3bff: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3c01: test cl, cl
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f3c03: mov byte ptr [esp + 0x23], al
        if (R.cLE) { pc = 0x6f3c7d; continue; } // 6f3c07: jle 0x6f3c7d
        pc = 0x6f3c09; continue;
      case 0x6f3c09:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c09: mov dl, byte ptr [esi + 0x103]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3c0f: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c12: mov al, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 6f3c18: push edx
        R.edi = (((R.esi + R.ecx * 4 + 0x1ae) | 0)) | 0; // 6f3c19: lea edi, [esi + ecx*4 + 0x1ae]
        R.push((R.eax >>> 0)); // 6f3c20: push eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f3c21: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 6f3c23: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3c24: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6bce20, { n: 3, thisEcx: true, calleeClean: true }); // 6f3c2a: call 0x6bce20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3c2f: test al, al
        if (R.zf) { pc = 0x6f3c69; continue; } // 6f3c31: je 0x6f3c69
        pc = 0x6f3c33; continue;
      case 0x6f3c33:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c33: mov dl, byte ptr [esi + 0x107]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x104) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c39: mov bl, byte ptr [esi + 0x104]
        R.push(0x384); // 6f3c3f: push 0x384
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f3c44: mov byte ptr [esp + 0x43], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f3c48: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3c4d: movsx ecx, byte ptr [esp + 0x43]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3c52: movsx edx, bl
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f3c55: imul ecx, edx
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 6f3c58: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f3c5b: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f3c5e: cmp ecx, eax
        if (!R.cLE) { pc = 0x6f3c69; continue; } // 6f3c60: jg 0x6f3c69
        pc = 0x6f3c62; continue;
      case 0x6f3c62:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6f3c62: mov ecx, dword ptr [edi]
        R.call(0x714d40, { n: 0, thisEcx: true, calleeClean: false }); // 6f3c64: call 0x714d40
        pc = 0x6f3c69; continue;
      case 0x6f3c69:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c69: mov al, byte ptr [esp + 0x23]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c6d: mov cl, byte ptr [esi + 0x101]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f3c73: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f3c75: cmp al, cl
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f3c77: mov byte ptr [esp + 0x23], al
        if (R.cL) { pc = 0x6f3c09; continue; } // 6f3c7b: jl 0x6f3c09
        pc = 0x6f3c7d; continue;
      case 0x6f3c7d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3c7d: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f3c80: test al, al
        if (R.cL) { pc = 0x6f3f7d; continue; } // 6f3c82: jl 0x6f3f7d
        pc = 0x6f3c88; continue;
      case 0x6f3c88:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3c88: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3c8e: movsx eax, byte ptr [ecx + 1]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f3c92: dec eax
        R.sub((R.eax >>> 0), 0x3f, 32); // 6f3c93: cmp eax, 0x3f
        if (!R.cBE) { pc = 0x6f3ce3; continue; } // 6f3c96: ja 0x6f3ce3
        pc = 0x6f3c98; continue;
      case 0x6f3c98:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f3c98: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_6f4454_1u, 0x6f4454, 1, ((R.eax + 0x6f4454) | 0))) & 0xff) << 0)) | 0; // 6f3c9a: mov dl, byte ptr [eax + 0x6f4454]
        pc = [0x6f3ca7, 0x6f3cb1, 0x6f3cc5, 0x6f3cbb, 0x6f3ccf, 0x6f3cd9, 0x6f3ce3][R.edx >>> 0]; continue; // 6f3ca0: jmp dword ptr [edx*4 + 0x6f4438]
      case 0x6f3ca7:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3fb33333); // 6f3ca7: mov dword ptr [esp + 0x18], 0x3fb33333
        pc = 0x6f3ceb; continue; // 6f3caf: jmp 0x6f3ceb
      case 0x6f3cb1:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f99999a); // 6f3cb1: mov dword ptr [esp + 0x18], 0x3f99999a
        pc = 0x6f3ceb; continue; // 6f3cb9: jmp 0x6f3ceb
      case 0x6f3cbb:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3fb9999a); // 6f3cbb: mov dword ptr [esp + 0x18], 0x3fb9999a
        pc = 0x6f3ceb; continue; // 6f3cc3: jmp 0x6f3ceb
      case 0x6f3cc5:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f866666); // 6f3cc5: mov dword ptr [esp + 0x18], 0x3f866666
        pc = 0x6f3ceb; continue; // 6f3ccd: jmp 0x6f3ceb
      case 0x6f3ccf:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f933333); // 6f3ccf: mov dword ptr [esp + 0x18], 0x3f933333
        pc = 0x6f3ceb; continue; // 6f3cd7: jmp 0x6f3ceb
      case 0x6f3cd9:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f8ccccd); // 6f3cd9: mov dword ptr [esp + 0x18], 0x3f8ccccd
        pc = 0x6f3ceb; continue; // 6f3ce1: jmp 0x6f3ceb
      case 0x6f3ce3:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f800000); // 6f3ce3: mov dword ptr [esp + 0x18], 0x3f800000
        pc = 0x6f3ceb; continue;
      case 0x6f3ceb:
        R.eax = (((R.m.u8(((R.ecx + 0x4756) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ceb: movsx eax, byte ptr [ecx + 0x4756]
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6f3cf2: sub eax, 3
        if (R.zf) { pc = 0x6f3d06; continue; } // 6f3cf5: je 0x6f3d06
        pc = 0x6f3cf7; continue;
      case 0x6f3cf7:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f3cf7: dec eax
        if (!R.zf) { pc = 0x6f3d14; continue; } // 6f3cf8: jne 0x6f3d14
        pc = 0x6f3cfa; continue;
      case 0x6f3cfa:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6f3cfa: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.100000023841858; // 6f3cfe: fmul dword ptr [0x96a33c]
        pc = 0x6f3d10; continue; // 6f3d04: jmp 0x6f3d10
      case 0x6f3d06:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6f3d06: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6f3d0a: fmul dword ptr [0x96d3b8]
        pc = 0x6f3d10; continue;
      case 0x6f3d10:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6f3d10: fstp dword ptr [esp + 0x18]
        pc = 0x6f3d14; continue;
      case 0x6f3d14:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3d14: movsx eax, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3d1b: movsx edx, byte ptr [esp + 0x36]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3d20: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6f3d22: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f3d23: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3d25: sub eax, edx
        R.edx = (((R.m.u8(((R.esp + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3d27: movsx edx, byte ptr [esp + 0x3e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3d2c: movsx eax, al
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 6f3d2f: lea edi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3d32: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3d39: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6f3d3b: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f3d3c: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3d3e: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3d40: movsx eax, al
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6f3d43: add edi, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3d45: test ecx, ecx
        R.fpush(R.f32(((R.edi * 4 + 0xa15e44) | 0))); // 6f3d47: fld dword ptr [edi*4 + 0xa15e44]
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6f3d4e: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.5; // 6f3d54: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 15.0; // 6f3d5a: fadd qword ptr [0x968e08]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6f3d60: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6f3d62: fxch st(1)
        R.st[0] = R.st[0] * 0.16666666666666666; // 6f3d64: fmul qword ptr [0x96a7a8]
        R.st[0] = 5.0 - R.st[0]; // 6f3d6a: fsubr qword ptr [0x9688a0]
        R.st[0] = R.st[0] + 2.0; // 6f3d70: fadd qword ptr [0x968950]
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); // 6f3d76: fst dword ptr [esp + 0x1c]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 6f3d7a: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6f3d7c: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6f3d80: fstp dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x6f3d90; continue; } // 6f3d84: je 0x6f3d90
        pc = 0x6f3d86; continue;
      case 0x6f3d86:
        R.push((R.esi >>> 0)); // 6f3d86: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3d87: call 0x6c38f0
        R.edi = ((R.eax >>> 0)) | 0; // 6f3d8c: mov edi, eax
        pc = 0x6f3d92; continue; // 6f3d8e: jmp 0x6f3d92
      case 0x6f3d90:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6f3d90: xor edi, edi
        pc = 0x6f3d92; continue;
      case 0x6f3d92:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3d92: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3d98: test ecx, ecx
        if (R.zf) { pc = 0x6f3da4; continue; } // 6f3d9a: je 0x6f3da4
        pc = 0x6f3d9c; continue;
      case 0x6f3d9c:
        R.push((R.esi >>> 0)); // 6f3d9c: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3d9d: call 0x6c38c0
        pc = 0x6f3da6; continue; // 6f3da2: jmp 0x6f3da6
      case 0x6f3da4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f3da4: xor eax, eax
        pc = 0x6f3da6; continue;
      case 0x6f3da6:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6f3da6: cmp di, ax
        if (R.zf) { pc = 0x6f3ec2; continue; } // 6f3da9: je 0x6f3ec2
        pc = 0x6f3daf; continue;
      case 0x6f3daf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3daf: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3db5: test ecx, ecx
        if (R.zf) { pc = 0x6f3dc1; continue; } // 6f3db7: je 0x6f3dc1
        pc = 0x6f3db9; continue;
      case 0x6f3db9:
        R.push((R.esi >>> 0)); // 6f3db9: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3dba: call 0x6c38c0
        pc = 0x6f3dc3; continue; // 6f3dbf: jmp 0x6f3dc3
      case 0x6f3dc1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f3dc1: xor eax, eax
        pc = 0x6f3dc3; continue;
      case 0x6f3dc3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6f3dc3: test al, 1
        if (R.zf) { pc = 0x6f3dcb; continue; } // 6f3dc5: je 0x6f3dcb
        pc = 0x6f3dc7; continue;
      case 0x6f3dc7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3dc7: xor bl, bl
        pc = 0x6f3df7; continue; // 6f3dc9: jmp 0x6f3df7
      case 0x6f3dcb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f3dcb: test al, 4
        if (R.zf) { pc = 0x6f3dd3; continue; } // 6f3dcd: je 0x6f3dd3
        pc = 0x6f3dcf; continue;
      case 0x6f3dcf:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f3dcf: mov bl, 1
        pc = 0x6f3df7; continue; // 6f3dd1: jmp 0x6f3df7
      case 0x6f3dd3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6f3dd3: test al, 8
        if (R.zf) { pc = 0x6f3ddb; continue; } // 6f3dd5: je 0x6f3ddb
        pc = 0x6f3dd7; continue;
      case 0x6f3dd7:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6f3dd7: mov bl, 2
        pc = 0x6f3df7; continue; // 6f3dd9: jmp 0x6f3df7
      case 0x6f3ddb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6f3ddb: test al, 0x10
        if (R.zf) { pc = 0x6f3de3; continue; } // 6f3ddd: je 0x6f3de3
        pc = 0x6f3ddf; continue;
      case 0x6f3ddf:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6f3ddf: mov bl, 3
        pc = 0x6f3df7; continue; // 6f3de1: jmp 0x6f3df7
      case 0x6f3de3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6f3de3: test al, 0x20
        if (R.zf) { pc = 0x6f3deb; continue; } // 6f3de5: je 0x6f3deb
        pc = 0x6f3de7; continue;
      case 0x6f3de7:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6f3de7: mov bl, 4
        pc = 0x6f3df7; continue; // 6f3de9: jmp 0x6f3df7
      case 0x6f3deb:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 6f3deb: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3ded: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f3def: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 6f3df1: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6f3df3: add al, 3
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f3df5: mov bl, al
        pc = 0x6f3df7; continue;
      case 0x6f3df7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3df7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3dfd: test ecx, ecx
        if (R.zf) { pc = 0x6f3e09; continue; } // 6f3dff: je 0x6f3e09
        pc = 0x6f3e01; continue;
      case 0x6f3e01:
        R.push((R.esi >>> 0)); // 6f3e01: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3e02: call 0x6c38f0
        pc = 0x6f3e0b; continue; // 6f3e07: jmp 0x6f3e0b
      case 0x6f3e09:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f3e09: xor eax, eax
        pc = 0x6f3e0b; continue;
      case 0x6f3e0b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6f3e0b: test al, 1
        if (R.zf) { pc = 0x6f3e13; continue; } // 6f3e0d: je 0x6f3e13
        pc = 0x6f3e0f; continue;
      case 0x6f3e0f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3e0f: xor cl, cl
        pc = 0x6f3e3f; continue; // 6f3e11: jmp 0x6f3e3f
      case 0x6f3e13:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f3e13: test al, 4
        if (R.zf) { pc = 0x6f3e1b; continue; } // 6f3e15: je 0x6f3e1b
        pc = 0x6f3e17; continue;
      case 0x6f3e17:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f3e17: mov cl, 1
        pc = 0x6f3e3f; continue; // 6f3e19: jmp 0x6f3e3f
      case 0x6f3e1b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6f3e1b: test al, 8
        if (R.zf) { pc = 0x6f3e23; continue; } // 6f3e1d: je 0x6f3e23
        pc = 0x6f3e1f; continue;
      case 0x6f3e1f:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6f3e1f: mov cl, 2
        pc = 0x6f3e3f; continue; // 6f3e21: jmp 0x6f3e3f
      case 0x6f3e23:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6f3e23: test al, 0x10
        if (R.zf) { pc = 0x6f3e2b; continue; } // 6f3e25: je 0x6f3e2b
        pc = 0x6f3e27; continue;
      case 0x6f3e27:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6f3e27: mov cl, 3
        pc = 0x6f3e3f; continue; // 6f3e29: jmp 0x6f3e3f
      case 0x6f3e2b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6f3e2b: test al, 0x20
        if (R.zf) { pc = 0x6f3e33; continue; } // 6f3e2d: je 0x6f3e33
        pc = 0x6f3e2f; continue;
      case 0x6f3e2f:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6f3e2f: mov cl, 4
        pc = 0x6f3e3f; continue; // 6f3e31: jmp 0x6f3e3f
      case 0x6f3e33:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 6f3e33: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f3e35: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6f3e37: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 6f3e39: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 6f3e3b: add al, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6f3e3d: mov cl, al
        pc = 0x6f3e3f; continue;
      case 0x6f3e3f:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3e3f: movsx eax, bl
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f3e42: movsx ecx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6f3e45: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6f3e47: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f3e48: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f3e4a: sub eax, edx
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f3e4c: cmp al, 1
        if (R.cLE) { pc = 0x6f3e64; continue; } // 6f3e4e: jle 0x6f3e64
        pc = 0x6f3e50; continue;
      case 0x6f3e50:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6f3e50: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.005; // 6f3e56: fmul qword ptr [0x968ef0]
        R.st[0] = 1.25 - R.st[0]; // 6f3e5c: fsubr qword ptr [0x968928]
        pc = 0x6f3eba; continue; // 6f3e62: jmp 0x6f3eba
      case 0x6f3e64:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3e64: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3e6a: test ecx, ecx
        if (R.zf) { pc = 0x6f3e76; continue; } // 6f3e6c: je 0x6f3e76
        pc = 0x6f3e6e; continue;
      case 0x6f3e6e:
        R.push((R.esi >>> 0)); // 6f3e6e: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3e6f: call 0x6c38c0
        pc = 0x6f3e78; continue; // 6f3e74: jmp 0x6f3e78
      case 0x6f3e76:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f3e76: xor eax, eax
        pc = 0x6f3e78; continue;
      case 0x6f3e78:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f3e78: test al, 4
        if (!R.zf) { pc = 0x6f3ea8; continue; } // 6f3e7a: jne 0x6f3ea8
        pc = 0x6f3e7c; continue;
      case 0x6f3e7c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3e7c: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6f3e82: test ecx, ecx
        if (R.zf) { pc = 0x6f3e8e; continue; } // 6f3e84: je 0x6f3e8e
        pc = 0x6f3e86; continue;
      case 0x6f3e86:
        R.push((R.esi >>> 0)); // 6f3e86: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6f3e87: call 0x6c38f0
        pc = 0x6f3e90; continue; // 6f3e8c: jmp 0x6f3e90
      case 0x6f3e8e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6f3e8e: xor eax, eax
        pc = 0x6f3e90; continue;
      case 0x6f3e90:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6f3e90: test al, 4
        if (!R.zf) { pc = 0x6f3ea8; continue; } // 6f3e92: jne 0x6f3ea8
        pc = 0x6f3e94; continue;
      case 0x6f3e94:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6f3e94: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.005; // 6f3e9a: fmul qword ptr [0x968ef0]
        R.st[0] = 1.2 - R.st[0]; // 6f3ea0: fsubr qword ptr [0x968978]
        pc = 0x6f3eba; continue; // 6f3ea6: jmp 0x6f3eba
      case 0x6f3ea8:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6f3ea8: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.005; // 6f3eae: fmul qword ptr [0x968ef0]
        R.st[0] = 1.15 - R.st[0]; // 6f3eb4: fsubr qword ptr [0x968980]
        pc = 0x6f3eba; continue;
      case 0x6f3eba:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6f3eba: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6f3ebe: fstp dword ptr [esp + 0x18]
        pc = 0x6f3ec2; continue;
      case 0x6f3ec2:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ec2: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3ec6: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3ec9: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 6f3ecc: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6f3ecd: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f3ed0: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6f3ed2: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f3ed5: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3ed8: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f3ede: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6f3ee1: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6f3ee8: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x8000, 32)) | 0; // 6f3eed: and eax, 0x8000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f3ef2: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6f3ef4: or eax, ecx
        if (!R.zf) { pc = 0x6f3f55; continue; } // 6f3ef6: jne 0x6f3f55
        pc = 0x6f3ef8; continue;
      case 0x6f3ef8:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3ef8: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3efc: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3eff: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 6f3f02: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6f3f03: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f3f06: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6f3f08: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f3f0b: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3f0e: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6f3f14: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6f3f17: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6f3f1e: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 6f3f23: and eax, 0x2000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f3f28: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 6f3f2a: or eax, ecx
        if (R.zf) { pc = 0x6f3f6f; continue; } // 6f3f2c: je 0x6f3f6f
        pc = 0x6f3f2e; continue;
      case 0x6f3f2e:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f3f2e: movsx eax, byte ptr [esi + 0x27]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f3f32: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6f3f35: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f3f38: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6f3f3a: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6f3f3d: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6f3f40: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3f43: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.edx + R.eax + 0x9766) | 0) >>> 0)) | 0; // 6f3f49: mov ecx, dword ptr [edx + eax + 0x9766]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x1, 8); // 6f3f50: test ch, 1
        if (R.zf) { pc = 0x6f3f6f; continue; } // 6f3f53: je 0x6f3f6f
        pc = 0x6f3f55; continue;
      case 0x6f3f55:
        R.fpush(R.f32(((R.esi + 0xd5) | 0))); // 6f3f55: fld dword ptr [esi + 0xd5]
        R.st[0] = R.st[0] * 0.025; // 6f3f5b: fmul qword ptr [0x967878]
        R.st[0] = 1.55 - R.st[0]; // 6f3f61: fsubr qword ptr [0x96d748]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6f3f67: fmul dword ptr [esp + 0x18]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6f3f6b: fstp dword ptr [esp + 0x18]
        pc = 0x6f3f6f; continue;
      case 0x6f3f6f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f3f6f: mov ecx, dword ptr [esp + 0x18]
        R.push(0xffffffff); // 6f3f73: push -1
        R.push((R.ecx >>> 0)); // 6f3f75: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6f3f76: mov ecx, esi
        R.call(0x6f56c0, { n: 2, thisEcx: true, calleeClean: true }); // 6f3f78: call 0x6f56c0
        pc = 0x6f3f7d; continue;
      case 0x6f3f7d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f3f7d: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 6f3f83: cmp esi, dword ptr [eax + 0xf582]
        if (R.zf) { pc = 0x6f40f9; continue; } // 6f3f89: je 0x6f40f9
        pc = 0x6f3f8f; continue;
      case 0x6f3f8f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3f8f: mov cl, byte ptr [esp + 0x13]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3f93: test cl, cl
        if (!R.zf) { pc = 0x6f40f9; continue; } // 6f3f95: jne 0x6f40f9
        pc = 0x6f3f9b; continue;
      case 0x6f3f9b:
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x5, 8); // 6f3f9b: cmp byte ptr [eax + 0x8ea9], 5
        if (!R.cL) { pc = 0x6f4143; continue; } // 6f3fa2: jge 0x6f4143
        pc = 0x6f3fa8; continue;
      case 0x6f3fa8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3fa8: mov cl, byte ptr [eax + 0x1c5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f3fae: test cl, cl
        if (!R.zf) { pc = 0x6f4143; continue; } // 6f3fb0: jne 0x6f4143
        pc = 0x6f3fb6; continue;
      case 0x6f3fb6:
        R.sub(R.m.u8(((R.eax + 0x8eae) | 0) >>> 0), 0xff, 8); // 6f3fb6: cmp byte ptr [eax + 0x8eae], 0xff
        if (!R.zf) { pc = 0x6f4143; continue; } // 6f3fbd: jne 0x6f4143
        pc = 0x6f3fc3; continue;
      case 0x6f3fc3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3fc3: mov dl, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3fc9: mov cl, byte ptr [eax + 0x8ea7]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f3fcf: cmp cl, dl
        if (!R.zf) { pc = 0x6f4143; continue; } // 6f3fd1: jne 0x6f4143
        pc = 0x6f3fd7; continue;
      case 0x6f3fd7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3fd7: mov cl, byte ptr [esi + 0x103]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f3fdd: mov bl, byte ptr [eax + 0x8ea8]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f3fe3: cmp bl, cl
        if (!R.zf) { pc = 0x6f4143; continue; } // 6f3fe5: jne 0x6f4143
        pc = 0x6f3feb; continue;
      case 0x6f3feb:
        R.edi = (R.m.u32(((R.eax + 0xf57a) | 0) >>> 0)) | 0; // 6f3feb: mov edi, dword ptr [eax + 0xf57a]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6f3ff1: cmp esi, edi
        if (R.zf) { pc = 0x6f4143; continue; } // 6f3ff3: je 0x6f4143
        pc = 0x6f3ff9; continue;
      case 0x6f3ff9:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf576) | 0) >>> 0), 32); // 6f3ff9: cmp esi, dword ptr [eax + 0xf576]
        if (R.zf) { pc = 0x6f4143; continue; } // 6f3fff: je 0x6f4143
        pc = 0x6f4005; continue;
      case 0x6f4005:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f4005: test edi, edi
        if (R.zf) { pc = 0x6f4044; continue; } // 6f4007: je 0x6f4044
        pc = 0x6f4009; continue;
      case 0x6f4009:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4009: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f400c: mov dl, byte ptr [edi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6f400f: cmp cl, dl
        if (R.zf) { pc = 0x6f4143; continue; } // 6f4011: je 0x6f4143
        pc = 0x6f4017; continue;
      case 0x6f4017:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4017: mov dl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f401a: push 0
        R.push(0xffffffff); // 6f401c: push -1
        R.push(0xffffffff); // 6f401e: push -1
        R.push((R.ecx >>> 0)); // 6f4020: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f4021: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6f4027: push edx
        R.push((R.eax >>> 0)); // 6f4028: push eax
        R.push(0x1f60); // 6f4029: push 0x1f60
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f402e: call 0x6d6f70
        R.ecx = ((R.esi >>> 0)) | 0; // 6f4033: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f4035: call 0x6f0630
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c, 16)); // 6f403a: add word ptr [esi + 0x35], 0x1c
        pc = 0x6f4143; continue; // 6f403f: jmp 0x6f4143
      case 0x6f4044:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4044: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4047: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f4049: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f404c: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 6f404d: and eax, 0xb
        R.push((R.eax >>> 0)); // 6f4050: push eax
        R.push(0x4); // 6f4051: push 4
        R.push((R.ecx >>> 0)); // 6f4053: push ecx
        R.push((R.edx >>> 0)); // 6f4054: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6f4055: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f4057: call 0x6f4920
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f405c: mov eax, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4062: mov bl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4068: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1cd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f406b: mov cl, byte ptr [eax + 0x1cd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f4071: test cl, cl
        if (R.zf) { pc = 0x6f40c2; continue; } // 6f4073: je 0x6f40c2
        pc = 0x6f4075; continue;
      case 0x6f4075:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4075: test dl, dl
        if (!R.zf) { pc = 0x6f408e; continue; } // 6f4077: jne 0x6f408e
        pc = 0x6f4079; continue;
      case 0x6f4079:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 6f4079: cmp bl, 0xa
        if (R.cL) { pc = 0x6f408e; continue; } // 6f407c: jl 0x6f408e
        pc = 0x6f407e; continue;
      case 0x6f407e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f407e: mov bl, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 6f4084: cmp bl, 5
        if (!R.cLE) { pc = 0x6f408e; continue; } // 6f4087: jg 0x6f408e
        pc = 0x6f4089; continue;
      case 0x6f4089:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6f4089: cmp bl, 3
        if (!R.cL) { pc = 0x6f40af; continue; } // 6f408c: jge 0x6f40af
        pc = 0x6f408e; continue;
      case 0x6f408e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f408e: test cl, cl
        if (R.zf) { pc = 0x6f40c2; continue; } // 6f4090: je 0x6f40c2
        pc = 0x6f4092; continue;
      case 0x6f4092:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f4092: cmp dl, 1
        if (!R.zf) { pc = 0x6f40c2; continue; } // 6f4095: jne 0x6f40c2
        pc = 0x6f4097; continue;
      case 0x6f4097:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 6f4097: cmp byte ptr [esi + 0x103], dl
        if (!R.cLE) { pc = 0x6f40c2; continue; } // 6f409d: jg 0x6f40c2
        pc = 0x6f409f; continue;
      case 0x6f409f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f409f: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6f40a5: cmp cl, 5
        if (!R.cLE) { pc = 0x6f40c2; continue; } // 6f40a8: jg 0x6f40c2
        pc = 0x6f40aa; continue;
      case 0x6f40aa:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6f40aa: cmp cl, 3
        if (R.cL) { pc = 0x6f40c2; continue; } // 6f40ad: jl 0x6f40c2
        pc = 0x6f40af; continue;
      case 0x6f40af:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f40af: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f40b2: push 0
        R.push(0xffffffff); // 6f40b4: push -1
        R.push(0xffffffff); // 6f40b6: push -1
        R.push((R.edx >>> 0)); // 6f40b8: push edx
        R.push((R.ecx >>> 0)); // 6f40b9: push ecx
        R.push((R.eax >>> 0)); // 6f40ba: push eax
        R.push(0x2113); // 6f40bb: push 0x2113
        pc = 0x6f40d3; continue; // 6f40c0: jmp 0x6f40d3
      case 0x6f40c2:
        R.push(0x0); // 6f40c2: push 0
        R.push(0xffffffff); // 6f40c4: push -1
        R.push(0xffffffff); // 6f40c6: push -1
        R.push((R.edx >>> 0)); // 6f40c8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f40c9: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6f40cc: push edx
        R.push((R.eax >>> 0)); // 6f40cd: push eax
        R.push(0x1f46); // 6f40ce: push 0x1f46
        pc = 0x6f40d3; continue;
      case 0x6f40d3:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f40d3: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f40d9: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f40de: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.esi >>> 0)) | 0; // 6f40e4: mov ecx, esi
        R.m.w8(((R.eax + 0x8ea9) | 0) >>> 0, 0x0); // 6f40e6: mov byte ptr [eax + 0x8ea9], 0
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f40ed: call 0x6f0630
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x4, 16)); // 6f40f2: add word ptr [esi + 0x35], 4
        pc = 0x6f4143; continue; // 6f40f7: jmp 0x6f4143
      case 0x6f40f9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f40f9: mov cl, byte ptr [esi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f40ff: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4105: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f410b: mov al, byte ptr [esi + 0x103]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f4111: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4117: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f411d: mov al, byte ptr [ecx + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f4123: test al, al
        if (R.cL) { pc = 0x6f413a; continue; } // 6f4125: jl 0x6f413a
        pc = 0x6f4127; continue;
      case 0x6f4127:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4127: mov dl, byte ptr [ecx + 0x8ea8]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f412d: test dl, dl
        if (R.cL) { pc = 0x6f413a; continue; } // 6f412f: jl 0x6f413a
        pc = 0x6f4131; continue;
      case 0x6f4131:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 6f4131: cmp dl, 0xc
        if (!R.cL) { pc = 0x6f413a; continue; } // 6f4134: jge 0x6f413a
        pc = 0x6f4136; continue;
      case 0x6f4136:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6f4136: cmp al, 9
        if (R.cL) { pc = 0x6f4143; continue; } // 6f4138: jl 0x6f4143
        pc = 0x6f413a; continue;
      case 0x6f413a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f413a: mov dl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6f413d: push edx
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6f413e: call 0x6cd490
        pc = 0x6f4143; continue;
      case 0x6f4143:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4143: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f4146: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f414c: test al, al
        if (!R.zf) { pc = 0x6f41ba; continue; } // 6f414e: jne 0x6f41ba
        pc = 0x6f4150; continue;
      case 0x6f4150:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6f4150: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x6f42b6; continue; } // 6f4156: je 0x6f42b6
        pc = 0x6f415c; continue;
      case 0x6f415c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f415c: mov dl, byte ptr [ecx + 0x8eae]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f4162: cmp dl, 1
        if (R.zf) { pc = 0x6f4265; continue; } // 6f4165: je 0x6f4265
        pc = 0x6f416b; continue;
      case 0x6f416b:
        R.eax = (R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0)) | 0; // 6f416b: mov eax, dword ptr [ecx + 0xf57a]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6f4171: cmp esi, eax
        if (R.zf) { pc = 0x6f41d0; continue; } // 6f4173: je 0x6f41d0
        pc = 0x6f4175; continue;
      case 0x6f4175:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4175: test dl, dl
        if (R.zf) { pc = 0x6f41a5; continue; } // 6f4177: je 0x6f41a5
        pc = 0x6f4179; continue;
      case 0x6f4179:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f4179: test eax, eax
        if (R.zf) { pc = 0x6f4184; continue; } // 6f417b: je 0x6f4184
        pc = 0x6f417d; continue;
      case 0x6f417d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f417d: mov dl, byte ptr [eax + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f4180: test dl, dl
        if (R.zf) { pc = 0x6f41a5; continue; } // 6f4182: je 0x6f41a5
        pc = 0x6f4184; continue;
      case 0x6f4184:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4184: mov bl, byte ptr [esi + 0x103]
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f418a: movsx edx, byte ptr [ecx + 0x8ea8]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4191: movsx eax, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f4196: cmp bl, 6
        if (!R.cL) { pc = 0x6f419f; continue; } // 6f4199: jge 0x6f419f
        pc = 0x6f419b; continue;
      case 0x6f419b:
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f419b: add edx, eax
        pc = 0x6f421b; continue; // 6f419d: jmp 0x6f421b
      case 0x6f419f:
        R.edx = (((R.edx + R.eax + 0xb) | 0)) | 0; // 6f419f: lea edx, [edx + eax + 0xb]
        pc = 0x6f421b; continue; // 6f41a3: jmp 0x6f421b
      case 0x6f41a5:
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f41a5: movsx edx, byte ptr [ecx + 0x8ea8]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f41ac: movsx eax, byte ptr [esp + 0x12]
        R.edx = (((R.edx + R.eax + 0xb) | 0)) | 0; // 6f41b1: lea edx, [edx + eax + 0xb]
        pc = 0x6f4273; continue; // 6f41b5: jmp 0x6f4273
      case 0x6f41ba:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + 0xf582) | 0) >>> 0), 32); // 6f41ba: cmp esi, dword ptr [ecx + 0xf582]
        if (R.zf) { pc = 0x6f42b6; continue; } // 6f41c0: je 0x6f42b6
        pc = 0x6f41c6; continue;
      case 0x6f41c6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f41c6: mov dl, byte ptr [ecx + 0x8eae]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f41cc: test dl, dl
        if (!R.zf) { pc = 0x6f41e5; continue; } // 6f41ce: jne 0x6f41e5
        pc = 0x6f41d0; continue;
      case 0x6f41d0:
        R.eax = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f41d0: movsx eax, byte ptr [ecx + 0x8ea8]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f41d7: movsx edx, byte ptr [esp + 0x12]
        R.edx = (((R.eax + R.edx + 0xb) | 0)) | 0; // 6f41dc: lea edx, [eax + edx + 0xb]
        pc = 0x6f4273; continue; // 6f41e0: jmp 0x6f4273
      case 0x6f41e5:
        R.edi = (R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0)) | 0; // 6f41e5: mov edi, dword ptr [ecx + 0xf57a]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6f41eb: cmp esi, edi
        if (R.zf) { pc = 0x6f4265; continue; } // 6f41ed: je 0x6f4265
        pc = 0x6f41ef; continue;
      case 0x6f41ef:
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f41ef: cmp dl, al
        if (R.zf) { pc = 0x6f4265; continue; } // 6f41f1: je 0x6f4265
        pc = 0x6f41f3; continue;
      case 0x6f41f3:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f41f3: test edi, edi
        if (R.zf) { pc = 0x6f41fc; continue; } // 6f41f5: je 0x6f41fc
        pc = 0x6f41f7; continue;
      case 0x6f41f7:
        R.sub(R.m.u8(((R.edi + 0x27) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6f41f7: cmp byte ptr [edi + 0x27], al
        if (R.zf) { pc = 0x6f4265; continue; } // 6f41fa: je 0x6f4265
        pc = 0x6f41fc; continue;
      case 0x6f41fc:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f41fc: cmp al, 1
        if (!R.zf) { pc = 0x6f4265; continue; } // 6f41fe: jne 0x6f4265
        pc = 0x6f4200; continue;
      case 0x6f4200:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4200: mov bl, byte ptr [esi + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 6f4206: cmp bl, 6
        if (R.cL) { pc = 0x6f4265; continue; } // 6f4209: jl 0x6f4265
        pc = 0x6f420b; continue;
      case 0x6f420b:
        R.eax = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f420b: movsx eax, byte ptr [ecx + 0x8ea8]
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4212: movsx edx, byte ptr [esp + 0x12]
        R.edx = (((R.eax + R.edx + 0xb) | 0)) | 0; // 6f4217: lea edx, [eax + edx + 0xb]
        pc = 0x6f421b; continue;
      case 0x6f421b:
        R.eax = (0x55555556) | 0; // 6f421b: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f4220: imul edx
        R.ecx = (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4222: movsx ecx, byte ptr [ecx + 0x8ea7]
        R.eax = ((R.edx >>> 0)) | 0; // 6f4229: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f422b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f422e: add edx, eax
        R.eax = (0x55555556) | 0; // 6f4230: mov eax, 0x55555556
        R.push((R.edx >>> 0)); // 6f4235: push edx
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4236: movsx edx, byte ptr [esp + 0x18]
        R.ecx = (((R.ecx + R.edx + 0x4) | 0)) | 0; // 6f423b: lea ecx, [ecx + edx + 4]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f423f: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4241: mov cl, byte ptr [esi + 0x102]
        R.eax = ((R.edx >>> 0)) | 0; // 6f4247: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f4249: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f424c: add edx, eax
        R.push((R.edx >>> 0)); // 6f424e: push edx
        R.push((R.ebx >>> 0)); // 6f424f: push ebx
        R.push((R.ecx >>> 0)); // 6f4250: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6f4251: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f4253: call 0x6f4920
        R.edi = (R.pop()) | 0; // 6f4258: pop edi
        R.esi = (R.pop()) | 0; // 6f4259: pop esi
        R.ebp = (R.pop()) | 0; // 6f425a: pop ebp
        R.ebx = (R.pop()) | 0; // 6f425b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f425c: add esp, 0x25c
        return R.ret(5); // 6f4262: ret 0x14
      case 0x6f4265:
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4265: movsx edx, byte ptr [ecx + 0x8ea8]
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f426c: movsx eax, byte ptr [esp + 0x12]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f4271: add edx, eax
        pc = 0x6f4273; continue;
      case 0x6f4273:
        R.eax = (0x55555556) | 0; // 6f4273: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f4278: imul edx
        R.ecx = (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f427a: movsx ecx, byte ptr [ecx + 0x8ea7]
        R.eax = ((R.edx >>> 0)) | 0; // 6f4281: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f4283: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f4286: add edx, eax
        R.eax = (0x55555556) | 0; // 6f4288: mov eax, 0x55555556
        R.push((R.edx >>> 0)); // 6f428d: push edx
        R.edx = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f428e: movsx edx, byte ptr [esp + 0x18]
        R.ecx = (((R.ecx + R.edx + 0x4) | 0)) | 0; // 6f4293: lea ecx, [ecx + edx + 4]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f4297: imul ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f4299: mov cl, byte ptr [esi + 0x103]
        R.eax = ((R.edx >>> 0)) | 0; // 6f429f: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f42a1: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f42a4: add edx, eax
        R.push((R.edx >>> 0)); // 6f42a6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f42a7: mov dl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6f42ad: push ecx
        R.push((R.edx >>> 0)); // 6f42ae: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 6f42af: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6f42b1: call 0x6f4920
        pc = 0x6f42b6; continue;
      case 0x6f42b6:
        R.edi = (R.pop()) | 0; // 6f42b6: pop edi
        R.esi = (R.pop()) | 0; // 6f42b7: pop esi
        R.ebp = (R.pop()) | 0; // 6f42b8: pop ebp
        R.ebx = (R.pop()) | 0; // 6f42b9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x25c, 32)) | 0; // 6f42ba: add esp, 0x25c
        return R.ret(5); // 6f42c0: ret 0x14
      default: throw new Error(`f_6f09f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
