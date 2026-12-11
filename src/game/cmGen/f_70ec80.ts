// 0x70ec80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bb8d0=2tc, 6bb950=2tc, 6bb9a0=9tc, 6c38c0=1tc, 6c3a00=4tc, 6c87e0=9tc, 6cb650=1c, 6cd770=7tc, 6cda20=2tc, 6ceb90=3tc, 6cfc60=7tc, 6cfcd0=8tc, 6cfe10=5tc, 6d6f70=7tc, 6f0630=0t, 6f4920=4tc, 70d430=1tc, 716c90=0t, 716e10=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_71029c_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x57, 0xf1, 0x70, 0x0, 0x50, 0xf1, 0x70, 0x0, 0x5e, 0xf1, 0x70, 0x0, 0x49, 0xf1, 0x70, 0x0, 0x79, 0xf8, 0x70, 0x0, 0x13, 0xfb, 0x70, 0x0, 0x76, 0xfb, 0x70, 0x0, 0x36, 0xfb, 0x70, 0x0, 0xf0, 0xfa, 0x70, 0x0, 0x56, 0xfb, 0x70, 0x0, 0xd1, 0xfb, 0x70, 0x0, 0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0xcb, 0xf9, 0x70, 0x0, 0x2b, 0xfa, 0x70, 0x0, 0x62, 0xf9, 0x70, 0x0, 0xeb, 0xf9, 0x70, 0x0, 0x85, 0xf9, 0x70, 0x0, 0xa8, 0xf9, 0x70, 0x0, 0xf9, 0xf8, 0x70, 0x0, 0x1c, 0xf9, 0x70, 0x0, 0x3f, 0xf9, 0x70, 0x0, 0xd6, 0xf8, 0x70, 0x0, 0xb, 0xfa, 0x70, 0x0, 0x4b, 0xfa, 0x70, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8a, 0xfa, 0x70, 0x0, 0xac, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0];
const RO_7102f8_1u = [0x0, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x6, 0x2, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x1, 0x3, 0x6, 0x6, 0x6, 0x6, 0x6, 0x6, 0x4, 0x5, 0x5, 0x3, 0x1, 0x2, 0x8b, 0xff, 0xcb, 0xf9, 0x70, 0x0, 0x2b, 0xfa, 0x70, 0x0, 0x62, 0xf9, 0x70, 0x0, 0xeb, 0xf9, 0x70, 0x0, 0x85, 0xf9, 0x70, 0x0, 0xa8, 0xf9, 0x70, 0x0, 0xf9, 0xf8, 0x70, 0x0, 0x1c, 0xf9, 0x70, 0x0, 0x3f, 0xf9, 0x70, 0x0, 0xd6, 0xf8, 0x70, 0x0, 0xb, 0xfa, 0x70, 0x0, 0x4b, 0xfa, 0x70, 0x0, 0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8a, 0xfa, 0x70, 0x0, 0xac, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x81, 0x9e, 0x1, 0x0, 0x0, 0x56, 0x33, 0xd2, 0x8b, 0xb0, 0x82, 0xf5, 0x0, 0x0, 0x3b, 0xce, 0x5e, 0xf, 0x94, 0xc2, 0x8a, 0xc2, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x14, 0x53, 0x56, 0x57, 0x8b, 0xf1, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x3b, 0xb1, 0x82, 0xf5, 0x0, 0x0, 0x74, 0x59, 0x85, 0xc9];
const RO_710358_1u = [0x0, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x1, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0xb, 0x3, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x2, 0x4, 0xb, 0xb, 0xb, 0xb, 0xb, 0xb, 0x5, 0x6, 0x7, 0x8, 0x9, 0xa, 0x8b, 0xff, 0x8a, 0xfa, 0x70, 0x0, 0xac, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0xce, 0xfa, 0x70, 0x0, 0x8a, 0xfa, 0x70, 0x0, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x8b, 0x81, 0x9e, 0x1, 0x0, 0x0, 0x56, 0x33, 0xd2, 0x8b, 0xb0, 0x82, 0xf5, 0x0, 0x0, 0x3b, 0xce, 0x5e, 0xf, 0x94, 0xc2, 0x8a, 0xc2, 0xc3, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x90, 0x83, 0xec, 0x14, 0x53, 0x56, 0x57, 0x8b, 0xf1, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x3b, 0xb1, 0x82, 0xf5, 0x0, 0x0, 0x74, 0x59, 0x85, 0xc9, 0x74, 0x8, 0x56, 0xe8, 0xc0, 0x34, 0xfb, 0xff, 0xeb, 0x2, 0x33, 0xc0, 0xa8, 0x1, 0x75, 0x47, 0xd9, 0x46, 0x4d, 0xd9, 0x5c, 0x24, 0x14, 0x6a, 0x41, 0xe8, 0xaa, 0xcb, 0x1f, 0x0, 0x89, 0x44, 0x24, 0x14, 0x6a, 0xa, 0xdb, 0x44, 0x24, 0x18, 0xdd, 0x5c, 0x24, 0x20, 0xe8, 0x97, 0xcb, 0x1f, 0x0, 0x89, 0x44, 0x24, 0x18, 0x83, 0xc4, 0x8, 0xdb, 0x44, 0x24, 0x10, 0xd9, 0x44, 0x24, 0x14, 0xdc, 0xd, 0x18, 0xd8, 0x96, 0x0, 0xde, 0xc1, 0xdc, 0x5c, 0x24, 0x18, 0xdf, 0xe0, 0xf6, 0xc4, 0x41, 0xf, 0x85, 0x85, 0x2, 0x0, 0x0, 0x8b, 0x8e, 0x9e, 0x1, 0x0, 0x0, 0x3b, 0xb1, 0x82];

