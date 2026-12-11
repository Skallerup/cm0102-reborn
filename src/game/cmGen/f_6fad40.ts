// 0x6fad40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5b5270=1tc, 5cc7d0=0, 5e8290=9, 600a50=5, 68d0d0=2tc, 6bb8d0=2tc, 6bb9a0=9tc, 6c38c0=1tc, 6c38f0=1tc, 6c87e0=9tc, 6cb650=1c, 6cb6c0=4tc, 6cb910=1c, 6cb930=2c, 6cb960=3c, 6cc4e0=4cf, 6ccb60=7tc, 6cd490=1tc, 6cd5f0=1tc, 6cd770=7tc, 6cda20=2tc, 6ceb90=3tc, 6cfc60=7tc, 6cfcd0=8tc, 6cfe10=5tc, 6d6f70=7tc, 6eecb0=1tc, 6f0630=0t, 6f09b0=2tcf, 6f4920=4tc, 6f5b20=1tc, 7002f0=5c, 700320=0t, 700330=0t, 700340=0t, 700350=1tc, 700360=1tc, 700370=1tc, 700380=0t, 700390=1tc, 7003a0=1tc, 7003b0=1tc, 700400=155t, 700410=0t, 70a910=1tc, 70c040=1tc, 70d430=1tc, 713e90=7tc, 716c90=0t, 716e10=1tc, 7172d0=1tc, 7c1e30=4tcf, 90d130=0, 944c9f=0, 944cff=8t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_7000a0_1u = [0x0, 0x0, 0x0, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x1, 0x8, 0x2, 0x3, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x8, 0x4, 0x5, 0x5, 0x6, 0x7, 0x8d, 0x49, 0x0, 0x5, 0xb4, 0x6f, 0x0, 0x26, 0xb4, 0x6f, 0x0, 0x47, 0xb4, 0x6f, 0x0, 0x68, 0xb4, 0x6f, 0x0, 0xb2, 0xb7, 0x6f, 0x0, 0x12, 0xb8, 0x6f, 0x0, 0x49, 0xb7, 0x6f, 0x0, 0xd2, 0xb7, 0x6f, 0x0, 0x6c, 0xb7, 0x6f, 0x0, 0x8f, 0xb7, 0x6f, 0x0, 0xe0, 0xb6, 0x6f, 0x0, 0x3, 0xb7, 0x6f, 0x0, 0x26, 0xb7, 0x6f, 0x0, 0xbd, 0xb6, 0x6f, 0x0, 0xf2, 0xb7, 0x6f, 0x0, 0x32, 0xb8, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8b, 0xb8, 0x6f, 0x0, 0x81, 0xb8, 0x6f, 0x0, 0x95, 0xb8, 0x6f, 0x0, 0x77, 0xb8, 0x6f, 0x0, 0x9b, 0xc1, 0x6f, 0x0, 0x43, 0xc4, 0x6f, 0x0, 0xa6, 0xc4, 0x6f, 0x0, 0x66, 0xc4, 0x6f, 0x0, 0x20, 0xc4, 0x6f, 0x0, 0x86, 0xc4, 0x6f, 0x0, 0x1, 0xc5, 0x6f, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6];
const RO_70013c_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8b, 0xb8, 0x6f, 0x0, 0x81, 0xb8, 0x6f, 0x0, 0x95, 0xb8, 0x6f, 0x0, 0x77, 0xb8, 0x6f, 0x0, 0x9b, 0xc1, 0x6f, 0x0, 0x43, 0xc4, 0x6f, 0x0, 0xa6, 0xc4, 0x6f, 0x0, 0x66, 0xc4, 0x6f, 0x0, 0x20, 0xc4, 0x6f, 0x0, 0x86, 0xc4, 0x6f, 0x0, 0x1, 0xc5, 0x6f, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0xfb, 0xc2, 0x6f, 0x0, 0x5b, 0xc3, 0x6f, 0x0, 0x92, 0xc2, 0x6f, 0x0, 0x1b, 0xc3, 0x6f, 0x0, 0xb5, 0xc2, 0x6f, 0x0, 0xd8, 0xc2, 0x6f, 0x0, 0x29, 0xc2, 0x6f, 0x0, 0x4c, 0xc2, 0x6f, 0x0, 0x6f, 0xc2, 0x6f, 0x0, 0x6, 0xc2, 0x6f, 0x0, 0x3b, 0xc3, 0x6f, 0x0, 0x7b, 0xc3, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xba, 0xc3, 0x6f, 0x0, 0xdc, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0];
const RO_700198_1u = [0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0xfb, 0xc2, 0x6f, 0x0, 0x5b, 0xc3, 0x6f, 0x0, 0x92, 0xc2, 0x6f, 0x0, 0x1b, 0xc3, 0x6f, 0x0, 0xb5, 0xc2, 0x6f, 0x0, 0xd8, 0xc2, 0x6f, 0x0, 0x29, 0xc2, 0x6f, 0x0, 0x4c, 0xc2, 0x6f, 0x0, 0x6f, 0xc2, 0x6f, 0x0, 0x6, 0xc2, 0x6f, 0x0, 0x3b, 0xc3, 0x6f, 0x0, 0x7b, 0xc3, 0x6f, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xba, 0xc3, 0x6f, 0x0, 0xdc, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xc9, 0xcb, 0x6f, 0x0, 0xd5, 0xcb, 0x6f, 0x0, 0xe1, 0xcb, 0x6f, 0x0, 0xed, 0xcb, 0x6f, 0x0, 0x7e, 0xd9, 0x6f, 0x0, 0x88, 0xdb, 0x6f, 0x0, 0x6e, 0xd6, 0x6f, 0x0, 0xc, 0xeb, 0x6f, 0x0, 0xcd, 0xf0, 0x6f, 0x0, 0x5b, 0xe0, 0x6f, 0x0, 0xd8, 0xde, 0x6f, 0x0, 0x15, 0xe0, 0x6f, 0x0, 0xb2, 0xdf, 0x6f, 0x0, 0xc6, 0xf5, 0x6f, 0x0, 0xbc, 0xdd, 0x6f, 0x0, 0x4c, 0xd7, 0x6f, 0x0, 0x88, 0xdf, 0x6f, 0x0, 0x76, 0xd7, 0x6f, 0x0, 0x92, 0xdd, 0x6f, 0x0, 0x1d, 0xd8, 0x6f, 0x0, 0xf1, 0xff, 0x6f, 0x0, 0x0, 0x1, 0x0, 0x2];
const RO_7001f8_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0xba, 0xc3, 0x6f, 0x0, 0xdc, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xba, 0xc3, 0x6f, 0x0, 0xc9, 0xcb, 0x6f, 0x0, 0xd5, 0xcb, 0x6f, 0x0, 0xe1, 0xcb, 0x6f, 0x0, 0xed, 0xcb, 0x6f, 0x0, 0x7e, 0xd9, 0x6f, 0x0, 0x88, 0xdb, 0x6f, 0x0, 0x6e, 0xd6, 0x6f, 0x0, 0xc, 0xeb, 0x6f, 0x0, 0xcd, 0xf0, 0x6f, 0x0, 0x5b, 0xe0, 0x6f, 0x0, 0xd8, 0xde, 0x6f, 0x0, 0x15, 0xe0, 0x6f, 0x0, 0xb2, 0xdf, 0x6f, 0x0, 0xc6, 0xf5, 0x6f, 0x0, 0xbc, 0xdd, 0x6f, 0x0, 0x4c, 0xd7, 0x6f, 0x0, 0x88, 0xdf, 0x6f, 0x0, 0x76, 0xd7, 0x6f, 0x0, 0x92, 0xdd, 0x6f, 0x0, 0x1d, 0xd8, 0x6f, 0x0, 0xf1, 0xff, 0x6f, 0x0, 0x0, 0x1, 0x0, 0x2, 0x10, 0x3, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x4, 0x5, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x6, 0x10, 0x7, 0x8, 0x10, 0x10, 0x10, 0x10, 0x9, 0xa, 0xb, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0xc, 0xd, 0xe, 0xf, 0x0, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x14, 0x8b, 0x54, 0x24, 0x10];
const RO_700294_1u = [0x0, 0x1, 0x0, 0x2, 0x10, 0x3, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x4, 0x5, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x6, 0x10, 0x7, 0x8, 0x10, 0x10, 0x10, 0x10, 0x9, 0xa, 0xb, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0x10, 0xc, 0xd, 0xe, 0xf, 0x0, 0x90, 0x90, 0x90, 0x8b, 0x44, 0x24, 0x14, 0x8b, 0x54, 0x24, 0x10, 0x50, 0x8b, 0x44, 0x24, 0x10, 0x6a, 0xff, 0x6a, 0xff, 0x52, 0x8b, 0x54, 0x24, 0x18, 0x50, 0x8b, 0x44, 0x24, 0x18, 0x52, 0x50, 0xe8, 0x5e, 0x6c, 0xfd, 0xff, 0xc2, 0x14, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x81, 0xa7, 0x8e, 0x0, 0x0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x81, 0xa8, 0x8e, 0x0, 0x0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x81, 0xa9, 0x8e, 0x0, 0x0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x4, 0x88, 0x81, 0xa9, 0x8e, 0x0, 0x0, 0xc2, 0x4, 0x0, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x4, 0x88, 0x81, 0xa7, 0x8e, 0x0, 0x0, 0xc2, 0x4, 0x0, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x4, 0x88, 0x81, 0xa8, 0x8e, 0x0, 0x0, 0xc2, 0x4, 0x0, 0x90, 0x90, 0x90, 0x8a, 0x81, 0xaa, 0x8e, 0x0, 0x0, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8a, 0x44, 0x24, 0x4];

export function f_6fad40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6fad40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6fad40:
        R.esp = (R.sub((R.esp >>> 0), 0x26c, 32)) | 0; // 6fad40: sub esp, 0x26c
        R.push((R.ebx >>> 0)); // 6fad46: push ebx
        R.push((R.ebp >>> 0)); // 6fad47: push ebp
        R.push((R.esi >>> 0)); // 6fad48: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6fad49: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6fad4b: xor ebx, ebx
        R.push((R.edi >>> 0)); // 6fad4d: push edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 6fad4e: mov dword ptr [esp + 0x40], ebx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0xffffffff); // 6fad52: mov dword ptr [esp + 0x54], 0xffffffff
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6fad5a: fld dword ptr [esi + 0x4d]
        R.ftol(); // 6fad5d: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fad62: movsx ecx, ax
        R.eax = (0x2710) | 0; // 6fad65: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fad6a: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 6fad6c: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6fad6e: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 6fad71: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fad76: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 6fad78: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 6fad7b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fad7d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fad80: add edx, eax
        R.push((R.edx >>> 0)); // 6fad82: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fad83: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x29c) | 0) >>> 0)) | 0; // 6fad88: mov ecx, dword ptr [esp + 0x29c]
        R.ebp = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fad8f: mov ebp, dword ptr [esp + 0x298]
        R.edx = (R.m.u32(((R.esp + 0x288) | 0) >>> 0)) | 0; // 6fad96: mov edx, dword ptr [esp + 0x288]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fad9d: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6fada0: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 6fada4: mov eax, dword ptr [esp + 0x280]
        R.push((R.ecx >>> 0)); // 6fadab: push ecx
        R.push((R.ebp >>> 0)); // 6fadac: push ebp
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fadad: mov byte ptr [esp + 0x30], bl
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fadb1: mov byte ptr [esp + 0x3c], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fadb5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fadbb: push edx
        R.push((R.eax >>> 0)); // 6fadbc: push eax
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fadbd: mov byte ptr [esp + 0x23], bl
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 6fadc1: mov dword ptr [esp + 0x34], ebx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 6fadc5: mov dword ptr [esp + 0x3c], ebx
        R.call(0x6cc4e0, { n: 4, thisEcx: false, calleeClean: true, float: true }); // 6fadc9: call 0x6cc4e0
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6fadce: fstp dword ptr [esp + 0x18]
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6fadd2: fld dword ptr [esi + 0xc5]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6fadd8: fcomp dword ptr [0x968e70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fadde: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fade0: test ah, 1
        if (R.zf) { pc = 0x6faded; continue; } // 6fade3: je 0x6faded
        pc = 0x6fade5; continue;
      case 0x6fade5:
        R.fpush(1.0); // 6fade5: fld dword ptr [0x968e70]
        pc = 0x6fadf3; continue; // 6fadeb: jmp 0x6fadf3
      case 0x6faded:
        R.fpush(R.f32(((R.esi + 0xc5) | 0))); // 6faded: fld dword ptr [esi + 0xc5]
        pc = 0x6fadf3; continue;
      case 0x6fadf3:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fadf3: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6fadf7: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6fadfb: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6fadff: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 4.0; // 6fae03: fmul dword ptr [0x96d228]
        R.st[0] = R.st[0] / R.st[1]; // 6fae09: fdiv st(1)
        R.ftol(); // 6fae0b: call 0x945640
        R.push((R.eax >>> 0)); // 6fae10: push eax
        R.fpop(); // 6fae11: fstp st(0)
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fae13: call 0x90cfc0
        R.edi = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fae18: mov edi, dword ptr [esp + 0x294]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fae1f: add esp, 4
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 6fae22: cmp edi, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6fae24: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6fae3a; continue; } // 6fae28: jne 0x6fae3a
        pc = 0x6fae2a; continue;
      case 0x6fae2a:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fae2a: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 6fae2d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fae2e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fae33: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6fae36: mov dword ptr [esp + 0x14], eax
        pc = 0x6fae3a; continue;
      case 0x6fae3a:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fae3a: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6fae3e: fcomp qword ptr [0x968950]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fae44: mov bl, byte ptr [esp + 0x288]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fae4b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fae4d: test ah, 1
        if (R.zf) { pc = 0x6fae75; continue; } // 6fae50: je 0x6fae75
        pc = 0x6fae52; continue;
      case 0x6fae52:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3d, 8); // 6fae52: cmp bl, 0x3d
        if (R.zf) { pc = 0x6fae75; continue; } // 6fae55: je 0x6fae75
        pc = 0x6fae57; continue;
      case 0x6fae57:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5c, 8); // 6fae57: cmp bl, 0x5c
        if (R.zf) { pc = 0x6fae75; continue; } // 6fae5a: je 0x6fae75
        pc = 0x6fae5c; continue;
      case 0x6fae5c:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fae5c: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 125.0; // 6fae60: fmul dword ptr [0x96d7c0]
        R.st[0] = 250.0 - R.st[0]; // 6fae66: fsubr dword ptr [0x96d210]
        R.ftol(); // 6fae6c: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 6fae71: add dword ptr [esp + 0x14], eax
        pc = 0x6fae75; continue;
      case 0x6fae75:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fae75: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 9.0; // 6fae79: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 6fae7f: fadd qword ptr [0x968e18]
        R.ftol(); // 6fae85: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fae8a: movsx ecx, al
        R.eax = (0x66666667) | 0; // 6fae8d: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6fae92: mov byte ptr [esp + 0x12], 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fae97: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fae99: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6fae9b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fae9d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6faea0: add edx, eax
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 6faea2: lea edx, [edx + edx*4]
        R.sub((R.edx >>> 0), 0x1, 32); // 6faea5: cmp edx, 1
        if (R.cL) { pc = 0x6faeae; continue; } // 6faea8: jl 0x6faeae
        pc = 0x6faeaa; continue;
      case 0x6faeaa:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6faeaa: mov byte ptr [esp + 0x12], dl
        pc = 0x6faeae; continue;
      case 0x6faeae:
        R.sub(((R.ebx >>> 0) & 0xff), 0x36, 8); // 6faeae: cmp bl, 0x36
        if (R.zf) { pc = 0x6faecf; continue; } // 6faeb1: je 0x6faecf
        pc = 0x6faeb3; continue;
      case 0x6faeb3:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5c, 8); // 6faeb3: cmp bl, 0x5c
        if (R.zf) { pc = 0x6faecf; continue; } // 6faeb6: je 0x6faecf
        pc = 0x6faeb8; continue;
      case 0x6faeb8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3d, 8); // 6faeb8: cmp bl, 0x3d
        if (R.zf) { pc = 0x6faecf; continue; } // 6faebb: je 0x6faecf
        pc = 0x6faebd; continue;
      case 0x6faebd:
        R.ecx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6faebd: movsx ecx, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6faec1: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + R.edx + 0x1a5) | 0) >>> 0, 0x1); // 6faec7: mov byte ptr [ecx + edx + 0x1a5], 1
        pc = 0x6faecf; continue;
      case 0x6faecf:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6faecf: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 6faed3: fadd qword ptr [0x967890]
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6faed9: mov edx, dword ptr [esp + 0x298]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6faee0: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6faee4: push ecx
        R.push((R.ecx >>> 0)); // 6faee5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6faee6: mov ecx, dword ptr [esp + 0x28c]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 6faeed: fstp dword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6faef0: movsx ax, bl
        R.push((R.edx >>> 0)); // 6faef4: push edx
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6faef5: mov edx, dword ptr [esp + 0x28c]
        R.push((R.ebp >>> 0)); // 6faefc: push ebp
        R.push((R.ecx >>> 0)); // 6faefd: push ecx
        R.push((R.edx >>> 0)); // 6faefe: push edx
        R.push((R.eax >>> 0)); // 6faeff: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 6faf00: mov ecx, esi
        R.m.w16(((R.esp + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6faf02: mov word ptr [esp + 0x58], ax
        R.call(0x713e90, { n: 7, thisEcx: true, calleeClean: true }); // 6faf07: call 0x713e90
        R.eax = (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) << 16 >> 16)) | 0; // 6faf0c: movsx eax, word ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 6faf11: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6faf12: call 0x90cfc0
        R.ebp = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6faf17: movsx ebp, bl
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6faf1a: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6faf1e: add esp, 4
        R.eax = (((R.ebp + -0x6) | 0)) | 0; // 6faf21: lea eax, [ebp - 6]
        R.sub((R.eax >>> 0), 0x58, 32); // 6faf24: cmp eax, 0x58
        if (!R.cBE) { pc = 0x6fb3b2; continue; } // 6faf27: ja 0x6fb3b2
        pc = 0x6faf2d; continue;
      case 0x6faf2d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6faf2d: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_7000a0_1u, 0x7000a0, 1, ((R.eax + 0x7000a0) | 0))) & 0xff) << 0)) | 0; // 6faf2f: mov cl, byte ptr [eax + 0x7000a0]
        pc = [0x6fb1c7, 0x6fb145, 0x6fb1ac, 0x6fb17d, 0x6fb161, 0x6faf3c, 0x6faf4d, 0x6faf59, 0x6fb3b2][R.ecx >>> 0]; continue; // 6faf35: jmp dword ptr [ecx*4 + 0x70007c]
      case 0x6faf3c:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x194) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6faf3c: mov bp, word ptr [esi + 0x194]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6faf43: sub bp, word ptr [esp + 0x14]
        pc = 0x6fb3c5; continue; // 6faf48: jmp 0x6fb3c5
      case 0x6faf4d:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6faf4d: mov bp, word ptr [esi + 0x130]
        pc = 0x6fb3ba; continue; // 6faf54: jmp 0x6fb3ba
      case 0x6faf59:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6faf59: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6faf5f: test al, al
        if (R.zf) { pc = 0x6faf6b; continue; } // 6faf61: je 0x6faf6b
        pc = 0x6faf63; continue;
      case 0x6faf63:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6faf63: cmp al, 0xb
        if (!R.zf) { pc = 0x6fb036; continue; } // 6faf65: jne 0x6fb036
        pc = 0x6faf6b; continue;
      case 0x6faf6b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6faf6b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6faf71: test ecx, ecx
        if (R.zf) { pc = 0x6faf7d; continue; } // 6faf73: je 0x6faf7d
        pc = 0x6faf75; continue;
      case 0x6faf75:
        R.push((R.esi >>> 0)); // 6faf75: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6faf76: call 0x6c38c0
        pc = 0x6faf7f; continue; // 6faf7b: jmp 0x6faf7f
      case 0x6faf7d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6faf7d: xor eax, eax
        pc = 0x6faf7f; continue;
      case 0x6faf7f:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6faf7f: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6faf84: test ax, ax
        if (R.zf) { pc = 0x6fb036; continue; } // 6faf87: je 0x6fb036
        pc = 0x6faf8d; continue;
      case 0x6faf8d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6faf8d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6faf93: test ecx, ecx
        if (R.zf) { pc = 0x6faf9f; continue; } // 6faf95: je 0x6faf9f
        pc = 0x6faf97; continue;
      case 0x6faf97:
        R.push((R.esi >>> 0)); // 6faf97: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6faf98: call 0x6c38f0
        pc = 0x6fafa1; continue; // 6faf9d: jmp 0x6fafa1
      case 0x6faf9f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6faf9f: xor eax, eax
        pc = 0x6fafa1; continue;
      case 0x6fafa1:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fafa1: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fafa6: test ax, ax
        if (R.zf) { pc = 0x6fb036; continue; } // 6fafa9: je 0x6fb036
        pc = 0x6fafaf; continue;
      case 0x6fafaf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fafaf: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fafb5: test ecx, ecx
        if (R.zf) { pc = 0x6fafc1; continue; } // 6fafb7: je 0x6fafc1
        pc = 0x6fafb9; continue;
      case 0x6fafb9:
        R.push((R.esi >>> 0)); // 6fafb9: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fafba: call 0x6c38c0
        pc = 0x6fafc3; continue; // 6fafbf: jmp 0x6fafc3
      case 0x6fafc1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fafc1: xor eax, eax
        pc = 0x6fafc3; continue;
      case 0x6fafc3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 6fafc3: test al, 0x38
        if (R.zf) { pc = 0x6fb036; continue; } // 6fafc5: je 0x6fb036
        pc = 0x6fafc7; continue;
      case 0x6fafc7:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fafc7: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fafcb: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6fafce: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 6fafd1: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6fafd2: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fafd5: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6fafd7: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6fafda: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fafdd: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6fafe3: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6fafe6: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6fafed: call 0x5b5270
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 6faff2: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6faff5: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6faff7: or eax, edx
        if (R.zf) { pc = 0x6fb036; continue; } // 6faff9: je 0x6fb036
        pc = 0x6faffb; continue;
      case 0x6faffb:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6faffb: mov eax, dword ptr [esi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb001: test eax, eax
        if (R.zf) { pc = 0x6fb0a3; continue; } // 6fb003: je 0x6fb0a3
        pc = 0x6fb009; continue;
      case 0x6fb009:
        R.push(0x0); // 6fb009: push 0
        R.push(0x0); // 6fb00b: push 0
        R.push(0x1); // 6fb00d: push 1
        R.push(0x0); // 6fb00f: push 0
        R.push((R.eax >>> 0)); // 6fb011: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6fb012: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fb017: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb01a: test eax, eax
        if (R.zf) { pc = 0x6fb0a3; continue; } // 6fb01c: je 0x6fb0a3
        pc = 0x6fb022; continue;
      case 0x6fb022:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb022: mov bp, word ptr [esi + 0x12a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb029: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x4b, 32)) | 0; // 6fb02e: add ebp, 0x4b
        pc = 0x6fb3c5; continue; // 6fb031: jmp 0x6fb3c5
      case 0x6fb036:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb036: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb03c: test al, al
        if (R.zf) { pc = 0x6fb048; continue; } // 6fb03e: je 0x6fb048
        pc = 0x6fb040; continue;
      case 0x6fb040:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb040: cmp al, 0xb
        if (!R.zf) { pc = 0x6fb0cb; continue; } // 6fb042: jne 0x6fb0cb
        pc = 0x6fb048; continue;
      case 0x6fb048:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb048: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb04e: test ecx, ecx
        if (R.zf) { pc = 0x6fb05a; continue; } // 6fb050: je 0x6fb05a
        pc = 0x6fb052; continue;
      case 0x6fb052:
        R.push((R.esi >>> 0)); // 6fb052: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb053: call 0x6c38c0
        pc = 0x6fb05c; continue; // 6fb058: jmp 0x6fb05c
      case 0x6fb05a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb05a: xor eax, eax
        pc = 0x6fb05c; continue;
      case 0x6fb05c:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb05c: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb061: test ax, ax
        if (R.zf) { pc = 0x6fb0cb; continue; } // 6fb064: je 0x6fb0cb
        pc = 0x6fb066; continue;
      case 0x6fb066:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb066: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb06c: test ecx, ecx
        if (R.zf) { pc = 0x6fb078; continue; } // 6fb06e: je 0x6fb078
        pc = 0x6fb070; continue;
      case 0x6fb070:
        R.push((R.esi >>> 0)); // 6fb070: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb071: call 0x6c38f0
        pc = 0x6fb07a; continue; // 6fb076: jmp 0x6fb07a
      case 0x6fb078:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb078: xor eax, eax
        pc = 0x6fb07a; continue;
      case 0x6fb07a:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb07a: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb07f: test ax, ax
        if (R.zf) { pc = 0x6fb0cb; continue; } // 6fb082: je 0x6fb0cb
        pc = 0x6fb084; continue;
      case 0x6fb084:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6fb084: mov eax, dword ptr [esi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb08a: test eax, eax
        if (R.zf) { pc = 0x6fb0b7; continue; } // 6fb08c: je 0x6fb0b7
        pc = 0x6fb08e; continue;
      case 0x6fb08e:
        R.push(0x0); // 6fb08e: push 0
        R.push(0x0); // 6fb090: push 0
        R.push(0x1); // 6fb092: push 1
        R.push(0x0); // 6fb094: push 0
        R.push((R.eax >>> 0)); // 6fb096: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6fb097: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fb09c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb09f: test eax, eax
        if (R.zf) { pc = 0x6fb0b7; continue; } // 6fb0a1: je 0x6fb0b7
        pc = 0x6fb0a3; continue;
      case 0x6fb0a3:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb0a3: mov bp, word ptr [esi + 0x12a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb0aa: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x3e, 32)) | 0; // 6fb0af: add ebp, 0x3e
        pc = 0x6fb3c5; continue; // 6fb0b2: jmp 0x6fb3c5
      case 0x6fb0b7:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb0b7: mov bp, word ptr [esi + 0x12a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb0be: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x2d, 32)) | 0; // 6fb0c3: add ebp, 0x2d
        pc = 0x6fb3c5; continue; // 6fb0c6: jmp 0x6fb3c5
      case 0x6fb0cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb0cb: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb0d1: test al, al
        if (R.zf) { pc = 0x6fb131; continue; } // 6fb0d3: je 0x6fb131
        pc = 0x6fb0d5; continue;
      case 0x6fb0d5:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb0d5: cmp al, 0xb
        if (R.zf) { pc = 0x6fb131; continue; } // 6fb0d7: je 0x6fb131
        pc = 0x6fb0d9; continue;
      case 0x6fb0d9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb0d9: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fb0dc: cmp cl, 1
        if (!R.zf) { pc = 0x6fb0e5; continue; } // 6fb0df: jne 0x6fb0e5
        pc = 0x6fb0e1; continue;
      case 0x6fb0e1:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fb0e1: cmp al, 3
        if (R.cL) { pc = 0x6fb0ed; continue; } // 6fb0e3: jl 0x6fb0ed
        pc = 0x6fb0e5; continue;
      case 0x6fb0e5:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fb0e5: test cl, cl
        if (!R.zf) { pc = 0x6fb10b; continue; } // 6fb0e7: jne 0x6fb10b
        pc = 0x6fb0e9; continue;
      case 0x6fb0e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fb0e9: cmp al, 8
        if (R.cLE) { pc = 0x6fb10b; continue; } // 6fb0eb: jle 0x6fb10b
        pc = 0x6fb0ed; continue;
      case 0x6fb0ed:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb0ed: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb0f3: test ecx, ecx
        if (R.zf) { pc = 0x6fb0ff; continue; } // 6fb0f5: je 0x6fb0ff
        pc = 0x6fb0f7; continue;
      case 0x6fb0f7:
        R.push((R.esi >>> 0)); // 6fb0f7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb0f8: call 0x6c38c0
        pc = 0x6fb101; continue; // 6fb0fd: jmp 0x6fb101
      case 0x6fb0ff:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb0ff: xor eax, eax
        pc = 0x6fb101; continue;
      case 0x6fb101:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb101: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb106: test ax, ax
        if (!R.zf) { pc = 0x6fb131; continue; } // 6fb109: jne 0x6fb131
        pc = 0x6fb10b; continue;
      case 0x6fb10b:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb10b: movsx ecx, word ptr [esp + 0x14]
        R.eax = (0x55555556) | 0; // 6fb110: mov eax, 0x55555556
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb115: mov bp, word ptr [esi + 0x12a]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fb11c: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6fb11e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fb120: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb123: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6fb125: mov eax, dword ptr [esp + 0x20]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6fb129: sub bp, dx
        pc = 0x6fb3c3; continue; // 6fb12c: jmp 0x6fb3c3
      case 0x6fb131:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x12a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb131: mov bp, word ptr [esi + 0x12a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb138: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x19, 32)) | 0; // 6fb13d: add ebp, 0x19
        pc = 0x6fb3c5; continue; // 6fb140: jmp 0x6fb3c5
      case 0x6fb145:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb145: movsx ecx, word ptr [esp + 0x14]
        R.eax = (0x66666667) | 0; // 6fb14a: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fb14f: mov byte ptr [esp + 0x13], 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fb154: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fb156: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6fb158: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6fb15a: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fb15d: add edx, ecx
        pc = 0x6fb197; continue; // 6fb15f: jmp 0x6fb197
      case 0x6fb161:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x156) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb161: mov bp, word ptr [esi + 0x156]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fb168: mov byte ptr [esp + 0x13], 1
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb16d: sub bp, word ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x12c, 32)) | 0; // 6fb172: add ebp, 0x12c
        pc = 0x6fb3c5; continue; // 6fb178: jmp 0x6fb3c5
      case 0x6fb17d:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb17d: movsx ecx, word ptr [esp + 0x14]
        R.eax = (0x66666667) | 0; // 6fb182: mov eax, 0x66666667
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fb187: mov byte ptr [esp + 0x13], 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fb18c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fb18e: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6fb190: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fb192: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb195: add edx, eax
        pc = 0x6fb197; continue;
      case 0x6fb197:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x182) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb197: mov bp, word ptr [esi + 0x182]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6fb19e: sub bp, dx
        R.ebp = (R.add((R.ebp >>> 0), 0x12c, 32)) | 0; // 6fb1a1: add ebp, 0x12c
        pc = 0x6fb3c5; continue; // 6fb1a7: jmp 0x6fb3c5
      case 0x6fb1ac:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fb1ac: mov ecx, dword ptr [esp + 0x14]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0x186) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb1b0: mov bp, word ptr [esi + 0x186]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fb1b7: mov byte ptr [esp + 0x13], 1
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 6fb1bc: lea edx, [ecx + ecx]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6fb1bf: sub bp, dx
        pc = 0x6fb3c5; continue; // 6fb1c2: jmp 0x6fb3c5
      case 0x6fb1c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb1c7: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb1cd: test al, al
        if (R.zf) { pc = 0x6fb1d9; continue; } // 6fb1cf: je 0x6fb1d9
        pc = 0x6fb1d1; continue;
      case 0x6fb1d1:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb1d1: cmp al, 0xb
        if (!R.zf) { pc = 0x6fb2a5; continue; } // 6fb1d3: jne 0x6fb2a5
        pc = 0x6fb1d9; continue;
      case 0x6fb1d9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb1d9: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb1df: test ecx, ecx
        if (R.zf) { pc = 0x6fb1eb; continue; } // 6fb1e1: je 0x6fb1eb
        pc = 0x6fb1e3; continue;
      case 0x6fb1e3:
        R.push((R.esi >>> 0)); // 6fb1e3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb1e4: call 0x6c38c0
        pc = 0x6fb1ed; continue; // 6fb1e9: jmp 0x6fb1ed
      case 0x6fb1eb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb1eb: xor eax, eax
        pc = 0x6fb1ed; continue;
      case 0x6fb1ed:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb1ed: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb1f2: test ax, ax
        if (R.zf) { pc = 0x6fb2a5; continue; } // 6fb1f5: je 0x6fb2a5
        pc = 0x6fb1fb; continue;
      case 0x6fb1fb:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb1fb: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb201: test ecx, ecx
        if (R.zf) { pc = 0x6fb20d; continue; } // 6fb203: je 0x6fb20d
        pc = 0x6fb205; continue;
      case 0x6fb205:
        R.push((R.esi >>> 0)); // 6fb205: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb206: call 0x6c38f0
        pc = 0x6fb20f; continue; // 6fb20b: jmp 0x6fb20f
      case 0x6fb20d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb20d: xor eax, eax
        pc = 0x6fb20f; continue;
      case 0x6fb20f:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb20f: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb214: test ax, ax
        if (R.zf) { pc = 0x6fb2a5; continue; } // 6fb217: je 0x6fb2a5
        pc = 0x6fb21d; continue;
      case 0x6fb21d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb21d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb223: test ecx, ecx
        if (R.zf) { pc = 0x6fb22f; continue; } // 6fb225: je 0x6fb22f
        pc = 0x6fb227; continue;
      case 0x6fb227:
        R.push((R.esi >>> 0)); // 6fb227: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb228: call 0x6c38c0
        pc = 0x6fb231; continue; // 6fb22d: jmp 0x6fb231
      case 0x6fb22f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb22f: xor eax, eax
        pc = 0x6fb231; continue;
      case 0x6fb231:
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 6fb231: test al, 0x38
        if (R.zf) { pc = 0x6fb2a5; continue; } // 6fb233: je 0x6fb2a5
        pc = 0x6fb235; continue;
      case 0x6fb235:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb235: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 6fb238: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb239: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6fb23d: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6fb240: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb243: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6fb245: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6fb248: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb24b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6fb251: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 6fb254: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6fb25b: call 0x5b5270
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 6fb260: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb263: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 6fb265: or eax, edx
        if (R.zf) { pc = 0x6fb2a5; continue; } // 6fb267: je 0x6fb2a5
        pc = 0x6fb269; continue;
      case 0x6fb269:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6fb269: mov eax, dword ptr [esi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb26f: test eax, eax
        if (R.zf) { pc = 0x6fb312; continue; } // 6fb271: je 0x6fb312
        pc = 0x6fb277; continue;
      case 0x6fb277:
        R.push(0x0); // 6fb277: push 0
        R.push(0x0); // 6fb279: push 0
        R.push(0x1); // 6fb27b: push 1
        R.push(0x0); // 6fb27d: push 0
        R.push((R.eax >>> 0)); // 6fb27f: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6fb280: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fb285: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb288: test eax, eax
        if (R.zf) { pc = 0x6fb312; continue; } // 6fb28a: je 0x6fb312
        pc = 0x6fb290; continue;
      case 0x6fb290:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb290: mov bp, word ptr [esi + ebp*2 + 0x11a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb298: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x4b, 32)) | 0; // 6fb29d: add ebp, 0x4b
        pc = 0x6fb3c5; continue; // 6fb2a0: jmp 0x6fb3c5
      case 0x6fb2a5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb2a5: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb2ab: test al, al
        if (R.zf) { pc = 0x6fb2b7; continue; } // 6fb2ad: je 0x6fb2b7
        pc = 0x6fb2af; continue;
      case 0x6fb2af:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb2af: cmp al, 0xb
        if (!R.zf) { pc = 0x6fb33c; continue; } // 6fb2b1: jne 0x6fb33c
        pc = 0x6fb2b7; continue;
      case 0x6fb2b7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb2b7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb2bd: test ecx, ecx
        if (R.zf) { pc = 0x6fb2c9; continue; } // 6fb2bf: je 0x6fb2c9
        pc = 0x6fb2c1; continue;
      case 0x6fb2c1:
        R.push((R.esi >>> 0)); // 6fb2c1: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb2c2: call 0x6c38c0
        pc = 0x6fb2cb; continue; // 6fb2c7: jmp 0x6fb2cb
      case 0x6fb2c9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb2c9: xor eax, eax
        pc = 0x6fb2cb; continue;
      case 0x6fb2cb:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb2cb: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb2d0: test ax, ax
        if (R.zf) { pc = 0x6fb33c; continue; } // 6fb2d3: je 0x6fb33c
        pc = 0x6fb2d5; continue;
      case 0x6fb2d5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb2d5: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb2db: test ecx, ecx
        if (R.zf) { pc = 0x6fb2e7; continue; } // 6fb2dd: je 0x6fb2e7
        pc = 0x6fb2df; continue;
      case 0x6fb2df:
        R.push((R.esi >>> 0)); // 6fb2df: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb2e0: call 0x6c38f0
        pc = 0x6fb2e9; continue; // 6fb2e5: jmp 0x6fb2e9
      case 0x6fb2e7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb2e7: xor eax, eax
        pc = 0x6fb2e9; continue;
      case 0x6fb2e9:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb2e9: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb2ee: test ax, ax
        if (R.zf) { pc = 0x6fb33c; continue; } // 6fb2f1: je 0x6fb33c
        pc = 0x6fb2f3; continue;
      case 0x6fb2f3:
        R.eax = (R.m.u32(((R.esi + 0xf9) | 0) >>> 0)) | 0; // 6fb2f3: mov eax, dword ptr [esi + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb2f9: test eax, eax
        if (R.zf) { pc = 0x6fb327; continue; } // 6fb2fb: je 0x6fb327
        pc = 0x6fb2fd; continue;
      case 0x6fb2fd:
        R.push(0x0); // 6fb2fd: push 0
        R.push(0x0); // 6fb2ff: push 0
        R.push(0x1); // 6fb301: push 1
        R.push(0x0); // 6fb303: push 0
        R.push((R.eax >>> 0)); // 6fb305: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6fb306: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fb30b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb30e: test eax, eax
        if (R.zf) { pc = 0x6fb327; continue; } // 6fb310: je 0x6fb327
        pc = 0x6fb312; continue;
      case 0x6fb312:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb312: mov bp, word ptr [esi + ebp*2 + 0x11a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb31a: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x3e, 32)) | 0; // 6fb31f: add ebp, 0x3e
        pc = 0x6fb3c5; continue; // 6fb322: jmp 0x6fb3c5
      case 0x6fb327:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb327: mov bp, word ptr [esi + ebp*2 + 0x11a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb32f: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x2d, 32)) | 0; // 6fb334: add ebp, 0x2d
        pc = 0x6fb3c5; continue; // 6fb337: jmp 0x6fb3c5
      case 0x6fb33c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb33c: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb342: test al, al
        if (R.zf) { pc = 0x6fb3a0; continue; } // 6fb344: je 0x6fb3a0
        pc = 0x6fb346; continue;
      case 0x6fb346:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb346: cmp al, 0xb
        if (R.zf) { pc = 0x6fb3a0; continue; } // 6fb348: je 0x6fb3a0
        pc = 0x6fb34a; continue;
      case 0x6fb34a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb34a: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fb34d: cmp cl, 1
        if (!R.zf) { pc = 0x6fb356; continue; } // 6fb350: jne 0x6fb356
        pc = 0x6fb352; continue;
      case 0x6fb352:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fb352: cmp al, 3
        if (R.cL) { pc = 0x6fb35e; continue; } // 6fb354: jl 0x6fb35e
        pc = 0x6fb356; continue;
      case 0x6fb356:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fb356: test cl, cl
        if (!R.zf) { pc = 0x6fb37c; continue; } // 6fb358: jne 0x6fb37c
        pc = 0x6fb35a; continue;
      case 0x6fb35a:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fb35a: cmp al, 8
        if (R.cLE) { pc = 0x6fb37c; continue; } // 6fb35c: jle 0x6fb37c
        pc = 0x6fb35e; continue;
      case 0x6fb35e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb35e: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb364: test ecx, ecx
        if (R.zf) { pc = 0x6fb370; continue; } // 6fb366: je 0x6fb370
        pc = 0x6fb368; continue;
      case 0x6fb368:
        R.push((R.esi >>> 0)); // 6fb368: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fb369: call 0x6c38c0
        pc = 0x6fb372; continue; // 6fb36e: jmp 0x6fb372
      case 0x6fb370:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fb370: xor eax, eax
        pc = 0x6fb372; continue;
      case 0x6fb372:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fb372: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fb377: test ax, ax
        if (!R.zf) { pc = 0x6fb3a0; continue; } // 6fb37a: jne 0x6fb3a0
        pc = 0x6fb37c; continue;
      case 0x6fb37c:
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb37c: movsx ecx, word ptr [esp + 0x14]
        R.eax = (0x55555556) | 0; // 6fb381: mov eax, 0x55555556
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb386: mov bp, word ptr [esi + ebp*2 + 0x11a]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fb38e: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 6fb390: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fb392: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb395: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6fb397: mov eax, dword ptr [esp + 0x20]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6fb39b: sub bp, dx
        pc = 0x6fb3c3; continue; // 6fb39e: jmp 0x6fb3c3
      case 0x6fb3a0:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb3a0: mov bp, word ptr [esi + ebp*2 + 0x11a]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb3a8: sub bp, word ptr [esp + 0x20]
        R.ebp = (R.add((R.ebp >>> 0), 0x19, 32)) | 0; // 6fb3ad: add ebp, 0x19
        pc = 0x6fb3c5; continue; // 6fb3b0: jmp 0x6fb3c5
      case 0x6fb3b2:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + R.ebp * 2 + 0x11a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb3b2: mov bp, word ptr [esi + ebp*2 + 0x11a]
        pc = 0x6fb3ba; continue;
      case 0x6fb3ba:
        R.ebp = ((R.ebp & 0xffff0000) | (((R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb3ba: sub bp, word ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fb3bf: mov eax, dword ptr [esp + 0x14]
        pc = 0x6fb3c3; continue;
      case 0x6fb3c3:
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb3c3: sub ebp, eax
        pc = 0x6fb3c5; continue;
      case 0x6fb3c5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb3c5: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x5, 8); // 6fb3cb: cmp byte ptr [ecx + 0x8ea9], 5
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb3d2: jne 0x6fb48f
        pc = 0x6fb3d8; continue;
      case 0x6fb3d8:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fb3d8: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.1); R.fpop(); // 6fb3dc: fcomp qword ptr [0x96d700]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fb3e2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fb3e4: test ah, 0x41
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb3e7: jne 0x6fb48f
        pc = 0x6fb3ed; continue;
      case 0x6fb3ed:
        R.eax = (((R.m.u8(((R.ecx + 0x4756) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb3ed: movsx eax, byte ptr [ecx + 0x4756]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fb3f4: dec eax
        R.sub((R.eax >>> 0), 0x3, 32); // 6fb3f5: cmp eax, 3
        if (!R.cBE) { pc = 0x6fb48f; continue; } // 6fb3f8: ja 0x6fb48f
        pc = 0x6fb3fe; continue;
      case 0x6fb3fe:
        pc = [0x6fb405, 0x6fb426, 0x6fb447, 0x6fb468][R.eax >>> 0]; continue; // 6fb3fe: jmp dword ptr [eax*4 + 0x7000fc]
      case 0x6fb405:
        R.push(0x7); // 6fb405: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb407: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb40c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb40f: test eax, eax
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb411: jne 0x6fb48f
        pc = 0x6fb413; continue;
      case 0x6fb413:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fb413: movsx ecx, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6fb416: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6fb41a: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.95; // 6fb41e: fmul qword ptr [0x9689d0]
        pc = 0x6fb487; continue; // 6fb424: jmp 0x6fb487
      case 0x6fb426:
        R.push(0x5); // 6fb426: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb428: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb42d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb430: test eax, eax
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb432: jne 0x6fb48f
        pc = 0x6fb434; continue;
      case 0x6fb434:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fb434: movsx edx, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6fb437: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6fb43b: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.925; // 6fb43f: fmul qword ptr [0x96af30]
        pc = 0x6fb487; continue; // 6fb445: jmp 0x6fb487
      case 0x6fb447:
        R.push(0x3); // 6fb447: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb449: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb44e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb451: test eax, eax
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb453: jne 0x6fb48f
        pc = 0x6fb455; continue;
      case 0x6fb455:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fb455: movsx eax, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6fb458: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6fb45c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.9; // 6fb460: fmul qword ptr [0x9689d8]
        pc = 0x6fb487; continue; // 6fb466: jmp 0x6fb487
      case 0x6fb468:
        R.push(0x3); // 6fb468: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb46a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb46f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb472: test eax, eax
        if (!R.zf) { pc = 0x6fb48f; continue; } // 6fb474: jne 0x6fb48f
        pc = 0x6fb476; continue;
      case 0x6fb476:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fb476: movsx ecx, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6fb479: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6fb47d: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 0.875; // 6fb481: fmul qword ptr [0x96a678]
        pc = 0x6fb487; continue;
      case 0x6fb487:
        R.ftol(); // 6fb487: call 0x945640
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 6fb48c: imul ebp, eax
        pc = 0x6fb48f; continue;
      case 0x6fb48f:
        R.edx = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb48f: movsx edx, word ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6fb494: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb495: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fb49a: mov bx, word ptr [esi + 0x19c]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6fb4a1: sub bx, ax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fb4a4: movsx eax, bp
        R.push((R.eax >>> 0)); // 6fb4a7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb4a8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb4ad: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fb4b3: add ebx, eax
        R.ebx = ((R.ebx & 0xffff0000) | (((R.add(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x29) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 6fb4b5: add bx, word ptr [esi + 0x29]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fb4b9: add esp, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb4bc: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fb4c2: cmp al, 4
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 6fb4c4: mov dword ptr [esp + 0x44], ebx
        if (R.zf) { pc = 0x6fb4fd; continue; } // 6fb4c8: je 0x6fb4fd
        pc = 0x6fb4ca; continue;
      case 0x6fb4ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb4ca: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb4ce: test al, al
        if (!R.zf) { pc = 0x6fb4fd; continue; } // 6fb4d0: jne 0x6fb4fd
        pc = 0x6fb4d2; continue;
      case 0x6fb4d2:
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 6fb4d2: lea edx, [esp + 0x58]
        R.push(0x0); // 6fb4d6: push 0
        R.push((R.edx >>> 0)); // 6fb4d8: push edx
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 6fb4d9: lea eax, [esp + 0x30]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 6fb4dd: lea edx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 6fb4e1: push eax
        R.push((R.edx >>> 0)); // 6fb4e2: push edx
        R.eax = (((R.esp + 0x5f) | 0)) | 0; // 6fb4e3: lea eax, [esp + 0x5f]
        R.edx = (((R.esp + 0x4a) | 0)) | 0; // 6fb4e7: lea edx, [esp + 0x4a]
        R.push((R.eax >>> 0)); // 6fb4eb: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb4ec: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fb4ef: push edx
        R.push(0x6c); // 6fb4f0: push 0x6c
        R.push((R.eax >>> 0)); // 6fb4f2: push eax
        R.push((R.esi >>> 0)); // 6fb4f3: push esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 6fb4f4: call 0x6c87e0
        R.ebp = ((R.eax >>> 0)) | 0; // 6fb4f9: mov ebp, eax
        pc = 0x6fb4ff; continue; // 6fb4fb: jmp 0x6fb4ff
      case 0x6fb4fd:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6fb4fd: xor ebp, ebp
        pc = 0x6fb4ff; continue;
      case 0x6fb4ff:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6fb4ff: movsx cx, byte ptr [esp + 0x28]
        R.push(0x0); // 6fb505: push 0
        R.push((R.ecx >>> 0)); // 6fb507: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb508: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 6fb50e: push ebp
        R.push(0x6c); // 6fb50f: push 0x6c
        R.push((R.esi >>> 0)); // 6fb511: push esi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 6fb512: call 0x6cfe10
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6fb517: test ebp, ebp
        if (R.zf) { pc = 0x6fc98b; continue; } // 6fb519: je 0x6fc98b
        pc = 0x6fb51f; continue;
      case 0x6fb51f:
        R.edx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb51f: movsx edx, word ptr [esi + 0x19c]
        R.eax = (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb526: movsx eax, word ptr [esp + 0x40]
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 6fb52b: add edx, 0xc8
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6fb531: cmp eax, edx
        if (R.cL) { pc = 0x6fc98b; continue; } // 6fb533: jl 0x6fc98b
        pc = 0x6fb539; continue;
      case 0x6fb539:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 6fb539: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 6fb53d: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 6fb541: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6fb542: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 6fb546: lea eax, [esp + 0x54]
        R.push((R.edx >>> 0)); // 6fb54a: push edx
        R.push((R.eax >>> 0)); // 6fb54b: push eax
        R.push(0x6c); // 6fb54c: push 0x6c
        R.push((R.ecx >>> 0)); // 6fb54e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb54f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6fb555: push esi
        R.push((R.ebp >>> 0)); // 6fb556: push ebp
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 6fb557: call 0x6cfc60
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fb55c: mov byte ptr [esp + 0x30], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb560: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb566: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb56c: test al, al
        if (R.zf) { pc = 0x6fb612; continue; } // 6fb56e: je 0x6fb612
        pc = 0x6fb574; continue;
      case 0x6fb574:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb574: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb577: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb579: mov al, byte ptr [ebp + 0x102]
        if (!R.zf) { pc = 0x6fb5a1; continue; } // 6fb57f: jne 0x6fb5a1
        pc = 0x6fb581; continue;
      case 0x6fb581:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fb581: cmp al, 2
        if (R.cL) { pc = 0x6fb612; continue; } // 6fb583: jl 0x6fb612
        pc = 0x6fb589; continue;
      case 0x6fb589:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fb589: cmp al, 6
        if (!R.cLE) { pc = 0x6fb612; continue; } // 6fb58b: jg 0x6fb612
        pc = 0x6fb591; continue;
      case 0x6fb591:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb591: mov al, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fb597: cmp al, 0xa
        if (R.cL) { pc = 0x6fb612; continue; } // 6fb599: jl 0x6fb612
        pc = 0x6fb59b; continue;
      case 0x6fb59b:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb59b: cmp al, 0xb
        if (R.cLE) { pc = 0x6fb5b7; continue; } // 6fb59d: jle 0x6fb5b7
        pc = 0x6fb59f; continue;
      case 0x6fb59f:
        pc = 0x6fb612; continue; // 6fb59f: jmp 0x6fb612
      case 0x6fb5a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fb5a1: cmp al, 2
        if (R.cL) { pc = 0x6fb612; continue; } // 6fb5a3: jl 0x6fb612
        pc = 0x6fb5a5; continue;
      case 0x6fb5a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fb5a5: cmp al, 6
        if (!R.cLE) { pc = 0x6fb612; continue; } // 6fb5a7: jg 0x6fb612
        pc = 0x6fb5a9; continue;
      case 0x6fb5a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb5a9: mov al, byte ptr [ebp + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb5af: test al, al
        if (R.cL) { pc = 0x6fb612; continue; } // 6fb5b1: jl 0x6fb612
        pc = 0x6fb5b3; continue;
      case 0x6fb5b3:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fb5b3: cmp al, 1
        if (!R.cLE) { pc = 0x6fb612; continue; } // 6fb5b5: jg 0x6fb612
        pc = 0x6fb5b7; continue;
      case 0x6fb5b7:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6fb5b7: mov edx, dword ptr [esp + 0x28]
        R.push((R.edx >>> 0)); // 6fb5bb: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6fb5bc: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb5c1: test al, al
        if (!R.zf) { pc = 0x6fb5df; continue; } // 6fb5c3: jne 0x6fb5df
        pc = 0x6fb5c5; continue;
      case 0x6fb5c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb5c5: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb5c9: test al, al
        if (!R.zf) { pc = 0x6fb5df; continue; } // 6fb5cb: jne 0x6fb5df
        pc = 0x6fb5cd; continue;
      case 0x6fb5cd:
        R.eax = (((R.m.u16(((R.ebp + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fb5cd: movsx eax, word ptr [ebp + 0x31]
        R.push((R.eax >>> 0)); // 6fb5d1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb5d2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb5d7: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6fb5da: cmp eax, -0xa
        if (!R.cL) { pc = 0x6fb612; continue; } // 6fb5dd: jge 0x6fb612
        pc = 0x6fb5df; continue;
      case 0x6fb5df:
        R.push(0x3); // 6fb5df: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb5e1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb5e6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb5e9: test eax, eax
        if (R.zf) { pc = 0x6fb612; continue; } // 6fb5eb: je 0x6fb612
        pc = 0x6fb5ed; continue;
      case 0x6fb5ed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb5ed: mov cl, byte ptr [ebp + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb5f0: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb5f3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb5f9: push 0
        R.push(0xffffffff); // 6fb5fb: push -1
        R.push(0xffffffff); // 6fb5fd: push -1
        R.push((R.ecx >>> 0)); // 6fb5ff: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fb600: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6fb606: push edx
        R.push((R.eax >>> 0)); // 6fb607: push eax
        R.push(0x2168); // 6fb608: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fb60d: call 0x6d6f70
        pc = 0x6fb612; continue;
      case 0x6fb612:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb612: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb616: test al, al
        if (R.zf) { pc = 0x6fc092; continue; } // 6fb618: je 0x6fc092
        pc = 0x6fb61e; continue;
      case 0x6fb61e:
        R.push(0xa); // 6fb61e: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb620: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6fb625: mov ecx, dword ptr [esp + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb629: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb62c: test eax, eax
        if (!R.zf) { pc = 0x6fb66c; continue; } // 6fb62e: jne 0x6fb66c
        pc = 0x6fb630; continue;
      case 0x6fb630:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fb630: test cl, cl
        if (!R.zf) { pc = 0x6fb66c; continue; } // 6fb632: jne 0x6fb66c
        pc = 0x6fb634; continue;
      case 0x6fb634:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6fb634: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6fb638: mov ecx, dword ptr [esp + 0x50]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb63c: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 6fb642: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb643: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6fb649: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 6fb64a: mov ecx, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 6fb64e: push edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6fb64f: movsx dx, byte ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 6fb655: push eax
        R.push((R.ecx >>> 0)); // 6fb656: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb657: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb65d: push 0
        R.push((R.esi >>> 0)); // 6fb65f: push esi
        R.push((R.ebp >>> 0)); // 6fb660: push ebp
        R.push((R.edx >>> 0)); // 6fb661: push edx
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6fb662: call 0x6bb9a0
        pc = 0x6fc0e5; continue; // 6fb667: jmp 0x6fc0e5
      case 0x6fb66c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb66c: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fb670: test al, al
        if (R.zf) { pc = 0x6fc096; continue; } // 6fb672: je 0x6fc096
        pc = 0x6fb678; continue;
      case 0x6fb678:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6fb678: mov eax, dword ptr [esp + 0x34]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 6fb67c: lea edx, [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6fb680: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6fb681: mov eax, dword ptr [esp + 0x4c]
        R.push((R.edx >>> 0)); // 6fb685: push edx
        R.push((R.ecx >>> 0)); // 6fb686: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6fb687: mov ecx, dword ptr [esp + 0x5c]
        R.push((R.eax >>> 0)); // 6fb68b: push eax
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 6fb68c: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 6fb690: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb691: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fb697: push edx
        R.push((R.esi >>> 0)); // 6fb698: push esi
        R.push((R.ebp >>> 0)); // 6fb699: push ebp
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 6fb69a: call 0x6cfcd0
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb69f: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fb6a4: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6fb6a5: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6fb832; continue; } // 6fb6a8: ja 0x6fb832
        pc = 0x6fb6ae; continue;
      case 0x6fb6ae:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fb6ae: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_70013c_1u, 0x70013c, 1, ((R.eax + 0x70013c) | 0))) & 0xff) << 0)) | 0; // 6fb6b0: mov cl, byte ptr [eax + 0x70013c]
        pc = [0x6fb7b2, 0x6fb812, 0x6fb749, 0x6fb7d2, 0x6fb76c, 0x6fb78f, 0x6fb6e0, 0x6fb703, 0x6fb726, 0x6fb6bd, 0x6fb7f2, 0x6fb832][R.ecx >>> 0]; continue; // 6fb6b6: jmp dword ptr [ecx*4 + 0x70010c]
      case 0x6fb6bd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6bd: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6c0: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb6c3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb6c9: push 0
        R.push((R.edx >>> 0)); // 6fb6cb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6cc: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb6cf: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6d0: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb6d3: push edx
        R.push((R.ecx >>> 0)); // 6fb6d4: push ecx
        R.push((R.eax >>> 0)); // 6fb6d5: push eax
        R.push(0x1fea); // 6fb6d6: push 0x1fea
        pc = 0x6fb850; continue; // 6fb6db: jmp 0x6fb850
      case 0x6fb6e0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6e0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6e3: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb6e6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb6ec: push 0
        R.push((R.edx >>> 0)); // 6fb6ee: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6ef: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb6f2: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb6f3: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb6f6: push edx
        R.push((R.ecx >>> 0)); // 6fb6f7: push ecx
        R.push((R.eax >>> 0)); // 6fb6f8: push eax
        R.push(0x1feb); // 6fb6f9: push 0x1feb
        pc = 0x6fb850; continue; // 6fb6fe: jmp 0x6fb850
      case 0x6fb703:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb703: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb706: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb709: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb70f: push 0
        R.push((R.edx >>> 0)); // 6fb711: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb712: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb715: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb716: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb719: push edx
        R.push((R.ecx >>> 0)); // 6fb71a: push ecx
        R.push((R.eax >>> 0)); // 6fb71b: push eax
        R.push(0x1fec); // 6fb71c: push 0x1fec
        pc = 0x6fb850; continue; // 6fb721: jmp 0x6fb850
      case 0x6fb726:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb726: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb729: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb72c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb732: push 0
        R.push((R.edx >>> 0)); // 6fb734: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb735: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb738: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb739: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb73c: push edx
        R.push((R.ecx >>> 0)); // 6fb73d: push ecx
        R.push((R.eax >>> 0)); // 6fb73e: push eax
        R.push(0x1fed); // 6fb73f: push 0x1fed
        pc = 0x6fb850; continue; // 6fb744: jmp 0x6fb850
      case 0x6fb749:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb749: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb74c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb74f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb755: push 0
        R.push((R.edx >>> 0)); // 6fb757: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb758: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb75b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb75c: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb75f: push edx
        R.push((R.ecx >>> 0)); // 6fb760: push ecx
        R.push((R.eax >>> 0)); // 6fb761: push eax
        R.push(0x1fee); // 6fb762: push 0x1fee
        pc = 0x6fb850; continue; // 6fb767: jmp 0x6fb850
      case 0x6fb76c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb76c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb76f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb772: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb778: push 0
        R.push((R.edx >>> 0)); // 6fb77a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb77b: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb77e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb77f: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb782: push edx
        R.push((R.ecx >>> 0)); // 6fb783: push ecx
        R.push((R.eax >>> 0)); // 6fb784: push eax
        R.push(0x1ff2); // 6fb785: push 0x1ff2
        pc = 0x6fb850; continue; // 6fb78a: jmp 0x6fb850
      case 0x6fb78f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb78f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb792: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb795: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb79b: push 0
        R.push((R.edx >>> 0)); // 6fb79d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb79e: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb7a1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7a2: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb7a5: push edx
        R.push((R.ecx >>> 0)); // 6fb7a6: push ecx
        R.push((R.eax >>> 0)); // 6fb7a7: push eax
        R.push(0x1fef); // 6fb7a8: push 0x1fef
        pc = 0x6fb850; continue; // 6fb7ad: jmp 0x6fb850
      case 0x6fb7b2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7b2: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7b5: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb7b8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb7be: push 0
        R.push((R.edx >>> 0)); // 6fb7c0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7c1: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb7c4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7c5: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb7c8: push edx
        R.push((R.ecx >>> 0)); // 6fb7c9: push ecx
        R.push((R.eax >>> 0)); // 6fb7ca: push eax
        R.push(0x1ff1); // 6fb7cb: push 0x1ff1
        pc = 0x6fb850; continue; // 6fb7d0: jmp 0x6fb850
      case 0x6fb7d2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7d2: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7d5: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb7d8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb7de: push 0
        R.push((R.edx >>> 0)); // 6fb7e0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7e1: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb7e4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7e5: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb7e8: push edx
        R.push((R.ecx >>> 0)); // 6fb7e9: push ecx
        R.push((R.eax >>> 0)); // 6fb7ea: push eax
        R.push(0x1ff0); // 6fb7eb: push 0x1ff0
        pc = 0x6fb850; continue; // 6fb7f0: jmp 0x6fb850
      case 0x6fb7f2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7f2: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb7f5: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb7f8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb7fe: push 0
        R.push((R.edx >>> 0)); // 6fb800: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb801: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb804: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb805: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb808: push edx
        R.push((R.ecx >>> 0)); // 6fb809: push ecx
        R.push((R.eax >>> 0)); // 6fb80a: push eax
        R.push(0x1ff3); // 6fb80b: push 0x1ff3
        pc = 0x6fb850; continue; // 6fb810: jmp 0x6fb850
      case 0x6fb812:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb812: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb815: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb818: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb81e: push 0
        R.push((R.edx >>> 0)); // 6fb820: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb821: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb824: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb825: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb828: push edx
        R.push((R.ecx >>> 0)); // 6fb829: push ecx
        R.push((R.eax >>> 0)); // 6fb82a: push eax
        R.push(0x1ff4); // 6fb82b: push 0x1ff4
        pc = 0x6fb850; continue; // 6fb830: jmp 0x6fb850
      case 0x6fb832:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb832: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb835: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb838: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fb83e: push 0
        R.push((R.edx >>> 0)); // 6fb840: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb841: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fb844: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb845: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fb848: push edx
        R.push((R.ecx >>> 0)); // 6fb849: push ecx
        R.push((R.eax >>> 0)); // 6fb84a: push eax
        R.push(0x1fe9); // 6fb84b: push 0x1fe9
        pc = 0x6fb850; continue;
      case 0x6fb850:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fb850: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fb856: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb85b: movsx eax, byte ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6fb860: add eax, -2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 6fb863: mov dword ptr [esp + 0x14], 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 6fb86b: cmp eax, 3
        if (!R.cBE) { pc = 0x6fb89f; continue; } // 6fb86e: ja 0x6fb89f
        pc = 0x6fb870; continue;
      case 0x6fb870:
        pc = [0x6fb88b, 0x6fb881, 0x6fb895, 0x6fb877][R.eax >>> 0]; continue; // 6fb870: jmp dword ptr [eax*4 + 0x70016c]
      case 0x6fb877:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1ff6); // 6fb877: mov dword ptr [esp + 0x14], 0x1ff6
        pc = 0x6fb8bd; continue; // 6fb87f: jmp 0x6fb8bd
      case 0x6fb881:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1ff7); // 6fb881: mov dword ptr [esp + 0x14], 0x1ff7
        pc = 0x6fb8bd; continue; // 6fb889: jmp 0x6fb8bd
      case 0x6fb88b:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1ff9); // 6fb88b: mov dword ptr [esp + 0x14], 0x1ff9
        pc = 0x6fb8bd; continue; // 6fb893: jmp 0x6fb8bd
      case 0x6fb895:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1ff8); // 6fb895: mov dword ptr [esp + 0x14], 0x1ff8
        pc = 0x6fb8bd; continue; // 6fb89d: jmp 0x6fb8bd
      case 0x6fb89f:
        R.push(0x7); // 6fb89f: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb8a1: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb8a6: movsx edx, byte ptr [esp + 0x4c]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6fb8ab: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb8ae: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6fb8b1: cmp edx, eax
        if (R.cLE) { pc = 0x6fb8bd; continue; } // 6fb8b3: jle 0x6fb8bd
        pc = 0x6fb8b5; continue;
      case 0x6fb8b5:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x210a); // 6fb8b5: mov dword ptr [esp + 0x14], 0x210a
        pc = 0x6fb8bd; continue;
      case 0x6fb8bd:
        R.eax = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6fb8bd: mov eax, dword ptr [ebp + 0x6d]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6fb8c0: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6fb8c6: push 0x40d00000
        R.push(0x2); // 6fb8cb: push 2
        R.push(0xb); // 6fb8cd: push 0xb
        R.push((R.eax >>> 0)); // 6fb8cf: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6fb8d0: call 0x7c1e30
        R.ftol(); // 6fb8d5: call 0x945640
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6fb8da: mov bl, al
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fb8dc: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb8e2: test eax, eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fb8e4: mov byte ptr [esp + 0x13], bl
        if (R.zf) { pc = 0x6fba46; continue; } // 6fb8e8: je 0x6fba46
        pc = 0x6fb8ee; continue;
      case 0x6fb8ee:
        R.ecx = (R.m.u32(((R.eax + 0x478e) | 0) >>> 0)) | 0; // 6fb8ee: mov ecx, dword ptr [eax + 0x478e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fb8f4: test ecx, ecx
        if (R.zf) { pc = 0x6fba46; continue; } // 6fb8f6: je 0x6fba46
        pc = 0x6fb8fc; continue;
      case 0x6fb8fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb8fc: mov al, byte ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fb900: cmp al, 5
        if (R.zf) { pc = 0x6fb90c; continue; } // 6fb902: je 0x6fb90c
        pc = 0x6fb904; continue;
      case 0x6fb904:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fb904: cmp al, 4
        if (!R.zf) { pc = 0x6fba46; continue; } // 6fb906: jne 0x6fba46
        pc = 0x6fb90c; continue;
      case 0x6fb90c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb90c: mov al, byte ptr [esp + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fb910: cmp al, 0xa
        if (R.zf) { pc = 0x6fb920; continue; } // 6fb912: je 0x6fb920
        pc = 0x6fb914; continue;
      case 0x6fb914:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fb914: cmp al, 5
        if (R.zf) { pc = 0x6fb920; continue; } // 6fb916: je 0x6fb920
        pc = 0x6fb918; continue;
      case 0x6fb918:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fb918: cmp al, 0xb
        if (!R.zf) { pc = 0x6fba46; continue; } // 6fb91a: jne 0x6fba46
        pc = 0x6fb920; continue;
      case 0x6fb920:
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6fb920: mov eax, dword ptr [ebp + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb923: test eax, eax
        if (R.zf) { pc = 0x6fba46; continue; } // 6fb925: je 0x6fba46
        pc = 0x6fb92b; continue;
      case 0x6fb92b:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6fb92b: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6fb931: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6fb933: cmp edx, ecx
        if (!R.cL) { pc = 0x6fba46; continue; } // 6fb935: jge 0x6fba46
        pc = 0x6fb93b; continue;
      case 0x6fb93b:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6fb93b: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb93e: test eax, eax
        if (R.zf) { pc = 0x6fb94a; continue; } // 6fb940: je 0x6fb94a
        pc = 0x6fb942; continue;
      case 0x6fb942:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 6fb942: cmp dword ptr [eax], ecx
        if (!R.cL) { pc = 0x6fba46; continue; } // 6fb944: jge 0x6fba46
        pc = 0x6fb94a; continue;
      case 0x6fb94a:
        R.eax = (R.m.u32(((R.ebp + 0xf9) | 0) >>> 0)) | 0; // 6fb94a: mov eax, dword ptr [ebp + 0xf9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb950: test eax, eax
        if (R.zf) { pc = 0x6fba46; continue; } // 6fb952: je 0x6fba46
        pc = 0x6fb958; continue;
      case 0x6fb958:
        R.push(0x0); // 6fb958: push 0
        R.push(0x0); // 6fb95a: push 0
        R.push(0x1); // 6fb95c: push 1
        R.push(0x0); // 6fb95e: push 0
        R.push((R.eax >>> 0)); // 6fb960: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6fb961: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6fb966: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fb969: test eax, eax
        if (!R.zf) { pc = 0x6fba46; continue; } // 6fb96b: jne 0x6fba46
        pc = 0x6fb971; continue;
      case 0x6fb971:
        R.ecx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6fb971: mov ecx, dword ptr [ebp + 0x69]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fb974: movsx edi, bl
        R.edx = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fb977: movsx edx, byte ptr [ecx + 0x5b]
        R.eax = (((R.edi + 0xa) | 0)) | 0; // 6fb97b: lea eax, [edi + 0xa]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6fb97e: cmp edx, eax
        if (!R.cL) { pc = 0x6fba46; continue; } // 6fb980: jge 0x6fba46
        pc = 0x6fb986; continue;
      case 0x6fb986:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fb986: mov cl, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 6fb98a: mov bl, 0xf
        R.push(0x5); // 6fb98c: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fb98e: sub bl, cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb990: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6fb995: mov ecx, dword ptr [ebp + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fb998: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb99a: add esp, 4
        R.sub(R.m.u8(((R.ecx + 0x1c) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6fb99d: cmp byte ptr [ecx + 0x1c], al
        if (R.cLE) { pc = 0x6fba46; continue; } // 6fb9a0: jle 0x6fba46
        pc = 0x6fb9a6; continue;
      case 0x6fb9a6:
        R.push(0x5); // 6fb9a6: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb9a8: call 0x90cfc0
        R.edx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6fb9ad: mov edx, dword ptr [ebp + 0x6d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fb9b0: add al, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb9b2: add esp, 4
        R.sub(R.m.u8(((R.edx + 0x25) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6fb9b5: cmp byte ptr [edx + 0x25], al
        if (R.cLE) { pc = 0x6fba46; continue; } // 6fb9b8: jle 0x6fba46
        pc = 0x6fb9be; continue;
      case 0x6fb9be:
        R.push(0xdac); // 6fb9be: push 0xdac
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb9c3: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6fb9c8: mov ecx, dword ptr [ebp + 0x6d]
        R.eax = (R.add((R.eax >>> 0), 0xbb8, 32)) | 0; // 6fb9cb: add eax, 0xbb8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb9d0: add esp, 4
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6fb9d3: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 0x6fba46; continue; } // 6fb9d7: jle 0x6fba46
        pc = 0x6fb9d9; continue;
      case 0x6fb9d9:
        R.push(0x3); // 6fb9d9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fb9db: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fb9e0: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6fb9e3: inc eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6fb9e4: cmp edi, eax
        if (R.cLE) { pc = 0x6fba46; continue; } // 6fb9e6: jle 0x6fba46
        pc = 0x6fb9e8; continue;
      case 0x6fb9e8:
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6fb9e8: mov edx, dword ptr [ebp + 0x69]
        R.push(0x19); // 6fb9eb: push 0x19
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6fb9ed: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 6fb9ef: mov dword ptr [esp + 0x64], eax
        R.ecx = (R.m.u32(((R.ebp + 0xf9) | 0) >>> 0)) | 0; // 6fb9f3: mov ecx, dword ptr [ebp + 0xf9]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6fb9f9: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edx >>> 0)); // 6fb9fb: mov dword ptr [esp + 0x68], edx
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6fb9ff: mov eax, dword ptr [esi + 0x69]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6fba02: mov ecx, dword ptr [eax]
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, 0x0); // 6fba04: mov byte ptr [esp + 0x70], 0
        R.m.w32(((R.esp + 0x79) | 0) >>> 0, (R.ecx >>> 0)); // 6fba09: mov dword ptr [esp + 0x79], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fba0d: mov dl, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fba10: mov byte ptr [esp + 0x71], dl
        R.m.w8(((R.esp + 0x72) | 0) >>> 0, 0x0); // 6fba14: mov byte ptr [esp + 0x72], 0
        R.m.w32(((R.esp + 0x73) | 0) >>> 0, 0xffffffff); // 6fba19: mov dword ptr [esp + 0x73], 0xffffffff
        R.m.w16(((R.esp + 0x77) | 0) >>> 0, 0x82); // 6fba21: mov word ptr [esp + 0x77], 0x82
        R.m.w32(((R.esp + 0x6c) | 0) >>> 0, 0x0); // 6fba28: mov dword ptr [esp + 0x6c], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fba30: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 6fba36: lea eax, [esp + 0x64]
        R.ecx = (R.m.u32(((R.ecx + 0x478e) | 0) >>> 0)) | 0; // 6fba3a: mov ecx, dword ptr [ecx + 0x478e]
        R.push((R.eax >>> 0)); // 6fba40: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6fba41: call 0x68d0d0
        pc = 0x6fba46; continue;
      case 0x6fba46:
        R.sub(R.m.u8(((R.esp + 0x30) | 0) >>> 0), 0x7, 8); // 6fba46: cmp byte ptr [esp + 0x30], 7
        if (!R.zf) { pc = 0x6fba61; continue; } // 6fba4b: jne 0x6fba61
        pc = 0x6fba4d; continue;
      case 0x6fba4d:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fba4d: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6fba53: mov ebx, 0x1f79
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 6fba58: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x6fba9e; continue; // 6fba5f: jmp 0x6fba9e
      case 0x6fba61:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fba61: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fba64: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fba66: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6fbb5e; continue; } // 6fba6c: jne 0x6fbb5e
        pc = 0x6fba72; continue;
      case 0x6fba72:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fba72: cmp al, 2
        if (R.cL) { pc = 0x6fba8c; continue; } // 6fba74: jl 0x6fba8c
        pc = 0x6fba76; continue;
      case 0x6fba76:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fba76: cmp al, 6
        if (!R.cLE) { pc = 0x6fba8c; continue; } // 6fba78: jg 0x6fba8c
        pc = 0x6fba7a; continue;
      case 0x6fba7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fba7a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fba80: cmp al, 0xa
        if (R.cL) { pc = 0x6fba8c; continue; } // 6fba82: jl 0x6fba8c
        pc = 0x6fba84; continue;
      case 0x6fba84:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fba84: cmp al, 0xb
        if (R.cLE) { pc = 0x6fbb84; continue; } // 6fba86: jle 0x6fbb84
        pc = 0x6fba8c; continue;
      case 0x6fba8c:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fba8c: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 6fba92: mov ebx, 0x1f79
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6fba97: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6fba9e; continue;
      case 0x6fba9e:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fba9e: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbaa4: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6fbaaa: cmp bx, 0x1f7a
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fbaaf: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbab5: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbabb: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fbac1: mov byte ptr [ecx + 0x8ea8], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbac7: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbacd: mov cl, byte ptr [esi + 0x27]
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fbad0: mov byte ptr [eax + 0x8eae], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbad6: mov edx, dword ptr [esi + 0x19e]
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 6fbadc: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x6fbb0b; continue; } // 6fbae6: jne 0x6fbb0b
        pc = 0x6fbae8; continue;
      case 0x6fbae8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbae8: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbaeb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbaf1: push 0
        R.push(0xffffffff); // 6fbaf3: push -1
        R.push(0xffffffff); // 6fbaf5: push -1
        R.push((R.ecx >>> 0)); // 6fbaf7: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbaf8: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6fbafe: push -1
        R.push((R.eax >>> 0)); // 6fbb00: push eax
        R.push(0x1f7a); // 6fbb01: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbb06: call 0x6d6f70
        pc = 0x6fbb0b; continue;
      case 0x6fbb0b:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0xffff, 16); // 6fbb0b: cmp word ptr [esp + 0x14], -1
        if (R.cLE) { pc = 0x6fbd67; continue; } // 6fbb11: jle 0x6fbd67
        pc = 0x6fbb17; continue;
      case 0x6fbb17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb17: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x2c, 8); // 6fbb1b: cmp al, 0x2c
        if (R.zf) { pc = 0x6fbb27; continue; } // 6fbb1d: je 0x6fbb27
        pc = 0x6fbb1f; continue;
      case 0x6fbb1f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6fbb1f: cmp al, 0x2f
        if (!R.zf) { pc = 0x6fbc70; continue; } // 6fbb21: jne 0x6fbc70
        pc = 0x6fbb27; continue;
      case 0x6fbb27:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb27: mov cl, byte ptr [esp + 0x34]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbb2b: test cl, cl
        if (R.zf) { pc = 0x6fbc70; continue; } // 6fbb2d: je 0x6fbc70
        pc = 0x6fbb33; continue;
      case 0x6fbb33:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb33: mov dl, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb36: mov cl, byte ptr [ebp + 0x2e]
        R.push(0x0); // 6fbb39: push 0
        R.push((R.edx >>> 0)); // 6fbb3b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb3c: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 6fbb3f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb40: mov cl, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 6fbb43: cmp al, 0x2f
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbb45: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fbb4b: push edx
        R.push((R.ecx >>> 0)); // 6fbb4c: push ecx
        R.push((R.eax >>> 0)); // 6fbb4d: push eax
        if (!R.zf) { pc = 0x6fbc41; continue; } // 6fbb4e: jne 0x6fbc41
        pc = 0x6fbb54; continue;
      case 0x6fbb54:
        R.push(0x21da); // 6fbb54: push 0x21da
        pc = 0x6fbc46; continue; // 6fbb59: jmp 0x6fbc46
      case 0x6fbb5e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fbb5e: cmp al, 2
        if (R.cL) { pc = 0x6fba8c; continue; } // 6fbb60: jl 0x6fba8c
        pc = 0x6fbb66; continue;
      case 0x6fbb66:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fbb66: cmp al, 6
        if (!R.cLE) { pc = 0x6fba8c; continue; } // 6fbb68: jg 0x6fba8c
        pc = 0x6fbb6e; continue;
      case 0x6fbb6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb6e: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbb74: test al, al
        if (R.cL) { pc = 0x6fba8c; continue; } // 6fbb76: jl 0x6fba8c
        pc = 0x6fbb7c; continue;
      case 0x6fbb7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fbb7c: cmp al, 1
        if (!R.cLE) { pc = 0x6fba8c; continue; } // 6fbb7e: jg 0x6fba8c
        pc = 0x6fbb84; continue;
      case 0x6fbb84:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0xffff, 16); // 6fbb84: cmp word ptr [esp + 0x14], -1
        if (!R.zf) { pc = 0x6fbbdb; continue; } // 6fbb8a: jne 0x6fbbdb
        pc = 0x6fbb8c; continue;
      case 0x6fbb8c:
        R.push(0x4); // 6fbb8c: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbb8e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbb93: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6fbb96: sub eax, 0
        if (R.zf) { pc = 0x6fbbb8; continue; } // 6fbb99: je 0x6fbbb8
        pc = 0x6fbb9b; continue;
      case 0x6fbb9b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fbb9b: dec eax
        if (!R.zf) { pc = 0x6fbbdb; continue; } // 6fbb9c: jne 0x6fbbdb
        pc = 0x6fbb9e; continue;
      case 0x6fbb9e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbb9e: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbba1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbba7: push 0
        R.push(0xffffffff); // 6fbba9: push -1
        R.push(0xffffffff); // 6fbbab: push -1
        R.push((R.ecx >>> 0)); // 6fbbad: push ecx
        R.push(0xffffffff); // 6fbbae: push -1
        R.push((R.eax >>> 0)); // 6fbbb0: push eax
        R.push(0x20ec); // 6fbbb1: push 0x20ec
        pc = 0x6fbbd0; continue; // 6fbbb6: jmp 0x6fbbd0
      case 0x6fbbb8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbbb8: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbbbb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbbc1: push 0
        R.push(0xffffffff); // 6fbbc3: push -1
        R.push(0xffffffff); // 6fbbc5: push -1
        R.push((R.edx >>> 0)); // 6fbbc7: push edx
        R.push(0xffffffff); // 6fbbc8: push -1
        R.push((R.eax >>> 0)); // 6fbbca: push eax
        R.push(0x20e9); // 6fbbcb: push 0x20e9
        pc = 0x6fbbd0; continue;
      case 0x6fbbd0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbbd0: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbbd6: call 0x6d6f70
        pc = 0x6fbbdb; continue;
      case 0x6fbbdb:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbbdb: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 6fbbe1: mov ebx, 0x1f7a
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6fbbe6: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbbed: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 6fbbf3: mov dword ptr [ecx + 0x478a], esi
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6fbbf9: add word ptr [ebp + 0x35], 0xfe0c
        R.edx = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6fbbff: mov edx, dword ptr [ebp + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fbc02: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 6fbc06: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbc07: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbc0c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fbc0f: test eax, eax
        if (!R.zf) { pc = 0x6fba9e; continue; } // 6fbc11: jne 0x6fba9e
        pc = 0x6fbc17; continue;
      case 0x6fbc17:
        R.push(0xa); // 6fbc17: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbc19: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbc1e: add esp, 4
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fbc21: mov ecx, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fbc23: neg al
        R.push((R.eax >>> 0)); // 6fbc25: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6fbc26: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbc2b: test al, al
        if (R.zf) { pc = 0x6fba9e; continue; } // 6fbc2d: je 0x6fba9e
        pc = 0x6fbc33; continue;
      case 0x6fbc33:
        R.push(0x0); // 6fbc33: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fbc35: mov ecx, ebp
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6fbc37: call 0x6eecb0
        pc = 0x6fba9e; continue; // 6fbc3c: jmp 0x6fba9e
      case 0x6fbc41:
        R.push(0x21d9); // 6fbc41: push 0x21d9
        pc = 0x6fbc46; continue;
      case 0x6fbc46:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbc46: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbc4c: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbc51: mov al, byte ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fbc55: cmp al, 6
        if (R.zf) { pc = 0x6fbc6c; continue; } // 6fbc57: je 0x6fbc6c
        pc = 0x6fbc59; continue;
      case 0x6fbc59:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fbc59: cmp al, 3
        if (R.zf) { pc = 0x6fbc6c; continue; } // 6fbc5b: je 0x6fbc6c
        pc = 0x6fbc5d; continue;
      case 0x6fbc5d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fbc5d: cmp al, 4
        if (R.zf) { pc = 0x6fbc6c; continue; } // 6fbc5f: je 0x6fbc6c
        pc = 0x6fbc61; continue;
      case 0x6fbc61:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fbc61: cmp al, 5
        if (R.zf) { pc = 0x6fbc6c; continue; } // 6fbc63: je 0x6fbc6c
        pc = 0x6fbc65; continue;
      case 0x6fbc65:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6fbc65: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6fbc70; continue; } // 6fbc6a: jne 0x6fbc70
        pc = 0x6fbc6c; continue;
      case 0x6fbc6c:
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6fbc6c: mov byte ptr [ebp + 0x16], 1
        pc = 0x6fbc70; continue;
      case 0x6fbc70:
        R.push(0x4); // 6fbc70: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbc72: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbc77: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fbc7a: test eax, eax
        if (!R.zf) { pc = 0x6fbd20; continue; } // 6fbc7c: jne 0x6fbd20
        pc = 0x6fbc82; continue;
      case 0x6fbc82:
        R.edx = (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fbc82: movsx edx, byte ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 6fbc87: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbc88: call 0x90cfc0
        R.push(0x14); // 6fbc8d: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 6fbc8f: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbc91: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fbc96: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6fbc99: cmp edi, eax
        if (R.cLE) { pc = 0x6fbcfb; continue; } // 6fbc9b: jle 0x6fbcfb
        pc = 0x6fbc9d; continue;
      case 0x6fbc9d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbc9d: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbca3: mov cl, byte ptr [ebp + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbca6: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6fbca8: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6fbcb5; continue; } // 6fbcae: jne 0x6fbcb5
        pc = 0x6fbcb0; continue;
      case 0x6fbcb0:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6fbcb0: mov edx, dword ptr [edx + 0x20]
        pc = 0x6fbcb8; continue; // 6fbcb3: jmp 0x6fbcb8
      case 0x6fbcb5:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6fbcb5: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6fbcb8; continue;
      case 0x6fbcb8:
        R.edi = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6fbcb8: mov edi, dword ptr [edx + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fbcbb: test edi, edi
        if (R.zf) { pc = 0x6fbcfb; continue; } // 6fbcbd: je 0x6fbcfb
        pc = 0x6fbcbf; continue;
      case 0x6fbcbf:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbcbf: test cl, cl
        if (!R.zf) { pc = 0x6fbcce; continue; } // 6fbcc1: jne 0x6fbcce
        pc = 0x6fbcc3; continue;
      case 0x6fbcc3:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6fbcc3: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6fbcc9: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6fbcd7; continue; // 6fbccc: jmp 0x6fbcd7
      case 0x6fbcce:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6fbcce: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6fbcd4: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6fbcd7; continue;
      case 0x6fbcd7:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6fbcd7: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6fbcda: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6fbcfb; continue; } // 6fbcde: jne 0x6fbcfb
        pc = 0x6fbce0; continue;
      case 0x6fbce0:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbce0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6fbce6: push 0
        R.push(0xffffffff); // 6fbce8: push -1
        R.push(0xffffffff); // 6fbcea: push -1
        R.push(0x0); // 6fbcec: push 0
        R.push(0x0); // 6fbcee: push 0
        R.push((R.eax >>> 0)); // 6fbcf0: push eax
        R.push(0x20f5); // 6fbcf1: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbcf6: call 0x6d6f70
        pc = 0x6fbcfb; continue;
      case 0x6fbcfb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbcfb: mov dl, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbcfe: mov cl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbd01: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbd07: push 0
        R.push(0xffffffff); // 6fbd09: push -1
        R.push(0xffffffff); // 6fbd0b: push -1
        R.push((R.edx >>> 0)); // 6fbd0d: push edx
        R.push((R.ecx >>> 0)); // 6fbd0e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbd0f: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6fbd15: push eax
        R.push(0x2109); // 6fbd16: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbd1b: call 0x6d6f70
        pc = 0x6fbd20; continue;
      case 0x6fbd20:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd20: mov dl, byte ptr [ebp + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd23: mov cl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbd26: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbd2c: push 0
        R.push(0xffffffff); // 6fbd2e: push -1
        R.push(0xffffffff); // 6fbd30: push -1
        R.push((R.edx >>> 0)); // 6fbd32: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fbd33: mov edx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6fbd37: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbd38: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6fbd3e: push eax
        R.push((R.edx >>> 0)); // 6fbd3f: push edx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbd40: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd45: mov al, byte ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fbd49: cmp al, 6
        if (R.zf) { pc = 0x6fbd59; continue; } // 6fbd4b: je 0x6fbd59
        pc = 0x6fbd4d; continue;
      case 0x6fbd4d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fbd4d: cmp al, 3
        if (R.zf) { pc = 0x6fbd59; continue; } // 6fbd4f: je 0x6fbd59
        pc = 0x6fbd51; continue;
      case 0x6fbd51:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fbd51: cmp al, 4
        if (R.zf) { pc = 0x6fbd59; continue; } // 6fbd53: je 0x6fbd59
        pc = 0x6fbd55; continue;
      case 0x6fbd55:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fbd55: cmp al, 5
        if (!R.zf) { pc = 0x6fbd67; continue; } // 6fbd57: jne 0x6fbd67
        pc = 0x6fbd59; continue;
      case 0x6fbd59:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbd59: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbd5f: push 0
        R.push((R.ebp >>> 0)); // 6fbd61: push ebp
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6fbd62: call 0x6cda20
        pc = 0x6fbd67; continue;
      case 0x6fbd67:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6fbd67: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x6fbeff; continue; } // 6fbd6c: je 0x6fbeff
        pc = 0x6fbd72; continue;
      case 0x6fbd72:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbd72: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbd78: push 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd7a: mov al, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fbd80: mov byte ptr [esp + 0x20], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd84: mov al, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6fbd87: mov edx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 6fbd8b: push edx
        R.push((R.eax >>> 0)); // 6fbd8c: push eax
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6fbd8d: call 0x6ceb90
        R.edi = ((R.eax >>> 0)) | 0; // 6fbd92: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fbd94: test edi, edi
        if (!R.zf) { pc = 0x6fbdb0; continue; } // 6fbd96: jne 0x6fbdb0
        pc = 0x6fbd98; continue;
      case 0x6fbd98:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbd98: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbd9b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6fbda1: push edi
        R.push(0xffffffff); // 6fbda2: push -1
        R.push(0xffffffff); // 6fbda4: push -1
        R.push((R.ecx >>> 0)); // 6fbda6: push ecx
        R.push(0xffffffff); // 6fbda7: push -1
        R.push((R.eax >>> 0)); // 6fbda9: push eax
        R.push((R.ebx >>> 0)); // 6fbdaa: push ebx
        pc = 0x6fbef4; continue; // 6fbdab: jmp 0x6fbef4
      case 0x6fbdb0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbdb0: mov al, byte ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbdb4: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6fbdb7: push 0
        R.push(0xffffffff); // 6fbdb9: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fbdbb: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbdbd: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6fbdc3: push -1
        R.push((R.edx >>> 0)); // 6fbdc5: push edx
        if (!R.zf) { pc = 0x6fbdd4; continue; } // 6fbdc6: jne 0x6fbdd4
        pc = 0x6fbdc8; continue;
      case 0x6fbdc8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbdc8: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fbdcb: push ecx
        R.push((R.eax >>> 0)); // 6fbdcc: push eax
        R.push(0x21e2); // 6fbdcd: push 0x21e2
        pc = 0x6fbdd8; continue; // 6fbdd2: jmp 0x6fbdd8
      case 0x6fbdd4:
        R.push(0xffffffff); // 6fbdd4: push -1
        R.push((R.eax >>> 0)); // 6fbdd6: push eax
        R.push((R.ebx >>> 0)); // 6fbdd7: push ebx
        pc = 0x6fbdd8; continue;
      case 0x6fbdd8:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbdd8: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbdde: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 6fbde3: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x6fbeff; continue; } // 6fbde8: jne 0x6fbeff
        pc = 0x6fbdee; continue;
      case 0x6fbdee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbdee: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbdf2: test al, al
        if (!R.zf) { pc = 0x6fbeff; continue; } // 6fbdf4: jne 0x6fbeff
        pc = 0x6fbdfa; continue;
      case 0x6fbdfa:
        R.sub(R.m.u8(((R.esp + 0x30) | 0) >>> 0), 0x7, 8); // 6fbdfa: cmp byte ptr [esp + 0x30], 7
        if (!R.zf) { pc = 0x6fbe7a; continue; } // 6fbdff: jne 0x6fbe7a
        pc = 0x6fbe01; continue;
      case 0x6fbe01:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe01: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6fbe04: cmp dl, 1
        if (!R.zf) { pc = 0x6fbe13; continue; } // 6fbe07: jne 0x6fbe13
        pc = 0x6fbe09; continue;
      case 0x6fbe09:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe09: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fbe0f: cmp al, 4
        if (R.cL) { pc = 0x6fbe29; continue; } // 6fbe11: jl 0x6fbe29
        pc = 0x6fbe13; continue;
      case 0x6fbe13:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fbe13: test dl, dl
        if (!R.zf) { pc = 0x6fbeff; continue; } // 6fbe15: jne 0x6fbeff
        pc = 0x6fbe1b; continue;
      case 0x6fbe1b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe1b: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fbe21: cmp al, 7
        if (R.cLE) { pc = 0x6fbeff; continue; } // 6fbe23: jle 0x6fbeff
        pc = 0x6fbe29; continue;
      case 0x6fbe29:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe29: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fbe2f: test dl, dl
        if (!R.zf) { pc = 0x6fbe4b; continue; } // 6fbe31: jne 0x6fbe4b
        pc = 0x6fbe33; continue;
      case 0x6fbe33:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fbe33: cmp cl, 2
        if (R.cL) { pc = 0x6fbe61; continue; } // 6fbe36: jl 0x6fbe61
        pc = 0x6fbe38; continue;
      case 0x6fbe38:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fbe38: cmp cl, 6
        if (!R.cLE) { pc = 0x6fbe61; continue; } // 6fbe3b: jg 0x6fbe61
        pc = 0x6fbe3d; continue;
      case 0x6fbe3d:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fbe3d: cmp al, 0xa
        if (R.cL) { pc = 0x6fbe61; continue; } // 6fbe3f: jl 0x6fbe61
        pc = 0x6fbe41; continue;
      case 0x6fbe41:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fbe41: cmp al, 0xb
        if (R.cLE) { pc = 0x6fbeff; continue; } // 6fbe43: jle 0x6fbeff
        pc = 0x6fbe49; continue;
      case 0x6fbe49:
        pc = 0x6fbe61; continue; // 6fbe49: jmp 0x6fbe61
      case 0x6fbe4b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fbe4b: cmp cl, 2
        if (R.cL) { pc = 0x6fbe61; continue; } // 6fbe4e: jl 0x6fbe61
        pc = 0x6fbe50; continue;
      case 0x6fbe50:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fbe50: cmp cl, 6
        if (!R.cLE) { pc = 0x6fbe61; continue; } // 6fbe53: jg 0x6fbe61
        pc = 0x6fbe55; continue;
      case 0x6fbe55:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbe55: test al, al
        if (R.cL) { pc = 0x6fbe61; continue; } // 6fbe57: jl 0x6fbe61
        pc = 0x6fbe59; continue;
      case 0x6fbe59:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fbe59: cmp al, 1
        if (R.cLE) { pc = 0x6fbeff; continue; } // 6fbe5b: jle 0x6fbeff
        pc = 0x6fbe61; continue;
      case 0x6fbe61:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe61: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbe64: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbe6a: push 0
        R.push(0xffffffff); // 6fbe6c: push -1
        R.push(0xffffffff); // 6fbe6e: push -1
        R.push((R.edx >>> 0)); // 6fbe70: push edx
        R.push((R.ecx >>> 0)); // 6fbe71: push ecx
        R.push((R.eax >>> 0)); // 6fbe72: push eax
        R.push(0x21e1); // 6fbe73: push 0x21e1
        pc = 0x6fbef4; continue; // 6fbe78: jmp 0x6fbef4
      case 0x6fbe7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe7a: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fbe80: cmp al, 2
        if (R.cL) { pc = 0x6fbe88; continue; } // 6fbe82: jl 0x6fbe88
        pc = 0x6fbe84; continue;
      case 0x6fbe84:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fbe84: cmp al, 6
        if (R.cLE) { pc = 0x6fbebf; continue; } // 6fbe86: jle 0x6fbebf
        pc = 0x6fbe88; continue;
      case 0x6fbe88:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbe88: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fbe8b: cmp cl, 1
        if (!R.zf) { pc = 0x6fbe99; continue; } // 6fbe8e: jne 0x6fbe99
        pc = 0x6fbe90; continue;
      case 0x6fbe90:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6fbe90: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6fbea6; continue; } // 6fbe97: jl 0x6fbea6
        pc = 0x6fbe99; continue;
      case 0x6fbe99:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbe99: test cl, cl
        if (!R.zf) { pc = 0x6fbebf; continue; } // 6fbe9b: jne 0x6fbebf
        pc = 0x6fbe9d; continue;
      case 0x6fbe9d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6fbe9d: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6fbebf; continue; } // 6fbea4: jle 0x6fbebf
        pc = 0x6fbea6; continue;
      case 0x6fbea6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbea6: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbea9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbeaf: push 0
        R.push(0xffffffff); // 6fbeb1: push -1
        R.push(0xffffffff); // 6fbeb3: push -1
        R.push((R.ecx >>> 0)); // 6fbeb5: push ecx
        R.push((R.edx >>> 0)); // 6fbeb6: push edx
        R.push((R.eax >>> 0)); // 6fbeb7: push eax
        R.push(0x21df); // 6fbeb8: push 0x21df
        pc = 0x6fbef4; continue; // 6fbebd: jmp 0x6fbef4
      case 0x6fbebf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbebf: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fbec2: cmp cl, 1
        if (!R.zf) { pc = 0x6fbed0; continue; } // 6fbec5: jne 0x6fbed0
        pc = 0x6fbec7; continue;
      case 0x6fbec7:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6fbec7: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x6fbedd; continue; } // 6fbece: jl 0x6fbedd
        pc = 0x6fbed0; continue;
      case 0x6fbed0:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbed0: test cl, cl
        if (!R.zf) { pc = 0x6fbeff; continue; } // 6fbed2: jne 0x6fbeff
        pc = 0x6fbed4; continue;
      case 0x6fbed4:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6fbed4: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x6fbeff; continue; } // 6fbedb: jle 0x6fbeff
        pc = 0x6fbedd; continue;
      case 0x6fbedd:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbedd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbee3: push 0
        R.push(0xffffffff); // 6fbee5: push -1
        R.push(0xffffffff); // 6fbee7: push -1
        R.push((R.ecx >>> 0)); // 6fbee9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbeea: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fbeed: push ecx
        R.push((R.eax >>> 0)); // 6fbeee: push eax
        R.push(0x21e0); // 6fbeef: push 0x21e0
        pc = 0x6fbef4; continue;
      case 0x6fbef4:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbef4: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbefa: call 0x6d6f70
        pc = 0x6fbeff; continue;
      case 0x6fbeff:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6fbeff: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbf03: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fbf09: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6fbf0a: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbf0f: test al, al
        if (!R.zf) { pc = 0x6fc07e; continue; } // 6fbf11: jne 0x6fc07e
        pc = 0x6fbf17; continue;
      case 0x6fbf17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf17: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fbf1b: test al, al
        if (R.zf) { pc = 0x6fbfa3; continue; } // 6fbf1d: je 0x6fbfa3
        pc = 0x6fbf23; continue;
      case 0x6fbf23:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf23: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf26: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbf29: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fbf2f: push 0
        R.push(0xffffffff); // 6fbf31: push -1
        R.push(0xffffffff); // 6fbf33: push -1
        R.push((R.ecx >>> 0)); // 6fbf35: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbf36: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6fbf3c: push edx
        R.push((R.eax >>> 0)); // 6fbf3d: push eax
        R.push(0x20dd); // 6fbf3e: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbf43: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf48: mov al, byte ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fbf4c: cmp al, 4
        if (R.zf) { pc = 0x6fbf54; continue; } // 6fbf4e: je 0x6fbf54
        pc = 0x6fbf50; continue;
      case 0x6fbf50:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fbf50: cmp al, 5
        if (!R.zf) { pc = 0x6fbf5c; continue; } // 6fbf52: jne 0x6fbf5c
        pc = 0x6fbf54; continue;
      case 0x6fbf54:
        R.m.w8(((R.ebp + 0x16) | 0) >>> 0, 0x1); // 6fbf54: mov byte ptr [ebp + 0x16], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf58: mov al, byte ptr [esp + 0x30]
        pc = 0x6fbf5c; continue;
      case 0x6fbf5c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fbf5c: cmp al, 6
        if (R.zf) { pc = 0x6fbf77; continue; } // 6fbf5e: je 0x6fbf77
        pc = 0x6fbf60; continue;
      case 0x6fbf60:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fbf60: cmp al, 3
        if (R.zf) { pc = 0x6fbf77; continue; } // 6fbf62: je 0x6fbf77
        pc = 0x6fbf64; continue;
      case 0x6fbf64:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fbf64: cmp al, 4
        if (R.zf) { pc = 0x6fbf77; continue; } // 6fbf66: je 0x6fbf77
        pc = 0x6fbf68; continue;
      case 0x6fbf68:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fbf68: cmp al, 5
        if (R.zf) { pc = 0x6fbf77; continue; } // 6fbf6a: je 0x6fbf77
        pc = 0x6fbf6c; continue;
      case 0x6fbf6c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6fbf6c: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6fc064; continue; } // 6fbf71: jne 0x6fc064
        pc = 0x6fbf77; continue;
      case 0x6fbf77:
        R.push(0x2); // 6fbf77: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbf79: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbf7e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fbf81: test eax, eax
        if (!R.zf) { pc = 0x6fc064; continue; } // 6fbf83: jne 0x6fc064
        pc = 0x6fbf89; continue;
      case 0x6fbf89:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbf89: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbf8c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbf92: test cl, cl
        R.push(0x0); // 6fbf94: push 0
        R.push(0xffffffff); // 6fbf96: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fbf98: sete cl
        R.push(0xffffffff); // 6fbf9b: push -1
        R.push((R.ecx >>> 0)); // 6fbf9d: push ecx
        pc = 0x6fc051; continue; // 6fbf9e: jmp 0x6fc051
      case 0x6fbfa3:
        R.push(0x9); // 6fbfa3: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbfa5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbfaa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fbfad: test eax, eax
        if (!R.zf) { pc = 0x6fc064; continue; } // 6fbfaf: jne 0x6fc064
        pc = 0x6fbfb5; continue;
      case 0x6fbfb5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbfb5: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbfb8: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fbfbe: test dl, dl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fbfc0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6fbfc6: push 0
        R.push(0xffffffff); // 6fbfc8: push -1
        R.push(0xffffffff); // 6fbfca: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fbfcc: sete dl
        R.push((R.edx >>> 0)); // 6fbfcf: push edx
        R.push(0xffffffff); // 6fbfd0: push -1
        R.push((R.eax >>> 0)); // 6fbfd2: push eax
        R.push(0x20df); // 6fbfd3: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fbfd8: call 0x6d6f70
        R.push(0x3); // 6fbfdd: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fbfdf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fbfe4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fbfe7: test eax, eax
        if (!R.zf) { pc = 0x6fc013; continue; } // 6fbfe9: jne 0x6fc013
        pc = 0x6fbfeb; continue;
      case 0x6fbfeb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fbfeb: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fbfee: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fbff4: test cl, cl
        R.push(0x0); // 6fbff6: push 0
        R.push(0xffffffff); // 6fbff8: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fbffa: sete cl
        R.push(0xffffffff); // 6fbffd: push -1
        R.push((R.ecx >>> 0)); // 6fbfff: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fc000: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6fc006: push -1
        R.push((R.eax >>> 0)); // 6fc008: push eax
        R.push(0x20e0); // 6fc009: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc00e: call 0x6d6f70
        pc = 0x6fc013; continue;
      case 0x6fc013:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc013: mov al, byte ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc017: cmp al, 6
        if (R.zf) { pc = 0x6fc02e; continue; } // 6fc019: je 0x6fc02e
        pc = 0x6fc01b; continue;
      case 0x6fc01b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fc01b: cmp al, 3
        if (R.zf) { pc = 0x6fc02e; continue; } // 6fc01d: je 0x6fc02e
        pc = 0x6fc01f; continue;
      case 0x6fc01f:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fc01f: cmp al, 4
        if (R.zf) { pc = 0x6fc02e; continue; } // 6fc021: je 0x6fc02e
        pc = 0x6fc023; continue;
      case 0x6fc023:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fc023: cmp al, 5
        if (R.zf) { pc = 0x6fc02e; continue; } // 6fc025: je 0x6fc02e
        pc = 0x6fc027; continue;
      case 0x6fc027:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 6fc027: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x6fc064; continue; } // 6fc02c: jne 0x6fc064
        pc = 0x6fc02e; continue;
      case 0x6fc02e:
        R.push(0x2); // 6fc02e: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc030: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc035: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fc038: test eax, eax
        if (!R.zf) { pc = 0x6fc064; continue; } // 6fc03a: jne 0x6fc064
        pc = 0x6fc03c; continue;
      case 0x6fc03c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc03c: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc03f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc045: test cl, cl
        R.push(0x0); // 6fc047: push 0
        R.push(0xffffffff); // 6fc049: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fc04b: sete dl
        R.push(0xffffffff); // 6fc04e: push -1
        R.push((R.edx >>> 0)); // 6fc050: push edx
        pc = 0x6fc051; continue;
      case 0x6fc051:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fc051: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6fc057: push -1
        R.push((R.eax >>> 0)); // 6fc059: push eax
        R.push(0x20d9); // 6fc05a: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc05f: call 0x6d6f70
        pc = 0x6fc064; continue;
      case 0x6fc064:
        R.eax = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 6fc064: mov eax, dword ptr [esp + 0x5c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc068: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fc06e: push eax
        R.push((R.ebp >>> 0)); // 6fc06f: push ebp
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 6fc070: call 0x6bb8d0
        R.push(0x0); // 6fc075: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fc077: mov ecx, ebp
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6fc079: call 0x716e10
        pc = 0x6fc07e; continue;
      case 0x6fc07e:
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0xffe7, 16)); // 6fc07e: add word ptr [ebp + 0x35], -0x19
        pc = 0x6fc083; continue;
      case 0x6fc083:
        R.edi = (R.pop()) | 0; // 6fc083: pop edi
        R.esi = (R.pop()) | 0; // 6fc084: pop esi
        R.ebp = (R.pop()) | 0; // 6fc085: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc086: xor al, al
        R.ebx = (R.pop()) | 0; // 6fc088: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 6fc089: add esp, 0x26c
        return R.ret(7); // 6fc08f: ret 0x1c
      case 0x6fc092:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 6fc092: mov ecx, dword ptr [esp + 0x58]
        pc = 0x6fc096; continue;
      case 0x6fc096:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc096: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc09a: test al, al
        if (R.zf) { pc = 0x6fc0e5; continue; } // 6fc09c: je 0x6fc0e5
        pc = 0x6fc09e; continue;
      case 0x6fc09e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc09e: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc0a1: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc0a3: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6fc0c3; continue; } // 6fc0a9: jne 0x6fc0c3
        pc = 0x6fc0ab; continue;
      case 0x6fc0ab:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc0ab: cmp al, 2
        if (R.cL) { pc = 0x6fc0d9; continue; } // 6fc0ad: jl 0x6fc0d9
        pc = 0x6fc0af; continue;
      case 0x6fc0af:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc0af: cmp al, 6
        if (!R.cLE) { pc = 0x6fc0d9; continue; } // 6fc0b1: jg 0x6fc0d9
        pc = 0x6fc0b3; continue;
      case 0x6fc0b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc0b3: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fc0b9: cmp al, 0xa
        if (R.cL) { pc = 0x6fc0d9; continue; } // 6fc0bb: jl 0x6fc0d9
        pc = 0x6fc0bd; continue;
      case 0x6fc0bd:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fc0bd: cmp al, 0xb
        if (R.cLE) { pc = 0x6fc0dd; continue; } // 6fc0bf: jle 0x6fc0dd
        pc = 0x6fc0c1; continue;
      case 0x6fc0c1:
        pc = 0x6fc0d9; continue; // 6fc0c1: jmp 0x6fc0d9
      case 0x6fc0c3:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc0c3: cmp al, 2
        if (R.cL) { pc = 0x6fc0d9; continue; } // 6fc0c5: jl 0x6fc0d9
        pc = 0x6fc0c7; continue;
      case 0x6fc0c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc0c7: cmp al, 6
        if (!R.cLE) { pc = 0x6fc0d9; continue; } // 6fc0c9: jg 0x6fc0d9
        pc = 0x6fc0cb; continue;
      case 0x6fc0cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc0cb: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc0d1: test al, al
        if (R.cL) { pc = 0x6fc0d9; continue; } // 6fc0d3: jl 0x6fc0d9
        pc = 0x6fc0d5; continue;
      case 0x6fc0d5:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fc0d5: cmp al, 1
        if (R.cLE) { pc = 0x6fc0dd; continue; } // 6fc0d7: jle 0x6fc0dd
        pc = 0x6fc0d9; continue;
      case 0x6fc0d9:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc0d9: test cl, cl
        if (R.zf) { pc = 0x6fc0e5; continue; } // 6fc0db: je 0x6fc0e5
        pc = 0x6fc0dd; continue;
      case 0x6fc0dd:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 6fc0dd: mov dword ptr [esp + 0x2c], 1
        pc = 0x6fc0e5; continue;
      case 0x6fc0e5:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6fc0e5: movsx cx, byte ptr [esp + 0x28]
        R.m.w16(((R.ebp + 0x198) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6fc0eb: mov word ptr [ebp + 0x198], cx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc0f2: mov bl, byte ptr [ebp + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fc0f5: inc bl
        R.push((R.ebp >>> 0)); // 6fc0f7: push ebp
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fc0f8: mov byte ptr [ebp + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc0fb: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fc101: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 6fc106: test al, 0x30
        if (R.zf) { pc = 0x6fc127; continue; } // 6fc108: je 0x6fc127
        pc = 0x6fc10a; continue;
      case 0x6fc10a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc10a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 6fc110: push ebp
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fc111: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 6fc116: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6fc11b: test ax, ax
        if (R.zf) { pc = 0x6fc127; continue; } // 6fc11e: je 0x6fc127
        pc = 0x6fc120; continue;
      case 0x6fc120:
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0xffc5, 16)); // 6fc120: add word ptr [ebp + 0x35], -0x3b
        pc = 0x6fc12c; continue; // 6fc125: jmp 0x6fc12c
      case 0x6fc127:
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0xffba, 16)); // 6fc127: add word ptr [ebp + 0x35], -0x46
        pc = 0x6fc12c; continue;
      case 0x6fc12c:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6fc12c: mov edx, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc130: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fc136: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6fc137: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc13c: test al, al
        if (!R.zf) { pc = 0x6fc15a; continue; } // 6fc13e: jne 0x6fc15a
        pc = 0x6fc140; continue;
      case 0x6fc140:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc140: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc144: test al, al
        if (!R.zf) { pc = 0x6fc15a; continue; } // 6fc146: jne 0x6fc15a
        pc = 0x6fc148; continue;
      case 0x6fc148:
        R.eax = (((R.m.u16(((R.ebp + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fc148: movsx eax, word ptr [ebp + 0x31]
        R.push((R.eax >>> 0)); // 6fc14c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc14d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc152: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6fc155: cmp eax, -0xa
        if (!R.cL) { pc = 0x6fc17d; continue; } // 6fc158: jge 0x6fc17d
        pc = 0x6fc15a; continue;
      case 0x6fc15a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc15a: mov al, byte ptr [ebp + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fc15d: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc15f: mov al, byte ptr [ebp + 0x102]
        if (!R.zf) { pc = 0x6fc1c4; continue; } // 6fc165: jne 0x6fc1c4
        pc = 0x6fc167; continue;
      case 0x6fc167:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc167: cmp al, 2
        if (R.cL) { pc = 0x6fc17d; continue; } // 6fc169: jl 0x6fc17d
        pc = 0x6fc16b; continue;
      case 0x6fc16b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc16b: cmp al, 6
        if (!R.cLE) { pc = 0x6fc17d; continue; } // 6fc16d: jg 0x6fc17d
        pc = 0x6fc16f; continue;
      case 0x6fc16f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc16f: mov al, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fc175: cmp al, 0xa
        if (R.cL) { pc = 0x6fc17d; continue; } // 6fc177: jl 0x6fc17d
        pc = 0x6fc179; continue;
      case 0x6fc179:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fc179: cmp al, 0xb
        if (R.cLE) { pc = 0x6fc1da; continue; } // 6fc17b: jle 0x6fc1da
        pc = 0x6fc17d; continue;
      case 0x6fc17d:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc17d: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fc182: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6fc183: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6fc501; continue; } // 6fc186: ja 0x6fc501
        pc = 0x6fc18c; continue;
      case 0x6fc18c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fc18c: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_700198_1u, 0x700198, 1, ((R.eax + 0x700198) | 0))) & 0xff) << 0)) | 0; // 6fc18e: mov cl, byte ptr [eax + 0x700198]
        pc = [0x6fc19b, 0x6fc443, 0x6fc4a6, 0x6fc466, 0x6fc420, 0x6fc486, 0x6fc501][R.ecx >>> 0]; continue; // 6fc194: jmp dword ptr [ecx*4 + 0x70017c]
      case 0x6fc19b:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6fc19b: mov edx, dword ptr [esp + 0x40]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fc19f: mov ecx, ebp
        R.edx = (R.add((R.edx >>> 0), 0xffffff38, 32)) | 0; // 6fc1a1: add edx, 0xffffff38
        R.push((R.edx >>> 0)); // 6fc1a7: push edx
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 6fc1a8: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fc1ad: test eax, eax
        if (!R.zf) { pc = 0x6fc501; continue; } // 6fc1af: jne 0x6fc501
        pc = 0x6fc1b5; continue;
      case 0x6fc1b5:
        R.edi = (R.pop()) | 0; // 6fc1b5: pop edi
        R.esi = (R.pop()) | 0; // 6fc1b6: pop esi
        R.ebp = (R.pop()) | 0; // 6fc1b7: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc1b8: xor al, al
        R.ebx = (R.pop()) | 0; // 6fc1ba: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 6fc1bb: add esp, 0x26c
        return R.ret(7); // 6fc1c1: ret 0x1c
      case 0x6fc1c4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc1c4: cmp al, 2
        if (R.cL) { pc = 0x6fc17d; continue; } // 6fc1c6: jl 0x6fc17d
        pc = 0x6fc1c8; continue;
      case 0x6fc1c8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc1c8: cmp al, 6
        if (!R.cLE) { pc = 0x6fc17d; continue; } // 6fc1ca: jg 0x6fc17d
        pc = 0x6fc1cc; continue;
      case 0x6fc1cc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc1cc: mov al, byte ptr [ebp + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc1d2: test al, al
        if (R.cL) { pc = 0x6fc17d; continue; } // 6fc1d4: jl 0x6fc17d
        pc = 0x6fc1d6; continue;
      case 0x6fc1d6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fc1d6: cmp al, 1
        if (!R.cLE) { pc = 0x6fc17d; continue; } // 6fc1d8: jg 0x6fc17d
        pc = 0x6fc1da; continue;
      case 0x6fc1da:
        R.push(0x2); // 6fc1da: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc1dc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc1e1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fc1e4: test eax, eax
        if (!R.zf) { pc = 0x6fc17d; continue; } // 6fc1e6: jne 0x6fc17d
        pc = 0x6fc1e8; continue;
      case 0x6fc1e8:
        R.eax = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc1e8: movsx eax, byte ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fc1ed: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 6fc1ee: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x6fc37b; continue; } // 6fc1f1: ja 0x6fc37b
        pc = 0x6fc1f7; continue;
      case 0x6fc1f7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fc1f7: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_7001f8_1u, 0x7001f8, 1, ((R.eax + 0x7001f8) | 0))) & 0xff) << 0)) | 0; // 6fc1f9: mov cl, byte ptr [eax + 0x7001f8]
        pc = [0x6fc2fb, 0x6fc35b, 0x6fc292, 0x6fc31b, 0x6fc2b5, 0x6fc2d8, 0x6fc229, 0x6fc24c, 0x6fc26f, 0x6fc206, 0x6fc33b, 0x6fc37b][R.ecx >>> 0]; continue; // 6fc1ff: jmp dword ptr [ecx*4 + 0x7001c8]
      case 0x6fc206:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc206: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc209: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc20c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc212: push 0
        R.push((R.edx >>> 0)); // 6fc214: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc215: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc218: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc219: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc21c: push edx
        R.push((R.ecx >>> 0)); // 6fc21d: push ecx
        R.push((R.eax >>> 0)); // 6fc21e: push eax
        R.push(0x1fea); // 6fc21f: push 0x1fea
        pc = 0x6fc399; continue; // 6fc224: jmp 0x6fc399
      case 0x6fc229:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc229: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc22c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc22f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc235: push 0
        R.push((R.edx >>> 0)); // 6fc237: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc238: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc23b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc23c: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc23f: push edx
        R.push((R.ecx >>> 0)); // 6fc240: push ecx
        R.push((R.eax >>> 0)); // 6fc241: push eax
        R.push(0x1feb); // 6fc242: push 0x1feb
        pc = 0x6fc399; continue; // 6fc247: jmp 0x6fc399
      case 0x6fc24c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc24c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc24f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc252: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc258: push 0
        R.push((R.edx >>> 0)); // 6fc25a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc25b: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc25e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc25f: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc262: push edx
        R.push((R.ecx >>> 0)); // 6fc263: push ecx
        R.push((R.eax >>> 0)); // 6fc264: push eax
        R.push(0x1fec); // 6fc265: push 0x1fec
        pc = 0x6fc399; continue; // 6fc26a: jmp 0x6fc399
      case 0x6fc26f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc26f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc272: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc275: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc27b: push 0
        R.push((R.edx >>> 0)); // 6fc27d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc27e: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc281: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc282: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc285: push edx
        R.push((R.ecx >>> 0)); // 6fc286: push ecx
        R.push((R.eax >>> 0)); // 6fc287: push eax
        R.push(0x1fed); // 6fc288: push 0x1fed
        pc = 0x6fc399; continue; // 6fc28d: jmp 0x6fc399
      case 0x6fc292:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc292: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc295: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc298: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc29e: push 0
        R.push((R.edx >>> 0)); // 6fc2a0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2a1: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc2a4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2a5: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc2a8: push edx
        R.push((R.ecx >>> 0)); // 6fc2a9: push ecx
        R.push((R.eax >>> 0)); // 6fc2aa: push eax
        R.push(0x1fee); // 6fc2ab: push 0x1fee
        pc = 0x6fc399; continue; // 6fc2b0: jmp 0x6fc399
      case 0x6fc2b5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2b5: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2b8: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc2bb: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc2c1: push 0
        R.push((R.edx >>> 0)); // 6fc2c3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2c4: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc2c7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2c8: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc2cb: push edx
        R.push((R.ecx >>> 0)); // 6fc2cc: push ecx
        R.push((R.eax >>> 0)); // 6fc2cd: push eax
        R.push(0x1ff2); // 6fc2ce: push 0x1ff2
        pc = 0x6fc399; continue; // 6fc2d3: jmp 0x6fc399
      case 0x6fc2d8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2d8: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2db: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc2de: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc2e4: push 0
        R.push((R.edx >>> 0)); // 6fc2e6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2e7: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc2ea: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2eb: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc2ee: push edx
        R.push((R.ecx >>> 0)); // 6fc2ef: push ecx
        R.push((R.eax >>> 0)); // 6fc2f0: push eax
        R.push(0x1fef); // 6fc2f1: push 0x1fef
        pc = 0x6fc399; continue; // 6fc2f6: jmp 0x6fc399
      case 0x6fc2fb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2fb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc2fe: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc301: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc307: push 0
        R.push((R.edx >>> 0)); // 6fc309: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc30a: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc30d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc30e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc311: push edx
        R.push((R.ecx >>> 0)); // 6fc312: push ecx
        R.push((R.eax >>> 0)); // 6fc313: push eax
        R.push(0x1ff1); // 6fc314: push 0x1ff1
        pc = 0x6fc399; continue; // 6fc319: jmp 0x6fc399
      case 0x6fc31b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc31b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc31e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc321: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc327: push 0
        R.push((R.edx >>> 0)); // 6fc329: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc32a: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc32d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc32e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc331: push edx
        R.push((R.ecx >>> 0)); // 6fc332: push ecx
        R.push((R.eax >>> 0)); // 6fc333: push eax
        R.push(0x1ff0); // 6fc334: push 0x1ff0
        pc = 0x6fc399; continue; // 6fc339: jmp 0x6fc399
      case 0x6fc33b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc33b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc33e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc341: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc347: push 0
        R.push((R.edx >>> 0)); // 6fc349: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc34a: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc34d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc34e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc351: push edx
        R.push((R.ecx >>> 0)); // 6fc352: push ecx
        R.push((R.eax >>> 0)); // 6fc353: push eax
        R.push(0x1ff3); // 6fc354: push 0x1ff3
        pc = 0x6fc399; continue; // 6fc359: jmp 0x6fc399
      case 0x6fc35b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc35b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc35e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc361: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc367: push 0
        R.push((R.edx >>> 0)); // 6fc369: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc36a: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc36d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc36e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc371: push edx
        R.push((R.ecx >>> 0)); // 6fc372: push ecx
        R.push((R.eax >>> 0)); // 6fc373: push eax
        R.push(0x1ff4); // 6fc374: push 0x1ff4
        pc = 0x6fc399; continue; // 6fc379: jmp 0x6fc399
      case 0x6fc37b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc37b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc37e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc381: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc387: push 0
        R.push((R.edx >>> 0)); // 6fc389: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc38a: mov dl, byte ptr [ebp + 0x27]
        R.push((R.ecx >>> 0)); // 6fc38d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc38e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.edx >>> 0)); // 6fc391: push edx
        R.push((R.ecx >>> 0)); // 6fc392: push ecx
        R.push((R.eax >>> 0)); // 6fc393: push eax
        R.push(0x1fe9); // 6fc394: push 0x1fe9
        pc = 0x6fc399; continue;
      case 0x6fc399:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fc399: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc39f: call 0x6d6f70
        R.push(0x32); // 6fc3a4: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc3a6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc3ab: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 6fc3ae: cmp eax, 5
        if (!R.cBE) { pc = 0x6fc3fe; continue; } // 6fc3b1: ja 0x6fc3fe
        pc = 0x6fc3b3; continue;
      case 0x6fc3b3:
        pc = [0x6fc3ba, 0x6fc3dc, 0x6fc3ba, 0x6fc3ba, 0x6fc3ba, 0x6fc3ba][R.eax >>> 0]; continue; // 6fc3b3: jmp dword ptr [eax*4 + 0x700228]
      case 0x6fc3ba:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc3ba: mov cl, byte ptr [ebp + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc3bd: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc3c3: test cl, cl
        R.push(0x0); // 6fc3c5: push 0
        R.push(0xffffffff); // 6fc3c7: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fc3c9: sete dl
        R.push(0xffffffff); // 6fc3cc: push -1
        R.push((R.edx >>> 0)); // 6fc3ce: push edx
        R.push(0xffffffff); // 6fc3cf: push -1
        R.push((R.eax >>> 0)); // 6fc3d1: push eax
        R.push(0x20eb); // 6fc3d2: push 0x20eb
        pc = 0x6fc4f6; continue; // 6fc3d7: jmp 0x6fc4f6
      case 0x6fc3dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc3dc: mov cl, byte ptr [ebp + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc3df: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc3e5: test cl, cl
        R.push(0x0); // 6fc3e7: push 0
        R.push(0xffffffff); // 6fc3e9: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fc3eb: sete cl
        R.push(0xffffffff); // 6fc3ee: push -1
        R.push((R.ecx >>> 0)); // 6fc3f0: push ecx
        R.push(0xffffffff); // 6fc3f1: push -1
        R.push((R.eax >>> 0)); // 6fc3f3: push eax
        R.push(0x20ea); // 6fc3f4: push 0x20ea
        pc = 0x6fc4f6; continue; // 6fc3f9: jmp 0x6fc4f6
      case 0x6fc3fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc3fe: mov cl, byte ptr [ebp + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc401: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc407: test cl, cl
        R.push(0x0); // 6fc409: push 0
        R.push(0xffffffff); // 6fc40b: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fc40d: sete dl
        R.push(0xffffffff); // 6fc410: push -1
        R.push((R.edx >>> 0)); // 6fc412: push edx
        R.push(0xffffffff); // 6fc413: push -1
        R.push((R.eax >>> 0)); // 6fc415: push eax
        R.push(0x20e8); // 6fc416: push 0x20e8
        pc = 0x6fc4f6; continue; // 6fc41b: jmp 0x6fc4f6
      case 0x6fc420:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc420: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc423: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc426: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc42c: push 0
        R.push((R.ecx >>> 0)); // 6fc42e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc42f: mov cl, byte ptr [ebp + 0x27]
        R.push((R.edx >>> 0)); // 6fc432: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc433: mov dl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc436: push ecx
        R.push((R.edx >>> 0)); // 6fc437: push edx
        R.push((R.eax >>> 0)); // 6fc438: push eax
        R.push(0x1f61); // 6fc439: push 0x1f61
        pc = 0x6fc4f6; continue; // 6fc43e: jmp 0x6fc4f6
      case 0x6fc443:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc443: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc446: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc449: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc44f: push 0
        R.push((R.ecx >>> 0)); // 6fc451: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc452: mov cl, byte ptr [ebp + 0x27]
        R.push((R.edx >>> 0)); // 6fc455: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc456: mov dl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc459: push ecx
        R.push((R.edx >>> 0)); // 6fc45a: push edx
        R.push((R.eax >>> 0)); // 6fc45b: push eax
        R.push(0x1f62); // 6fc45c: push 0x1f62
        pc = 0x6fc4f6; continue; // 6fc461: jmp 0x6fc4f6
      case 0x6fc466:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc466: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc469: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc46c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc472: push 0
        R.push((R.ecx >>> 0)); // 6fc474: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc475: mov cl, byte ptr [ebp + 0x27]
        R.push((R.edx >>> 0)); // 6fc478: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc479: mov dl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc47c: push ecx
        R.push((R.edx >>> 0)); // 6fc47d: push edx
        R.push((R.eax >>> 0)); // 6fc47e: push eax
        R.push(0x2150); // 6fc47f: push 0x2150
        pc = 0x6fc4f6; continue; // 6fc484: jmp 0x6fc4f6
      case 0x6fc486:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc486: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc489: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc48c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc492: push 0
        R.push((R.ecx >>> 0)); // 6fc494: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc495: mov cl, byte ptr [ebp + 0x27]
        R.push((R.edx >>> 0)); // 6fc498: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc499: mov dl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc49c: push ecx
        R.push((R.edx >>> 0)); // 6fc49d: push edx
        R.push((R.eax >>> 0)); // 6fc49e: push eax
        R.push(0x1f64); // 6fc49f: push 0x1f64
        pc = 0x6fc4f6; continue; // 6fc4a4: jmp 0x6fc4f6
      case 0x6fc4a6:
        R.push(0x6); // 6fc4a6: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc4a8: call 0x90cfc0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6fc4ad: mov dword ptr [esp + 0x20], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc4b1: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6fc4b4: fild dword ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc4b8: mov dl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc4bb: add esp, 4
        R.st[0] = R.st[0] + R.f32(((R.ebp + 0xad) | 0)); // 6fc4be: fadd dword ptr [ebp + 0xad]
        R.push(0x0); // 6fc4c4: push 0
        R.push((R.ecx >>> 0)); // 6fc4c6: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc4c7: mov cl, byte ptr [ebp + 0x27]
        R.push((R.edx >>> 0)); // 6fc4ca: push edx
        R.st[0] = R.st[0] + 3.0; // 6fc4cb: fadd dword ptr [0x969584]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc4d1: mov dl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc4d4: push ecx
        R.push((R.edx >>> 0)); // 6fc4d5: push edx
        R.fcom(R.st[0], R.f32(((R.esi + 0xad) | 0))); R.fpop(); // 6fc4d6: fcomp dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fc4dc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fc4de: test ah, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc4e1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fc4e7: push eax
        if (R.zf) { pc = 0x6fc4f1; continue; } // 6fc4e8: je 0x6fc4f1
        pc = 0x6fc4ea; continue;
      case 0x6fc4ea:
        R.push(0x2164); // 6fc4ea: push 0x2164
        pc = 0x6fc4f6; continue; // 6fc4ef: jmp 0x6fc4f6
      case 0x6fc4f1:
        R.push(0x1f5d); // 6fc4f1: push 0x1f5d
        pc = 0x6fc4f6; continue;
      case 0x6fc4f6:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fc4f6: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc4fc: call 0x6d6f70
        pc = 0x6fc501; continue;
      case 0x6fc501:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fc501: mov ecx, ebp
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6fc503: call 0x6f0630
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6fc508: mov eax, dword ptr [esp + 0x40]
        R.eax = (R.add((R.eax >>> 0), 0xfffffe70, 32)) | 0; // 6fc50c: add eax, 0xfffffe70
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 6fc511: cmp ax, 0xc8
        R.m.w16(((R.ebp + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6fc515: mov word ptr [ebp + 0x19c], ax
        if (R.cLE) { pc = 0x6fc529; continue; } // 6fc51c: jle 0x6fc529
        pc = 0x6fc51e; continue;
      case 0x6fc51e:
        R.m.w16(((R.ebp + 0x19c) | 0) >>> 0, 0xc8); // 6fc51e: mov word ptr [ebp + 0x19c], 0xc8
        pc = 0x6fc538; continue; // 6fc527: jmp 0x6fc538
      case 0x6fc529:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 6fc529: cmp ax, 0xff38
        if (!R.cL) { pc = 0x6fc538; continue; } // 6fc52d: jge 0x6fc538
        pc = 0x6fc52f; continue;
      case 0x6fc52f:
        R.m.w16(((R.ebp + 0x19c) | 0) >>> 0, 0xff38); // 6fc52f: mov word ptr [ebp + 0x19c], 0xff38
        pc = 0x6fc538; continue;
      case 0x6fc538:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc538: mov al, byte ptr [esp + 0x28]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6fc53c: mov byte ptr [esp + 0x13], 0
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 6fc541: cmp al, 0x13
        R.ecx = (0x64) | 0; // 6fc543: mov ecx, 0x64
        if (R.zf) { pc = 0x6fc559; continue; } // 6fc548: je 0x6fc559
        pc = 0x6fc54a; continue;
      case 0x6fc54a:
        R.sub(((R.eax >>> 0) & 0xff), 0x21, 8); // 6fc54a: cmp al, 0x21
        if (R.zf) { pc = 0x6fc552; continue; } // 6fc54c: je 0x6fc552
        pc = 0x6fc54e; continue;
      case 0x6fc54e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6fc54e: cmp al, 0x2d
        if (!R.zf) { pc = 0x6fc55e; continue; } // 6fc550: jne 0x6fc55e
        pc = 0x6fc552; continue;
      case 0x6fc552:
        R.ecx = (0xfa) | 0; // 6fc552: mov ecx, 0xfa
        pc = 0x6fc55e; continue; // 6fc557: jmp 0x6fc55e
      case 0x6fc559:
        R.ecx = (0x190) | 0; // 6fc559: mov ecx, 0x190
        pc = 0x6fc55e; continue;
      case 0x6fc55e:
        R.sub(R.m.u16(((R.ebp + 0x19c) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 6fc55e: cmp word ptr [ebp + 0x19c], cx
        if (!R.cL) { pc = 0x6fc626; continue; } // 6fc565: jge 0x6fc626
        pc = 0x6fc56b; continue;
      case 0x6fc56b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc56b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc571: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fc577: cmp al, 4
        if (R.zf) { pc = 0x6fc626; continue; } // 6fc579: je 0x6fc626
        pc = 0x6fc57f; continue;
      case 0x6fc57f:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6fc57f: cmp al, 0xff
        if (R.zf) { pc = 0x6fc626; continue; } // 6fc581: je 0x6fc626
        pc = 0x6fc587; continue;
      case 0x6fc587:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc587: mov bl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc58a: mov al, byte ptr [esi + 0x103]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fc590: test bl, bl
        R.push(0x0); // 6fc592: push 0
        R.push(0x1); // 6fc594: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fc596: sete dl
        R.push(0x0); // 6fc599: push 0
        R.push((R.edx >>> 0)); // 6fc59b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc59c: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 6fc5a2: push 1
        R.push((R.eax >>> 0)); // 6fc5a4: push eax
        R.push((R.edx >>> 0)); // 6fc5a5: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 6fc5a6: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc5ab: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc5b1: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc5b7: test cl, cl
        if (!R.zf) { pc = 0x6fc60e; continue; } // 6fc5b9: jne 0x6fc60e
        pc = 0x6fc5bb; continue;
      case 0x6fc5bb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc5bb: mov cl, byte ptr [ebp + 0x10d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc5c1: mov bl, byte ptr [ebp + 0x10c]
        R.push(0xa); // 6fc5c7: push 0xa
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fc5c9: mov byte ptr [esp + 0x17], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc5cd: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc5d2: movsx edx, byte ptr [esp + 0x17]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fc5d7: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6fc5d9: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6fc5db: setg cl
        R.edi = (0x3) | 0; // 6fc5de: mov edi, 3
        R.push(0xa); // 6fc5e3: push 0xa
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fc5e5: sub edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc5e7: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc5ec: movsx edx, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fc5ef: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6fc5f1: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 6fc5f3: setg cl
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fc5f6: sub edi, ecx
        R.push((R.edi >>> 0)); // 6fc5f8: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc5f9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6fc5fe: add esp, 0xc
        R.m.w8(((R.ebp + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fc601: mov byte ptr [ebp + 0x2b], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fc604: mov byte ptr [esp + 0x13], 1
        pc = 0x6fc867; continue; // 6fc609: jmp 0x6fc867
      case 0x6fc60e:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6fc60e: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fc612: test eax, eax
        if (R.zf) { pc = 0x6fc867; continue; } // 6fc614: je 0x6fc867
        pc = 0x6fc61a; continue;
      case 0x6fc61a:
        R.ecx = ((R.esi >>> 0)) | 0; // 6fc61a: mov ecx, esi
        R.call(0x716c90, { n: 0, thisEcx: true, calleeClean: false }); // 6fc61c: call 0x716c90
        pc = 0x6fc867; continue; // 6fc621: jmp 0x6fc867
      case 0x6fc626:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc626: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc62c: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fc632: cmp al, 4
        if (!R.cL) { pc = 0x6fc867; continue; } // 6fc634: jge 0x6fc867
        pc = 0x6fc63a; continue;
      case 0x6fc63a:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6fc63a: cmp al, 0xff
        if (R.cLE) { pc = 0x6fc645; continue; } // 6fc63c: jle 0x6fc645
        pc = 0x6fc63e; continue;
      case 0x6fc63e:
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x0); // 6fc63e: mov byte ptr [ecx + 0x8ea9], 0
        pc = 0x6fc645; continue;
      case 0x6fc645:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc645: mov al, byte ptr [ebp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc648: test al, al
        if (!R.zf) { pc = 0x6fc68b; continue; } // 6fc64a: jne 0x6fc68b
        pc = 0x6fc64c; continue;
      case 0x6fc64c:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc64c: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 6fc652: cmp byte ptr [edx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x6fc68b; continue; } // 6fc659: je 0x6fc68b
        pc = 0x6fc65b; continue;
      case 0x6fc65b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc65b: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 6fc661: cmp cl, 9
        if (!R.cL) { pc = 0x6fc679; continue; } // 6fc664: jge 0x6fc679
        pc = 0x6fc666; continue;
      case 0x6fc666:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc666: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 6fc669: add eax, 3
        R.push((R.eax >>> 0)); // 6fc66c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc66d: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6fc673: push 4
        R.push((R.ecx >>> 0)); // 6fc675: push ecx
        R.push((R.eax >>> 0)); // 6fc676: push eax
        pc = 0x6fc6ab; continue; // 6fc677: jmp 0x6fc6ab
      case 0x6fc679:
        R.eax = (0xb) | 0; // 6fc679: mov eax, 0xb
        R.push((R.eax >>> 0)); // 6fc67e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc67f: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 6fc685: push 4
        R.push((R.ecx >>> 0)); // 6fc687: push ecx
        R.push((R.eax >>> 0)); // 6fc688: push eax
        pc = 0x6fc6ab; continue; // 6fc689: jmp 0x6fc6ab
      case 0x6fc68b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc68b: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 6fc691: cmp cl, 3
        if (R.cLE) { pc = 0x6fc69e; continue; } // 6fc694: jle 0x6fc69e
        pc = 0x6fc696; continue;
      case 0x6fc696:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc696: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 6fc699: sub eax, 3
        pc = 0x6fc6a0; continue; // 6fc69c: jmp 0x6fc6a0
      case 0x6fc69e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fc69e: xor eax, eax
        pc = 0x6fc6a0; continue;
      case 0x6fc6a0:
        R.push((R.eax >>> 0)); // 6fc6a0: push eax
        R.push(0x4); // 6fc6a1: push 4
        R.push((R.ecx >>> 0)); // 6fc6a3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc6a4: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 6fc6aa: push ecx
        pc = 0x6fc6ab; continue;
      case 0x6fc6ab:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6fc6ab: mov ecx, ebp
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 6fc6ad: call 0x6f4920
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc6b2: mov edx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 6fc6b8: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fc6bd: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fc6c4: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fc6c6: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6fc6c8: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 6fc6ca: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fc6cc: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fc6cf: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc6d1: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 6fc6d5: cmp al, 0x15
        if (!R.zf) { pc = 0x6fc7ad; continue; } // 6fc6d7: jne 0x6fc7ad
        pc = 0x6fc6dd; continue;
      case 0x6fc6dd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc6dd: mov al, byte ptr [ebp + 7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc6e0: test al, al
        if (R.zf) { pc = 0x6fc704; continue; } // 6fc6e2: je 0x6fc704
        pc = 0x6fc6e4; continue;
      case 0x6fc6e4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6fc6e4: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6fc6e6: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc6eb: mov cl, byte ptr [ebp + 8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6fc6ee: mov dword ptr [esp + 0x1c], ecx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6fc6f2: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6fc6f6: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6fc6fa: fidiv dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6fc6fe: fstp dword ptr [esp + 0x2c]
        pc = 0x6fc70c; continue; // 6fc702: jmp 0x6fc70c
      case 0x6fc704:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6fc704: mov dword ptr [esp + 0x2c], 0
        pc = 0x6fc70c; continue;
      case 0x6fc70c:
        R.push(0x14); // 6fc70c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc70e: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 6fc713: add al, 0x37
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc715: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fc718: cmp bl, al
        if (R.cLE) { pc = 0x6fc867; continue; } // 6fc71a: jle 0x6fc867
        pc = 0x6fc720; continue;
      case 0x6fc720:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc720: mov cl, byte ptr [ebp + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc723: test cl, cl
        if (R.zf) { pc = 0x6fc735; continue; } // 6fc725: je 0x6fc735
        pc = 0x6fc727; continue;
      case 0x6fc727:
        R.edx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc727: mov edx, dword ptr [ebp + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc72d: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x6fc741; continue; // 6fc733: jmp 0x6fc741
      case 0x6fc735:
        R.eax = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc735: mov eax, dword ptr [ebp + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc73b: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x6fc741; continue;
      case 0x6fc741:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc741: test al, al
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc743: jne 0x6fc867
        pc = 0x6fc749; continue;
      case 0x6fc749:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6fc749: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6fc74d: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fc753: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fc755: test ah, 0x41
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc758: jne 0x6fc867
        pc = 0x6fc75e; continue;
      case 0x6fc75e:
        R.sub(R.m.u8(((R.ebp + 0x8) | 0) >>> 0), 0x3, 8); // 6fc75e: cmp byte ptr [ebp + 8], 3
        if (R.cBE) { pc = 0x6fc867; continue; } // 6fc762: jbe 0x6fc867
        pc = 0x6fc768; continue;
      case 0x6fc768:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc768: mov al, byte ptr [ebp + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc76b: test al, al
        if (R.zf) { pc = 0x6fc867; continue; } // 6fc76d: je 0x6fc867
        pc = 0x6fc773; continue;
      case 0x6fc773:
        R.sub(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6fc773: cmp word ptr [ebp + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6fc867; continue; } // 6fc779: jle 0x6fc867
        pc = 0x6fc77f; continue;
      case 0x6fc77f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc77f: mov al, byte ptr [ebp + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc785: test al, al
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc787: jne 0x6fc867
        pc = 0x6fc78d; continue;
      case 0x6fc78d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc78d: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc790: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc796: push 0
        R.push((R.edx >>> 0)); // 6fc798: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc799: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fc79c: push edx
        R.push((R.ecx >>> 0)); // 6fc79d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc79e: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc7a1: push ecx
        R.push((R.eax >>> 0)); // 6fc7a2: push eax
        R.push(0x21ce); // 6fc7a3: push 0x21ce
        pc = 0x6fc855; continue; // 6fc7a8: jmp 0x6fc855
      case 0x6fc7ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc7ad: mov al, byte ptr [ebp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc7b0: test al, al
        if (R.zf) { pc = 0x6fc7d4; continue; } // 6fc7b2: je 0x6fc7d4
        pc = 0x6fc7b4; continue;
      case 0x6fc7b4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fc7b4: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6fc7b6: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc7bb: mov dl, byte ptr [ebp + 5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6fc7be: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6fc7c2: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6fc7c6: mov dword ptr [esp + 0x1c], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x1c) | 0) >>> 0); // 6fc7ca: fidiv dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6fc7ce: fstp dword ptr [esp + 0x2c]
        pc = 0x6fc7dc; continue; // 6fc7d2: jmp 0x6fc7dc
      case 0x6fc7d4:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6fc7d4: mov dword ptr [esp + 0x2c], 0
        pc = 0x6fc7dc; continue;
      case 0x6fc7dc:
        R.push(0x14); // 6fc7dc: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc7de: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 6fc7e3: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc7e5: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fc7e8: cmp bl, al
        if (R.cLE) { pc = 0x6fc867; continue; } // 6fc7ea: jle 0x6fc867
        pc = 0x6fc7ec; continue;
      case 0x6fc7ec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc7ec: mov cl, byte ptr [ebp + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fc7ef: test cl, cl
        if (R.zf) { pc = 0x6fc801; continue; } // 6fc7f1: je 0x6fc801
        pc = 0x6fc7f3; continue;
      case 0x6fc7f3:
        R.eax = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc7f3: mov eax, dword ptr [ebp + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc7f9: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x6fc80d; continue; // 6fc7ff: jmp 0x6fc80d
      case 0x6fc801:
        R.edx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc801: mov edx, dword ptr [ebp + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc807: mov al, byte ptr [edx + 0xf5f3]
        pc = 0x6fc80d; continue;
      case 0x6fc80d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc80d: test al, al
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc80f: jne 0x6fc867
        pc = 0x6fc811; continue;
      case 0x6fc811:
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6fc811: fld dword ptr [esp + 0x2c]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6fc815: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fc81b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fc81d: test ah, 0x41
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc820: jne 0x6fc867
        pc = 0x6fc822; continue;
      case 0x6fc822:
        R.sub(R.m.u8(((R.ebp + 0x6) | 0) >>> 0), 0x1, 8); // 6fc822: cmp byte ptr [ebp + 6], 1
        if (R.cBE) { pc = 0x6fc867; continue; } // 6fc826: jbe 0x6fc867
        pc = 0x6fc828; continue;
      case 0x6fc828:
        R.sub(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6fc828: cmp word ptr [ebp + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6fc867; continue; } // 6fc82e: jle 0x6fc867
        pc = 0x6fc830; continue;
      case 0x6fc830:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc830: mov al, byte ptr [ebp + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc836: test al, al
        if (!R.zf) { pc = 0x6fc867; continue; } // 6fc838: jne 0x6fc867
        pc = 0x6fc83a; continue;
      case 0x6fc83a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc83a: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc83d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fc843: push 0
        R.push((R.edx >>> 0)); // 6fc845: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc846: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fc849: push edx
        R.push((R.ecx >>> 0)); // 6fc84a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc84b: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 6fc84e: push ecx
        R.push((R.eax >>> 0)); // 6fc84f: push eax
        R.push(0x21cd); // 6fc850: push 0x21cd
        pc = 0x6fc855; continue;
      case 0x6fc855:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fc855: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc85b: call 0x6d6f70
        R.m.w8(((R.ebp + 0xfd) | 0) >>> 0, 0x1); // 6fc860: mov byte ptr [ebp + 0xfd], 1
        pc = 0x6fc867; continue;
      case 0x6fc867:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc867: mov cl, byte ptr [ebp + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fc86a: inc cl
        R.m.w8(((R.ebp + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fc86c: mov byte ptr [ebp + 5], cl
        R.ecx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc86f: mov ecx, dword ptr [ebp + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fc875: test ecx, ecx
        if (R.zf) { pc = 0x6fc881; continue; } // 6fc877: je 0x6fc881
        pc = 0x6fc879; continue;
      case 0x6fc879:
        R.push((R.ebp >>> 0)); // 6fc879: push ebp
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fc87a: call 0x6c38c0
        pc = 0x6fc883; continue; // 6fc87f: jmp 0x6fc883
      case 0x6fc881:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fc881: xor eax, eax
        pc = 0x6fc883; continue;
      case 0x6fc883:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fc883: test al, 4
        if (!R.zf) { pc = 0x6fc8ba; continue; } // 6fc885: jne 0x6fc8ba
        pc = 0x6fc887; continue;
      case 0x6fc887:
        R.ecx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc887: mov ecx, dword ptr [ebp + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fc88d: test ecx, ecx
        if (R.zf) { pc = 0x6fc899; continue; } // 6fc88f: je 0x6fc899
        pc = 0x6fc891; continue;
      case 0x6fc891:
        R.push((R.ebp >>> 0)); // 6fc891: push ebp
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fc892: call 0x6c38c0
        pc = 0x6fc89b; continue; // 6fc897: jmp 0x6fc89b
      case 0x6fc899:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6fc899: xor eax, eax
        pc = 0x6fc89b; continue;
      case 0x6fc89b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6fc89b: test al, 2
        if (!R.zf) { pc = 0x6fc8ba; continue; } // 6fc89d: jne 0x6fc8ba
        pc = 0x6fc89f; continue;
      case 0x6fc89f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc89f: mov bl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6fc8a3: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc8a5: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6fc8a7: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffb0, 32)) | 0; // 6fc8a9: and edx, 0xffffffb0
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 6fc8ac: add edx, 0xc8
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6fc8b2: shl edx, 1
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6fc8b4: add word ptr [ebp + 0x35], dx
        pc = 0x6fc8cf; continue; // 6fc8b8: jmp 0x6fc8cf
      case 0x6fc8ba:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc8ba: mov bl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6fc8be: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc8c0: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6fc8c2: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xb0, 8)) & 0xff) << 0)) | 0; // 6fc8c4: and al, 0xb0
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 6fc8c6: add eax, 0xc8
        R.m.w16(((R.ebp + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6fc8cb: add word ptr [ebp + 0x35], ax
        pc = 0x6fc8cf; continue;
      case 0x6fc8cf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc8cf: mov cl, byte ptr [esp + 0x3a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc8d3: mov dl, byte ptr [esi + 0x2b]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc8d6: add dl, cl
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fc8d8: mov byte ptr [esi + 0x2b], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc8db: mov dl, byte ptr [ebp + 0x27]
        R.eax = (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc8de: movsx eax, byte ptr [ebp + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc8e5: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6fc8e7: sbb dl, dl
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 6fc8e9: and edx, 0xb
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc8ec: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fc8ef: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 6fc8f1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fc8f2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fc8f4: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc8f6: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fc8f9: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc8fc: movsx eax, byte ptr [ebp + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fc903: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fc906: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fc907: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fc909: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fc90b: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fc90e: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6fc910: fld dword ptr [ecx*4 + 0xa15e44]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6fc917: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fc91d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fc91f: test ah, 0x41
        if (!R.zf) { pc = 0x6fc934; continue; } // 6fc922: jne 0x6fc934
        pc = 0x6fc924; continue;
      case 0x6fc924:
        R.ecx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 6fc924: mov ecx, dword ptr [ebp + 0x19e]
        R.push((R.ebp >>> 0)); // 6fc92a: push ebp
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 6fc92b: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc930: test al, al
        if (R.zf) { pc = 0x6fc93e; continue; } // 6fc932: je 0x6fc93e
        pc = 0x6fc934; continue;
      case 0x6fc934:
        R.sub(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0x0, 16); // 6fc934: cmp word ptr [esi + 0x29], 0
        if (R.cLE) { pc = 0x6fc93e; continue; } // 6fc939: jle 0x6fc93e
        pc = 0x6fc93b; continue;
      case 0x6fc93b:
        R.m.w8(((R.ebp + 0x6) | 0) >>> 0, R.incdec(R.m.u8(((R.ebp + 0x6) | 0) >>> 0), 1, 8)); // 6fc93b: inc byte ptr [ebp + 6]
        pc = 0x6fc93e; continue;
      case 0x6fc93e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6fc93e: test bl, bl
        if (R.zf) { pc = 0x6fc083; continue; } // 6fc940: je 0x6fc083
        pc = 0x6fc946; continue;
      case 0x6fc946:
        R.push(0x7); // 6fc946: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc948: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc94d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fc950: test eax, eax
        if (!R.zf) { pc = 0x6fc083; continue; } // 6fc952: jne 0x6fc083
        pc = 0x6fc958; continue;
      case 0x6fc958:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc958: mov cl, byte ptr [ebp + 0x2e]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fc95b: mov esi, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fc961: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc962: mov al, byte ptr [ebp + 0x27]
        R.push(0xffffffff); // 6fc965: push -1
        R.push(0xffffffff); // 6fc967: push -1
        R.push((R.eax >>> 0)); // 6fc969: push eax
        R.push((R.ecx >>> 0)); // 6fc96a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6fc96b: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 6fc971: push esi
        R.push(0x1f41); // 6fc972: push 0x1f41
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fc977: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 6fc97c: pop edi
        R.esi = (R.pop()) | 0; // 6fc97d: pop esi
        R.ebp = (R.pop()) | 0; // 6fc97e: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fc97f: xor al, al
        R.ebx = (R.pop()) | 0; // 6fc981: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 6fc982: add esp, 0x26c
        return R.ret(7); // 6fc988: ret 0x1c
      case 0x6fc98b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc98b: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc98e: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc990: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6fc9b4; continue; } // 6fc996: jne 0x6fc9b4
        pc = 0x6fc998; continue;
      case 0x6fc998:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc998: cmp al, 2
        if (R.cL) { pc = 0x6fc9ce; continue; } // 6fc99a: jl 0x6fc9ce
        pc = 0x6fc99c; continue;
      case 0x6fc99c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc99c: cmp al, 6
        if (!R.cLE) { pc = 0x6fc9ce; continue; } // 6fc99e: jg 0x6fc9ce
        pc = 0x6fc9a0; continue;
      case 0x6fc9a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc9a0: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fc9a6: cmp al, 0xa
        if (R.cL) { pc = 0x6fc9ce; continue; } // 6fc9a8: jl 0x6fc9ce
        pc = 0x6fc9aa; continue;
      case 0x6fc9aa:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fc9aa: cmp al, 0xb
        if (R.cLE) { pc = 0x6fcaa7; continue; } // 6fc9ac: jle 0x6fcaa7
        pc = 0x6fc9b2; continue;
      case 0x6fc9b2:
        pc = 0x6fc9ce; continue; // 6fc9b2: jmp 0x6fc9ce
      case 0x6fc9b4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fc9b4: cmp al, 2
        if (R.cL) { pc = 0x6fc9ce; continue; } // 6fc9b6: jl 0x6fc9ce
        pc = 0x6fc9b8; continue;
      case 0x6fc9b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fc9b8: cmp al, 6
        if (!R.cLE) { pc = 0x6fc9ce; continue; } // 6fc9ba: jg 0x6fc9ce
        pc = 0x6fc9bc; continue;
      case 0x6fc9bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fc9bc: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fc9c2: test al, al
        if (R.cL) { pc = 0x6fc9ce; continue; } // 6fc9c4: jl 0x6fc9ce
        pc = 0x6fc9c6; continue;
      case 0x6fc9c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fc9c6: cmp al, 1
        if (R.cLE) { pc = 0x6fcaa7; continue; } // 6fc9c8: jle 0x6fcaa7
        pc = 0x6fc9ce; continue;
      case 0x6fc9ce:
        R.edx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fc9ce: movsx edx, word ptr [esi + 0x31]
        R.push((R.edx >>> 0)); // 6fc9d2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fc9d3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fc9d8: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6fc9db: cmp eax, -0xa
        if (!R.cL) { pc = 0x6fcaa7; continue; } // 6fc9de: jge 0x6fcaa7
        pc = 0x6fc9e4; continue;
      case 0x6fc9e4:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 6fc9e4: fld dword ptr [esi + 0x1a2]
        R.st[0] = R.st[0] * 1.0499999523162842; // 6fc9ea: fmul dword ptr [0x96d3b8]
        R.edx = (0x19) | 0; // 6fc9f0: mov edx, 0x19
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6fc9f5: fst dword ptr [esi + 0x1a2]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6fc9fb: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fc9fe: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fca02: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 6fca04: shl edx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6fca06: mov dword ptr [esp + 0x1c], edx
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 6fca0a: fild dword ptr [esp + 0x1c]
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6fca0e: fstp dword ptr [esp + 0x2c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x2c) | 0))); // 6fca12: fcom dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fca16: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fca18: test ah, 0x41
        if (R.zf) { pc = 0x6fca23; continue; } // 6fca1b: je 0x6fca23
        pc = 0x6fca1d; continue;
      case 0x6fca1d:
        R.fpop(); // 6fca1d: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x2c) | 0))); // 6fca1f: fld dword ptr [esp + 0x2c]
        pc = 0x6fca23; continue;
      case 0x6fca23:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 6fca23: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 6fca29: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fca2f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6fca31: test ah, 0x41
        if (!R.zf) { pc = 0x6fca40; continue; } // 6fca34: jne 0x6fca40
        pc = 0x6fca36; continue;
      case 0x6fca36:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 6fca36: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x6fca40; continue;
      case 0x6fca40:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fca40: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fca43: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fca49: test cl, cl
        R.push(0x0); // 6fca4b: push 0
        R.push(0xffffffff); // 6fca4d: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fca4f: sete cl
        R.push(0xffffffff); // 6fca52: push -1
        R.push((R.ecx >>> 0)); // 6fca54: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fca55: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6fca5b: push -1
        R.push((R.eax >>> 0)); // 6fca5d: push eax
        R.push(0x211d); // 6fca5e: push 0x211d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fca63: call 0x6d6f70
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6fca68: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fca6b: movsx eax, byte ptr [edx + 0x5a]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6fca6f: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0xa) | 0)) | 0; // 6fca72: lea ecx, [eax*4 + 0xa]
        R.push((R.ecx >>> 0)); // 6fca79: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fca7a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fca7f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fca82: test eax, eax
        if (!R.zf) { pc = 0x6fcaa7; continue; } // 6fca84: jne 0x6fcaa7
        pc = 0x6fca86; continue;
      case 0x6fca86:
        R.push(0x3); // 6fca86: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fca88: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fca8d: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6fca90: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fca92: neg al
        R.push((R.eax >>> 0)); // 6fca94: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6fca95: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fca9a: test al, al
        if (R.zf) { pc = 0x6fcaa7; continue; } // 6fca9c: je 0x6fcaa7
        pc = 0x6fca9e; continue;
      case 0x6fca9e:
        R.push(0x0); // 6fca9e: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6fcaa0: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcaa2: call 0x6eecb0
        pc = 0x6fcaa7; continue;
      case 0x6fcaa7:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcaa7: mov edx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fcaad: mov cx, word ptr [esp + 0x3c]
        R.m.w32(((R.edx + 0xf576) | 0) >>> 0, (R.esi >>> 0)); // 6fcab2: mov dword ptr [edx + 0xf576], esi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcab8: mov eax, dword ptr [esi + 0x19e]
        R.m.w16(((R.eax + 0x8d4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6fcabe: mov word ptr [eax + 0x8d4a], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcac5: mov al, byte ptr [esi + 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6fcac8: inc al
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fcaca: mov byte ptr [esi + 1], al
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6fcacd: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcad0: movsx eax, byte ptr [edx + 0x5a]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6fcad4: lea eax, [eax + eax*4]
        R.ecx = (((R.eax * 4 + 0xa) | 0)) | 0; // 6fcad7: lea ecx, [eax*4 + 0xa]
        R.push((R.ecx >>> 0)); // 6fcade: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcadf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcae4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fcae7: test eax, eax
        if (!R.zf) { pc = 0x6fcb0f; continue; } // 6fcae9: jne 0x6fcb0f
        pc = 0x6fcaeb; continue;
      case 0x6fcaeb:
        R.push(0x3); // 6fcaeb: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcaed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcaf2: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6fcaf5: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fcaf7: neg al
        R.push((R.eax >>> 0)); // 6fcaf9: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcafa: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcaff: test al, al
        if (R.zf) { pc = 0x6fcb0f; continue; } // 6fcb01: je 0x6fcb0f
        pc = 0x6fcb03; continue;
      case 0x6fcb03:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6fcb03: xor ebp, ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 6fcb05: mov ecx, esi
        R.push((R.ebp >>> 0)); // 6fcb07: push ebp
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcb08: call 0x6eecb0
        pc = 0x6fcb11; continue; // 6fcb0d: jmp 0x6fcb11
      case 0x6fcb0f:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6fcb0f: xor ebp, ebp
        pc = 0x6fcb11; continue;
      case 0x6fcb11:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb11: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u32(((R.eax + 0xf582) | 0) >>> 0), (R.ebp >>> 0), 32); // 6fcb17: cmp dword ptr [eax + 0xf582], ebp
        if (R.zf) { pc = 0x6fcb61; continue; } // 6fcb1d: je 0x6fcb61
        pc = 0x6fcb1f; continue;
      case 0x6fcb1f:
        R.edx = (((R.m.u8(((R.eax + 0x1a7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcb1f: movsx edx, byte ptr [eax + 0x1a7]
        R.m.w32(((R.eax + 0x4786) | 0) >>> 0, (R.ebp >>> 0)); // 6fcb26: mov dword ptr [eax + 0x4786], ebp
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb2c: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 6fcb32: mov dword ptr [esp + 0x24], edx
        R.m.w8(((R.eax + 0x8eae) | 0) >>> 0, 0xff); // 6fcb36: mov byte ptr [eax + 0x8eae], 0xff
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb3d: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0xf582) | 0) >>> 0, (R.ebp >>> 0)); // 6fcb43: mov dword ptr [ecx + 0xf582], ebp
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb49: mov edx, dword ptr [esi + 0x19e]
        R.m.w8(((R.edx + 0x1a7) | 0) >>> 0, 0x0); // 6fcb4f: mov byte ptr [edx + 0x1a7], 0
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6fcb56: mov word ptr [esi + 0x29], bp
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6fcb5a: mov word ptr [esi + 0x19c], bp
        pc = 0x6fcb61; continue;
      case 0x6fcb61:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6fcb61: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb65: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ebx >>> 0)) | 0; // 6fcb6b: mov ecx, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcb6d: sub ecx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcb6f: mov dl, byte ptr [esp + 0x280]
        R.m.w16(((R.eax + 0x8ed6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6fcb76: mov word ptr [eax + 0x8ed6], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcb7d: mov cl, byte ptr [esp + 0x284]
        R.m.w8(((R.eax + 0x8eb9) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fcb84: mov byte ptr [eax + 0x8eb9], dl
        R.m.w8(((R.eax + 0x8ea6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fcb8a: mov byte ptr [eax + 0x8ea6], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcb90: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcb96: movsx edx, byte ptr [eax + 0x8ea9]
        R.eax = (((R.m.u8(((R.eax + 0x4756) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcb9d: movsx eax, byte ptr [eax + 0x4756]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6fcba4: mov dword ptr [esp + 0x3c], edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6fcba8: dec eax
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 6fcba9: fild dword ptr [esp + 0x3c]
        R.sub((R.eax >>> 0), 0x3, 32); // 6fcbad: cmp eax, 3
        R.st[0] = R.st[0] * 0.3; // 6fcbb0: fmul qword ptr [0x968e80]
        R.st[0] = R.st[0] + 1.0; // 6fcbb6: fadd qword ptr [0x967890]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6fcbbc: fstp dword ptr [esp + 0x14]
        if (!R.cBE) { pc = 0x6fcbfb; continue; } // 6fcbc0: ja 0x6fcbfb
        pc = 0x6fcbc2; continue;
      case 0x6fcbc2:
        pc = [0x6fcbc9, 0x6fcbd5, 0x6fcbe1, 0x6fcbed][R.eax >>> 0]; continue; // 6fcbc2: jmp dword ptr [eax*4 + 0x700240]
      case 0x6fcbc9:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcbc9: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.2000000476837158; // 6fcbcd: fmul dword ptr [0x96d7bc]
        pc = 0x6fcbf7; continue; // 6fcbd3: jmp 0x6fcbf7
      case 0x6fcbd5:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcbd5: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.399999976158142; // 6fcbd9: fmul dword ptr [0x96d3d4]
        pc = 0x6fcbf7; continue; // 6fcbdf: jmp 0x6fcbf7
      case 0x6fcbe1:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcbe1: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.600000023841858; // 6fcbe5: fmul dword ptr [0x96d7b8]
        pc = 0x6fcbf7; continue; // 6fcbeb: jmp 0x6fcbf7
      case 0x6fcbed:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcbed: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1.7999999523162842; // 6fcbf1: fmul dword ptr [0x96d7b4]
        pc = 0x6fcbf7; continue;
      case 0x6fcbf7:
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 6fcbf7: fstp dword ptr [esp + 0x14]
        pc = 0x6fcbfb; continue;
      case 0x6fcbfb:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcbfb: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x14) | 0)); // 6fcbff: fmul dword ptr [esp + 0x14]
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6fcc03: movsx ebx, bx
        R.st[0] = R.st[0] * 10.0; // 6fcc06: fmul dword ptr [0x968a78]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6fcc0c: mov dword ptr [esp + 0x1c], ebx
        R.ftol(); // 6fcc10: call 0x945640
        R.push((R.eax >>> 0)); // 6fcc15: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcc16: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fcc1b: movsx ecx, word ptr [esp + 0x44]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fcc20: sub ebx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcc22: add esp, 4
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6fcc25: cmp ebx, eax
        if (!R.cL) { pc = 0x6fcda1; continue; } // 6fcc27: jge 0x6fcda1
        pc = 0x6fcc2d; continue;
      case 0x6fcc2d:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 6fcc2d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6fcc31: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 6fcc35: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 6fcc3b: fmul qword ptr [0x968968]
        R.ftol(); // 6fcc41: call 0x945640
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcc46: movsx ebp, al
        R.push((R.ebp >>> 0)); // 6fcc49: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcc4a: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcc4f: mov bl, byte ptr [esp + 0x298]
        R.push((R.ebp >>> 0)); // 6fcc56: push ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fcc57: sub bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcc59: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcc5e: mov ecx, dword ptr [esi + 0x19e]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fcc64: add esp, 8
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fcc67: add bl, al
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fcc69: test ecx, ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fcc6b: mov byte ptr [esp + 0x3c], bl
        if (R.zf) { pc = 0x6fcca4; continue; } // 6fcc6f: je 0x6fcca4
        pc = 0x6fcc71; continue;
      case 0x6fcc71:
        R.push((R.esi >>> 0)); // 6fcc71: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcc72: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fcc77: cmp ax, 1
        if (!R.zf) { pc = 0x6fcca4; continue; } // 6fcc7b: jne 0x6fcca4
        pc = 0x6fcc7d; continue;
      case 0x6fcc7d:
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 6fcc7d: movsx eax, word ptr [esi + 0x29]
        R.eax = (R.add((R.eax >>> 0), 0x190, 32)) | 0; // 6fcc81: add eax, 0x190
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6fcc86: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6fcc89: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 6fcc8c: shl eax, 1
        R.push((R.eax >>> 0)); // 6fcc8e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcc8f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcc94: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fcc97: test eax, eax
        if (R.zf) { pc = 0x6fcca4; continue; } // 6fcc99: je 0x6fcca4
        pc = 0x6fcc9b; continue;
      case 0x6fcc9b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcc9b: mov cl, byte ptr [esp + 0x298]
        pc = 0x6fccc8; continue; // 6fcca2: jmp 0x6fccc8
      case 0x6fcca4:
        R.push((R.ebp >>> 0)); // 6fcca4: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcca5: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 6fccaa: mov edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x29c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fccac: mov al, byte ptr [esp + 0x29c]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fccb3: sub al, dl
        R.push((R.ebp >>> 0)); // 6fccb5: push ebp
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fccb6: mov byte ptr [esp + 0x43], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fccba: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fccbf: mov cl, byte ptr [esp + 0x43]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6fccc3: add esp, 8
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fccc6: add cl, al
        pc = 0x6fccc8; continue;
      case 0x6fccc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fccc8: mov al, byte ptr [esp + 0x294]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6fcccf: mov byte ptr [esp + 0x14], cl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fccd3: cmp bl, al
        if (!R.zf) { pc = 0x6fcce8; continue; } // 6fccd5: jne 0x6fcce8
        pc = 0x6fccd7; continue;
      case 0x6fccd7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fccd7: mov dl, byte ptr [esp + 0x298]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6fccde: mov al, cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fcce0: cmp al, dl
        if (R.zf) { pc = 0x6fcda1; continue; } // 6fcce2: je 0x6fcda1
        pc = 0x6fcce8; continue;
      case 0x6fcce8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fcce8: test edi, edi
        if (R.zf) { pc = 0x6fcd66; continue; } // 6fccea: je 0x6fcd66
        pc = 0x6fccec; continue;
      case 0x6fccec:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fccec: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fccf2: test ecx, ecx
        if (R.zf) { pc = 0x6fcd09; continue; } // 6fccf4: je 0x6fcd09
        pc = 0x6fccf6; continue;
      case 0x6fccf6:
        R.push((R.esi >>> 0)); // 6fccf6: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fccf7: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fccfc: cmp ax, 1
        if (!R.zf) { pc = 0x6fcd09; continue; } // 6fcd00: jne 0x6fcd09
        pc = 0x6fcd02; continue;
      case 0x6fcd02:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffce, 16)); // 6fcd02: add word ptr [esi + 0x35], -0x32
        pc = 0x6fcd43; continue; // 6fcd07: jmp 0x6fcd43
      case 0x6fcd09:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcd09: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fcd0c: cmp al, 1
        if (!R.zf) { pc = 0x6fcd1a; continue; } // 6fcd0e: jne 0x6fcd1a
        pc = 0x6fcd10; continue;
      case 0x6fcd10:
        R.sub(R.m.u8(((R.esp + 0x284) | 0) >>> 0), 0x6, 8); // 6fcd10: cmp byte ptr [esp + 0x284], 6
        if (!R.cL) { pc = 0x6fcd28; continue; } // 6fcd18: jge 0x6fcd28
        pc = 0x6fcd1a; continue;
      case 0x6fcd1a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcd1a: test al, al
        if (!R.zf) { pc = 0x6fcd43; continue; } // 6fcd1c: jne 0x6fcd43
        pc = 0x6fcd1e; continue;
      case 0x6fcd1e:
        R.sub(R.m.u8(((R.esp + 0x284) | 0) >>> 0), 0x6, 8); // 6fcd1e: cmp byte ptr [esp + 0x284], 6
        if (!R.cL) { pc = 0x6fcd43; continue; } // 6fcd26: jge 0x6fcd43
        pc = 0x6fcd28; continue;
      case 0x6fcd28:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fcd28: cmp al, 1
        if (!R.zf) { pc = 0x6fcd33; continue; } // 6fcd2a: jne 0x6fcd33
        pc = 0x6fcd2c; continue;
      case 0x6fcd2c:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x6, 8); // 6fcd2c: cmp byte ptr [esp + 0x14], 6
        if (!R.cL) { pc = 0x6fcd3e; continue; } // 6fcd31: jge 0x6fcd3e
        pc = 0x6fcd33; continue;
      case 0x6fcd33:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcd33: test al, al
        if (!R.zf) { pc = 0x6fcd43; continue; } // 6fcd35: jne 0x6fcd43
        pc = 0x6fcd37; continue;
      case 0x6fcd37:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x6, 8); // 6fcd37: cmp byte ptr [esp + 0x14], 6
        if (!R.cL) { pc = 0x6fcd43; continue; } // 6fcd3c: jge 0x6fcd43
        pc = 0x6fcd3e; continue;
      case 0x6fcd3e:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff92, 16)); // 6fcd3e: add word ptr [esi + 0x35], -0x6e
        pc = 0x6fcd43; continue;
      case 0x6fcd43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcd43: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fcd4a: cmp al, 8
        if (R.zf) { pc = 0x6fcd61; continue; } // 6fcd4c: je 0x6fcd61
        pc = 0x6fcd4e; continue;
      case 0x6fcd4e:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fcd4e: cmp al, 7
        if (R.zf) { pc = 0x6fcd61; continue; } // 6fcd50: je 0x6fcd61
        pc = 0x6fcd52; continue;
      case 0x6fcd52:
        R.sub(((R.eax >>> 0) & 0xff), 0x5e, 8); // 6fcd52: cmp al, 0x5e
        if (R.zf) { pc = 0x6fcd61; continue; } // 6fcd54: je 0x6fcd61
        pc = 0x6fcd56; continue;
      case 0x6fcd56:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fcd56: cmp al, 6
        if (R.zf) { pc = 0x6fcd61; continue; } // 6fcd58: je 0x6fcd61
        pc = 0x6fcd5a; continue;
      case 0x6fcd5a:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff9c, 16)); // 6fcd5a: add word ptr [esi + 0x35], -0x64
        pc = 0x6fcd66; continue; // 6fcd5f: jmp 0x6fcd66
      case 0x6fcd61:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff1, 16)); // 6fcd61: add word ptr [esi + 0x35], -0xf
        pc = 0x6fcd66; continue;
      case 0x6fcd66:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcd66: mov al, byte ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fcd6a: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6fcd6e: mov edx, dword ptr [esp + 0x3c]
        R.m.w8(((R.esp + 0x298) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fcd72: mov byte ptr [esp + 0x298], al
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 6fcd79: mov eax, dword ptr [esp + 0x284]
        R.push((R.ecx >>> 0)); // 6fcd80: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 6fcd81: mov ecx, dword ptr [esp + 0x284]
        R.push((R.edx >>> 0)); // 6fcd88: push edx
        R.push((R.eax >>> 0)); // 6fcd89: push eax
        R.push((R.ecx >>> 0)); // 6fcd8a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcd8b: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x2a4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fcd91: mov byte ptr [esp + 0x2a4], bl
        R.call(0x6cc4e0, { n: 4, thisEcx: false, calleeClean: true, float: true }); // 6fcd98: call 0x6cc4e0
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6fcd9d: fstp dword ptr [esp + 0x18]
        pc = 0x6fcda1; continue;
      case 0x6fcda1:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fcda1: test edi, edi
        if (R.zf) { pc = 0x6fce6e; continue; } // 6fcda3: je 0x6fce6e
        pc = 0x6fcda9; continue;
      case 0x6fcda9:
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6fcda9: mov edx, dword ptr [esp + 0x28c]
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 6fcdb0: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x6fcdf7; continue; } // 6fcdb3: je 0x6fcdf7
        pc = 0x6fcdb5; continue;
      case 0x6fcdb5:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fcdb5: mov eax, dword ptr [esp + 0x298]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcdbc: mov cl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fcdbf: push eax
        R.push((R.ecx >>> 0)); // 6fcdc0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcdc1: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 6fcdc7: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcdcc: test al, al
        if (R.zf) { pc = 0x6fcdf7; continue; } // 6fcdce: je 0x6fcdf7
        pc = 0x6fcdd0; continue;
      case 0x6fcdd0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcdd0: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fcdd6: test ecx, ecx
        if (R.zf) { pc = 0x6fcdf0; continue; } // 6fcdd8: je 0x6fcdf0
        pc = 0x6fcdda; continue;
      case 0x6fcdda:
        R.push((R.esi >>> 0)); // 6fcdda: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcddb: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fcde0: cmp ax, 1
        if (!R.zf) { pc = 0x6fcdf0; continue; } // 6fcde4: jne 0x6fcdf0
        pc = 0x6fcde6; continue;
      case 0x6fcde6:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfff3, 16)); // 6fcde6: add word ptr [esi + 0x35], -0xd
        pc = 0x6fce73; continue; // 6fcdeb: jmp 0x6fce73
      case 0x6fcdf0:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffec, 16)); // 6fcdf0: add word ptr [esi + 0x35], -0x14
        pc = 0x6fce73; continue; // 6fcdf5: jmp 0x6fce73
      case 0x6fcdf7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcdf7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fcdfd: test ecx, ecx
        if (R.zf) { pc = 0x6fce14; continue; } // 6fcdff: je 0x6fce14
        pc = 0x6fce01; continue;
      case 0x6fce01:
        R.push((R.esi >>> 0)); // 6fce01: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fce02: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fce07: cmp ax, 1
        if (!R.zf) { pc = 0x6fce14; continue; } // 6fce0b: jne 0x6fce14
        pc = 0x6fce0d; continue;
      case 0x6fce0d:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffbe, 16)); // 6fce0d: add word ptr [esi + 0x35], -0x42
        pc = 0x6fce54; continue; // 6fce12: jmp 0x6fce54
      case 0x6fce14:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fce14: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fce17: cmp al, 1
        if (!R.zf) { pc = 0x6fce25; continue; } // 6fce19: jne 0x6fce25
        pc = 0x6fce1b; continue;
      case 0x6fce1b:
        R.sub(R.m.u8(((R.esp + 0x284) | 0) >>> 0), 0x6, 8); // 6fce1b: cmp byte ptr [esp + 0x284], 6
        if (!R.cL) { pc = 0x6fce33; continue; } // 6fce23: jge 0x6fce33
        pc = 0x6fce25; continue;
      case 0x6fce25:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fce25: test al, al
        if (!R.zf) { pc = 0x6fce54; continue; } // 6fce27: jne 0x6fce54
        pc = 0x6fce29; continue;
      case 0x6fce29:
        R.sub(R.m.u8(((R.esp + 0x284) | 0) >>> 0), 0x6, 8); // 6fce29: cmp byte ptr [esp + 0x284], 6
        if (!R.cL) { pc = 0x6fce54; continue; } // 6fce31: jge 0x6fce54
        pc = 0x6fce33; continue;
      case 0x6fce33:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fce33: cmp al, 1
        if (!R.zf) { pc = 0x6fce41; continue; } // 6fce35: jne 0x6fce41
        pc = 0x6fce37; continue;
      case 0x6fce37:
        R.sub(R.m.u8(((R.esp + 0x298) | 0) >>> 0), 0x6, 8); // 6fce37: cmp byte ptr [esp + 0x298], 6
        if (!R.cL) { pc = 0x6fce4f; continue; } // 6fce3f: jge 0x6fce4f
        pc = 0x6fce41; continue;
      case 0x6fce41:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fce41: test al, al
        if (!R.zf) { pc = 0x6fce54; continue; } // 6fce43: jne 0x6fce54
        pc = 0x6fce45; continue;
      case 0x6fce45:
        R.sub(R.m.u8(((R.esp + 0x298) | 0) >>> 0), 0x6, 8); // 6fce45: cmp byte ptr [esp + 0x298], 6
        if (!R.cL) { pc = 0x6fce54; continue; } // 6fce4d: jge 0x6fce54
        pc = 0x6fce4f; continue;
      case 0x6fce4f:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff9c, 16)); // 6fce4f: add word ptr [esi + 0x35], -0x64
        pc = 0x6fce54; continue;
      case 0x6fce54:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fce54: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fce5b: cmp al, 8
        if (R.zf) { pc = 0x6fcdf0; continue; } // 6fce5d: je 0x6fcdf0
        pc = 0x6fce5f; continue;
      case 0x6fce5f:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fce5f: cmp al, 7
        if (R.zf) { pc = 0x6fcdf0; continue; } // 6fce61: je 0x6fcdf0
        pc = 0x6fce63; continue;
      case 0x6fce63:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fce63: cmp al, 6
        if (R.zf) { pc = 0x6fcdf0; continue; } // 6fce65: je 0x6fcdf0
        pc = 0x6fce67; continue;
      case 0x6fce67:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffb8, 16)); // 6fce67: add word ptr [esi + 0x35], -0x48
        pc = 0x6fce73; continue; // 6fce6c: jmp 0x6fce73
      case 0x6fce6e:
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xffdc, 16)); // 6fce6e: add word ptr [esi + 0x35], -0x24
        pc = 0x6fce73; continue;
      case 0x6fce73:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6fce73: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 6fce7a: cmp ax, 0x12
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fce7e: je 0x6fd2a6
        pc = 0x6fce84; continue;
      case 0x6fce84:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 6fce84: cmp ax, 0x11
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fce88: je 0x6fd2a6
        pc = 0x6fce8e; continue;
      case 0x6fce8e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 6fce8e: cmp ax, 0x10
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fce92: je 0x6fd2a6
        pc = 0x6fce98; continue;
      case 0x6fce98:
        R.sub(((R.eax >>> 0) & 0xffff), 0xf, 16); // 6fce98: cmp ax, 0xf
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fce9c: je 0x6fd2a6
        pc = 0x6fcea2; continue;
      case 0x6fcea2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcea2: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fcea9: cmp al, 8
        if (R.zf) { pc = 0x6fd5bf; continue; } // 6fceab: je 0x6fd5bf
        pc = 0x6fceb1; continue;
      case 0x6fceb1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fceb1: cmp al, 6
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fceb3: je 0x6fd2a6
        pc = 0x6fceb9; continue;
      case 0x6fceb9:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fceb9: cmp al, 7
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fcebb: je 0x6fd2a6
        pc = 0x6fcec1; continue;
      case 0x6fcec1:
        R.sub(((R.eax >>> 0) & 0xff), 0x5e, 8); // 6fcec1: cmp al, 0x5e
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fcec3: je 0x6fd2a6
        pc = 0x6fcec9; continue;
      case 0x6fcec9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcec9: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcecd: test al, al
        if (!R.zf) { pc = 0x6fd2a6; continue; } // 6fcecf: jne 0x6fd2a6
        pc = 0x6fced5; continue;
      case 0x6fced5:
        R.push(0x14); // 6fced5: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fced7: call 0x90cfc0
        R.edx = (0x1e) | 0; // 6fcedc: mov edx, 0x1e
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcee1: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fcee4: sub edx, eax
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcee6: movsx eax, byte ptr [esp + 0x12]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6fceeb: cmp eax, edx
        if (R.cL) { pc = 0x6fd2a6; continue; } // 6fceed: jl 0x6fd2a6
        pc = 0x6fcef3; continue;
      case 0x6fcef3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fcef3: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 6fcef9: cmp byte ptr [ecx + 0x8ea9], 3
        if (!R.cL) { pc = 0x6fd2a6; continue; } // 6fcf00: jge 0x6fd2a6
        pc = 0x6fcf06; continue;
      case 0x6fcf06:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fcf06: test ecx, ecx
        if (R.zf) { pc = 0x6fcf1a; continue; } // 6fcf08: je 0x6fcf1a
        pc = 0x6fcf0a; continue;
      case 0x6fcf0a:
        R.push((R.esi >>> 0)); // 6fcf0a: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fcf0b: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fcf10: cmp ax, 1
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fcf14: je 0x6fd2a6
        pc = 0x6fcf1a; continue;
      case 0x6fcf1a:
        R.push(0x3); // 6fcf1a: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fcf1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fcf21: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fcf24: test eax, eax
        if (!R.zf) { pc = 0x6fd2a6; continue; } // 6fcf26: jne 0x6fd2a6
        pc = 0x6fcf2c; continue;
      case 0x6fcf2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcf2c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcf2f: test al, al
        if (!R.zf) { pc = 0x6fcf65; continue; } // 6fcf31: jne 0x6fcf65
        pc = 0x6fcf33; continue;
      case 0x6fcf33:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcf33: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6fcf3a: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6fcf3d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fcf3e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcf40: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcf42: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fcf45: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcf48: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fcf4f: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fcf52: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fcf53: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcf55: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcf57: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcf5a: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6fcf5c: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6fcf70; continue; // 6fcf63: jmp 0x6fcf70
      case 0x6fcf65:
        R.push(0x0); // 6fcf65: push 0
        R.push(0x4); // 6fcf67: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6fcf69: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6fcf6b: call 0x6f09b0
        pc = 0x6fcf70; continue;
      case 0x6fcf70:
        R.st[0] = R.st[0] * 9.0; // 6fcf70: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 6fcf76: fadd qword ptr [0x968e18]
        R.ftol(); // 6fcf7c: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcf81: movsx ecx, al
        R.eax = (0x66666667) | 0; // 6fcf84: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fcf89: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fcf8b: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6fcf8d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6fcf8f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6fcf92: add edx, eax
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 6fcf94: lea ecx, [edx + edx*4]
        R.sub((R.ecx >>> 0), 0x1, 32); // 6fcf97: cmp ecx, 1
        if (!R.cL) { pc = 0x6fcfa0; continue; } // 6fcf9a: jge 0x6fcfa0
        pc = 0x6fcf9c; continue;
      case 0x6fcf9c:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6fcf9c: mov bl, 1
        pc = 0x6fd010; continue; // 6fcf9e: jmp 0x6fd010
      case 0x6fcfa0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fcfa0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fcfa3: test al, al
        if (!R.zf) { pc = 0x6fcfd9; continue; } // 6fcfa5: jne 0x6fcfd9
        pc = 0x6fcfa7; continue;
      case 0x6fcfa7:
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcfa7: movsx eax, byte ptr [esi + 0x103]
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 6fcfae: sub eax, 0xb
        R.edx = R.eax < 0 ? -1 : 0; // 6fcfb1: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fcfb2: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcfb4: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcfb6: movsx eax, al
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6fcfb9: lea ecx, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fcfbc: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fcfc3: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fcfc6: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fcfc7: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcfc9: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcfcb: movsx edx, al
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fcfce: add ecx, edx
        R.fpush(R.f32(((R.ecx * 4 + 0xa15e44) | 0))); // 6fcfd0: fld dword ptr [ecx*4 + 0xa15e44]
        pc = 0x6fcfe4; continue; // 6fcfd7: jmp 0x6fcfe4
      case 0x6fcfd9:
        R.push(0x0); // 6fcfd9: push 0
        R.push(0x4); // 6fcfdb: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6fcfdd: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6fcfdf: call 0x6f09b0
        pc = 0x6fcfe4; continue;
      case 0x6fcfe4:
        R.st[0] = R.st[0] * 9.0; // 6fcfe4: fmul dword ptr [0x96d754]
        R.st[0] = R.st[0] + 2.5; // 6fcfea: fadd qword ptr [0x968e18]
        R.ftol(); // 6fcff0: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fcff5: movsx ecx, al
        R.eax = (0x66666667) | 0; // 6fcff8: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6fcffd: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6fcfff: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6fd001: mov ecx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 6fd003: mov eax, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6fd005: shr ecx, 0x1f
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6fd008: add eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 6fd00a: mov dl, 5
        { const p = ((R.eax << 24) >> 24) * ((((R.edx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 6fd00c: imul dl
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6fd00e: mov bl, al
        pc = 0x6fd010; continue;
      case 0x6fd010:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd010: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd013: test al, al
        if (!R.zf) { pc = 0x6fd022; continue; } // 6fd015: jne 0x6fd022
        pc = 0x6fd017; continue;
      case 0x6fd017:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd017: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x7, 8); // 6fd01d: cmp dl, 7
        if (!R.cLE) { pc = 0x6fd039; continue; } // 6fd020: jg 0x6fd039
        pc = 0x6fd022; continue;
      case 0x6fd022:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd022: cmp al, 1
        if (!R.zf) { pc = 0x6fd121; continue; } // 6fd024: jne 0x6fd121
        pc = 0x6fd02a; continue;
      case 0x6fd02a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd02a: mov dl, byte ptr [esi + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 6fd030: cmp dl, 4
        if (!R.cL) { pc = 0x6fd114; continue; } // 6fd033: jge 0x6fd114
        pc = 0x6fd039; continue;
      case 0x6fd039:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd039: test al, al
        if (!R.zf) { pc = 0x6fd046; continue; } // 6fd03b: jne 0x6fd046
        pc = 0x6fd03d; continue;
      case 0x6fd03d:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd03d: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6fd053; continue; } // 6fd044: jl 0x6fd053
        pc = 0x6fd046; continue;
      case 0x6fd046:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd046: cmp al, 1
        if (!R.zf) { pc = 0x6fd077; continue; } // 6fd048: jne 0x6fd077
        pc = 0x6fd04a; continue;
      case 0x6fd04a:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd04a: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6fd077; continue; } // 6fd051: jle 0x6fd077
        pc = 0x6fd053; continue;
      case 0x6fd053:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd053: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd056: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd05c: push edx
        R.push(0xffffffff); // 6fd05d: push -1
        R.push(0xffffffff); // 6fd05f: push -1
        R.push((R.eax >>> 0)); // 6fd061: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd062: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd065: push eax
        R.push((R.ecx >>> 0)); // 6fd066: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd067: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2160); // 6fd06d: push 0x2160
        pc = 0x6fd2a1; continue; // 6fd072: jmp 0x6fd2a1
      case 0x6fd077:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd077: test al, al
        if (!R.zf) { pc = 0x6fd084; continue; } // 6fd079: jne 0x6fd084
        pc = 0x6fd07b; continue;
      case 0x6fd07b:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd07b: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6fd091; continue; } // 6fd082: jg 0x6fd091
        pc = 0x6fd084; continue;
      case 0x6fd084:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd084: cmp al, 1
        if (!R.zf) { pc = 0x6fd0b5; continue; } // 6fd086: jne 0x6fd0b5
        pc = 0x6fd088; continue;
      case 0x6fd088:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd088: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6fd0b5; continue; } // 6fd08f: jge 0x6fd0b5
        pc = 0x6fd091; continue;
      case 0x6fd091:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd091: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd094: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd09a: push edx
        R.push(0xffffffff); // 6fd09b: push -1
        R.push(0xffffffff); // 6fd09d: push -1
        R.push((R.eax >>> 0)); // 6fd09f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd0a0: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd0a3: push eax
        R.push((R.ecx >>> 0)); // 6fd0a4: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd0a5: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2162); // 6fd0ab: push 0x2162
        pc = 0x6fd2a1; continue; // 6fd0b0: jmp 0x6fd2a1
      case 0x6fd0b5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd0b5: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd0bb: test al, al
        if (!R.zf) { pc = 0x6fd0d9; continue; } // 6fd0bd: jne 0x6fd0d9
        pc = 0x6fd0bf; continue;
      case 0x6fd0bf:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fd0bf: cmp cl, 2
        if (R.cL) { pc = 0x6fd0f0; continue; } // 6fd0c2: jl 0x6fd0f0
        pc = 0x6fd0c4; continue;
      case 0x6fd0c4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fd0c4: cmp cl, 6
        if (!R.cLE) { pc = 0x6fd0f0; continue; } // 6fd0c7: jg 0x6fd0f0
        pc = 0x6fd0c9; continue;
      case 0x6fd0c9:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6fd0c9: cmp dl, 0xa
        if (R.cL) { pc = 0x6fd0f0; continue; } // 6fd0cc: jl 0x6fd0f0
        pc = 0x6fd0ce; continue;
      case 0x6fd0ce:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 6fd0ce: cmp dl, 0xb
        if (R.cLE) { pc = 0x6fd2a6; continue; } // 6fd0d1: jle 0x6fd2a6
        pc = 0x6fd0d7; continue;
      case 0x6fd0d7:
        pc = 0x6fd0f0; continue; // 6fd0d7: jmp 0x6fd0f0
      case 0x6fd0d9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fd0d9: cmp cl, 2
        if (R.cL) { pc = 0x6fd0f0; continue; } // 6fd0dc: jl 0x6fd0f0
        pc = 0x6fd0de; continue;
      case 0x6fd0de:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fd0de: cmp cl, 6
        if (!R.cLE) { pc = 0x6fd0f0; continue; } // 6fd0e1: jg 0x6fd0f0
        pc = 0x6fd0e3; continue;
      case 0x6fd0e3:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fd0e3: test dl, dl
        if (R.cL) { pc = 0x6fd0f0; continue; } // 6fd0e5: jl 0x6fd0f0
        pc = 0x6fd0e7; continue;
      case 0x6fd0e7:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6fd0e7: cmp dl, 1
        if (R.cLE) { pc = 0x6fd2a6; continue; } // 6fd0ea: jle 0x6fd2a6
        pc = 0x6fd0f0; continue;
      case 0x6fd0f0:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd0f0: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd0f3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd0f9: push edx
        R.push(0xffffffff); // 6fd0fa: push -1
        R.push(0xffffffff); // 6fd0fc: push -1
        R.push((R.eax >>> 0)); // 6fd0fe: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd0ff: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd102: push eax
        R.push((R.ecx >>> 0)); // 6fd103: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd104: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2161); // 6fd10a: push 0x2161
        pc = 0x6fd2a1; continue; // 6fd10f: jmp 0x6fd2a1
      case 0x6fd114:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd114: cmp al, 1
        if (!R.zf) { pc = 0x6fd121; continue; } // 6fd116: jne 0x6fd121
        pc = 0x6fd118; continue;
      case 0x6fd118:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 6fd118: cmp byte ptr [esi + 0x103], 7
        if (!R.cLE) { pc = 0x6fd136; continue; } // 6fd11f: jg 0x6fd136
        pc = 0x6fd121; continue;
      case 0x6fd121:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd121: test al, al
        if (!R.zf) { pc = 0x6fd1e3; continue; } // 6fd123: jne 0x6fd1e3
        pc = 0x6fd129; continue;
      case 0x6fd129:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 6fd129: cmp byte ptr [esi + 0x103], 4
        if (!R.cL) { pc = 0x6fd1d6; continue; } // 6fd130: jge 0x6fd1d6
        pc = 0x6fd136; continue;
      case 0x6fd136:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd136: test al, al
        if (!R.zf) { pc = 0x6fd143; continue; } // 6fd138: jne 0x6fd143
        pc = 0x6fd13a; continue;
      case 0x6fd13a:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd13a: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6fd150; continue; } // 6fd141: jl 0x6fd150
        pc = 0x6fd143; continue;
      case 0x6fd143:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd143: cmp al, 1
        if (!R.zf) { pc = 0x6fd174; continue; } // 6fd145: jne 0x6fd174
        pc = 0x6fd147; continue;
      case 0x6fd147:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd147: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6fd174; continue; } // 6fd14e: jle 0x6fd174
        pc = 0x6fd150; continue;
      case 0x6fd150:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd150: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd153: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd159: push edx
        R.push(0xffffffff); // 6fd15a: push -1
        R.push(0xffffffff); // 6fd15c: push -1
        R.push((R.eax >>> 0)); // 6fd15e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd15f: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd162: push eax
        R.push((R.ecx >>> 0)); // 6fd163: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd164: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215a); // 6fd16a: push 0x215a
        pc = 0x6fd2a1; continue; // 6fd16f: jmp 0x6fd2a1
      case 0x6fd174:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd174: test al, al
        if (!R.zf) { pc = 0x6fd181; continue; } // 6fd176: jne 0x6fd181
        pc = 0x6fd178; continue;
      case 0x6fd178:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd178: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6fd18e; continue; } // 6fd17f: jg 0x6fd18e
        pc = 0x6fd181; continue;
      case 0x6fd181:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd181: cmp al, 1
        if (!R.zf) { pc = 0x6fd1b2; continue; } // 6fd183: jne 0x6fd1b2
        pc = 0x6fd185; continue;
      case 0x6fd185:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd185: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6fd1b2; continue; } // 6fd18c: jge 0x6fd1b2
        pc = 0x6fd18e; continue;
      case 0x6fd18e:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd18e: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd191: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd197: push edx
        R.push(0xffffffff); // 6fd198: push -1
        R.push(0xffffffff); // 6fd19a: push -1
        R.push((R.eax >>> 0)); // 6fd19c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd19d: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd1a0: push eax
        R.push((R.ecx >>> 0)); // 6fd1a1: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd1a2: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215c); // 6fd1a8: push 0x215c
        pc = 0x6fd2a1; continue; // 6fd1ad: jmp 0x6fd2a1
      case 0x6fd1b2:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd1b2: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd1b5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd1bb: push edx
        R.push(0xffffffff); // 6fd1bc: push -1
        R.push(0xffffffff); // 6fd1be: push -1
        R.push((R.eax >>> 0)); // 6fd1c0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd1c1: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd1c4: push eax
        R.push((R.ecx >>> 0)); // 6fd1c5: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd1c6: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215b); // 6fd1cc: push 0x215b
        pc = 0x6fd2a1; continue; // 6fd1d1: jmp 0x6fd2a1
      case 0x6fd1d6:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd1d6: test al, al
        if (!R.zf) { pc = 0x6fd1e3; continue; } // 6fd1d8: jne 0x6fd1e3
        pc = 0x6fd1da; continue;
      case 0x6fd1da:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd1da: cmp byte ptr [esi + 0x102], 2
        if (R.cL) { pc = 0x6fd1f0; continue; } // 6fd1e1: jl 0x6fd1f0
        pc = 0x6fd1e3; continue;
      case 0x6fd1e3:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd1e3: cmp al, 1
        if (!R.zf) { pc = 0x6fd214; continue; } // 6fd1e5: jne 0x6fd214
        pc = 0x6fd1e7; continue;
      case 0x6fd1e7:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd1e7: cmp byte ptr [esi + 0x102], 6
        if (R.cLE) { pc = 0x6fd214; continue; } // 6fd1ee: jle 0x6fd214
        pc = 0x6fd1f0; continue;
      case 0x6fd1f0:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd1f0: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd1f3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd1f9: push edx
        R.push(0xffffffff); // 6fd1fa: push -1
        R.push(0xffffffff); // 6fd1fc: push -1
        R.push((R.eax >>> 0)); // 6fd1fe: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd1ff: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd202: push eax
        R.push((R.ecx >>> 0)); // 6fd203: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd204: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215d); // 6fd20a: push 0x215d
        pc = 0x6fd2a1; continue; // 6fd20f: jmp 0x6fd2a1
      case 0x6fd214:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd214: test al, al
        if (!R.zf) { pc = 0x6fd221; continue; } // 6fd216: jne 0x6fd221
        pc = 0x6fd218; continue;
      case 0x6fd218:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x6, 8); // 6fd218: cmp byte ptr [esi + 0x102], 6
        if (!R.cLE) { pc = 0x6fd22e; continue; } // 6fd21f: jg 0x6fd22e
        pc = 0x6fd221; continue;
      case 0x6fd221:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd221: cmp al, 1
        if (!R.zf) { pc = 0x6fd24f; continue; } // 6fd223: jne 0x6fd24f
        pc = 0x6fd225; continue;
      case 0x6fd225:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x2, 8); // 6fd225: cmp byte ptr [esi + 0x102], 2
        if (!R.cL) { pc = 0x6fd24f; continue; } // 6fd22c: jge 0x6fd24f
        pc = 0x6fd22e; continue;
      case 0x6fd22e:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd22e: movsx edx, bl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd231: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd237: push edx
        R.push(0xffffffff); // 6fd238: push -1
        R.push(0xffffffff); // 6fd23a: push -1
        R.push((R.eax >>> 0)); // 6fd23c: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd23d: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd240: push eax
        R.push((R.ecx >>> 0)); // 6fd241: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6fd242: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x215f); // 6fd248: push 0x215f
        pc = 0x6fd2a1; continue; // 6fd24d: jmp 0x6fd2a1
      case 0x6fd24f:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd24f: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 6fd256: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 6fd259: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd25a: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd25c: sub eax, edx
        R.sub((R.eax >>> 0), 0x2, 32); // 6fd25e: cmp eax, 2
        if (!R.cL) { pc = 0x6fd2a6; continue; } // 6fd261: jge 0x6fd2a6
        pc = 0x6fd263; continue;
      case 0x6fd263:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd263: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fd269: cmp al, 5
        if (R.zf) { pc = 0x6fd271; continue; } // 6fd26b: je 0x6fd271
        pc = 0x6fd26d; continue;
      case 0x6fd26d:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fd26d: cmp al, 6
        if (!R.zf) { pc = 0x6fd2a6; continue; } // 6fd26f: jne 0x6fd2a6
        pc = 0x6fd271; continue;
      case 0x6fd271:
        R.push(0x2); // 6fd271: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fd273: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fd278: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fd27b: test eax, eax
        if (R.zf) { pc = 0x6fd2a6; continue; } // 6fd27d: je 0x6fd2a6
        pc = 0x6fd27f; continue;
      case 0x6fd27f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd27f: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd282: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd288: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 6fd28b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd28c: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 6fd28f: push -1
        R.push(0xffffffff); // 6fd291: push -1
        R.push((R.edx >>> 0)); // 6fd293: push edx
        R.push((R.ecx >>> 0)); // 6fd294: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fd295: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6fd29b: push eax
        R.push(0x215e); // 6fd29c: push 0x215e
        pc = 0x6fd2a1; continue;
      case 0x6fd2a1:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6fd2a1: call 0x6d6f70
        pc = 0x6fd2a6; continue;
      case 0x6fd2a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd2a6: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6fd2ad: cmp al, 8
        if (R.zf) { pc = 0x6fd5bf; continue; } // 6fd2af: je 0x6fd5bf
        pc = 0x6fd2b5; continue;
      case 0x6fd2b5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fd2b5: cmp al, 6
        if (R.zf) { pc = 0x6fd5bf; continue; } // 6fd2b7: je 0x6fd5bf
        pc = 0x6fd2bd; continue;
      case 0x6fd2bd:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6fd2bd: cmp al, 7
        if (R.zf) { pc = 0x6fd5bf; continue; } // 6fd2bf: je 0x6fd5bf
        pc = 0x6fd2c5; continue;
      case 0x6fd2c5:
        R.sub(((R.eax >>> 0) & 0xff), 0x5e, 8); // 6fd2c5: cmp al, 0x5e
        if (R.zf) { pc = 0x6fd5bf; continue; } // 6fd2c7: je 0x6fd5bf
        pc = 0x6fd2cd; continue;
      case 0x6fd2cd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fd2cd: xor bl, bl
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fd2cf: test edi, edi
        if (R.zf) { pc = 0x6fd2eb; continue; } // 6fd2d1: je 0x6fd2eb
        pc = 0x6fd2d3; continue;
      case 0x6fd2d3:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 6fd2d3: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fd2d9: test ecx, ecx
        if (R.zf) { pc = 0x6fd2eb; continue; } // 6fd2db: je 0x6fd2eb
        pc = 0x6fd2dd; continue;
      case 0x6fd2dd:
        R.push((R.edi >>> 0)); // 6fd2dd: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6fd2de: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6fd2e3: cmp ax, 1
        if (!R.zf) { pc = 0x6fd2eb; continue; } // 6fd2e7: jne 0x6fd2eb
        pc = 0x6fd2e9; continue;
      case 0x6fd2e9:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x80) & 0xff) << 0)) | 0; // 6fd2e9: mov bl, 0x80
        pc = 0x6fd2eb; continue;
      case 0x6fd2eb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd2eb: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd2ee: mov al, byte ptr [esp + 0x298]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x284) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd2f5: mov dl, byte ptr [esp + 0x284]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd2fc: test cl, cl
        if (!R.zf) { pc = 0x6fd304; continue; } // 6fd2fe: jne 0x6fd304
        pc = 0x6fd300; continue;
      case 0x6fd300:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fd300: cmp al, dl
        if (!R.cLE) { pc = 0x6fd30d; continue; } // 6fd302: jg 0x6fd30d
        pc = 0x6fd304; continue;
      case 0x6fd304:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd304: cmp cl, 1
        if (!R.zf) { pc = 0x6fd312; continue; } // 6fd307: jne 0x6fd312
        pc = 0x6fd309; continue;
      case 0x6fd309:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fd309: cmp al, dl
        if (!R.cL) { pc = 0x6fd312; continue; } // 6fd30b: jge 0x6fd312
        pc = 0x6fd30d; continue;
      case 0x6fd30d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 6fd30d: or bl, 1
        pc = 0x6fd326; continue; // 6fd310: jmp 0x6fd326
      case 0x6fd312:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd312: test cl, cl
        if (!R.zf) { pc = 0x6fd31a; continue; } // 6fd314: jne 0x6fd31a
        pc = 0x6fd316; continue;
      case 0x6fd316:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fd316: cmp al, dl
        if (R.cL) { pc = 0x6fd323; continue; } // 6fd318: jl 0x6fd323
        pc = 0x6fd31a; continue;
      case 0x6fd31a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd31a: cmp cl, 1
        if (!R.zf) { pc = 0x6fd326; continue; } // 6fd31d: jne 0x6fd326
        pc = 0x6fd31f; continue;
      case 0x6fd31f:
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6fd31f: cmp al, dl
        if (R.cLE) { pc = 0x6fd326; continue; } // 6fd321: jle 0x6fd326
        pc = 0x6fd323; continue;
      case 0x6fd323:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 6fd323: or bl, 8
        pc = 0x6fd326; continue;
      case 0x6fd326:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd326: movsx eax, al
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd329: movsx edx, dl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6fd32c: mov dword ptr [esp + 0x14], eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd330: sub eax, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6fd332: mov dword ptr [esp + 0x2c], edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fd336: cdq 
        R.ebp = ((R.eax >>> 0)) | 0; // 6fd337: mov ebp, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd339: xor ebp, edx
        R.ebp = (R.sub((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd33b: sub ebp, edx
        R.sub((R.ebp >>> 0), 0x2, 32); // 6fd33d: cmp ebp, 2
        if (!R.cL) { pc = 0x6fd3a7; continue; } // 6fd340: jge 0x6fd3a7
        pc = 0x6fd342; continue;
      case 0x6fd342:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd342: mov al, byte ptr [esp + 0x280]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd349: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd34b: mov cl, byte ptr [esp + 0x294]
        if (!R.zf) { pc = 0x6fd358; continue; } // 6fd352: jne 0x6fd358
        pc = 0x6fd354; continue;
      case 0x6fd354:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fd354: cmp cl, al
        if (R.cL) { pc = 0x6fd362; continue; } // 6fd356: jl 0x6fd362
        pc = 0x6fd358; continue;
      case 0x6fd358:
        R.sub(R.m.u8(((R.esi + 0x27) | 0) >>> 0), 0x1, 8); // 6fd358: cmp byte ptr [esi + 0x27], 1
        if (!R.zf) { pc = 0x6fd37f; continue; } // 6fd35c: jne 0x6fd37f
        pc = 0x6fd35e; continue;
      case 0x6fd35e:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fd35e: cmp cl, al
        if (R.cLE) { pc = 0x6fd37f; continue; } // 6fd360: jle 0x6fd37f
        pc = 0x6fd362; continue;
      case 0x6fd362:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd362: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd365: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd368: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fd36a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd36b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd36d: sub eax, edx
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6fd36f: cmp ebp, eax
        if (!R.cLE) { pc = 0x6fd378; continue; } // 6fd371: jg 0x6fd378
        pc = 0x6fd373; continue;
      case 0x6fd373:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 6fd373: or bl, 2
        pc = 0x6fd3a7; continue; // 6fd376: jmp 0x6fd3a7
      case 0x6fd378:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd378: mov al, byte ptr [esp + 0x280]
        pc = 0x6fd37f; continue;
      case 0x6fd37f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd37f: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6fd382: test dl, dl
        if (!R.zf) { pc = 0x6fd38a; continue; } // 6fd384: jne 0x6fd38a
        pc = 0x6fd386; continue;
      case 0x6fd386:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fd386: cmp cl, al
        if (!R.cLE) { pc = 0x6fd393; continue; } // 6fd388: jg 0x6fd393
        pc = 0x6fd38a; continue;
      case 0x6fd38a:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6fd38a: cmp dl, 1
        if (!R.zf) { pc = 0x6fd3a7; continue; } // 6fd38d: jne 0x6fd3a7
        pc = 0x6fd38f; continue;
      case 0x6fd38f:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6fd38f: cmp cl, al
        if (!R.cL) { pc = 0x6fd3a7; continue; } // 6fd391: jge 0x6fd3a7
        pc = 0x6fd393; continue;
      case 0x6fd393:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd393: movsx edx, al
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6fd396: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd399: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fd39b: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd39c: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd39e: sub eax, edx
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 6fd3a0: cmp ebp, eax
        if (!R.cLE) { pc = 0x6fd3a7; continue; } // 6fd3a2: jg 0x6fd3a7
        pc = 0x6fd3a4; continue;
      case 0x6fd3a4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 6fd3a4: or bl, 4
        pc = 0x6fd3a7; continue;
      case 0x6fd3a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd3a7: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd3aa: mov al, byte ptr [esi + 0x102]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd3b0: test cl, cl
        if (!R.zf) { pc = 0x6fd3cc; continue; } // 6fd3b2: jne 0x6fd3cc
        pc = 0x6fd3b4; continue;
      case 0x6fd3b4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fd3b4: cmp al, 2
        if (R.cL) { pc = 0x6fd3e2; continue; } // 6fd3b6: jl 0x6fd3e2
        pc = 0x6fd3b8; continue;
      case 0x6fd3b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fd3b8: cmp al, 6
        if (!R.cLE) { pc = 0x6fd3e2; continue; } // 6fd3ba: jg 0x6fd3e2
        pc = 0x6fd3bc; continue;
      case 0x6fd3bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd3bc: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6fd3c2: cmp al, 0xa
        if (R.cL) { pc = 0x6fd3e2; continue; } // 6fd3c4: jl 0x6fd3e2
        pc = 0x6fd3c6; continue;
      case 0x6fd3c6:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6fd3c6: cmp al, 0xb
        if (R.cLE) { pc = 0x6fd40c; continue; } // 6fd3c8: jle 0x6fd40c
        pc = 0x6fd3ca; continue;
      case 0x6fd3ca:
        pc = 0x6fd3e2; continue; // 6fd3ca: jmp 0x6fd3e2
      case 0x6fd3cc:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6fd3cc: cmp al, 2
        if (R.cL) { pc = 0x6fd3e2; continue; } // 6fd3ce: jl 0x6fd3e2
        pc = 0x6fd3d0; continue;
      case 0x6fd3d0:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6fd3d0: cmp al, 6
        if (!R.cLE) { pc = 0x6fd3e2; continue; } // 6fd3d2: jg 0x6fd3e2
        pc = 0x6fd3d4; continue;
      case 0x6fd3d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd3d4: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd3da: test al, al
        if (R.cL) { pc = 0x6fd3e2; continue; } // 6fd3dc: jl 0x6fd3e2
        pc = 0x6fd3de; continue;
      case 0x6fd3de:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd3de: cmp al, 1
        if (R.cLE) { pc = 0x6fd40c; continue; } // 6fd3e0: jle 0x6fd40c
        pc = 0x6fd3e2; continue;
      case 0x6fd3e2:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fd3e2: mov eax, dword ptr [esp + 0x298]
        R.ebp = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fd3e9: mov ebp, dword ptr [esp + 0x294]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd3f0: test cl, cl
        R.push((R.eax >>> 0)); // 6fd3f2: push eax
        R.push((R.ebp >>> 0)); // 6fd3f3: push ebp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fd3f4: sete cl
        R.push((R.ecx >>> 0)); // 6fd3f7: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd3f8: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6fd3fe: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd403: test al, al
        if (R.zf) { pc = 0x6fd413; continue; } // 6fd405: je 0x6fd413
        pc = 0x6fd407; continue;
      case 0x6fd407:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 6fd407: or bl, 0x10
        pc = 0x6fd413; continue; // 6fd40a: jmp 0x6fd413
      case 0x6fd40c:
        R.ebp = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fd40c: mov ebp, dword ptr [esp + 0x294]
        pc = 0x6fd413; continue;
      case 0x6fd413:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd413: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd416: cmp al, 1
        if (!R.zf) { pc = 0x6fd423; continue; } // 6fd418: jne 0x6fd423
        pc = 0x6fd41a; continue;
      case 0x6fd41a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 6fd41a: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x6fd45e; continue; } // 6fd421: jl 0x6fd45e
        pc = 0x6fd423; continue;
      case 0x6fd423:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd423: test al, al
        if (!R.zf) { pc = 0x6fd443; continue; } // 6fd425: jne 0x6fd443
        pc = 0x6fd427; continue;
      case 0x6fd427:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 6fd427: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x6fd45e; continue; } // 6fd42e: jg 0x6fd45e
        pc = 0x6fd430; continue;
      case 0x6fd430:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd430: test al, al
        if (!R.zf) { pc = 0x6fd443; continue; } // 6fd432: jne 0x6fd443
        pc = 0x6fd434; continue;
      case 0x6fd434:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6fd434: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fd438: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), 0x3, 32)) | 0; // 6fd43c: add edx, 3
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6fd43f: cmp ecx, edx
        if (!R.cLE) { pc = 0x6fd45e; continue; } // 6fd441: jg 0x6fd45e
        pc = 0x6fd443; continue;
      case 0x6fd443:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd443: cmp al, 1
        if (!R.zf) { pc = 0x6fd4de; continue; } // 6fd445: jne 0x6fd4de
        pc = 0x6fd44b; continue;
      case 0x6fd44b:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6fd44b: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6fd44f: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffd, 32)) | 0; // 6fd453: add eax, -3
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6fd456: cmp ecx, eax
        if (!R.cL) { pc = 0x6fd4de; continue; } // 6fd458: jge 0x6fd4de
        pc = 0x6fd45e; continue;
      case 0x6fd45e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd45e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 6fd464: push ebp
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6fd465: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd46a: test al, al
        if (R.zf) { pc = 0x6fd49f; continue; } // 6fd46c: je 0x6fd49f
        pc = 0x6fd46e; continue;
      case 0x6fd46e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd46e: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd471: mov cl, byte ptr [esp + 0x294]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd478: test al, al
        if (!R.zf) { pc = 0x6fd489; continue; } // 6fd47a: jne 0x6fd489
        pc = 0x6fd47c; continue;
      case 0x6fd47c:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6fd47c: cmp cl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6fd489; continue; } // 6fd482: jge 0x6fd489
        pc = 0x6fd484; continue;
      case 0x6fd484:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fd484: cmp cl, 2
        if (R.cL) { pc = 0x6fd49a; continue; } // 6fd487: jl 0x6fd49a
        pc = 0x6fd489; continue;
      case 0x6fd489:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd489: cmp al, 1
        if (!R.zf) { pc = 0x6fd49f; continue; } // 6fd48b: jne 0x6fd49f
        pc = 0x6fd48d; continue;
      case 0x6fd48d:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6fd48d: cmp cl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6fd49f; continue; } // 6fd493: jle 0x6fd49f
        pc = 0x6fd495; continue;
      case 0x6fd495:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fd495: cmp cl, 6
        if (R.cLE) { pc = 0x6fd49f; continue; } // 6fd498: jle 0x6fd49f
        pc = 0x6fd49a; continue;
      case 0x6fd49a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x20, 8)) & 0xff) << 0)) | 0; // 6fd49a: or bl, 0x20
        pc = 0x6fd4de; continue; // 6fd49d: jmp 0x6fd4de
      case 0x6fd49f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd49f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 6fd4a5: push ebp
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6fd4a6: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd4ab: test al, al
        if (R.zf) { pc = 0x6fd4de; continue; } // 6fd4ad: je 0x6fd4de
        pc = 0x6fd4af; continue;
      case 0x6fd4af:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd4af: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd4b2: mov cl, byte ptr [esp + 0x294]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd4b9: test al, al
        if (!R.zf) { pc = 0x6fd4ca; continue; } // 6fd4bb: jne 0x6fd4ca
        pc = 0x6fd4bd; continue;
      case 0x6fd4bd:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6fd4bd: cmp cl, byte ptr [esi + 0x102]
        if (R.cLE) { pc = 0x6fd4ca; continue; } // 6fd4c3: jle 0x6fd4ca
        pc = 0x6fd4c5; continue;
      case 0x6fd4c5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6fd4c5: cmp cl, 6
        if (!R.cLE) { pc = 0x6fd4db; continue; } // 6fd4c8: jg 0x6fd4db
        pc = 0x6fd4ca; continue;
      case 0x6fd4ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6fd4ca: cmp al, 1
        if (!R.zf) { pc = 0x6fd4de; continue; } // 6fd4cc: jne 0x6fd4de
        pc = 0x6fd4ce; continue;
      case 0x6fd4ce:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x102) | 0) >>> 0), 8); // 6fd4ce: cmp cl, byte ptr [esi + 0x102]
        if (!R.cL) { pc = 0x6fd4de; continue; } // 6fd4d4: jge 0x6fd4de
        pc = 0x6fd4d6; continue;
      case 0x6fd4d6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6fd4d6: cmp cl, 2
        if (!R.cL) { pc = 0x6fd4de; continue; } // 6fd4d9: jge 0x6fd4de
        pc = 0x6fd4db; continue;
      case 0x6fd4db:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 6fd4db: or bl, 0x40
        pc = 0x6fd4de; continue;
      case 0x6fd4de:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd4de: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd4e1: test cl, cl
        if (!R.zf) { pc = 0x6fd527; continue; } // 6fd4e3: jne 0x6fd527
        pc = 0x6fd4e5; continue;
      case 0x6fd4e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd4e5: mov al, byte ptr [esp + 0x294]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd4ec: mov dl, byte ptr [esp + 0x298]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6fd4f3: cmp al, 4
        if (!R.zf) { pc = 0x6fd52e; continue; } // 6fd4f5: jne 0x6fd52e
        pc = 0x6fd4f7; continue;
      case 0x6fd4f7:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 6fd4f7: cmp dl, 0xc
        if (!R.zf) { pc = 0x6fd52e; continue; } // 6fd4fa: jne 0x6fd52e
        pc = 0x6fd4fc; continue;
      case 0x6fd4fc:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fd4fc: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6fd500: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fd506: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fd508: test ah, 1
        if (R.zf) { pc = 0x6fd52e; continue; } // 6fd50b: je 0x6fd52e
        pc = 0x6fd50d; continue;
      case 0x6fd50d:
        R.sub(R.m.u8(((R.esp + 0x288) | 0) >>> 0), 0x3d, 8); // 6fd50d: cmp byte ptr [esp + 0x288], 0x3d
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fd515: setne dl
        R.edx = (R.add((R.edx >>> 0), 0x5c, 32)) | 0; // 6fd518: add edx, 0x5c
        R.m.w8(((R.esp + 0x288) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fd51b: mov byte ptr [esp + 0x288], dl
        pc = 0x6fd643; continue; // 6fd522: jmp 0x6fd643
      case 0x6fd527:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd527: mov dl, byte ptr [esp + 0x298]
        pc = 0x6fd52e; continue;
      case 0x6fd52e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd52e: cmp cl, 1
        if (!R.zf) { pc = 0x6fd56c; continue; } // 6fd531: jne 0x6fd56c
        pc = 0x6fd533; continue;
      case 0x6fd533:
        R.sub(R.m.u8(((R.esp + 0x294) | 0) >>> 0), 0x4, 8); // 6fd533: cmp byte ptr [esp + 0x294], 4
        if (!R.zf) { pc = 0x6fd56c; continue; } // 6fd53b: jne 0x6fd56c
        pc = 0x6fd53d; continue;
      case 0x6fd53d:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6fd53d: cmp dl, 0xff
        if (!R.zf) { pc = 0x6fd56c; continue; } // 6fd540: jne 0x6fd56c
        pc = 0x6fd542; continue;
      case 0x6fd542:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fd542: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6fd546: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fd54c: fnstsw ax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.eax >>> 8) & 0xff), 8); // 6fd54e: test cl, ah
        if (R.zf) { pc = 0x6fd56c; continue; } // 6fd550: je 0x6fd56c
        pc = 0x6fd552; continue;
      case 0x6fd552:
        R.sub(R.m.u8(((R.esp + 0x288) | 0) >>> 0), 0x3d, 8); // 6fd552: cmp byte ptr [esp + 0x288], 0x3d
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fd55a: setne al
        R.eax = (R.add((R.eax >>> 0), 0x5c, 32)) | 0; // 6fd55d: add eax, 0x5c
        R.m.w8(((R.esp + 0x288) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fd560: mov byte ptr [esp + 0x288], al
        pc = 0x6fd643; continue; // 6fd567: jmp 0x6fd643
      case 0x6fd56c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd56c: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6fd572: cmp byte ptr [eax + 0x8ea9], 4
        if (!R.cL) { pc = 0x6fd643; continue; } // 6fd579: jge 0x6fd643
        pc = 0x6fd57f; continue;
      case 0x6fd57f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd57f: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x5d, 8); // 6fd586: cmp al, 0x5d
        if (R.zf) { pc = 0x6fd643; continue; } // 6fd588: je 0x6fd643
        pc = 0x6fd58e; continue;
      case 0x6fd58e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5c, 8); // 6fd58e: cmp al, 0x5c
        if (R.zf) { pc = 0x6fd643; continue; } // 6fd590: je 0x6fd643
        pc = 0x6fd596; continue;
      case 0x6fd596:
        R.sub(R.m.u8(((R.esp + 0x294) | 0) >>> 0), 0x4, 8); // 6fd596: cmp byte ptr [esp + 0x294], 4
        if (!R.zf) { pc = 0x6fd643; continue; } // 6fd59e: jne 0x6fd643
        pc = 0x6fd5a4; continue;
      case 0x6fd5a4:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6fd5a4: cmp dl, 0xff
        if (R.zf) { pc = 0x6fd5b2; continue; } // 6fd5a7: je 0x6fd5b2
        pc = 0x6fd5a9; continue;
      case 0x6fd5a9:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 6fd5a9: cmp dl, 0xc
        if (!R.zf) { pc = 0x6fd643; continue; } // 6fd5ac: jne 0x6fd643
        pc = 0x6fd5b2; continue;
      case 0x6fd5b2:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, 0x211f); // 6fd5b2: mov dword ptr [esp + 0x54], 0x211f
        pc = 0x6fd643; continue; // 6fd5ba: jmp 0x6fd643
      case 0x6fd5bf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd5bf: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd5c2: mov al, byte ptr [esp + 0x280]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd5c9: test cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6fd5cb: mov byte ptr [esp + 0x13], 0
        if (!R.zf) { pc = 0x6fd5d6; continue; } // 6fd5d0: jne 0x6fd5d6
        pc = 0x6fd5d2; continue;
      case 0x6fd5d2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fd5d2: cmp al, 3
        if (R.cL) { pc = 0x6fd5df; continue; } // 6fd5d4: jl 0x6fd5df
        pc = 0x6fd5d6; continue;
      case 0x6fd5d6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd5d6: cmp cl, 1
        if (!R.zf) { pc = 0x6fd5ef; continue; } // 6fd5d9: jne 0x6fd5ef
        pc = 0x6fd5db; continue;
      case 0x6fd5db:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fd5db: cmp al, 5
        if (R.cLE) { pc = 0x6fd5e6; continue; } // 6fd5dd: jle 0x6fd5e6
        pc = 0x6fd5df; continue;
      case 0x6fd5df:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 6fd5df: mov byte ptr [esp + 0x13], 1
        pc = 0x6fd5fc; continue; // 6fd5e4: jmp 0x6fd5fc
      case 0x6fd5e6:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd5e6: cmp cl, 1
        if (!R.zf) { pc = 0x6fd5ef; continue; } // 6fd5e9: jne 0x6fd5ef
        pc = 0x6fd5eb; continue;
      case 0x6fd5eb:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6fd5eb: cmp al, 3
        if (R.cL) { pc = 0x6fd5f7; continue; } // 6fd5ed: jl 0x6fd5f7
        pc = 0x6fd5ef; continue;
      case 0x6fd5ef:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd5ef: test cl, cl
        if (!R.zf) { pc = 0x6fd5fc; continue; } // 6fd5f1: jne 0x6fd5fc
        pc = 0x6fd5f3; continue;
      case 0x6fd5f3:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6fd5f3: cmp al, 5
        if (R.cLE) { pc = 0x6fd5fc; continue; } // 6fd5f5: jle 0x6fd5fc
        pc = 0x6fd5f7; continue;
      case 0x6fd5f7:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 6fd5f7: mov byte ptr [esp + 0x13], 2
        pc = 0x6fd5fc; continue;
      case 0x6fd5fc:
        R.ebp = (((R.m.u8(((R.esp + 0x280) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd5fc: movsx ebp, byte ptr [esp + 0x280]
        R.edx = (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd604: movsx edx, byte ptr [esp + 0x294]
        R.eax = ((R.ebp >>> 0)) | 0; // 6fd60c: mov eax, ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd60e: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fd610: cdq 
        R.ebx = ((R.eax >>> 0)) | 0; // 6fd611: mov ebx, eax
        R.eax = (((R.ebp + -0x4) | 0)) | 0; // 6fd613: lea eax, [ebp - 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd616: xor ebx, edx
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd618: sub ebx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6fd61a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd61b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6fd61d: sub eax, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6fd61f: sub al, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd621: test al, al
        if (R.cLE) { pc = 0x6fd631; continue; } // 6fd623: jle 0x6fd631
        pc = 0x6fd625; continue;
      case 0x6fd625:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd625: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd629: mov bl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 6fd62d: or al, 8
        pc = 0x6fd647; continue; // 6fd62f: jmp 0x6fd647
      case 0x6fd631:
        if (!R.cL) { pc = 0x6fd63f; continue; } // 6fd631: jge 0x6fd63f
        pc = 0x6fd633; continue;
      case 0x6fd633:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd633: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd637: mov bl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 6fd63b: or al, 4
        pc = 0x6fd647; continue; // 6fd63d: jmp 0x6fd647
      case 0x6fd63f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd63f: mov bl, byte ptr [esp + 0x13]
        pc = 0x6fd643; continue;
      case 0x6fd643:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd643: mov al, byte ptr [esp + 0x13]
        pc = 0x6fd647; continue;
      case 0x6fd647:
        R.edx = (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd647: movsx edx, byte ptr [esp + 0x288]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 6fd64f: mov dword ptr [esp + 0x3c], edx
        R.ebp = (((R.edx + -0x6) | 0)) | 0; // 6fd653: lea ebp, [edx - 6]
        R.sub((R.ebp >>> 0), 0x58, 32); // 6fd656: cmp ebp, 0x58
        if (!R.cBE) { pc = 0x6ffff5; continue; } // 6fd659: ja 0x6ffff5
        pc = 0x6fd65f; continue;
      case 0x6fd65f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6fd65f: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((ROT(RO_700294_1u, 0x700294, 1, ((R.ebp + 0x700294) | 0))) & 0xff) << 0)) | 0; // 6fd661: mov dl, byte ptr [ebp + 0x700294]
        pc = [0x6fd97e, 0x6fdb88, 0x6fd66e, 0x6feb0c, 0x6ff0cd, 0x6fe05b, 0x6fded8, 0x6fe015, 0x6fdfb2, 0x6ff5c6, 0x6fddbc, 0x6fd74c, 0x6fdf88, 0x6fd776, 0x6fdd92, 0x6fd81d, 0x6ffff1][R.edx >>> 0]; continue; // 6fd667: jmp dword ptr [edx*4 + 0x700250]
      case 0x6fd66e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd66e: mov al, byte ptr [esp + 0x298]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6fd675: cmp al, 0xc
        if (R.cL) { pc = 0x6fd67e; continue; } // 6fd677: jl 0x6fd67e
        pc = 0x6fd679; continue;
      case 0x6fd679:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6fd679: cmp cl, 1
        if (R.zf) { pc = 0x6fd686; continue; } // 6fd67c: je 0x6fd686
        pc = 0x6fd67e; continue;
      case 0x6fd67e:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd67e: test al, al
        if (!R.cL) { pc = 0x6fd6f0; continue; } // 6fd680: jge 0x6fd6f0
        pc = 0x6fd682; continue;
      case 0x6fd682:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fd682: test cl, cl
        if (!R.zf) { pc = 0x6fd6f0; continue; } // 6fd684: jne 0x6fd6f0
        pc = 0x6fd686; continue;
      case 0x6fd686:
        R.sub(R.m.u8(((R.esp + 0x294) | 0) >>> 0), 0x4, 8); // 6fd686: cmp byte ptr [esp + 0x294], 4
        if (R.zf) { pc = 0x6fd6c7; continue; } // 6fd68e: je 0x6fd6c7
        pc = 0x6fd690; continue;
      case 0x6fd690:
        R.push(0x4); // 6fd690: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fd692: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fd697: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fd69a: test eax, eax
        if (R.zf) { pc = 0x6fd6c7; continue; } // 6fd69c: je 0x6fd6c7
        pc = 0x6fd69e; continue;
      case 0x6fd69e:
        R.ecx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd69e: movsx ecx, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd6a3: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd6a6: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 6fd6ac: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd6ad: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 6fd6b0: push -1
        R.push(0xffffffff); // 6fd6b2: push -1
        R.push((R.edx >>> 0)); // 6fd6b4: push edx
        R.push((R.ecx >>> 0)); // 6fd6b5: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fd6b6: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6fd6bc: push eax
        R.push(0x210e); // 6fd6bd: push 0x210e
        pc = 0x6ffab7; continue; // 6fd6c2: jmp 0x6ffab7
      case 0x6fd6c7:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd6c7: movsx edx, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd6cc: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd6cf: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd6d5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd6d6: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 6fd6d9: push -1
        R.push(0xffffffff); // 6fd6db: push -1
        R.push((R.ecx >>> 0)); // 6fd6dd: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6fd6de: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 6fd6e4: push edx
        R.push((R.eax >>> 0)); // 6fd6e5: push eax
        R.push(0x211a); // 6fd6e6: push 0x211a
        pc = 0x6ffab7; continue; // 6fd6eb: jmp 0x6ffab7
      case 0x6fd6f0:
        R.push((R.ecx >>> 0)); // 6fd6f0: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6fd6f1: mov ecx, esi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6fd6f3: call 0x6f5b20
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd6f8: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd6fe: test al, al
        if (!R.zf) { pc = 0x6fd727; continue; } // 6fd700: jne 0x6fd727
        pc = 0x6fd702; continue;
      case 0x6fd702:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd702: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd707: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fd70a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd70b: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fd70e: push edx
        R.push((R.eax >>> 0)); // 6fd70f: push eax
        R.push((R.ecx >>> 0)); // 6fd710: push ecx
        R.push(0x2157); // 6fd711: push 0x2157
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd716: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd71b: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd71d: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd722: jmp 0x6ffabc
      case 0x6fd727:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd727: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd72c: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fd72f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd730: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd733: push eax
        R.push((R.edx >>> 0)); // 6fd734: push edx
        R.push((R.ecx >>> 0)); // 6fd735: push ecx
        R.push(0x1f70); // 6fd736: push 0x1f70
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd73b: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd740: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd742: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd747: jmp 0x6ffabc
      case 0x6fd74c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd74c: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd751: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd757: push edx
        R.push((R.ecx >>> 0)); // 6fd758: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd759: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd75c: push ecx
        R.push((R.eax >>> 0)); // 6fd75d: push eax
        R.push(0x2134); // 6fd75e: push 0x2134
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd763: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd765: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd76a: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd76c: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd771: jmp 0x6ffabc
      case 0x6fd776:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd776: mov al, byte ptr [esp + 0x298]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6fd77d: cmp al, 0xc
        if (!R.cL) { pc = 0x6fd7af; continue; } // 6fd77f: jge 0x6fd7af
        pc = 0x6fd781; continue;
      case 0x6fd781:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fd781: test al, al
        if (R.cL) { pc = 0x6fd7af; continue; } // 6fd783: jl 0x6fd7af
        pc = 0x6fd785; continue;
      case 0x6fd785:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd785: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd78a: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd790: push edx
        R.push((R.ecx >>> 0)); // 6fd791: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd792: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd795: push ecx
        R.push((R.eax >>> 0)); // 6fd796: push eax
        R.push(0x1f6f); // 6fd797: push 0x1f6f
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd79c: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd79e: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd7a3: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd7a5: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd7aa: jmp 0x6ffabc
      case 0x6fd7af:
        R.sub(R.m.u8(((R.esp + 0x294) | 0) >>> 0), 0x4, 8); // 6fd7af: cmp byte ptr [esp + 0x294], 4
        if (R.zf) { pc = 0x6fd7f2; continue; } // 6fd7b7: je 0x6fd7f2
        pc = 0x6fd7b9; continue;
      case 0x6fd7b9:
        R.push(0x4); // 6fd7b9: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6fd7bb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6fd7c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6fd7c3: test eax, eax
        if (R.zf) { pc = 0x6fd7f2; continue; } // 6fd7c5: je 0x6fd7f2
        pc = 0x6fd7c7; continue;
      case 0x6fd7c7:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd7c7: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd7cc: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd7cf: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd7d5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd7d6: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fd7d9: push eax
        R.push((R.edx >>> 0)); // 6fd7da: push edx
        R.push((R.ecx >>> 0)); // 6fd7db: push ecx
        R.push(0x210d); // 6fd7dc: push 0x210d
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd7e1: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd7e6: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd7e8: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd7ed: jmp 0x6ffabc
      case 0x6fd7f2:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd7f2: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd7f7: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd7fa: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fd800: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd801: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fd804: push edx
        R.push((R.eax >>> 0)); // 6fd805: push eax
        R.push((R.ecx >>> 0)); // 6fd806: push ecx
        R.push(0x2119); // 6fd807: push 0x2119
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd80c: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd811: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd813: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd818: jmp 0x6ffabc
      case 0x6fd81d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fd81d: test bl, 0x10
        if (R.zf) { pc = 0x6fd84c; continue; } // 6fd820: je 0x6fd84c
        pc = 0x6fd822; continue;
      case 0x6fd822:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd822: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd827: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd82d: push edx
        R.push((R.ecx >>> 0)); // 6fd82e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd82f: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd832: push ecx
        R.push((R.eax >>> 0)); // 6fd833: push eax
        R.push(0x20b2); // 6fd834: push 0x20b2
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd839: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd83b: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd840: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd842: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd847: jmp 0x6ffabc
      case 0x6fd84c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fd84c: test bl, 0x20
        if (R.zf) { pc = 0x6fd87b; continue; } // 6fd84f: je 0x6fd87b
        pc = 0x6fd851; continue;
      case 0x6fd851:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd851: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd856: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd85c: push edx
        R.push((R.ecx >>> 0)); // 6fd85d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd85e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd861: push ecx
        R.push((R.eax >>> 0)); // 6fd862: push eax
        R.push(0x20b3); // 6fd863: push 0x20b3
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd868: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd86a: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd86f: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd871: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd876: jmp 0x6ffabc
      case 0x6fd87b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fd87b: test bl, 0x40
        if (R.zf) { pc = 0x6fd8aa; continue; } // 6fd87e: je 0x6fd8aa
        pc = 0x6fd880; continue;
      case 0x6fd880:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd880: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd885: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd88b: push edx
        R.push((R.ecx >>> 0)); // 6fd88c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd88d: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd890: push ecx
        R.push((R.eax >>> 0)); // 6fd891: push eax
        R.push(0x20b4); // 6fd892: push 0x20b4
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd897: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd899: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd89e: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd8a0: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd8a5: jmp 0x6ffabc
      case 0x6fd8aa:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fd8aa: test bl, 2
        if (R.zf) { pc = 0x6fd8d9; continue; } // 6fd8ad: je 0x6fd8d9
        pc = 0x6fd8af; continue;
      case 0x6fd8af:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd8af: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd8b4: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd8ba: push edx
        R.push((R.ecx >>> 0)); // 6fd8bb: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd8bc: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd8bf: push ecx
        R.push((R.eax >>> 0)); // 6fd8c0: push eax
        R.push(0x20af); // 6fd8c1: push 0x20af
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd8c6: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd8c8: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd8cd: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd8cf: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd8d4: jmp 0x6ffabc
      case 0x6fd8d9:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fd8d9: test bl, 4
        if (R.zf) { pc = 0x6fd908; continue; } // 6fd8dc: je 0x6fd908
        pc = 0x6fd8de; continue;
      case 0x6fd8de:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd8de: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd8e3: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd8e9: push edx
        R.push((R.ecx >>> 0)); // 6fd8ea: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd8eb: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd8ee: push ecx
        R.push((R.eax >>> 0)); // 6fd8ef: push eax
        R.push(0x20b0); // 6fd8f0: push 0x20b0
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd8f5: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd8f7: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd8fc: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd8fe: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd903: jmp 0x6ffabc
      case 0x6fd908:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fd908: test bl, 1
        if (R.zf) { pc = 0x6fd937; continue; } // 6fd90b: je 0x6fd937
        pc = 0x6fd90d; continue;
      case 0x6fd90d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd90d: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd912: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd918: push edx
        R.push((R.ecx >>> 0)); // 6fd919: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd91a: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd91d: push ecx
        R.push((R.eax >>> 0)); // 6fd91e: push eax
        R.push(0x20ae); // 6fd91f: push 0x20ae
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd924: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd926: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd92b: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd92d: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd932: jmp 0x6ffabc
      case 0x6fd937:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fd937: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd93c: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fd942: push edx
        R.push((R.ecx >>> 0)); // 6fd943: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd944: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fd947: test bl, 8
        R.push((R.ecx >>> 0)); // 6fd94a: push ecx
        R.push((R.eax >>> 0)); // 6fd94b: push eax
        if (R.zf) { pc = 0x6fd966; continue; } // 6fd94c: je 0x6fd966
        pc = 0x6fd94e; continue;
      case 0x6fd94e:
        R.push(0x20b1); // 6fd94e: push 0x20b1
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd953: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd955: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd95a: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd95c: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd961: jmp 0x6ffabc
      case 0x6fd966:
        R.push(0x1f72); // 6fd966: push 0x1f72
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd96b: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd96d: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd972: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd974: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd979: jmp 0x6ffabc
      case 0x6fd97e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6fd97e: test al, 1
        if (R.zf) { pc = 0x6fda70; continue; } // 6fd980: je 0x6fda70
        pc = 0x6fd986; continue;
      case 0x6fd986:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fd986: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6fd98a: test edx, edx
        if (R.zf) { pc = 0x6fd9ff; continue; } // 6fd98c: je 0x6fd9ff
        pc = 0x6fd98e; continue;
      case 0x6fd98e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fd98e: test al, 8
        if (R.zf) { pc = 0x6fd9b8; continue; } // 6fd990: je 0x6fd9b8
        pc = 0x6fd992; continue;
      case 0x6fd992:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd992: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd995: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fd99b: push 0
        R.push((R.ecx >>> 0)); // 6fd99d: push ecx
        R.push((R.edx >>> 0)); // 6fd99e: push edx
        R.push((R.eax >>> 0)); // 6fd99f: push eax
        R.push(0x20c3); // 6fd9a0: push 0x20c3
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9a5: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd9a7: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9ac: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd9ae: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd9b3: jmp 0x6ffabc
      case 0x6fd9b8:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fd9b8: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fd9ba: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fd9c0: push 0
        R.push((R.ecx >>> 0)); // 6fd9c2: push ecx
        if (R.zf) { pc = 0x6fd9e2; continue; } // 6fd9c3: je 0x6fd9e2
        pc = 0x6fd9c5; continue;
      case 0x6fd9c5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd9c5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fd9c8: push ecx
        R.push((R.eax >>> 0)); // 6fd9c9: push eax
        R.push(0x20c1); // 6fd9ca: push 0x20c1
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9cf: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd9d1: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9d6: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd9d8: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd9dd: jmp 0x6ffabc
      case 0x6fd9e2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fd9e2: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9e5: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fd9e7: push edx
        R.push((R.eax >>> 0)); // 6fd9e8: push eax
        R.push(0x20bf); // 6fd9e9: push 0x20bf
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fd9ee: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fd9f3: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fd9f5: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fd9fa: jmp 0x6ffabc
      case 0x6fd9ff:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fd9ff: test al, 8
        if (R.zf) { pc = 0x6fda29; continue; } // 6fda01: je 0x6fda29
        pc = 0x6fda03; continue;
      case 0x6fda03:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fda03: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fda09: push 0
        R.push((R.ecx >>> 0)); // 6fda0b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fda0c: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fda0f: push ecx
        R.push((R.eax >>> 0)); // 6fda10: push eax
        R.push(0x20bd); // 6fda11: push 0x20bd
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda16: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fda18: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda1d: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fda1f: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fda24: jmp 0x6ffabc
      case 0x6fda29:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fda29: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fda2b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fda31: push 0
        R.push((R.ecx >>> 0)); // 6fda33: push ecx
        if (R.zf) { pc = 0x6fda53; continue; } // 6fda34: je 0x6fda53
        pc = 0x6fda36; continue;
      case 0x6fda36:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fda36: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda39: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fda3b: push edx
        R.push((R.eax >>> 0)); // 6fda3c: push eax
        R.push(0x20bb); // 6fda3d: push 0x20bb
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fda42: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda47: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fda49: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fda4e: jmp 0x6ffabc
      case 0x6fda53:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fda53: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fda56: push ecx
        R.push((R.eax >>> 0)); // 6fda57: push eax
        R.push(0x20b9); // 6fda58: push 0x20b9
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda5d: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fda5f: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda64: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fda66: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fda6b: jmp 0x6ffabc
      case 0x6fda70:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6fda70: test al, 2
        if (R.zf) { pc = 0x6fdb62; continue; } // 6fda72: je 0x6fdb62
        pc = 0x6fda78; continue;
      case 0x6fda78:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fda78: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6fda7c: test edx, edx
        if (R.zf) { pc = 0x6fdaf1; continue; } // 6fda7e: je 0x6fdaf1
        pc = 0x6fda80; continue;
      case 0x6fda80:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fda80: test al, 8
        if (R.zf) { pc = 0x6fdaaa; continue; } // 6fda82: je 0x6fdaaa
        pc = 0x6fda84; continue;
      case 0x6fda84:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fda84: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fda87: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fda8d: push 0
        R.push((R.ecx >>> 0)); // 6fda8f: push ecx
        R.push((R.edx >>> 0)); // 6fda90: push edx
        R.push((R.eax >>> 0)); // 6fda91: push eax
        R.push(0x20c4); // 6fda92: push 0x20c4
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda97: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fda99: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fda9e: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdaa0: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdaa5: jmp 0x6ffabc
      case 0x6fdaaa:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdaaa: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdaac: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdab2: push 0
        R.push((R.ecx >>> 0)); // 6fdab4: push ecx
        if (R.zf) { pc = 0x6fdad4; continue; } // 6fdab5: je 0x6fdad4
        pc = 0x6fdab7; continue;
      case 0x6fdab7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdab7: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdaba: push ecx
        R.push((R.eax >>> 0)); // 6fdabb: push eax
        R.push(0x20c2); // 6fdabc: push 0x20c2
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdac1: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdac3: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdac8: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdaca: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdacf: jmp 0x6ffabc
      case 0x6fdad4:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdad4: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdad7: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdad9: push edx
        R.push((R.eax >>> 0)); // 6fdada: push eax
        R.push(0x20c0); // 6fdadb: push 0x20c0
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdae0: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdae5: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdae7: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdaec: jmp 0x6ffabc
      case 0x6fdaf1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fdaf1: test al, 8
        if (R.zf) { pc = 0x6fdb1b; continue; } // 6fdaf3: je 0x6fdb1b
        pc = 0x6fdaf5; continue;
      case 0x6fdaf5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdaf5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdafb: push 0
        R.push((R.ecx >>> 0)); // 6fdafd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdafe: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdb01: push ecx
        R.push((R.eax >>> 0)); // 6fdb02: push eax
        R.push(0x20be); // 6fdb03: push 0x20be
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb08: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdb0a: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb0f: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdb11: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdb16: jmp 0x6ffabc
      case 0x6fdb1b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdb1b: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdb1d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdb23: push 0
        R.push((R.ecx >>> 0)); // 6fdb25: push ecx
        if (R.zf) { pc = 0x6fdb45; continue; } // 6fdb26: je 0x6fdb45
        pc = 0x6fdb28; continue;
      case 0x6fdb28:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdb28: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb2b: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdb2d: push edx
        R.push((R.eax >>> 0)); // 6fdb2e: push eax
        R.push(0x20bc); // 6fdb2f: push 0x20bc
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdb34: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb39: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdb3b: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdb40: jmp 0x6ffabc
      case 0x6fdb45:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdb45: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdb48: push ecx
        R.push((R.eax >>> 0)); // 6fdb49: push eax
        R.push(0x20ba); // 6fdb4a: push 0x20ba
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb4f: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdb51: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb56: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdb58: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdb5d: jmp 0x6ffabc
      case 0x6fdb62:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdb62: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdb65: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdb6b: push 0
        R.push((R.ecx >>> 0)); // 6fdb6d: push ecx
        R.push((R.edx >>> 0)); // 6fdb6e: push edx
        R.push((R.eax >>> 0)); // 6fdb6f: push eax
        R.push(0x1f73); // 6fdb70: push 0x1f73
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb75: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdb77: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdb7c: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdb7e: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdb83: jmp 0x6ffabc
      case 0x6fdb88:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6fdb88: test al, 1
        if (R.zf) { pc = 0x6fdc7a; continue; } // 6fdb8a: je 0x6fdc7a
        pc = 0x6fdb90; continue;
      case 0x6fdb90:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fdb90: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6fdb94: test edx, edx
        if (R.zf) { pc = 0x6fdc09; continue; } // 6fdb96: je 0x6fdc09
        pc = 0x6fdb98; continue;
      case 0x6fdb98:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fdb98: test al, 8
        if (R.zf) { pc = 0x6fdbc2; continue; } // 6fdb9a: je 0x6fdbc2
        pc = 0x6fdb9c; continue;
      case 0x6fdb9c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdb9c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdba2: push 0
        R.push((R.ecx >>> 0)); // 6fdba4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdba5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdba8: push ecx
        R.push((R.eax >>> 0)); // 6fdba9: push eax
        R.push(0x20cf); // 6fdbaa: push 0x20cf
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbaf: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdbb1: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbb6: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdbb8: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdbbd: jmp 0x6ffabc
      case 0x6fdbc2:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdbc2: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdbc4: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdbca: push 0
        R.push((R.ecx >>> 0)); // 6fdbcc: push ecx
        if (R.zf) { pc = 0x6fdbec; continue; } // 6fdbcd: je 0x6fdbec
        pc = 0x6fdbcf; continue;
      case 0x6fdbcf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdbcf: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbd2: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdbd4: push edx
        R.push((R.eax >>> 0)); // 6fdbd5: push eax
        R.push(0x20cd); // 6fdbd6: push 0x20cd
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdbdb: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbe0: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdbe2: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdbe7: jmp 0x6ffabc
      case 0x6fdbec:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdbec: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdbef: push ecx
        R.push((R.eax >>> 0)); // 6fdbf0: push eax
        R.push(0x20cb); // 6fdbf1: push 0x20cb
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbf6: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdbf8: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdbfd: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdbff: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdc04: jmp 0x6ffabc
      case 0x6fdc09:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fdc09: test al, 8
        if (R.zf) { pc = 0x6fdc33; continue; } // 6fdc0b: je 0x6fdc33
        pc = 0x6fdc0d; continue;
      case 0x6fdc0d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdc0d: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdc10: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdc16: push 0
        R.push((R.ecx >>> 0)); // 6fdc18: push ecx
        R.push((R.edx >>> 0)); // 6fdc19: push edx
        R.push((R.eax >>> 0)); // 6fdc1a: push eax
        R.push(0x20c9); // 6fdc1b: push 0x20c9
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc20: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdc22: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc27: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdc29: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdc2e: jmp 0x6ffabc
      case 0x6fdc33:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdc33: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdc35: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdc3b: push 0
        R.push((R.ecx >>> 0)); // 6fdc3d: push ecx
        if (R.zf) { pc = 0x6fdc5d; continue; } // 6fdc3e: je 0x6fdc5d
        pc = 0x6fdc40; continue;
      case 0x6fdc40:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdc40: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdc43: push ecx
        R.push((R.eax >>> 0)); // 6fdc44: push eax
        R.push(0x20c7); // 6fdc45: push 0x20c7
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc4a: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdc4c: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc51: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdc53: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdc58: jmp 0x6ffabc
      case 0x6fdc5d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdc5d: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc60: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdc62: push edx
        R.push((R.eax >>> 0)); // 6fdc63: push eax
        R.push(0x20c5); // 6fdc64: push 0x20c5
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdc69: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdc6e: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdc70: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdc75: jmp 0x6ffabc
      case 0x6fdc7a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6fdc7a: test al, 2
        if (R.zf) { pc = 0x6fdd6c; continue; } // 6fdc7c: je 0x6fdd6c
        pc = 0x6fdc82; continue;
      case 0x6fdc82:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fdc82: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6fdc86: test edx, edx
        if (R.zf) { pc = 0x6fdcfb; continue; } // 6fdc88: je 0x6fdcfb
        pc = 0x6fdc8a; continue;
      case 0x6fdc8a:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fdc8a: test al, 8
        if (R.zf) { pc = 0x6fdcb4; continue; } // 6fdc8c: je 0x6fdcb4
        pc = 0x6fdc8e; continue;
      case 0x6fdc8e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdc8e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdc94: push 0
        R.push((R.ecx >>> 0)); // 6fdc96: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdc97: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdc9a: push ecx
        R.push((R.eax >>> 0)); // 6fdc9b: push eax
        R.push(0x20d0); // 6fdc9c: push 0x20d0
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdca1: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdca3: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdca8: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdcaa: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdcaf: jmp 0x6ffabc
      case 0x6fdcb4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdcb4: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdcb6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdcbc: push 0
        R.push((R.ecx >>> 0)); // 6fdcbe: push ecx
        if (R.zf) { pc = 0x6fdcde; continue; } // 6fdcbf: je 0x6fdcde
        pc = 0x6fdcc1; continue;
      case 0x6fdcc1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdcc1: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdcc4: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdcc6: push edx
        R.push((R.eax >>> 0)); // 6fdcc7: push eax
        R.push(0x20ce); // 6fdcc8: push 0x20ce
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdccd: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdcd2: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdcd4: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdcd9: jmp 0x6ffabc
      case 0x6fdcde:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdcde: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdce1: push ecx
        R.push((R.eax >>> 0)); // 6fdce2: push eax
        R.push(0x20cc); // 6fdce3: push 0x20cc
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdce8: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdcea: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdcef: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdcf1: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdcf6: jmp 0x6ffabc
      case 0x6fdcfb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6fdcfb: test al, 8
        if (R.zf) { pc = 0x6fdd25; continue; } // 6fdcfd: je 0x6fdd25
        pc = 0x6fdcff; continue;
      case 0x6fdcff:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdcff: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdd02: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdd08: push 0
        R.push((R.ecx >>> 0)); // 6fdd0a: push ecx
        R.push((R.edx >>> 0)); // 6fdd0b: push edx
        R.push((R.eax >>> 0)); // 6fdd0c: push eax
        R.push(0x20ca); // 6fdd0d: push 0x20ca
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd12: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdd14: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd19: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdd1b: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdd20: jmp 0x6ffabc
      case 0x6fdd25:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6fdd25: test al, 4
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdd27: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdd2d: push 0
        R.push((R.ecx >>> 0)); // 6fdd2f: push ecx
        if (R.zf) { pc = 0x6fdd4f; continue; } // 6fdd30: je 0x6fdd4f
        pc = 0x6fdd32; continue;
      case 0x6fdd32:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdd32: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdd35: push ecx
        R.push((R.eax >>> 0)); // 6fdd36: push eax
        R.push(0x20c8); // 6fdd37: push 0x20c8
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd3c: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdd3e: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd43: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdd45: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdd4a: jmp 0x6ffabc
      case 0x6fdd4f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdd4f: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd52: mov ecx, eax
        R.push((R.edx >>> 0)); // 6fdd54: push edx
        R.push((R.eax >>> 0)); // 6fdd55: push eax
        R.push(0x20c6); // 6fdd56: push 0x20c6
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdd5b: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd60: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdd62: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdd67: jmp 0x6ffabc
      case 0x6fdd6c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdd6c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdd72: push 0
        R.push((R.ecx >>> 0)); // 6fdd74: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdd75: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdd78: push ecx
        R.push((R.eax >>> 0)); // 6fdd79: push eax
        R.push(0x21e4); // 6fdd7a: push 0x21e4
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd7f: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdd81: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdd86: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdd88: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdd8d: jmp 0x6ffabc
      case 0x6fdd92:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdd92: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdd97: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fdd9d: push edx
        R.push((R.ecx >>> 0)); // 6fdd9e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdd9f: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdda2: push ecx
        R.push((R.eax >>> 0)); // 6fdda3: push eax
        R.push(0x1f71); // 6fdda4: push 0x1f71
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdda9: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fddab: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fddb0: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fddb2: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fddb7: jmp 0x6ffabc
      case 0x6fddbc:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6fddbc: test bl, 0x80
        if (R.zf) { pc = 0x6fdde6; continue; } // 6fddbf: je 0x6fdde6
        pc = 0x6fddc1; continue;
      case 0x6fddc1:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fddc1: test bl, 1
        if (!R.zf) { pc = 0x6fdde6; continue; } // 6fddc4: jne 0x6fdde6
        pc = 0x6fddc6; continue;
      case 0x6fddc6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fddc6: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fddc9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fddcf: push 0
        R.push((R.edx >>> 0)); // 6fddd1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fddd2: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fddd5: push edx
        R.push((R.ecx >>> 0)); // 6fddd6: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fddd7: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fddda: push ecx
        R.push((R.eax >>> 0)); // 6fdddb: push eax
        R.push(0x2148); // 6fdddc: push 0x2148
        pc = 0x6ffaae; continue; // 6fdde1: jmp 0x6ffaae
      case 0x6fdde6:
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fdde6: mov edx, dword ptr [esp + 0x298]
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fdded: mov eax, dword ptr [esp + 0x294]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fddf4: test cl, cl
        R.push((R.edx >>> 0)); // 6fddf6: push edx
        R.push((R.eax >>> 0)); // 6fddf7: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fddf8: sete cl
        R.push((R.ecx >>> 0)); // 6fddfb: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fddfc: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6fde02: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fde07: test al, al
        if (R.zf) { pc = 0x6fde2e; continue; } // 6fde09: je 0x6fde2e
        pc = 0x6fde0b; continue;
      case 0x6fde0b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde0b: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde0e: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fde11: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fde17: push 0
        R.push((R.edx >>> 0)); // 6fde19: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde1a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fde1d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde1e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fde21: push edx
        R.push((R.eax >>> 0)); // 6fde22: push eax
        R.push((R.ecx >>> 0)); // 6fde23: push ecx
        R.push(0x21d5); // 6fde24: push 0x21d5
        pc = 0x6ffab0; continue; // 6fde29: jmp 0x6ffab0
      case 0x6fde2e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fde2e: test bl, 2
        if (R.zf) { pc = 0x6fde56; continue; } // 6fde31: je 0x6fde56
        pc = 0x6fde33; continue;
      case 0x6fde33:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde33: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde36: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fde39: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fde3f: push 0
        R.push((R.edx >>> 0)); // 6fde41: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde42: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fde45: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde46: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fde49: push edx
        R.push((R.eax >>> 0)); // 6fde4a: push eax
        R.push((R.ecx >>> 0)); // 6fde4b: push ecx
        R.push(0x20b6); // 6fde4c: push 0x20b6
        pc = 0x6ffab0; continue; // 6fde51: jmp 0x6ffab0
      case 0x6fde56:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fde56: test bl, 4
        if (R.zf) { pc = 0x6fde7e; continue; } // 6fde59: je 0x6fde7e
        pc = 0x6fde5b; continue;
      case 0x6fde5b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde5b: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde5e: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fde61: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fde67: push 0
        R.push((R.edx >>> 0)); // 6fde69: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde6a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fde6d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde6e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fde71: push edx
        R.push((R.eax >>> 0)); // 6fde72: push eax
        R.push((R.ecx >>> 0)); // 6fde73: push ecx
        R.push(0x20b7); // 6fde74: push 0x20b7
        pc = 0x6ffab0; continue; // 6fde79: jmp 0x6ffab0
      case 0x6fde7e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fde7e: test bl, 1
        if (R.zf) { pc = 0x6fdea6; continue; } // 6fde81: je 0x6fdea6
        pc = 0x6fde83; continue;
      case 0x6fde83:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde83: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde86: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fde89: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fde8f: push 0
        R.push((R.edx >>> 0)); // 6fde91: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde92: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fde95: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fde96: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fde99: push edx
        R.push((R.eax >>> 0)); // 6fde9a: push eax
        R.push((R.ecx >>> 0)); // 6fde9b: push ecx
        R.push(0x20b5); // 6fde9c: push 0x20b5
        pc = 0x6ffab0; continue; // 6fdea1: jmp 0x6ffab0
      case 0x6fdea6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdea6: mov dl, byte ptr [edi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdea9: mov al, byte ptr [edi + 0x2e]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdeac: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fdeb2: push 0
        R.push((R.edx >>> 0)); // 6fdeb4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdeb5: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fdeb8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdeb9: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fdebc: push edx
        R.push((R.eax >>> 0)); // 6fdebd: push eax
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fdebe: test bl, 8
        R.push((R.ecx >>> 0)); // 6fdec1: push ecx
        if (R.zf) { pc = 0x6fdece; continue; } // 6fdec2: je 0x6fdece
        pc = 0x6fdec4; continue;
      case 0x6fdec4:
        R.push(0x20b8); // 6fdec4: push 0x20b8
        pc = 0x6ffab0; continue; // 6fdec9: jmp 0x6ffab0
      case 0x6fdece:
        R.push(0x1f6d); // 6fdece: push 0x1f6d
        pc = 0x6ffab0; continue; // 6fded3: jmp 0x6ffab0
      case 0x6fded8:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6fded8: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6fdedc: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6fdee2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6fdee4: test ah, 1
        if (R.zf) { pc = 0x6fdf13; continue; } // 6fdee7: je 0x6fdf13
        pc = 0x6fdee9; continue;
      case 0x6fdee9:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdee9: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdeee: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fdef4: push edx
        R.push((R.ecx >>> 0)); // 6fdef5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdef6: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdef9: push ecx
        R.push((R.eax >>> 0)); // 6fdefa: push eax
        R.push(0x2130); // 6fdefb: push 0x2130
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdf00: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdf02: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdf07: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdf09: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdf0e: jmp 0x6ffabc
      case 0x6fdf13:
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fdf13: mov edx, dword ptr [esp + 0x298]
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fdf1a: mov eax, dword ptr [esp + 0x294]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6fdf21: test cl, cl
        R.push((R.edx >>> 0)); // 6fdf23: push edx
        R.push((R.eax >>> 0)); // 6fdf24: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fdf25: sete cl
        R.push((R.ecx >>> 0)); // 6fdf28: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdf29: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6fdf2f: call 0x6cb960
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdf34: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fdf3a: test al, al
        if (!R.zf) { pc = 0x6fdf63; continue; } // 6fdf3c: jne 0x6fdf63
        pc = 0x6fdf3e; continue;
      case 0x6fdf3e:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdf3e: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdf43: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fdf46: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdf47: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fdf4a: push eax
        R.push((R.edx >>> 0)); // 6fdf4b: push edx
        R.push((R.ecx >>> 0)); // 6fdf4c: push ecx
        R.push(0x2131); // 6fdf4d: push 0x2131
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdf52: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdf57: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdf59: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdf5e: jmp 0x6ffabc
      case 0x6fdf63:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdf63: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdf68: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fdf6b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdf6c: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fdf6f: push edx
        R.push((R.eax >>> 0)); // 6fdf70: push eax
        R.push((R.ecx >>> 0)); // 6fdf71: push ecx
        R.push(0x1f80); // 6fdf72: push 0x1f80
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdf77: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdf7c: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdf7e: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdf83: jmp 0x6ffabc
      case 0x6fdf88:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdf88: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdf8d: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fdf93: push edx
        R.push((R.ecx >>> 0)); // 6fdf94: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdf95: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fdf98: push ecx
        R.push((R.eax >>> 0)); // 6fdf99: push eax
        R.push(0x1f7e); // 6fdf9a: push 0x1f7e
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdf9f: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdfa1: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdfa6: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdfa8: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdfad: jmp 0x6ffabc
      case 0x6fdfb2:
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fdfb2: mov edx, dword ptr [esp + 0x294]
        R.ecx = ((R.esi >>> 0)) | 0; // 6fdfb9: mov ecx, esi
        R.push((R.edx >>> 0)); // 6fdfbb: push edx
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 6fdfbc: call 0x6cb910
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fdfc1: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fdfc7: test al, al
        if (R.zf) { pc = 0x6fdff0; continue; } // 6fdfc9: je 0x6fdff0
        pc = 0x6fdfcb; continue;
      case 0x6fdfcb:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdfcb: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdfd0: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fdfd3: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdfd4: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fdfd7: push edx
        R.push((R.eax >>> 0)); // 6fdfd8: push eax
        R.push((R.ecx >>> 0)); // 6fdfd9: push ecx
        R.push(0x21bc); // 6fdfda: push 0x21bc
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fdfdf: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fdfe4: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fdfe6: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fdfeb: jmp 0x6ffabc
      case 0x6fdff0:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fdff0: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdff5: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fdff8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fdff9: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fdffc: push eax
        R.push((R.edx >>> 0)); // 6fdffd: push edx
        R.push((R.ecx >>> 0)); // 6fdffe: push ecx
        R.push(0x1f7d); // 6fdfff: push 0x1f7d
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fe004: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fe009: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fe00b: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fe010: jmp 0x6ffabc
      case 0x6fe015:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe015: movsx edx, byte ptr [esp + 0x12]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe01a: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe020: push edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6fe021: test edi, edi
        if (R.zf) { pc = 0x6fe03d; continue; } // 6fe023: je 0x6fe03d
        pc = 0x6fe025; continue;
      case 0x6fe025:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe025: mov dl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fe028: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe029: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe02c: push edx
        R.push((R.ecx >>> 0)); // 6fe02d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe02e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fe031: push ecx
        R.push((R.eax >>> 0)); // 6fe032: push eax
        R.push(0x1f7b); // 6fe033: push 0x1f7b
        pc = 0x6ffaae; continue; // 6fe038: jmp 0x6ffaae
      case 0x6fe03d:
        R.push((R.ecx >>> 0)); // 6fe03d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe03e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fe041: push ecx
        R.push((R.eax >>> 0)); // 6fe042: push eax
        R.push(0x1f7c); // 6fe043: push 0x1f7c
        R.ecx = ((R.eax >>> 0)) | 0; // 6fe048: mov ecx, eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6fe04a: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6fe04f: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6fe051: call 0x7002f0
        pc = 0x6ffabc; continue; // 6fe056: jmp 0x6ffabc
      case 0x6fe05b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6fe05b: test bl, 0x80
        if (R.zf) { pc = 0x6fe085; continue; } // 6fe05e: je 0x6fe085
        pc = 0x6fe060; continue;
      case 0x6fe060:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe060: test bl, 1
        if (!R.zf) { pc = 0x6fe085; continue; } // 6fe063: jne 0x6fe085
        pc = 0x6fe065; continue;
      case 0x6fe065:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe065: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe068: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6fe06e: push 0
        R.push((R.edx >>> 0)); // 6fe070: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe071: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe074: push edx
        R.push((R.ecx >>> 0)); // 6fe075: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe076: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6fe079: push ecx
        R.push((R.eax >>> 0)); // 6fe07a: push eax
        R.push(0x214a); // 6fe07b: push 0x214a
        pc = 0x6ffaae; continue; // 6fe080: jmp 0x6ffaae
      case 0x6fe085:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe085: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700340, { n: 0, thisEcx: true, calleeClean: false }); // 6fe08b: call 0x700340
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe090: test al, al
        if (!R.zf) { pc = 0x6fe5d2; continue; } // 6fe092: jne 0x6fe5d2
        pc = 0x6fe098; continue;
      case 0x6fe098:
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6fe098: mov edx, dword ptr [esp + 0x28c]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fe09f: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0a3: mov al, byte ptr [edx]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe0a5: test al, al
        if (!R.zf) { pc = 0x6fe20a; continue; } // 6fe0a7: jne 0x6fe20a
        pc = 0x6fe0ad; continue;
      case 0x6fe0ad:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe0ad: test ecx, ecx
        if (!R.zf) { pc = 0x6fe20a; continue; } // 6fe0af: jne 0x6fe20a
        pc = 0x6fe0b5; continue;
      case 0x6fe0b5:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe0b5: test bl, 0x10
        if (R.zf) { pc = 0x6fe0e1; continue; } // 6fe0b8: je 0x6fe0e1
        pc = 0x6fe0ba; continue;
      case 0x6fe0ba:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe0ba: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0bf: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe0c2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe0c8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0c9: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe0cc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0cd: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe0d0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0d1: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe0d4: push edx
        R.push((R.eax >>> 0)); // 6fe0d5: push eax
        R.push((R.ecx >>> 0)); // 6fe0d6: push ecx
        R.push(0x2026); // 6fe0d7: push 0x2026
        pc = 0x6ffab0; continue; // 6fe0dc: jmp 0x6ffab0
      case 0x6fe0e1:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe0e1: test bl, 0x20
        if (R.zf) { pc = 0x6fe10d; continue; } // 6fe0e4: je 0x6fe10d
        pc = 0x6fe0e6; continue;
      case 0x6fe0e6:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe0e6: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0eb: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe0ee: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe0f4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0f5: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe0f8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0f9: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe0fc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe0fd: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe100: push eax
        R.push((R.edx >>> 0)); // 6fe101: push edx
        R.push((R.ecx >>> 0)); // 6fe102: push ecx
        R.push(0x2027); // 6fe103: push 0x2027
        pc = 0x6ffab0; continue; // 6fe108: jmp 0x6ffab0
      case 0x6fe10d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe10d: test bl, 0x40
        if (R.zf) { pc = 0x6fe139; continue; } // 6fe110: je 0x6fe139
        pc = 0x6fe112; continue;
      case 0x6fe112:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe112: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe117: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe11a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe120: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe121: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe124: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe125: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe128: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe129: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe12c: push edx
        R.push((R.eax >>> 0)); // 6fe12d: push eax
        R.push((R.ecx >>> 0)); // 6fe12e: push ecx
        R.push(0x2028); // 6fe12f: push 0x2028
        pc = 0x6ffab0; continue; // 6fe134: jmp 0x6ffab0
      case 0x6fe139:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe139: test bl, 2
        if (R.zf) { pc = 0x6fe165; continue; } // 6fe13c: je 0x6fe165
        pc = 0x6fe13e; continue;
      case 0x6fe13e:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe13e: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe143: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe146: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe14c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe14d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe150: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe151: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe154: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe155: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe158: push eax
        R.push((R.edx >>> 0)); // 6fe159: push edx
        R.push((R.ecx >>> 0)); // 6fe15a: push ecx
        R.push(0x2023); // 6fe15b: push 0x2023
        pc = 0x6ffab0; continue; // 6fe160: jmp 0x6ffab0
      case 0x6fe165:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe165: test bl, 4
        if (R.zf) { pc = 0x6fe191; continue; } // 6fe168: je 0x6fe191
        pc = 0x6fe16a; continue;
      case 0x6fe16a:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe16a: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe16f: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe172: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe178: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe179: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe17c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe17d: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe180: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe181: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe184: push edx
        R.push((R.eax >>> 0)); // 6fe185: push eax
        R.push((R.ecx >>> 0)); // 6fe186: push ecx
        R.push(0x2024); // 6fe187: push 0x2024
        pc = 0x6ffab0; continue; // 6fe18c: jmp 0x6ffab0
      case 0x6fe191:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe191: test bl, 1
        if (R.zf) { pc = 0x6fe1bd; continue; } // 6fe194: je 0x6fe1bd
        pc = 0x6fe196; continue;
      case 0x6fe196:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe196: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe19b: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe19e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe1a4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1a5: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe1a8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1a9: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe1ac: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1ad: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe1b0: push eax
        R.push((R.edx >>> 0)); // 6fe1b1: push edx
        R.push((R.ecx >>> 0)); // 6fe1b2: push ecx
        R.push(0x2022); // 6fe1b3: push 0x2022
        pc = 0x6ffab0; continue; // 6fe1b8: jmp 0x6ffab0
      case 0x6fe1bd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe1bd: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe1c3: test bl, 8
        if (R.zf) { pc = 0x6fe1e9; continue; } // 6fe1c6: je 0x6fe1e9
        pc = 0x6fe1c8; continue;
      case 0x6fe1c8:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe1c8: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1cd: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6fe1d0: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1d1: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe1d4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1d5: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe1d8: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1d9: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe1dc: push edx
        R.push((R.eax >>> 0)); // 6fe1dd: push eax
        R.push((R.ecx >>> 0)); // 6fe1de: push ecx
        R.push(0x2025); // 6fe1df: push 0x2025
        pc = 0x6ffab0; continue; // 6fe1e4: jmp 0x6ffab0
      case 0x6fe1e9:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe1e9: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1ee: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fe1f1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1f2: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe1f5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1f6: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe1f9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe1fa: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe1fd: push eax
        R.push((R.edx >>> 0)); // 6fe1fe: push edx
        R.push((R.ecx >>> 0)); // 6fe1ff: push ecx
        R.push(0x1f67); // 6fe200: push 0x1f67
        pc = 0x6ffab0; continue; // 6fe205: jmp 0x6ffab0
      case 0x6fe20a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe20a: test al, al
        if (!R.zf) { pc = 0x6fe35a; continue; } // 6fe20c: jne 0x6fe35a
        pc = 0x6fe212; continue;
      case 0x6fe212:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe212: test ecx, ecx
        if (R.zf) { pc = 0x6fe352; continue; } // 6fe214: je 0x6fe352
        pc = 0x6fe21a; continue;
      case 0x6fe21a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe21a: test bl, 0x10
        if (R.zf) { pc = 0x6fe246; continue; } // 6fe21d: je 0x6fe246
        pc = 0x6fe21f; continue;
      case 0x6fe21f:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe21f: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe224: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe227: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe22d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe22e: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe231: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe232: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe235: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe236: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe239: push edx
        R.push((R.eax >>> 0)); // 6fe23a: push eax
        R.push((R.ecx >>> 0)); // 6fe23b: push ecx
        R.push(0x202d); // 6fe23c: push 0x202d
        pc = 0x6ffab0; continue; // 6fe241: jmp 0x6ffab0
      case 0x6fe246:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe246: test bl, 0x20
        if (R.zf) { pc = 0x6fe272; continue; } // 6fe249: je 0x6fe272
        pc = 0x6fe24b; continue;
      case 0x6fe24b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe24b: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe250: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe253: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe259: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe25a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe25d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe25e: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe261: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe262: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe265: push eax
        R.push((R.edx >>> 0)); // 6fe266: push edx
        R.push((R.ecx >>> 0)); // 6fe267: push ecx
        R.push(0x202e); // 6fe268: push 0x202e
        pc = 0x6ffab0; continue; // 6fe26d: jmp 0x6ffab0
      case 0x6fe272:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe272: test bl, 0x40
        if (R.zf) { pc = 0x6fe29e; continue; } // 6fe275: je 0x6fe29e
        pc = 0x6fe277; continue;
      case 0x6fe277:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe277: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe27c: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe27f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe285: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe286: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe289: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe28a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe28d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe28e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe291: push edx
        R.push((R.eax >>> 0)); // 6fe292: push eax
        R.push((R.ecx >>> 0)); // 6fe293: push ecx
        R.push(0x202f); // 6fe294: push 0x202f
        pc = 0x6ffab0; continue; // 6fe299: jmp 0x6ffab0
      case 0x6fe29e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe29e: test bl, 2
        if (R.zf) { pc = 0x6fe2ca; continue; } // 6fe2a1: je 0x6fe2ca
        pc = 0x6fe2a3; continue;
      case 0x6fe2a3:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe2a3: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2a8: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe2ab: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe2b1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2b2: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe2b5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2b6: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe2b9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2ba: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe2bd: push eax
        R.push((R.edx >>> 0)); // 6fe2be: push edx
        R.push((R.ecx >>> 0)); // 6fe2bf: push ecx
        R.push(0x202a); // 6fe2c0: push 0x202a
        pc = 0x6ffab0; continue; // 6fe2c5: jmp 0x6ffab0
      case 0x6fe2ca:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe2ca: test bl, 4
        if (R.zf) { pc = 0x6fe2f6; continue; } // 6fe2cd: je 0x6fe2f6
        pc = 0x6fe2cf; continue;
      case 0x6fe2cf:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe2cf: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2d4: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe2d7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe2dd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2de: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe2e1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2e2: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe2e5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe2e6: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe2e9: push edx
        R.push((R.eax >>> 0)); // 6fe2ea: push eax
        R.push((R.ecx >>> 0)); // 6fe2eb: push ecx
        R.push(0x202b); // 6fe2ec: push 0x202b
        pc = 0x6ffab0; continue; // 6fe2f1: jmp 0x6ffab0
      case 0x6fe2f6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe2f6: test bl, 1
        if (R.zf) { pc = 0x6fe322; continue; } // 6fe2f9: je 0x6fe322
        pc = 0x6fe2fb; continue;
      case 0x6fe2fb:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe2fb: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe300: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe303: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe309: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe30a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe30d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe30e: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe311: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe312: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe315: push eax
        R.push((R.edx >>> 0)); // 6fe316: push edx
        R.push((R.ecx >>> 0)); // 6fe317: push ecx
        R.push(0x2029); // 6fe318: push 0x2029
        pc = 0x6ffab0; continue; // 6fe31d: jmp 0x6ffab0
      case 0x6fe322:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe322: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe328: test bl, 8
        if (R.zf) { pc = 0x6fe1e9; continue; } // 6fe32b: je 0x6fe1e9
        pc = 0x6fe331; continue;
      case 0x6fe331:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe331: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe336: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6fe339: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe33a: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe33d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe33e: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe341: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe342: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe345: push edx
        R.push((R.eax >>> 0)); // 6fe346: push eax
        R.push((R.ecx >>> 0)); // 6fe347: push ecx
        R.push(0x202c); // 6fe348: push 0x202c
        pc = 0x6ffab0; continue; // 6fe34d: jmp 0x6ffab0
      case 0x6fe352:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe352: test al, al
        if (R.zf) { pc = 0x6fe49a; continue; } // 6fe354: je 0x6fe49a
        pc = 0x6fe35a; continue;
      case 0x6fe35a:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe35a: test ecx, ecx
        if (!R.zf) { pc = 0x6fe49a; continue; } // 6fe35c: jne 0x6fe49a
        pc = 0x6fe362; continue;
      case 0x6fe362:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe362: test bl, 0x10
        if (R.zf) { pc = 0x6fe38e; continue; } // 6fe365: je 0x6fe38e
        pc = 0x6fe367; continue;
      case 0x6fe367:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe367: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe36c: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe36f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe375: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe376: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe379: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe37a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe37d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe37e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe381: push edx
        R.push((R.eax >>> 0)); // 6fe382: push eax
        R.push((R.ecx >>> 0)); // 6fe383: push ecx
        R.push(0x2034); // 6fe384: push 0x2034
        pc = 0x6ffab0; continue; // 6fe389: jmp 0x6ffab0
      case 0x6fe38e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe38e: test bl, 0x20
        if (R.zf) { pc = 0x6fe3ba; continue; } // 6fe391: je 0x6fe3ba
        pc = 0x6fe393; continue;
      case 0x6fe393:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe393: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe398: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe39b: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe3a1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3a2: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe3a5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3a6: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe3a9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3aa: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe3ad: push eax
        R.push((R.edx >>> 0)); // 6fe3ae: push edx
        R.push((R.ecx >>> 0)); // 6fe3af: push ecx
        R.push(0x2035); // 6fe3b0: push 0x2035
        pc = 0x6ffab0; continue; // 6fe3b5: jmp 0x6ffab0
      case 0x6fe3ba:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe3ba: test bl, 0x40
        if (R.zf) { pc = 0x6fe3e6; continue; } // 6fe3bd: je 0x6fe3e6
        pc = 0x6fe3bf; continue;
      case 0x6fe3bf:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe3bf: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3c4: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe3c7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe3cd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3ce: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe3d1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3d2: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe3d5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3d6: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe3d9: push edx
        R.push((R.eax >>> 0)); // 6fe3da: push eax
        R.push((R.ecx >>> 0)); // 6fe3db: push ecx
        R.push(0x2036); // 6fe3dc: push 0x2036
        pc = 0x6ffab0; continue; // 6fe3e1: jmp 0x6ffab0
      case 0x6fe3e6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe3e6: test bl, 2
        if (R.zf) { pc = 0x6fe412; continue; } // 6fe3e9: je 0x6fe412
        pc = 0x6fe3eb; continue;
      case 0x6fe3eb:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe3eb: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3f0: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe3f3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe3f9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3fa: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe3fd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe3fe: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe401: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe402: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe405: push eax
        R.push((R.edx >>> 0)); // 6fe406: push edx
        R.push((R.ecx >>> 0)); // 6fe407: push ecx
        R.push(0x2031); // 6fe408: push 0x2031
        pc = 0x6ffab0; continue; // 6fe40d: jmp 0x6ffab0
      case 0x6fe412:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe412: test bl, 4
        if (R.zf) { pc = 0x6fe43e; continue; } // 6fe415: je 0x6fe43e
        pc = 0x6fe417; continue;
      case 0x6fe417:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe417: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe41c: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe41f: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe425: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe426: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe429: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe42a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe42d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe42e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe431: push edx
        R.push((R.eax >>> 0)); // 6fe432: push eax
        R.push((R.ecx >>> 0)); // 6fe433: push ecx
        R.push(0x2032); // 6fe434: push 0x2032
        pc = 0x6ffab0; continue; // 6fe439: jmp 0x6ffab0
      case 0x6fe43e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe43e: test bl, 1
        if (R.zf) { pc = 0x6fe46a; continue; } // 6fe441: je 0x6fe46a
        pc = 0x6fe443; continue;
      case 0x6fe443:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe443: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe448: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe44b: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe451: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe452: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe455: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe456: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe459: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe45a: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe45d: push eax
        R.push((R.edx >>> 0)); // 6fe45e: push edx
        R.push((R.ecx >>> 0)); // 6fe45f: push ecx
        R.push(0x2030); // 6fe460: push 0x2030
        pc = 0x6ffab0; continue; // 6fe465: jmp 0x6ffab0
      case 0x6fe46a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe46a: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe470: test bl, 8
        if (R.zf) { pc = 0x6fe1e9; continue; } // 6fe473: je 0x6fe1e9
        pc = 0x6fe479; continue;
      case 0x6fe479:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe479: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe47e: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6fe481: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe482: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe485: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe486: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe489: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe48a: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe48d: push edx
        R.push((R.eax >>> 0)); // 6fe48e: push eax
        R.push((R.ecx >>> 0)); // 6fe48f: push ecx
        R.push(0x2033); // 6fe490: push 0x2033
        pc = 0x6ffab0; continue; // 6fe495: jmp 0x6ffab0
      case 0x6fe49a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe49a: test bl, 0x10
        if (R.zf) { pc = 0x6fe4c6; continue; } // 6fe49d: je 0x6fe4c6
        pc = 0x6fe49f; continue;
      case 0x6fe49f:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe49f: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4a4: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe4a7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe4ad: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4ae: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe4b1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4b2: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe4b5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4b6: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe4b9: push edx
        R.push((R.eax >>> 0)); // 6fe4ba: push eax
        R.push((R.ecx >>> 0)); // 6fe4bb: push ecx
        R.push(0x203b); // 6fe4bc: push 0x203b
        pc = 0x6ffab0; continue; // 6fe4c1: jmp 0x6ffab0
      case 0x6fe4c6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe4c6: test bl, 0x20
        if (R.zf) { pc = 0x6fe4f2; continue; } // 6fe4c9: je 0x6fe4f2
        pc = 0x6fe4cb; continue;
      case 0x6fe4cb:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe4cb: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4d0: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe4d3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe4d9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4da: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe4dd: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4de: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe4e1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4e2: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe4e5: push eax
        R.push((R.edx >>> 0)); // 6fe4e6: push edx
        R.push((R.ecx >>> 0)); // 6fe4e7: push ecx
        R.push(0x203c); // 6fe4e8: push 0x203c
        pc = 0x6ffab0; continue; // 6fe4ed: jmp 0x6ffab0
      case 0x6fe4f2:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe4f2: test bl, 0x40
        if (R.zf) { pc = 0x6fe51e; continue; } // 6fe4f5: je 0x6fe51e
        pc = 0x6fe4f7; continue;
      case 0x6fe4f7:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe4f7: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe4fc: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe4ff: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe505: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe506: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe509: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe50a: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe50d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe50e: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe511: push edx
        R.push((R.eax >>> 0)); // 6fe512: push eax
        R.push((R.ecx >>> 0)); // 6fe513: push ecx
        R.push(0x203d); // 6fe514: push 0x203d
        pc = 0x6ffab0; continue; // 6fe519: jmp 0x6ffab0
      case 0x6fe51e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe51e: test bl, 2
        if (R.zf) { pc = 0x6fe54a; continue; } // 6fe521: je 0x6fe54a
        pc = 0x6fe523; continue;
      case 0x6fe523:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe523: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe528: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe52b: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe531: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe532: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe535: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe536: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe539: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe53a: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe53d: push eax
        R.push((R.edx >>> 0)); // 6fe53e: push edx
        R.push((R.ecx >>> 0)); // 6fe53f: push ecx
        R.push(0x2038); // 6fe540: push 0x2038
        pc = 0x6ffab0; continue; // 6fe545: jmp 0x6ffab0
      case 0x6fe54a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe54a: test bl, 4
        if (R.zf) { pc = 0x6fe576; continue; } // 6fe54d: je 0x6fe576
        pc = 0x6fe54f; continue;
      case 0x6fe54f:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe54f: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe554: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe557: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe55d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe55e: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe561: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe562: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe565: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe566: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe569: push edx
        R.push((R.eax >>> 0)); // 6fe56a: push eax
        R.push((R.ecx >>> 0)); // 6fe56b: push ecx
        R.push(0x2039); // 6fe56c: push 0x2039
        pc = 0x6ffab0; continue; // 6fe571: jmp 0x6ffab0
      case 0x6fe576:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe576: test bl, 1
        if (R.zf) { pc = 0x6fe5a2; continue; } // 6fe579: je 0x6fe5a2
        pc = 0x6fe57b; continue;
      case 0x6fe57b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe57b: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe580: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe583: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe589: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe58a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe58d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe58e: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe591: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe592: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe595: push eax
        R.push((R.edx >>> 0)); // 6fe596: push edx
        R.push((R.ecx >>> 0)); // 6fe597: push ecx
        R.push(0x2037); // 6fe598: push 0x2037
        pc = 0x6ffab0; continue; // 6fe59d: jmp 0x6ffab0
      case 0x6fe5a2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe5a2: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe5a8: test bl, 8
        if (R.zf) { pc = 0x6fe1e9; continue; } // 6fe5ab: je 0x6fe1e9
        pc = 0x6fe5b1; continue;
      case 0x6fe5b1:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe5b1: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5b6: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6fe5b9: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5ba: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe5bd: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5be: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe5c1: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5c2: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe5c5: push edx
        R.push((R.eax >>> 0)); // 6fe5c6: push eax
        R.push((R.ecx >>> 0)); // 6fe5c7: push ecx
        R.push(0x203a); // 6fe5c8: push 0x203a
        pc = 0x6ffab0; continue; // 6fe5cd: jmp 0x6ffab0
      case 0x6fe5d2:
        R.eax = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6fe5d2: mov eax, dword ptr [esp + 0x28c]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6fe5d9: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5dd: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe5df: test al, al
        if (!R.zf) { pc = 0x6fe727; continue; } // 6fe5e1: jne 0x6fe727
        pc = 0x6fe5e7; continue;
      case 0x6fe5e7:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe5e7: test ecx, ecx
        if (!R.zf) { pc = 0x6fe727; continue; } // 6fe5e9: jne 0x6fe727
        pc = 0x6fe5ef; continue;
      case 0x6fe5ef:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe5ef: test bl, 0x10
        if (R.zf) { pc = 0x6fe61b; continue; } // 6fe5f2: je 0x6fe61b
        pc = 0x6fe5f4; continue;
      case 0x6fe5f4:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe5f4: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe5f9: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe5fc: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe602: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe603: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe606: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe607: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe60a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe60b: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe60e: push eax
        R.push((R.edx >>> 0)); // 6fe60f: push edx
        R.push((R.ecx >>> 0)); // 6fe610: push ecx
        R.push(0x2042); // 6fe611: push 0x2042
        pc = 0x6ffab0; continue; // 6fe616: jmp 0x6ffab0
      case 0x6fe61b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe61b: test bl, 0x20
        if (R.zf) { pc = 0x6fe647; continue; } // 6fe61e: je 0x6fe647
        pc = 0x6fe620; continue;
      case 0x6fe620:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe620: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe625: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe628: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe62e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe62f: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe632: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe633: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe636: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe637: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe63a: push edx
        R.push((R.eax >>> 0)); // 6fe63b: push eax
        R.push((R.ecx >>> 0)); // 6fe63c: push ecx
        R.push(0x2043); // 6fe63d: push 0x2043
        pc = 0x6ffab0; continue; // 6fe642: jmp 0x6ffab0
      case 0x6fe647:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe647: test bl, 0x40
        if (R.zf) { pc = 0x6fe673; continue; } // 6fe64a: je 0x6fe673
        pc = 0x6fe64c; continue;
      case 0x6fe64c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe64c: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe651: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe654: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe65a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe65b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe65e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe65f: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe662: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe663: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe666: push eax
        R.push((R.edx >>> 0)); // 6fe667: push edx
        R.push((R.ecx >>> 0)); // 6fe668: push ecx
        R.push(0x2044); // 6fe669: push 0x2044
        pc = 0x6ffab0; continue; // 6fe66e: jmp 0x6ffab0
      case 0x6fe673:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe673: test bl, 2
        if (R.zf) { pc = 0x6fe69f; continue; } // 6fe676: je 0x6fe69f
        pc = 0x6fe678; continue;
      case 0x6fe678:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe678: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe67d: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe680: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe686: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe687: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe68a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe68b: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe68e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe68f: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe692: push edx
        R.push((R.eax >>> 0)); // 6fe693: push eax
        R.push((R.ecx >>> 0)); // 6fe694: push ecx
        R.push(0x203f); // 6fe695: push 0x203f
        pc = 0x6ffab0; continue; // 6fe69a: jmp 0x6ffab0
      case 0x6fe69f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe69f: test bl, 4
        if (R.zf) { pc = 0x6fe6cb; continue; } // 6fe6a2: je 0x6fe6cb
        pc = 0x6fe6a4; continue;
      case 0x6fe6a4:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe6a4: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6a9: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe6ac: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe6b2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6b3: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe6b6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6b7: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe6ba: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6bb: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe6be: push eax
        R.push((R.edx >>> 0)); // 6fe6bf: push edx
        R.push((R.ecx >>> 0)); // 6fe6c0: push ecx
        R.push(0x2040); // 6fe6c1: push 0x2040
        pc = 0x6ffab0; continue; // 6fe6c6: jmp 0x6ffab0
      case 0x6fe6cb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe6cb: test bl, 1
        if (R.zf) { pc = 0x6fe6f7; continue; } // 6fe6ce: je 0x6fe6f7
        pc = 0x6fe6d0; continue;
      case 0x6fe6d0:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe6d0: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6d5: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe6d8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe6de: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6df: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe6e2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6e3: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe6e6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe6e7: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe6ea: push edx
        R.push((R.eax >>> 0)); // 6fe6eb: push eax
        R.push((R.ecx >>> 0)); // 6fe6ec: push ecx
        R.push(0x203e); // 6fe6ed: push 0x203e
        pc = 0x6ffab0; continue; // 6fe6f2: jmp 0x6ffab0
      case 0x6fe6f7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe6f7: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe6fd: test bl, 8
        if (R.zf) { pc = 0x6feaeb; continue; } // 6fe700: je 0x6feaeb
        pc = 0x6fe706; continue;
      case 0x6fe706:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe706: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe70b: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fe70e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe70f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe712: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe713: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe716: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe717: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe71a: push eax
        R.push((R.edx >>> 0)); // 6fe71b: push edx
        R.push((R.ecx >>> 0)); // 6fe71c: push ecx
        R.push(0x2041); // 6fe71d: push 0x2041
        pc = 0x6ffab0; continue; // 6fe722: jmp 0x6ffab0
      case 0x6fe727:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe727: test al, al
        if (!R.zf) { pc = 0x6fe877; continue; } // 6fe729: jne 0x6fe877
        pc = 0x6fe72f; continue;
      case 0x6fe72f:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe72f: test ecx, ecx
        if (R.zf) { pc = 0x6fe86f; continue; } // 6fe731: je 0x6fe86f
        pc = 0x6fe737; continue;
      case 0x6fe737:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe737: test bl, 0x10
        if (R.zf) { pc = 0x6fe763; continue; } // 6fe73a: je 0x6fe763
        pc = 0x6fe73c; continue;
      case 0x6fe73c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe73c: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe741: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe744: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe74a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe74b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe74e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe74f: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe752: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe753: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe756: push eax
        R.push((R.edx >>> 0)); // 6fe757: push edx
        R.push((R.ecx >>> 0)); // 6fe758: push ecx
        R.push(0x2049); // 6fe759: push 0x2049
        pc = 0x6ffab0; continue; // 6fe75e: jmp 0x6ffab0
      case 0x6fe763:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe763: test bl, 0x20
        if (R.zf) { pc = 0x6fe78f; continue; } // 6fe766: je 0x6fe78f
        pc = 0x6fe768; continue;
      case 0x6fe768:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe768: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe76d: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe770: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe776: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe777: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe77a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe77b: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe77e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe77f: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe782: push edx
        R.push((R.eax >>> 0)); // 6fe783: push eax
        R.push((R.ecx >>> 0)); // 6fe784: push ecx
        R.push(0x204a); // 6fe785: push 0x204a
        pc = 0x6ffab0; continue; // 6fe78a: jmp 0x6ffab0
      case 0x6fe78f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe78f: test bl, 0x40
        if (R.zf) { pc = 0x6fe7bb; continue; } // 6fe792: je 0x6fe7bb
        pc = 0x6fe794; continue;
      case 0x6fe794:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe794: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe799: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe79c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe7a2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7a3: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe7a6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7a7: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe7aa: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7ab: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe7ae: push eax
        R.push((R.edx >>> 0)); // 6fe7af: push edx
        R.push((R.ecx >>> 0)); // 6fe7b0: push ecx
        R.push(0x204b); // 6fe7b1: push 0x204b
        pc = 0x6ffab0; continue; // 6fe7b6: jmp 0x6ffab0
      case 0x6fe7bb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe7bb: test bl, 2
        if (R.zf) { pc = 0x6fe7e7; continue; } // 6fe7be: je 0x6fe7e7
        pc = 0x6fe7c0; continue;
      case 0x6fe7c0:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe7c0: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7c5: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe7c8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe7ce: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7cf: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe7d2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7d3: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe7d6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7d7: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe7da: push edx
        R.push((R.eax >>> 0)); // 6fe7db: push eax
        R.push((R.ecx >>> 0)); // 6fe7dc: push ecx
        R.push(0x2046); // 6fe7dd: push 0x2046
        pc = 0x6ffab0; continue; // 6fe7e2: jmp 0x6ffab0
      case 0x6fe7e7:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe7e7: test bl, 4
        if (R.zf) { pc = 0x6fe813; continue; } // 6fe7ea: je 0x6fe813
        pc = 0x6fe7ec; continue;
      case 0x6fe7ec:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe7ec: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7f1: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe7f4: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe7fa: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7fb: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe7fe: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe7ff: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe802: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe803: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe806: push eax
        R.push((R.edx >>> 0)); // 6fe807: push edx
        R.push((R.ecx >>> 0)); // 6fe808: push ecx
        R.push(0x2047); // 6fe809: push 0x2047
        pc = 0x6ffab0; continue; // 6fe80e: jmp 0x6ffab0
      case 0x6fe813:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe813: test bl, 1
        if (R.zf) { pc = 0x6fe83f; continue; } // 6fe816: je 0x6fe83f
        pc = 0x6fe818; continue;
      case 0x6fe818:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe818: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe81d: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe820: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe826: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe827: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe82a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe82b: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe82e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe82f: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe832: push edx
        R.push((R.eax >>> 0)); // 6fe833: push eax
        R.push((R.ecx >>> 0)); // 6fe834: push ecx
        R.push(0x2045); // 6fe835: push 0x2045
        pc = 0x6ffab0; continue; // 6fe83a: jmp 0x6ffab0
      case 0x6fe83f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe83f: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe845: test bl, 8
        if (R.zf) { pc = 0x6feaeb; continue; } // 6fe848: je 0x6feaeb
        pc = 0x6fe84e; continue;
      case 0x6fe84e:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe84e: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe853: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fe856: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe857: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe85a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe85b: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe85e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe85f: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe862: push eax
        R.push((R.edx >>> 0)); // 6fe863: push edx
        R.push((R.ecx >>> 0)); // 6fe864: push ecx
        R.push(0x2048); // 6fe865: push 0x2048
        pc = 0x6ffab0; continue; // 6fe86a: jmp 0x6ffab0
      case 0x6fe86f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fe86f: test al, al
        if (R.zf) { pc = 0x6fe9b7; continue; } // 6fe871: je 0x6fe9b7
        pc = 0x6fe877; continue;
      case 0x6fe877:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fe877: test ecx, ecx
        if (!R.zf) { pc = 0x6fe9b7; continue; } // 6fe879: jne 0x6fe9b7
        pc = 0x6fe87f; continue;
      case 0x6fe87f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe87f: test bl, 0x10
        if (R.zf) { pc = 0x6fe8ab; continue; } // 6fe882: je 0x6fe8ab
        pc = 0x6fe884; continue;
      case 0x6fe884:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe884: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe889: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe88c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe892: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe893: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe896: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe897: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe89a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe89b: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe89e: push eax
        R.push((R.edx >>> 0)); // 6fe89f: push edx
        R.push((R.ecx >>> 0)); // 6fe8a0: push ecx
        R.push(0x2050); // 6fe8a1: push 0x2050
        pc = 0x6ffab0; continue; // 6fe8a6: jmp 0x6ffab0
      case 0x6fe8ab:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe8ab: test bl, 0x20
        if (R.zf) { pc = 0x6fe8d7; continue; } // 6fe8ae: je 0x6fe8d7
        pc = 0x6fe8b0; continue;
      case 0x6fe8b0:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe8b0: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8b5: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe8b8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe8be: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8bf: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe8c2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8c3: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe8c6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8c7: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe8ca: push edx
        R.push((R.eax >>> 0)); // 6fe8cb: push eax
        R.push((R.ecx >>> 0)); // 6fe8cc: push ecx
        R.push(0x2051); // 6fe8cd: push 0x2051
        pc = 0x6ffab0; continue; // 6fe8d2: jmp 0x6ffab0
      case 0x6fe8d7:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fe8d7: test bl, 0x40
        if (R.zf) { pc = 0x6fe903; continue; } // 6fe8da: je 0x6fe903
        pc = 0x6fe8dc; continue;
      case 0x6fe8dc:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe8dc: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8e1: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe8e4: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe8ea: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8eb: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe8ee: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8ef: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe8f2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe8f3: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe8f6: push eax
        R.push((R.edx >>> 0)); // 6fe8f7: push edx
        R.push((R.ecx >>> 0)); // 6fe8f8: push ecx
        R.push(0x2052); // 6fe8f9: push 0x2052
        pc = 0x6ffab0; continue; // 6fe8fe: jmp 0x6ffab0
      case 0x6fe903:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fe903: test bl, 2
        if (R.zf) { pc = 0x6fe92f; continue; } // 6fe906: je 0x6fe92f
        pc = 0x6fe908; continue;
      case 0x6fe908:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe908: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe90d: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe910: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe916: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe917: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe91a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe91b: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe91e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe91f: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe922: push edx
        R.push((R.eax >>> 0)); // 6fe923: push eax
        R.push((R.ecx >>> 0)); // 6fe924: push ecx
        R.push(0x204d); // 6fe925: push 0x204d
        pc = 0x6ffab0; continue; // 6fe92a: jmp 0x6ffab0
      case 0x6fe92f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fe92f: test bl, 4
        if (R.zf) { pc = 0x6fe95b; continue; } // 6fe932: je 0x6fe95b
        pc = 0x6fe934; continue;
      case 0x6fe934:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe934: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe939: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe93c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe942: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe943: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe946: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe947: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe94a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe94b: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe94e: push eax
        R.push((R.edx >>> 0)); // 6fe94f: push edx
        R.push((R.ecx >>> 0)); // 6fe950: push ecx
        R.push(0x204e); // 6fe951: push 0x204e
        pc = 0x6ffab0; continue; // 6fe956: jmp 0x6ffab0
      case 0x6fe95b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fe95b: test bl, 1
        if (R.zf) { pc = 0x6fe987; continue; } // 6fe95e: je 0x6fe987
        pc = 0x6fe960; continue;
      case 0x6fe960:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe960: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe965: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe968: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe96e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe96f: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe972: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe973: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe976: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe977: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe97a: push edx
        R.push((R.eax >>> 0)); // 6fe97b: push eax
        R.push((R.ecx >>> 0)); // 6fe97c: push ecx
        R.push(0x204c); // 6fe97d: push 0x204c
        pc = 0x6ffab0; continue; // 6fe982: jmp 0x6ffab0
      case 0x6fe987:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe987: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fe98d: test bl, 8
        if (R.zf) { pc = 0x6feaeb; continue; } // 6fe990: je 0x6feaeb
        pc = 0x6fe996; continue;
      case 0x6fe996:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe996: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe99b: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fe99e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe99f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe9a2: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9a3: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe9a6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9a7: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe9aa: push eax
        R.push((R.edx >>> 0)); // 6fe9ab: push edx
        R.push((R.ecx >>> 0)); // 6fe9ac: push ecx
        R.push(0x204f); // 6fe9ad: push 0x204f
        pc = 0x6ffab0; continue; // 6fe9b2: jmp 0x6ffab0
      case 0x6fe9b7:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fe9b7: test bl, 0x10
        if (R.zf) { pc = 0x6fe9e3; continue; } // 6fe9ba: je 0x6fe9e3
        pc = 0x6fe9bc; continue;
      case 0x6fe9bc:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe9bc: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9c1: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe9c4: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fe9ca: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9cb: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe9ce: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9cf: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fe9d2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9d3: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fe9d6: push eax
        R.push((R.edx >>> 0)); // 6fe9d7: push edx
        R.push((R.ecx >>> 0)); // 6fe9d8: push ecx
        R.push(0x2057); // 6fe9d9: push 0x2057
        pc = 0x6ffab0; continue; // 6fe9de: jmp 0x6ffab0
      case 0x6fe9e3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fe9e3: test bl, 0x20
        if (R.zf) { pc = 0x6fea0f; continue; } // 6fe9e6: je 0x6fea0f
        pc = 0x6fe9e8; continue;
      case 0x6fe9e8:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fe9e8: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9ed: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fe9f0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fe9f6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9f7: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fe9fa: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9fb: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fe9fe: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fe9ff: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fea02: push edx
        R.push((R.eax >>> 0)); // 6fea03: push eax
        R.push((R.ecx >>> 0)); // 6fea04: push ecx
        R.push(0x2058); // 6fea05: push 0x2058
        pc = 0x6ffab0; continue; // 6fea0a: jmp 0x6ffab0
      case 0x6fea0f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fea0f: test bl, 0x40
        if (R.zf) { pc = 0x6fea3b; continue; } // 6fea12: je 0x6fea3b
        pc = 0x6fea14; continue;
      case 0x6fea14:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fea14: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea19: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fea1c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fea22: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea23: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fea26: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea27: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fea2a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea2b: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fea2e: push eax
        R.push((R.edx >>> 0)); // 6fea2f: push edx
        R.push((R.ecx >>> 0)); // 6fea30: push ecx
        R.push(0x2059); // 6fea31: push 0x2059
        pc = 0x6ffab0; continue; // 6fea36: jmp 0x6ffab0
      case 0x6fea3b:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fea3b: test bl, 2
        if (R.zf) { pc = 0x6fea67; continue; } // 6fea3e: je 0x6fea67
        pc = 0x6fea40; continue;
      case 0x6fea40:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fea40: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea45: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fea48: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fea4e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea4f: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fea52: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea53: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fea56: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea57: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fea5a: push edx
        R.push((R.eax >>> 0)); // 6fea5b: push eax
        R.push((R.ecx >>> 0)); // 6fea5c: push ecx
        R.push(0x2054); // 6fea5d: push 0x2054
        pc = 0x6ffab0; continue; // 6fea62: jmp 0x6ffab0
      case 0x6fea67:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fea67: test bl, 4
        if (R.zf) { pc = 0x6fea93; continue; } // 6fea6a: je 0x6fea93
        pc = 0x6fea6c; continue;
      case 0x6fea6c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fea6c: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea71: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fea74: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fea7a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea7b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fea7e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea7f: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fea82: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea83: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fea86: push eax
        R.push((R.edx >>> 0)); // 6fea87: push edx
        R.push((R.ecx >>> 0)); // 6fea88: push ecx
        R.push(0x2055); // 6fea89: push 0x2055
        pc = 0x6ffab0; continue; // 6fea8e: jmp 0x6ffab0
      case 0x6fea93:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fea93: test bl, 1
        if (R.zf) { pc = 0x6feabf; continue; } // 6fea96: je 0x6feabf
        pc = 0x6fea98; continue;
      case 0x6fea98:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fea98: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fea9d: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feaa0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6feaa6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaa7: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6feaaa: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaab: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6feaae: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaaf: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6feab2: push edx
        R.push((R.eax >>> 0)); // 6feab3: push eax
        R.push((R.ecx >>> 0)); // 6feab4: push ecx
        R.push(0x2053); // 6feab5: push 0x2053
        pc = 0x6ffab0; continue; // 6feaba: jmp 0x6ffab0
      case 0x6feabf:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feabf: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6feac5: test bl, 8
        if (R.zf) { pc = 0x6feaeb; continue; } // 6feac8: je 0x6feaeb
        pc = 0x6feaca; continue;
      case 0x6feaca:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6feaca: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feacf: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fead2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fead3: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fead6: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fead7: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6feada: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feadb: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6feade: push eax
        R.push((R.edx >>> 0)); // 6feadf: push edx
        R.push((R.ecx >>> 0)); // 6feae0: push ecx
        R.push(0x2056); // 6feae1: push 0x2056
        pc = 0x6ffab0; continue; // 6feae6: jmp 0x6ffab0
      case 0x6feaeb:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6feaeb: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaf0: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6feaf3: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaf4: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6feaf7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feaf8: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6feafb: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feafc: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6feaff: push edx
        R.push((R.eax >>> 0)); // 6feb00: push eax
        R.push((R.ecx >>> 0)); // 6feb01: push ecx
        R.push(0x1f67); // 6feb02: push 0x1f67
        pc = 0x6ffab0; continue; // 6feb07: jmp 0x6ffab0
      case 0x6feb0c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6feb0c: test bl, 0x80
        if (R.zf) { pc = 0x6feb36; continue; } // 6feb0f: je 0x6feb36
        pc = 0x6feb11; continue;
      case 0x6feb11:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6feb11: test bl, 1
        if (!R.zf) { pc = 0x6feb36; continue; } // 6feb14: jne 0x6feb36
        pc = 0x6feb16; continue;
      case 0x6feb16:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb16: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feb19: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6feb1f: push 0
        R.push((R.edx >>> 0)); // 6feb21: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb22: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6feb25: push edx
        R.push((R.ecx >>> 0)); // 6feb26: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb27: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6feb2a: push ecx
        R.push((R.eax >>> 0)); // 6feb2b: push eax
        R.push(0x214a); // 6feb2c: push 0x214a
        pc = 0x6ffaae; continue; // 6feb31: jmp 0x6ffaae
      case 0x6feb36:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6feb36: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6feb38: sete dl
        R.push((R.edx >>> 0)); // 6feb3b: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 6feb3c: mov ecx, edi
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6feb3e: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6feb43: test al, al
        if (R.zf) { pc = 0x6feb93; continue; } // 6feb45: je 0x6feb93
        pc = 0x6feb47; continue;
      case 0x6feb47:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb47: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.esi >>> 0)) | 0; // 6feb4a: mov ecx, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6feb4c: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6feb4e: sete al
        R.push((R.eax >>> 0)); // 6feb51: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6feb52: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6feb57: test al, al
        if (R.zf) { pc = 0x6feb93; continue; } // 6feb59: je 0x6feb93
        pc = 0x6feb5b; continue;
      case 0x6feb5b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6feb5b: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6feb5f: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6feb65: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6feb67: test ah, 1
        if (R.zf) { pc = 0x6feb93; continue; } // 6feb6a: je 0x6feb93
        pc = 0x6feb6c; continue;
      case 0x6feb6c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6feb6c: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb71: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feb74: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6feb7a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb7b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6feb7e: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb7f: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6feb82: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb83: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6feb86: push eax
        R.push((R.edx >>> 0)); // 6feb87: push edx
        R.push((R.ecx >>> 0)); // 6feb88: push ecx
        R.push(0x2021); // 6feb89: push 0x2021
        pc = 0x6ffab0; continue; // 6feb8e: jmp 0x6ffab0
      case 0x6feb93:
        R.eax = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6feb93: mov eax, dword ptr [esp + 0x28c]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6feb9a: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feb9e: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6feba0: test al, al
        if (!R.zf) { pc = 0x6fece8; continue; } // 6feba2: jne 0x6fece8
        pc = 0x6feba8; continue;
      case 0x6feba8:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6feba8: test ecx, ecx
        if (!R.zf) { pc = 0x6fece8; continue; } // 6febaa: jne 0x6fece8
        pc = 0x6febb0; continue;
      case 0x6febb0:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6febb0: test bl, 0x10
        if (R.zf) { pc = 0x6febdc; continue; } // 6febb3: je 0x6febdc
        pc = 0x6febb5; continue;
      case 0x6febb5:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6febb5: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febba: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6febbd: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6febc3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febc4: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6febc7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febc8: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6febcb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febcc: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6febcf: push eax
        R.push((R.edx >>> 0)); // 6febd0: push edx
        R.push((R.ecx >>> 0)); // 6febd1: push ecx
        R.push(0x205e); // 6febd2: push 0x205e
        pc = 0x6ffab0; continue; // 6febd7: jmp 0x6ffab0
      case 0x6febdc:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6febdc: test bl, 0x20
        if (R.zf) { pc = 0x6fec08; continue; } // 6febdf: je 0x6fec08
        pc = 0x6febe1; continue;
      case 0x6febe1:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6febe1: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febe6: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6febe9: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6febef: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febf0: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6febf3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febf4: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6febf7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6febf8: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6febfb: push edx
        R.push((R.eax >>> 0)); // 6febfc: push eax
        R.push((R.ecx >>> 0)); // 6febfd: push ecx
        R.push(0x205f); // 6febfe: push 0x205f
        pc = 0x6ffab0; continue; // 6fec03: jmp 0x6ffab0
      case 0x6fec08:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fec08: test bl, 0x40
        if (R.zf) { pc = 0x6fec34; continue; } // 6fec0b: je 0x6fec34
        pc = 0x6fec0d; continue;
      case 0x6fec0d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fec0d: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec12: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fec15: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fec1b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec1c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fec1f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec20: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fec23: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec24: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fec27: push eax
        R.push((R.edx >>> 0)); // 6fec28: push edx
        R.push((R.ecx >>> 0)); // 6fec29: push ecx
        R.push(0x2060); // 6fec2a: push 0x2060
        pc = 0x6ffab0; continue; // 6fec2f: jmp 0x6ffab0
      case 0x6fec34:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fec34: test bl, 2
        if (R.zf) { pc = 0x6fec60; continue; } // 6fec37: je 0x6fec60
        pc = 0x6fec39; continue;
      case 0x6fec39:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fec39: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec3e: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fec41: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fec47: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec48: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fec4b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec4c: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fec4f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec50: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fec53: push edx
        R.push((R.eax >>> 0)); // 6fec54: push eax
        R.push((R.ecx >>> 0)); // 6fec55: push ecx
        R.push(0x205b); // 6fec56: push 0x205b
        pc = 0x6ffab0; continue; // 6fec5b: jmp 0x6ffab0
      case 0x6fec60:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6fec60: test bl, 4
        if (R.zf) { pc = 0x6fec8c; continue; } // 6fec63: je 0x6fec8c
        pc = 0x6fec65; continue;
      case 0x6fec65:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fec65: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec6a: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fec6d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fec73: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec74: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fec77: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec78: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fec7b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec7c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fec7f: push eax
        R.push((R.edx >>> 0)); // 6fec80: push edx
        R.push((R.ecx >>> 0)); // 6fec81: push ecx
        R.push(0x205c); // 6fec82: push 0x205c
        pc = 0x6ffab0; continue; // 6fec87: jmp 0x6ffab0
      case 0x6fec8c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fec8c: test bl, 1
        if (R.zf) { pc = 0x6fecb8; continue; } // 6fec8f: je 0x6fecb8
        pc = 0x6fec91; continue;
      case 0x6fec91:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fec91: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fec96: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fec99: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fec9f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feca0: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6feca3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feca4: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6feca7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feca8: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fecab: push edx
        R.push((R.eax >>> 0)); // 6fecac: push eax
        R.push((R.ecx >>> 0)); // 6fecad: push ecx
        R.push(0x205a); // 6fecae: push 0x205a
        pc = 0x6ffab0; continue; // 6fecb3: jmp 0x6ffab0
      case 0x6fecb8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fecb8: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fecbe: test bl, 8
        if (R.zf) { pc = 0x6ff0ac; continue; } // 6fecc1: je 0x6ff0ac
        pc = 0x6fecc7; continue;
      case 0x6fecc7:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fecc7: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feccc: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6feccf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fecd0: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fecd3: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fecd4: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fecd7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fecd8: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fecdb: push eax
        R.push((R.edx >>> 0)); // 6fecdc: push edx
        R.push((R.ecx >>> 0)); // 6fecdd: push ecx
        R.push(0x205d); // 6fecde: push 0x205d
        pc = 0x6ffab0; continue; // 6fece3: jmp 0x6ffab0
      case 0x6fece8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fece8: test al, al
        if (!R.zf) { pc = 0x6fee38; continue; } // 6fecea: jne 0x6fee38
        pc = 0x6fecf0; continue;
      case 0x6fecf0:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fecf0: test ecx, ecx
        if (R.zf) { pc = 0x6fee30; continue; } // 6fecf2: je 0x6fee30
        pc = 0x6fecf8; continue;
      case 0x6fecf8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fecf8: test bl, 0x10
        if (R.zf) { pc = 0x6fed24; continue; } // 6fecfb: je 0x6fed24
        pc = 0x6fecfd; continue;
      case 0x6fecfd:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fecfd: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed02: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fed05: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fed0b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed0c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fed0f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed10: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fed13: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed14: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fed17: push eax
        R.push((R.edx >>> 0)); // 6fed18: push edx
        R.push((R.ecx >>> 0)); // 6fed19: push ecx
        R.push(0x2065); // 6fed1a: push 0x2065
        pc = 0x6ffab0; continue; // 6fed1f: jmp 0x6ffab0
      case 0x6fed24:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fed24: test bl, 0x20
        if (R.zf) { pc = 0x6fed50; continue; } // 6fed27: je 0x6fed50
        pc = 0x6fed29; continue;
      case 0x6fed29:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fed29: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed2e: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fed31: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fed37: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed38: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fed3b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed3c: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fed3f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed40: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fed43: push edx
        R.push((R.eax >>> 0)); // 6fed44: push eax
        R.push((R.ecx >>> 0)); // 6fed45: push ecx
        R.push(0x2066); // 6fed46: push 0x2066
        pc = 0x6ffab0; continue; // 6fed4b: jmp 0x6ffab0
      case 0x6fed50:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fed50: test bl, 0x40
        if (R.zf) { pc = 0x6fed7c; continue; } // 6fed53: je 0x6fed7c
        pc = 0x6fed55; continue;
      case 0x6fed55:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fed55: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed5a: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fed5d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fed63: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed64: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fed67: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed68: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fed6b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed6c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fed6f: push eax
        R.push((R.edx >>> 0)); // 6fed70: push edx
        R.push((R.ecx >>> 0)); // 6fed71: push ecx
        R.push(0x2067); // 6fed72: push 0x2067
        pc = 0x6ffab0; continue; // 6fed77: jmp 0x6ffab0
      case 0x6fed7c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6fed7c: test bl, 2
        if (R.zf) { pc = 0x6feda8; continue; } // 6fed7f: je 0x6feda8
        pc = 0x6fed81; continue;
      case 0x6fed81:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fed81: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed86: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fed89: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fed8f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed90: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fed93: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed94: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fed97: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fed98: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fed9b: push edx
        R.push((R.eax >>> 0)); // 6fed9c: push eax
        R.push((R.ecx >>> 0)); // 6fed9d: push ecx
        R.push(0x2062); // 6fed9e: push 0x2062
        pc = 0x6ffab0; continue; // 6feda3: jmp 0x6ffab0
      case 0x6feda8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6feda8: test bl, 4
        if (R.zf) { pc = 0x6fedd4; continue; } // 6fedab: je 0x6fedd4
        pc = 0x6fedad; continue;
      case 0x6fedad:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fedad: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedb2: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fedb5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fedbb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedbc: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fedbf: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedc0: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fedc3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedc4: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fedc7: push eax
        R.push((R.edx >>> 0)); // 6fedc8: push edx
        R.push((R.ecx >>> 0)); // 6fedc9: push ecx
        R.push(0x2063); // 6fedca: push 0x2063
        pc = 0x6ffab0; continue; // 6fedcf: jmp 0x6ffab0
      case 0x6fedd4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fedd4: test bl, 1
        if (R.zf) { pc = 0x6fee00; continue; } // 6fedd7: je 0x6fee00
        pc = 0x6fedd9; continue;
      case 0x6fedd9:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fedd9: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedde: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fede1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fede7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fede8: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fedeb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedec: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fedef: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fedf0: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fedf3: push edx
        R.push((R.eax >>> 0)); // 6fedf4: push eax
        R.push((R.ecx >>> 0)); // 6fedf5: push ecx
        R.push(0x2061); // 6fedf6: push 0x2061
        pc = 0x6ffab0; continue; // 6fedfb: jmp 0x6ffab0
      case 0x6fee00:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fee00: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fee06: test bl, 8
        if (R.zf) { pc = 0x6ff0ac; continue; } // 6fee09: je 0x6ff0ac
        pc = 0x6fee0f; continue;
      case 0x6fee0f:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fee0f: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee14: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fee17: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee18: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fee1b: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee1c: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fee1f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee20: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fee23: push eax
        R.push((R.edx >>> 0)); // 6fee24: push edx
        R.push((R.ecx >>> 0)); // 6fee25: push ecx
        R.push(0x2064); // 6fee26: push 0x2064
        pc = 0x6ffab0; continue; // 6fee2b: jmp 0x6ffab0
      case 0x6fee30:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fee30: test al, al
        if (R.zf) { pc = 0x6fef78; continue; } // 6fee32: je 0x6fef78
        pc = 0x6fee38; continue;
      case 0x6fee38:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6fee38: test ecx, ecx
        if (!R.zf) { pc = 0x6fef78; continue; } // 6fee3a: jne 0x6fef78
        pc = 0x6fee40; continue;
      case 0x6fee40:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fee40: test bl, 0x10
        if (R.zf) { pc = 0x6fee6c; continue; } // 6fee43: je 0x6fee6c
        pc = 0x6fee45; continue;
      case 0x6fee45:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fee45: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee4a: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fee4d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fee53: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee54: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fee57: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee58: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fee5b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee5c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fee5f: push eax
        R.push((R.edx >>> 0)); // 6fee60: push edx
        R.push((R.ecx >>> 0)); // 6fee61: push ecx
        R.push(0x206c); // 6fee62: push 0x206c
        pc = 0x6ffab0; continue; // 6fee67: jmp 0x6ffab0
      case 0x6fee6c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fee6c: test bl, 0x20
        if (R.zf) { pc = 0x6fee98; continue; } // 6fee6f: je 0x6fee98
        pc = 0x6fee71; continue;
      case 0x6fee71:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fee71: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee76: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fee79: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fee7f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee80: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fee83: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee84: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fee87: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fee88: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fee8b: push edx
        R.push((R.eax >>> 0)); // 6fee8c: push eax
        R.push((R.ecx >>> 0)); // 6fee8d: push ecx
        R.push(0x206d); // 6fee8e: push 0x206d
        pc = 0x6ffab0; continue; // 6fee93: jmp 0x6ffab0
      case 0x6fee98:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fee98: test bl, 0x40
        if (R.zf) { pc = 0x6feec4; continue; } // 6fee9b: je 0x6feec4
        pc = 0x6fee9d; continue;
      case 0x6fee9d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fee9d: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feea2: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feea5: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6feeab: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feeac: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6feeaf: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feeb0: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6feeb3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feeb4: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6feeb7: push eax
        R.push((R.edx >>> 0)); // 6feeb8: push edx
        R.push((R.ecx >>> 0)); // 6feeb9: push ecx
        R.push(0x206e); // 6feeba: push 0x206e
        pc = 0x6ffab0; continue; // 6feebf: jmp 0x6ffab0
      case 0x6feec4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6feec4: test bl, 2
        if (R.zf) { pc = 0x6feef0; continue; } // 6feec7: je 0x6feef0
        pc = 0x6feec9; continue;
      case 0x6feec9:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6feec9: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feece: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feed1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6feed7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feed8: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6feedb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feedc: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6feedf: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feee0: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6feee3: push edx
        R.push((R.eax >>> 0)); // 6feee4: push eax
        R.push((R.ecx >>> 0)); // 6feee5: push ecx
        R.push(0x2069); // 6feee6: push 0x2069
        pc = 0x6ffab0; continue; // 6feeeb: jmp 0x6ffab0
      case 0x6feef0:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6feef0: test bl, 4
        if (R.zf) { pc = 0x6fef1c; continue; } // 6feef3: je 0x6fef1c
        pc = 0x6feef5; continue;
      case 0x6feef5:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6feef5: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6feefa: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6feefd: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fef03: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef04: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef07: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef08: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fef0b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef0c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef0f: push eax
        R.push((R.edx >>> 0)); // 6fef10: push edx
        R.push((R.ecx >>> 0)); // 6fef11: push ecx
        R.push(0x206a); // 6fef12: push 0x206a
        pc = 0x6ffab0; continue; // 6fef17: jmp 0x6ffab0
      case 0x6fef1c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6fef1c: test bl, 1
        if (R.zf) { pc = 0x6fef48; continue; } // 6fef1f: je 0x6fef48
        pc = 0x6fef21; continue;
      case 0x6fef21:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fef21: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef26: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fef29: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fef2f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef30: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fef33: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef34: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fef37: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef38: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fef3b: push edx
        R.push((R.eax >>> 0)); // 6fef3c: push eax
        R.push((R.ecx >>> 0)); // 6fef3d: push ecx
        R.push(0x2068); // 6fef3e: push 0x2068
        pc = 0x6ffab0; continue; // 6fef43: jmp 0x6ffab0
      case 0x6fef48:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fef48: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6fef4e: test bl, 8
        if (R.zf) { pc = 0x6ff0ac; continue; } // 6fef51: je 0x6ff0ac
        pc = 0x6fef57; continue;
      case 0x6fef57:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fef57: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef5c: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6fef5f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef60: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef63: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef64: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fef67: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef68: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef6b: push eax
        R.push((R.edx >>> 0)); // 6fef6c: push edx
        R.push((R.ecx >>> 0)); // 6fef6d: push ecx
        R.push(0x206b); // 6fef6e: push 0x206b
        pc = 0x6ffab0; continue; // 6fef73: jmp 0x6ffab0
      case 0x6fef78:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6fef78: test bl, 0x10
        if (R.zf) { pc = 0x6fefa4; continue; } // 6fef7b: je 0x6fefa4
        pc = 0x6fef7d; continue;
      case 0x6fef7d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fef7d: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef82: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fef85: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fef8b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef8c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef8f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef90: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fef93: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fef94: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fef97: push eax
        R.push((R.edx >>> 0)); // 6fef98: push edx
        R.push((R.ecx >>> 0)); // 6fef99: push ecx
        R.push(0x2073); // 6fef9a: push 0x2073
        pc = 0x6ffab0; continue; // 6fef9f: jmp 0x6ffab0
      case 0x6fefa4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6fefa4: test bl, 0x20
        if (R.zf) { pc = 0x6fefd0; continue; } // 6fefa7: je 0x6fefd0
        pc = 0x6fefa9; continue;
      case 0x6fefa9:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fefa9: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefae: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fefb1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fefb7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefb8: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6fefbb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefbc: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6fefbf: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefc0: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6fefc3: push edx
        R.push((R.eax >>> 0)); // 6fefc4: push eax
        R.push((R.ecx >>> 0)); // 6fefc5: push ecx
        R.push(0x2074); // 6fefc6: push 0x2074
        pc = 0x6ffab0; continue; // 6fefcb: jmp 0x6ffab0
      case 0x6fefd0:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6fefd0: test bl, 0x40
        if (R.zf) { pc = 0x6feffc; continue; } // 6fefd3: je 0x6feffc
        pc = 0x6fefd5; continue;
      case 0x6fefd5:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6fefd5: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefda: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fefdd: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fefe3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefe4: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6fefe7: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefe8: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6fefeb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fefec: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6fefef: push eax
        R.push((R.edx >>> 0)); // 6feff0: push edx
        R.push((R.ecx >>> 0)); // 6feff1: push ecx
        R.push(0x2075); // 6feff2: push 0x2075
        pc = 0x6ffab0; continue; // 6feff7: jmp 0x6ffab0
      case 0x6feffc:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6feffc: test bl, 2
        if (R.zf) { pc = 0x6ff028; continue; } // 6fefff: je 0x6ff028
        pc = 0x6ff001; continue;
      case 0x6ff001:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff001: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff006: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff009: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6ff00f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff010: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff013: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff014: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6ff017: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff018: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff01b: push edx
        R.push((R.eax >>> 0)); // 6ff01c: push eax
        R.push((R.ecx >>> 0)); // 6ff01d: push ecx
        R.push(0x2070); // 6ff01e: push 0x2070
        pc = 0x6ffab0; continue; // 6ff023: jmp 0x6ffab0
      case 0x6ff028:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff028: test bl, 4
        if (R.zf) { pc = 0x6ff054; continue; } // 6ff02b: je 0x6ff054
        pc = 0x6ff02d; continue;
      case 0x6ff02d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff02d: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff032: mov al, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff035: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff03b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff03c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6ff03f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff040: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6ff043: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff044: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6ff047: push eax
        R.push((R.edx >>> 0)); // 6ff048: push edx
        R.push((R.ecx >>> 0)); // 6ff049: push ecx
        R.push(0x2071); // 6ff04a: push 0x2071
        pc = 0x6ffab0; continue; // 6ff04f: jmp 0x6ffab0
      case 0x6ff054:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff054: test bl, 1
        if (R.zf) { pc = 0x6ff080; continue; } // 6ff057: je 0x6ff080
        pc = 0x6ff059; continue;
      case 0x6ff059:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff059: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff05e: mov dl, byte ptr [edi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff061: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6ff067: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff068: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff06b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff06c: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6ff06f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff070: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff073: push edx
        R.push((R.eax >>> 0)); // 6ff074: push eax
        R.push((R.ecx >>> 0)); // 6ff075: push ecx
        R.push(0x206f); // 6ff076: push 0x206f
        pc = 0x6ffab0; continue; // 6ff07b: jmp 0x6ffab0
      case 0x6ff080:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff080: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff086: test bl, 8
        if (R.zf) { pc = 0x6ff0ac; continue; } // 6ff089: je 0x6ff0ac
        pc = 0x6ff08b; continue;
      case 0x6ff08b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff08b: movsx edx, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff090: mov al, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 6ff093: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff094: mov dl, byte ptr [edi + 0x2e]
        R.push((R.eax >>> 0)); // 6ff097: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff098: mov al, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6ff09b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff09c: mov dl, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 6ff09f: push eax
        R.push((R.edx >>> 0)); // 6ff0a0: push edx
        R.push((R.ecx >>> 0)); // 6ff0a1: push ecx
        R.push(0x2072); // 6ff0a2: push 0x2072
        pc = 0x6ffab0; continue; // 6ff0a7: jmp 0x6ffab0
      case 0x6ff0ac:
        R.eax = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff0ac: movsx eax, byte ptr [esp + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0b1: mov dl, byte ptr [edi + 0x27]
        R.push((R.eax >>> 0)); // 6ff0b4: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0b5: mov al, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff0b8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0b9: mov dl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 6ff0bc: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0bd: mov al, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff0c0: push edx
        R.push((R.eax >>> 0)); // 6ff0c1: push eax
        R.push((R.ecx >>> 0)); // 6ff0c2: push ecx
        R.push(0x1f69); // 6ff0c3: push 0x1f69
        pc = 0x6ffab0; continue; // 6ff0c8: jmp 0x6ffab0
      case 0x6ff0cd:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6ff0cd: test bl, 0x80
        if (R.zf) { pc = 0x6ff0f7; continue; } // 6ff0d0: je 0x6ff0f7
        pc = 0x6ff0d2; continue;
      case 0x6ff0d2:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff0d2: test bl, 1
        if (!R.zf) { pc = 0x6ff0f7; continue; } // 6ff0d5: jne 0x6ff0f7
        pc = 0x6ff0d7; continue;
      case 0x6ff0d7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0d7: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff0da: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6ff0e0: push 0
        R.push((R.edx >>> 0)); // 6ff0e2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0e3: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff0e6: push edx
        R.push((R.ecx >>> 0)); // 6ff0e7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0e8: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff0eb: push ecx
        R.push((R.eax >>> 0)); // 6ff0ec: push eax
        R.push(0x214c); // 6ff0ed: push 0x214c
        pc = 0x6ffaae; continue; // 6ff0f2: jmp 0x6ffaae
      case 0x6ff0f7:
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6ff0f7: mov edx, dword ptr [esp + 0x28c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff0fe: mov al, byte ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ff100: mov edx, dword ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff104: test al, al
        if (!R.zf) { pc = 0x6ff237; continue; } // 6ff106: jne 0x6ff237
        pc = 0x6ff10c; continue;
      case 0x6ff10c:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff10c: test edx, edx
        if (!R.zf) { pc = 0x6ff237; continue; } // 6ff10e: jne 0x6ff237
        pc = 0x6ff114; continue;
      case 0x6ff114:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff114: test bl, 0x10
        if (R.zf) { pc = 0x6ff13d; continue; } // 6ff117: je 0x6ff13d
        pc = 0x6ff119; continue;
      case 0x6ff119:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff119: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff11e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff11f: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff122: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff128: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff129: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff12c: push edx
        R.push((R.ecx >>> 0)); // 6ff12d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff12e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff131: push ecx
        R.push((R.eax >>> 0)); // 6ff132: push eax
        R.push(0x2096); // 6ff133: push 0x2096
        pc = 0x6ffaae; continue; // 6ff138: jmp 0x6ffaae
      case 0x6ff13d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff13d: test bl, 0x20
        if (R.zf) { pc = 0x6ff166; continue; } // 6ff140: je 0x6ff166
        pc = 0x6ff142; continue;
      case 0x6ff142:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff142: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff147: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff148: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff14b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff151: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff152: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff155: push edx
        R.push((R.ecx >>> 0)); // 6ff156: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff157: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff15a: push ecx
        R.push((R.eax >>> 0)); // 6ff15b: push eax
        R.push(0x2097); // 6ff15c: push 0x2097
        pc = 0x6ffaae; continue; // 6ff161: jmp 0x6ffaae
      case 0x6ff166:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff166: test bl, 0x40
        if (R.zf) { pc = 0x6ff18f; continue; } // 6ff169: je 0x6ff18f
        pc = 0x6ff16b; continue;
      case 0x6ff16b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff16b: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff170: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff171: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff174: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff17a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff17b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff17e: push edx
        R.push((R.ecx >>> 0)); // 6ff17f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff180: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff183: push ecx
        R.push((R.eax >>> 0)); // 6ff184: push eax
        R.push(0x2098); // 6ff185: push 0x2098
        pc = 0x6ffaae; continue; // 6ff18a: jmp 0x6ffaae
      case 0x6ff18f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff18f: test bl, 2
        if (R.zf) { pc = 0x6ff1b8; continue; } // 6ff192: je 0x6ff1b8
        pc = 0x6ff194; continue;
      case 0x6ff194:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff194: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff199: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff19a: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff19d: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff1a3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1a4: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff1a7: push edx
        R.push((R.ecx >>> 0)); // 6ff1a8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1a9: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff1ac: push ecx
        R.push((R.eax >>> 0)); // 6ff1ad: push eax
        R.push(0x2093); // 6ff1ae: push 0x2093
        pc = 0x6ffaae; continue; // 6ff1b3: jmp 0x6ffaae
      case 0x6ff1b8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff1b8: test bl, 4
        if (R.zf) { pc = 0x6ff1e1; continue; } // 6ff1bb: je 0x6ff1e1
        pc = 0x6ff1bd; continue;
      case 0x6ff1bd:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff1bd: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff1c2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1c3: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff1c6: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff1cc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1cd: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff1d0: push edx
        R.push((R.ecx >>> 0)); // 6ff1d1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1d2: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff1d5: push ecx
        R.push((R.eax >>> 0)); // 6ff1d6: push eax
        R.push(0x2094); // 6ff1d7: push 0x2094
        pc = 0x6ffaae; continue; // 6ff1dc: jmp 0x6ffaae
      case 0x6ff1e1:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff1e1: test bl, 1
        if (R.zf) { pc = 0x6ff20a; continue; } // 6ff1e4: je 0x6ff20a
        pc = 0x6ff1e6; continue;
      case 0x6ff1e6:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff1e6: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff1eb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1ec: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff1ef: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff1f5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1f6: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff1f9: push edx
        R.push((R.ecx >>> 0)); // 6ff1fa: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff1fb: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff1fe: push ecx
        R.push((R.eax >>> 0)); // 6ff1ff: push eax
        R.push(0x2092); // 6ff200: push 0x2092
        pc = 0x6ffaae; continue; // 6ff205: jmp 0x6ffaae
      case 0x6ff20a:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff20a: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff20f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff210: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff213: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff219: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff21a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff21d: push edx
        R.push((R.ecx >>> 0)); // 6ff21e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff21f: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff222: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff225: push ecx
        R.push((R.eax >>> 0)); // 6ff226: push eax
        if (R.zf) { pc = 0x6ff5bc; continue; } // 6ff227: je 0x6ff5bc
        pc = 0x6ff22d; continue;
      case 0x6ff22d:
        R.push(0x2095); // 6ff22d: push 0x2095
        pc = 0x6ffaae; continue; // 6ff232: jmp 0x6ffaae
      case 0x6ff237:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff237: test al, al
        if (!R.zf) { pc = 0x6ff372; continue; } // 6ff239: jne 0x6ff372
        pc = 0x6ff23f; continue;
      case 0x6ff23f:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff23f: test edx, edx
        if (R.zf) { pc = 0x6ff36a; continue; } // 6ff241: je 0x6ff36a
        pc = 0x6ff247; continue;
      case 0x6ff247:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff247: test bl, 0x10
        if (R.zf) { pc = 0x6ff270; continue; } // 6ff24a: je 0x6ff270
        pc = 0x6ff24c; continue;
      case 0x6ff24c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff24c: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff251: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff252: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff255: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff25b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff25c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff25f: push edx
        R.push((R.ecx >>> 0)); // 6ff260: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff261: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff264: push ecx
        R.push((R.eax >>> 0)); // 6ff265: push eax
        R.push(0x209d); // 6ff266: push 0x209d
        pc = 0x6ffaae; continue; // 6ff26b: jmp 0x6ffaae
      case 0x6ff270:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff270: test bl, 0x20
        if (R.zf) { pc = 0x6ff299; continue; } // 6ff273: je 0x6ff299
        pc = 0x6ff275; continue;
      case 0x6ff275:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff275: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff27a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff27b: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff27e: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff284: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff285: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff288: push edx
        R.push((R.ecx >>> 0)); // 6ff289: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff28a: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff28d: push ecx
        R.push((R.eax >>> 0)); // 6ff28e: push eax
        R.push(0x209e); // 6ff28f: push 0x209e
        pc = 0x6ffaae; continue; // 6ff294: jmp 0x6ffaae
      case 0x6ff299:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff299: test bl, 0x40
        if (R.zf) { pc = 0x6ff2c2; continue; } // 6ff29c: je 0x6ff2c2
        pc = 0x6ff29e; continue;
      case 0x6ff29e:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff29e: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff2a3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2a4: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff2a7: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff2ad: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2ae: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff2b1: push edx
        R.push((R.ecx >>> 0)); // 6ff2b2: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2b3: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff2b6: push ecx
        R.push((R.eax >>> 0)); // 6ff2b7: push eax
        R.push(0x209f); // 6ff2b8: push 0x209f
        pc = 0x6ffaae; continue; // 6ff2bd: jmp 0x6ffaae
      case 0x6ff2c2:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff2c2: test bl, 2
        if (R.zf) { pc = 0x6ff2eb; continue; } // 6ff2c5: je 0x6ff2eb
        pc = 0x6ff2c7; continue;
      case 0x6ff2c7:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff2c7: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff2cc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2cd: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff2d0: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff2d6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2d7: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff2da: push edx
        R.push((R.ecx >>> 0)); // 6ff2db: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2dc: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff2df: push ecx
        R.push((R.eax >>> 0)); // 6ff2e0: push eax
        R.push(0x209a); // 6ff2e1: push 0x209a
        pc = 0x6ffaae; continue; // 6ff2e6: jmp 0x6ffaae
      case 0x6ff2eb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff2eb: test bl, 4
        if (R.zf) { pc = 0x6ff314; continue; } // 6ff2ee: je 0x6ff314
        pc = 0x6ff2f0; continue;
      case 0x6ff2f0:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff2f0: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff2f5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff2f6: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff2f9: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff2ff: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff300: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff303: push edx
        R.push((R.ecx >>> 0)); // 6ff304: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff305: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff308: push ecx
        R.push((R.eax >>> 0)); // 6ff309: push eax
        R.push(0x209b); // 6ff30a: push 0x209b
        pc = 0x6ffaae; continue; // 6ff30f: jmp 0x6ffaae
      case 0x6ff314:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff314: test bl, 1
        if (R.zf) { pc = 0x6ff33d; continue; } // 6ff317: je 0x6ff33d
        pc = 0x6ff319; continue;
      case 0x6ff319:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff319: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff31e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff31f: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff322: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff328: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff329: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff32c: push edx
        R.push((R.ecx >>> 0)); // 6ff32d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff32e: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff331: push ecx
        R.push((R.eax >>> 0)); // 6ff332: push eax
        R.push(0x2099); // 6ff333: push 0x2099
        pc = 0x6ffaae; continue; // 6ff338: jmp 0x6ffaae
      case 0x6ff33d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff33d: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff342: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff343: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff346: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff34c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff34d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff350: push edx
        R.push((R.ecx >>> 0)); // 6ff351: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff352: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff355: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff358: push ecx
        R.push((R.eax >>> 0)); // 6ff359: push eax
        if (R.zf) { pc = 0x6ff5bc; continue; } // 6ff35a: je 0x6ff5bc
        pc = 0x6ff360; continue;
      case 0x6ff360:
        R.push(0x209c); // 6ff360: push 0x209c
        pc = 0x6ffaae; continue; // 6ff365: jmp 0x6ffaae
      case 0x6ff36a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff36a: test al, al
        if (R.zf) { pc = 0x6ff49d; continue; } // 6ff36c: je 0x6ff49d
        pc = 0x6ff372; continue;
      case 0x6ff372:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff372: test edx, edx
        if (!R.zf) { pc = 0x6ff49d; continue; } // 6ff374: jne 0x6ff49d
        pc = 0x6ff37a; continue;
      case 0x6ff37a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff37a: test bl, 0x10
        if (R.zf) { pc = 0x6ff3a3; continue; } // 6ff37d: je 0x6ff3a3
        pc = 0x6ff37f; continue;
      case 0x6ff37f:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff37f: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff384: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff385: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff388: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff38e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff38f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff392: push edx
        R.push((R.ecx >>> 0)); // 6ff393: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff394: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff397: push ecx
        R.push((R.eax >>> 0)); // 6ff398: push eax
        R.push(0x20a4); // 6ff399: push 0x20a4
        pc = 0x6ffaae; continue; // 6ff39e: jmp 0x6ffaae
      case 0x6ff3a3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff3a3: test bl, 0x20
        if (R.zf) { pc = 0x6ff3cc; continue; } // 6ff3a6: je 0x6ff3cc
        pc = 0x6ff3a8; continue;
      case 0x6ff3a8:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff3a8: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff3ad: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3ae: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff3b1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff3b7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3b8: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff3bb: push edx
        R.push((R.ecx >>> 0)); // 6ff3bc: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3bd: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff3c0: push ecx
        R.push((R.eax >>> 0)); // 6ff3c1: push eax
        R.push(0x20a5); // 6ff3c2: push 0x20a5
        pc = 0x6ffaae; continue; // 6ff3c7: jmp 0x6ffaae
      case 0x6ff3cc:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff3cc: test bl, 0x40
        if (R.zf) { pc = 0x6ff3f5; continue; } // 6ff3cf: je 0x6ff3f5
        pc = 0x6ff3d1; continue;
      case 0x6ff3d1:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff3d1: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff3d6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3d7: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff3da: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff3e0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3e1: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff3e4: push edx
        R.push((R.ecx >>> 0)); // 6ff3e5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff3e6: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff3e9: push ecx
        R.push((R.eax >>> 0)); // 6ff3ea: push eax
        R.push(0x20a6); // 6ff3eb: push 0x20a6
        pc = 0x6ffaae; continue; // 6ff3f0: jmp 0x6ffaae
      case 0x6ff3f5:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff3f5: test bl, 2
        if (R.zf) { pc = 0x6ff41e; continue; } // 6ff3f8: je 0x6ff41e
        pc = 0x6ff3fa; continue;
      case 0x6ff3fa:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff3fa: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff3ff: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff400: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff403: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff409: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff40a: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff40d: push edx
        R.push((R.ecx >>> 0)); // 6ff40e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff40f: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff412: push ecx
        R.push((R.eax >>> 0)); // 6ff413: push eax
        R.push(0x20a1); // 6ff414: push 0x20a1
        pc = 0x6ffaae; continue; // 6ff419: jmp 0x6ffaae
      case 0x6ff41e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff41e: test bl, 4
        if (R.zf) { pc = 0x6ff447; continue; } // 6ff421: je 0x6ff447
        pc = 0x6ff423; continue;
      case 0x6ff423:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff423: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff428: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff429: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff42c: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff432: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff433: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff436: push edx
        R.push((R.ecx >>> 0)); // 6ff437: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff438: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff43b: push ecx
        R.push((R.eax >>> 0)); // 6ff43c: push eax
        R.push(0x20a2); // 6ff43d: push 0x20a2
        pc = 0x6ffaae; continue; // 6ff442: jmp 0x6ffaae
      case 0x6ff447:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff447: test bl, 1
        if (R.zf) { pc = 0x6ff470; continue; } // 6ff44a: je 0x6ff470
        pc = 0x6ff44c; continue;
      case 0x6ff44c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff44c: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff451: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff452: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff455: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff45b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff45c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff45f: push edx
        R.push((R.ecx >>> 0)); // 6ff460: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff461: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff464: push ecx
        R.push((R.eax >>> 0)); // 6ff465: push eax
        R.push(0x20a0); // 6ff466: push 0x20a0
        pc = 0x6ffaae; continue; // 6ff46b: jmp 0x6ffaae
      case 0x6ff470:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff470: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff475: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff476: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff479: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff47f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff480: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff483: push edx
        R.push((R.ecx >>> 0)); // 6ff484: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff485: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff488: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff48b: push ecx
        R.push((R.eax >>> 0)); // 6ff48c: push eax
        if (R.zf) { pc = 0x6ff5bc; continue; } // 6ff48d: je 0x6ff5bc
        pc = 0x6ff493; continue;
      case 0x6ff493:
        R.push(0x20a3); // 6ff493: push 0x20a3
        pc = 0x6ffaae; continue; // 6ff498: jmp 0x6ffaae
      case 0x6ff49d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff49d: test bl, 0x10
        if (R.zf) { pc = 0x6ff4c6; continue; } // 6ff4a0: je 0x6ff4c6
        pc = 0x6ff4a2; continue;
      case 0x6ff4a2:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff4a2: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff4a7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4a8: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff4ab: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff4b1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4b2: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff4b5: push edx
        R.push((R.ecx >>> 0)); // 6ff4b6: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4b7: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff4ba: push ecx
        R.push((R.eax >>> 0)); // 6ff4bb: push eax
        R.push(0x20ab); // 6ff4bc: push 0x20ab
        pc = 0x6ffaae; continue; // 6ff4c1: jmp 0x6ffaae
      case 0x6ff4c6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff4c6: test bl, 0x20
        if (R.zf) { pc = 0x6ff4ef; continue; } // 6ff4c9: je 0x6ff4ef
        pc = 0x6ff4cb; continue;
      case 0x6ff4cb:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff4cb: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff4d0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4d1: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff4d4: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff4da: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4db: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff4de: push edx
        R.push((R.ecx >>> 0)); // 6ff4df: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4e0: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff4e3: push ecx
        R.push((R.eax >>> 0)); // 6ff4e4: push eax
        R.push(0x20ac); // 6ff4e5: push 0x20ac
        pc = 0x6ffaae; continue; // 6ff4ea: jmp 0x6ffaae
      case 0x6ff4ef:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff4ef: test bl, 0x40
        if (R.zf) { pc = 0x6ff518; continue; } // 6ff4f2: je 0x6ff518
        pc = 0x6ff4f4; continue;
      case 0x6ff4f4:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff4f4: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff4f9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff4fa: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff4fd: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff503: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff504: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff507: push edx
        R.push((R.ecx >>> 0)); // 6ff508: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff509: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff50c: push ecx
        R.push((R.eax >>> 0)); // 6ff50d: push eax
        R.push(0x20ad); // 6ff50e: push 0x20ad
        pc = 0x6ffaae; continue; // 6ff513: jmp 0x6ffaae
      case 0x6ff518:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff518: test bl, 2
        if (R.zf) { pc = 0x6ff541; continue; } // 6ff51b: je 0x6ff541
        pc = 0x6ff51d; continue;
      case 0x6ff51d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff51d: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff522: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff523: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff526: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff52c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff52d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff530: push edx
        R.push((R.ecx >>> 0)); // 6ff531: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff532: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff535: push ecx
        R.push((R.eax >>> 0)); // 6ff536: push eax
        R.push(0x20a8); // 6ff537: push 0x20a8
        pc = 0x6ffaae; continue; // 6ff53c: jmp 0x6ffaae
      case 0x6ff541:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff541: test bl, 4
        if (R.zf) { pc = 0x6ff56a; continue; } // 6ff544: je 0x6ff56a
        pc = 0x6ff546; continue;
      case 0x6ff546:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff546: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff54b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff54c: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff54f: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff555: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff556: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff559: push edx
        R.push((R.ecx >>> 0)); // 6ff55a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff55b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff55e: push ecx
        R.push((R.eax >>> 0)); // 6ff55f: push eax
        R.push(0x20a9); // 6ff560: push 0x20a9
        pc = 0x6ffaae; continue; // 6ff565: jmp 0x6ffaae
      case 0x6ff56a:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff56a: test bl, 1
        if (R.zf) { pc = 0x6ff593; continue; } // 6ff56d: je 0x6ff593
        pc = 0x6ff56f; continue;
      case 0x6ff56f:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff56f: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff574: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff575: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff578: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff57e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff57f: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff582: push edx
        R.push((R.ecx >>> 0)); // 6ff583: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff584: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff587: push ecx
        R.push((R.eax >>> 0)); // 6ff588: push eax
        R.push(0x20a7); // 6ff589: push 0x20a7
        pc = 0x6ffaae; continue; // 6ff58e: jmp 0x6ffaae
      case 0x6ff593:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff593: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff598: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff599: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff59c: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff5a2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5a3: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff5a6: push edx
        R.push((R.ecx >>> 0)); // 6ff5a7: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5a8: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff5ab: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff5ae: push ecx
        R.push((R.eax >>> 0)); // 6ff5af: push eax
        if (R.zf) { pc = 0x6ff5bc; continue; } // 6ff5b0: je 0x6ff5bc
        pc = 0x6ff5b2; continue;
      case 0x6ff5b2:
        R.push(0x20aa); // 6ff5b2: push 0x20aa
        pc = 0x6ffaae; continue; // 6ff5b7: jmp 0x6ffaae
      case 0x6ff5bc:
        R.push(0x1f6a); // 6ff5bc: push 0x1f6a
        pc = 0x6ffaae; continue; // 6ff5c1: jmp 0x6ffaae
      case 0x6ff5c6:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 6ff5c6: test bl, 0x80
        if (R.zf) { pc = 0x6ff5f0; continue; } // 6ff5c9: je 0x6ff5f0
        pc = 0x6ff5cb; continue;
      case 0x6ff5cb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff5cb: test bl, 1
        if (!R.zf) { pc = 0x6ff5f0; continue; } // 6ff5ce: jne 0x6ff5f0
        pc = 0x6ff5d0; continue;
      case 0x6ff5d0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5d0: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff5d3: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6ff5d9: push 0
        R.push((R.edx >>> 0)); // 6ff5db: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5dc: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff5df: push edx
        R.push((R.ecx >>> 0)); // 6ff5e0: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5e1: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff5e4: push ecx
        R.push((R.eax >>> 0)); // 6ff5e5: push eax
        R.push(0x214c); // 6ff5e6: push 0x214c
        pc = 0x6ffaae; continue; // 6ff5eb: jmp 0x6ffaae
      case 0x6ff5f0:
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6ff5f0: mov edx, dword ptr [esp + 0x28c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff5f7: mov al, byte ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6ff5f9: mov edx, dword ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff5fd: test al, al
        if (!R.zf) { pc = 0x6ff730; continue; } // 6ff5ff: jne 0x6ff730
        pc = 0x6ff605; continue;
      case 0x6ff605:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff605: test edx, edx
        if (!R.zf) { pc = 0x6ff730; continue; } // 6ff607: jne 0x6ff730
        pc = 0x6ff60d; continue;
      case 0x6ff60d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff60d: test bl, 0x10
        if (R.zf) { pc = 0x6ff636; continue; } // 6ff610: je 0x6ff636
        pc = 0x6ff612; continue;
      case 0x6ff612:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff612: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff617: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff618: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff61b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff621: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff622: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff625: push edx
        R.push((R.ecx >>> 0)); // 6ff626: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff627: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff62a: push ecx
        R.push((R.eax >>> 0)); // 6ff62b: push eax
        R.push(0x207a); // 6ff62c: push 0x207a
        pc = 0x6ffaae; continue; // 6ff631: jmp 0x6ffaae
      case 0x6ff636:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff636: test bl, 0x20
        if (R.zf) { pc = 0x6ff65f; continue; } // 6ff639: je 0x6ff65f
        pc = 0x6ff63b; continue;
      case 0x6ff63b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff63b: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff640: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff641: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff644: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff64a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff64b: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff64e: push edx
        R.push((R.ecx >>> 0)); // 6ff64f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff650: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff653: push ecx
        R.push((R.eax >>> 0)); // 6ff654: push eax
        R.push(0x207b); // 6ff655: push 0x207b
        pc = 0x6ffaae; continue; // 6ff65a: jmp 0x6ffaae
      case 0x6ff65f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff65f: test bl, 0x40
        if (R.zf) { pc = 0x6ff688; continue; } // 6ff662: je 0x6ff688
        pc = 0x6ff664; continue;
      case 0x6ff664:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff664: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff669: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff66a: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff66d: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff673: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff674: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff677: push edx
        R.push((R.ecx >>> 0)); // 6ff678: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff679: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff67c: push ecx
        R.push((R.eax >>> 0)); // 6ff67d: push eax
        R.push(0x207c); // 6ff67e: push 0x207c
        pc = 0x6ffaae; continue; // 6ff683: jmp 0x6ffaae
      case 0x6ff688:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff688: test bl, 2
        if (R.zf) { pc = 0x6ff6b1; continue; } // 6ff68b: je 0x6ff6b1
        pc = 0x6ff68d; continue;
      case 0x6ff68d:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff68d: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff692: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff693: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff696: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff69c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff69d: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff6a0: push edx
        R.push((R.ecx >>> 0)); // 6ff6a1: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6a2: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff6a5: push ecx
        R.push((R.eax >>> 0)); // 6ff6a6: push eax
        R.push(0x2077); // 6ff6a7: push 0x2077
        pc = 0x6ffaae; continue; // 6ff6ac: jmp 0x6ffaae
      case 0x6ff6b1:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff6b1: test bl, 4
        if (R.zf) { pc = 0x6ff6da; continue; } // 6ff6b4: je 0x6ff6da
        pc = 0x6ff6b6; continue;
      case 0x6ff6b6:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff6b6: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff6bb: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6bc: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff6bf: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff6c5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6c6: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff6c9: push edx
        R.push((R.ecx >>> 0)); // 6ff6ca: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6cb: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff6ce: push ecx
        R.push((R.eax >>> 0)); // 6ff6cf: push eax
        R.push(0x2078); // 6ff6d0: push 0x2078
        pc = 0x6ffaae; continue; // 6ff6d5: jmp 0x6ffaae
      case 0x6ff6da:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff6da: test bl, 1
        if (R.zf) { pc = 0x6ff703; continue; } // 6ff6dd: je 0x6ff703
        pc = 0x6ff6df; continue;
      case 0x6ff6df:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff6df: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff6e4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6e5: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff6e8: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff6ee: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6ef: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff6f2: push edx
        R.push((R.ecx >>> 0)); // 6ff6f3: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff6f4: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff6f7: push ecx
        R.push((R.eax >>> 0)); // 6ff6f8: push eax
        R.push(0x2076); // 6ff6f9: push 0x2076
        pc = 0x6ffaae; continue; // 6ff6fe: jmp 0x6ffaae
      case 0x6ff703:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff703: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff708: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff709: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff70c: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff712: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff713: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff716: push edx
        R.push((R.ecx >>> 0)); // 6ff717: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff718: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff71b: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff71e: push ecx
        R.push((R.eax >>> 0)); // 6ff71f: push eax
        if (R.zf) { pc = 0x6ffaa9; continue; } // 6ff720: je 0x6ffaa9
        pc = 0x6ff726; continue;
      case 0x6ff726:
        R.push(0x2079); // 6ff726: push 0x2079
        pc = 0x6ffaae; continue; // 6ff72b: jmp 0x6ffaae
      case 0x6ff730:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff730: test al, al
        if (!R.zf) { pc = 0x6ff86b; continue; } // 6ff732: jne 0x6ff86b
        pc = 0x6ff738; continue;
      case 0x6ff738:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff738: test edx, edx
        if (R.zf) { pc = 0x6ff863; continue; } // 6ff73a: je 0x6ff863
        pc = 0x6ff740; continue;
      case 0x6ff740:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff740: test bl, 0x10
        if (R.zf) { pc = 0x6ff769; continue; } // 6ff743: je 0x6ff769
        pc = 0x6ff745; continue;
      case 0x6ff745:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff745: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff74a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff74b: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff74e: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff754: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff755: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff758: push edx
        R.push((R.ecx >>> 0)); // 6ff759: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff75a: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff75d: push ecx
        R.push((R.eax >>> 0)); // 6ff75e: push eax
        R.push(0x2081); // 6ff75f: push 0x2081
        pc = 0x6ffaae; continue; // 6ff764: jmp 0x6ffaae
      case 0x6ff769:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff769: test bl, 0x20
        if (R.zf) { pc = 0x6ff792; continue; } // 6ff76c: je 0x6ff792
        pc = 0x6ff76e; continue;
      case 0x6ff76e:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff76e: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff773: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff774: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff777: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff77d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff77e: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff781: push edx
        R.push((R.ecx >>> 0)); // 6ff782: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff783: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff786: push ecx
        R.push((R.eax >>> 0)); // 6ff787: push eax
        R.push(0x2082); // 6ff788: push 0x2082
        pc = 0x6ffaae; continue; // 6ff78d: jmp 0x6ffaae
      case 0x6ff792:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff792: test bl, 0x40
        if (R.zf) { pc = 0x6ff7bb; continue; } // 6ff795: je 0x6ff7bb
        pc = 0x6ff797; continue;
      case 0x6ff797:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff797: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff79c: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff79d: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff7a0: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff7a6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7a7: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff7aa: push edx
        R.push((R.ecx >>> 0)); // 6ff7ab: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7ac: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff7af: push ecx
        R.push((R.eax >>> 0)); // 6ff7b0: push eax
        R.push(0x2083); // 6ff7b1: push 0x2083
        pc = 0x6ffaae; continue; // 6ff7b6: jmp 0x6ffaae
      case 0x6ff7bb:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff7bb: test bl, 2
        if (R.zf) { pc = 0x6ff7e4; continue; } // 6ff7be: je 0x6ff7e4
        pc = 0x6ff7c0; continue;
      case 0x6ff7c0:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff7c0: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff7c5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7c6: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff7c9: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff7cf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7d0: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff7d3: push edx
        R.push((R.ecx >>> 0)); // 6ff7d4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7d5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff7d8: push ecx
        R.push((R.eax >>> 0)); // 6ff7d9: push eax
        R.push(0x207e); // 6ff7da: push 0x207e
        pc = 0x6ffaae; continue; // 6ff7df: jmp 0x6ffaae
      case 0x6ff7e4:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff7e4: test bl, 4
        if (R.zf) { pc = 0x6ff80d; continue; } // 6ff7e7: je 0x6ff80d
        pc = 0x6ff7e9; continue;
      case 0x6ff7e9:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff7e9: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff7ee: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7ef: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff7f2: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff7f8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7f9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff7fc: push edx
        R.push((R.ecx >>> 0)); // 6ff7fd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff7fe: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff801: push ecx
        R.push((R.eax >>> 0)); // 6ff802: push eax
        R.push(0x207f); // 6ff803: push 0x207f
        pc = 0x6ffaae; continue; // 6ff808: jmp 0x6ffaae
      case 0x6ff80d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff80d: test bl, 1
        if (R.zf) { pc = 0x6ff836; continue; } // 6ff810: je 0x6ff836
        pc = 0x6ff812; continue;
      case 0x6ff812:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff812: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff817: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff818: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff81b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff821: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff822: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff825: push edx
        R.push((R.ecx >>> 0)); // 6ff826: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff827: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff82a: push ecx
        R.push((R.eax >>> 0)); // 6ff82b: push eax
        R.push(0x207d); // 6ff82c: push 0x207d
        pc = 0x6ffaae; continue; // 6ff831: jmp 0x6ffaae
      case 0x6ff836:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff836: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff83b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff83c: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff83f: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff845: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff846: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff849: push edx
        R.push((R.ecx >>> 0)); // 6ff84a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff84b: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff84e: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff851: push ecx
        R.push((R.eax >>> 0)); // 6ff852: push eax
        if (R.zf) { pc = 0x6ffaa9; continue; } // 6ff853: je 0x6ffaa9
        pc = 0x6ff859; continue;
      case 0x6ff859:
        R.push(0x2080); // 6ff859: push 0x2080
        pc = 0x6ffaae; continue; // 6ff85e: jmp 0x6ffaae
      case 0x6ff863:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ff863: test al, al
        if (R.zf) { pc = 0x6ff996; continue; } // 6ff865: je 0x6ff996
        pc = 0x6ff86b; continue;
      case 0x6ff86b:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ff86b: test edx, edx
        if (!R.zf) { pc = 0x6ff996; continue; } // 6ff86d: jne 0x6ff996
        pc = 0x6ff873; continue;
      case 0x6ff873:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff873: test bl, 0x10
        if (R.zf) { pc = 0x6ff89c; continue; } // 6ff876: je 0x6ff89c
        pc = 0x6ff878; continue;
      case 0x6ff878:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff878: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff87d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff87e: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff881: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff887: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff888: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff88b: push edx
        R.push((R.ecx >>> 0)); // 6ff88c: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff88d: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff890: push ecx
        R.push((R.eax >>> 0)); // 6ff891: push eax
        R.push(0x2088); // 6ff892: push 0x2088
        pc = 0x6ffaae; continue; // 6ff897: jmp 0x6ffaae
      case 0x6ff89c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff89c: test bl, 0x20
        if (R.zf) { pc = 0x6ff8c5; continue; } // 6ff89f: je 0x6ff8c5
        pc = 0x6ff8a1; continue;
      case 0x6ff8a1:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff8a1: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff8a6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8a7: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff8aa: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff8b0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8b1: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff8b4: push edx
        R.push((R.ecx >>> 0)); // 6ff8b5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8b6: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff8b9: push ecx
        R.push((R.eax >>> 0)); // 6ff8ba: push eax
        R.push(0x2089); // 6ff8bb: push 0x2089
        pc = 0x6ffaae; continue; // 6ff8c0: jmp 0x6ffaae
      case 0x6ff8c5:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff8c5: test bl, 0x40
        if (R.zf) { pc = 0x6ff8ee; continue; } // 6ff8c8: je 0x6ff8ee
        pc = 0x6ff8ca; continue;
      case 0x6ff8ca:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff8ca: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff8cf: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8d0: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff8d3: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff8d9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8da: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff8dd: push edx
        R.push((R.ecx >>> 0)); // 6ff8de: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8df: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff8e2: push ecx
        R.push((R.eax >>> 0)); // 6ff8e3: push eax
        R.push(0x208a); // 6ff8e4: push 0x208a
        pc = 0x6ffaae; continue; // 6ff8e9: jmp 0x6ffaae
      case 0x6ff8ee:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ff8ee: test bl, 2
        if (R.zf) { pc = 0x6ff917; continue; } // 6ff8f1: je 0x6ff917
        pc = 0x6ff8f3; continue;
      case 0x6ff8f3:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff8f3: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff8f8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff8f9: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff8fc: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff902: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff903: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff906: push edx
        R.push((R.ecx >>> 0)); // 6ff907: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff908: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff90b: push ecx
        R.push((R.eax >>> 0)); // 6ff90c: push eax
        R.push(0x2085); // 6ff90d: push 0x2085
        pc = 0x6ffaae; continue; // 6ff912: jmp 0x6ffaae
      case 0x6ff917:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ff917: test bl, 4
        if (R.zf) { pc = 0x6ff940; continue; } // 6ff91a: je 0x6ff940
        pc = 0x6ff91c; continue;
      case 0x6ff91c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff91c: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff921: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff922: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff925: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff92b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff92c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff92f: push edx
        R.push((R.ecx >>> 0)); // 6ff930: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff931: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff934: push ecx
        R.push((R.eax >>> 0)); // 6ff935: push eax
        R.push(0x2086); // 6ff936: push 0x2086
        pc = 0x6ffaae; continue; // 6ff93b: jmp 0x6ffaae
      case 0x6ff940:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ff940: test bl, 1
        if (R.zf) { pc = 0x6ff969; continue; } // 6ff943: je 0x6ff969
        pc = 0x6ff945; continue;
      case 0x6ff945:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff945: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff94a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff94b: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff94e: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff954: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff955: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff958: push edx
        R.push((R.ecx >>> 0)); // 6ff959: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff95a: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff95d: push ecx
        R.push((R.eax >>> 0)); // 6ff95e: push eax
        R.push(0x2084); // 6ff95f: push 0x2084
        pc = 0x6ffaae; continue; // 6ff964: jmp 0x6ffaae
      case 0x6ff969:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff969: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff96e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff96f: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff972: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff978: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff979: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff97c: push edx
        R.push((R.ecx >>> 0)); // 6ff97d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff97e: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ff981: test bl, 8
        R.push((R.ecx >>> 0)); // 6ff984: push ecx
        R.push((R.eax >>> 0)); // 6ff985: push eax
        if (R.zf) { pc = 0x6ffaa9; continue; } // 6ff986: je 0x6ffaa9
        pc = 0x6ff98c; continue;
      case 0x6ff98c:
        R.push(0x2087); // 6ff98c: push 0x2087
        pc = 0x6ffaae; continue; // 6ff991: jmp 0x6ffaae
      case 0x6ff996:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x10, 8); // 6ff996: test bl, 0x10
        if (R.zf) { pc = 0x6ff9bf; continue; } // 6ff999: je 0x6ff9bf
        pc = 0x6ff99b; continue;
      case 0x6ff99b:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff99b: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff9a0: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9a1: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff9a4: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff9aa: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9ab: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff9ae: push edx
        R.push((R.ecx >>> 0)); // 6ff9af: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9b0: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff9b3: push ecx
        R.push((R.eax >>> 0)); // 6ff9b4: push eax
        R.push(0x208f); // 6ff9b5: push 0x208f
        pc = 0x6ffaae; continue; // 6ff9ba: jmp 0x6ffaae
      case 0x6ff9bf:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x20, 8); // 6ff9bf: test bl, 0x20
        if (R.zf) { pc = 0x6ff9e8; continue; } // 6ff9c2: je 0x6ff9e8
        pc = 0x6ff9c4; continue;
      case 0x6ff9c4:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff9c4: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff9c9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9ca: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff9cd: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff9d3: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9d4: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ff9d7: push edx
        R.push((R.ecx >>> 0)); // 6ff9d8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9d9: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ff9dc: push ecx
        R.push((R.eax >>> 0)); // 6ff9dd: push eax
        R.push(0x2090); // 6ff9de: push 0x2090
        pc = 0x6ffaae; continue; // 6ff9e3: jmp 0x6ffaae
      case 0x6ff9e8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 6ff9e8: test bl, 0x40
        if (R.zf) { pc = 0x6ffa11; continue; } // 6ff9eb: je 0x6ffa11
        pc = 0x6ff9ed; continue;
      case 0x6ff9ed:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ff9ed: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ff9f2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9f3: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ff9f6: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ff9fc: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ff9fd: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffa00: push edx
        R.push((R.ecx >>> 0)); // 6ffa01: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa02: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ffa05: push ecx
        R.push((R.eax >>> 0)); // 6ffa06: push eax
        R.push(0x2091); // 6ffa07: push 0x2091
        pc = 0x6ffaae; continue; // 6ffa0c: jmp 0x6ffaae
      case 0x6ffa11:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 6ffa11: test bl, 2
        if (R.zf) { pc = 0x6ffa37; continue; } // 6ffa14: je 0x6ffa37
        pc = 0x6ffa16; continue;
      case 0x6ffa16:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ffa16: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ffa1b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa1c: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffa1f: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffa25: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa26: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffa29: push edx
        R.push((R.ecx >>> 0)); // 6ffa2a: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa2b: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ffa2e: push ecx
        R.push((R.eax >>> 0)); // 6ffa2f: push eax
        R.push(0x208c); // 6ffa30: push 0x208c
        pc = 0x6ffaae; continue; // 6ffa35: jmp 0x6ffaae
      case 0x6ffa37:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 6ffa37: test bl, 4
        if (R.zf) { pc = 0x6ffa5d; continue; } // 6ffa3a: je 0x6ffa5d
        pc = 0x6ffa3c; continue;
      case 0x6ffa3c:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ffa3c: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ffa41: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa42: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffa45: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffa4b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa4c: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffa4f: push edx
        R.push((R.ecx >>> 0)); // 6ffa50: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa51: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ffa54: push ecx
        R.push((R.eax >>> 0)); // 6ffa55: push eax
        R.push(0x208d); // 6ffa56: push 0x208d
        pc = 0x6ffaae; continue; // 6ffa5b: jmp 0x6ffaae
      case 0x6ffa5d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 6ffa5d: test bl, 1
        if (R.zf) { pc = 0x6ffa83; continue; } // 6ffa60: je 0x6ffa83
        pc = 0x6ffa62; continue;
      case 0x6ffa62:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ffa62: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ffa67: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa68: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffa6b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffa71: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa72: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffa75: push edx
        R.push((R.ecx >>> 0)); // 6ffa76: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa77: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6ffa7a: push ecx
        R.push((R.eax >>> 0)); // 6ffa7b: push eax
        R.push(0x208b); // 6ffa7c: push 0x208b
        pc = 0x6ffaae; continue; // 6ffa81: jmp 0x6ffaae
      case 0x6ffa83:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ffa83: movsx edx, byte ptr [esp + 0x12]
        R.push((R.edx >>> 0)); // 6ffa88: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa89: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffa8c: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffa92: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa93: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffa96: push edx
        R.push((R.ecx >>> 0)); // 6ffa97: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffa98: mov cl, byte ptr [esi + 0x2e]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 6ffa9b: test bl, 8
        R.push((R.ecx >>> 0)); // 6ffa9e: push ecx
        R.push((R.eax >>> 0)); // 6ffa9f: push eax
        if (R.zf) { pc = 0x6ffaa9; continue; } // 6ffaa0: je 0x6ffaa9
        pc = 0x6ffaa2; continue;
      case 0x6ffaa2:
        R.push(0x208e); // 6ffaa2: push 0x208e
        pc = 0x6ffaae; continue; // 6ffaa7: jmp 0x6ffaae
      case 0x6ffaa9:
        R.push(0x1f6b); // 6ffaa9: push 0x1f6b
        pc = 0x6ffaae; continue;
      case 0x6ffaae:
        R.ecx = ((R.eax >>> 0)) | 0; // 6ffaae: mov ecx, eax
        pc = 0x6ffab0; continue;
      case 0x6ffab0:
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6ffab0: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6ffab5: mov ecx, eax
        pc = 0x6ffab7; continue;
      case 0x6ffab7:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6ffab7: call 0x6d6f70
        pc = 0x6ffabc; continue;
      case 0x6ffabc:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 6ffabc: mov eax, dword ptr [esp + 0x54]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6ffac0: cmp ax, 0xffff
        if (R.cLE) { pc = 0x6ffae8; continue; } // 6ffac4: jle 0x6ffae8
        pc = 0x6ffac6; continue;
      case 0x6ffac6:
        R.edx = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ffac6: movsx edx, byte ptr [esp + 0x12]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffacb: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffad1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffad2: mov dl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 6ffad5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffad6: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6ffad9: push edx
        R.push((R.ecx >>> 0)); // 6ffada: push ecx
        R.push((R.eax >>> 0)); // 6ffadb: push eax
        R.call(0x700410, { n: 0, thisEcx: true, calleeClean: false }); // 6ffadc: call 0x700410
        R.ecx = ((R.eax >>> 0)) | 0; // 6ffae1: mov ecx, eax
        R.call(0x7002f0, { n: 5, thisEcx: false, calleeClean: true }); // 6ffae3: call 0x7002f0
        pc = 0x6ffae8; continue;
      case 0x6ffae8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x288) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffae8: mov al, byte ptr [esp + 0x288]
        R.sub(((R.eax >>> 0) & 0xff), 0x34, 8); // 6ffaef: cmp al, 0x34
        if (R.zf) { pc = 0x6ffc01; continue; } // 6ffaf1: je 0x6ffc01
        pc = 0x6ffaf7; continue;
      case 0x6ffaf7:
        R.sub(((R.eax >>> 0) & 0xff), 0x37, 8); // 6ffaf7: cmp al, 0x37
        if (R.zf) { pc = 0x6ffc01; continue; } // 6ffaf9: je 0x6ffc01
        pc = 0x6ffaff; continue;
      case 0x6ffaff:
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 6ffaff: cmp al, 0x1e
        if (R.zf) { pc = 0x6ffbfd; continue; } // 6ffb01: je 0x6ffbfd
        pc = 0x6ffb07; continue;
      case 0x6ffb07:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6ffb07: cmp al, 8
        if (R.zf) { pc = 0x6ffbfd; continue; } // 6ffb09: je 0x6ffbfd
        pc = 0x6ffb0f; continue;
      case 0x6ffb0f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3c, 8); // 6ffb0f: cmp al, 0x3c
        if (R.zf) { pc = 0x6ffbd1; continue; } // 6ffb11: je 0x6ffbd1
        pc = 0x6ffb17; continue;
      case 0x6ffb17:
        R.sub(((R.eax >>> 0) & 0xff), 0x1f, 8); // 6ffb17: cmp al, 0x1f
        if (R.zf) { pc = 0x6ffbd1; continue; } // 6ffb19: je 0x6ffbd1
        pc = 0x6ffb1f; continue;
      case 0x6ffb1f:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 6ffb1f: cmp al, 0x20
        if (R.zf) { pc = 0x6ffbd1; continue; } // 6ffb21: je 0x6ffbd1
        pc = 0x6ffb27; continue;
      case 0x6ffb27:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6ffb27: cmp al, 0xb
        if (R.zf) { pc = 0x6ffba7; continue; } // 6ffb29: je 0x6ffba7
        pc = 0x6ffb2b; continue;
      case 0x6ffb2b:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6ffb2b: cmp al, 7
        if (R.zf) { pc = 0x6ffba7; continue; } // 6ffb2d: je 0x6ffba7
        pc = 0x6ffb2f; continue;
      case 0x6ffb2f:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6ffb2f: cmp al, 9
        if (R.zf) { pc = 0x6ffb6a; continue; } // 6ffb31: je 0x6ffb6a
        pc = 0x6ffb33; continue;
      case 0x6ffb33:
        R.sub(((R.eax >>> 0) & 0xff), 0x3e, 8); // 6ffb33: cmp al, 0x3e
        if (R.zf) { pc = 0x6ffb6a; continue; } // 6ffb35: je 0x6ffb6a
        pc = 0x6ffb37; continue;
      case 0x6ffb37:
        R.sub(((R.eax >>> 0) & 0xff), 0x5a, 8); // 6ffb37: cmp al, 0x5a
        if (R.zf) { pc = 0x6ffb6a; continue; } // 6ffb39: je 0x6ffb6a
        pc = 0x6ffb3b; continue;
      case 0x6ffb3b:
        R.push(0x3); // 6ffb3b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb3d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb42: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffb45: test eax, eax
        if (R.zf) { pc = 0x6ffb5a; continue; } // 6ffb47: je 0x6ffb5a
        pc = 0x6ffb49; continue;
      case 0x6ffb49:
        R.push(0x2); // 6ffb49: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb4b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6ffb50: mov cl, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb52: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffb55: sub cl, al
        R.push((R.ecx >>> 0)); // 6ffb57: push ecx
        pc = 0x6ffbb7; continue; // 6ffb58: jmp 0x6ffbb7
      case 0x6ffb5a:
        R.push(0x4); // 6ffb5a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb5c: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ffb61: mov dl, 4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb63: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffb66: sub dl, al
        pc = 0x6ffbb6; continue; // 6ffb68: jmp 0x6ffbb6
      case 0x6ffb6a:
        R.push(0x23); // 6ffb6a: push 0x23
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb6c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb71: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffb74: test eax, eax
        if (R.zf) { pc = 0x6ffb7c; continue; } // 6ffb76: je 0x6ffb7c
        pc = 0x6ffb78; continue;
      case 0x6ffb78:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ffb78: xor eax, eax
        pc = 0x6ffb86; continue; // 6ffb7a: jmp 0x6ffb86
      case 0x6ffb7c:
        R.push(0x2); // 6ffb7c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb7e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb83: add esp, 4
        pc = 0x6ffb86; continue;
      case 0x6ffb86:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ffb86: mov cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffb88: sub cl, al
        R.push((R.ecx >>> 0)); // 6ffb8a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffb8b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700350, { n: 1, thisEcx: true, calleeClean: true }); // 6ffb91: call 0x700350
        R.push(0x2); // 6ffb96: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffb98: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffb9d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 6ffba0: add al, 2
        pc = 0x6ffc75; continue; // 6ffba2: jmp 0x6ffc75
      case 0x6ffba7:
        R.push(0x7); // 6ffba7: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffba9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffbae: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffbb1: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ffbb3: sete dl
        pc = 0x6ffbb6; continue;
      case 0x6ffbb6:
        R.push((R.edx >>> 0)); // 6ffbb6: push edx
        pc = 0x6ffbb7; continue;
      case 0x6ffbb7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffbb7: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700350, { n: 1, thisEcx: true, calleeClean: true }); // 6ffbbd: call 0x700350
        R.push(0x2); // 6ffbc2: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffbc4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffbc9: add esp, 4
        pc = 0x6ffc75; continue; // 6ffbcc: jmp 0x6ffc75
      case 0x6ffbd1:
        R.push(0x3); // 6ffbd1: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffbd3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffbd8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffbdb: test eax, eax
        if (R.zf) { pc = 0x6ffbe9; continue; } // 6ffbdd: je 0x6ffbe9
        pc = 0x6ffbdf; continue;
      case 0x6ffbdf:
        R.push(0x4); // 6ffbdf: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffbe1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffbe6: add esp, 4
        pc = 0x6ffbe9; continue;
      case 0x6ffbe9:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6ffbe9: mov cl, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffbeb: sub cl, al
        R.push((R.ecx >>> 0)); // 6ffbed: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffbee: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700350, { n: 1, thisEcx: true, calleeClean: true }); // 6ffbf4: call 0x700350
        R.push(0x2); // 6ffbf9: push 2
        pc = 0x6ffc6b; continue; // 6ffbfb: jmp 0x6ffc6b
      case 0x6ffbfd:
        R.push(0x4); // 6ffbfd: push 4
        pc = 0x6ffc5e; continue; // 6ffbff: jmp 0x6ffc5e
      case 0x6ffc01:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ffc01: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 3.0); R.fpop(); // 6ffc05: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ffc0b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ffc0d: test ah, 1
        if (R.zf) { pc = 0x6ffc3e; continue; } // 6ffc10: je 0x6ffc3e
        pc = 0x6ffc12; continue;
      case 0x6ffc12:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffc12: mov bl, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6ffc15: mov edx, dword ptr [esp + 0x298]
        R.eax = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6ffc1c: mov eax, dword ptr [esp + 0x294]
        R.push((R.edx >>> 0)); // 6ffc23: push edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ffc24: test bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ffc26: sete cl
        R.push((R.eax >>> 0)); // 6ffc29: push eax
        R.push((R.ecx >>> 0)); // 6ffc2a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffc2b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6ffc31: call 0x6cb960
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffc36: test al, al
        if (!R.zf) { pc = 0x6ffc3e; continue; } // 6ffc38: jne 0x6ffc3e
        pc = 0x6ffc3a; continue;
      case 0x6ffc3a:
        R.push(0x0); // 6ffc3a: push 0
        pc = 0x6ffc5e; continue; // 6ffc3c: jmp 0x6ffc5e
      case 0x6ffc3e:
        R.push(0x28); // 6ffc3e: push 0x28
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffc40: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffc45: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffc48: test eax, eax
        if (R.zf) { pc = 0x6ffc53; continue; } // 6ffc4a: je 0x6ffc53
        pc = 0x6ffc4c; continue;
      case 0x6ffc4c:
        R.eax = (0x4) | 0; // 6ffc4c: mov eax, 4
        pc = 0x6ffc5d; continue; // 6ffc51: jmp 0x6ffc5d
      case 0x6ffc53:
        R.push(0x3); // 6ffc53: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffc55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffc5a: add esp, 4
        pc = 0x6ffc5d; continue;
      case 0x6ffc5d:
        R.push((R.eax >>> 0)); // 6ffc5d: push eax
        pc = 0x6ffc5e; continue;
      case 0x6ffc5e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffc5e: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700350, { n: 1, thisEcx: true, calleeClean: true }); // 6ffc64: call 0x700350
        R.push(0x3); // 6ffc69: push 3
        pc = 0x6ffc6b; continue;
      case 0x6ffc6b:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffc6b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffc70: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ffc73: inc al
        pc = 0x6ffc75; continue;
      case 0x6ffc75:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffc75: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6ffc7b: push eax
        R.call(0x700390, { n: 1, thisEcx: true, calleeClean: true }); // 6ffc7c: call 0x700390
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffc81: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700340, { n: 0, thisEcx: true, calleeClean: false }); // 6ffc87: call 0x700340
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6ffc8c: mov edx, dword ptr [esp + 0x28c]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6ffc93: mov bl, al
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x0, 8); // 6ffc95: cmp byte ptr [edx], 0
        if (R.zf) { pc = 0x6ffcac; continue; } // 6ffc98: je 0x6ffcac
        pc = 0x6ffc9a; continue;
      case 0x6ffc9a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6ffc9a: test bl, bl
        if (R.cLE) { pc = 0x6ffcac; continue; } // 6ffc9c: jle 0x6ffcac
        pc = 0x6ffc9e; continue;
      case 0x6ffc9e:
        R.push(0x3); // 6ffc9e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffca0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffca5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffca8: test eax, eax
        if (R.zf) { pc = 0x6ffcc9; continue; } // 6ffcaa: je 0x6ffcc9
        pc = 0x6ffcac; continue;
      case 0x6ffcac:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6ffcac: cmp bl, 4
        if (!R.cL) { pc = 0x6ffce1; continue; } // 6ffcaf: jge 0x6ffce1
        pc = 0x6ffcb1; continue;
      case 0x6ffcb1:
        R.push(0xc8); // 6ffcb1: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffcb6: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6ffcbb: movsx ecx, word ptr [esi + 0x19c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffcc2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6ffcc5: cmp ecx, eax
        if (R.cLE) { pc = 0x6ffce1; continue; } // 6ffcc7: jle 0x6ffce1
        pc = 0x6ffcc9; continue;
      case 0x6ffcc9:
        R.push(0x2); // 6ffcc9: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6ffccb: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffcd0: mov ecx, dword ptr [esi + 0x19e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6ffcd6: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffcd9: sub bl, al
        R.push((R.ebx >>> 0)); // 6ffcdb: push ebx
        R.call(0x700350, { n: 1, thisEcx: true, calleeClean: true }); // 6ffcdc: call 0x700350
        pc = 0x6ffce1; continue;
      case 0x6ffce1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffce1: mov al, byte ptr [esp + 0x298]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6ffce8: cmp al, 0xb
        if (!R.cL) { pc = 0x6ffcf7; continue; } // 6ffcea: jge 0x6ffcf7
        pc = 0x6ffcec; continue;
      case 0x6ffcec:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ffcec: movsx eax, al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffcef: test eax, eax
        if (R.cLE) { pc = 0x6ffcfe; continue; } // 6ffcf1: jle 0x6ffcfe
        pc = 0x6ffcf3; continue;
      case 0x6ffcf3:
        R.ecx = ((R.eax >>> 0)) | 0; // 6ffcf3: mov ecx, eax
        pc = 0x6ffd00; continue; // 6ffcf5: jmp 0x6ffd00
      case 0x6ffcf7:
        R.ecx = (0xb) | 0; // 6ffcf7: mov ecx, 0xb
        pc = 0x6ffd00; continue; // 6ffcfc: jmp 0x6ffd00
      case 0x6ffcfe:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6ffcfe: xor ecx, ecx
        pc = 0x6ffd00; continue;
      case 0x6ffd00:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd00: mov al, byte ptr [esp + 0x294]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6ffd07: cmp al, 8
        if (!R.cL) { pc = 0x6ffd14; continue; } // 6ffd09: jge 0x6ffd14
        pc = 0x6ffd0b; continue;
      case 0x6ffd0b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ffd0b: movsx eax, al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ffd0e: test eax, eax
        if (R.cLE) { pc = 0x6ffd1b; continue; } // 6ffd10: jle 0x6ffd1b
        pc = 0x6ffd12; continue;
      case 0x6ffd12:
        pc = 0x6ffd1d; continue; // 6ffd12: jmp 0x6ffd1d
      case 0x6ffd14:
        R.eax = (0x8) | 0; // 6ffd14: mov eax, 8
        pc = 0x6ffd1d; continue; // 6ffd19: jmp 0x6ffd1d
      case 0x6ffd1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6ffd1b: xor eax, eax
        pc = 0x6ffd1d; continue;
      case 0x6ffd1d:
        R.ebp = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 6ffd1d: mov ebp, dword ptr [esp + 0x284]
        R.ebx = (R.m.u32(((R.esp + 0x280) | 0) >>> 0)) | 0; // 6ffd24: mov ebx, dword ptr [esp + 0x280]
        R.push((R.ecx >>> 0)); // 6ffd2b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffd2c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6ffd32: push eax
        R.push((R.ebp >>> 0)); // 6ffd33: push ebp
        R.push((R.ebx >>> 0)); // 6ffd34: push ebx
        R.call(0x6cb6c0, { n: 4, thisEcx: true, calleeClean: true }); // 6ffd35: call 0x6cb6c0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffd3a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6ffd40: push eax
        R.call(0x7003a0, { n: 1, thisEcx: true, calleeClean: true }); // 6ffd41: call 0x7003a0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd46: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffd49: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffd4f: push edx
        R.call(0x7003b0, { n: 1, thisEcx: true, calleeClean: true }); // 6ffd50: call 0x7003b0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6ffd55: test edi, edi
        if (R.zf) { pc = 0x6ffd85; continue; } // 6ffd57: je 0x6ffd85
        pc = 0x6ffd59; continue;
      case 0x6ffd59:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd59: mov al, byte ptr [esp + 0x294]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd60: mov cl, byte ptr [edi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6ffd66: cmp al, cl
        if (!R.zf) { pc = 0x6ffd7b; continue; } // 6ffd68: jne 0x6ffd7b
        pc = 0x6ffd6a; continue;
      case 0x6ffd6a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd6a: mov cl, byte ptr [esp + 0x298]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffd71: mov al, byte ptr [edi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6ffd77: cmp cl, al
        if (R.zf) { pc = 0x6ffd85; continue; } // 6ffd79: je 0x6ffd85
        pc = 0x6ffd7b; continue;
      case 0x6ffd7b:
        R.edx = (R.m.u32(((R.esp + 0x28c) | 0) >>> 0)) | 0; // 6ffd7b: mov edx, dword ptr [esp + 0x28c]
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 6ffd82: mov byte ptr [edx], 1
        pc = 0x6ffd85; continue;
      case 0x6ffd85:
        R.eax = (0xffffff9c) | 0; // 6ffd85: mov eax, 0xffffff9c
        R.sub(R.m.u16(((R.esp + 0x44) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6ffd8a: cmp word ptr [esp + 0x44], ax
        if (R.cLE) { pc = 0x6ffd95; continue; } // 6ffd8f: jle 0x6ffd95
        pc = 0x6ffd91; continue;
      case 0x6ffd91:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6ffd91: mov eax, dword ptr [esp + 0x1c]
        pc = 0x6ffd95; continue;
      case 0x6ffd95:
        R.ecx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6ffd95: mov ecx, dword ptr [esp + 0x298]
        R.edx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6ffd9c: mov edx, dword ptr [esp + 0x294]
        R.push(0x1); // 6ffda3: push 1
        R.push((R.eax >>> 0)); // 6ffda5: push eax
        R.eax = (R.m.u32(((R.esp + 0x290) | 0) >>> 0)) | 0; // 6ffda6: mov eax, dword ptr [esp + 0x290]
        R.push((R.eax >>> 0)); // 6ffdad: push eax
        R.push((R.ecx >>> 0)); // 6ffdae: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffdaf: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6ffdb5: push edx
        R.push((R.ebp >>> 0)); // 6ffdb6: push ebp
        R.push((R.ebx >>> 0)); // 6ffdb7: push ebx
        R.call(0x6ccb60, { n: 7, thisEcx: true, calleeClean: true }); // 6ffdb8: call 0x6ccb60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffdbd: test al, al
        if (R.zf) { pc = 0x6ffe37; continue; } // 6ffdbf: je 0x6ffe37
        pc = 0x6ffdc1; continue;
      case 0x6ffdc1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffdc1: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700400, { n: 0, thisEcx: true, calleeClean: false }); // 6ffdc7: call 0x700400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffdcc: test al, al
        if (!R.zf) { pc = 0x6fc083; continue; } // 6ffdce: jne 0x6fc083
        pc = 0x6ffdd4; continue;
      case 0x6ffdd4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffdd4: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700320, { n: 0, thisEcx: true, calleeClean: false }); // 6ffdda: call 0x700320
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffddf: test al, al
        if (R.cL) { pc = 0x6ffe14; continue; } // 6ffde1: jl 0x6ffe14
        pc = 0x6ffde3; continue;
      case 0x6ffde3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffde3: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700320, { n: 0, thisEcx: true, calleeClean: false }); // 6ffde9: call 0x700320
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6ffdee: cmp al, 9
        if (!R.cL) { pc = 0x6ffe14; continue; } // 6ffdf0: jge 0x6ffe14
        pc = 0x6ffdf2; continue;
      case 0x6ffdf2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffdf2: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700330, { n: 0, thisEcx: true, calleeClean: false }); // 6ffdf8: call 0x700330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffdfd: test al, al
        if (R.cL) { pc = 0x6ffe14; continue; } // 6ffdff: jl 0x6ffe14
        pc = 0x6ffe01; continue;
      case 0x6ffe01:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffe01: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700330, { n: 0, thisEcx: true, calleeClean: false }); // 6ffe07: call 0x700330
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6ffe0c: cmp al, 0xc
        if (R.cL) { pc = 0x6fc083; continue; } // 6ffe0e: jl 0x6fc083
        pc = 0x6ffe14; continue;
      case 0x6ffe14:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffe14: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffe17: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ffe1d: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6ffe1f: sete al
        R.push((R.eax >>> 0)); // 6ffe22: push eax
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6ffe23: call 0x6cd490
        R.edi = (R.pop()) | 0; // 6ffe28: pop edi
        R.esi = (R.pop()) | 0; // 6ffe29: pop esi
        R.ebp = (R.pop()) | 0; // 6ffe2a: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ffe2b: xor al, al
        R.ebx = (R.pop()) | 0; // 6ffe2d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 6ffe2e: add esp, 0x26c
        return R.ret(7); // 6ffe34: ret 0x1c
      case 0x6ffe37:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffe37: mov al, byte ptr [esp + 0x294]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x298) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffe3e: mov bl, byte ptr [esp + 0x298]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6ffe45: cmp al, 4
        if (!R.zf) { pc = 0x6ffea6; continue; } // 6ffe47: jne 0x6ffea6
        pc = 0x6ffe49; continue;
      case 0x6ffe49:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6ffe49: cmp bl, 0xc
        if (R.zf) { pc = 0x6ffe68; continue; } // 6ffe4c: je 0x6ffe68
        pc = 0x6ffe4e; continue;
      case 0x6ffe4e:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6ffe4e: cmp bl, 0xff
        if (!R.zf) { pc = 0x6ffea6; continue; } // 6ffe51: jne 0x6ffea6
        pc = 0x6ffe53; continue;
      case 0x6ffe53:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffe53: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffe56: test al, al
        if (!R.zf) { pc = 0x6ffe87; continue; } // 6ffe58: jne 0x6ffe87
        pc = 0x6ffe5a; continue;
      case 0x6ffe5a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ffe5a: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.esi >>> 0)) | 0; // 6ffe5e: mov ecx, esi
        R.push((R.eax >>> 0)); // 6ffe60: push eax
        R.call(0x70c040, { n: 1, thisEcx: true, calleeClean: true }); // 6ffe61: call 0x70c040
        pc = 0x6ffe93; continue; // 6ffe66: jmp 0x6ffe93
      case 0x6ffe68:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6ffe68: cmp bl, 0xff
        if (R.zf) { pc = 0x6ffe53; continue; } // 6ffe6b: je 0x6ffe53
        pc = 0x6ffe6d; continue;
      case 0x6ffe6d:
        R.sub(((R.ebx >>> 0) & 0xff), 0xc, 8); // 6ffe6d: cmp bl, 0xc
        if (!R.zf) { pc = 0x6ffe93; continue; } // 6ffe70: jne 0x6ffe93
        pc = 0x6ffe72; continue;
      case 0x6ffe72:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ffe72: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffe75: test al, al
        if (R.zf) { pc = 0x6ffe87; continue; } // 6ffe77: je 0x6ffe87
        pc = 0x6ffe79; continue;
      case 0x6ffe79:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ffe79: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.esi >>> 0)) | 0; // 6ffe7d: mov ecx, esi
        R.push((R.edx >>> 0)); // 6ffe7f: push edx
        R.call(0x70c040, { n: 1, thisEcx: true, calleeClean: true }); // 6ffe80: call 0x70c040
        pc = 0x6ffe93; continue; // 6ffe85: jmp 0x6ffe93
      case 0x6ffe87:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6ffe87: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 6ffe8b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6ffe8c: mov ecx, esi
        R.call(0x70a910, { n: 1, thisEcx: true, calleeClean: true }); // 6ffe8e: call 0x70a910
        pc = 0x6ffe93; continue;
      case 0x6ffe93:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffe93: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700400, { n: 0, thisEcx: true, calleeClean: false }); // 6ffe99: call 0x700400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6ffe9e: test al, al
        if (!R.zf) { pc = 0x6fc083; continue; } // 6ffea0: jne 0x6fc083
        pc = 0x6ffea6; continue;
      case 0x6ffea6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffea6: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700380, { n: 0, thisEcx: true, calleeClean: false }); // 6ffeac: call 0x700380
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ffeb1: movsx edx, al
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 6ffeb4: mov dword ptr [esp + 0x44], edx
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6ffeb8: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 0.2; // 6ffebc: fadd qword ptr [0x968918]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6ffec2: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6ffec8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6ffeca: test ah, 1
        if (R.zf) { pc = 0x6ffed7; continue; } // 6ffecd: je 0x6ffed7
        pc = 0x6ffecf; continue;
      case 0x6ffecf:
        R.fpush(1.0); // 6ffecf: fld qword ptr [0x967890]
        pc = 0x6ffef3; continue; // 6ffed5: jmp 0x6ffef3
      case 0x6ffed7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6ffed7: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700380, { n: 0, thisEcx: true, calleeClean: false }); // 6ffedd: call 0x700380
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ffee2: movsx eax, al
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6ffee5: mov dword ptr [esp + 0x44], eax
        R.fpush(R.m.s32(((R.esp + 0x44) | 0) >>> 0)); // 6ffee9: fild dword ptr [esp + 0x44]
        R.st[0] = R.st[0] + 0.2; // 6ffeed: fadd qword ptr [0x968918]
        pc = 0x6ffef3; continue;
      case 0x6ffef3:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6ffef3: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + R.st[0]; // 6ffef7: fadd st(0), st(0)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6ffef9: fxch st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 6ffefb: fdivp st(1)
        R.st[0] = R.st[0] + 0.5; // 6ffefd: fadd qword ptr [0x968968]
        R.ftol(); // 6fff03: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff08: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x1c5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fff0e: mov byte ptr [ecx + 0x1c5], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff14: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fff1a: mov al, byte ptr [esp + 0x294]
        R.m.w8(((R.edx + 0x1c6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fff21: mov byte ptr [edx + 0x1c6], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff27: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.ecx + 0x1c7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6fff2d: mov byte ptr [ecx + 0x1c7], bl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff33: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fff39: mov al, byte ptr [esi + 0x102]
        R.m.w8(((R.edx + 0x1c8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6fff3f: mov byte ptr [edx + 0x1c8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff45: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fff4b: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x1c9) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6fff51: mov byte ptr [ecx + 0x1c9], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff57: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 6fff5d: mov ecx, dword ptr [esp + 0x294]
        R.m.w32(((R.eax + 0x477e) | 0) >>> 0, (R.edi >>> 0)); // 6fff64: mov dword ptr [eax + 0x477e], edi
        R.push((R.ecx >>> 0)); // 6fff6a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff6b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700360, { n: 1, thisEcx: true, calleeClean: true }); // 6fff71: call 0x700360
        R.edx = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 6fff76: mov edx, dword ptr [esp + 0x298]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff7d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6fff83: push edx
        R.call(0x700370, { n: 1, thisEcx: true, calleeClean: true }); // 6fff84: call 0x700370
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff89: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700320, { n: 0, thisEcx: true, calleeClean: false }); // 6fff8f: call 0x700320
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fff94: test al, al
        if (R.cL) { pc = 0x6fffc5; continue; } // 6fff96: jl 0x6fffc5
        pc = 0x6fff98; continue;
      case 0x6fff98:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fff98: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700320, { n: 0, thisEcx: true, calleeClean: false }); // 6fff9e: call 0x700320
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6fffa3: cmp al, 9
        if (!R.cL) { pc = 0x6fffc5; continue; } // 6fffa5: jge 0x6fffc5
        pc = 0x6fffa7; continue;
      case 0x6fffa7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fffa7: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700330, { n: 0, thisEcx: true, calleeClean: false }); // 6fffad: call 0x700330
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fffb2: test al, al
        if (R.cL) { pc = 0x6fffc5; continue; } // 6fffb4: jl 0x6fffc5
        pc = 0x6fffb6; continue;
      case 0x6fffb6:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fffb6: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700330, { n: 0, thisEcx: true, calleeClean: false }); // 6fffbc: call 0x700330
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 6fffc1: cmp al, 0xc
        if (R.cL) { pc = 0x6fffd4; continue; } // 6fffc3: jl 0x6fffd4
        pc = 0x6fffc5; continue;
      case 0x6fffc5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6fffc5: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fffc8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6fffce: push eax
        R.call(0x6cd490, { n: 1, thisEcx: true, calleeClean: true }); // 6fffcf: call 0x6cd490
        pc = 0x6fffd4; continue;
      case 0x6fffd4:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6fffd4: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x700400, { n: 155, thisEcx: true, calleeClean: false }); // 6fffda: call 0x700400
        R.edi = (R.pop()) | 0; // 6fffdf: pop edi
        R.esi = (R.pop()) | 0; // 6fffe0: pop esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6fffe1: test al, al
        R.ebp = (R.pop()) | 0; // 6fffe3: pop ebp
        R.ebx = (R.pop()) | 0; // 6fffe4: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6fffe5: sete al
        R.esp = (R.add((R.esp >>> 0), 0x26c, 32)) | 0; // 6fffe8: add esp, 0x26c
        return R.ret(7); // 6fffee: ret 0x1c
      case 0x6ffff1:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 6ffff1: mov edx, dword ptr [esp + 0x3c]
        pc = 0x6ffff5; continue;
      case 0x6ffff5:
        R.push((R.edx >>> 0)); // 6ffff5: push edx
        R.push(0xa160b0); // 6ffff6: push 0xa160b0
        R.push(0xde1f64); // 6ffffb: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 700000: call 0x944c9f
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 700005: lea ecx, [esp + 0x88]
        R.edx = (((R.esp + 0x188) | 0)) | 0; // 70000c: lea edx, [esp + 0x188]
        R.push((R.ecx >>> 0)); // 700013: push ecx
        R.push((R.edx >>> 0)); // 700014: push edx
        R.push(0x0); // 700015: push 0
        R.push(0x0); // 700017: push 0
        R.push(0xa16058); // 700019: push 0xa16058
        R.call(0x944cff, { n: 8, thisEcx: true, calleeClean: false }); // 70001e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 700023: add esp, 0x20
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 700026: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x17c) | 0)) | 0; // 70002a: lea ecx, [esp + 0x17c]
        R.push(0x2a3d); // 700031: push 0x2a3d
        R.push((R.eax >>> 0)); // 700036: push eax
        R.push((R.ecx >>> 0)); // 700037: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 700038: call 0x90d130
        R.push((R.eax >>> 0)); // 70003d: push eax
        R.push(0x9870e8); // 70003e: push 0x9870e8
        R.push(0xae24d0); // 700043: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 700048: call 0x944c9f
        R.push(0x0); // 70004d: push 0
        R.push(0xae24d0); // 70004f: push 0xae24d0
        R.push(0x9870e0); // 700054: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 700059: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70005e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 700061: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 70006b: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 700070: call 0x5a8f60
        R.push(0xffffffff); // 700075: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 700077: call 0x945934
      default: throw new Error(`f_6fad40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