export function f_70ec80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70ec80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70ec80:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 70ec80: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 70ec83: push ebx
        R.push((R.ebp >>> 0)); // 70ec84: push ebp
        R.push((R.esi >>> 0)); // 70ec85: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 70ec86: mov esi, ecx
        R.push((R.edi >>> 0)); // 70ec88: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 70ec89: xor edi, edi
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 70ec8b: fld dword ptr [esi + 0x4d]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 70ec8e: mov dword ptr [esp + 0x20], edi
        R.ftol(); // 70ec92: call 0x945640
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70ec97: movsx ecx, ax
        R.eax = (0x2710) | 0; // 70ec9a: mov eax, 0x2710
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 70ec9f: sub eax, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 70eca1: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 70eca3: imul ecx, eax
        R.eax = (0x14f8b589) | 0; // 70eca6: mov eax, 0x14f8b589
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70ecab: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xc, 32)) | 0; // 70ecad: sar edx, 0xc
        R.eax = ((R.edx >>> 0)) | 0; // 70ecb0: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70ecb2: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70ecb5: add edx, eax
        R.push((R.edx >>> 0)); // 70ecb7: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ecb8: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ecbd: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = ((R.eax >>> 0)) | 0; // 70ecc3: mov ebp, eax
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 70ecc5: mov byte ptr [esp + 0x1c], 0
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x0); // 70ecca: mov byte ptr [esp + 0x16], 0
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x0); // 70eccf: mov byte ptr [esp + 0x17], 0
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 70ecd4: mov byte ptr [esp + 0x20], 0
        R.eax = (R.m.u32(((R.ecx + 0xf582) | 0) >>> 0)) | 0; // 70ecd9: mov eax, dword ptr [ecx + 0xf582]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ecdf: add esp, 4
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 70ece2: cmp esi, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 70ece4: mov dword ptr [esp + 0x30], edi
        if (!R.zf) { pc = 0x710260; continue; } // 70ece8: jne 0x710260
        pc = 0x70ecee; continue;
      case 0x70ecee:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ecee: mov bl, byte ptr [esp + 0x3c]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70ecf2: test bl, bl
        if (R.zf) { pc = 0x70ed1f; continue; } // 70ecf4: je 0x70ed1f
        pc = 0x70ecf6; continue;
      case 0x70ecf6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ecf6: mov al, byte ptr [esi + 0x27]
        R.push(0x40100000); // 70ecf9: push 0x40100000
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ecfe: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70ed00: sete dl
        R.push((R.edx >>> 0)); // 70ed03: push edx
        R.call(0x6bb950, { n: 2, thisEcx: true, calleeClean: true }); // 70ed04: call 0x6bb950
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ed09: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ed0c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ed12: movsx eax, al
        R.eax = (((R.eax + R.ecx + 0x8d46) | 0)) | 0; // 70ed15: lea eax, [eax + ecx + 0x8d46]
        R.m.w8(((R.eax) | 0) >>> 0, R.add(R.m.u8(((R.eax) | 0) >>> 0), 0xa, 8)); // 70ed1c: add byte ptr [eax], 0xa
        pc = 0x70ed1f; continue;
      case 0x70ed1f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ed1f: mov ecx, dword ptr [esi + 0x19e]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x13a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70ed25: mov di, word ptr [esi + 0x13a]
        R.eax = (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) << 24 >> 24)) | 0; // 70ed2c: movsx eax, byte ptr [ecx + 0x8ea9]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70ed33: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 70ed36: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 70ed39: shl edx, 1
        R.push((R.edx >>> 0)); // 70ed3b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ed3c: call 0x90cfc0
        R.ecx = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 70ed41: movsx ecx, word ptr [esi + 0x19c]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70ed48: movsx edx, bp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 70ed4b: sub ecx, edx
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70ed4d: movsx edx, di
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 70ed50: add ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 70ed52: sub ecx, eax
        R.push((R.ecx >>> 0)); // 70ed54: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ed55: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70ed5a: add esp, 8
        R.ebp = ((R.eax >>> 0)) | 0; // 70ed5d: mov ebp, eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 70ed5f: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 70ed63: lea ecx, [esp + 0x18]
        R.push(0x0); // 70ed67: push 0
        R.push((R.eax >>> 0)); // 70ed69: push eax
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 70ed6a: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 70ed6e: push ecx
        R.eax = (((R.esp + 0x1f) | 0)) | 0; // 70ed6f: lea eax, [esp + 0x1f]
        R.push((R.edx >>> 0)); // 70ed73: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ed74: mov dl, byte ptr [esi + 0x27]
        R.ecx = (((R.esp + 0x22) | 0)) | 0; // 70ed77: lea ecx, [esp + 0x22]
        R.push((R.eax >>> 0)); // 70ed7b: push eax
        R.push((R.ecx >>> 0)); // 70ed7c: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ed7d: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x10); // 70ed83: push 0x10
        R.push((R.edx >>> 0)); // 70ed85: push edx
        R.push((R.esi >>> 0)); // 70ed86: push esi
        R.call(0x6c87e0, { n: 9, thisEcx: true, calleeClean: true }); // 70ed87: call 0x6c87e0
        R.edi = ((R.eax >>> 0)) | 0; // 70ed8c: mov edi, eax
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ed8e: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70ed94: movsx ax, byte ptr [esp + 0x18]
        R.push(0x0); // 70ed9a: push 0
        R.push((R.eax >>> 0)); // 70ed9c: push eax
        R.push((R.edi >>> 0)); // 70ed9d: push edi
        R.push(0x10); // 70ed9e: push 0x10
        R.push((R.esi >>> 0)); // 70eda0: push esi
        R.call(0x6cfe10, { n: 5, thisEcx: true, calleeClean: true }); // 70eda1: call 0x6cfe10
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70eda6: test edi, edi
        if (R.zf) { pc = 0x70fff6; continue; } // 70eda8: je 0x70fff6
        pc = 0x70edae; continue;
      case 0x70edae:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 70edae: cmp word ptr [esp + 0x20], bp
        if (!R.cL) { pc = 0x70ee10; continue; } // 70edb3: jge 0x70ee10
        pc = 0x70edb5; continue;
      case 0x70edb5:
        R.push(0x5); // 70edb5: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70edb7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70edbc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70edbf: test eax, eax
        if (R.zf) { pc = 0x70ee10; continue; } // 70edc1: je 0x70ee10
        pc = 0x70edc3; continue;
      case 0x70edc3:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 70edc3: mov byte ptr [esp + 0x14], 0
        pc = 0x70edc8; continue;
      case 0x70edc8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70edc8: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70edcc: test al, al
        if (R.zf) { pc = 0x70f7b8; continue; } // 70edce: je 0x70f7b8
        pc = 0x70edd4; continue;
      case 0x70edd4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70edd4: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70edd7: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70edd9: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x70f792; continue; } // 70eddf: jne 0x70f792
        pc = 0x70ede5; continue;
      case 0x70ede5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70ede5: cmp al, 2
        if (R.cL) { pc = 0x70f7a8; continue; } // 70ede7: jl 0x70f7a8
        pc = 0x70eded; continue;
      case 0x70eded:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70eded: cmp al, 6
        if (!R.cLE) { pc = 0x70f7a8; continue; } // 70edef: jg 0x70f7a8
        pc = 0x70edf5; continue;
      case 0x70edf5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70edf5: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70edfb: cmp al, 0xa
        if (R.cL) { pc = 0x70f7a8; continue; } // 70edfd: jl 0x70f7a8
        pc = 0x70ee03; continue;
      case 0x70ee03:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70ee03: cmp al, 0xb
        if (R.cLE) { pc = 0x70f7b0; continue; } // 70ee05: jle 0x70f7b0
        pc = 0x70ee0b; continue;
      case 0x70ee0b:
        pc = 0x70f7a8; continue; // 70ee0b: jmp 0x70f7a8
      case 0x70ee10:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 70ee10: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 70ee14: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 70ee18: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70ee19: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 70ee1d: lea eax, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 70ee21: push edx
        R.push((R.eax >>> 0)); // 70ee22: push eax
        R.push(0xffffffff); // 70ee23: push -1
        R.push((R.ecx >>> 0)); // 70ee25: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ee26: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70ee2c: push esi
        R.push((R.edi >>> 0)); // 70ee2d: push edi
        R.call(0x6cfc60, { n: 7, thisEcx: true, calleeClean: true }); // 70ee2e: call 0x6cfc60
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ee33: mov ecx, dword ptr [esi + 0x19e]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70ee39: mov byte ptr [esp + 0x14], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee3d: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ee43: test al, al
        if (R.zf) { pc = 0x70eee9; continue; } // 70ee45: je 0x70eee9
        pc = 0x70ee4b; continue;
      case 0x70ee4b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee4b: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ee4e: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee50: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x70ee78; continue; } // 70ee56: jne 0x70ee78
        pc = 0x70ee58; continue;
      case 0x70ee58:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70ee58: cmp al, 2
        if (R.cL) { pc = 0x70eee9; continue; } // 70ee5a: jl 0x70eee9
        pc = 0x70ee60; continue;
      case 0x70ee60:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70ee60: cmp al, 6
        if (!R.cLE) { pc = 0x70eee9; continue; } // 70ee62: jg 0x70eee9
        pc = 0x70ee68; continue;
      case 0x70ee68:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee68: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70ee6e: cmp al, 0xa
        if (R.cL) { pc = 0x70eee9; continue; } // 70ee70: jl 0x70eee9
        pc = 0x70ee72; continue;
      case 0x70ee72:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70ee72: cmp al, 0xb
        if (R.cLE) { pc = 0x70ee8e; continue; } // 70ee74: jle 0x70ee8e
        pc = 0x70ee76; continue;
      case 0x70ee76:
        pc = 0x70eee9; continue; // 70ee76: jmp 0x70eee9
      case 0x70ee78:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70ee78: cmp al, 2
        if (R.cL) { pc = 0x70eee9; continue; } // 70ee7a: jl 0x70eee9
        pc = 0x70ee7c; continue;
      case 0x70ee7c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70ee7c: cmp al, 6
        if (!R.cLE) { pc = 0x70eee9; continue; } // 70ee7e: jg 0x70eee9
        pc = 0x70ee80; continue;
      case 0x70ee80:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee80: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ee86: test al, al
        if (R.cL) { pc = 0x70eee9; continue; } // 70ee88: jl 0x70eee9
        pc = 0x70ee8a; continue;
      case 0x70ee8a:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70ee8a: cmp al, 1
        if (!R.cLE) { pc = 0x70eee9; continue; } // 70ee8c: jg 0x70eee9
        pc = 0x70ee8e; continue;
      case 0x70ee8e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70ee8e: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 70ee92: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 70ee93: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ee98: test al, al
        if (!R.zf) { pc = 0x70eeb6; continue; } // 70ee9a: jne 0x70eeb6
        pc = 0x70ee9c; continue;
      case 0x70ee9c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ee9c: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70eea0: test al, al
        if (!R.zf) { pc = 0x70eeb6; continue; } // 70eea2: jne 0x70eeb6
        pc = 0x70eea4; continue;
      case 0x70eea4:
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 70eea4: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 70eea8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70eea9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70eeae: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 70eeb1: cmp eax, -0xa
        if (!R.cL) { pc = 0x70eee9; continue; } // 70eeb4: jge 0x70eee9
        pc = 0x70eeb6; continue;
      case 0x70eeb6:
        R.push(0x3); // 70eeb6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70eeb8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70eebd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70eec0: test eax, eax
        if (R.zf) { pc = 0x70eee9; continue; } // 70eec2: je 0x70eee9
        pc = 0x70eec4; continue;
      case 0x70eec4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eec4: mov cl, byte ptr [edi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eec7: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70eeca: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70eed0: push 0
        R.push(0xffffffff); // 70eed2: push -1
        R.push(0xffffffff); // 70eed4: push -1
        R.push((R.ecx >>> 0)); // 70eed6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70eed7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70eedd: push edx
        R.push((R.eax >>> 0)); // 70eede: push eax
        R.push(0x2168); // 70eedf: push 0x2168
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70eee4: call 0x6d6f70
        pc = 0x70eee9; continue;
      case 0x70eee9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eee9: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70eeed: test al, al
        if (R.zf) { pc = 0x70edc8; continue; } // 70eeef: je 0x70edc8
        pc = 0x70eef5; continue;
      case 0x70eef5:
        R.push(0x1e); // 70eef5: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70eef7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70eefc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70eeff: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 70ef01: mov eax, dword ptr [esp + 0x2c]
        if (!R.zf) { pc = 0x70ef43; continue; } // 70ef05: jne 0x70ef43
        pc = 0x70ef07; continue;
      case 0x70ef07:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ef07: test al, al
        if (!R.zf) { pc = 0x70ef43; continue; } // 70ef09: jne 0x70ef43
        pc = 0x70ef0b; continue;
      case 0x70ef0b:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 70ef0b: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 70ef0f: mov ecx, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ef13: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 70ef19: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ef1a: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 70ef20: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70ef21: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 70ef25: push edx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70ef26: movsx dx, byte ptr [esp + 0x24]
        R.push((R.eax >>> 0)); // 70ef2c: push eax
        R.push((R.ecx >>> 0)); // 70ef2d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ef2e: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ef34: push 0
        R.push((R.esi >>> 0)); // 70ef36: push esi
        R.push((R.edi >>> 0)); // 70ef37: push edi
        R.push((R.edx >>> 0)); // 70ef38: push edx
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 70ef39: call 0x6bb9a0
        pc = 0x70f7b8; continue; // 70ef3e: jmp 0x70f7b8
      case 0x70ef43:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ef43: mov cl, byte ptr [esp + 0x14]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70ef47: test cl, cl
        if (R.zf) { pc = 0x70edc8; continue; } // 70ef49: je 0x70edc8
        pc = 0x70ef4f; continue;
      case 0x70ef4f:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70ef4f: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 70ef53: lea edx, [esp + 0x34]
        R.push((R.ecx >>> 0)); // 70ef57: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 70ef58: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 70ef5c: push edx
        R.push((R.eax >>> 0)); // 70ef5d: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 70ef5e: mov eax, dword ptr [esp + 0x30]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 70ef62: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 70ef66: push eax
        R.push((R.ecx >>> 0)); // 70ef67: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ef68: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70ef6e: push edx
        R.push((R.esi >>> 0)); // 70ef6f: push esi
        R.push((R.edi >>> 0)); // 70ef70: push edi
        R.call(0x6cfcd0, { n: 8, thisEcx: true, calleeClean: true }); // 70ef71: call 0x6cfcd0
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 70ef76: movsx eax, byte ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70ef7b: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 70ef7c: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x70f109; continue; } // 70ef7f: ja 0x70f109
        pc = 0x70ef85; continue;
      case 0x70ef85:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70ef85: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_71029c_1u, 0x71029c, 1, ((R.eax + 0x71029c) | 0))) & 0xff) << 0)) | 0; // 70ef87: mov cl, byte ptr [eax + 0x71029c]
        pc = [0x70f089, 0x70f0e9, 0x70f020, 0x70f0a9, 0x70f043, 0x70f066, 0x70efb7, 0x70efda, 0x70effd, 0x70ef94, 0x70f0c9, 0x70f109][R.ecx >>> 0]; continue; // 70ef8d: jmp dword ptr [ecx*4 + 0x71026c]
      case 0x70ef94:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ef94: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ef97: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ef9a: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70efa0: push 0
        R.push((R.edx >>> 0)); // 70efa2: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efa3: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70efa6: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efa7: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70efaa: push edx
        R.push((R.ecx >>> 0)); // 70efab: push ecx
        R.push((R.eax >>> 0)); // 70efac: push eax
        R.push(0x1fea); // 70efad: push 0x1fea
        pc = 0x70f127; continue; // 70efb2: jmp 0x70f127
      case 0x70efb7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efb7: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efba: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70efbd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70efc3: push 0
        R.push((R.edx >>> 0)); // 70efc5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efc6: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70efc9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efca: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70efcd: push edx
        R.push((R.ecx >>> 0)); // 70efce: push ecx
        R.push((R.eax >>> 0)); // 70efcf: push eax
        R.push(0x1feb); // 70efd0: push 0x1feb
        pc = 0x70f127; continue; // 70efd5: jmp 0x70f127
      case 0x70efda:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efda: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efdd: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70efe0: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70efe6: push 0
        R.push((R.edx >>> 0)); // 70efe8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efe9: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70efec: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70efed: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70eff0: push edx
        R.push((R.ecx >>> 0)); // 70eff1: push ecx
        R.push((R.eax >>> 0)); // 70eff2: push eax
        R.push(0x1fec); // 70eff3: push 0x1fec
        pc = 0x70f127; continue; // 70eff8: jmp 0x70f127
      case 0x70effd:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70effd: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f000: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f003: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f009: push 0
        R.push((R.edx >>> 0)); // 70f00b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f00c: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f00f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f010: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f013: push edx
        R.push((R.ecx >>> 0)); // 70f014: push ecx
        R.push((R.eax >>> 0)); // 70f015: push eax
        R.push(0x1fed); // 70f016: push 0x1fed
        pc = 0x70f127; continue; // 70f01b: jmp 0x70f127
      case 0x70f020:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f020: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f023: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f026: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f02c: push 0
        R.push((R.edx >>> 0)); // 70f02e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f02f: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f032: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f033: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f036: push edx
        R.push((R.ecx >>> 0)); // 70f037: push ecx
        R.push((R.eax >>> 0)); // 70f038: push eax
        R.push(0x1fee); // 70f039: push 0x1fee
        pc = 0x70f127; continue; // 70f03e: jmp 0x70f127
      case 0x70f043:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f043: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f046: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f049: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f04f: push 0
        R.push((R.edx >>> 0)); // 70f051: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f052: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f055: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f056: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f059: push edx
        R.push((R.ecx >>> 0)); // 70f05a: push ecx
        R.push((R.eax >>> 0)); // 70f05b: push eax
        R.push(0x1ff2); // 70f05c: push 0x1ff2
        pc = 0x70f127; continue; // 70f061: jmp 0x70f127
      case 0x70f066:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f066: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f069: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f06c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f072: push 0
        R.push((R.edx >>> 0)); // 70f074: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f075: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f078: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f079: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f07c: push edx
        R.push((R.ecx >>> 0)); // 70f07d: push ecx
        R.push((R.eax >>> 0)); // 70f07e: push eax
        R.push(0x1fef); // 70f07f: push 0x1fef
        pc = 0x70f127; continue; // 70f084: jmp 0x70f127
      case 0x70f089:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f089: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f08c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f08f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f095: push 0
        R.push((R.edx >>> 0)); // 70f097: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f098: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f09b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f09c: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f09f: push edx
        R.push((R.ecx >>> 0)); // 70f0a0: push ecx
        R.push((R.eax >>> 0)); // 70f0a1: push eax
        R.push(0x1ff1); // 70f0a2: push 0x1ff1
        pc = 0x70f127; continue; // 70f0a7: jmp 0x70f127
      case 0x70f0a9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0a9: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0ac: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f0af: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f0b5: push 0
        R.push((R.edx >>> 0)); // 70f0b7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0b8: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f0bb: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0bc: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f0bf: push edx
        R.push((R.ecx >>> 0)); // 70f0c0: push ecx
        R.push((R.eax >>> 0)); // 70f0c1: push eax
        R.push(0x1ff0); // 70f0c2: push 0x1ff0
        pc = 0x70f127; continue; // 70f0c7: jmp 0x70f127
      case 0x70f0c9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0c9: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0cc: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f0cf: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f0d5: push 0
        R.push((R.edx >>> 0)); // 70f0d7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0d8: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f0db: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0dc: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f0df: push edx
        R.push((R.ecx >>> 0)); // 70f0e0: push ecx
        R.push((R.eax >>> 0)); // 70f0e1: push eax
        R.push(0x1ff3); // 70f0e2: push 0x1ff3
        pc = 0x70f127; continue; // 70f0e7: jmp 0x70f127
      case 0x70f0e9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0e9: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0ec: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f0ef: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f0f5: push 0
        R.push((R.edx >>> 0)); // 70f0f7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0f8: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f0fb: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f0fc: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f0ff: push edx
        R.push((R.ecx >>> 0)); // 70f100: push ecx
        R.push((R.eax >>> 0)); // 70f101: push eax
        R.push(0x1ff4); // 70f102: push 0x1ff4
        pc = 0x70f127; continue; // 70f107: jmp 0x70f127
      case 0x70f109:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f109: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f10c: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f10f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f115: push 0
        R.push((R.edx >>> 0)); // 70f117: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f118: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f11b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f11c: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f11f: push edx
        R.push((R.ecx >>> 0)); // 70f120: push ecx
        R.push((R.eax >>> 0)); // 70f121: push eax
        R.push(0x1fe9); // 70f122: push 0x1fe9
        pc = 0x70f127; continue;
      case 0x70f127:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f127: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f12d: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 70f132: movsx eax, byte ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 70f137: add eax, -2
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 70f13a: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), 0x3, 32); // 70f13d: cmp eax, 3
        if (!R.cBE) { pc = 0x70f165; continue; } // 70f140: ja 0x70f165
        pc = 0x70f142; continue;
      case 0x70f142:
        pc = [0x70f157, 0x70f150, 0x70f15e, 0x70f149][R.eax >>> 0]; continue; // 70f142: jmp dword ptr [eax*4 + 0x7102cc]
      case 0x70f149:
        R.ebp = (0x1ff6) | 0; // 70f149: mov ebp, 0x1ff6
        pc = 0x70f180; continue; // 70f14e: jmp 0x70f180
      case 0x70f150:
        R.ebp = (0x1ff7) | 0; // 70f150: mov ebp, 0x1ff7
        pc = 0x70f180; continue; // 70f155: jmp 0x70f180
      case 0x70f157:
        R.ebp = (0x1ff9) | 0; // 70f157: mov ebp, 0x1ff9
        pc = 0x70f180; continue; // 70f15c: jmp 0x70f180
      case 0x70f15e:
        R.ebp = (0x1ff8) | 0; // 70f15e: mov ebp, 0x1ff8
        pc = 0x70f180; continue; // 70f163: jmp 0x70f180
      case 0x70f165:
        R.push(0x7); // 70f165: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f167: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 70f16c: movsx edx, byte ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 70f171: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f174: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70f177: cmp edx, eax
        if (R.cLE) { pc = 0x70f180; continue; } // 70f179: jle 0x70f180
        pc = 0x70f17b; continue;
      case 0x70f17b:
        R.ebp = (0x210a) | 0; // 70f17b: mov ebp, 0x210a
        pc = 0x70f180; continue;
      case 0x70f180:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x7, 8); // 70f180: cmp byte ptr [esp + 0x14], 7
        if (!R.zf) { pc = 0x70f19f; continue; } // 70f185: jne 0x70f19f
        pc = 0x70f187; continue;
      case 0x70f187:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f187: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 70f18d: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 70f192: mov dword ptr [esp + 0x3c], ebx
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x7); // 70f196: mov byte ptr [eax + 0x8eb2], 7
        pc = 0x70f1e0; continue; // 70f19d: jmp 0x70f1e0
      case 0x70f19f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f19f: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f1a2: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f1a4: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x70f29e; continue; } // 70f1aa: jne 0x70f29e
        pc = 0x70f1b0; continue;
      case 0x70f1b0:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f1b0: cmp al, 2
        if (R.cL) { pc = 0x70f1ca; continue; } // 70f1b2: jl 0x70f1ca
        pc = 0x70f1b4; continue;
      case 0x70f1b4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f1b4: cmp al, 6
        if (!R.cLE) { pc = 0x70f1ca; continue; } // 70f1b6: jg 0x70f1ca
        pc = 0x70f1b8; continue;
      case 0x70f1b8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f1b8: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70f1be: cmp al, 0xa
        if (R.cL) { pc = 0x70f1ca; continue; } // 70f1c0: jl 0x70f1ca
        pc = 0x70f1c2; continue;
      case 0x70f1c2:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70f1c2: cmp al, 0xb
        if (R.cLE) { pc = 0x70f2c4; continue; } // 70f1c4: jle 0x70f2c4
        pc = 0x70f1ca; continue;
      case 0x70f1ca:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f1ca: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 70f1d0: mov ebx, 0x1f79
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 70f1d5: mov dword ptr [esp + 0x3c], ebx
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x6); // 70f1d9: mov byte ptr [edx + 0x8eb2], 6
        pc = 0x70f1e0; continue;
      case 0x70f1e0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f1e0: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f1e6: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70f1ec: cmp bx, 0x1f7a
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70f1f1: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f1f7: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f1fd: mov al, byte ptr [esi + 0x103]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70f203: mov byte ptr [edx + 0x8ea8], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f209: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f20f: mov dl, byte ptr [esi + 0x27]
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70f212: mov byte ptr [ecx + 0x8eae], dl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f218: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, 0x0); // 70f21e: mov dword ptr [eax + 0xf582], 0
        if (!R.zf) { pc = 0x70f24d; continue; } // 70f228: jne 0x70f24d
        pc = 0x70f22a; continue;
      case 0x70f22a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f22a: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f22d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f233: push 0
        R.push(0xffffffff); // 70f235: push -1
        R.push(0xffffffff); // 70f237: push -1
        R.push((R.ecx >>> 0)); // 70f239: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f23a: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70f240: push -1
        R.push((R.eax >>> 0)); // 70f242: push eax
        R.push(0x1f7a); // 70f243: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f248: call 0x6d6f70
        pc = 0x70f24d; continue;
      case 0x70f24d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 70f24d: cmp bp, -1
        if (R.cLE) { pc = 0x70f46c; continue; } // 70f251: jle 0x70f46c
        pc = 0x70f257; continue;
      case 0x70f257:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f257: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x2c, 8); // 70f25b: cmp al, 0x2c
        if (R.zf) { pc = 0x70f267; continue; } // 70f25d: je 0x70f267
        pc = 0x70f25f; continue;
      case 0x70f25f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 70f25f: cmp al, 0x2f
        if (!R.zf) { pc = 0x70f375; continue; } // 70f261: jne 0x70f375
        pc = 0x70f267; continue;
      case 0x70f267:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f267: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f26b: test cl, cl
        if (R.zf) { pc = 0x70f375; continue; } // 70f26d: je 0x70f375
        pc = 0x70f273; continue;
      case 0x70f273:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f273: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f276: mov cl, byte ptr [edi + 0x2e]
        R.push(0x0); // 70f279: push 0
        R.push((R.edx >>> 0)); // 70f27b: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f27c: mov dl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 70f27f: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f280: mov cl, byte ptr [esi + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x2f, 8); // 70f283: cmp al, 0x2f
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f285: mov eax, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70f28b: push edx
        R.push((R.ecx >>> 0)); // 70f28c: push ecx
        R.push((R.eax >>> 0)); // 70f28d: push eax
        if (!R.zf) { pc = 0x70f346; continue; } // 70f28e: jne 0x70f346
        pc = 0x70f294; continue;
      case 0x70f294:
        R.push(0x21da); // 70f294: push 0x21da
        pc = 0x70f34b; continue; // 70f299: jmp 0x70f34b
      case 0x70f29e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f29e: cmp al, 2
        if (R.cL) { pc = 0x70f1ca; continue; } // 70f2a0: jl 0x70f1ca
        pc = 0x70f2a6; continue;
      case 0x70f2a6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f2a6: cmp al, 6
        if (!R.cLE) { pc = 0x70f1ca; continue; } // 70f2a8: jg 0x70f1ca
        pc = 0x70f2ae; continue;
      case 0x70f2ae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f2ae: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f2b4: test al, al
        if (R.cL) { pc = 0x70f1ca; continue; } // 70f2b6: jl 0x70f1ca
        pc = 0x70f2bc; continue;
      case 0x70f2bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70f2bc: cmp al, 1
        if (!R.cLE) { pc = 0x70f1ca; continue; } // 70f2be: jg 0x70f1ca
        pc = 0x70f2c4; continue;
      case 0x70f2c4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffff, 16); // 70f2c4: cmp bp, -1
        if (!R.zf) { pc = 0x70f319; continue; } // 70f2c8: jne 0x70f319
        pc = 0x70f2ca; continue;
      case 0x70f2ca:
        R.push(0x4); // 70f2ca: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f2cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f2d1: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 70f2d4: sub eax, 0
        if (R.zf) { pc = 0x70f2f6; continue; } // 70f2d7: je 0x70f2f6
        pc = 0x70f2d9; continue;
      case 0x70f2d9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70f2d9: dec eax
        if (!R.zf) { pc = 0x70f319; continue; } // 70f2da: jne 0x70f319
        pc = 0x70f2dc; continue;
      case 0x70f2dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f2dc: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f2df: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f2e5: push 0
        R.push(0xffffffff); // 70f2e7: push -1
        R.push(0xffffffff); // 70f2e9: push -1
        R.push((R.ecx >>> 0)); // 70f2eb: push ecx
        R.push(0xffffffff); // 70f2ec: push -1
        R.push((R.eax >>> 0)); // 70f2ee: push eax
        R.push(0x20ec); // 70f2ef: push 0x20ec
        pc = 0x70f30e; continue; // 70f2f4: jmp 0x70f30e
      case 0x70f2f6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f2f6: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f2f9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f2ff: push 0
        R.push(0xffffffff); // 70f301: push -1
        R.push(0xffffffff); // 70f303: push -1
        R.push((R.edx >>> 0)); // 70f305: push edx
        R.push(0xffffffff); // 70f306: push -1
        R.push((R.eax >>> 0)); // 70f308: push eax
        R.push(0x20e9); // 70f309: push 0x20e9
        pc = 0x70f30e; continue;
      case 0x70f30e:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f30e: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f314: call 0x6d6f70
        pc = 0x70f319; continue;
      case 0x70f319:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f319: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 70f31f: mov ebx, 0x1f7a
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 70f324: mov dword ptr [esp + 0x3c], ebx
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 70f328: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f32f: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 70f335: mov dword ptr [ecx + 0x478a], esi
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 70f33b: add word ptr [edi + 0x35], 0xfe0c
        pc = 0x70f1e0; continue; // 70f341: jmp 0x70f1e0
      case 0x70f346:
        R.push(0x21d9); // 70f346: push 0x21d9
        pc = 0x70f34b; continue;
      case 0x70f34b:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f34b: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f351: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f356: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f35a: cmp al, 6
        if (R.zf) { pc = 0x70f371; continue; } // 70f35c: je 0x70f371
        pc = 0x70f35e; continue;
      case 0x70f35e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70f35e: cmp al, 3
        if (R.zf) { pc = 0x70f371; continue; } // 70f360: je 0x70f371
        pc = 0x70f362; continue;
      case 0x70f362:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f362: cmp al, 4
        if (R.zf) { pc = 0x70f371; continue; } // 70f364: je 0x70f371
        pc = 0x70f366; continue;
      case 0x70f366:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70f366: cmp al, 5
        if (R.zf) { pc = 0x70f371; continue; } // 70f368: je 0x70f371
        pc = 0x70f36a; continue;
      case 0x70f36a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70f36a: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x70f375; continue; } // 70f36f: jne 0x70f375
        pc = 0x70f371; continue;
      case 0x70f371:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 70f371: mov byte ptr [edi + 0x16], 1
        pc = 0x70f375; continue;
      case 0x70f375:
        R.push(0x4); // 70f375: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f377: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f37c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f37f: test eax, eax
        if (!R.zf) { pc = 0x70f429; continue; } // 70f381: jne 0x70f429
        pc = 0x70f387; continue;
      case 0x70f387:
        R.edx = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 70f387: movsx edx, byte ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 70f38c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f38d: call 0x90cfc0
        R.push(0x14); // 70f392: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 70f394: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f396: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70f39b: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 70f39e: cmp ebx, eax
        if (R.cLE) { pc = 0x70f400; continue; } // 70f3a0: jle 0x70f400
        pc = 0x70f3a2; continue;
      case 0x70f3a2:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f3a2: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f3a8: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f3ab: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70f3ad: mov edx, dword ptr [eax + 0x4792]
        if (R.zf) { pc = 0x70f3ba; continue; } // 70f3b3: je 0x70f3ba
        pc = 0x70f3b5; continue;
      case 0x70f3b5:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70f3b5: mov edx, dword ptr [edx + 0x20]
        pc = 0x70f3bd; continue; // 70f3b8: jmp 0x70f3bd
      case 0x70f3ba:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70f3ba: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70f3bd; continue;
      case 0x70f3bd:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70f3bd: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 70f3c0: test ebx, ebx
        if (R.zf) { pc = 0x70f400; continue; } // 70f3c2: je 0x70f400
        pc = 0x70f3c4; continue;
      case 0x70f3c4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f3c4: test cl, cl
        if (R.zf) { pc = 0x70f3d3; continue; } // 70f3c6: je 0x70f3d3
        pc = 0x70f3c8; continue;
      case 0x70f3c8:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70f3c8: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 70f3ce: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x70f3dc; continue; // 70f3d1: jmp 0x70f3dc
      case 0x70f3d3:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70f3d3: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70f3d9: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x70f3dc; continue;
      case 0x70f3dc:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 70f3dc: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 70f3df: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x70f400; continue; } // 70f3e3: jne 0x70f400
        pc = 0x70f3e5; continue;
      case 0x70f3e5:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f3e5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 70f3eb: push 0
        R.push(0xffffffff); // 70f3ed: push -1
        R.push(0xffffffff); // 70f3ef: push -1
        R.push(0x0); // 70f3f1: push 0
        R.push(0x0); // 70f3f3: push 0
        R.push((R.eax >>> 0)); // 70f3f5: push eax
        R.push(0x20f5); // 70f3f6: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f3fb: call 0x6d6f70
        pc = 0x70f400; continue;
      case 0x70f400:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f400: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f403: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f406: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f40c: push 0
        R.push(0xffffffff); // 70f40e: push -1
        R.push(0xffffffff); // 70f410: push -1
        R.push((R.edx >>> 0)); // 70f412: push edx
        R.push((R.ecx >>> 0)); // 70f413: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f414: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70f41a: push eax
        R.push(0x2109); // 70f41b: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f420: call 0x6d6f70
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 70f425: mov ebx, dword ptr [esp + 0x3c]
        pc = 0x70f429; continue;
      case 0x70f429:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f429: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f42c: mov cl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f42f: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f435: push 0
        R.push(0xffffffff); // 70f437: push -1
        R.push(0xffffffff); // 70f439: push -1
        R.push((R.edx >>> 0)); // 70f43b: push edx
        R.push((R.ecx >>> 0)); // 70f43c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f43d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70f443: push eax
        R.push((R.ebp >>> 0)); // 70f444: push ebp
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f445: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f44a: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f44e: cmp al, 6
        if (R.zf) { pc = 0x70f45e; continue; } // 70f450: je 0x70f45e
        pc = 0x70f452; continue;
      case 0x70f452:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70f452: cmp al, 3
        if (R.zf) { pc = 0x70f45e; continue; } // 70f454: je 0x70f45e
        pc = 0x70f456; continue;
      case 0x70f456:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f456: cmp al, 4
        if (R.zf) { pc = 0x70f45e; continue; } // 70f458: je 0x70f45e
        pc = 0x70f45a; continue;
      case 0x70f45a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70f45a: cmp al, 5
        if (!R.zf) { pc = 0x70f46c; continue; } // 70f45c: jne 0x70f46c
        pc = 0x70f45e; continue;
      case 0x70f45e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f45e: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f464: push 0
        R.push((R.edi >>> 0)); // 70f466: push edi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 70f467: call 0x6cda20
        pc = 0x70f46c; continue;
      case 0x70f46c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70f46c: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x70f604; continue; } // 70f471: je 0x70f604
        pc = 0x70f477; continue;
      case 0x70f477:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f477: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f47d: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f47f: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70f485: mov byte ptr [esp + 0x40], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f489: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 70f48c: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 70f490: push eax
        R.push((R.edx >>> 0)); // 70f491: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 70f492: call 0x6ceb90
        R.ebp = ((R.eax >>> 0)) | 0; // 70f497: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 70f499: test ebp, ebp
        if (!R.zf) { pc = 0x70f4b5; continue; } // 70f49b: jne 0x70f4b5
        pc = 0x70f49d; continue;
      case 0x70f49d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f49d: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f4a0: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 70f4a6: push ebp
        R.push(0xffffffff); // 70f4a7: push -1
        R.push(0xffffffff); // 70f4a9: push -1
        R.push((R.ecx >>> 0)); // 70f4ab: push ecx
        R.push(0xffffffff); // 70f4ac: push -1
        R.push((R.eax >>> 0)); // 70f4ae: push eax
        R.push((R.ebx >>> 0)); // 70f4af: push ebx
        pc = 0x70f5f9; continue; // 70f4b0: jmp 0x70f5f9
      case 0x70f4b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f4b5: mov al, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f4b9: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70f4bc: push 0
        R.push(0xffffffff); // 70f4be: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 70f4c0: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f4c2: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70f4c8: push -1
        R.push((R.edx >>> 0)); // 70f4ca: push edx
        if (!R.zf) { pc = 0x70f4d9; continue; } // 70f4cb: jne 0x70f4d9
        pc = 0x70f4cd; continue;
      case 0x70f4cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f4cd: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 70f4d0: push ecx
        R.push((R.eax >>> 0)); // 70f4d1: push eax
        R.push(0x21e2); // 70f4d2: push 0x21e2
        pc = 0x70f4dd; continue; // 70f4d7: jmp 0x70f4dd
      case 0x70f4d9:
        R.push(0xffffffff); // 70f4d9: push -1
        R.push((R.eax >>> 0)); // 70f4db: push eax
        R.push((R.ebx >>> 0)); // 70f4dc: push ebx
        pc = 0x70f4dd; continue;
      case 0x70f4dd:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f4dd: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f4e3: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 70f4e8: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x70f604; continue; } // 70f4ed: jne 0x70f604
        pc = 0x70f4f3; continue;
      case 0x70f4f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f4f3: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f4f7: test al, al
        if (!R.zf) { pc = 0x70f604; continue; } // 70f4f9: jne 0x70f604
        pc = 0x70f4ff; continue;
      case 0x70f4ff:
        R.sub(R.m.u8(((R.esp + 0x14) | 0) >>> 0), 0x7, 8); // 70f4ff: cmp byte ptr [esp + 0x14], 7
        if (!R.zf) { pc = 0x70f57f; continue; } // 70f504: jne 0x70f57f
        pc = 0x70f506; continue;
      case 0x70f506:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f506: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 70f509: cmp dl, 1
        if (!R.zf) { pc = 0x70f518; continue; } // 70f50c: jne 0x70f518
        pc = 0x70f50e; continue;
      case 0x70f50e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f50e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f514: cmp al, 4
        if (R.cL) { pc = 0x70f52e; continue; } // 70f516: jl 0x70f52e
        pc = 0x70f518; continue;
      case 0x70f518:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70f518: test dl, dl
        if (!R.zf) { pc = 0x70f604; continue; } // 70f51a: jne 0x70f604
        pc = 0x70f520; continue;
      case 0x70f520:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f520: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 70f526: cmp al, 7
        if (R.cLE) { pc = 0x70f604; continue; } // 70f528: jle 0x70f604
        pc = 0x70f52e; continue;
      case 0x70f52e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f52e: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70f534: test dl, dl
        if (!R.zf) { pc = 0x70f550; continue; } // 70f536: jne 0x70f550
        pc = 0x70f538; continue;
      case 0x70f538:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70f538: cmp cl, 2
        if (R.cL) { pc = 0x70f566; continue; } // 70f53b: jl 0x70f566
        pc = 0x70f53d; continue;
      case 0x70f53d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70f53d: cmp cl, 6
        if (!R.cLE) { pc = 0x70f566; continue; } // 70f540: jg 0x70f566
        pc = 0x70f542; continue;
      case 0x70f542:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70f542: cmp al, 0xa
        if (R.cL) { pc = 0x70f566; continue; } // 70f544: jl 0x70f566
        pc = 0x70f546; continue;
      case 0x70f546:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70f546: cmp al, 0xb
        if (R.cLE) { pc = 0x70f604; continue; } // 70f548: jle 0x70f604
        pc = 0x70f54e; continue;
      case 0x70f54e:
        pc = 0x70f566; continue; // 70f54e: jmp 0x70f566
      case 0x70f550:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70f550: cmp cl, 2
        if (R.cL) { pc = 0x70f566; continue; } // 70f553: jl 0x70f566
        pc = 0x70f555; continue;
      case 0x70f555:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70f555: cmp cl, 6
        if (!R.cLE) { pc = 0x70f566; continue; } // 70f558: jg 0x70f566
        pc = 0x70f55a; continue;
      case 0x70f55a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f55a: test al, al
        if (R.cL) { pc = 0x70f566; continue; } // 70f55c: jl 0x70f566
        pc = 0x70f55e; continue;
      case 0x70f55e:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70f55e: cmp al, 1
        if (R.cLE) { pc = 0x70f604; continue; } // 70f560: jle 0x70f604
        pc = 0x70f566; continue;
      case 0x70f566:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f566: mov cl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f569: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f56f: push 0
        R.push(0xffffffff); // 70f571: push -1
        R.push(0xffffffff); // 70f573: push -1
        R.push((R.edx >>> 0)); // 70f575: push edx
        R.push((R.ecx >>> 0)); // 70f576: push ecx
        R.push((R.eax >>> 0)); // 70f577: push eax
        R.push(0x21e1); // 70f578: push 0x21e1
        pc = 0x70f5f9; continue; // 70f57d: jmp 0x70f5f9
      case 0x70f57f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f57f: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f585: cmp al, 2
        if (R.cL) { pc = 0x70f58d; continue; } // 70f587: jl 0x70f58d
        pc = 0x70f589; continue;
      case 0x70f589:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f589: cmp al, 6
        if (R.cLE) { pc = 0x70f5c4; continue; } // 70f58b: jle 0x70f5c4
        pc = 0x70f58d; continue;
      case 0x70f58d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f58d: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 70f590: cmp cl, 1
        if (!R.zf) { pc = 0x70f59e; continue; } // 70f593: jne 0x70f59e
        pc = 0x70f595; continue;
      case 0x70f595:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 70f595: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x70f5ab; continue; } // 70f59c: jl 0x70f5ab
        pc = 0x70f59e; continue;
      case 0x70f59e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f59e: test cl, cl
        if (!R.zf) { pc = 0x70f5c4; continue; } // 70f5a0: jne 0x70f5c4
        pc = 0x70f5a2; continue;
      case 0x70f5a2:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 70f5a2: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x70f5c4; continue; } // 70f5a9: jle 0x70f5c4
        pc = 0x70f5ab; continue;
      case 0x70f5ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f5ab: mov dl, byte ptr [ebp + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f5ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f5b4: push 0
        R.push(0xffffffff); // 70f5b6: push -1
        R.push(0xffffffff); // 70f5b8: push -1
        R.push((R.ecx >>> 0)); // 70f5ba: push ecx
        R.push((R.edx >>> 0)); // 70f5bb: push edx
        R.push((R.eax >>> 0)); // 70f5bc: push eax
        R.push(0x21df); // 70f5bd: push 0x21df
        pc = 0x70f5f9; continue; // 70f5c2: jmp 0x70f5f9
      case 0x70f5c4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f5c4: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 70f5c7: cmp cl, 1
        if (!R.zf) { pc = 0x70f5d5; continue; } // 70f5ca: jne 0x70f5d5
        pc = 0x70f5cc; continue;
      case 0x70f5cc:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x4, 8); // 70f5cc: cmp byte ptr [esi + 0x103], 4
        if (R.cL) { pc = 0x70f5e2; continue; } // 70f5d3: jl 0x70f5e2
        pc = 0x70f5d5; continue;
      case 0x70f5d5:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f5d5: test cl, cl
        if (!R.zf) { pc = 0x70f604; continue; } // 70f5d7: jne 0x70f604
        pc = 0x70f5d9; continue;
      case 0x70f5d9:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x7, 8); // 70f5d9: cmp byte ptr [esi + 0x103], 7
        if (R.cLE) { pc = 0x70f604; continue; } // 70f5e0: jle 0x70f604
        pc = 0x70f5e2; continue;
      case 0x70f5e2:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f5e2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f5e8: push 0
        R.push(0xffffffff); // 70f5ea: push -1
        R.push(0xffffffff); // 70f5ec: push -1
        R.push((R.ecx >>> 0)); // 70f5ee: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f5ef: mov cl, byte ptr [ebp + 0x2e]
        R.push((R.ecx >>> 0)); // 70f5f2: push ecx
        R.push((R.eax >>> 0)); // 70f5f3: push eax
        R.push(0x21e0); // 70f5f4: push 0x21e0
        pc = 0x70f5f9; continue;
      case 0x70f5f9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f5f9: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f5ff: call 0x6d6f70
        pc = 0x70f604; continue;
      case 0x70f604:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70f604: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f608: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70f60e: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 70f60f: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f614: test al, al
        if (!R.zf) { pc = 0x70f783; continue; } // 70f616: jne 0x70f783
        pc = 0x70f61c; continue;
      case 0x70f61c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f61c: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f620: test al, al
        if (R.zf) { pc = 0x70f6a8; continue; } // 70f622: je 0x70f6a8
        pc = 0x70f628; continue;
      case 0x70f628:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f628: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f62b: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f62e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f634: push 0
        R.push(0xffffffff); // 70f636: push -1
        R.push(0xffffffff); // 70f638: push -1
        R.push((R.ecx >>> 0)); // 70f63a: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f63b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70f641: push edx
        R.push((R.eax >>> 0)); // 70f642: push eax
        R.push(0x20dd); // 70f643: push 0x20dd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f648: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f64d: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f651: cmp al, 4
        if (R.zf) { pc = 0x70f659; continue; } // 70f653: je 0x70f659
        pc = 0x70f655; continue;
      case 0x70f655:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70f655: cmp al, 5
        if (!R.zf) { pc = 0x70f661; continue; } // 70f657: jne 0x70f661
        pc = 0x70f659; continue;
      case 0x70f659:
        R.m.w8(((R.edi + 0x16) | 0) >>> 0, 0x1); // 70f659: mov byte ptr [edi + 0x16], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f65d: mov al, byte ptr [esp + 0x14]
        pc = 0x70f661; continue;
      case 0x70f661:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f661: cmp al, 6
        if (R.zf) { pc = 0x70f67c; continue; } // 70f663: je 0x70f67c
        pc = 0x70f665; continue;
      case 0x70f665:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70f665: cmp al, 3
        if (R.zf) { pc = 0x70f67c; continue; } // 70f667: je 0x70f67c
        pc = 0x70f669; continue;
      case 0x70f669:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f669: cmp al, 4
        if (R.zf) { pc = 0x70f67c; continue; } // 70f66b: je 0x70f67c
        pc = 0x70f66d; continue;
      case 0x70f66d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70f66d: cmp al, 5
        if (R.zf) { pc = 0x70f67c; continue; } // 70f66f: je 0x70f67c
        pc = 0x70f671; continue;
      case 0x70f671:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70f671: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x70f769; continue; } // 70f676: jne 0x70f769
        pc = 0x70f67c; continue;
      case 0x70f67c:
        R.push(0x2); // 70f67c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f67e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f683: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f686: test eax, eax
        if (!R.zf) { pc = 0x70f769; continue; } // 70f688: jne 0x70f769
        pc = 0x70f68e; continue;
      case 0x70f68e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f68e: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f691: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f697: test cl, cl
        R.push(0x0); // 70f699: push 0
        R.push(0xffffffff); // 70f69b: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70f69d: sete cl
        R.push(0xffffffff); // 70f6a0: push -1
        R.push((R.ecx >>> 0)); // 70f6a2: push ecx
        pc = 0x70f756; continue; // 70f6a3: jmp 0x70f756
      case 0x70f6a8:
        R.push(0x9); // 70f6a8: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f6aa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f6af: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f6b2: test eax, eax
        if (!R.zf) { pc = 0x70f769; continue; } // 70f6b4: jne 0x70f769
        pc = 0x70f6ba; continue;
      case 0x70f6ba:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f6ba: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f6bd: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70f6c3: test dl, dl
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f6c5: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 70f6cb: push 0
        R.push(0xffffffff); // 70f6cd: push -1
        R.push(0xffffffff); // 70f6cf: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70f6d1: sete dl
        R.push((R.edx >>> 0)); // 70f6d4: push edx
        R.push(0xffffffff); // 70f6d5: push -1
        R.push((R.eax >>> 0)); // 70f6d7: push eax
        R.push(0x20df); // 70f6d8: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f6dd: call 0x6d6f70
        R.push(0x3); // 70f6e2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f6e4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f6e9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f6ec: test eax, eax
        if (!R.zf) { pc = 0x70f718; continue; } // 70f6ee: jne 0x70f718
        pc = 0x70f6f0; continue;
      case 0x70f6f0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f6f0: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f6f3: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f6f9: test cl, cl
        R.push(0x0); // 70f6fb: push 0
        R.push(0xffffffff); // 70f6fd: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70f6ff: sete cl
        R.push(0xffffffff); // 70f702: push -1
        R.push((R.ecx >>> 0)); // 70f704: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f705: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70f70b: push -1
        R.push((R.eax >>> 0)); // 70f70d: push eax
        R.push(0x20e0); // 70f70e: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f713: call 0x6d6f70
        pc = 0x70f718; continue;
      case 0x70f718:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f718: mov al, byte ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f71c: cmp al, 6
        if (R.zf) { pc = 0x70f733; continue; } // 70f71e: je 0x70f733
        pc = 0x70f720; continue;
      case 0x70f720:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70f720: cmp al, 3
        if (R.zf) { pc = 0x70f733; continue; } // 70f722: je 0x70f733
        pc = 0x70f724; continue;
      case 0x70f724:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70f724: cmp al, 4
        if (R.zf) { pc = 0x70f733; continue; } // 70f726: je 0x70f733
        pc = 0x70f728; continue;
      case 0x70f728:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70f728: cmp al, 5
        if (R.zf) { pc = 0x70f733; continue; } // 70f72a: je 0x70f733
        pc = 0x70f72c; continue;
      case 0x70f72c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70f72c: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x70f769; continue; } // 70f731: jne 0x70f769
        pc = 0x70f733; continue;
      case 0x70f733:
        R.push(0x2); // 70f733: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f735: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f73a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f73d: test eax, eax
        if (!R.zf) { pc = 0x70f769; continue; } // 70f73f: jne 0x70f769
        pc = 0x70f741; continue;
      case 0x70f741:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f741: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f744: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70f74a: test cl, cl
        R.push(0x0); // 70f74c: push 0
        R.push(0xffffffff); // 70f74e: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70f750: sete dl
        R.push(0xffffffff); // 70f753: push -1
        R.push((R.edx >>> 0)); // 70f755: push edx
        pc = 0x70f756; continue;
      case 0x70f756:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70f756: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70f75c: push -1
        R.push((R.eax >>> 0)); // 70f75e: push eax
        R.push(0x20d9); // 70f75f: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70f764: call 0x6d6f70
        pc = 0x70f769; continue;
      case 0x70f769:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 70f769: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f76d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 70f773: push eax
        R.push((R.edi >>> 0)); // 70f774: push edi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70f775: call 0x6bb8d0
        R.push(0x0); // 70f77a: push 0
        R.ecx = ((R.edi >>> 0)) | 0; // 70f77c: mov ecx, edi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 70f77e: call 0x716e10
        pc = 0x70f783; continue;
      case 0x70f783:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffe7, 16)); // 70f783: add word ptr [edi + 0x35], -0x19
        R.edi = (R.pop()) | 0; // 70f788: pop edi
        R.esi = (R.pop()) | 0; // 70f789: pop esi
        R.ebp = (R.pop()) | 0; // 70f78a: pop ebp
        R.ebx = (R.pop()) | 0; // 70f78b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 70f78c: add esp, 0x28
        return R.ret(1); // 70f78f: ret 4
      case 0x70f792:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f792: cmp al, 2
        if (R.cL) { pc = 0x70f7a8; continue; } // 70f794: jl 0x70f7a8
        pc = 0x70f796; continue;
      case 0x70f796:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f796: cmp al, 6
        if (!R.cLE) { pc = 0x70f7a8; continue; } // 70f798: jg 0x70f7a8
        pc = 0x70f79a; continue;
      case 0x70f79a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f79a: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f7a0: test al, al
        if (R.cL) { pc = 0x70f7a8; continue; } // 70f7a2: jl 0x70f7a8
        pc = 0x70f7a4; continue;
      case 0x70f7a4:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70f7a4: cmp al, 1
        if (R.cLE) { pc = 0x70f7b0; continue; } // 70f7a6: jle 0x70f7b0
        pc = 0x70f7a8; continue;
      case 0x70f7a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f7a8: mov al, byte ptr [esp + 0x2c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f7ac: test al, al
        if (R.zf) { pc = 0x70f7b8; continue; } // 70f7ae: je 0x70f7b8
        pc = 0x70f7b0; continue;
      case 0x70f7b0:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x1); // 70f7b0: mov dword ptr [esp + 0x30], 1
        pc = 0x70f7b8; continue;
      case 0x70f7b8:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 70f7b8: movsx cx, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f7be: mov al, byte ptr [edi + 4]
        R.m.w16(((R.edi + 0x198) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 70f7c1: mov word ptr [edi + 0x198], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70f7c8: inc al
        R.push((R.edi >>> 0)); // 70f7ca: push edi
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70f7cb: mov byte ptr [edi + 4], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f7ce: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70f7d4: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x30, 8); // 70f7d9: test al, 0x30
        if (R.zf) { pc = 0x70f7fa; continue; } // 70f7db: je 0x70f7fa
        pc = 0x70f7dd; continue;
      case 0x70f7dd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f7dd: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 70f7e3: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70f7e4: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 70f7e9: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 70f7ee: test ax, ax
        if (R.zf) { pc = 0x70f7fa; continue; } // 70f7f1: je 0x70f7fa
        pc = 0x70f7f3; continue;
      case 0x70f7f3:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffc5, 16)); // 70f7f3: add word ptr [edi + 0x35], -0x3b
        pc = 0x70f7ff; continue; // 70f7f8: jmp 0x70f7ff
      case 0x70f7fa:
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0xffba, 16)); // 70f7fa: add word ptr [edi + 0x35], -0x46
        pc = 0x70f7ff; continue;
      case 0x70f7ff:
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 70f7ff: cmp bp, word ptr [esp + 0x20]
        if (!R.cLE) { pc = 0x70fff6; continue; } // 70f804: jg 0x70fff6
        pc = 0x70f80a; continue;
      case 0x70f80a:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70f80a: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f80e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70f814: push edx
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 70f815: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f81a: test al, al
        if (!R.zf) { pc = 0x70f838; continue; } // 70f81c: jne 0x70f838
        pc = 0x70f81e; continue;
      case 0x70f81e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f81e: mov al, byte ptr [esp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f822: test al, al
        if (!R.zf) { pc = 0x70f838; continue; } // 70f824: jne 0x70f838
        pc = 0x70f826; continue;
      case 0x70f826:
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 70f826: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 70f82a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f82b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f830: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 70f833: cmp eax, -0xa
        if (!R.cL) { pc = 0x70f85b; continue; } // 70f836: jge 0x70f85b
        pc = 0x70f838; continue;
      case 0x70f838:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f838: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70f83b: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f83d: mov al, byte ptr [edi + 0x102]
        if (!R.zf) { pc = 0x70f894; continue; } // 70f843: jne 0x70f894
        pc = 0x70f845; continue;
      case 0x70f845:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f845: cmp al, 2
        if (R.cL) { pc = 0x70f85b; continue; } // 70f847: jl 0x70f85b
        pc = 0x70f849; continue;
      case 0x70f849:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f849: cmp al, 6
        if (!R.cLE) { pc = 0x70f85b; continue; } // 70f84b: jg 0x70f85b
        pc = 0x70f84d; continue;
      case 0x70f84d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f84d: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70f853: cmp al, 0xa
        if (R.cL) { pc = 0x70f85b; continue; } // 70f855: jl 0x70f85b
        pc = 0x70f857; continue;
      case 0x70f857:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70f857: cmp al, 0xb
        if (R.cLE) { pc = 0x70f8aa; continue; } // 70f859: jle 0x70f8aa
        pc = 0x70f85b; continue;
      case 0x70f85b:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 70f85b: movsx eax, byte ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70f860: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 70f861: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x70fbd1; continue; } // 70f864: ja 0x70fbd1
        pc = 0x70f86a; continue;
      case 0x70f86a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70f86a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_7102f8_1u, 0x7102f8, 1, ((R.eax + 0x7102f8) | 0))) & 0xff) << 0)) | 0; // 70f86c: mov cl, byte ptr [eax + 0x7102f8]
        pc = [0x70f879, 0x70fb13, 0x70fb76, 0x70fb36, 0x70faf0, 0x70fb56, 0x70fbd1][R.ecx >>> 0]; continue; // 70f872: jmp dword ptr [ecx*4 + 0x7102dc]
      case 0x70f879:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 70f879: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 70f87d: mov ecx, edi
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 70f87f: sub edx, ebp
        R.push((R.edx >>> 0)); // 70f881: push edx
        R.call(0x70d430, { n: 1, thisEcx: true, calleeClean: true }); // 70f882: call 0x70d430
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f887: test eax, eax
        if (R.zf) { pc = 0x710260; continue; } // 70f889: je 0x710260
        pc = 0x70f88f; continue;
      case 0x70f88f:
        pc = 0x70fbd1; continue; // 70f88f: jmp 0x70fbd1
      case 0x70f894:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70f894: cmp al, 2
        if (R.cL) { pc = 0x70f85b; continue; } // 70f896: jl 0x70f85b
        pc = 0x70f898; continue;
      case 0x70f898:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70f898: cmp al, 6
        if (!R.cLE) { pc = 0x70f85b; continue; } // 70f89a: jg 0x70f85b
        pc = 0x70f89c; continue;
      case 0x70f89c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f89c: mov al, byte ptr [edi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70f8a2: test al, al
        if (R.cL) { pc = 0x70f85b; continue; } // 70f8a4: jl 0x70f85b
        pc = 0x70f8a6; continue;
      case 0x70f8a6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70f8a6: cmp al, 1
        if (!R.cLE) { pc = 0x70f85b; continue; } // 70f8a8: jg 0x70f85b
        pc = 0x70f8aa; continue;
      case 0x70f8aa:
        R.push(0x2); // 70f8aa: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70f8ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70f8b1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70f8b4: test eax, eax
        if (!R.zf) { pc = 0x70f85b; continue; } // 70f8b6: jne 0x70f85b
        pc = 0x70f8b8; continue;
      case 0x70f8b8:
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 70f8b8: movsx eax, byte ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70f8bd: dec eax
        R.sub((R.eax >>> 0), 0x2d, 32); // 70f8be: cmp eax, 0x2d
        if (!R.cBE) { pc = 0x70fa4b; continue; } // 70f8c1: ja 0x70fa4b
        pc = 0x70f8c7; continue;
      case 0x70f8c7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70f8c7: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_710358_1u, 0x710358, 1, ((R.eax + 0x710358) | 0))) & 0xff) << 0)) | 0; // 70f8c9: mov cl, byte ptr [eax + 0x710358]
        pc = [0x70f9cb, 0x70fa2b, 0x70f962, 0x70f9eb, 0x70f985, 0x70f9a8, 0x70f8f9, 0x70f91c, 0x70f93f, 0x70f8d6, 0x70fa0b, 0x70fa4b][R.ecx >>> 0]; continue; // 70f8cf: jmp dword ptr [ecx*4 + 0x710328]
      case 0x70f8d6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8d6: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8d9: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f8dc: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f8e2: push 0
        R.push((R.edx >>> 0)); // 70f8e4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8e5: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f8e8: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8e9: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f8ec: push edx
        R.push((R.ecx >>> 0)); // 70f8ed: push ecx
        R.push((R.eax >>> 0)); // 70f8ee: push eax
        R.push(0x1fea); // 70f8ef: push 0x1fea
        pc = 0x70fa69; continue; // 70f8f4: jmp 0x70fa69
      case 0x70f8f9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8f9: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f8fc: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f8ff: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f905: push 0
        R.push((R.edx >>> 0)); // 70f907: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f908: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f90b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f90c: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f90f: push edx
        R.push((R.ecx >>> 0)); // 70f910: push ecx
        R.push((R.eax >>> 0)); // 70f911: push eax
        R.push(0x1feb); // 70f912: push 0x1feb
        pc = 0x70fa69; continue; // 70f917: jmp 0x70fa69
      case 0x70f91c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f91c: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f91f: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f922: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f928: push 0
        R.push((R.edx >>> 0)); // 70f92a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f92b: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f92e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f92f: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f932: push edx
        R.push((R.ecx >>> 0)); // 70f933: push ecx
        R.push((R.eax >>> 0)); // 70f934: push eax
        R.push(0x1fec); // 70f935: push 0x1fec
        pc = 0x70fa69; continue; // 70f93a: jmp 0x70fa69
      case 0x70f93f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f93f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f942: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f945: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f94b: push 0
        R.push((R.edx >>> 0)); // 70f94d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f94e: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f951: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f952: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f955: push edx
        R.push((R.ecx >>> 0)); // 70f956: push ecx
        R.push((R.eax >>> 0)); // 70f957: push eax
        R.push(0x1fed); // 70f958: push 0x1fed
        pc = 0x70fa69; continue; // 70f95d: jmp 0x70fa69
      case 0x70f962:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f962: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f965: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f968: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f96e: push 0
        R.push((R.edx >>> 0)); // 70f970: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f971: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f974: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f975: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f978: push edx
        R.push((R.ecx >>> 0)); // 70f979: push ecx
        R.push((R.eax >>> 0)); // 70f97a: push eax
        R.push(0x1fee); // 70f97b: push 0x1fee
        pc = 0x70fa69; continue; // 70f980: jmp 0x70fa69
      case 0x70f985:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f985: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f988: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f98b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f991: push 0
        R.push((R.edx >>> 0)); // 70f993: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f994: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f997: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f998: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f99b: push edx
        R.push((R.ecx >>> 0)); // 70f99c: push ecx
        R.push((R.eax >>> 0)); // 70f99d: push eax
        R.push(0x1ff2); // 70f99e: push 0x1ff2
        pc = 0x70fa69; continue; // 70f9a3: jmp 0x70fa69
      case 0x70f9a8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9a8: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9ab: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f9ae: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f9b4: push 0
        R.push((R.edx >>> 0)); // 70f9b6: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9b7: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f9ba: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9bb: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f9be: push edx
        R.push((R.ecx >>> 0)); // 70f9bf: push ecx
        R.push((R.eax >>> 0)); // 70f9c0: push eax
        R.push(0x1fef); // 70f9c1: push 0x1fef
        pc = 0x70fa69; continue; // 70f9c6: jmp 0x70fa69
      case 0x70f9cb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9cb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9ce: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f9d1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f9d7: push 0
        R.push((R.edx >>> 0)); // 70f9d9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9da: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f9dd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9de: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70f9e1: push edx
        R.push((R.ecx >>> 0)); // 70f9e2: push ecx
        R.push((R.eax >>> 0)); // 70f9e3: push eax
        R.push(0x1ff1); // 70f9e4: push 0x1ff1
        pc = 0x70fa69; continue; // 70f9e9: jmp 0x70fa69
      case 0x70f9eb:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9eb: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9ee: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70f9f1: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70f9f7: push 0
        R.push((R.edx >>> 0)); // 70f9f9: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9fa: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70f9fd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70f9fe: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70fa01: push edx
        R.push((R.ecx >>> 0)); // 70fa02: push ecx
        R.push((R.eax >>> 0)); // 70fa03: push eax
        R.push(0x1ff0); // 70fa04: push 0x1ff0
        pc = 0x70fa69; continue; // 70fa09: jmp 0x70fa69
      case 0x70fa0b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa0b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa0e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fa11: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fa17: push 0
        R.push((R.edx >>> 0)); // 70fa19: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa1a: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70fa1d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa1e: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70fa21: push edx
        R.push((R.ecx >>> 0)); // 70fa22: push ecx
        R.push((R.eax >>> 0)); // 70fa23: push eax
        R.push(0x1ff3); // 70fa24: push 0x1ff3
        pc = 0x70fa69; continue; // 70fa29: jmp 0x70fa69
      case 0x70fa2b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa2b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa2e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fa31: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fa37: push 0
        R.push((R.edx >>> 0)); // 70fa39: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa3a: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70fa3d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa3e: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70fa41: push edx
        R.push((R.ecx >>> 0)); // 70fa42: push ecx
        R.push((R.eax >>> 0)); // 70fa43: push eax
        R.push(0x1ff4); // 70fa44: push 0x1ff4
        pc = 0x70fa69; continue; // 70fa49: jmp 0x70fa69
      case 0x70fa4b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa4b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa4e: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fa51: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fa57: push 0
        R.push((R.edx >>> 0)); // 70fa59: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa5a: mov dl, byte ptr [edi + 0x27]
        R.push((R.ecx >>> 0)); // 70fa5d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa5e: mov cl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 70fa61: push edx
        R.push((R.ecx >>> 0)); // 70fa62: push ecx
        R.push((R.eax >>> 0)); // 70fa63: push eax
        R.push(0x1fe9); // 70fa64: push 0x1fe9
        pc = 0x70fa69; continue;
      case 0x70fa69:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70fa69: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70fa6f: call 0x6d6f70
        R.push(0x32); // 70fa74: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fa76: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70fa7b: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 70fa7e: cmp eax, 0xa
        if (!R.cBE) { pc = 0x70face; continue; } // 70fa81: ja 0x70face
        pc = 0x70fa83; continue;
      case 0x70fa83:
        pc = [0x70fa8a, 0x70faac, 0x70fa8a, 0x70face, 0x70fa8a, 0x70face, 0x70fa8a, 0x70face, 0x70fa8a, 0x70face, 0x70fa8a][R.eax >>> 0]; continue; // 70fa83: jmp dword ptr [eax*4 + 0x710388]
      case 0x70fa8a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fa8a: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fa8d: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70fa93: test dl, dl
        R.push(0x0); // 70fa95: push 0
        R.push(0xffffffff); // 70fa97: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70fa99: sete dl
        R.push(0xffffffff); // 70fa9c: push -1
        R.push((R.edx >>> 0)); // 70fa9e: push edx
        R.push(0xffffffff); // 70fa9f: push -1
        R.push((R.eax >>> 0)); // 70faa1: push eax
        R.push(0x20eb); // 70faa2: push 0x20eb
        pc = 0x70fbc6; continue; // 70faa7: jmp 0x70fbc6
      case 0x70faac:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70faac: mov bl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70faaf: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70fab5: test bl, bl
        R.push(0x0); // 70fab7: push 0
        R.push(0xffffffff); // 70fab9: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70fabb: sete cl
        R.push(0xffffffff); // 70fabe: push -1
        R.push((R.ecx >>> 0)); // 70fac0: push ecx
        R.push(0xffffffff); // 70fac1: push -1
        R.push((R.eax >>> 0)); // 70fac3: push eax
        R.push(0x20ea); // 70fac4: push 0x20ea
        pc = 0x70fbc6; continue; // 70fac9: jmp 0x70fbc6
      case 0x70face:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70face: mov dl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fad1: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70fad7: test dl, dl
        R.push(0x0); // 70fad9: push 0
        R.push(0xffffffff); // 70fadb: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70fadd: sete dl
        R.push(0xffffffff); // 70fae0: push -1
        R.push((R.edx >>> 0)); // 70fae2: push edx
        R.push(0xffffffff); // 70fae3: push -1
        R.push((R.eax >>> 0)); // 70fae5: push eax
        R.push(0x20e8); // 70fae6: push 0x20e8
        pc = 0x70fbc6; continue; // 70faeb: jmp 0x70fbc6
      case 0x70faf0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70faf0: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70faf3: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70faf6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fafc: push 0
        R.push((R.ecx >>> 0)); // 70fafe: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70faff: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70fb02: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb03: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fb06: push ecx
        R.push((R.edx >>> 0)); // 70fb07: push edx
        R.push((R.eax >>> 0)); // 70fb08: push eax
        R.push(0x1f61); // 70fb09: push 0x1f61
        pc = 0x70fbc6; continue; // 70fb0e: jmp 0x70fbc6
      case 0x70fb13:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb13: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb16: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fb19: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fb1f: push 0
        R.push((R.ecx >>> 0)); // 70fb21: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb22: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70fb25: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb26: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fb29: push ecx
        R.push((R.edx >>> 0)); // 70fb2a: push edx
        R.push((R.eax >>> 0)); // 70fb2b: push eax
        R.push(0x1f62); // 70fb2c: push 0x1f62
        pc = 0x70fbc6; continue; // 70fb31: jmp 0x70fbc6
      case 0x70fb36:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb36: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb39: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fb3c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fb42: push 0
        R.push((R.ecx >>> 0)); // 70fb44: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb45: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70fb48: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb49: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fb4c: push ecx
        R.push((R.edx >>> 0)); // 70fb4d: push edx
        R.push((R.eax >>> 0)); // 70fb4e: push eax
        R.push(0x2150); // 70fb4f: push 0x2150
        pc = 0x70fbc6; continue; // 70fb54: jmp 0x70fbc6
      case 0x70fb56:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb56: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb59: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fb5c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fb62: push 0
        R.push((R.ecx >>> 0)); // 70fb64: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb65: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70fb68: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb69: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fb6c: push ecx
        R.push((R.edx >>> 0)); // 70fb6d: push edx
        R.push((R.eax >>> 0)); // 70fb6e: push eax
        R.push(0x1f64); // 70fb6f: push 0x1f64
        pc = 0x70fbc6; continue; // 70fb74: jmp 0x70fbc6
      case 0x70fb76:
        R.push(0x6); // 70fb76: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fb78: call 0x90cfc0
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 70fb7d: mov dword ptr [esp + 0x40], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb81: mov cl, byte ptr [esi + 0x27]
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 70fb84: fild dword ptr [esp + 0x40]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb88: mov dl, byte ptr [esi + 0x2e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70fb8b: add esp, 4
        R.st[0] = R.st[0] + R.f32(((R.edi + 0xad) | 0)); // 70fb8e: fadd dword ptr [edi + 0xad]
        R.push(0x0); // 70fb94: push 0
        R.push((R.ecx >>> 0)); // 70fb96: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fb97: mov cl, byte ptr [edi + 0x27]
        R.push((R.edx >>> 0)); // 70fb9a: push edx
        R.st[0] = R.st[0] + 3.0; // 70fb9b: fadd dword ptr [0x969584]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fba1: mov dl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fba4: push ecx
        R.push((R.edx >>> 0)); // 70fba5: push edx
        R.fcom(R.st[0], R.f32(((R.esi + 0xad) | 0))); R.fpop(); // 70fba6: fcomp dword ptr [esi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70fbac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 70fbae: test ah, 1
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fbb1: mov eax, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 70fbb7: push eax
        if (R.zf) { pc = 0x70fbc1; continue; } // 70fbb8: je 0x70fbc1
        pc = 0x70fbba; continue;
      case 0x70fbba:
        R.push(0x2164); // 70fbba: push 0x2164
        pc = 0x70fbc6; continue; // 70fbbf: jmp 0x70fbc6
      case 0x70fbc1:
        R.push(0x1f5d); // 70fbc1: push 0x1f5d
        pc = 0x70fbc6; continue;
      case 0x70fbc6:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70fbc6: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70fbcc: call 0x6d6f70
        pc = 0x70fbd1; continue;
      case 0x70fbd1:
        R.ecx = ((R.edi >>> 0)) | 0; // 70fbd1: mov ecx, edi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 70fbd3: call 0x6f0630
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 70fbd8: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 70fbdc: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), 0xffffff38, 32)) | 0; // 70fbde: add eax, 0xffffff38
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 70fbe3: cmp ax, 0xc8
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 70fbe7: mov word ptr [edi + 0x19c], ax
        if (R.cLE) { pc = 0x70fbfb; continue; } // 70fbee: jle 0x70fbfb
        pc = 0x70fbf0; continue;
      case 0x70fbf0:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xc8); // 70fbf0: mov word ptr [edi + 0x19c], 0xc8
        pc = 0x70fc0a; continue; // 70fbf9: jmp 0x70fc0a
      case 0x70fbfb:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 70fbfb: cmp ax, 0xff38
        if (!R.cL) { pc = 0x70fc0a; continue; } // 70fbff: jge 0x70fc0a
        pc = 0x70fc01; continue;
      case 0x70fc01:
        R.m.w16(((R.edi + 0x19c) | 0) >>> 0, 0xff38); // 70fc01: mov word ptr [edi + 0x19c], 0xff38
        pc = 0x70fc0a; continue;
      case 0x70fc0a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc0a: mov cl, byte ptr [esp + 0x18]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 70fc0e: mov byte ptr [esp + 0x3c], 0
        R.sub(((R.ecx >>> 0) & 0xff), 0x13, 8); // 70fc13: cmp cl, 0x13
        R.eax = (0x64) | 0; // 70fc16: mov eax, 0x64
        if (R.zf) { pc = 0x70fc2e; continue; } // 70fc1b: je 0x70fc2e
        pc = 0x70fc1d; continue;
      case 0x70fc1d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x21, 8); // 70fc1d: cmp cl, 0x21
        if (R.zf) { pc = 0x70fc27; continue; } // 70fc20: je 0x70fc27
        pc = 0x70fc22; continue;
      case 0x70fc22:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2d, 8); // 70fc22: cmp cl, 0x2d
        if (!R.zf) { pc = 0x70fc33; continue; } // 70fc25: jne 0x70fc33
        pc = 0x70fc27; continue;
      case 0x70fc27:
        R.eax = (0xfa) | 0; // 70fc27: mov eax, 0xfa
        pc = 0x70fc33; continue; // 70fc2c: jmp 0x70fc33
      case 0x70fc2e:
        R.eax = (0x190) | 0; // 70fc2e: mov eax, 0x190
        pc = 0x70fc33; continue;
      case 0x70fc33:
        R.sub(R.m.u16(((R.edi + 0x19c) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 70fc33: cmp word ptr [edi + 0x19c], ax
        if (!R.cL) { pc = 0x70fcfb; continue; } // 70fc3a: jge 0x70fcfb
        pc = 0x70fc40; continue;
      case 0x70fc40:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fc40: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc46: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70fc4c: cmp al, 4
        if (R.zf) { pc = 0x70fcfb; continue; } // 70fc4e: je 0x70fcfb
        pc = 0x70fc54; continue;
      case 0x70fc54:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70fc54: cmp al, 0xff
        if (R.zf) { pc = 0x70fcfb; continue; } // 70fc56: je 0x70fcfb
        pc = 0x70fc5c; continue;
      case 0x70fc5c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc5c: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 70fc5f: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fc61: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc63: mov al, byte ptr [esi + 0x103]
        R.push(0x1); // 70fc69: push 1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70fc6b: sete dl
        R.push(0x0); // 70fc6e: push 0
        R.push((R.edx >>> 0)); // 70fc70: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc71: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 70fc77: push 1
        R.push((R.eax >>> 0)); // 70fc79: push eax
        R.push((R.edx >>> 0)); // 70fc7a: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70fc7b: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fc80: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc86: mov cl, byte ptr [eax + 0x8eb2]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70fc8c: test cl, cl
        if (!R.zf) { pc = 0x70fce3; continue; } // 70fc8e: jne 0x70fce3
        pc = 0x70fc90; continue;
      case 0x70fc90:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc90: mov cl, byte ptr [edi + 0x10d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x10c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fc96: mov bl, byte ptr [edi + 0x10c]
        R.push(0xa); // 70fc9c: push 0xa
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70fc9e: mov byte ptr [esp + 0x40], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fca2: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 70fca7: movsx edx, byte ptr [esp + 0x40]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70fcac: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70fcae: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 70fcb0: setg cl
        R.ebp = (0x3) | 0; // 70fcb3: mov ebp, 3
        R.push(0xa); // 70fcb8: push 0xa
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 70fcba: sub ebp, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fcbc: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70fcc1: movsx edx, bl
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70fcc4: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70fcc6: cmp edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 70fcc8: setg cl
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 70fccb: sub ebp, ecx
        R.push((R.ebp >>> 0)); // 70fccd: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fcce: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 70fcd3: add esp, 0xc
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70fcd6: mov byte ptr [edi + 0x2b], al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 70fcd9: mov byte ptr [esp + 0x3c], 1
        pc = 0x70ff38; continue; // 70fcde: jmp 0x70ff38
      case 0x70fce3:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 70fce3: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70fce7: test eax, eax
        if (R.zf) { pc = 0x70ff38; continue; } // 70fce9: je 0x70ff38
        pc = 0x70fcef; continue;
      case 0x70fcef:
        R.ecx = ((R.esi >>> 0)) | 0; // 70fcef: mov ecx, esi
        R.call(0x716c90, { n: 0, thisEcx: true, calleeClean: false }); // 70fcf1: call 0x716c90
        pc = 0x70ff38; continue; // 70fcf6: jmp 0x70ff38
      case 0x70fcfb:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fcfb: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd01: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70fd07: cmp al, 4
        if (!R.cL) { pc = 0x70fd16; continue; } // 70fd09: jge 0x70fd16
        pc = 0x70fd0b; continue;
      case 0x70fd0b:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 70fd0b: cmp al, 0xff
        if (R.cLE) { pc = 0x70fd16; continue; } // 70fd0d: jle 0x70fd16
        pc = 0x70fd0f; continue;
      case 0x70fd0f:
        R.m.w8(((R.ecx + 0x8ea9) | 0) >>> 0, 0x0); // 70fd0f: mov byte ptr [ecx + 0x8ea9], 0
        pc = 0x70fd16; continue;
      case 0x70fd16:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd16: mov al, byte ptr [edi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fd19: test al, al
        if (!R.zf) { pc = 0x70fd5c; continue; } // 70fd1b: jne 0x70fd5c
        pc = 0x70fd1d; continue;
      case 0x70fd1d:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fd1d: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 70fd23: cmp byte ptr [edx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x70fd5c; continue; } // 70fd2a: je 0x70fd5c
        pc = 0x70fd2c; continue;
      case 0x70fd2c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd2c: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 70fd32: cmp cl, 9
        if (!R.cL) { pc = 0x70fd4a; continue; } // 70fd35: jge 0x70fd4a
        pc = 0x70fd37; continue;
      case 0x70fd37:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70fd37: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 70fd3a: add eax, 3
        R.push((R.eax >>> 0)); // 70fd3d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd3e: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 70fd44: push 4
        R.push((R.ecx >>> 0)); // 70fd46: push ecx
        R.push((R.eax >>> 0)); // 70fd47: push eax
        pc = 0x70fd7c; continue; // 70fd48: jmp 0x70fd7c
      case 0x70fd4a:
        R.eax = (0xb) | 0; // 70fd4a: mov eax, 0xb
        R.push((R.eax >>> 0)); // 70fd4f: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd50: mov al, byte ptr [esi + 0x102]
        R.push(0x4); // 70fd56: push 4
        R.push((R.ecx >>> 0)); // 70fd58: push ecx
        R.push((R.eax >>> 0)); // 70fd59: push eax
        pc = 0x70fd7c; continue; // 70fd5a: jmp 0x70fd7c
      case 0x70fd5c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd5c: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 70fd62: cmp cl, 3
        if (R.cLE) { pc = 0x70fd6f; continue; } // 70fd65: jle 0x70fd6f
        pc = 0x70fd67; continue;
      case 0x70fd67:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70fd67: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 70fd6a: sub eax, 3
        pc = 0x70fd71; continue; // 70fd6d: jmp 0x70fd71
      case 0x70fd6f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70fd6f: xor eax, eax
        pc = 0x70fd71; continue;
      case 0x70fd71:
        R.push((R.eax >>> 0)); // 70fd71: push eax
        R.push(0x4); // 70fd72: push 4
        R.push((R.ecx >>> 0)); // 70fd74: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fd75: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 70fd7b: push ecx
        pc = 0x70fd7c; continue;
      case 0x70fd7c:
        R.ecx = ((R.edi >>> 0)) | 0; // 70fd7c: mov ecx, edi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 70fd7e: call 0x6f4920
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fd83: mov edx, dword ptr [esi + 0x19e]
        R.eax = (0x2e8ba2e9) | 0; // 70fd89: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 70fd8e: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70fd95: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 70fd97: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 70fd99: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 70fd9b: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70fd9d: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 70fda0: add ebx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fda2: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x15, 8); // 70fda6: cmp al, 0x15
        if (!R.zf) { pc = 0x70fe7e; continue; } // 70fda8: jne 0x70fe7e
        pc = 0x70fdae; continue;
      case 0x70fdae:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fdae: mov al, byte ptr [edi + 7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fdb1: test al, al
        if (R.zf) { pc = 0x70fdd5; continue; } // 70fdb3: je 0x70fdd5
        pc = 0x70fdb5; continue;
      case 0x70fdb5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 70fdb5: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 70fdb7: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fdbc: mov cl, byte ptr [edi + 8]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 70fdbf: mov dword ptr [esp + 0x30], ecx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 70fdc3: fild dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 70fdc7: mov dword ptr [esp + 0x30], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 70fdcb: fidiv dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 70fdcf: fstp dword ptr [esp + 0x30]
        pc = 0x70fddd; continue; // 70fdd3: jmp 0x70fddd
      case 0x70fdd5:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 70fdd5: mov dword ptr [esp + 0x30], 0
        pc = 0x70fddd; continue;
      case 0x70fddd:
        R.push(0x14); // 70fddd: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70fddf: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 70fde4: add al, 0x37
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70fde6: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 70fde9: cmp bl, al
        if (R.cLE) { pc = 0x70ff38; continue; } // 70fdeb: jle 0x70ff38
        pc = 0x70fdf1; continue;
      case 0x70fdf1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fdf1: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70fdf4: test cl, cl
        if (R.zf) { pc = 0x70fe06; continue; } // 70fdf6: je 0x70fe06
        pc = 0x70fdf8; continue;
      case 0x70fdf8:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70fdf8: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fdfe: mov al, byte ptr [edx + 0xf5bd]
        pc = 0x70fe12; continue; // 70fe04: jmp 0x70fe12
      case 0x70fe06:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70fe06: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe0c: mov al, byte ptr [eax + 0xf5f3]
        pc = 0x70fe12; continue;
      case 0x70fe12:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fe12: test al, al
        if (!R.zf) { pc = 0x70ff38; continue; } // 70fe14: jne 0x70ff38
        pc = 0x70fe1a; continue;
      case 0x70fe1a:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 70fe1a: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 0.725); R.fpop(); // 70fe1e: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70fe24: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70fe26: test ah, 0x41
        if (!R.zf) { pc = 0x70ff38; continue; } // 70fe29: jne 0x70ff38
        pc = 0x70fe2f; continue;
      case 0x70fe2f:
        R.sub(R.m.u8(((R.edi + 0x8) | 0) >>> 0), 0x3, 8); // 70fe2f: cmp byte ptr [edi + 8], 3
        if (R.cBE) { pc = 0x70ff38; continue; } // 70fe33: jbe 0x70ff38
        pc = 0x70fe39; continue;
      case 0x70fe39:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe39: mov al, byte ptr [edi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fe3c: test al, al
        if (R.zf) { pc = 0x70ff38; continue; } // 70fe3e: je 0x70ff38
        pc = 0x70fe44; continue;
      case 0x70fe44:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 70fe44: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x70ff38; continue; } // 70fe4a: jle 0x70ff38
        pc = 0x70fe50; continue;
      case 0x70fe50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe50: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fe56: test al, al
        if (!R.zf) { pc = 0x70ff38; continue; } // 70fe58: jne 0x70ff38
        pc = 0x70fe5e; continue;
      case 0x70fe5e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe5e: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70fe61: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70fe67: push 0
        R.push((R.edx >>> 0)); // 70fe69: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe6a: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70fe6d: push edx
        R.push((R.ecx >>> 0)); // 70fe6e: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe6f: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70fe72: push ecx
        R.push((R.eax >>> 0)); // 70fe73: push eax
        R.push(0x21ce); // 70fe74: push 0x21ce
        pc = 0x70ff26; continue; // 70fe79: jmp 0x70ff26
      case 0x70fe7e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe7e: mov al, byte ptr [edi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fe81: test al, al
        if (R.zf) { pc = 0x70fea5; continue; } // 70fe83: je 0x70fea5
        pc = 0x70fe85; continue;
      case 0x70fe85:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 70fe85: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 70fe87: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fe8c: mov dl, byte ptr [edi + 5]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 70fe8f: mov dword ptr [esp + 0x30], edx
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 70fe93: fild dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 70fe97: mov dword ptr [esp + 0x30], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x30) | 0) >>> 0); // 70fe9b: fidiv dword ptr [esp + 0x30]
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 70fe9f: fstp dword ptr [esp + 0x30]
        pc = 0x70fead; continue; // 70fea3: jmp 0x70fead
      case 0x70fea5:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 70fea5: mov dword ptr [esp + 0x30], 0
        pc = 0x70fead; continue;
      case 0x70fead:
        R.push(0x14); // 70fead: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70feaf: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 70feb4: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70feb6: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 70feb9: cmp bl, al
        if (R.cLE) { pc = 0x70ff38; continue; } // 70febb: jle 0x70ff38
        pc = 0x70febd; continue;
      case 0x70febd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70febd: mov cl, byte ptr [edi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70fec0: test cl, cl
        if (R.zf) { pc = 0x70fed2; continue; } // 70fec2: je 0x70fed2
        pc = 0x70fec4; continue;
      case 0x70fec4:
        R.eax = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70fec4: mov eax, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70feca: mov al, byte ptr [eax + 0xf5bd]
        pc = 0x70fede; continue; // 70fed0: jmp 0x70fede
      case 0x70fed2:
        R.edx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70fed2: mov edx, dword ptr [edi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fed8: mov al, byte ptr [edx + 0xf5f3]
        pc = 0x70fede; continue;
      case 0x70fede:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fede: test al, al
        if (!R.zf) { pc = 0x70ff38; continue; } // 70fee0: jne 0x70ff38
        pc = 0x70fee2; continue;
      case 0x70fee2:
        R.fpush(R.f32(((R.esp + 0x30) | 0))); // 70fee2: fld dword ptr [esp + 0x30]
        R.fcom(R.st[0], 0.725); R.fpop(); // 70fee6: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70feec: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70feee: test ah, 0x41
        if (!R.zf) { pc = 0x70ff38; continue; } // 70fef1: jne 0x70ff38
        pc = 0x70fef3; continue;
      case 0x70fef3:
        R.sub(R.m.u8(((R.edi + 0x6) | 0) >>> 0), 0x1, 8); // 70fef3: cmp byte ptr [edi + 6], 1
        if (R.cBE) { pc = 0x70ff38; continue; } // 70fef7: jbe 0x70ff38
        pc = 0x70fef9; continue;
      case 0x70fef9:
        R.sub(R.m.u16(((R.edi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 70fef9: cmp word ptr [edi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x70ff38; continue; } // 70feff: jle 0x70ff38
        pc = 0x70ff01; continue;
      case 0x70ff01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff01: mov al, byte ptr [edi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ff07: test al, al
        if (!R.zf) { pc = 0x70ff38; continue; } // 70ff09: jne 0x70ff38
        pc = 0x70ff0b; continue;
      case 0x70ff0b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff0b: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ff0e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ff14: push 0
        R.push((R.edx >>> 0)); // 70ff16: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff17: mov dl, byte ptr [esi + 0x2e]
        R.push((R.edx >>> 0)); // 70ff1a: push edx
        R.push((R.ecx >>> 0)); // 70ff1b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff1c: mov cl, byte ptr [edi + 0x2e]
        R.push((R.ecx >>> 0)); // 70ff1f: push ecx
        R.push((R.eax >>> 0)); // 70ff20: push eax
        R.push(0x21cd); // 70ff21: push 0x21cd
        pc = 0x70ff26; continue;
      case 0x70ff26:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ff26: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ff2c: call 0x6d6f70
        R.m.w8(((R.edi + 0xfd) | 0) >>> 0, 0x1); // 70ff31: mov byte ptr [edi + 0xfd], 1
        pc = 0x70ff38; continue;
      case 0x70ff38:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff38: mov cl, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70ff3b: inc cl
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70ff3d: mov byte ptr [edi + 5], cl
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70ff40: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ff46: test ecx, ecx
        if (R.zf) { pc = 0x70ff52; continue; } // 70ff48: je 0x70ff52
        pc = 0x70ff4a; continue;
      case 0x70ff4a:
        R.push((R.edi >>> 0)); // 70ff4a: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ff4b: call 0x6c38c0
        pc = 0x70ff54; continue; // 70ff50: jmp 0x70ff54
      case 0x70ff52:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70ff52: xor eax, eax
        pc = 0x70ff54; continue;
      case 0x70ff54:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 70ff54: test al, 4
        if (!R.zf) { pc = 0x70ff8b; continue; } // 70ff56: jne 0x70ff8b
        pc = 0x70ff58; continue;
      case 0x70ff58:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 70ff58: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 70ff5e: test ecx, ecx
        if (R.zf) { pc = 0x70ff6a; continue; } // 70ff60: je 0x70ff6a
        pc = 0x70ff62; continue;
      case 0x70ff62:
        R.push((R.edi >>> 0)); // 70ff62: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70ff63: call 0x6c38c0
        pc = 0x70ff6c; continue; // 70ff68: jmp 0x70ff6c
      case 0x70ff6a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70ff6a: xor eax, eax
        pc = 0x70ff6c; continue;
      case 0x70ff6c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 70ff6c: test al, 2
        if (!R.zf) { pc = 0x70ff8b; continue; } // 70ff6e: jne 0x70ff8b
        pc = 0x70ff70; continue;
      case 0x70ff70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff70: mov al, byte ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70ff74: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70ff76: neg dl
        R.edx = (R.sub((R.edx >>> 0), (R.edx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 70ff78: sbb edx, edx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffb0, 32)) | 0; // 70ff7a: and edx, 0xffffffb0
        R.edx = (R.add((R.edx >>> 0), 0xc8, 32)) | 0; // 70ff7d: add edx, 0xc8
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 70ff83: shl edx, 1
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 70ff85: add word ptr [edi + 0x35], dx
        pc = 0x70ffa2; continue; // 70ff89: jmp 0x70ffa2
      case 0x70ff8b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ff8b: mov al, byte ptr [esp + 0x3c]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 70ff8f: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.neg(((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70ff91: neg cl
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 70ff93: sbb ecx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffb0, 32)) | 0; // 70ff95: and ecx, 0xffffffb0
        R.ecx = (R.add((R.ecx >>> 0), 0xc8, 32)) | 0; // 70ff98: add ecx, 0xc8
        R.m.w16(((R.edi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x35) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 70ff9e: add word ptr [edi + 0x35], cx
        pc = 0x70ffa2; continue;
      case 0x70ffa2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ffa2: mov dl, byte ptr [esp + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ffa6: mov bl, byte ptr [esi + 0x2b]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70ffa9: add bl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70ffab: test al, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70ffad: mov byte ptr [esi + 0x2b], bl
        if (R.zf) { pc = 0x710260; continue; } // 70ffb0: je 0x710260
        pc = 0x70ffb6; continue;
      case 0x70ffb6:
        R.push(0x7); // 70ffb6: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70ffb8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70ffbd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70ffc0: test eax, eax
        if (!R.zf) { pc = 0x710260; continue; } // 70ffc2: jne 0x710260
        pc = 0x70ffc8; continue;
      case 0x70ffc8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ffc8: mov cl, byte ptr [edi + 0x2e]
        R.esi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ffcb: mov esi, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 70ffd1: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ffd2: mov al, byte ptr [edi + 0x27]
        R.push(0xffffffff); // 70ffd5: push -1
        R.push(0xffffffff); // 70ffd7: push -1
        R.push((R.eax >>> 0)); // 70ffd9: push eax
        R.push((R.ecx >>> 0)); // 70ffda: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 70ffdb: mov ecx, dword ptr [esi + 0x8f7a]
        R.push((R.esi >>> 0)); // 70ffe1: push esi
        R.push(0x1f41); // 70ffe2: push 0x1f41
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ffe7: call 0x6d6f70
        R.edi = (R.pop()) | 0; // 70ffec: pop edi
        R.esi = (R.pop()) | 0; // 70ffed: pop esi
        R.ebp = (R.pop()) | 0; // 70ffee: pop ebp
        R.ebx = (R.pop()) | 0; // 70ffef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 70fff0: add esp, 0x28
        return R.ret(1); // 70fff3: ret 4
      case 0x70fff6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fff6: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70fff9: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70fffb: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x71001f; continue; } // 710001: jne 0x71001f
        pc = 0x710003; continue;
      case 0x710003:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 710003: cmp al, 2
        if (R.cL) { pc = 0x710039; continue; } // 710005: jl 0x710039
        pc = 0x710007; continue;
      case 0x710007:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 710007: cmp al, 6
        if (!R.cLE) { pc = 0x710039; continue; } // 710009: jg 0x710039
        pc = 0x71000b; continue;
      case 0x71000b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71000b: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 710011: cmp al, 0xa
        if (R.cL) { pc = 0x710039; continue; } // 710013: jl 0x710039
        pc = 0x710015; continue;
      case 0x710015:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 710015: cmp al, 0xb
        if (R.cLE) { pc = 0x7100d3; continue; } // 710017: jle 0x7100d3
        pc = 0x71001d; continue;
      case 0x71001d:
        pc = 0x710039; continue; // 71001d: jmp 0x710039
      case 0x71001f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71001f: cmp al, 2
        if (R.cL) { pc = 0x710039; continue; } // 710021: jl 0x710039
        pc = 0x710023; continue;
      case 0x710023:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 710023: cmp al, 6
        if (!R.cLE) { pc = 0x710039; continue; } // 710025: jg 0x710039
        pc = 0x710027; continue;
      case 0x710027:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710027: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71002d: test al, al
        if (R.cL) { pc = 0x710039; continue; } // 71002f: jl 0x710039
        pc = 0x710031; continue;
      case 0x710031:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 710031: cmp al, 1
        if (R.cLE) { pc = 0x7100d3; continue; } // 710033: jle 0x7100d3
        pc = 0x710039; continue;
      case 0x710039:
        R.edx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 710039: movsx edx, word ptr [esi + 0x31]
        R.push((R.edx >>> 0)); // 71003d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71003e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710043: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 710046: cmp eax, -0xa
        if (!R.cL) { pc = 0x7100d3; continue; } // 710049: jge 0x7100d3
        pc = 0x71004f; continue;
      case 0x71004f:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 71004f: fld dword ptr [esi + 0x1a2]
        R.st[0] = R.st[0] * 1.0499999523162842; // 710055: fmul dword ptr [0x96d3b8]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 71005b: mov eax, dword ptr [esi + 0x69]
        R.edx = (0x19) | 0; // 71005e: mov edx, 0x19
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 710063: fst dword ptr [esi + 0x1a2]
        R.ecx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 710069: movsx ecx, byte ptr [eax + 0x5d]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 71006d: sub edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 71006f: shl edx, 1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 710071: mov dword ptr [esp + 0x3c], edx
        R.fpush(R.m.s32(((R.esp + 0x3c) | 0) >>> 0)); // 710075: fild dword ptr [esp + 0x3c]
        R.m.wf32(((R.esp + 0x3c) | 0) >>> 0, R.st[0]); R.fpop(); // 710079: fstp dword ptr [esp + 0x3c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x3c) | 0))); // 71007d: fcom dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 710081: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 710083: test ah, 0x41
        if (R.zf) { pc = 0x71008e; continue; } // 710086: je 0x71008e
        pc = 0x710088; continue;
      case 0x710088:
        R.fpop(); // 710088: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x3c) | 0))); // 71008a: fld dword ptr [esp + 0x3c]
        pc = 0x71008e; continue;
      case 0x71008e:
        R.m.wf32(((R.esi + 0x1a2) | 0) >>> 0, R.st[0]); // 71008e: fst dword ptr [esi + 0x1a2]
        R.fcom(R.st[0], 100.0); R.fpop(); // 710094: fcomp qword ptr [0x9688a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71009a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71009c: test ah, 0x41
        if (!R.zf) { pc = 0x7100ab; continue; } // 71009f: jne 0x7100ab
        pc = 0x7100a1; continue;
      case 0x7100a1:
        R.m.w32(((R.esi + 0x1a2) | 0) >>> 0, 0x42c80000); // 7100a1: mov dword ptr [esi + 0x1a2], 0x42c80000
        pc = 0x7100ab; continue;
      case 0x7100ab:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7100ab: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7100ae: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7100b4: test cl, cl
        R.push(0x0); // 7100b6: push 0
        R.push(0xffffffff); // 7100b8: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7100ba: sete cl
        R.push(0xffffffff); // 7100bd: push -1
        R.push((R.ecx >>> 0)); // 7100bf: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 7100c0: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 7100c6: push -1
        R.push((R.eax >>> 0)); // 7100c8: push eax
        R.push(0x211d); // 7100c9: push 0x211d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 7100ce: call 0x6d6f70
        pc = 0x7100d3; continue;
      case 0x7100d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7100d3: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7100d6: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7100dc: cmp al, 0xff
        R.m.w8(((R.ecx + 0x8eab) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7100de: mov byte ptr [ecx + 0x8eab], al
        if (R.zf) { pc = 0x710114; continue; } // 7100e4: je 0x710114
        pc = 0x7100e6; continue;
      case 0x7100e6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7100e6: movsx edx, al
        R.m.w8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0, R.incdec(R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0), 1, 8)); // 7100e9: inc byte ptr [edx + ecx + 0x8d46]
        R.edx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 7100f0: lea edx, [edx + ecx + 0x8d46]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7100f7: xor edx, edx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7100f9: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7100fb: sete dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x8d46) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7100fe: mov al, byte ptr [edx + ecx + 0x8d46]
        R.ecx = (((R.edx + R.ecx + 0x8d46) | 0)) | 0; // 710105: lea ecx, [edx + ecx + 0x8d46]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71010c: test al, al
        if (R.cLE) { pc = 0x710114; continue; } // 71010e: jle 0x710114
        pc = 0x710110; continue;
      case 0x710110:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 710110: sub al, 0xa
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710112: mov byte ptr [ecx], al
        pc = 0x710114; continue;
      case 0x710114:
        R.ebp = (R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32)) | 0; // 710114: sub ebp, dword ptr [esp + 0x20]
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x19c) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16)); // 710118: add word ptr [esi + 0x19c], bp
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 71011f: mov ax, word ptr [esi + 0x19c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xc8, 16); // 710126: cmp ax, 0xc8
        if (R.cLE) { pc = 0x710137; continue; } // 71012a: jle 0x710137
        pc = 0x71012c; continue;
      case 0x71012c:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 71012c: mov word ptr [esi + 0x19c], 0xc8
        pc = 0x710146; continue; // 710135: jmp 0x710146
      case 0x710137:
        R.sub(((R.eax >>> 0) & 0xffff), 0xff38, 16); // 710137: cmp ax, 0xff38
        if (!R.cL) { pc = 0x710146; continue; } // 71013b: jge 0x710146
        pc = 0x71013d; continue;
      case 0x71013d:
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xff38); // 71013d: mov word ptr [esi + 0x19c], 0xff38
        pc = 0x710146; continue;
      case 0x710146:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 710146: test edi, edi
        if (R.zf) { pc = 0x710156; continue; } // 710148: je 0x710156
        pc = 0x71014a; continue;
      case 0x71014a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71014a: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71014e: mov cl, byte ptr [edi + 0x2b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710151: add cl, al
        R.m.w8(((R.edi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 710153: mov byte ptr [edi + 0x2b], cl
        pc = 0x710156; continue;
      case 0x710156:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710156: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 71015c: cmp byte ptr [ecx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x710260; continue; } // 710163: je 0x710260
        pc = 0x710169; continue;
      case 0x710169:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0x10, 16); // 710169: cmp word ptr [esi + 0x198], 0x10
        if (R.zf) { pc = 0x710260; continue; } // 710171: je 0x710260
        pc = 0x710177; continue;
      case 0x710177:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 710177: test bl, bl
        if (R.zf) { pc = 0x71019a; continue; } // 710179: je 0x71019a
        pc = 0x71017b; continue;
      case 0x71017b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71017b: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71017e: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 710181: push 0
        R.push(0xffffffff); // 710183: push -1
        R.push(0xffffffff); // 710185: push -1
        R.push((R.edx >>> 0)); // 710187: push edx
        R.push((R.eax >>> 0)); // 710188: push eax
        R.push((R.ecx >>> 0)); // 710189: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 71018a: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x2133); // 710190: push 0x2133
        pc = 0x71024e; continue; // 710195: jmp 0x71024e
      case 0x71019a:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 71019a: test edi, edi
        if (R.zf) { pc = 0x7101c3; continue; } // 71019c: je 0x7101c3
        pc = 0x71019e; continue;
      case 0x71019e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71019e: mov al, byte ptr [esi + 0x27]
        R.push(0x0); // 7101a1: push 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7101a3: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7101a5: sete dl
        R.push((R.edx >>> 0)); // 7101a8: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7101a9: mov dl, byte ptr [edi + 0x2e]
        R.push((R.edx >>> 0)); // 7101ac: push edx
        R.push((R.eax >>> 0)); // 7101ad: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7101ae: mov al, byte ptr [esi + 0x2e]
        R.push((R.eax >>> 0)); // 7101b1: push eax
        R.push((R.ecx >>> 0)); // 7101b2: push ecx
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 7101b3: mov ecx, dword ptr [ecx + 0x8f7a]
        R.push(0x216d); // 7101b9: push 0x216d
        pc = 0x71024e; continue; // 7101be: jmp 0x71024e
      case 0x7101c3:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7101c3: test ecx, ecx
        if (R.zf) { pc = 0x7101cf; continue; } // 7101c5: je 0x7101cf
        pc = 0x7101c7; continue;
      case 0x7101c7:
        R.push((R.esi >>> 0)); // 7101c7: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7101c8: call 0x6c38c0
        pc = 0x7101d1; continue; // 7101cd: jmp 0x7101d1
      case 0x7101cf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7101cf: xor eax, eax
        pc = 0x7101d1; continue;
      case 0x7101d1:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 7101d1: test al, 1
        if (!R.zf) { pc = 0x71022e; continue; } // 7101d3: jne 0x71022e
        pc = 0x7101d5; continue;
      case 0x7101d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7101d5: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7101d8: cmp al, 1
        if (!R.zf) { pc = 0x7101e5; continue; } // 7101da: jne 0x7101e5
        pc = 0x7101dc; continue;
      case 0x7101dc:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 7101dc: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x71022e; continue; } // 7101e3: jl 0x71022e
        pc = 0x7101e5; continue;
      case 0x7101e5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7101e5: test al, al
        if (!R.zf) { pc = 0x7101f2; continue; } // 7101e7: jne 0x7101f2
        pc = 0x7101e9; continue;
      case 0x7101e9:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 7101e9: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x71022e; continue; } // 7101f0: jg 0x71022e
        pc = 0x7101f2; continue;
      case 0x7101f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7101f2: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7101f8: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 7101fe: push 1
        R.push((R.ecx >>> 0)); // 710200: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710201: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 710207: push edx
        R.push((R.eax >>> 0)); // 710208: push eax
        R.call(0x6c3a00, { n: 4, thisEcx: true, calleeClean: true }); // 710209: call 0x6c3a00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71020e: test al, al
        if (!R.zf) { pc = 0x71022e; continue; } // 710210: jne 0x71022e
        pc = 0x710212; continue;
      case 0x710212:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710212: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710215: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710218: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 71021e: push 0
        R.push(0xffffffff); // 710220: push -1
        R.push(0xffffffff); // 710222: push -1
        R.push((R.ecx >>> 0)); // 710224: push ecx
        R.push((R.edx >>> 0)); // 710225: push edx
        R.push((R.eax >>> 0)); // 710226: push eax
        R.push(0x21de); // 710227: push 0x21de
        pc = 0x710248; continue; // 71022c: jmp 0x710248
      case 0x71022e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71022e: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710231: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710234: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 71023a: push 0
        R.push(0xffffffff); // 71023c: push -1
        R.push(0xffffffff); // 71023e: push -1
        R.push((R.ecx >>> 0)); // 710240: push ecx
        R.push((R.edx >>> 0)); // 710241: push edx
        R.push((R.eax >>> 0)); // 710242: push eax
        R.push(0x1f40); // 710243: push 0x1f40
        pc = 0x710248; continue;
      case 0x710248:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 710248: mov ecx, dword ptr [eax + 0x8f7a]
        pc = 0x71024e; continue;
      case 0x71024e:
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 71024e: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710253: mov eax, dword ptr [esi + 0x19e]
        R.m.w8(((R.eax + 0x8ea9) | 0) >>> 0, 0x0); // 710259: mov byte ptr [eax + 0x8ea9], 0
        pc = 0x710260; continue;
      case 0x710260:
        R.edi = (R.pop()) | 0; // 710260: pop edi
        R.esi = (R.pop()) | 0; // 710261: pop esi
        R.ebp = (R.pop()) | 0; // 710262: pop ebp
        R.ebx = (R.pop()) | 0; // 710263: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 710264: add esp, 0x28
        return R.ret(1); // 710267: ret 4
      default: throw new Error(`f_70ec80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
