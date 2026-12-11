// 0x7109f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5b5270=1tc, 5cc7d0=0, 5e8290=9, 68d020=0t, 68d040=0t, 6bba80=0t, 6bcbd0=3tc, 6bce80=4tc, 6bd5b0=2tc, 6c2be0=4tc, 6c38c0=1tc, 6c38f0=1tc, 6c3950=4tc, 6c3a00=4tc, 6c4180=2tc, 6c6a30=8tc, 6cb700=3tc, 6cb780=1tc, 6cb910=1c, 6cb930=2c, 6cb9b0=3c, 6cc070=4tc, 6ce110=1tc, 6ce310=7tc, 6d42a0=1tc, 6d6f70=7tc, 6f09b0=2tcf, 6f09f0=5tc, 6f4920=4tc, 6f9f90=6tc, 6fa250=5tc, 6fa490=2tc, 700bd0=2tc, 702050=6tc, 70ec80=1tc, 713d90=2tc, 713e90=7tc, 715f50=1tc, 90d130=0, 944c9f=0, 944cff=5t, 945ff0=0f
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7109f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7109f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7109f0:
        R.push(0xffffffff); // 7109f0: push -1
        R.push(0x95d46b); // 7109f2: push 0x95d46b
        R.eax = (0) | 0; // 7109f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7109fd: push eax
        /* fs */ // 7109fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x29c, 32)) | 0; // 710a05: sub esp, 0x29c
        R.push((R.ebx >>> 0)); // 710a0b: push ebx
        R.push((R.ebp >>> 0)); // 710a0c: push ebp
        R.push((R.esi >>> 0)); // 710a0d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 710a0e: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 710a10: xor ebp, ebp
        R.push((R.edi >>> 0)); // 710a12: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710a13: mov al, byte ptr [esi + 0x27]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 710a16: mov dword ptr [esp + 0x44], ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710a1a: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 710a1c: mov dword ptr [esp + 0x14], ebp
        if (!R.zf) { pc = 0x710a56; continue; } // 710a20: jne 0x710a56
        pc = 0x710a22; continue;
      case 0x710a22:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 710a22: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 710a29: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 710a2c: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 710a2d: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 710a2f: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710a36: xor ecx, edx
        R.eax = (R.sub((R.eax >>> 0), 0xb, 32)) | 0; // 710a38: sub eax, 0xb
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 710a3b: sub ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 710a3d: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710a3e: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 710a40: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710a42: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710a45: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 710a48: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 710a4b: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 710a4d: fld dword ptr [eax*4 + 0xa15e44]
        pc = 0x710a60; continue; // 710a54: jmp 0x710a60
      case 0x710a56:
        R.push((R.ebp >>> 0)); // 710a56: push ebp
        R.push(0x4); // 710a57: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 710a59: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 710a5b: call 0x6f09b0
        pc = 0x710a60; continue;
      case 0x710a60:
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 710a60: fstp dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 710a64: lea ecx, [esp + 0x78]
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, 0x0); // 710a68: mov dword ptr [esp + 0x90], 0
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ebp >>> 0)); // 710a73: mov dword ptr [esp + 0x70], ebp
        R.m.w8(((R.esp + 0x54) | 0) >>> 0, 0x0); // 710a77: mov byte ptr [esp + 0x54], 0
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0xff); // 710a7c: mov byte ptr [esp + 0x88], 0xff
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, 0x0); // 710a84: mov byte ptr [esp + 0x5f], 0
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, 0x0); // 710a89: mov byte ptr [esp + 0x37], 0
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 710a8e: call 0x68d020
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710a93: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x2b4) | 0) >>> 0, (R.ebp >>> 0)); // 710a99: mov dword ptr [esp + 0x2b4], ebp
        R.ecx = (((R.m.u8(((R.eax + 0x8eb2) | 0) >>> 0)) << 24 >> 24)) | 0; // 710aa0: movsx ecx, byte ptr [eax + 0x8eb2]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffe, 32)) | 0; // 710aa7: add ecx, -2
        R.sub((R.ecx >>> 0), 0x6, 32); // 710aaa: cmp ecx, 6
        if (!R.cBE) { pc = 0x710abd; continue; } // 710aad: ja 0x710abd
        pc = 0x710aaf; continue;
      case 0x710aaf:
        pc = [0x710b86, 0x710ae5, 0x710c59, 0x710d16, 0x710e14, 0x710d64, 0x710ab6][R.ecx >>> 0]; continue; // 710aaf: jmp dword ptr [ecx*4 + 0x713d5c]
      case 0x710ab6:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710ab6: mov byte ptr [eax + 0x8eb2], 0
        pc = 0x710abd; continue;
      case 0x710abd:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 710abd: cmp byte ptr [esp + 0x2bc], 4
        if (!R.zf) { pc = 0x710f8b; continue; } // 710ac5: jne 0x710f8b
        pc = 0x710acb; continue;
      case 0x710acb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710acb: mov bl, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x4); // 710ace: mov byte ptr [esp + 0x74], 4
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 710ad3: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 710ad5: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 710ad8: dec eax
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 710ad9: and eax, 0xb
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710adc: mov byte ptr [esp + 0x36], al
        pc = 0x71101c; continue; // 710ae0: jmp 0x71101c
      case 0x710ae5:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710ae5: mov byte ptr [eax + 0x8eb2], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710aec: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x34); // 710af2: push 0x34
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710af4: mov dl, byte ptr [ecx + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710afa: mov al, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710b00: mov byte ptr [esp + 0x50], dl
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 710b04: lea edx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710b08: mov byte ptr [esp + 0x2c], al
        R.push((R.edx >>> 0)); // 710b0c: push edx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 710b0d: lea eax, [esp + 0x40]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 710b11: lea edx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 710b15: push eax
        R.push((R.edx >>> 0)); // 710b16: push edx
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 710b17: lea eax, [esp + 0x64]
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 710b1b: lea edx, [esp + 0x3f]
        R.push((R.eax >>> 0)); // 710b1f: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 710b20: mov eax, dword ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 710b24: push edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 710b25: mov edx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 710b29: push eax
        R.push((R.edx >>> 0)); // 710b2a: push edx
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 710b2b: call 0x6c6a30
        R.edi = ((R.eax >>> 0)) | 0; // 710b30: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 710b32: cmp edi, ebp
        if (!R.zf) { pc = 0x710b5f; continue; } // 710b34: jne 0x710b5f
        pc = 0x710b36; continue;
      case 0x710b36:
        R.push(0x3); // 710b36: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710b38: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 710b3d: mov cl, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710b3f: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710b42: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710b44: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 710b47: cmp al, 1
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 710b49: mov byte ptr [esp + 0x3c], cl
        if (!R.zf) { pc = 0x710b56; continue; } // 710b4d: jne 0x710b56
        pc = 0x710b4f; continue;
      case 0x710b4f:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 710b4f: mov byte ptr [esp + 0x38], 0
        pc = 0x710b5f; continue; // 710b54: jmp 0x710b5f
      case 0x710b56:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710b56: test al, al
        if (!R.zf) { pc = 0x710b5f; continue; } // 710b58: jne 0x710b5f
        pc = 0x710b5a; continue;
      case 0x710b5a:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0xb); // 710b5a: mov byte ptr [esp + 0x38], 0xb
        pc = 0x710b5f; continue;
      case 0x710b5f:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 710b5f: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 710b63: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 710b67: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edx >>> 0)); // 710b6b: push edx
        R.push((R.eax >>> 0)); // 710b6c: push eax
        R.push((R.ecx >>> 0)); // 710b6d: push ecx
        R.push((R.edi >>> 0)); // 710b6e: push edi
        R.push(0x34); // 710b6f: push 0x34
        R.ecx = ((R.esi >>> 0)) | 0; // 710b71: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x34); // 710b73: mov word ptr [esi + 0x198], 0x34
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 710b7c: call 0x6fa250
        pc = 0x713cc5; continue; // 710b81: jmp 0x713cc5
      case 0x710b86:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710b86: mov byte ptr [eax + 0x8eb2], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710b8d: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x36); // 710b93: push 0x36
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710b95: mov dl, byte ptr [ecx + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710b9b: mov al, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710ba1: mov byte ptr [esp + 0x50], dl
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 710ba5: lea edx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710ba9: mov byte ptr [esp + 0x2c], al
        R.push((R.edx >>> 0)); // 710bad: push edx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 710bae: lea eax, [esp + 0x40]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 710bb2: lea edx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 710bb6: push eax
        R.push((R.edx >>> 0)); // 710bb7: push edx
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 710bb8: lea eax, [esp + 0x64]
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 710bbc: lea edx, [esp + 0x3f]
        R.push((R.eax >>> 0)); // 710bc0: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 710bc1: mov eax, dword ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 710bc5: push edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 710bc6: mov edx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 710bca: push eax
        R.push((R.edx >>> 0)); // 710bcb: push edx
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 710bcc: call 0x6c6a30
        R.edi = ((R.eax >>> 0)) | 0; // 710bd1: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 710bd3: cmp edi, ebp
        if (!R.zf) { pc = 0x710c32; continue; } // 710bd5: jne 0x710c32
        pc = 0x710bd7; continue;
      case 0x710bd7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710bd7: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710bda: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 710be0: dec al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710be2: mov dl, byte ptr [ecx + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710be8: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 710bea: sbb al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 710bec: and al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 710bee: dec al
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710bf0: add al, dl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710bf2: mov byte ptr [esp + 0x38], al
        if (!R.sf) { pc = 0x710bff; continue; } // 710bf6: jns 0x710bff
        pc = 0x710bf8; continue;
      case 0x710bf8:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 710bf8: mov byte ptr [esp + 0x38], 0
        pc = 0x710c08; continue; // 710bfd: jmp 0x710c08
      case 0x710bff:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 710bff: cmp al, 0xb
        if (R.cLE) { pc = 0x710c08; continue; } // 710c01: jle 0x710c08
        pc = 0x710c03; continue;
      case 0x710c03:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0xb); // 710c03: mov byte ptr [esp + 0x38], 0xb
        pc = 0x710c08; continue;
      case 0x710c08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710c08: mov al, byte ptr [ecx + 0x8ea7]
        R.push(0x4); // 710c0e: push 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710c10: test al, al
        if (!R.zf) { pc = 0x710c22; continue; } // 710c12: jne 0x710c22
        pc = 0x710c14; continue;
      case 0x710c14:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710c14: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710c19: add esp, 4
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710c1c: mov byte ptr [esp + 0x3c], al
        pc = 0x710c32; continue; // 710c20: jmp 0x710c32
      case 0x710c22:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710c22: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 710c27: mov cl, 8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710c29: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710c2c: sub cl, al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 710c2e: mov byte ptr [esp + 0x3c], cl
        pc = 0x710c32; continue;
      case 0x710c32:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 710c32: mov edx, dword ptr [esp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 710c36: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 710c3a: mov ecx, dword ptr [esp + 0x54]
        R.push((R.edx >>> 0)); // 710c3e: push edx
        R.push((R.eax >>> 0)); // 710c3f: push eax
        R.push((R.ecx >>> 0)); // 710c40: push ecx
        R.push((R.edi >>> 0)); // 710c41: push edi
        R.push(0x36); // 710c42: push 0x36
        R.ecx = ((R.esi >>> 0)) | 0; // 710c44: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x36); // 710c46: mov word ptr [esi + 0x198], 0x36
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 710c4f: call 0x6fa250
        pc = 0x713cc5; continue; // 710c54: jmp 0x713cc5
      case 0x710c59:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710c59: mov byte ptr [eax + 0x8eb2], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710c60: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x5a); // 710c66: push 0x5a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710c68: mov dl, byte ptr [ecx + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710c6e: mov al, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710c74: mov byte ptr [esp + 0x50], dl
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 710c78: lea edx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710c7c: mov byte ptr [esp + 0x2c], al
        R.push((R.edx >>> 0)); // 710c80: push edx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 710c81: lea eax, [esp + 0x40]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 710c85: lea edx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 710c89: push eax
        R.push((R.edx >>> 0)); // 710c8a: push edx
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 710c8b: lea eax, [esp + 0x64]
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 710c8f: lea edx, [esp + 0x3f]
        R.push((R.eax >>> 0)); // 710c93: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 710c94: mov eax, dword ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 710c98: push edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 710c99: mov edx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 710c9d: push eax
        R.push((R.edx >>> 0)); // 710c9e: push edx
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 710c9f: call 0x6c6a30
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 710ca4: cmp eax, ebp
        if (R.zf) { pc = 0x710cb2; continue; } // 710ca6: je 0x710cb2
        pc = 0x710ca8; continue;
      case 0x710ca8:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 0x7d0, 32); // 710ca8: cmp dword ptr [esp + 0x30], 0x7d0
        if (!R.cL) { pc = 0x710cef; continue; } // 710cb0: jge 0x710cef
        pc = 0x710cb2; continue;
      case 0x710cb2:
        R.push(0x7); // 710cb2: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710cb4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 710cb9: mov cl, 7
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710cbb: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710cbe: sub cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710cc0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710cc3: test al, al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 710cc5: mov byte ptr [esp + 0x3c], cl
        R.push(0x3); // 710cc9: push 3
        if (!R.zf) { pc = 0x710cdd; continue; } // 710ccb: jne 0x710cdd
        pc = 0x710ccd; continue;
      case 0x710ccd:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710ccd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710cd2: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 710cd5: add al, 6
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710cd7: mov byte ptr [esp + 0x38], al
        pc = 0x710ced; continue; // 710cdb: jmp 0x710ced
      case 0x710cdd:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710cdd: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 710ce2: mov dl, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710ce4: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 710ce7: sub dl, al
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710ce9: mov byte ptr [esp + 0x38], dl
        pc = 0x710ced; continue;
      case 0x710ced:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 710ced: xor eax, eax
        pc = 0x710cef; continue;
      case 0x710cef:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 710cef: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 710cf3: mov edx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 710cf7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 710cf8: mov ecx, dword ptr [esp + 0x58]
        R.push((R.edx >>> 0)); // 710cfc: push edx
        R.push((R.ecx >>> 0)); // 710cfd: push ecx
        R.push((R.eax >>> 0)); // 710cfe: push eax
        R.push(0x5a); // 710cff: push 0x5a
        R.ecx = ((R.esi >>> 0)) | 0; // 710d01: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x5a); // 710d03: mov word ptr [esi + 0x198], 0x5a
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 710d0c: call 0x6fa250
        pc = 0x713cc5; continue; // 710d11: jmp 0x713cc5
      case 0x710d16:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710d16: mov byte ptr [eax + 0x8eb2], 0
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 710d1d: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x37) | 0)) | 0; // 710d21: lea eax, [esp + 0x37]
        R.push((R.edx >>> 0)); // 710d25: push edx
        R.push((R.eax >>> 0)); // 710d26: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 710d27: mov ecx, esi
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, 0x33); // 710d29: mov byte ptr [esp + 0x3f], 0x33
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 710d2e: call 0x700bd0
        R.push(0x64); // 710d33: push 0x64
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 710d35: movsx edi, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710d38: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710d3d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 710d40: test eax, eax
        R.push((R.ebp >>> 0)); // 710d42: push ebp
        R.push((R.ebp >>> 0)); // 710d43: push ebp
        if (!R.zf) { pc = 0x710d55; continue; } // 710d44: jne 0x710d55
        pc = 0x710d46; continue;
      case 0x710d46:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 710d46: mov ecx, dword ptr [esp + 0x6c]
        R.push(0x5); // 710d4a: push 5
        R.push((R.ecx >>> 0)); // 710d4c: push ecx
        R.push((R.edi >>> 0)); // 710d4d: push edi
        R.push(0x33); // 710d4e: push 0x33
        pc = 0x713cbe; continue; // 710d50: jmp 0x713cbe
      case 0x710d55:
        R.edx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 710d55: mov edx, dword ptr [esp + 0x6c]
        R.push(0x1); // 710d59: push 1
        R.push((R.edx >>> 0)); // 710d5b: push edx
        R.push((R.edi >>> 0)); // 710d5c: push edi
        R.push(0x33); // 710d5d: push 0x33
        pc = 0x713cbe; continue; // 710d5f: jmp 0x713cbe
      case 0x710d64:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710d64: mov byte ptr [eax + 0x8eb2], 0
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710d6b: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x37); // 710d71: push 0x37
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710d73: mov al, byte ptr [ecx + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710d79: mov dl, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710d7f: mov byte ptr [esp + 0x50], al
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 710d83: lea eax, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710d87: mov byte ptr [esp + 0x2c], dl
        R.push((R.eax >>> 0)); // 710d8b: push eax
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 710d8c: lea edx, [esp + 0x40]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 710d90: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 710d94: push edx
        R.push((R.eax >>> 0)); // 710d95: push eax
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 710d96: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x3f) | 0)) | 0; // 710d9a: lea eax, [esp + 0x3f]
        R.push((R.edx >>> 0)); // 710d9e: push edx
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 710d9f: mov edx, dword ptr [esp + 0x60]
        R.push((R.eax >>> 0)); // 710da3: push eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 710da4: mov eax, dword ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 710da8: push edx
        R.push((R.eax >>> 0)); // 710da9: push eax
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 710daa: call 0x6c6a30
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 710daf: cmp eax, ebp
        if (R.zf) { pc = 0x710dbd; continue; } // 710db1: je 0x710dbd
        pc = 0x710db3; continue;
      case 0x710db3:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 0x7d0, 32); // 710db3: cmp dword ptr [esp + 0x30], 0x7d0
        if (!R.cL) { pc = 0x710ded; continue; } // 710dbb: jge 0x710ded
        pc = 0x710dbd; continue;
      case 0x710dbd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710dbd: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x4); // 710dc0: mov byte ptr [esp + 0x3c], 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710dc5: test al, al
        if (!R.zf) { pc = 0x710dd9; continue; } // 710dc7: jne 0x710dd9
        pc = 0x710dc9; continue;
      case 0x710dc9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710dc9: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710dcf: mov al, byte ptr [ecx + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 710dd5: sub al, 2
        pc = 0x710de7; continue; // 710dd7: jmp 0x710de7
      case 0x710dd9:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710dd9: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710ddf: mov al, byte ptr [edx + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 710de5: add al, 2
        pc = 0x710de7; continue;
      case 0x710de7:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710de7: mov byte ptr [esp + 0x38], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 710deb: xor eax, eax
        pc = 0x710ded; continue;
      case 0x710ded:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 710ded: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 710df1: mov edx, dword ptr [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 710df5: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 710df6: mov ecx, dword ptr [esp + 0x58]
        R.push((R.edx >>> 0)); // 710dfa: push edx
        R.push((R.ecx >>> 0)); // 710dfb: push ecx
        R.push((R.eax >>> 0)); // 710dfc: push eax
        R.push(0x37); // 710dfd: push 0x37
        R.ecx = ((R.esi >>> 0)) | 0; // 710dff: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x37); // 710e01: mov word ptr [esi + 0x198], 0x37
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 710e0a: call 0x6fa250
        pc = 0x713cc5; continue; // 710e0f: jmp 0x713cc5
      case 0x710e14:
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x0); // 710e14: mov byte ptr [eax + 0x8eb2], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710e1b: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 710e21: cmp al, 2
        if (R.cL) { pc = 0x710ee2; continue; } // 710e23: jl 0x710ee2
        pc = 0x710e29; continue;
      case 0x710e29:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 710e29: cmp al, 6
        if (!R.cLE) { pc = 0x710ee2; continue; } // 710e2b: jg 0x710ee2
        pc = 0x710e31; continue;
      case 0x710e31:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 710e31: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 3.1); R.fpop(); // 710e35: fcomp qword ptr [0x96d3e8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 710e3b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 710e3d: test ah, 1
        if (R.zf) { pc = 0x710ee2; continue; } // 710e40: je 0x710ee2
        pc = 0x710e46; continue;
      case 0x710e46:
        R.fpush(R.f32(((R.esi + 0xa1) | 0))); // 710e46: fld dword ptr [esi + 0xa1]
        R.st[0] = R.st[0] + 20.0; // 710e4c: fadd dword ptr [0x96afb0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710e52: mov bl, byte ptr [esi + 0x109]
        R.ftol(); // 710e58: call 0x945640
        R.push((R.eax >>> 0)); // 710e5d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710e5e: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710e63: movsx edx, bl
        R.ecx = ((R.eax >>> 0)) | 0; // 710e66: mov ecx, eax
        R.eax = (0x55555556) | 0; // 710e68: mov eax, 0x55555556
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 710e6d: add ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710e6f: add esp, 4
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 710e72: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 710e74: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 710e76: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 710e79: add edx, eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 710e7b: mov dword ptr [esp + 0x4c], edx
        R.fpush(R.m.s32(((R.esp + 0x4c) | 0) >>> 0)); // 710e7f: fild dword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 710e83: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 710e87: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 710e89: test ah, 0x41
        if (!R.zf) { pc = 0x710ee2; continue; } // 710e8c: jne 0x710ee2
        pc = 0x710e8e; continue;
      case 0x710e8e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710e8e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 710e94: lea ecx, [esp + 0x64]
        R.edx = (((R.esp + 0x37) | 0)) | 0; // 710e98: lea edx, [esp + 0x37]
        R.push((R.ecx >>> 0)); // 710e9c: push ecx
        R.m.w8(((R.eax + 0x8eb1) | 0) >>> 0, 0x6); // 710e9d: mov byte ptr [eax + 0x8eb1], 6
        R.push((R.edx >>> 0)); // 710ea4: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 710ea5: mov ecx, esi
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, 0x35); // 710ea7: mov byte ptr [esp + 0x3f], 0x35
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 710eac: call 0x700bd0
        R.push(0x64); // 710eb1: push 0x64
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 710eb3: movsx edi, ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 710eb6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 710ebb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 710ebe: test eax, eax
        R.push((R.ebp >>> 0)); // 710ec0: push ebp
        R.push((R.ebp >>> 0)); // 710ec1: push ebp
        if (!R.zf) { pc = 0x710ed3; continue; } // 710ec2: jne 0x710ed3
        pc = 0x710ec4; continue;
      case 0x710ec4:
        R.eax = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 710ec4: mov eax, dword ptr [esp + 0x6c]
        R.push(0x6); // 710ec8: push 6
        R.push((R.eax >>> 0)); // 710eca: push eax
        R.push((R.edi >>> 0)); // 710ecb: push edi
        R.push(0x35); // 710ecc: push 0x35
        pc = 0x713cbe; continue; // 710ece: jmp 0x713cbe
      case 0x710ed3:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 710ed3: mov ecx, dword ptr [esp + 0x6c]
        R.push(0x1); // 710ed7: push 1
        R.push((R.ecx >>> 0)); // 710ed9: push ecx
        R.push((R.edi >>> 0)); // 710eda: push edi
        R.push(0x35); // 710edb: push 0x35
        pc = 0x713cbe; continue; // 710edd: jmp 0x713cbe
      case 0x710ee2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710ee2: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x37); // 710ee8: push 0x37
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710eea: mov dl, byte ptr [ecx + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710ef0: mov al, byte ptr [ecx + 0x8ea7]
        R.m.w8(((R.esp + 0x50) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 710ef6: mov byte ptr [esp + 0x50], dl
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 710efa: lea edx, [esp + 0x34]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710efe: mov byte ptr [esp + 0x2c], al
        R.push((R.edx >>> 0)); // 710f02: push edx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 710f03: lea eax, [esp + 0x40]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 710f07: lea edx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 710f0b: push eax
        R.push((R.edx >>> 0)); // 710f0c: push edx
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 710f0d: lea eax, [esp + 0x64]
        R.edx = (((R.esp + 0x3f) | 0)) | 0; // 710f11: lea edx, [esp + 0x3f]
        R.push((R.eax >>> 0)); // 710f15: push eax
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 710f16: mov eax, dword ptr [esp + 0x60]
        R.push((R.edx >>> 0)); // 710f1a: push edx
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 710f1b: mov edx, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 710f1f: push eax
        R.push((R.edx >>> 0)); // 710f20: push edx
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 710f21: call 0x6c6a30
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 710f26: cmp eax, ebp
        if (R.zf) { pc = 0x710f34; continue; } // 710f28: je 0x710f34
        pc = 0x710f2a; continue;
      case 0x710f2a:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 0x7d0, 32); // 710f2a: cmp dword ptr [esp + 0x30], 0x7d0
        if (!R.cL) { pc = 0x710f64; continue; } // 710f32: jge 0x710f64
        pc = 0x710f34; continue;
      case 0x710f34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710f34: mov al, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x4); // 710f37: mov byte ptr [esp + 0x3c], 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 710f3c: test al, al
        if (!R.zf) { pc = 0x710f50; continue; } // 710f3e: jne 0x710f50
        pc = 0x710f40; continue;
      case 0x710f40:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710f40: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710f46: mov al, byte ptr [eax + 0x8eaf]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 710f4c: sub al, 2
        pc = 0x710f5e; continue; // 710f4e: jmp 0x710f5e
      case 0x710f50:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710f50: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710f56: mov al, byte ptr [ecx + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 710f5c: add al, 2
        pc = 0x710f5e; continue;
      case 0x710f5e:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 710f5e: mov byte ptr [esp + 0x38], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 710f62: xor eax, eax
        pc = 0x710f64; continue;
      case 0x710f64:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 710f64: mov edx, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 710f68: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 710f6c: push edx
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 710f6d: mov edx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 710f71: push ecx
        R.push((R.edx >>> 0)); // 710f72: push edx
        R.push((R.eax >>> 0)); // 710f73: push eax
        R.push(0x37); // 710f74: push 0x37
        R.ecx = ((R.esi >>> 0)) | 0; // 710f76: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x37); // 710f78: mov word ptr [esi + 0x198], 0x37
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 710f81: call 0x6fa250
        pc = 0x713cc5; continue; // 710f86: jmp 0x713cc5
      case 0x710f8b:
        R.ecx = (((R.esp + 0x36) | 0)) | 0; // 710f8b: lea ecx, [esp + 0x36]
        R.push(0x1); // 710f8f: push 1
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 710f91: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 710f95: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 710f96: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 710f9c: push edx
        R.push((R.esi >>> 0)); // 710f9d: push esi
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 710f9e: call 0x6c2be0
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 710fa3: mov eax, dword ptr [esp + 0x74]
        R.ecx = ((R.esi >>> 0)) | 0; // 710fa7: mov ecx, esi
        R.push((R.eax >>> 0)); // 710fa9: push eax
        R.call(0x715f50, { n: 1, thisEcx: true, calleeClean: true }); // 710faa: call 0x715f50
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710faf: mov bl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 710fb2: mov cl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 710fb4: test bl, bl
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 710fb6: mov byte ptr [esp + 0x74], cl
        if (!R.zf) { pc = 0x710fca; continue; } // 710fba: jne 0x710fca
        pc = 0x710fbc; continue;
      case 0x710fbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710fbc: mov al, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710fc2: mov dl, byte ptr [esp + 0x36]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 710fc6: cmp al, dl
        if (!R.cLE) { pc = 0x710fdd; continue; } // 710fc8: jg 0x710fdd
        pc = 0x710fca; continue;
      case 0x710fca:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 710fca: cmp bl, 1
        if (!R.zf) { pc = 0x71101c; continue; } // 710fcd: jne 0x71101c
        pc = 0x710fcf; continue;
      case 0x710fcf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710fcf: mov dl, byte ptr [esp + 0x36]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 710fd3: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 710fd9: cmp al, dl
        if (!R.cL) { pc = 0x71101c; continue; } // 710fdb: jge 0x71101c
        pc = 0x710fdd; continue;
      case 0x710fdd:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 710fdd: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 710fe4: movsx ecx, cl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 710fe7: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 710fe9: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 710fea: mov ecx, eax
        R.eax = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 710fec: movsx eax, byte ptr [esi + 0x103]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710ff3: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 710ff5: sub ecx, edx
        R.edx = (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) << 24 >> 24)) | 0; // 710ff7: movsx edx, byte ptr [esp + 0x36]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 710ffc: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 710ffe: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 710fff: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711001: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711003: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711006: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 711009: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 71100c: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 71100e: fld dword ptr [eax*4 + 0xa15e44]
        R.m.wf32(((R.esp + 0x90) | 0) >>> 0, R.st[0]); R.fpop(); // 711015: fstp dword ptr [esp + 0x90]
        pc = 0x71101c; continue;
      case 0x71101c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71101c: mov dl, byte ptr [esi + 0x103]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711022: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 711028: push 0
        R.push((R.ebx >>> 0)); // 71102a: push ebx
        R.push((R.edx >>> 0)); // 71102b: push edx
        R.call(0x6cb700, { n: 3, thisEcx: true, calleeClean: true }); // 71102c: call 0x6cb700
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711031: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 711037: push esi
        R.m.w8(((R.esp + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 711038: mov byte ptr [esp + 0x57], al
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 71103c: mov byte ptr [esp + 0x2b], 0
        R.call(0x6cb780, { n: 1, thisEcx: true, calleeClean: true }); // 711041: call 0x6cb780
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711046: mov bl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711049: mov cl, byte ptr [esi + 0x102]
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71104f: mov byte ptr [esp + 0x68], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711053: mov al, byte ptr [esi + 0x103]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 711059: test bl, bl
        R.push(0x1); // 71105b: push 1
        R.push((R.eax >>> 0)); // 71105d: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71105e: sete dl
        R.push((R.ecx >>> 0)); // 711061: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711062: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 711068: push edx
        R.call(0x6c3950, { n: 4, thisEcx: true, calleeClean: true }); // 711069: call 0x6c3950
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71106e: mov bl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711071: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711077: mov cl, byte ptr [esi + 0x102]
        R.push(0x1); // 71107d: push 1
        R.m.wf32(((R.esp + 0x64) | 0) >>> 0, R.st[0]); R.fpop(); // 71107f: fstp dword ptr [esp + 0x64]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 711083: test bl, bl
        R.push((R.eax >>> 0)); // 711085: push eax
        R.push((R.ecx >>> 0)); // 711086: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711087: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71108d: sete dl
        R.push((R.edx >>> 0)); // 711090: push edx
        R.call(0x6c3a00, { n: 4, thisEcx: true, calleeClean: true }); // 711091: call 0x6c3a00
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711096: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711099: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71109f: test dl, dl
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7110a1: mov byte ptr [esp + 0x2f], al
        R.m.w8(((R.esp + 0x49) | 0) >>> 0, 0x0); // 7110a5: mov byte ptr [esp + 0x49], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7110aa: sete al
        R.push((R.eax >>> 0)); // 7110ad: push eax
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, 0x0); // 7110ae: mov dword ptr [esp + 0x50], 0
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 7110b6: call 0x6ce110
        R.ecx = (((R.esp + 0x6e) | 0)) | 0; // 7110bb: lea ecx, [esp + 0x6e]
        R.ebp = ((R.eax >>> 0)) | 0; // 7110bf: mov ebp, eax
        R.push(0x0); // 7110c1: push 0
        R.edx = (((R.esp + 0x71) | 0)) | 0; // 7110c3: lea edx, [esp + 0x71]
        R.push((R.ecx >>> 0)); // 7110c7: push ecx
        R.eax = (((R.esp + 0x77) | 0)) | 0; // 7110c8: lea eax, [esp + 0x77]
        R.push((R.edx >>> 0)); // 7110cc: push edx
        R.ecx = (((R.esp + 0x57) | 0)) | 0; // 7110cd: lea ecx, [esp + 0x57]
        R.push((R.eax >>> 0)); // 7110d1: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7110d2: mov al, byte ptr [esi + 0x27]
        R.edx = (((R.esp + 0x5a) | 0)) | 0; // 7110d5: lea edx, [esp + 0x5a]
        R.push((R.ecx >>> 0)); // 7110d9: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7110da: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7110e0: push edx
        R.push((R.eax >>> 0)); // 7110e1: push eax
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 7110e2: call 0x6ce310
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 7110e7: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x711339; continue; } // 7110ef: je 0x711339
        pc = 0x7110f5; continue;
      case 0x7110f5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7110f5: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 7110fb: cmp byte ptr [ecx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x7111ef; continue; } // 711102: je 0x7111ef
        pc = 0x711108; continue;
      case 0x711108:
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 711108: lea edx, [esp + 0x78]
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 71110c: lea eax, [esp + 0x70]
        R.push((R.edx >>> 0)); // 711110: push edx
        R.push((R.eax >>> 0)); // 711111: push eax
        R.push((R.esi >>> 0)); // 711112: push esi
        R.call(0x6bcbd0, { n: 3, thisEcx: true, calleeClean: true }); // 711113: call 0x6bcbd0
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 711118: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 71111a: test bl, bl
        R.m.w8(((R.esp + 0x49) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 71111c: mov byte ptr [esp + 0x49], bl
        if (!R.zf) { pc = 0x711159; continue; } // 711120: jne 0x711159
        pc = 0x711122; continue;
      case 0x711122:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 711122: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 3.5); R.fpop(); // 711126: fcomp qword ptr [0x968e38]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71112c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71112e: test ah, 0x41
        if (!R.zf) { pc = 0x71113b; continue; } // 711131: jne 0x71113b
        pc = 0x711133; continue;
      case 0x711133:
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x40600000); // 711133: mov dword ptr [esp + 0x60], 0x40600000
        pc = 0x71113b; continue;
      case 0x71113b:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 71113b: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 60.0; // 71113f: fmul dword ptr [0x96d7b0]
        R.st[0] = R.st[0] + 57.0; // 711145: fadd dword ptr [0x96d844]
        R.ftol(); // 71114b: call 0x945640
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 711150: mov word ptr [esi + 0x29], ax
        pc = 0x7111f9; continue; // 711154: jmp 0x7111f9
      case 0x711159:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 711159: mov eax, dword ptr [esp + 0x70]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 71115d: test ax, ax
        if (!R.cL) { pc = 0x711168; continue; } // 711160: jge 0x711168
        pc = 0x711162; continue;
      case 0x711162:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 711162: xor eax, eax
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 711164: mov dword ptr [esp + 0x70], eax
        pc = 0x711168; continue;
      case 0x711168:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 711168: movsx eax, ax
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71116b: movsx ecx, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 71116e: imul ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 711171: imul ecx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 711174: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 711178: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.75; // 71117c: fmul qword ptr [0x969040]
        R.st[0] = -R.st[0]; // 711182: fchs 
        R.ftol(); // 711184: call 0x945640
        R.sub((R.eax >>> 0), 0xfffffe0c, 32); // 711189: cmp eax, 0xfffffe0c
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 71118e: mov dword ptr [esp + 0x58], eax
        if (!R.cL) { pc = 0x7111cb; continue; } // 711192: jge 0x7111cb
        pc = 0x711194; continue;
      case 0x711194:
        R.ecx = (((R.eax + 0x1f4) | 0)) | 0; // 711194: lea ecx, [eax + 0x1f4]
        R.eax = (0x55555556) | 0; // 71119a: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 71119f: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 7111a1: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7111a3: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7111a6: add edx, eax
        R.push((R.edx >>> 0)); // 7111a8: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7111a9: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), 0x1f4, 32)) | 0; // 7111ae: sub eax, 0x1f4
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7111b3: add esp, 4
        R.sub((R.eax >>> 0), 0xfffff830, 32); // 7111b6: cmp eax, 0xfffff830
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 7111bb: mov dword ptr [esp + 0x58], eax
        if (!R.cL) { pc = 0x7111cb; continue; } // 7111bf: jge 0x7111cb
        pc = 0x7111c1; continue;
      case 0x7111c1:
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0xfffff830); // 7111c1: mov dword ptr [esp + 0x58], 0xfffff830
        pc = 0x7111da; continue; // 7111c9: jmp 0x7111da
      case 0x7111cb:
        R.sub((R.eax >>> 0), 0x7d00, 32); // 7111cb: cmp eax, 0x7d00
        if (R.cLE) { pc = 0x7111da; continue; } // 7111d0: jle 0x7111da
        pc = 0x7111d2; continue;
      case 0x7111d2:
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, 0x7d00); // 7111d2: mov dword ptr [esp + 0x58], 0x7d00
        pc = 0x7111da; continue;
      case 0x7111da:
        R.fpush(R.m.s32(((R.esp + 0x58) | 0) >>> 0)); // 7111da: fild dword ptr [esp + 0x58]
        R.st[0] = R.st[0] * 0.75; // 7111de: fmul qword ptr [0x969040]
        R.ftol(); // 7111e4: call 0x945640
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7111e9: mov word ptr [esi + 0x29], ax
        pc = 0x7111f9; continue; // 7111ed: jmp 0x7111f9
      case 0x7111ef:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7111ef: mov bl, byte ptr [esp + 0x49]
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, 0xc8); // 7111f3: mov word ptr [esi + 0x29], 0xc8
        pc = 0x7111f9; continue;
      case 0x7111f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7111f9: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7111fc: cmp al, 1
        if (!R.zf) { pc = 0x711209; continue; } // 7111fe: jne 0x711209
        pc = 0x711200; continue;
      case 0x711200:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711200: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x71123f; continue; } // 711207: jge 0x71123f
        pc = 0x711209; continue;
      case 0x711209:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711209: test al, al
        if (!R.zf) { pc = 0x711218; continue; } // 71120b: jne 0x711218
        pc = 0x71120d; continue;
      case 0x71120d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 71120d: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x71123f; continue; } // 711214: jl 0x71123f
        pc = 0x711216; continue;
      case 0x711216:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711216: test al, al
        pc = 0x711218; continue;
      case 0x711218:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711218: mov dl, byte ptr [esi + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71121e: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 711224: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 711227: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xb, 32)) | 0; // 711228: and ecx, 0xb
        R.push((R.ecx >>> 0)); // 71122b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71122c: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x4); // 711232: push 4
        R.push((R.edx >>> 0)); // 711234: push edx
        R.push((R.eax >>> 0)); // 711235: push eax
        R.call(0x6cc070, { n: 4, thisEcx: true, calleeClean: true }); // 711236: call 0x6cc070
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71123b: mov byte ptr [esp + 0x27], al
        pc = 0x71123f; continue;
      case 0x71123f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71123f: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711242: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711244: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x7112c6; continue; } // 71124a: jne 0x7112c6
        pc = 0x71124c; continue;
      case 0x71124c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71124c: cmp al, 2
        if (R.cL) { pc = 0x711264; continue; } // 71124e: jl 0x711264
        pc = 0x711250; continue;
      case 0x711250:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711250: cmp al, 6
        if (!R.cLE) { pc = 0x711264; continue; } // 711252: jg 0x711264
        pc = 0x711254; continue;
      case 0x711254:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711254: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 71125a: cmp cl, 0xa
        if (R.cL) { pc = 0x711264; continue; } // 71125d: jl 0x711264
        pc = 0x71125f; continue;
      case 0x71125f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 71125f: cmp cl, 0xb
        if (R.cLE) { pc = 0x7112dd; continue; } // 711262: jle 0x7112dd
        pc = 0x711264; continue;
      case 0x711264:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 711264: lea ecx, [esp + 0x28]
        R.push(0xffffffff); // 711268: push -1
        R.edx = (((R.esp + 0x9c) | 0)) | 0; // 71126a: lea edx, [esp + 0x9c]
        R.push((R.ecx >>> 0)); // 711271: push ecx
        R.push((R.edx >>> 0)); // 711272: push edx
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 711273: lea ecx, [esp + 0xa0]
        R.edx = (((R.esp + 0x60) | 0)) | 0; // 71127a: lea edx, [esp + 0x60]
        R.push((R.ecx >>> 0)); // 71127e: push ecx
        R.push((R.edx >>> 0)); // 71127f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711280: mov dl, byte ptr [esi + 0x103]
        R.ecx = (((R.esp + 0xa0) | 0)) | 0; // 711286: lea ecx, [esp + 0xa0]
        R.push((R.ecx >>> 0)); // 71128d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71128e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 711294: push edx
        R.push((R.eax >>> 0)); // 711295: push eax
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 711296: call 0x6c6a30
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 71129b: movsx ecx, byte ptr [esp + 0x27]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 7112a0: mov dword ptr [esp + 0x58], eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7112a4: movsx eax, bl
        R.ecx = (((R.eax + R.ecx + 0x4) | 0)) | 0; // 7112a7: lea ecx, [eax + ecx + 4]
        R.eax = (0x66666667) | 0; // 7112ab: mov eax, 0x66666667
        { const p = BigInt(((R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 7112b0: imul ecx, dword ptr [esp + 0x28]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7112b5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 7112b7: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 7112b9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7112bb: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7112be: add edx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 7112c0: mov dword ptr [esp + 0x30], edx
        pc = 0x71133f; continue; // 7112c4: jmp 0x71133f
      case 0x7112c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7112c6: cmp al, 2
        if (R.cL) { pc = 0x711264; continue; } // 7112c8: jl 0x711264
        pc = 0x7112ca; continue;
      case 0x7112ca:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7112ca: cmp al, 6
        if (!R.cLE) { pc = 0x711264; continue; } // 7112cc: jg 0x711264
        pc = 0x7112ce; continue;
      case 0x7112ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7112ce: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7112d4: test cl, cl
        if (R.cL) { pc = 0x711264; continue; } // 7112d6: jl 0x711264
        pc = 0x7112d8; continue;
      case 0x7112d8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7112d8: cmp cl, 1
        if (!R.cLE) { pc = 0x711264; continue; } // 7112db: jg 0x711264
        pc = 0x7112dd; continue;
      case 0x7112dd:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7112dd: lea edx, [esp + 0x28]
        R.push(0xffffffff); // 7112e1: push -1
        R.push((R.edx >>> 0)); // 7112e3: push edx
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 7112e4: lea edx, [esp + 0xa0]
        R.push((R.edx >>> 0)); // 7112eb: push edx
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 7112ec: lea edx, [esp + 0xa0]
        R.push((R.edx >>> 0)); // 7112f3: push edx
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 7112f4: lea edx, [esp + 0x64]
        R.push((R.edx >>> 0)); // 7112f8: push edx
        R.edx = (((R.esp + 0xa0) | 0)) | 0; // 7112f9: lea edx, [esp + 0xa0]
        R.push((R.edx >>> 0)); // 711300: push edx
        R.push((R.ecx >>> 0)); // 711301: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711302: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 711308: push eax
        R.call(0x6c6a30, { n: 8, thisEcx: true, calleeClean: true }); // 711309: call 0x6c6a30
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 71130e: movsx ecx, byte ptr [esp + 0x27]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 711313: mov dword ptr [esp + 0x58], eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711317: movsx eax, bl
        R.ecx = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 71131a: lea ecx, [eax + ecx + 2]
        R.eax = (0x66666667) | 0; // 71131e: mov eax, 0x66666667
        { const p = BigInt(((R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 711323: imul ecx, dword ptr [esp + 0x28]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 711328: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 71132a: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 71132c: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 71132e: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 711331: add edx, eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 711333: mov dword ptr [esp + 0x30], edx
        pc = 0x71133f; continue; // 711337: jmp 0x71133f
      case 0x711339:
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, 0x15e); // 711339: mov word ptr [esi + 0x29], 0x15e
        pc = 0x71133f; continue;
      case 0x71133f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71133f: mov al, byte ptr [esi + 0x27]
        R.m.w16(((R.esi + 0x29) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0x46, 16)); // 711342: add word ptr [esi + 0x29], 0x46
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711347: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 711349: sete cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71134c: movsx eax, cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 71134f: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 711352: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 711355: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 711357: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71135a: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 71135d: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711360: mov eax, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.edx + R.eax + 0x9766) | 0) >>> 0)) | 0; // 711366: mov eax, dword ptr [edx + eax + 0x9766]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 71136d: test ah, 4
        if (R.zf) { pc = 0x711442; continue; } // 711370: je 0x711442
        pc = 0x711376; continue;
      case 0x711376:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711376: mov bl, byte ptr [esi + 0x106]
        R.push(0x5); // 71137c: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71137e: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711383: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711386: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 711389: cmp ecx, eax
        if (R.cLE) { pc = 0x711442; continue; } // 71138b: jle 0x711442
        pc = 0x711391; continue;
      case 0x711391:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711391: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711394: mov al, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71139a: test dl, dl
        if (!R.zf) { pc = 0x7113bc; continue; } // 71139c: jne 0x7113bc
        pc = 0x71139e; continue;
      case 0x71139e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71139e: cmp al, 2
        if (R.cL) { pc = 0x7113d3; continue; } // 7113a0: jl 0x7113d3
        pc = 0x7113a2; continue;
      case 0x7113a2:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7113a2: cmp al, 6
        if (!R.cLE) { pc = 0x7113d3; continue; } // 7113a4: jg 0x7113d3
        pc = 0x7113a6; continue;
      case 0x7113a6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7113a6: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7113ac: cmp cl, 0xa
        if (R.cL) { pc = 0x7113d3; continue; } // 7113af: jl 0x7113d3
        pc = 0x7113b1; continue;
      case 0x7113b1:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 7113b1: cmp cl, 0xb
        if (R.cLE) { pc = 0x711442; continue; } // 7113b4: jle 0x711442
        pc = 0x7113ba; continue;
      case 0x7113ba:
        pc = 0x7113d3; continue; // 7113ba: jmp 0x7113d3
      case 0x7113bc:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7113bc: cmp al, 2
        if (R.cL) { pc = 0x7113d3; continue; } // 7113be: jl 0x7113d3
        pc = 0x7113c0; continue;
      case 0x7113c0:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7113c0: cmp al, 6
        if (!R.cLE) { pc = 0x7113d3; continue; } // 7113c2: jg 0x7113d3
        pc = 0x7113c4; continue;
      case 0x7113c4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7113c4: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7113ca: test cl, cl
        if (R.cL) { pc = 0x7113d3; continue; } // 7113cc: jl 0x7113d3
        pc = 0x7113ce; continue;
      case 0x7113ce:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7113ce: cmp cl, 1
        if (R.cLE) { pc = 0x711442; continue; } // 7113d1: jle 0x711442
        pc = 0x7113d3; continue;
      case 0x7113d3:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 7113d3: cmp dl, 1
        if (!R.zf) { pc = 0x7113f0; continue; } // 7113d6: jne 0x7113f0
        pc = 0x7113d8; continue;
      case 0x7113d8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7113d8: cmp al, 2
        if (R.cL) { pc = 0x711406; continue; } // 7113da: jl 0x711406
        pc = 0x7113dc; continue;
      case 0x7113dc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7113dc: cmp al, 6
        if (!R.cLE) { pc = 0x711406; continue; } // 7113de: jg 0x711406
        pc = 0x7113e0; continue;
      case 0x7113e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7113e0: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7113e6: cmp al, 0xa
        if (R.cL) { pc = 0x711406; continue; } // 7113e8: jl 0x711406
        pc = 0x7113ea; continue;
      case 0x7113ea:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7113ea: cmp al, 0xb
        if (R.cLE) { pc = 0x711442; continue; } // 7113ec: jle 0x711442
        pc = 0x7113ee; continue;
      case 0x7113ee:
        pc = 0x711406; continue; // 7113ee: jmp 0x711406
      case 0x7113f0:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7113f0: cmp al, 2
        if (R.cL) { pc = 0x711406; continue; } // 7113f2: jl 0x711406
        pc = 0x7113f4; continue;
      case 0x7113f4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7113f4: cmp al, 6
        if (!R.cLE) { pc = 0x711406; continue; } // 7113f6: jg 0x711406
        pc = 0x7113f8; continue;
      case 0x7113f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7113f8: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7113fe: test al, al
        if (R.cL) { pc = 0x711406; continue; } // 711400: jl 0x711406
        pc = 0x711402; continue;
      case 0x711402:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711402: cmp al, 1
        if (R.cLE) { pc = 0x711442; continue; } // 711404: jle 0x711442
        pc = 0x711406; continue;
      case 0x711406:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 711406: cmp dl, 1
        if (!R.zf) { pc = 0x711414; continue; } // 711409: jne 0x711414
        pc = 0x71140b; continue;
      case 0x71140b:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 71140b: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x711442; continue; } // 711412: jge 0x711442
        pc = 0x711414; continue;
      case 0x711414:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 711414: test dl, dl
        if (!R.zf) { pc = 0x711421; continue; } // 711416: jne 0x711421
        pc = 0x711418; continue;
      case 0x711418:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711418: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x711442; continue; } // 71141f: jl 0x711442
        pc = 0x711421; continue;
      case 0x711421:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 711421: mov eax, dword ptr [esp + 0x30]
        R.ecx = (0xfa0) | 0; // 711425: mov ecx, 0xfa0
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 71142a: sub ecx, eax
        R.edx = R.eax < 0 ? -1 : 0; // 71142c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71142d: sub eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 71142f: mov dword ptr [esp + 0x14], ecx
        R.edx = ((R.eax >>> 0)) | 0; // 711433: mov edx, eax
        R.eax = (0x7d0) | 0; // 711435: mov eax, 0x7d0
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 71143a: sar edx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71143c: sub eax, edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 71143e: mov dword ptr [esp + 0x44], eax
        pc = 0x711442; continue;
      case 0x711442:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711442: mov eax, dword ptr [esi + 0x19e]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711448: fld dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71144c: mov al, byte ptr [eax + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 711452: cmp al, 4
        if (!R.zf) { pc = 0x7114c8; continue; } // 711454: jne 0x7114c8
        pc = 0x711456; continue;
      case 0x711456:
        R.fcom(R.st[0], 1.0); R.fpop(); // 711456: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71145c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 71145e: test ah, 1
        if (!R.zf) { pc = 0x711492; continue; } // 711461: jne 0x711492
        pc = 0x711463; continue;
      case 0x711463:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711463: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711469: test al, al
        if (R.zf) { pc = 0x711471; continue; } // 71146b: je 0x711471
        pc = 0x71146d; continue;
      case 0x71146d:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 71146d: cmp al, 0xb
        if (!R.zf) { pc = 0x711485; continue; } // 71146f: jne 0x711485
        pc = 0x711471; continue;
      case 0x711471:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 711471: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 711478: sub eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 71147b: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71147c: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71147e: sub eax, edx
        R.sub((R.eax >>> 0), 0x1, 32); // 711480: cmp eax, 1
        if (R.zf) { pc = 0x711492; continue; } // 711483: je 0x711492
        pc = 0x711485; continue;
      case 0x711485:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffec78); // 711485: mov dword ptr [esp + 0x10], 0xffffec78
        pc = 0x7116a7; continue; // 71148d: jmp 0x7116a7
      case 0x711492:
        R.eax = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 711492: movsx eax, byte ptr [esp + 0x27]
        R.fpush(R.f32(((R.esi + 0xa9) | 0))); // 711497: fld dword ptr [esi + 0xa9]
        R.st[0] = R.st[0] * 75.0; // 71149d: fmul dword ptr [0x96d750]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7114a3: lea ecx, [eax + eax*2]
        R.st[0] = R.st[0] + 2500.0; // 7114a6: fadd dword ptr [0x968dac]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7114ac: lea edx, [eax + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7114af: shl edx, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 7114b2: mov dword ptr [esp + 0x28], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 7114b6: fisub dword ptr [esp + 0x28]
        R.ftol(); // 7114ba: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7114bf: mov dword ptr [esp + 0x10], eax
        pc = 0x7116a7; continue; // 7114c3: jmp 0x7116a7
      case 0x7114c8:
        R.fcom(R.st[0], 1.5); R.fpop(); // 7114c8: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7114ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7114d0: test ah, 0x41
        if (R.zf) { pc = 0x71151f; continue; } // 7114d3: je 0x71151f
        pc = 0x7114d5; continue;
      case 0x7114d5:
        R.eax = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7114d5: movsx eax, byte ptr [esp + 0x27]
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 7114da: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 100.0; // 7114e0: fmul dword ptr [0x968960]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7114e6: lea ecx, [eax + eax*2]
        R.st[0] = R.st[0] + 3000.0; // 7114e9: fadd dword ptr [0x96d408]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7114ef: lea edx, [eax + ecx*8]
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7114f2: movsx eax, word ptr [esi + 0x29]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7114f6: shl edx, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 7114f9: mov dword ptr [esp + 0x28], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 7114fd: fisub dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 711501: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 711505: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 1.2; // 711509: fmul qword ptr [0x968978]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 71150f: faddp st(1)
        R.ftol(); // 711511: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 711516: mov dword ptr [esp + 0x10], eax
        pc = 0x7116a7; continue; // 71151a: jmp 0x7116a7
      case 0x71151f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71151f: mov bl, byte ptr [esi + 0x109]
        R.push(0x3); // 711525: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711527: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71152c: movsx ecx, bl
        R.edi = ((R.eax >>> 0)) | 0; // 71152f: mov edi, eax
        R.eax = (0x92492493) | 0; // 711531: mov eax, 0x92492493
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 711536: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 711538: add edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71153a: add esp, 4
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 71153d: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 711540: mov ecx, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 711542: add edx, edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 711544: shr ecx, 0x1f
        R.edx = (((R.ecx + R.edx + 0x3) | 0)) | 0; // 711547: lea edx, [ecx + edx + 3]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 71154b: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 71154f: fild dword ptr [esp + 0x28]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 711553: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711557: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 711559: test ah, 0x41
        if (!R.zf) { pc = 0x71169f; continue; } // 71155c: jne 0x71169f
        pc = 0x711562; continue;
      case 0x711562:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 711562: cmp byte ptr [esp + 0x2bc], 4
        if (!R.zf) { pc = 0x711587; continue; } // 71156a: jne 0x711587
        pc = 0x71156c; continue;
      case 0x71156c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71156c: mov bl, byte ptr [esi + 0x109]
        R.push(0x32); // 711572: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711574: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711579: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71157c: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 71157f: cmp ecx, eax
        if (R.cLE) { pc = 0x71169f; continue; } // 711581: jle 0x71169f
        pc = 0x711587; continue;
      case 0x711587:
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 711587: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x88) | 0)) | 0; // 71158b: lea eax, [esp + 0x88]
        R.push((R.edx >>> 0)); // 711592: push edx
        R.push((R.eax >>> 0)); // 711593: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 711594: mov ecx, esi
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 711596: call 0x700bd0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71159b: mov bl, byte ptr [esi + 0x106]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7115a1: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 75.0; // 7115a5: fmul dword ptr [0x96d750]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7115ab: movsx ecx, bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7115ae: shl ecx, 2
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7115b1: mov dword ptr [esp + 0x28], ecx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x28) | 0) >>> 0); // 7115b5: fisub dword ptr [esp + 0x28]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7115b9: movsx edi, ax
        R.ftol(); // 7115bc: call 0x945640
        R.push((R.eax >>> 0)); // 7115c1: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7115c2: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 7115c7: mov edx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7115c9: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 7115cc: shl eax, 2
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7115cf: mov dword ptr [esp + 0x2c], eax
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 7115d3: fild dword ptr [esp + 0x2c]
        R.fpush(R.f32(((R.esp + 0x1c) | 0))); // 7115d7: fld dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 75.0; // 7115db: fmul dword ptr [0x96d750]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 7115e1: mov dword ptr [esp + 0x2c], edx
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 7115e5: fsubp st(1)
        R.ftol(); // 7115e7: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7115ec: mov ecx, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7115f0: add ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 7115f2: neg ecx
        R.push((R.ecx >>> 0)); // 7115f4: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7115f5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7115fa: add esp, 8
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7115fd: add eax, edi
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7115ff: test edi, edi
        R.m.w32(((R.esp + 0xa4) | 0) >>> 0, (R.eax >>> 0)); // 711601: mov dword ptr [esp + 0xa4], eax
        R.m.w8(((R.esp + 0x37) | 0) >>> 0, 0x1); // 711608: mov byte ptr [esp + 0x37], 1
        if (R.cLE) { pc = 0x71167d; continue; } // 71160d: jle 0x71167d
        pc = 0x71160f; continue;
      case 0x71160f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71160f: mov al, byte ptr [esi + 0x109]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711615: cmp al, 1
        if (!R.cL) { pc = 0x711623; continue; } // 711617: jge 0x711623
        pc = 0x711619; continue;
      case 0x711619:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 711619: mov dword ptr [esp + 0x10], 1
        pc = 0x71162a; continue; // 711621: jmp 0x71162a
      case 0x711623:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711623: movsx edx, al
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 711626: mov dword ptr [esp + 0x10], edx
        pc = 0x71162a; continue;
      case 0x71162a:
        R.eax = ((R.edi >>> 0)) | 0; // 71162a: mov eax, edi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 71162c: imul eax, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 71162f: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 711633: fild dword ptr [esp + 0x28]
        R.ecx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 711637: movsx ecx, byte ptr [esp + 0x27]
        R.st[0] = R.st[0] * 0.3333333333333333; // 71163c: fmul qword ptr [0x968a80]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711642: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 711646: fmul dword ptr [esp + 0x18]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 71164a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 711651: sub eax, ecx
        R.st[0] = R.st[0] * 4000.0; // 711653: fmul dword ptr [0x96d40c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 711659: lea eax, [eax + eax*4]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 71165c: fidiv dword ptr [esp + 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 711660: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 711663: shl ecx, 2
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 711666: mov dword ptr [esp + 0x28], ecx
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 71166a: fsubp st(1)
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 71166c: fild dword ptr [esp + 0x28]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 711670: fsubp st(1)
        R.ftol(); // 711672: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 711677: mov dword ptr [esp + 0x10], eax
        pc = 0x7116a7; continue; // 71167b: jmp 0x7116a7
      case 0x71167d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71167d: mov al, byte ptr [esi + 0x106]
        R.edx = (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) << 24 >> 24)) | 0; // 711683: movsx edx, byte ptr [esi + 0x10b]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71168a: movsx eax, al
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71168d: add edx, eax
        R.eax = (((R.edx * 4 + 0x2) | 0)) | 0; // 71168f: lea eax, [edx*4 + 2]
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 711696: imul eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 711699: mov dword ptr [esp + 0x10], eax
        pc = 0x7116a7; continue; // 71169d: jmp 0x7116a7
      case 0x71169f:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xfffffe0c); // 71169f: mov dword ptr [esp + 0x10], 0xfffffe0c
        pc = 0x7116a7; continue;
      case 0x7116a7:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7116a7: movsx edx, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7116ab: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + R.ecx + 0x1ab) | 0) >>> 0), 0x5, 8); // 7116b1: cmp byte ptr [edx + ecx + 0x1ab], 5
        if (!R.zf) { pc = 0x711729; continue; } // 7116b9: jne 0x711729
        pc = 0x7116bb; continue;
      case 0x7116bb:
        R.edx = (((R.m.u8(((R.esp + 0x4a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7116bb: movsx edx, byte ptr [esp + 0x4a]
        R.eax = (((R.m.u8(((R.esp + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7116c0: movsx eax, byte ptr [esp + 0x4b]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7116c5: sub eax, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7116c7: test ecx, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7116c9: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7116cc: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7116cf: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7116d3: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7116d6: lea eax, [eax + eax*4]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 7116d9: lea eax, [edx + eax*8]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7116dc: mov edx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7116e0: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 7116e4: lea eax, [edx + edx]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 7116e7: mov dword ptr [esp + 0x30], eax
        if (R.zf) { pc = 0x7116f9; continue; } // 7116eb: je 0x7116f9
        pc = 0x7116ed; continue;
      case 0x7116ed:
        R.push((R.esi >>> 0)); // 7116ed: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7116ee: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7116f3: cmp ax, 1
        if (R.zf) { pc = 0x711761; continue; } // 7116f7: je 0x711761
        pc = 0x7116f9; continue;
      case 0x7116f9:
        R.ecx = (((R.m.u8(((R.esp + 0x4a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7116f9: movsx ecx, byte ptr [esp + 0x4a]
        R.eax = (((R.m.u8(((R.esp + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 7116fe: movsx eax, byte ptr [esp + 0x4b]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 711703: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 711705: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 711708: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 71170b: movsx ecx, byte ptr [eax + 0x5b]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 71170f: add edx, ecx
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 711711: shl edx, 1
        R.push((R.edx >>> 0)); // 711713: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711714: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711719: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 71171c: cmp eax, 1
        if (!R.cL) { pc = 0x711761; continue; } // 71171f: jge 0x711761
        pc = 0x711721; continue;
      case 0x711721:
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0x100) | 0) >>> 0), -1, 8)); // 711721: dec byte ptr [esi + 0x100]
        pc = 0x711761; continue; // 711727: jmp 0x711761
      case 0x711729:
        R.ecx = (((R.m.u8(((R.esp + 0x4a) | 0) >>> 0)) << 24 >> 24)) | 0; // 711729: movsx ecx, byte ptr [esp + 0x4a]
        R.eax = (((R.m.u8(((R.esp + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 71172e: movsx eax, byte ptr [esp + 0x4b]
        R.edx = (((R.ecx + -0x2) | 0)) | 0; // 711733: lea edx, [ecx - 2]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 711736: cmp edx, eax
        if (R.cLE) { pc = 0x711761; continue; } // 711738: jle 0x711761
        pc = 0x71173a; continue;
      case 0x71173a:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 71173a: sub eax, ecx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 71173c: add eax, 2
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 71173f: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 711742: lea eax, [eax + ecx*8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 711745: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 711748: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 71174b: mov eax, dword ptr [esp + 0x10]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 71174f: lea ecx, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 711752: mov edx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 711756: mov dword ptr [esp + 0x10], ecx
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 71175a: lea eax, [edx + edx]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 71175d: mov dword ptr [esp + 0x30], eax
        pc = 0x711761; continue;
      case 0x711761:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711761: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 711767: cmp byte ptr [ecx + 0x8ea9], 4
        if (!R.cL) { pc = 0x7118ea; continue; } // 71176e: jge 0x7118ea
        pc = 0x711774; continue;
      case 0x711774:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711774: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 711778: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71177e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 711780: test ah, 0x41
        if (!R.zf) { pc = 0x7118ea; continue; } // 711783: jne 0x7118ea
        pc = 0x711789; continue;
      case 0x711789:
        R.sub(R.m.u8(((R.esp + 0x68) | 0) >>> 0), 0x2, 8); // 711789: cmp byte ptr [esp + 0x68], 2
        if (!R.zf) { pc = 0x711806; continue; } // 71178e: jne 0x711806
        pc = 0x711790; continue;
      case 0x711790:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711790: fld dword ptr [esp + 0x18]
        R.ftol(); // 711794: call 0x945640
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 711799: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 71179d: fild dword ptr [esp + 0x28]
        R.fpush(3.0); // 7117a1: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 7117a7: call 0x945ff0
        R.m.wf64(((R.esp + 0x9c) | 0) >>> 0, R.st[0]); R.fpop(); // 7117ac: fstp qword ptr [esp + 0x9c]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 7117b3: fld dword ptr [esi + 0x95]
        R.m.wf32(((R.esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 7117b9: fstp dword ptr [esp + 0x28]
        R.push(0x4); // 7117bd: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7117bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7117c4: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7117c7: inc eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7117c8: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7117cc: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 7117d0: fld dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x28) | 0)); // 7117d4: fmul dword ptr [esp + 0x28]
        R.st[0] = R.st[0] + 1.0; // 7117d8: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 0.5; // 7117de: fmul qword ptr [0x968968]
        R.ftol(); // 7117e4: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7117e9: movsx edx, ax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7117ec: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7117f0: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7117f4: fmulp st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x9c) | 0)); // 7117f6: fmul qword ptr [esp + 0x9c]
        R.ftol(); // 7117fd: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 711802: add dword ptr [esp + 0x14], eax
        pc = 0x711806; continue;
      case 0x711806:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711806: mov al, byte ptr [ebp + 0x102]
        R.edi = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 71180c: movsx edi, byte ptr [esi + 0x102]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711813: movsx ecx, al
        R.eax = ((R.edi >>> 0)) | 0; // 711816: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 711818: sub eax, ecx
        R.ebx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 71181a: movsx ebx, byte ptr [esi + 0x103]
        R.edx = R.eax < 0 ? -1 : 0; // 711821: cdq 
        R.ecx = ((R.eax >>> 0)) | 0; // 711822: mov ecx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 711824: mov eax, ebx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 711826: xor ecx, edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 711828: sub ecx, edx
        R.edx = (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 71182a: movsx edx, byte ptr [ebp + 0x103]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711831: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 711833: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 711834: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711836: sub eax, edx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711838: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71183b: movsx ecx, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 71183e: lea eax, [eax + eax*8]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 711841: add eax, ecx
        R.fpush(R.f32(((R.eax * 4 + 0xa15e44) | 0))); // 711843: fld dword ptr [eax*4 + 0xa15e44]
        R.fcom(R.st[0], 0.0); R.fpop(); // 71184a: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711850: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 711852: test ah, 0x40
        if (R.zf) { pc = 0x7118ea; continue; } // 711855: je 0x7118ea
        pc = 0x71185b; continue;
      case 0x71185b:
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 71185b: lea edx, [edi + edi*2]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 71185e: xor ecx, ecx
        R.ebx = (((R.ebx + R.edx * 4) | 0)) | 0; // 711860: lea ebx, [ebx + edx*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711863: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 711866: test dl, dl
        R.eax = (((R.ebx + R.ebx * 4) | 0)) | 0; // 711868: lea eax, [ebx + ebx*4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71186b: sete cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 71186e: lea eax, [eax + eax*8]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 711871: lea edx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711874: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + R.eax + 0x21b6) | 0) >>> 0), 0x1, 8); // 71187a: cmp byte ptr [edx + eax + 0x21b6], 1
        if (!R.zf) { pc = 0x7118ea; continue; } // 711882: jne 0x7118ea
        pc = 0x711884; continue;
      case 0x711884:
        R.fpush(R.f32(((R.esi + 0x99) | 0))); // 711884: fld dword ptr [esi + 0x99]
        R.st[0] = R.st[0] * 10.0; // 71188a: fmul dword ptr [0x968a78]
        R.ftol(); // 711890: call 0x945640
        R.push((R.eax >>> 0)); // 711895: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711896: call 0x90cfc0
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 71189b: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 10.0; // 7118a1: fmul dword ptr [0x968a78]
        R.edi = ((R.eax >>> 0)) | 0; // 7118a7: mov edi, eax
        R.ftol(); // 7118a9: call 0x945640
        R.push((R.eax >>> 0)); // 7118ae: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7118af: call 0x90cfc0
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7118b4: sub eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7118b6: add esp, 8
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7118b9: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7118bd: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7118c1: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 50.0; // 7118c5: fmul dword ptr [0x969560]
        R.st[0] = R.st[0] + 150.0; // 7118cb: fadd dword ptr [0x96d840]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7118d1: fmulp st(1)
        R.ftol(); // 7118d3: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7118d8: mov ecx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, 0x1); // 7118dc: mov dword ptr [esp + 0x4c], 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7118e4: add ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7118e6: mov dword ptr [esp + 0x14], ecx
        pc = 0x7118ea; continue;
      case 0x7118ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7118ea: mov al, byte ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7118ee: test al, al
        if (!R.zf) { pc = 0x711a87; continue; } // 7118f0: jne 0x711a87
        pc = 0x7118f6; continue;
      case 0x7118f6:
        R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 0xbb8, 32); // 7118f6: cmp dword ptr [esp + 0x30], 0xbb8
        if (!R.cL) { pc = 0x711a87; continue; } // 7118fe: jge 0x711a87
        pc = 0x711904; continue;
      case 0x711904:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 711904: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x711a87; continue; } // 71190c: je 0x711a87
        pc = 0x711912; continue;
      case 0x711912:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711912: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x14); // 711918: push 0x14
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 71191a: mov di, word ptr [ecx + 0x8ed0]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711921: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 711926: movsx ecx, di
        R.ebx = ((R.eax >>> 0)) | 0; // 711929: mov ebx, eax
        R.eax = (0x2e8ba2e9) | 0; // 71192b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 711930: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 711932: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 711934: mov eax, edx
        R.ebx = (R.add((R.ebx >>> 0), 0x46, 32)) | 0; // 711936: add ebx, 0x46
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 711939: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71193c: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71193e: add esp, 4
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 711941: cmp edx, ebx
        if (R.cLE) { pc = 0x711a87; continue; } // 711943: jle 0x711a87
        pc = 0x711949; continue;
      case 0x711949:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711949: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71194c: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71194e: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x711972; continue; } // 711954: jne 0x711972
        pc = 0x711956; continue;
      case 0x711956:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 711956: cmp al, 2
        if (R.cL) { pc = 0x71198c; continue; } // 711958: jl 0x71198c
        pc = 0x71195a; continue;
      case 0x71195a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71195a: cmp al, 6
        if (!R.cLE) { pc = 0x71198c; continue; } // 71195c: jg 0x71198c
        pc = 0x71195e; continue;
      case 0x71195e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71195e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 711964: cmp al, 0xa
        if (R.cL) { pc = 0x71198c; continue; } // 711966: jl 0x71198c
        pc = 0x711968; continue;
      case 0x711968:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711968: cmp al, 0xb
        if (R.cLE) { pc = 0x711a87; continue; } // 71196a: jle 0x711a87
        pc = 0x711970; continue;
      case 0x711970:
        pc = 0x71198c; continue; // 711970: jmp 0x71198c
      case 0x711972:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 711972: cmp al, 2
        if (R.cL) { pc = 0x71198c; continue; } // 711974: jl 0x71198c
        pc = 0x711976; continue;
      case 0x711976:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711976: cmp al, 6
        if (!R.cLE) { pc = 0x71198c; continue; } // 711978: jg 0x71198c
        pc = 0x71197a; continue;
      case 0x71197a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71197a: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711980: test al, al
        if (R.cL) { pc = 0x71198c; continue; } // 711982: jl 0x71198c
        pc = 0x711984; continue;
      case 0x711984:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711984: cmp al, 1
        if (R.cLE) { pc = 0x711a87; continue; } // 711986: jle 0x711a87
        pc = 0x71198c; continue;
      case 0x71198c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71198c: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711992: test al, al
        if (R.zf) { pc = 0x711a87; continue; } // 711994: je 0x711a87
        pc = 0x71199a; continue;
      case 0x71199a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71199a: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 7119a0: cmp byte ptr [ecx + 0x8ea9], 3
        if (!R.cL) { pc = 0x711a87; continue; } // 7119a7: jge 0x711a87
        pc = 0x7119ad; continue;
      case 0x7119ad:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7119ad: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 7119b0: movsx eax, byte ptr [edx + 0x5c]
        R.push((R.eax >>> 0)); // 7119b4: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7119b5: call 0x90cfc0
        R.push(0xa); // 7119ba: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 7119bc: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7119be: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7119c3: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7119c6: cmp edi, eax
        if (!R.cL) { pc = 0x711a87; continue; } // 7119c8: jge 0x711a87
        pc = 0x7119ce; continue;
      case 0x7119ce:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7119ce: mov cl, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7119d1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7119d2: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6d42a0, { n: 1, thisEcx: true, calleeClean: true }); // 7119d8: call 0x6d42a0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7119dd: test al, al
        if (R.zf) { pc = 0x711a87; continue; } // 7119df: je 0x711a87
        pc = 0x7119e5; continue;
      case 0x7119e5:
        R.edx = (((R.esp + 0x6e) | 0)) | 0; // 7119e5: lea edx, [esp + 0x6e]
        R.push(0x1); // 7119e9: push 1
        R.eax = (((R.esp + 0x71) | 0)) | 0; // 7119eb: lea eax, [esp + 0x71]
        R.push((R.edx >>> 0)); // 7119ef: push edx
        R.ecx = (((R.esp + 0x77) | 0)) | 0; // 7119f0: lea ecx, [esp + 0x77]
        R.push((R.eax >>> 0)); // 7119f4: push eax
        R.edx = (((R.esp + 0x57) | 0)) | 0; // 7119f5: lea edx, [esp + 0x57]
        R.push((R.ecx >>> 0)); // 7119f9: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7119fa: mov cl, byte ptr [esi + 0x27]
        R.eax = (((R.esp + 0x5a) | 0)) | 0; // 7119fd: lea eax, [esp + 0x5a]
        R.push((R.edx >>> 0)); // 711a01: push edx
        R.push((R.eax >>> 0)); // 711a02: push eax
        R.push((R.ecx >>> 0)); // 711a03: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711a04: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6ce310, { n: 7, thisEcx: true, calleeClean: true }); // 711a0a: call 0x6ce310
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711a0f: test al, al
        if (R.cLE) { pc = 0x711a87; continue; } // 711a11: jle 0x711a87
        pc = 0x711a13; continue;
      case 0x711a13:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 711a13: cmp al, 3
        if (!R.cL) { pc = 0x711a87; continue; } // 711a15: jge 0x711a87
        pc = 0x711a17; continue;
      case 0x711a17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711a17: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 711a1d: cmp al, 2
        if (R.cL) { pc = 0x711a25; continue; } // 711a1f: jl 0x711a25
        pc = 0x711a21; continue;
      case 0x711a21:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711a21: cmp al, 6
        if (R.cLE) { pc = 0x711a49; continue; } // 711a23: jle 0x711a49
        pc = 0x711a25; continue;
      case 0x711a25:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711a25: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711a28: cmp al, 1
        if (!R.zf) { pc = 0x711a35; continue; } // 711a2a: jne 0x711a35
        pc = 0x711a2c; continue;
      case 0x711a2c:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 711a2c: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x711a42; continue; } // 711a33: jl 0x711a42
        pc = 0x711a35; continue;
      case 0x711a35:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711a35: test al, al
        if (!R.zf) { pc = 0x711a49; continue; } // 711a37: jne 0x711a49
        pc = 0x711a39; continue;
      case 0x711a39:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 711a39: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x711a49; continue; } // 711a40: jle 0x711a49
        pc = 0x711a42; continue;
      case 0x711a42:
        R.push(0x1); // 711a42: push 1
        pc = 0x7139cb; continue; // 711a44: jmp 0x7139cb
      case 0x711a49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711a49: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711a4c: cmp al, 1
        if (!R.zf) { pc = 0x711a59; continue; } // 711a4e: jne 0x711a59
        pc = 0x711a50; continue;
      case 0x711a50:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711a50: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x711a87; continue; } // 711a57: jge 0x711a87
        pc = 0x711a59; continue;
      case 0x711a59:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711a59: test al, al
        if (!R.zf) { pc = 0x711a66; continue; } // 711a5b: jne 0x711a66
        pc = 0x711a5d; continue;
      case 0x711a5d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711a5d: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x711a87; continue; } // 711a64: jl 0x711a87
        pc = 0x711a66; continue;
      case 0x711a66:
        R.sub(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0xffec, 16); // 711a66: cmp word ptr [esi + 0x29], -0x14
        if (R.cLE) { pc = 0x711a87; continue; } // 711a6b: jle 0x711a87
        pc = 0x711a6d; continue;
      case 0x711a6d:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 711a6d: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 711a71: test eax, eax
        if (!R.cL) { pc = 0x711a87; continue; } // 711a73: jge 0x711a87
        pc = 0x711a75; continue;
      case 0x711a75:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 711a75: mov eax, dword ptr [esp + 0x14]
        R.m.w8(((R.esp + 0x5f) | 0) >>> 0, 0x1); // 711a79: mov byte ptr [esp + 0x5f], 1
        R.eax = (R.add((R.eax >>> 0), 0xfa0, 32)) | 0; // 711a7e: add eax, 0xfa0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 711a83: mov dword ptr [esp + 0x14], eax
        pc = 0x711a87; continue;
      case 0x711a87:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711a87: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 3.0); R.fpop(); // 711a8b: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711a91: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 711a93: test ah, 1
        if (R.zf) { pc = 0x711aba; continue; } // 711a96: je 0x711aba
        pc = 0x711a98; continue;
      case 0x711a98:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 711a98: mov ecx, dword ptr [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 711a9c: test ecx, ecx
        if (R.cLE) { pc = 0x711aba; continue; } // 711a9e: jle 0x711aba
        pc = 0x711aa0; continue;
      case 0x711aa0:
        R.eax = (0x99999999) | 0; // 711aa0: mov eax, 0x99999999
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 711aa5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 711aa7: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 711aa9: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 711aab: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 711aae: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 711ab0: mov eax, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711ab4: add eax, edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 711ab6: mov dword ptr [esp + 0x44], eax
        pc = 0x711aba; continue;
      case 0x711aba:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711aba: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 711ac0: test ecx, ecx
        if (R.zf) { pc = 0x711b1a; continue; } // 711ac2: je 0x711b1a
        pc = 0x711ac4; continue;
      case 0x711ac4:
        R.push((R.esi >>> 0)); // 711ac4: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 711ac5: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 711aca: cmp ax, 1
        if (!R.zf) { pc = 0x711b1a; continue; } // 711ace: jne 0x711b1a
        pc = 0x711ad0; continue;
      case 0x711ad0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ad0: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711ad6: test al, al
        if (R.zf) { pc = 0x711af5; continue; } // 711ad8: je 0x711af5
        pc = 0x711ada; continue;
      case 0x711ada:
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 711ada: fld dword ptr [esi + 0x9d]
        R.st[0] = R.st[0] * 250.0; // 711ae0: fmul dword ptr [0x96d210]
        R.st[0] = R.st[0] - 5000.0; // 711ae6: fsub dword ptr [0x968db0]
        R.ftol(); // 711aec: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 711af1: add dword ptr [esp + 0x14], eax
        pc = 0x711af5; continue;
      case 0x711af5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711af5: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711af8: cmp al, 1
        if (!R.zf) { pc = 0x711b05; continue; } // 711afa: jne 0x711b05
        pc = 0x711afc; continue;
      case 0x711afc:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711afc: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x711b12; continue; } // 711b03: jge 0x711b12
        pc = 0x711b05; continue;
      case 0x711b05:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711b05: test al, al
        if (!R.zf) { pc = 0x711b1a; continue; } // 711b07: jne 0x711b1a
        pc = 0x711b09; continue;
      case 0x711b09:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711b09: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x711b1a; continue; } // 711b10: jge 0x711b1a
        pc = 0x711b12; continue;
      case 0x711b12:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x61a8, 32)); // 711b12: sub dword ptr [esp + 0x10], 0x61a8
        pc = 0x711b1a; continue;
      case 0x711b1a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 711b1a: test ebp, ebp
        if (R.zf) { pc = 0x711d32; continue; } // 711b1c: je 0x711d32
        pc = 0x711b22; continue;
      case 0x711b22:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711b22: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711b25: cmp al, 1
        if (!R.zf) { pc = 0x711b36; continue; } // 711b27: jne 0x711b36
        pc = 0x711b29; continue;
      case 0x711b29:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711b29: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x711d32; continue; } // 711b30: jge 0x711d32
        pc = 0x711b36; continue;
      case 0x711b36:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711b36: test al, al
        if (!R.zf) { pc = 0x711b47; continue; } // 711b38: jne 0x711b47
        pc = 0x711b3a; continue;
      case 0x711b3a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 711b3a: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x711d32; continue; } // 711b41: jl 0x711d32
        pc = 0x711b47; continue;
      case 0x711b47:
        R.ecx = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 711b47: mov ecx, dword ptr [ebp + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 711b4d: test ecx, ecx
        if (R.zf) { pc = 0x711b59; continue; } // 711b4f: je 0x711b59
        pc = 0x711b51; continue;
      case 0x711b51:
        R.push((R.ebp >>> 0)); // 711b51: push ebp
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 711b52: call 0x6c38c0
        pc = 0x711b5b; continue; // 711b57: jmp 0x711b5b
      case 0x711b59:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 711b59: xor eax, eax
        pc = 0x711b5b; continue;
      case 0x711b5b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 711b5b: test al, 1
        if (!R.zf) { pc = 0x711b6a; continue; } // 711b5d: jne 0x711b6a
        pc = 0x711b5f; continue;
      case 0x711b5f:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 711b5f: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x1388, 32)) | 0; // 711b63: add eax, 0x1388
        pc = 0x711ba2; continue; // 711b68: jmp 0x711ba2
      case 0x711b6a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711b6a: mov al, byte ptr [ebp + 0x2b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711b6d: test al, al
        if (R.zf) { pc = 0x711ba6; continue; } // 711b6f: je 0x711ba6
        pc = 0x711b71; continue;
      case 0x711b71:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711b71: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 20.0; // 711b75: fmul dword ptr [0x96afb0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711b7b: mov bl, byte ptr [esi + 0x10b]
        R.ftol(); // 711b81: call 0x945640
        R.push((R.eax >>> 0)); // 711b86: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711b87: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711b8c: movsx ecx, bl
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 711b8f: add ecx, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711b92: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 711b95: cmp ecx, eax
        if (R.cLE) { pc = 0x711ba6; continue; } // 711b97: jle 0x711ba6
        pc = 0x711b99; continue;
      case 0x711b99:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 711b99: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x5dc, 32)) | 0; // 711b9d: add eax, 0x5dc
        pc = 0x711ba2; continue;
      case 0x711ba2:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 711ba2: mov dword ptr [esp + 0x10], eax
        pc = 0x711ba6; continue;
      case 0x711ba6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ba6: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ba9: mov cl, byte ptr [ebp + 0x102]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711baf: test al, al
        if (!R.zf) { pc = 0x711bcd; continue; } // 711bb1: jne 0x711bcd
        pc = 0x711bb3; continue;
      case 0x711bb3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 711bb3: cmp cl, 2
        if (R.cL) { pc = 0x711be5; continue; } // 711bb6: jl 0x711be5
        pc = 0x711bb8; continue;
      case 0x711bb8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 711bb8: cmp cl, 6
        if (!R.cLE) { pc = 0x711be5; continue; } // 711bbb: jg 0x711be5
        pc = 0x711bbd; continue;
      case 0x711bbd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711bbd: mov al, byte ptr [ebp + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 711bc3: cmp al, 0xa
        if (R.cL) { pc = 0x711be5; continue; } // 711bc5: jl 0x711be5
        pc = 0x711bc7; continue;
      case 0x711bc7:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711bc7: cmp al, 0xb
        if (R.cLE) { pc = 0x711c22; continue; } // 711bc9: jle 0x711c22
        pc = 0x711bcb; continue;
      case 0x711bcb:
        pc = 0x711be5; continue; // 711bcb: jmp 0x711be5
      case 0x711bcd:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 711bcd: cmp cl, 2
        if (R.cL) { pc = 0x711be5; continue; } // 711bd0: jl 0x711be5
        pc = 0x711bd2; continue;
      case 0x711bd2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 711bd2: cmp cl, 6
        if (!R.cLE) { pc = 0x711be5; continue; } // 711bd5: jg 0x711be5
        pc = 0x711bd7; continue;
      case 0x711bd7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711bd7: mov al, byte ptr [ebp + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711bdd: test al, al
        if (R.cL) { pc = 0x711be5; continue; } // 711bdf: jl 0x711be5
        pc = 0x711be1; continue;
      case 0x711be1:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711be1: cmp al, 1
        if (R.cLE) { pc = 0x711c22; continue; } // 711be3: jle 0x711c22
        pc = 0x711be5; continue;
      case 0x711be5:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711be5: fld dword ptr [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711be9: mov bl, byte ptr [esi + 0x10b]
        R.ftol(); // 711bef: call 0x945640
        R.push((R.eax >>> 0)); // 711bf4: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711bf5: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711bfa: movsx edx, bl
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 711bfd: add edx, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711c00: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 711c03: cmp edx, eax
        if (R.cLE) { pc = 0x711d32; continue; } // 711c05: jle 0x711d32
        pc = 0x711c0b; continue;
      case 0x711c0b:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 711c0b: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 100.0; // 711c11: fmul dword ptr [0x968960]
        R.st[0] = R.st[0] - 2500.0; // 711c17: fsub dword ptr [0x968dac]
        pc = 0x711d29; continue; // 711c1d: jmp 0x711d29
      case 0x711c22:
        R.sub(R.m.u8(((R.ebp + 0x27) | 0) >>> 0), 0x1, 8); // 711c22: cmp byte ptr [ebp + 0x27], 1
        if (!R.zf) { pc = 0x711c37; continue; } // 711c26: jne 0x711c37
        pc = 0x711c28; continue;
      case 0x711c28:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 711c28: cmp cl, 4
        if (!R.zf) { pc = 0x711c44; continue; } // 711c2b: jne 0x711c44
        pc = 0x711c2d; continue;
      case 0x711c2d:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711c2d: cmp al, 0xb
        if (R.zf) { pc = 0x711cd9; continue; } // 711c2f: je 0x711cd9
        pc = 0x711c35; continue;
      case 0x711c35:
        pc = 0x711c44; continue; // 711c35: jmp 0x711c44
      case 0x711c37:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 711c37: cmp cl, 4
        if (!R.zf) { pc = 0x711c44; continue; } // 711c3a: jne 0x711c44
        pc = 0x711c3c; continue;
      case 0x711c3c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711c3c: test al, al
        if (R.zf) { pc = 0x711cd9; continue; } // 711c3e: je 0x711cd9
        pc = 0x711c44; continue;
      case 0x711c44:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711c44: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 711c48: fmul dword ptr [esp + 0x18]
        R.edi = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 711c4c: movsx edi, byte ptr [esi + 0x17]
        R.st[0] = R.st[0] * 3.0; // 711c50: fmul dword ptr [0x969584]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711c56: mov bl, byte ptr [esi + 0x10b]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 711c5c: mov dword ptr [esp + 0x20], edi
        R.ftol(); // 711c60: call 0x945640
        R.push((R.eax >>> 0)); // 711c65: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711c66: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711c6b: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711c6e: add esp, 4
        R.edx = (((R.ecx + R.edi + -0xa) | 0)) | 0; // 711c71: lea edx, [ecx + edi - 0xa]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 711c75: cmp edx, eax
        if (R.cLE) { pc = 0x711c94; continue; } // 711c77: jle 0x711c94
        pc = 0x711c79; continue;
      case 0x711c79:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 711c79: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 40.0; // 711c7f: fmul dword ptr [0x96d664]
        R.st[0] = R.st[0] - 1500.0; // 711c85: fsub dword ptr [0x96d3e4]
        R.ftol(); // 711c8b: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 711c90: sub dword ptr [esp + 0x10], eax
        pc = 0x711c94; continue;
      case 0x711c94:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711c94: mov al, byte ptr [ebp + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711c9a: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 711ca0: cmp cl, al
        if (!R.zf) { pc = 0x711d32; continue; } // 711ca2: jne 0x711d32
        pc = 0x711ca8; continue;
      case 0x711ca8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ca8: mov al, byte ptr [ebp + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711cae: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 711cb4: cmp cl, al
        if (!R.zf) { pc = 0x711d32; continue; } // 711cb6: jne 0x711d32
        pc = 0x711cb8; continue;
      case 0x711cb8:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 711cb8: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x95) | 0)); // 711cbc: fadd dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 100.0; // 711cc2: fmul dword ptr [0x968960]
        R.st[0] = R.st[0] - 3000.0; // 711cc8: fsub dword ptr [0x96d408]
        R.ftol(); // 711cce: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 711cd3: add dword ptr [esp + 0x14], eax
        pc = 0x711d32; continue; // 711cd7: jmp 0x711d32
      case 0x711cd9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711cd9: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711cdf: mov cl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 711ce5: push eax
        R.push((R.ecx >>> 0)); // 711ce6: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 711ce7: mov ecx, ebp
        R.call(0x713d90, { n: 2, thisEcx: true, calleeClean: true }); // 711ce9: call 0x713d90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711cee: test al, al
        if (!R.zf) { pc = 0x711d32; continue; } // 711cf0: jne 0x711d32
        pc = 0x711cf2; continue;
      case 0x711cf2:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711cf2: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10.0; // 711cf6: fmul dword ptr [0x968a78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711cfc: mov bl, byte ptr [esi + 0x10b]
        R.ftol(); // 711d02: call 0x945640
        R.push((R.eax >>> 0)); // 711d07: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711d08: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711d0d: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 711d10: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 711d13: cmp edx, eax
        if (R.cLE) { pc = 0x711d32; continue; } // 711d15: jle 0x711d32
        pc = 0x711d17; continue;
      case 0x711d17:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 711d17: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 40.0; // 711d1d: fmul dword ptr [0x96d664]
        R.st[0] = R.st[0] - 1000.0; // 711d23: fsub dword ptr [0x96d2dc]
        pc = 0x711d29; continue;
      case 0x711d29:
        R.ftol(); // 711d29: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 711d2e: sub dword ptr [esp + 0x10], eax
        pc = 0x711d32; continue;
      case 0x711d32:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711d32: mov edi, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711d38: mov al, byte ptr [edi + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 711d3e: cmp al, 4
        if (!R.zf) { pc = 0x711d6c; continue; } // 711d40: jne 0x711d6c
        pc = 0x711d42; continue;
      case 0x711d42:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711d42: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.0); R.fpop(); // 711d46: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711d4c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 711d4e: test ah, 0x41
        if (!R.zf) { pc = 0x711d6c; continue; } // 711d51: jne 0x711d6c
        pc = 0x711d53; continue;
      case 0x711d53:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 711d53: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 711d57: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * -750.0; // 711d5b: fmul qword ptr [0x96d838]
        R.ftol(); // 711d61: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 711d66: add dword ptr [esp + 0x10], eax
        pc = 0x711dbb; continue; // 711d6a: jmp 0x711dbb
      case 0x711d6c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711d6c: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 711d72: cmp al, 3
        if (R.cLE) { pc = 0x711dbb; continue; } // 711d74: jle 0x711dbb
        pc = 0x711d76; continue;
      case 0x711d76:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 711d76: cmp al, 7
        if (!R.cL) { pc = 0x711dbb; continue; } // 711d78: jge 0x711dbb
        pc = 0x711d7a; continue;
      case 0x711d7a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711d7a: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 711d7d: cmp cl, 1
        if (!R.zf) { pc = 0x711d8c; continue; } // 711d80: jne 0x711d8c
        pc = 0x711d82; continue;
      case 0x711d82:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711d82: mov dl, byte ptr [esi + 0x103]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 711d88: test dl, dl
        if (R.zf) { pc = 0x711d99; continue; } // 711d8a: je 0x711d99
        pc = 0x711d8c; continue;
      case 0x711d8c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 711d8c: test cl, cl
        if (!R.zf) { pc = 0x711dbb; continue; } // 711d8e: jne 0x711dbb
        pc = 0x711d90; continue;
      case 0x711d90:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0xb, 8); // 711d90: cmp byte ptr [esi + 0x103], 0xb
        if (!R.zf) { pc = 0x711dbb; continue; } // 711d97: jne 0x711dbb
        pc = 0x711d99; continue;
      case 0x711d99:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 711d99: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 711d9c: sub eax, 4
        R.ecx = (0x1388) | 0; // 711d9f: mov ecx, 0x1388
        R.edx = R.eax < 0 ? -1 : 0; // 711da4: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 711da5: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711da7: sub eax, edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(2000); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 711da9: imul eax, eax, 0x7d0
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 711daf: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 711db1: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 711db5: add eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 711db7: mov dword ptr [esp + 0x10], eax
        pc = 0x711dbb; continue;
      case 0x711dbb:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 711dbb: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 711dbf: test eax, eax
        if (!R.zf) { pc = 0x711dd3; continue; } // 711dc1: jne 0x711dd3
        pc = 0x711dc3; continue;
      case 0x711dc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x53) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711dc3: mov al, byte ptr [esp + 0x53]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711dc7: test al, al
        if (!R.zf) { pc = 0x711dd3; continue; } // 711dc9: jne 0x711dd3
        pc = 0x711dcb; continue;
      case 0x711dcb:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x30) | 0) >>> 0), 0x7d0, 32)); // 711dcb: sub dword ptr [esp + 0x30], 0x7d0
        pc = 0x711dd3; continue;
      case 0x711dd3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711dd3: mov bl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711dd6: mov dl, byte ptr [esi + 0x103]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 711ddc: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 711dde: sete al
        R.push((R.edx >>> 0)); // 711de1: push edx
        R.push((R.eax >>> 0)); // 711de2: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 711de3: mov ecx, edi
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 711de5: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711dea: test al, al
        if (R.zf) { pc = 0x711e5a; continue; } // 711dec: je 0x711e5a
        pc = 0x711dee; continue;
      case 0x711dee:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711dee: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 711df4: cmp byte ptr [ecx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x711e5a; continue; } // 711dfb: je 0x711e5a
        pc = 0x711dfd; continue;
      case 0x711dfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711dfd: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711e03: test al, al
        if (R.zf) { pc = 0x711e5a; continue; } // 711e05: je 0x711e5a
        pc = 0x711e07; continue;
      case 0x711e07:
        R.edx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 711e07: movsx edx, word ptr [ecx + 0x8ed0]
        R.eax = (0xfa0) | 0; // 711e0e: mov eax, 0xfa0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 711e13: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 711e15: mov edx, dword ptr [esp + 0x30]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 711e19: cmp edx, eax
        if (!R.cL) { pc = 0x711e5a; continue; } // 711e1b: jge 0x711e5a
        pc = 0x711e1d; continue;
      case 0x711e1d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e1d: mov dl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 711e20: push edx
        R.call(0x6d42a0, { n: 1, thisEcx: true, calleeClean: true }); // 711e21: call 0x6d42a0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711e26: test al, al
        if (R.zf) { pc = 0x711e5a; continue; } // 711e28: je 0x711e5a
        pc = 0x711e2a; continue;
      case 0x711e2a:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711e2a: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 711e30: test eax, eax
        if (R.zf) { pc = 0x711e49; continue; } // 711e32: je 0x711e49
        pc = 0x711e34; continue;
      case 0x711e34:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e34: mov al, byte ptr [eax + 0x8ea9]
        R.push(0x1); // 711e3a: push 1
        R.push((R.eax >>> 0)); // 711e3c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 711e3d: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 711e3f: call 0x6fa490
        pc = 0x713cc5; continue; // 711e44: jmp 0x713cc5
      case 0x711e49:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 711e49: xor al, al
        R.push(0x1); // 711e4b: push 1
        R.push((R.eax >>> 0)); // 711e4d: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 711e4e: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 711e50: call 0x6fa490
        pc = 0x713cc5; continue; // 711e55: jmp 0x713cc5
      case 0x711e5a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e5a: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e5d: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 711e63: cmp cl, 1
        if (!R.zf) { pc = 0x711e80; continue; } // 711e66: jne 0x711e80
        pc = 0x711e68; continue;
      case 0x711e68:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 711e68: cmp al, 2
        if (R.cL) { pc = 0x711ea7; continue; } // 711e6a: jl 0x711ea7
        pc = 0x711e6c; continue;
      case 0x711e6c:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711e6c: cmp al, 6
        if (!R.cLE) { pc = 0x711ea7; continue; } // 711e6e: jg 0x711ea7
        pc = 0x711e70; continue;
      case 0x711e70:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e70: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 711e76: cmp al, 0xa
        if (R.cL) { pc = 0x711ea7; continue; } // 711e78: jl 0x711ea7
        pc = 0x711e7a; continue;
      case 0x711e7a:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711e7a: cmp al, 0xb
        if (R.cLE) { pc = 0x711e96; continue; } // 711e7c: jle 0x711e96
        pc = 0x711e7e; continue;
      case 0x711e7e:
        pc = 0x711ea7; continue; // 711e7e: jmp 0x711ea7
      case 0x711e80:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 711e80: cmp al, 2
        if (R.cL) { pc = 0x711ea7; continue; } // 711e82: jl 0x711ea7
        pc = 0x711e84; continue;
      case 0x711e84:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711e84: cmp al, 6
        if (!R.cLE) { pc = 0x711ea7; continue; } // 711e86: jg 0x711ea7
        pc = 0x711e88; continue;
      case 0x711e88:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711e88: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711e8e: test al, al
        if (R.cL) { pc = 0x711ea7; continue; } // 711e90: jl 0x711ea7
        pc = 0x711e92; continue;
      case 0x711e92:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711e92: cmp al, 1
        if (!R.cLE) { pc = 0x711ea7; continue; } // 711e94: jg 0x711ea7
        pc = 0x711e96; continue;
      case 0x711e96:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 711e96: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 1.5); R.fpop(); // 711e9a: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711ea0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 711ea2: test ah, 0x41
        if (!R.zf) { pc = 0x711ed4; continue; } // 711ea5: jne 0x711ed4
        pc = 0x711ea7; continue;
      case 0x711ea7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ea7: mov al, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 711ead: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 711eaf: sete cl
        R.push((R.eax >>> 0)); // 711eb2: push eax
        R.push((R.ecx >>> 0)); // 711eb3: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711eb4: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 711eba: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711ebf: test al, al
        if (R.zf) { pc = 0x711f38; continue; } // 711ec1: je 0x711f38
        pc = 0x711ec3; continue;
      case 0x711ec3:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 711ec3: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 1.0); R.fpop(); // 711ec7: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 711ecd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 711ecf: test ah, 1
        if (R.zf) { pc = 0x711f38; continue; } // 711ed2: je 0x711f38
        pc = 0x711ed4; continue;
      case 0x711ed4:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 711ed4: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 1000.0; // 711ed8: fmul dword ptr [0x96d2dc]
        R.st[0] = 3000.0 - R.st[0]; // 711ede: fsubr dword ptr [0x96d408]
        R.ftol(); // 711ee4: call 0x945640
        R.push((R.eax >>> 0)); // 711ee9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711eea: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 711eef: mov edx, dword ptr [esp + 0x34]
        R.edi = ((R.eax >>> 0)) | 0; // 711ef3: mov edi, eax
        R.edx = (R.add((R.edx >>> 0), 0x7d0, 32)) | 0; // 711ef5: add edx, 0x7d0
        R.push((R.edx >>> 0)); // 711efb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 711efc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 711f01: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 711f04: cmp edi, eax
        if (R.cLE) { pc = 0x711f38; continue; } // 711f06: jle 0x711f38
        pc = 0x711f08; continue;
      case 0x711f08:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711f08: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f0e: mov cl, byte ptr [eax + 0x8ea9]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 711f14: cmp cl, 0xff
        if (R.zf) { pc = 0x711f38; continue; } // 711f17: je 0x711f38
        pc = 0x711f19; continue;
      case 0x711f19:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 711f19: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x711f38; continue; } // 711f21: je 0x711f38
        pc = 0x711f23; continue;
      case 0x711f23:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 711f23: neg eax
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 711f25: sbb al, al
        R.push(0x0); // 711f27: push 0
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 711f29: and eax, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 711f2b: mov ecx, esi
        R.push((R.eax >>> 0)); // 711f2d: push eax
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 711f2e: call 0x6fa490
        pc = 0x713cc5; continue; // 711f33: jmp 0x713cc5
      case 0x711f38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f38: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f3e: mov cl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 711f41: push eax
        R.push((R.ecx >>> 0)); // 711f42: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711f43: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c4180, { n: 2, thisEcx: true, calleeClean: true }); // 711f49: call 0x6c4180
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711f4e: test al, al
        R.edi = (0x3e8) | 0; // 711f50: mov edi, 0x3e8
        if (!R.cL) { pc = 0x7120b5; continue; } // 711f55: jge 0x7120b5
        pc = 0x711f5b; continue;
      case 0x711f5b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711f5b: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 711f61: push 0
        R.push((R.esi >>> 0)); // 711f63: push esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 711f64: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711f69: test al, al
        if (R.zf) { pc = 0x711f8b; continue; } // 711f6b: je 0x711f8b
        pc = 0x711f6d; continue;
      case 0x711f6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x53) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f6d: mov al, byte ptr [esp + 0x53]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711f71: test al, al
        if (!R.zf) { pc = 0x711f8b; continue; } // 711f73: jne 0x711f8b
        pc = 0x711f75; continue;
      case 0x711f75:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 711f75: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 711f7b: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 711f7c: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 711f81: cmp ax, 1
        if (!R.zf) { pc = 0x7120b5; continue; } // 711f85: jne 0x7120b5
        pc = 0x711f8b; continue;
      case 0x711f8b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f8b: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711f8e: mov cl, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 711f94: test dl, dl
        if (!R.zf) { pc = 0x711fb2; continue; } // 711f96: jne 0x711fb2
        pc = 0x711f98; continue;
      case 0x711f98:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 711f98: cmp cl, 2
        if (R.cL) { pc = 0x711fce; continue; } // 711f9b: jl 0x711fce
        pc = 0x711f9d; continue;
      case 0x711f9d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 711f9d: cmp cl, 6
        if (!R.cLE) { pc = 0x711fce; continue; } // 711fa0: jg 0x711fce
        pc = 0x711fa2; continue;
      case 0x711fa2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711fa2: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 711fa8: cmp al, 0xa
        if (R.cL) { pc = 0x711fce; continue; } // 711faa: jl 0x711fce
        pc = 0x711fac; continue;
      case 0x711fac:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711fac: cmp al, 0xb
        if (R.cLE) { pc = 0x711fca; continue; } // 711fae: jle 0x711fca
        pc = 0x711fb0; continue;
      case 0x711fb0:
        pc = 0x711fce; continue; // 711fb0: jmp 0x711fce
      case 0x711fb2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 711fb2: cmp cl, 2
        if (R.cL) { pc = 0x711fce; continue; } // 711fb5: jl 0x711fce
        pc = 0x711fb7; continue;
      case 0x711fb7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 711fb7: cmp cl, 6
        if (!R.cLE) { pc = 0x711fce; continue; } // 711fba: jg 0x711fce
        pc = 0x711fbc; continue;
      case 0x711fbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711fbc: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 711fc2: test al, al
        if (R.cL) { pc = 0x711fce; continue; } // 711fc4: jl 0x711fce
        pc = 0x711fc6; continue;
      case 0x711fc6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 711fc6: cmp al, 1
        if (!R.cLE) { pc = 0x711fce; continue; } // 711fc8: jg 0x711fce
        pc = 0x711fca; continue;
      case 0x711fca:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x44) | 0) >>> 0), (R.edi >>> 0), 32)); // 711fca: sub dword ptr [esp + 0x44], edi
        pc = 0x711fce; continue;
      case 0x711fce:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 711fce: cmp dl, 1
        if (!R.zf) { pc = 0x712032; continue; } // 711fd1: jne 0x712032
        pc = 0x711fd3; continue;
      case 0x711fd3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 711fd3: cmp cl, 2
        if (R.cL) { pc = 0x711feb; continue; } // 711fd6: jl 0x711feb
        pc = 0x711fd8; continue;
      case 0x711fd8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 711fd8: cmp cl, 6
        if (!R.cLE) { pc = 0x711feb; continue; } // 711fdb: jg 0x711feb
        pc = 0x711fdd; continue;
      case 0x711fdd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711fdd: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 711fe3: cmp al, 0xa
        if (R.cL) { pc = 0x711feb; continue; } // 711fe5: jl 0x711feb
        pc = 0x711fe7; continue;
      case 0x711fe7:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 711fe7: cmp al, 0xb
        if (R.cLE) { pc = 0x71204a; continue; } // 711fe9: jle 0x71204a
        pc = 0x711feb; continue;
      case 0x711feb:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 711feb: cmp dl, 1
        if (!R.zf) { pc = 0x711ffa; continue; } // 711fee: jne 0x711ffa
        pc = 0x711ff0; continue;
      case 0x711ff0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 711ff0: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 711ff6: cmp al, 6
        if (!R.cL) { pc = 0x712010; continue; } // 711ff8: jge 0x712010
        pc = 0x711ffa; continue;
      case 0x711ffa:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 711ffa: test dl, dl
        if (!R.zf) { pc = 0x71217d; continue; } // 711ffc: jne 0x71217d
        pc = 0x712002; continue;
      case 0x712002:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712002: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712008: cmp al, 6
        if (!R.cL) { pc = 0x71217d; continue; } // 71200a: jge 0x71217d
        pc = 0x712010; continue;
      case 0x712010:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 712010: test dl, dl
        if (!R.zf) { pc = 0x712066; continue; } // 712012: jne 0x712066
        pc = 0x712014; continue;
      case 0x712014:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712014: cmp al, 0xb
        if (!R.zf) { pc = 0x712026; continue; } // 712016: jne 0x712026
        pc = 0x712018; continue;
      case 0x712018:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 712018: cmp cl, 3
        if (R.cL) { pc = 0x712026; continue; } // 71201b: jl 0x712026
        pc = 0x71201d; continue;
      case 0x71201d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 71201d: cmp cl, 5
        if (R.cLE) { pc = 0x71217d; continue; } // 712020: jle 0x71217d
        pc = 0x712026; continue;
      case 0x712026:
        R.push(0x0); // 712026: push 0
        R.push(0x0); // 712028: push 0
        R.push(0x0); // 71202a: push 0
        R.push(0x0); // 71202c: push 0
        R.push(0xb); // 71202e: push 0xb
        pc = 0x712082; continue; // 712030: jmp 0x712082
      case 0x712032:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 712032: cmp cl, 2
        if (R.cL) { pc = 0x711feb; continue; } // 712035: jl 0x711feb
        pc = 0x712037; continue;
      case 0x712037:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 712037: cmp cl, 6
        if (!R.cLE) { pc = 0x711feb; continue; } // 71203a: jg 0x711feb
        pc = 0x71203c; continue;
      case 0x71203c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71203c: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712042: test al, al
        if (R.cL) { pc = 0x711feb; continue; } // 712044: jl 0x711feb
        pc = 0x712046; continue;
      case 0x712046:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712046: cmp al, 1
        if (!R.cLE) { pc = 0x711feb; continue; } // 712048: jg 0x711feb
        pc = 0x71204a; continue;
      case 0x71204a:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 71204a: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71204e: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 712052: sub ecx, edi
        R.eax = (R.sub((R.eax >>> 0), 0x4b0, 32)) | 0; // 712054: sub eax, 0x4b0
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 712059: mov dword ptr [esp + 0x44], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 71205d: mov dword ptr [esp + 0x14], eax
        pc = 0x71217d; continue; // 712061: jmp 0x71217d
      case 0x712066:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712066: test al, al
        if (!R.zf) { pc = 0x712078; continue; } // 712068: jne 0x712078
        pc = 0x71206a; continue;
      case 0x71206a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 71206a: cmp cl, 3
        if (R.cL) { pc = 0x712078; continue; } // 71206d: jl 0x712078
        pc = 0x71206f; continue;
      case 0x71206f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 71206f: cmp cl, 5
        if (R.cLE) { pc = 0x71217d; continue; } // 712072: jle 0x71217d
        pc = 0x712078; continue;
      case 0x712078:
        R.push(0x0); // 712078: push 0
        R.push(0x0); // 71207a: push 0
        R.push(0x0); // 71207c: push 0
        R.push(0x0); // 71207e: push 0
        R.push(0x0); // 712080: push 0
        pc = 0x712082; continue;
      case 0x712082:
        R.push(0x4); // 712082: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 712084: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 712086: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71208b: test al, al
        if (!R.zf) { pc = 0x71217d; continue; } // 71208d: jne 0x71217d
        pc = 0x712093; continue;
      case 0x712093:
        R.edx = (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) << 16 >> 16)) | 0; // 712093: movsx edx, word ptr [esp + 0x70]
        R.eax = (0xfffffffb) | 0; // 712098: mov eax, 0xfffffffb
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71209d: sub eax, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 71209f: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7120a2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7120a5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 7120a9: lea ecx, [eax + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7120ac: mov dword ptr [esp + 0x14], ecx
        pc = 0x71217d; continue; // 7120b0: jmp 0x71217d
      case 0x7120b5:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7120b5: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 1500.0; // 7120b9: fmul dword ptr [0x96d3e4]
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7120bf: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.sub((R.edx >>> 0), 0x1388, 32)) | 0; // 7120c3: sub edx, 0x1388
        R.st[0] = R.st[0] - 1500.0; // 7120c9: fsub dword ptr [0x96d3e4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 7120cf: mov dword ptr [esp + 0x44], edx
        R.ftol(); // 7120d3: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7120d8: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7120dc: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7120de: mov al, byte ptr [esp + 0x2bc]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7120e5: cmp al, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7120e7: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x712106; continue; } // 7120eb: jne 0x712106
        pc = 0x7120ed; continue;
      case 0x7120ed:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7120ed: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 2000.0; // 7120f1: fmul dword ptr [0x96d404]
        R.st[0] = R.st[0] - 1500.0; // 7120f7: fsub dword ptr [0x96d3e4]
        R.ftol(); // 7120fd: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 712102: add dword ptr [esp + 0x14], eax
        pc = 0x712106; continue;
      case 0x712106:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712106: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712109: cmp al, 1
        if (!R.zf) { pc = 0x712116; continue; } // 71210b: jne 0x712116
        pc = 0x71210d; continue;
      case 0x71210d:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 71210d: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712123; continue; } // 712114: jge 0x712123
        pc = 0x712116; continue;
      case 0x712116:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712116: test al, al
        if (!R.zf) { pc = 0x71214d; continue; } // 712118: jne 0x71214d
        pc = 0x71211a; continue;
      case 0x71211a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 71211a: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x71212b; continue; } // 712121: jge 0x71212b
        pc = 0x712123; continue;
      case 0x712123:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0xbb8, 32)); // 712123: sub dword ptr [esp + 0x10], 0xbb8
        pc = 0x71212b; continue;
      case 0x71212b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71212b: test al, al
        if (!R.zf) { pc = 0x71214d; continue; } // 71212d: jne 0x71214d
        pc = 0x71212f; continue;
      case 0x71212f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71212f: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712135: cmp al, 2
        if (R.cL) { pc = 0x71217d; continue; } // 712137: jl 0x71217d
        pc = 0x712139; continue;
      case 0x712139:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712139: cmp al, 6
        if (!R.cLE) { pc = 0x71217d; continue; } // 71213b: jg 0x71217d
        pc = 0x71213d; continue;
      case 0x71213d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71213d: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712143: cmp al, 0xa
        if (R.cL) { pc = 0x71217d; continue; } // 712145: jl 0x71217d
        pc = 0x712147; continue;
      case 0x712147:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712147: cmp al, 0xb
        if (R.cLE) { pc = 0x712169; continue; } // 712149: jle 0x712169
        pc = 0x71214b; continue;
      case 0x71214b:
        pc = 0x71217d; continue; // 71214b: jmp 0x71217d
      case 0x71214d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71214d: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712153: cmp al, 2
        if (R.cL) { pc = 0x71217d; continue; } // 712155: jl 0x71217d
        pc = 0x712157; continue;
      case 0x712157:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712157: cmp al, 6
        if (!R.cLE) { pc = 0x71217d; continue; } // 712159: jg 0x71217d
        pc = 0x71215b; continue;
      case 0x71215b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71215b: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712161: test al, al
        if (R.cL) { pc = 0x71217d; continue; } // 712163: jl 0x71217d
        pc = 0x712165; continue;
      case 0x712165:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712165: cmp al, 1
        if (!R.cLE) { pc = 0x71217d; continue; } // 712167: jg 0x71217d
        pc = 0x712169; continue;
      case 0x712169:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 712169: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 71216d: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 712171: sub ecx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 712173: add eax, edi
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 712175: mov dword ptr [esp + 0x44], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 712179: mov dword ptr [esp + 0x10], eax
        pc = 0x71217d; continue;
      case 0x71217d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71217d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 712183: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 712184: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 712189: cmp ax, 1
        if (R.zf) { pc = 0x7121f3; continue; } // 71218d: je 0x7121f3
        pc = 0x71218f; continue;
      case 0x71218f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71218f: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712192: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712194: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x7121b4; continue; } // 71219a: jne 0x7121b4
        pc = 0x71219c; continue;
      case 0x71219c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71219c: cmp al, 2
        if (R.cL) { pc = 0x7121ca; continue; } // 71219e: jl 0x7121ca
        pc = 0x7121a0; continue;
      case 0x7121a0:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7121a0: cmp al, 6
        if (!R.cLE) { pc = 0x7121ca; continue; } // 7121a2: jg 0x7121ca
        pc = 0x7121a4; continue;
      case 0x7121a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7121a4: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7121aa: cmp al, 0xa
        if (R.cL) { pc = 0x7121ca; continue; } // 7121ac: jl 0x7121ca
        pc = 0x7121ae; continue;
      case 0x7121ae:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7121ae: cmp al, 0xb
        if (R.cLE) { pc = 0x7121f3; continue; } // 7121b0: jle 0x7121f3
        pc = 0x7121b2; continue;
      case 0x7121b2:
        pc = 0x7121ca; continue; // 7121b2: jmp 0x7121ca
      case 0x7121b4:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7121b4: cmp al, 2
        if (R.cL) { pc = 0x7121ca; continue; } // 7121b6: jl 0x7121ca
        pc = 0x7121b8; continue;
      case 0x7121b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7121b8: cmp al, 6
        if (!R.cLE) { pc = 0x7121ca; continue; } // 7121ba: jg 0x7121ca
        pc = 0x7121bc; continue;
      case 0x7121bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7121bc: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7121c2: test al, al
        if (R.cL) { pc = 0x7121ca; continue; } // 7121c4: jl 0x7121ca
        pc = 0x7121c6; continue;
      case 0x7121c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7121c6: cmp al, 1
        if (R.cLE) { pc = 0x7121f3; continue; } // 7121c8: jle 0x7121f3
        pc = 0x7121ca; continue;
      case 0x7121ca:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 7121ca: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] - 20.0; // 7121d0: fsub dword ptr [0x96afb0]
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 7121d6: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 7.5; // 7121da: fmul qword ptr [0x968eb0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7121e0: faddp st(1)
        R.st[0] = R.st[0] * 120.0; // 7121e2: fmul qword ptr [0x96afe8]
        R.ftol(); // 7121e8: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 7121ed: add dword ptr [esp + 0x14], eax
        pc = 0x71220c; continue; // 7121f1: jmp 0x71220c
      case 0x7121f3:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 7121f3: fld dword ptr [esp + 0x60]
        R.st[0] = R.st[0] * 500.0; // 7121f7: fmul dword ptr [0x96d1a8]
        R.st[0] = R.st[0] - 1200.0; // 7121fd: fsub dword ptr [0x96a588]
        R.ftol(); // 712203: call 0x945640
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x44) | 0) >>> 0), (R.eax >>> 0), 32)); // 712208: add dword ptr [esp + 0x44], eax
        pc = 0x71220c; continue;
      case 0x71220c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71220c: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71220f: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712211: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x712237; continue; } // 712217: jne 0x712237
        pc = 0x712219; continue;
      case 0x712219:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712219: cmp al, 0xb
        if (!R.zf) { pc = 0x71222b; continue; } // 71221b: jne 0x71222b
        pc = 0x71221d; continue;
      case 0x71221d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71221d: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 712223: cmp al, 3
        if (R.cL) { pc = 0x71222b; continue; } // 712225: jl 0x71222b
        pc = 0x712227; continue;
      case 0x712227:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 712227: cmp al, 5
        if (R.cLE) { pc = 0x712292; continue; } // 712229: jle 0x712292
        pc = 0x71222b; continue;
      case 0x71222b:
        R.push(0x0); // 71222b: push 0
        R.push(0x0); // 71222d: push 0
        R.push(0x0); // 71222f: push 0
        R.push(0x0); // 712231: push 0
        R.push(0xb); // 712233: push 0xb
        pc = 0x712253; continue; // 712235: jmp 0x712253
      case 0x712237:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712237: test al, al
        if (!R.zf) { pc = 0x712249; continue; } // 712239: jne 0x712249
        pc = 0x71223b; continue;
      case 0x71223b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71223b: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 712241: cmp al, 3
        if (R.cL) { pc = 0x712249; continue; } // 712243: jl 0x712249
        pc = 0x712245; continue;
      case 0x712245:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 712245: cmp al, 5
        if (R.cLE) { pc = 0x712292; continue; } // 712247: jle 0x712292
        pc = 0x712249; continue;
      case 0x712249:
        R.push(0x0); // 712249: push 0
        R.push(0x0); // 71224b: push 0
        R.push(0x0); // 71224d: push 0
        R.push(0x0); // 71224f: push 0
        R.push(0x0); // 712251: push 0
        pc = 0x712253; continue;
      case 0x712253:
        R.push(0x4); // 712253: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 712255: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 712257: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71225c: test al, al
        if (!R.zf) { pc = 0x712292; continue; } // 71225e: jne 0x712292
        pc = 0x712260; continue;
      case 0x712260:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712260: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712263: cmp al, 1
        if (!R.zf) { pc = 0x712270; continue; } // 712265: jne 0x712270
        pc = 0x712267; continue;
      case 0x712267:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712267: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712292; continue; } // 71226e: jge 0x712292
        pc = 0x712270; continue;
      case 0x712270:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712270: test al, al
        if (!R.zf) { pc = 0x71227d; continue; } // 712272: jne 0x71227d
        pc = 0x712274; continue;
      case 0x712274:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712274: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x712292; continue; } // 71227b: jl 0x712292
        pc = 0x71227d; continue;
      case 0x71227d:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 71227d: mov ecx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712281: mov eax, dword ptr [esp + 0x14]
        R.edx = (0x7d0) | 0; // 712285: mov edx, 0x7d0
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 71228a: sub edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71228c: add eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 71228e: mov dword ptr [esp + 0x14], eax
        pc = 0x712292; continue;
      case 0x712292:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712292: mov dl, byte ptr [esp + 0x68]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712296: mov al, byte ptr [esp + 0x74]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x36) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71229a: mov cl, byte ptr [esp + 0x36]
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71229e: mov byte ptr [esp + 0x1f], al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7122a2: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7122a4: setne dl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 7122a7: add dl, 2
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7122aa: mov byte ptr [esp + 0x35], cl
        R.eax = (((R.esp + 0x35) | 0)) | 0; // 7122ae: lea eax, [esp + 0x35]
        R.push((R.edx >>> 0)); // 7122b2: push edx
        R.ecx = (((R.esp + 0x23) | 0)) | 0; // 7122b3: lea ecx, [esp + 0x23]
        R.push((R.eax >>> 0)); // 7122b7: push eax
        R.push((R.ecx >>> 0)); // 7122b8: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7122b9: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7122bf: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 7122c0: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7122c5: test al, al
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7122c7: mov byte ptr [esp + 0x43], al
        if (R.zf) { pc = 0x7123f0; continue; } // 7122cb: je 0x7123f0
        pc = 0x7122d1; continue;
      case 0x7122d1:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 7122d1: cmp byte ptr [esp + 0x2bc], 4
        if (!R.zf) { pc = 0x7122f7; continue; } // 7122d9: jne 0x7122f7
        pc = 0x7122db; continue;
      case 0x7122db:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7122db: mov al, byte ptr [esp + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7122df: cmp al, 3
        if (!R.cL) { pc = 0x7122ea; continue; } // 7122e1: jge 0x7122ea
        pc = 0x7122e3; continue;
      case 0x7122e3:
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x3); // 7122e3: mov byte ptr [esp + 0x1f], 3
        pc = 0x7122f7; continue; // 7122e8: jmp 0x7122f7
      case 0x7122ea:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 7122ea: cmp al, 5
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x5); // 7122ec: mov byte ptr [esp + 0x1f], 5
        if (!R.cLE) { pc = 0x7122f7; continue; } // 7122f1: jg 0x7122f7
        pc = 0x7122f3; continue;
      case 0x7122f3:
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7122f3: mov byte ptr [esp + 0x1f], al
        pc = 0x7122f7; continue;
      case 0x7122f7:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7122f7: mov ecx, dword ptr [esp + 0x44]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7122fb: mov dl, byte ptr [esi + 0x102]
        R.ecx = (R.sub((R.ecx >>> 0), 0xbb8, 32)) | 0; // 712301: sub ecx, 0xbb8
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 712307: cmp dl, 2
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 71230a: mov dword ptr [esp + 0x44], ecx
        if (R.cL) { pc = 0x712315; continue; } // 71230e: jl 0x712315
        pc = 0x712310; continue;
      case 0x712310:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 712310: cmp dl, 6
        if (R.cLE) { pc = 0x71236c; continue; } // 712313: jle 0x71236c
        pc = 0x712315; continue;
      case 0x712315:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712315: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712318: cmp al, 1
        if (!R.zf) { pc = 0x712325; continue; } // 71231a: jne 0x712325
        pc = 0x71231c; continue;
      case 0x71231c:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 71231c: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x71236c; continue; } // 712323: jl 0x71236c
        pc = 0x712325; continue;
      case 0x712325:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712325: test al, al
        if (!R.zf) { pc = 0x712332; continue; } // 712327: jne 0x712332
        pc = 0x712329; continue;
      case 0x712329:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 712329: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x71236c; continue; } // 712330: jg 0x71236c
        pc = 0x712332; continue;
      case 0x712332:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712332: cmp al, 1
        if (!R.zf) { pc = 0x71233f; continue; } // 712334: jne 0x71233f
        pc = 0x712336; continue;
      case 0x712336:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712336: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x71236c; continue; } // 71233d: jge 0x71236c
        pc = 0x71233f; continue;
      case 0x71233f:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71233f: test al, al
        if (!R.zf) { pc = 0x71234c; continue; } // 712341: jne 0x71234c
        pc = 0x712343; continue;
      case 0x712343:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712343: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x71236c; continue; } // 71234a: jl 0x71236c
        pc = 0x71234c; continue;
      case 0x71234c:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71234c: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 712350: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), 0x4e2, 32)) | 0; // 712354: add ecx, 0x4e2
        R.eax = (R.sub((R.eax >>> 0), 0x1f4, 32)) | 0; // 71235a: sub eax, 0x1f4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 71235f: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 712363: mov dword ptr [esp + 0x10], eax
        pc = 0x712559; continue; // 712367: jmp 0x712559
      case 0x71236c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71236c: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 71236f: cmp cl, 1
        if (!R.zf) { pc = 0x71237e; continue; } // 712372: jne 0x71237e
        pc = 0x712374; continue;
      case 0x712374:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712374: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 71237a: cmp al, 3
        if (R.cL) { pc = 0x712394; continue; } // 71237c: jl 0x712394
        pc = 0x71237e; continue;
      case 0x71237e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71237e: test cl, cl
        if (!R.zf) { pc = 0x712559; continue; } // 712380: jne 0x712559
        pc = 0x712386; continue;
      case 0x712386:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712386: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 71238c: cmp al, 8
        if (R.cLE) { pc = 0x712559; continue; } // 71238e: jle 0x712559
        pc = 0x712394; continue;
      case 0x712394:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 712394: test cl, cl
        if (!R.zf) { pc = 0x7123b0; continue; } // 712396: jne 0x7123b0
        pc = 0x712398; continue;
      case 0x712398:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 712398: cmp dl, 2
        if (R.cL) { pc = 0x7123c6; continue; } // 71239b: jl 0x7123c6
        pc = 0x71239d; continue;
      case 0x71239d:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 71239d: cmp dl, 6
        if (!R.cLE) { pc = 0x7123c6; continue; } // 7123a0: jg 0x7123c6
        pc = 0x7123a2; continue;
      case 0x7123a2:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7123a2: cmp al, 0xa
        if (R.cL) { pc = 0x7123c6; continue; } // 7123a4: jl 0x7123c6
        pc = 0x7123a6; continue;
      case 0x7123a6:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7123a6: cmp al, 0xb
        if (R.cLE) { pc = 0x712559; continue; } // 7123a8: jle 0x712559
        pc = 0x7123ae; continue;
      case 0x7123ae:
        pc = 0x7123c6; continue; // 7123ae: jmp 0x7123c6
      case 0x7123b0:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 7123b0: cmp dl, 2
        if (R.cL) { pc = 0x7123c6; continue; } // 7123b3: jl 0x7123c6
        pc = 0x7123b5; continue;
      case 0x7123b5:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 7123b5: cmp dl, 6
        if (!R.cLE) { pc = 0x7123c6; continue; } // 7123b8: jg 0x7123c6
        pc = 0x7123ba; continue;
      case 0x7123ba:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7123ba: test al, al
        if (R.cL) { pc = 0x7123c6; continue; } // 7123bc: jl 0x7123c6
        pc = 0x7123be; continue;
      case 0x7123be:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7123be: cmp al, 1
        if (R.cLE) { pc = 0x712559; continue; } // 7123c0: jle 0x712559
        pc = 0x7123c6; continue;
      case 0x7123c6:
        R.eax = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 7123c6: movsx eax, byte ptr [esi + 0x109]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7123cd: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7123d1: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7123d5: add edx, edi
        R.eax = (R.sub((R.eax >>> 0), 0x14, 32)) | 0; // 7123d7: sub eax, 0x14
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7123da: mov dword ptr [esp + 0x14], edx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7123de: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7123e1: lea eax, [eax + edx*8]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 7123e4: lea edx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7123e7: mov dword ptr [esp + 0x10], edx
        pc = 0x712559; continue; // 7123eb: jmp 0x712559
      case 0x7123f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7123f0: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7123f6: cmp al, 2
        if (R.cL) { pc = 0x712402; continue; } // 7123f8: jl 0x712402
        pc = 0x7123fa; continue;
      case 0x7123fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7123fa: cmp al, 6
        if (R.cLE) { pc = 0x712551; continue; } // 7123fc: jle 0x712551
        pc = 0x712402; continue;
      case 0x712402:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712402: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712405: cmp al, 1
        if (!R.zf) { pc = 0x712416; continue; } // 712407: jne 0x712416
        pc = 0x712409; continue;
      case 0x712409:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 712409: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x712551; continue; } // 712410: jl 0x712551
        pc = 0x712416; continue;
      case 0x712416:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712416: test al, al
        if (!R.zf) { pc = 0x712427; continue; } // 712418: jne 0x712427
        pc = 0x71241a; continue;
      case 0x71241a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 71241a: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x712551; continue; } // 712421: jg 0x712551
        pc = 0x712427; continue;
      case 0x712427:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712427: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 71242d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71242e: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 712433: test al, 0x38
        if (R.zf) { pc = 0x7124d0; continue; } // 712435: je 0x7124d0
        pc = 0x71243b; continue;
      case 0x71243b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71243b: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 712441: test ecx, ecx
        if (R.zf) { pc = 0x71244d; continue; } // 712443: je 0x71244d
        pc = 0x712445; continue;
      case 0x712445:
        R.push((R.esi >>> 0)); // 712445: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 712446: call 0x6c38c0
        pc = 0x71244f; continue; // 71244b: jmp 0x71244f
      case 0x71244d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71244d: xor eax, eax
        pc = 0x71244f; continue;
      case 0x71244f:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 71244f: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 712454: test ax, ax
        if (R.zf) { pc = 0x7124d0; continue; } // 712457: je 0x7124d0
        pc = 0x712459; continue;
      case 0x712459:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712459: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71245f: test ecx, ecx
        if (R.zf) { pc = 0x71246b; continue; } // 712461: je 0x71246b
        pc = 0x712463; continue;
      case 0x712463:
        R.push((R.esi >>> 0)); // 712463: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 712464: call 0x6c38f0
        pc = 0x71246d; continue; // 712469: jmp 0x71246d
      case 0x71246b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71246b: xor eax, eax
        pc = 0x71246d; continue;
      case 0x71246d:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 71246d: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 712472: test ax, ax
        if (R.zf) { pc = 0x7124d0; continue; } // 712475: je 0x7124d0
        pc = 0x712477; continue;
      case 0x712477:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712477: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71247a: test al, al
        if (!R.zf) { pc = 0x712487; continue; } // 71247c: jne 0x712487
        pc = 0x71247e; continue;
      case 0x71247e:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 71247e: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x7124d0; continue; } // 712485: jl 0x7124d0
        pc = 0x712487; continue;
      case 0x712487:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712487: cmp al, 1
        if (!R.zf) { pc = 0x712494; continue; } // 712489: jne 0x712494
        pc = 0x71248b; continue;
      case 0x71248b:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 71248b: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x7124d0; continue; } // 712492: jg 0x7124d0
        pc = 0x712494; continue;
      case 0x712494:
        R.eax = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 712494: movsx eax, byte ptr [esi + 0x109]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 71249b: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 71249f: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x95) | 0)); // 7124a3: fadd dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 10.0; // 7124a9: fmul dword ptr [0x968a78]
        R.ftol(); // 7124af: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7124b4: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7124b8: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7124ba: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), 0x28a, 32)) | 0; // 7124be: sub eax, 0x28a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7124c3: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7124c7: mov dword ptr [esp + 0x10], eax
        pc = 0x712559; continue; // 7124cb: jmp 0x712559
      case 0x7124d0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7124d0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7124d6: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7124d7: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x38, 8); // 7124dc: test al, 0x38
        if (R.zf) { pc = 0x712535; continue; } // 7124de: je 0x712535
        pc = 0x7124e0; continue;
      case 0x7124e0:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7124e0: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7124e6: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7124e7: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 7124ec: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7124f1: test ax, ax
        if (R.zf) { pc = 0x712535; continue; } // 7124f4: je 0x712535
        pc = 0x7124f6; continue;
      case 0x7124f6:
        R.ecx = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 7124f6: movsx ecx, byte ptr [esi + 0x109]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 7124fd: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712501: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x95) | 0)); // 712505: fadd dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 10.0; // 71250b: fmul dword ptr [0x968a78]
        R.st[0] = R.st[0] - 250.0; // 712511: fsub dword ptr [0x96d210]
        R.ftol(); // 712517: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71251c: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712520: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 712522: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), 0x28a, 32)) | 0; // 712526: sub eax, 0x28a
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 71252b: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 71252f: mov dword ptr [esp + 0x10], eax
        pc = 0x712559; continue; // 712533: jmp 0x712559
      case 0x712535:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712535: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), 0xbb8, 32)) | 0; // 712539: sub eax, 0xbb8
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 71253e: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 712542: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), 0x28a, 32)) | 0; // 712546: sub eax, 0x28a
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 71254b: mov dword ptr [esp + 0x10], eax
        pc = 0x712559; continue; // 71254f: jmp 0x712559
      case 0x712551:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0xbb8, 32)); // 712551: sub dword ptr [esp + 0x14], 0xbb8
        pc = 0x712559; continue;
      case 0x712559:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712559: mov dl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71255c: mov al, byte ptr [esi + 0x102]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 712562: test dl, dl
        if (!R.zf) { pc = 0x712588; continue; } // 712564: jne 0x712588
        pc = 0x712566; continue;
      case 0x712566:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712566: cmp al, 2
        if (R.cL) { pc = 0x71267e; continue; } // 712568: jl 0x71267e
        pc = 0x71256e; continue;
      case 0x71256e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71256e: cmp al, 6
        if (!R.cLE) { pc = 0x7125a7; continue; } // 712570: jg 0x7125a7
        pc = 0x712572; continue;
      case 0x712572:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712572: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 712578: cmp cl, 0xa
        if (R.cL) { pc = 0x7125a7; continue; } // 71257b: jl 0x7125a7
        pc = 0x71257d; continue;
      case 0x71257d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 71257d: cmp cl, 0xb
        if (R.cLE) { pc = 0x71267e; continue; } // 712580: jle 0x71267e
        pc = 0x712586; continue;
      case 0x712586:
        pc = 0x7125a7; continue; // 712586: jmp 0x7125a7
      case 0x712588:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712588: cmp al, 2
        if (R.cL) { pc = 0x71267e; continue; } // 71258a: jl 0x71267e
        pc = 0x712590; continue;
      case 0x712590:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712590: cmp al, 6
        if (!R.cLE) { pc = 0x7125a7; continue; } // 712592: jg 0x7125a7
        pc = 0x712594; continue;
      case 0x712594:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712594: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71259a: test cl, cl
        if (R.cL) { pc = 0x7125a7; continue; } // 71259c: jl 0x7125a7
        pc = 0x71259e; continue;
      case 0x71259e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 71259e: cmp cl, 1
        if (R.cLE) { pc = 0x71267e; continue; } // 7125a1: jle 0x71267e
        pc = 0x7125a7; continue;
      case 0x7125a7:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7125a7: cmp al, 2
        if (R.cL) { pc = 0x71267e; continue; } // 7125a9: jl 0x71267e
        pc = 0x7125af; continue;
      case 0x7125af:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7125af: cmp al, 6
        if (!R.cLE) { pc = 0x71267e; continue; } // 7125b1: jg 0x71267e
        pc = 0x7125b7; continue;
      case 0x7125b7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7125b7: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 7125bd: cmp byte ptr [ecx + 0x8ea9], 4
        if (R.zf) { pc = 0x71267e; continue; } // 7125c4: je 0x71267e
        pc = 0x7125ca; continue;
      case 0x7125ca:
        R.push((R.esi >>> 0)); // 7125ca: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7125cb: call 0x6c38c0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7125d0: mov bl, byte ptr [esi + 0x109]
        R.edx = (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7125d6: movsx edx, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 7125db: test al, 0x40
        if (R.zf) { pc = 0x71262e; continue; } // 7125dd: je 0x71262e
        pc = 0x7125df; continue;
      case 0x7125df:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7125df: inc edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7125e0: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7125e4: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7125e8: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 7125ec: fadd dword ptr [0x968e70]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7125f2: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 7125f4: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 7125f8: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 7125fc: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 200.0; // 712600: fmul dword ptr [0x96d834]
        R.ftol(); // 712606: call 0x945640
        R.push((R.eax >>> 0)); // 71260b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71260c: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712611: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(500); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 712614: imul ecx, ecx, 0x1f4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 71261a: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71261c: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712620: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 712623: add eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 712625: mov dword ptr [esp + 0x10], eax
        pc = 0x7126ee; continue; // 712629: jmp 0x7126ee
      case 0x71262e:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 71262e: inc edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 71262f: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712633: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712637: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 71263b: fadd dword ptr [0x968e70]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 712641: fmulp st(1)
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 712643: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 712647: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 71264b: fmul dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 200.0; // 71264f: fmul dword ptr [0x96d834]
        R.ftol(); // 712655: call 0x945640
        R.push((R.eax >>> 0)); // 71265a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71265b: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712660: movsx edx, bl
        R.ecx = ((R.edx >>> 0)) | 0; // 712663: mov ecx, edx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712665: add esp, 4
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 712668: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 71266b: add ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71266d: lea ecx, [ecx + ecx*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712670: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 712672: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 712676: add eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 712678: mov dword ptr [esp + 0x10], eax
        pc = 0x7126ee; continue; // 71267c: jmp 0x7126ee
      case 0x71267e:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71267e: test dl, dl
        if (!R.zf) { pc = 0x71279d; continue; } // 712680: jne 0x71279d
        pc = 0x712686; continue;
      case 0x712686:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712686: cmp al, 2
        if (R.cL) { pc = 0x7126a0; continue; } // 712688: jl 0x7126a0
        pc = 0x71268a; continue;
      case 0x71268a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71268a: cmp al, 6
        if (!R.cLE) { pc = 0x7126a0; continue; } // 71268c: jg 0x7126a0
        pc = 0x71268e; continue;
      case 0x71268e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71268e: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712694: cmp al, 0xa
        if (R.cL) { pc = 0x7126a0; continue; } // 712696: jl 0x7126a0
        pc = 0x712698; continue;
      case 0x712698:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712698: cmp al, 0xb
        if (R.cLE) { pc = 0x7127c3; continue; } // 71269a: jle 0x7127c3
        pc = 0x7126a0; continue;
      case 0x7126a0:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 7126a0: cmp dl, 1
        if (!R.zf) { pc = 0x7126ae; continue; } // 7126a3: jne 0x7126ae
        pc = 0x7126a5; continue;
      case 0x7126a5:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 7126a5: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x7126ee; continue; } // 7126ac: jge 0x7126ee
        pc = 0x7126ae; continue;
      case 0x7126ae:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7126ae: test dl, dl
        if (!R.zf) { pc = 0x7126bb; continue; } // 7126b0: jne 0x7126bb
        pc = 0x7126b2; continue;
      case 0x7126b2:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 7126b2: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x7126ee; continue; } // 7126b9: jl 0x7126ee
        pc = 0x7126bb; continue;
      case 0x7126bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7126bb: mov al, byte ptr [esi + 0x109]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7126c1: movsx eax, al
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7126c4: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 300.0; // 7126c8: fmul dword ptr [0x96d20c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7126ce: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 7126d1: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7126d4: lea edx, [eax + eax*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7126d7: mov dword ptr [esp + 0x20], edx
        R.st[0] = R.st[0] - R.m.s32(((R.esp + 0x20) | 0) >>> 0); // 7126db: fisub dword ptr [esp + 0x20]
        R.ftol(); // 7126df: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7126e4: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7126e8: sub ecx, eax
        pc = 0x7126ea; continue;
      case 0x7126ea:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7126ea: mov dword ptr [esp + 0x10], ecx
        pc = 0x7126ee; continue;
      case 0x7126ee:
        R.fpush(R.f32(((R.esi + 0xe1) | 0))); // 7126ee: fld dword ptr [esi + 0xe1]
        R.ftol(); // 7126f4: call 0x945640
        R.push((R.eax >>> 0)); // 7126f9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7126fa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7126ff: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 712702: test eax, eax
        if (!R.zf) { pc = 0x71294b; continue; } // 712704: jne 0x71294b
        pc = 0x71270a; continue;
      case 0x71270a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71270a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 712710: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 712711: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 712716: test al, 0x40
        if (!R.zf) { pc = 0x71272c; continue; } // 712718: jne 0x71272c
        pc = 0x71271a; continue;
      case 0x71271a:
        R.push(0x4); // 71271a: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71271c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712721: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 712724: test eax, eax
        if (!R.zf) { pc = 0x71294b; continue; } // 712726: jne 0x71294b
        pc = 0x71272c; continue;
      case 0x71272c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71272c: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 71272f: cmp al, 1
        if (!R.zf) { pc = 0x71273c; continue; } // 712731: jne 0x71273c
        pc = 0x712733; continue;
      case 0x712733:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712733: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712749; continue; } // 71273a: jge 0x712749
        pc = 0x71273c; continue;
      case 0x71273c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71273c: test al, al
        if (!R.zf) { pc = 0x712765; continue; } // 71273e: jne 0x712765
        pc = 0x712740; continue;
      case 0x712740:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712740: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712765; continue; } // 712747: jge 0x712765
        pc = 0x712749; continue;
      case 0x712749:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712749: mov cl, byte ptr [esi + 0x106]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71274f: test cl, cl
        if (!R.zf) { pc = 0x71284b; continue; } // 712751: jne 0x71284b
        pc = 0x712757; continue;
      case 0x712757:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712757: mov cl, byte ptr [esi + 0x10b]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71275d: test cl, cl
        if (!R.zf) { pc = 0x71284b; continue; } // 71275f: jne 0x71284b
        pc = 0x712765; continue;
      case 0x712765:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712765: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712767: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x712800; continue; } // 71276d: jne 0x712800
        pc = 0x712773; continue;
      case 0x712773:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712773: cmp al, 2
        if (R.cL) { pc = 0x71281a; continue; } // 712775: jl 0x71281a
        pc = 0x71277b; continue;
      case 0x71277b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71277b: cmp al, 6
        if (!R.cLE) { pc = 0x71281a; continue; } // 71277d: jg 0x71281a
        pc = 0x712783; continue;
      case 0x712783:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712783: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712789: cmp al, 0xa
        if (R.cL) { pc = 0x71281a; continue; } // 71278b: jl 0x71281a
        pc = 0x712791; continue;
      case 0x712791:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712791: cmp al, 0xb
        if (!R.cLE) { pc = 0x71281a; continue; } // 712793: jg 0x71281a
        pc = 0x712799; continue;
      case 0x712799:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 712799: mov bl, 1
        pc = 0x71281c; continue; // 71279b: jmp 0x71281c
      case 0x71279d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71279d: cmp al, 2
        if (R.cL) { pc = 0x7126a0; continue; } // 71279f: jl 0x7126a0
        pc = 0x7127a5; continue;
      case 0x7127a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7127a5: cmp al, 6
        if (!R.cLE) { pc = 0x7126a0; continue; } // 7127a7: jg 0x7126a0
        pc = 0x7127ad; continue;
      case 0x7127ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7127ad: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7127b3: test al, al
        if (R.cL) { pc = 0x7126a0; continue; } // 7127b5: jl 0x7126a0
        pc = 0x7127bb; continue;
      case 0x7127bb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7127bb: cmp al, 1
        if (!R.cLE) { pc = 0x7126a0; continue; } // 7127bd: jg 0x7126a0
        pc = 0x7127c3; continue;
      case 0x7127c3:
        R.edx = (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) << 24 >> 24)) | 0; // 7127c3: movsx edx, byte ptr [esi + 0x109]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7127ca: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7127ce: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x99) | 0)); // 7127d2: fadd dword ptr [esi + 0x99]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0xe1) | 0)); // 7127d8: fsub dword ptr [esi + 0xe1]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7127de: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 4.0; // 7127e2: fmul dword ptr [0x96d228]
        R.st[0] = 20.0 - R.st[0]; // 7127e8: fsubr dword ptr [0x96afb0]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 7127ee: fmulp st(1)
        R.ftol(); // 7127f0: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7127f5: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7127f9: add ecx, eax
        pc = 0x7126ea; continue; // 7127fb: jmp 0x7126ea
      case 0x712800:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712800: cmp al, 2
        if (R.cL) { pc = 0x71281a; continue; } // 712802: jl 0x71281a
        pc = 0x712804; continue;
      case 0x712804:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712804: cmp al, 6
        if (!R.cLE) { pc = 0x71281a; continue; } // 712806: jg 0x71281a
        pc = 0x712808; continue;
      case 0x712808:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712808: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71280e: test al, al
        if (R.cL) { pc = 0x71281a; continue; } // 712810: jl 0x71281a
        pc = 0x712812; continue;
      case 0x712812:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712812: cmp al, 1
        if (!R.cLE) { pc = 0x71281a; continue; } // 712814: jg 0x71281a
        pc = 0x712816; continue;
      case 0x712816:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 712816: mov bl, 1
        pc = 0x71281c; continue; // 712818: jmp 0x71281c
      case 0x71281a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71281a: xor bl, bl
        pc = 0x71281c; continue;
      case 0x71281c:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 71281c: fld dword ptr [esi + 0x95]
        R.fpush(3.0); // 712822: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 712828: call 0x945ff0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71282d: movsx eax, bl
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt(1000); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 712830: imul eax, eax, 0x3e8
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 712836: sub edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 712838: mov dword ptr [esp + 0x20], edi
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 71283c: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 712840: faddp st(1)
        R.ftol(); // 712842: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 712847: add dword ptr [esp + 0x14], eax
        pc = 0x71284b; continue;
      case 0x71284b:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 71284b: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 71284f: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712855: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712857: test ah, 1
        if (!R.zf) { pc = 0x7128ba; continue; } // 71285a: jne 0x7128ba
        pc = 0x71285c; continue;
      case 0x71285c:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 71285c: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 4.5); R.fpop(); // 712860: fcomp qword ptr [0x96afa0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712866: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712868: test ah, 1
        if (R.zf) { pc = 0x7128ba; continue; } // 71286b: je 0x7128ba
        pc = 0x71286d; continue;
      case 0x71286d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71286d: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712873: cmp al, 2
        if (R.cL) { pc = 0x7128ba; continue; } // 712875: jl 0x7128ba
        pc = 0x712877; continue;
      case 0x712877:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712877: cmp al, 6
        if (!R.cLE) { pc = 0x7128ba; continue; } // 712879: jg 0x7128ba
        pc = 0x71287b; continue;
      case 0x71287b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71287b: mov al, byte ptr [esi + 0x109]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712881: test al, al
        if (R.zf) { pc = 0x712c91; continue; } // 712883: je 0x712c91
        pc = 0x712889; continue;
      case 0x712889:
        R.fpush(R.f32(((R.esi + 0xb1) | 0))); // 712889: fld dword ptr [esi + 0xb1]
        R.ftol(); // 71288f: call 0x945640
        R.push((R.eax >>> 0)); // 712894: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712895: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 71289a: lea ecx, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71289d: add esp, 4
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 7128a0: lea edx, [eax + ecx*8]
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7128a3: movsx eax, word ptr [esi + 0x29]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 7128a7: lea ecx, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7128aa: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.edx + R.ecx * 2 + 0x9c4) | 0)) | 0; // 7128ae: lea eax, [edx + ecx*2 + 0x9c4]
        pc = 0x712c8d; continue; // 7128b5: jmp 0x712c8d
      case 0x7128ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7128ba: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7128bd: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7128bf: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x7128ee; continue; } // 7128c5: jne 0x7128ee
        pc = 0x7128c7; continue;
      case 0x7128c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7128c7: cmp al, 2
        if (R.cL) { pc = 0x712c91; continue; } // 7128c9: jl 0x712c91
        pc = 0x7128cf; continue;
      case 0x7128cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7128cf: cmp al, 6
        if (!R.cLE) { pc = 0x712c91; continue; } // 7128d1: jg 0x712c91
        pc = 0x7128d7; continue;
      case 0x7128d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7128d7: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7128dd: cmp al, 0xa
        if (R.cL) { pc = 0x712c91; continue; } // 7128df: jl 0x712c91
        pc = 0x7128e5; continue;
      case 0x7128e5:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7128e5: cmp al, 0xb
        if (R.cLE) { pc = 0x712914; continue; } // 7128e7: jle 0x712914
        pc = 0x7128e9; continue;
      case 0x7128e9:
        pc = 0x712c91; continue; // 7128e9: jmp 0x712c91
      case 0x7128ee:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7128ee: cmp al, 2
        if (R.cL) { pc = 0x712c91; continue; } // 7128f0: jl 0x712c91
        pc = 0x7128f6; continue;
      case 0x7128f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7128f6: cmp al, 6
        if (!R.cLE) { pc = 0x712c91; continue; } // 7128f8: jg 0x712c91
        pc = 0x7128fe; continue;
      case 0x7128fe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7128fe: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712904: test al, al
        if (R.cL) { pc = 0x712c91; continue; } // 712906: jl 0x712c91
        pc = 0x71290c; continue;
      case 0x71290c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 71290c: cmp al, 1
        if (!R.cLE) { pc = 0x712c91; continue; } // 71290e: jg 0x712c91
        pc = 0x712914; continue;
      case 0x712914:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712914: mov al, byte ptr [esi + 0x109]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 71291a: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 4.0; // 71291e: fmul dword ptr [0x96d228]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712924: movsx ecx, al
        R.st[0] = 20.0 - R.st[0]; // 712927: fsubr dword ptr [0x96afb0]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 71292d: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712931: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x99) | 0)); // 712935: fadd dword ptr [esi + 0x99]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 71293b: fmulp st(1)
        R.ftol(); // 71293d: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 712942: add dword ptr [esp + 0x10], eax
        pc = 0x712c91; continue; // 712946: jmp 0x712c91
      case 0x71294b:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 71294b: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x712c91; continue; } // 712953: je 0x712c91
        pc = 0x712959; continue;
      case 0x712959:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 712959: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71295d: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 712960: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 712963: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 712964: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712967: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 712969: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71296c: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71296f: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 712975: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 712978: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71297f: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x2000000, 32)) | 0; // 712984: and eax, 0x2000000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 712989: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 71298b: or eax, ecx
        if (R.zf) { pc = 0x712b5d; continue; } // 71298d: je 0x712b5d
        pc = 0x712993; continue;
      case 0x712993:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712993: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712996: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 71299c: cmp cl, 1
        if (!R.zf) { pc = 0x7129bd; continue; } // 71299f: jne 0x7129bd
        pc = 0x7129a1; continue;
      case 0x7129a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7129a1: cmp al, 2
        if (R.cL) { pc = 0x7129d7; continue; } // 7129a3: jl 0x7129d7
        pc = 0x7129a5; continue;
      case 0x7129a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7129a5: cmp al, 6
        if (!R.cLE) { pc = 0x7129d7; continue; } // 7129a7: jg 0x7129d7
        pc = 0x7129a9; continue;
      case 0x7129a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7129a9: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7129af: cmp al, 0xa
        if (R.cL) { pc = 0x7129d7; continue; } // 7129b1: jl 0x7129d7
        pc = 0x7129b3; continue;
      case 0x7129b3:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 7129b3: cmp al, 0xb
        if (R.cLE) { pc = 0x712b5d; continue; } // 7129b5: jle 0x712b5d
        pc = 0x7129bb; continue;
      case 0x7129bb:
        pc = 0x7129d7; continue; // 7129bb: jmp 0x7129d7
      case 0x7129bd:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7129bd: cmp al, 2
        if (R.cL) { pc = 0x7129d7; continue; } // 7129bf: jl 0x7129d7
        pc = 0x7129c1; continue;
      case 0x7129c1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7129c1: cmp al, 6
        if (!R.cLE) { pc = 0x7129d7; continue; } // 7129c3: jg 0x7129d7
        pc = 0x7129c5; continue;
      case 0x7129c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7129c5: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7129cb: test al, al
        if (R.cL) { pc = 0x7129d7; continue; } // 7129cd: jl 0x7129d7
        pc = 0x7129cf; continue;
      case 0x7129cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7129cf: cmp al, 1
        if (R.cLE) { pc = 0x712b5d; continue; } // 7129d1: jle 0x712b5d
        pc = 0x7129d7; continue;
      case 0x7129d7:
        R.sub(R.m.u8(((R.esp + 0x49) | 0) >>> 0), 0x2, 8); // 7129d7: cmp byte ptr [esp + 0x49], 2
        if (!R.cL) { pc = 0x712b5d; continue; } // 7129dc: jge 0x712b5d
        pc = 0x7129e2; continue;
      case 0x7129e2:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7129e2: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 7129e6: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7129ec: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7129ee: test ah, 1
        if (!R.zf) { pc = 0x712b5d; continue; } // 7129f1: jne 0x712b5d
        pc = 0x7129f7; continue;
      case 0x7129f7:
        R.sub(R.m.u16(((R.esp + 0x70) | 0) >>> 0), 0x0, 16); // 7129f7: cmp word ptr [esp + 0x70], 0
        if (R.zf) { pc = 0x712a45; continue; } // 7129fd: je 0x712a45
        pc = 0x7129ff; continue;
      case 0x7129ff:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7129ff: cmp cl, 1
        if (!R.zf) { pc = 0x712a0d; continue; } // 712a02: jne 0x712a0d
        pc = 0x712a04; continue;
      case 0x712a04:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712a04: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712a1a; continue; } // 712a0b: jge 0x712a1a
        pc = 0x712a0d; continue;
      case 0x712a0d:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 712a0d: test cl, cl
        if (!R.zf) { pc = 0x712a45; continue; } // 712a0f: jne 0x712a45
        pc = 0x712a11; continue;
      case 0x712a11:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712a11: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712a45; continue; } // 712a18: jge 0x712a45
        pc = 0x712a1a; continue;
      case 0x712a1a:
        R.edx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 712a1a: movsx edx, byte ptr [esi + 0x106]
        R.eax = (((R.edx + R.edx + 0x14) | 0)) | 0; // 712a21: lea eax, [edx + edx + 0x14]
        R.push((R.eax >>> 0)); // 712a25: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712a26: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 712a2b: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712a2f: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712a32: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 712a36: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712a3a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712a3c: test ah, 1
        if (R.zf) { pc = 0x712b5d; continue; } // 712a3f: je 0x712b5d
        pc = 0x712a45; continue;
      case 0x712a45:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 712a45: xor edx, edx
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 712a47: mov edi, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712a4b: mov dl, byte ptr [esi + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712a4e: mov cl, byte ptr [esi + 0x109]
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 712a54: movsx eax, word ptr [esi + 0x29]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt(30); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 712a58: imul edx, edx, 0x1e
        R.eax = (((R.edx + R.eax + 0x190) | 0)) | 0; // 712a5b: lea eax, [edx + eax + 0x190]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 712a62: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 712a65: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 712a67: sub edx, edi
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712a69: movsx eax, cl
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 712a6c: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712a70: fild dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 712a74: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712a78: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0x95) | 0)); // 712a7c: fmul dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * R.f32(((R.esi + 0xe1) | 0)); // 712a82: fmul dword ptr [esi + 0xe1]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 712a88: faddp st(1)
        R.ftol(); // 712a8a: call 0x945640
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712a8f: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 712a93: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712a95: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712a9b: cmp al, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 712a9d: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x712aab; continue; } // 712aa1: jl 0x712aab
        pc = 0x712aa3; continue;
      case 0x712aa3:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712aa3: cmp al, 6
        if (R.cLE) { pc = 0x712b5d; continue; } // 712aa5: jle 0x712b5d
        pc = 0x712aab; continue;
      case 0x712aab:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712aab: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 712ab1: test ecx, ecx
        if (R.zf) { pc = 0x712abd; continue; } // 712ab3: je 0x712abd
        pc = 0x712ab5; continue;
      case 0x712ab5:
        R.push((R.esi >>> 0)); // 712ab5: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 712ab6: call 0x6c38c0
        pc = 0x712abf; continue; // 712abb: jmp 0x712abf
      case 0x712abd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 712abd: xor eax, eax
        pc = 0x712abf; continue;
      case 0x712abf:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 712abf: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 712ac4: test ax, ax
        if (R.zf) { pc = 0x712b5d; continue; } // 712ac7: je 0x712b5d
        pc = 0x712acd; continue;
      case 0x712acd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712acd: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 712ad3: test ecx, ecx
        if (R.zf) { pc = 0x712adf; continue; } // 712ad5: je 0x712adf
        pc = 0x712ad7; continue;
      case 0x712ad7:
        R.push((R.esi >>> 0)); // 712ad7: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 712ad8: call 0x6c38f0
        pc = 0x712ae1; continue; // 712add: jmp 0x712ae1
      case 0x712adf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 712adf: xor eax, eax
        pc = 0x712ae1; continue;
      case 0x712ae1:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 712ae1: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 712ae6: test ax, ax
        if (R.zf) { pc = 0x712b5d; continue; } // 712ae9: je 0x712b5d
        pc = 0x712aeb; continue;
      case 0x712aeb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712aeb: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712aee: cmp al, 1
        if (!R.zf) { pc = 0x712afb; continue; } // 712af0: jne 0x712afb
        pc = 0x712af2; continue;
      case 0x712af2:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 712af2: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x712b5d; continue; } // 712af9: jl 0x712b5d
        pc = 0x712afb; continue;
      case 0x712afb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712afb: test al, al
        if (!R.zf) { pc = 0x712b08; continue; } // 712afd: jne 0x712b08
        pc = 0x712aff; continue;
      case 0x712aff:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 712aff: cmp byte ptr [esi + 0x103], 8
        if (!R.cLE) { pc = 0x712b5d; continue; } // 712b06: jg 0x712b5d
        pc = 0x712b08; continue;
      case 0x712b08:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712b08: movsx eax, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712b0b: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 712b0e: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 712b11: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 712b12: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 712b15: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 712b17: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 712b1a: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 712b1d: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712b20: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 712b26: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 712b2d: call 0x5b5270
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 712b32: mov dword ptr [esp + 0x9c], eax
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 712b39: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 712b3c: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 712b3e: or eax, edx
        if (R.zf) { pc = 0x712b5d; continue; } // 712b40: je 0x712b5d
        pc = 0x712b42; continue;
      case 0x712b42:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712b42: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 712b46: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.add((R.ecx >>> 0), 0x1f4, 32)) | 0; // 712b4a: add ecx, 0x1f4
        R.eax = (R.sub((R.eax >>> 0), 0xfa, 32)) | 0; // 712b50: sub eax, 0xfa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 712b55: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 712b59: mov dword ptr [esp + 0x30], eax
        pc = 0x712b5d; continue;
      case 0x712b5d:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 712b5d: movsx eax, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712b61: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 712b64: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 712b67: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 712b68: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 712b6b: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 712b6d: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 712b70: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 712b73: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712b76: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 712b7c: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 712b83: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x8000000, 32)) | 0; // 712b88: and eax, 0x8000000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 712b8d: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 712b8f: or eax, ecx
        if (R.zf) { pc = 0x712c0d; continue; } // 712b91: je 0x712c0d
        pc = 0x712b93; continue;
      case 0x712b93:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712b93: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712b96: cmp al, 1
        if (!R.zf) { pc = 0x712ba3; continue; } // 712b98: jne 0x712ba3
        pc = 0x712b9a; continue;
      case 0x712b9a:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712b9a: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712c0d; continue; } // 712ba1: jge 0x712c0d
        pc = 0x712ba3; continue;
      case 0x712ba3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712ba3: test al, al
        if (!R.zf) { pc = 0x712bd6; continue; } // 712ba5: jne 0x712bd6
        pc = 0x712ba7; continue;
      case 0x712ba7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712ba7: mov cl, byte ptr [esi + 0x103]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 712bad: cmp cl, 6
        if (R.cL) { pc = 0x712c0d; continue; } // 712bb0: jl 0x712c0d
        pc = 0x712bb2; continue;
      case 0x712bb2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712bb2: test al, al
        if (!R.zf) { pc = 0x712bd6; continue; } // 712bb4: jne 0x712bd6
        pc = 0x712bb6; continue;
      case 0x712bb6:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 712bb6: mov al, cl
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712bb8: cmp al, 0xb
        if (!R.zf) { pc = 0x712bca; continue; } // 712bba: jne 0x712bca
        pc = 0x712bbc; continue;
      case 0x712bbc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712bbc: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 712bc2: cmp al, 3
        if (R.cL) { pc = 0x712bca; continue; } // 712bc4: jl 0x712bca
        pc = 0x712bc6; continue;
      case 0x712bc6:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 712bc6: cmp al, 5
        if (R.cLE) { pc = 0x712c0d; continue; } // 712bc8: jle 0x712c0d
        pc = 0x712bca; continue;
      case 0x712bca:
        R.push(0x0); // 712bca: push 0
        R.push(0x0); // 712bcc: push 0
        R.push(0x0); // 712bce: push 0
        R.push(0x0); // 712bd0: push 0
        R.push(0xb); // 712bd2: push 0xb
        pc = 0x712bf8; continue; // 712bd4: jmp 0x712bf8
      case 0x712bd6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712bd6: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712bdc: test al, al
        if (!R.zf) { pc = 0x712bee; continue; } // 712bde: jne 0x712bee
        pc = 0x712be0; continue;
      case 0x712be0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712be0: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 712be6: cmp al, 3
        if (R.cL) { pc = 0x712bee; continue; } // 712be8: jl 0x712bee
        pc = 0x712bea; continue;
      case 0x712bea:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 712bea: cmp al, 5
        if (R.cLE) { pc = 0x712c0d; continue; } // 712bec: jle 0x712c0d
        pc = 0x712bee; continue;
      case 0x712bee:
        R.push(0x0); // 712bee: push 0
        R.push(0x0); // 712bf0: push 0
        R.push(0x0); // 712bf2: push 0
        R.push(0x0); // 712bf4: push 0
        R.push(0x0); // 712bf6: push 0
        pc = 0x712bf8; continue;
      case 0x712bf8:
        R.push(0x4); // 712bf8: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 712bfa: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 712bfc: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712c01: test al, al
        if (!R.zf) { pc = 0x712c0d; continue; } // 712c03: jne 0x712c0d
        pc = 0x712c05; continue;
      case 0x712c05:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x44) | 0) >>> 0), 0xdac, 32)); // 712c05: add dword ptr [esp + 0x44], 0xdac
        pc = 0x712c0d; continue;
      case 0x712c0d:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 712c0d: movsx eax, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712c11: mov cl, byte ptr [esi + 0x19]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 712c14: lea edx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 712c17: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 712c18: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 712c1b: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 712c1d: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 712c20: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 712c23: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712c26: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 712c2c: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 712c33: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x20000000, 32)) | 0; // 712c38: and eax, 0x20000000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 712c3d: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 712c3f: or eax, ecx
        if (R.zf) { pc = 0x712c91; continue; } // 712c41: je 0x712c91
        pc = 0x712c43; continue;
      case 0x712c43:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712c43: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 712c47: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712c4d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712c4f: test ah, 1
        if (!R.zf) { pc = 0x712c91; continue; } // 712c52: jne 0x712c91
        pc = 0x712c54; continue;
      case 0x712c54:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712c54: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 4.5); R.fpop(); // 712c58: fcomp qword ptr [0x96afa0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712c5e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712c60: test ah, 1
        if (R.zf) { pc = 0x712c91; continue; } // 712c63: je 0x712c91
        pc = 0x712c65; continue;
      case 0x712c65:
        R.fpush(R.f32(((R.esi + 0xb1) | 0))); // 712c65: fld dword ptr [esi + 0xb1]
        R.ftol(); // 712c6b: call 0x945640
        R.push((R.eax >>> 0)); // 712c70: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712c71: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 712c76: lea ecx, [eax + eax*2]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712c79: add esp, 4
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 712c7c: lea edx, [eax + ecx*8]
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 712c7f: movsx eax, word ptr [esi + 0x29]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 712c83: lea ecx, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 712c86: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 712c8a: lea eax, [edx + ecx*2]
        pc = 0x712c8d; continue;
      case 0x712c8d:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 712c8d: mov dword ptr [esp + 0x10], eax
        pc = 0x712c91; continue;
      case 0x712c91:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712c91: mov ecx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712c97: mov cl, byte ptr [ecx + 0x8ea9]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 712c9d: cmp cl, 2
        if (R.cL) { pc = 0x712cb8; continue; } // 712ca0: jl 0x712cb8
        pc = 0x712ca2; continue;
      case 0x712ca2:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712ca2: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.41); R.fpop(); // 712ca6: fcomp qword ptr [0x96d7a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712cac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 712cae: test ah, 0x41
        if (!R.zf) { pc = 0x712d28; continue; } // 712cb1: jne 0x712d28
        pc = 0x712cb3; continue;
      case 0x712cb3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 712cb3: cmp cl, 4
        if (!R.cL) { pc = 0x712d28; continue; } // 712cb6: jge 0x712d28
        pc = 0x712cb8; continue;
      case 0x712cb8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712cb8: mov al, byte ptr [esi + 0x27]
        R.edx = (((R.esp + 0xaa) | 0)) | 0; // 712cbb: lea edx, [esp + 0xaa]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712cc2: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] + 1.0; // 712cc6: fadd qword ptr [0x967890]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 712ccc: dec al
        R.push((R.edx >>> 0)); // 712cce: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712ccf: mov dl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 712cd5: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712cd6: mov cl, byte ptr [esi + 0x103]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 712cdc: fstp dword ptr [esp]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 712cdf: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 712ce1: sbb al, al
        R.eax = (R.logic((R.eax >>> 0) & 0xb, 32)) | 0; // 712ce3: and eax, 0xb
        R.push((R.eax >>> 0)); // 712ce6: push eax
        R.push(0x4); // 712ce7: push 4
        R.push((R.ecx >>> 0)); // 712ce9: push ecx
        R.push((R.edx >>> 0)); // 712cea: push edx
        R.push(0x16); // 712ceb: push 0x16
        R.ecx = ((R.esi >>> 0)) | 0; // 712ced: mov ecx, esi
        R.call(0x713e90, { n: 7, thisEcx: true, calleeClean: true }); // 712cef: call 0x713e90
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712cf4: cmp al, 2
        if (R.zf) { pc = 0x712d28; continue; } // 712cf6: je 0x712d28
        pc = 0x712cf8; continue;
      case 0x712cf8:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 8); // 712cf8: cmp al, byte ptr [esi + 0x2c]
        if (R.zf) { pc = 0x712d28; continue; } // 712cfb: je 0x712d28
        pc = 0x712cfd; continue;
      case 0x712cfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712cfd: mov al, byte ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712d01: test al, al
        if (!R.zf) { pc = 0x712d28; continue; } // 712d03: jne 0x712d28
        pc = 0x712d05; continue;
      case 0x712d05:
        R.eax = (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 712d05: movsx eax, byte ptr [esi + 0x2d]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 712d09: lea ecx, [eax + eax*2]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 712d0c: lea eax, [eax + ecx*8]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 712d0f: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 712d12: shl edx, 2
        R.push((R.edx >>> 0)); // 712d15: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712d16: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712d1b: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712d1f: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712d22: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 712d24: mov dword ptr [esp + 0x10], ecx
        pc = 0x712d28; continue;
      case 0x712d28:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712d28: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5.0); R.fpop(); // 712d2c: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712d32: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712d34: test ah, 1
        if (R.zf) { pc = 0x712d67; continue; } // 712d37: je 0x712d67
        pc = 0x712d39; continue;
      case 0x712d39:
        R.eax = (((R.m.u16(((R.esp + 0x70) | 0) >>> 0)) << 16 >> 16)) | 0; // 712d39: movsx eax, word ptr [esp + 0x70]
        R.ecx = ((R.eax >>> 0)) | 0; // 712d3e: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 712d40: imul ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 712d43: imul ecx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 712d46: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712d4a: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712d4e: fld dword ptr [esp + 0x18]
        R.st[0] = 10.0 - R.st[0]; // 712d52: fsubr qword ptr [0x9688b0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 712d58: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 712d5a: fxch st(1)
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 712d5c: fdivp st(1)
        R.ftol(); // 712d5e: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 712d63: sub dword ptr [esp + 0x10], eax
        pc = 0x712d67; continue;
      case 0x712d67:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712d67: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 712d6d: cmp byte ptr [edx + 0x8ea9], 3
        if (!R.zf) { pc = 0x712d7e; continue; } // 712d74: jne 0x712d7e
        pc = 0x712d76; continue;
      case 0x712d76:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x7d0, 32)); // 712d76: sub dword ptr [esp + 0x10], 0x7d0
        pc = 0x712d7e; continue;
      case 0x712d7e:
        R.fpush(R.f32(((R.esi + 0x9d) | 0))); // 712d7e: fld dword ptr [esi + 0x9d]
        R.eax = (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 712d84: movsx eax, byte ptr [esp + 0x43]
        R.ecx = (((R.m.u8(((R.esp + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 712d89: movsx ecx, byte ptr [esp + 0x2f]
        R.st[0] = R.st[0] * 15.0; // 712d8e: fmul dword ptr [0x96b020]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 712d94: sub eax, ecx
        R.st[0] = 400.0 - R.st[0]; // 712d96: fsubr dword ptr [0x96d830]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 712d9c: lea edx, [eax + eax*2]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x90) | 0)); // 712d9f: fmul dword ptr [esp + 0x90]
        R.edi = (((R.eax + R.edx * 8) | 0)) | 0; // 712da6: lea edi, [eax + edx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 712da9: shl edi, 2
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x90) | 0)); // 712dac: fmul dword ptr [esp + 0x90]
        R.ftol(); // 712db3: call 0x945640
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712db8: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 1.0); R.fpop(); // 712dbc: fcomp qword ptr [0x967890]
        R.ecx = ((R.edi >>> 0)) | 0; // 712dc2: mov ecx, edi
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712dc4: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712dc8: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 712dca: mov eax, dword ptr [esp + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 712dce: add eax, edi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 712dd0: add edx, ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 712dd2: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 712dd6: mov dword ptr [esp + 0x14], edx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712dda: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712ddc: test ah, 1
        if (!R.zf) { pc = 0x712f90; continue; } // 712ddf: jne 0x712f90
        pc = 0x712de5; continue;
      case 0x712de5:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712de5: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10000.0; // 712de9: fmul dword ptr [0x96d1b0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712def: mov bl, byte ptr [esi + 0x109]
        R.ftol(); // 712df5: call 0x945640
        R.push((R.eax >>> 0)); // 712dfa: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712dfb: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712e00: movsx edx, bl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712e03: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 712e06: imul edx, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712e09: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 712e0c: imul edx, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712e0f: movsx ecx, bl
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 712e12: imul edx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712e15: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 712e18: cmp edx, eax
        if (R.cLE) { pc = 0x712f90; continue; } // 712e1a: jle 0x712f90
        pc = 0x712e20; continue;
      case 0x712e20:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712e20: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712e23: mov al, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 712e29: cmp cl, 1
        if (!R.zf) { pc = 0x712e4a; continue; } // 712e2c: jne 0x712e4a
        pc = 0x712e2e; continue;
      case 0x712e2e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712e2e: cmp al, 2
        if (R.cL) { pc = 0x712e64; continue; } // 712e30: jl 0x712e64
        pc = 0x712e32; continue;
      case 0x712e32:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712e32: cmp al, 6
        if (!R.cLE) { pc = 0x712e64; continue; } // 712e34: jg 0x712e64
        pc = 0x712e36; continue;
      case 0x712e36:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712e36: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712e3c: cmp al, 0xa
        if (R.cL) { pc = 0x712e64; continue; } // 712e3e: jl 0x712e64
        pc = 0x712e40; continue;
      case 0x712e40:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712e40: cmp al, 0xb
        if (R.cLE) { pc = 0x712efe; continue; } // 712e42: jle 0x712efe
        pc = 0x712e48; continue;
      case 0x712e48:
        pc = 0x712e64; continue; // 712e48: jmp 0x712e64
      case 0x712e4a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712e4a: cmp al, 2
        if (R.cL) { pc = 0x712e64; continue; } // 712e4c: jl 0x712e64
        pc = 0x712e4e; continue;
      case 0x712e4e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712e4e: cmp al, 6
        if (!R.cLE) { pc = 0x712e64; continue; } // 712e50: jg 0x712e64
        pc = 0x712e52; continue;
      case 0x712e52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712e52: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712e58: test al, al
        if (R.cL) { pc = 0x712e64; continue; } // 712e5a: jl 0x712e64
        pc = 0x712e5c; continue;
      case 0x712e5c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712e5c: cmp al, 1
        if (R.cLE) { pc = 0x712efe; continue; } // 712e5e: jle 0x712efe
        pc = 0x712e64; continue;
      case 0x712e64:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712e64: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 712e68: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712e6e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712e70: test ah, 1
        if (!R.zf) { pc = 0x712efe; continue; } // 712e73: jne 0x712efe
        pc = 0x712e79; continue;
      case 0x712e79:
        R.sub(R.m.u8(((R.esp + 0x49) | 0) >>> 0), 0x2, 8); // 712e79: cmp byte ptr [esp + 0x49], 2
        if (!R.cL) { pc = 0x712efe; continue; } // 712e7e: jge 0x712efe
        pc = 0x712e80; continue;
      case 0x712e80:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 712e80: cmp cl, 1
        if (!R.zf) { pc = 0x712e8e; continue; } // 712e83: jne 0x712e8e
        pc = 0x712e85; continue;
      case 0x712e85:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712e85: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712e9b; continue; } // 712e8c: jge 0x712e9b
        pc = 0x712e8e; continue;
      case 0x712e8e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 712e8e: test cl, cl
        if (!R.zf) { pc = 0x712eaf; continue; } // 712e90: jne 0x712eaf
        pc = 0x712e92; continue;
      case 0x712e92:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 712e92: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x712eaf; continue; } // 712e99: jge 0x712eaf
        pc = 0x712e9b; continue;
      case 0x712e9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712e9b: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712ea1: test al, al
        if (!R.zf) { pc = 0x712efe; continue; } // 712ea3: jne 0x712efe
        pc = 0x712ea5; continue;
      case 0x712ea5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712ea5: mov al, byte ptr [esi + 0x10b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712eab: test al, al
        if (!R.zf) { pc = 0x712efe; continue; } // 712ead: jne 0x712efe
        pc = 0x712eaf; continue;
      case 0x712eaf:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 712eaf: fld dword ptr [esi + 0x95]
        R.fpush(3.0); // 712eb5: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 712ebb: call 0x945ff0
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 712ec0: movsx eax, word ptr [esi + 0x29]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 712ec4: mov ebx, dword ptr [esp + 0x30]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 712ec8: lea edx, [eax + eax*2]
        R.eax = (0x2710) | 0; // 712ecb: mov eax, 0x2710
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 712ed0: mov dword ptr [esp + 0x20], edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 712ed4: sub eax, ebx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712ed6: fild dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 712eda: mov dword ptr [esp + 0x20], eax
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 712ede: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712ee0: fild dword ptr [esp + 0x20]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 712ee4: faddp st(1)
        R.ftol(); // 712ee6: call 0x945640
        R.push((R.eax >>> 0)); // 712eeb: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712eec: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 712ef1: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712ef5: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712ef8: add ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 712efa: mov dword ptr [esp + 0x14], ecx
        pc = 0x712efe; continue;
      case 0x712efe:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 712efe: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 712f04: cmp byte ptr [ecx + 0x8ea9], 4
        if (!R.cL) { pc = 0x712f83; continue; } // 712f0b: jge 0x712f83
        pc = 0x712f0d; continue;
      case 0x712f0d:
        R.sub(R.m.u8(((R.esp + 0x27) | 0) >>> 0), 0x2, 8); // 712f0d: cmp byte ptr [esp + 0x27], 2
        if (!R.cL) { pc = 0x712f83; continue; } // 712f12: jge 0x712f83
        pc = 0x712f14; continue;
      case 0x712f14:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712f14: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5.0); R.fpop(); // 712f18: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712f1e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712f20: test ah, 1
        if (!R.zf) { pc = 0x712f47; continue; } // 712f23: jne 0x712f47
        pc = 0x712f25; continue;
      case 0x712f25:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712f25: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 7.0); R.fpop(); // 712f29: fcomp qword ptr [0x968988]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 712f2f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 712f31: test ah, 1
        if (R.zf) { pc = 0x712f83; continue; } // 712f34: je 0x712f83
        pc = 0x712f36; continue;
      case 0x712f36:
        R.push(0x1f4); // 712f36: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712f3b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712f40: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 712f43: test eax, eax
        if (!R.zf) { pc = 0x712f83; continue; } // 712f45: jne 0x712f83
        pc = 0x712f47; continue;
      case 0x712f47:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 712f47: fld dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 10.0; // 712f4b: fmul dword ptr [0x968a78]
        R.ftol(); // 712f51: call 0x945640
        R.push((R.eax >>> 0)); // 712f56: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712f57: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712f5c: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712f5f: cmp al, 0xa
        if (!R.cL) { pc = 0x712f65; continue; } // 712f61: jge 0x712f65
        pc = 0x712f63; continue;
      case 0x712f63:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 712f63: mov al, 0xa
        pc = 0x712f65; continue;
      case 0x712f65:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 712f65: movsx ecx, al
        R.eax = (0x61a80) | 0; // 712f68: mov eax, 0x61a80
        R.edx = R.eax < 0 ? -1 : 0; // 712f6d: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 712f6e: idiv ecx
        R.push((R.eax >>> 0)); // 712f70: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712f71: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 712f76: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 712f7a: add esp, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 712f7d: add ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 712f7f: mov dword ptr [esp + 0x10], ecx
        pc = 0x712f83; continue;
      case 0x712f83:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, R.sub(R.m.u32(((R.esp + 0x44) | 0) >>> 0), 0x2710, 32)); // 712f83: sub dword ptr [esp + 0x44], 0x2710
        pc = 0x7130a9; continue; // 712f8b: jmp 0x7130a9
      case 0x712f90:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712f90: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712f93: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712f95: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x712fb9; continue; } // 712f9b: jne 0x712fb9
        pc = 0x712f9d; continue;
      case 0x712f9d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712f9d: cmp al, 2
        if (R.cL) { pc = 0x712fd3; continue; } // 712f9f: jl 0x712fd3
        pc = 0x712fa1; continue;
      case 0x712fa1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712fa1: cmp al, 6
        if (!R.cLE) { pc = 0x712fd3; continue; } // 712fa3: jg 0x712fd3
        pc = 0x712fa5; continue;
      case 0x712fa5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712fa5: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 712fab: cmp al, 0xa
        if (R.cL) { pc = 0x712fd3; continue; } // 712fad: jl 0x712fd3
        pc = 0x712faf; continue;
      case 0x712faf:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 712faf: cmp al, 0xb
        if (R.cLE) { pc = 0x7130a9; continue; } // 712fb1: jle 0x7130a9
        pc = 0x712fb7; continue;
      case 0x712fb7:
        pc = 0x712fd3; continue; // 712fb7: jmp 0x712fd3
      case 0x712fb9:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 712fb9: cmp al, 2
        if (R.cL) { pc = 0x712fd3; continue; } // 712fbb: jl 0x712fd3
        pc = 0x712fbd; continue;
      case 0x712fbd:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 712fbd: cmp al, 6
        if (!R.cLE) { pc = 0x712fd3; continue; } // 712fbf: jg 0x712fd3
        pc = 0x712fc1; continue;
      case 0x712fc1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 712fc1: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 712fc7: test al, al
        if (R.cL) { pc = 0x712fd3; continue; } // 712fc9: jl 0x712fd3
        pc = 0x712fcb; continue;
      case 0x712fcb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 712fcb: cmp al, 1
        if (R.cLE) { pc = 0x7130a9; continue; } // 712fcd: jle 0x7130a9
        pc = 0x712fd3; continue;
      case 0x712fd3:
        R.edx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 712fd3: movsx edx, byte ptr [esi + 0x106]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 712fda: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 712fde: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 30.0; // 712fe2: fmul qword ptr [0x968dd8]
        R.ftol(); // 712fe8: call 0x945640
        R.push((R.eax >>> 0)); // 712fed: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712fee: call 0x90cfc0
        R.push(0xc8); // 712ff3: push 0xc8
        R.edi = ((R.eax >>> 0)) | 0; // 712ff8: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 712ffa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 712fff: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 713002: cmp edi, eax
        if (R.cLE) { pc = 0x7130a9; continue; } // 713004: jle 0x7130a9
        pc = 0x71300a; continue;
      case 0x71300a:
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 71300a: movsx eax, byte ptr [esi + 0x102]
        R.ecx = (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) << 24 >> 24)) | 0; // 713011: movsx ecx, byte ptr [esi + 0x103]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 713018: lea eax, [eax + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71301b: xor bl, bl
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 71301d: lea eax, [ecx + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 713020: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 713023: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713026: mov eax, dword ptr [esi + 0x19e]
        R.edi = (((R.eax + R.edx * 2 + 0x215e) | 0)) | 0; // 71302c: lea edi, [eax + edx*2 + 0x215e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713033: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 713036: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 713038: sete cl
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71303b: movsx eax, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71303e: mov cl, byte ptr [edi + eax + 0x58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 713042: test cl, cl
        if (R.cLE) { pc = 0x7130a9; continue; } // 713044: jle 0x7130a9
        pc = 0x713046; continue;
      case 0x713046:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 713046: mov ebp, dword ptr [esp + 0x14]
        pc = 0x71304a; continue;
      case 0x71304a:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 71304a: lea edx, [eax + eax*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71304d: movsx ecx, bl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 713050: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713053: add eax, ecx
        R.edx = (R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0)) | 0; // 713055: mov edx, dword ptr [edi + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713058: mov al, byte ptr [edx + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71305b: test al, al
        if (R.zf) { pc = 0x713092; continue; } // 71305d: je 0x713092
        pc = 0x71305f; continue;
      case 0x71305f:
        R.eax = (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 71305f: movsx eax, byte ptr [esi + 0x17]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 713063: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 713066: lea edx, [eax + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 713069: shl edx, 2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 71306c: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 713070: fild dword ptr [esp + 0x20]
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 713074: fld dword ptr [esi + 0x95]
        R.st[0] = R.st[0] * 125.0; // 71307a: fmul dword ptr [0x96d7c0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 713080: faddp st(1)
        R.ftol(); // 713082: call 0x945640
        R.push((R.eax >>> 0)); // 713087: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713088: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71308d: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 713090: add ebp, eax
        pc = 0x713092; continue;
      case 0x713092:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713092: mov dl, byte ptr [esi + 0x27]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 713095: inc bl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 713097: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 713099: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71309c: movsx eax, al
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.edi + R.eax + 0x58) | 0) >>> 0), 8); // 71309f: cmp bl, byte ptr [edi + eax + 0x58]
        if (R.cL) { pc = 0x71304a; continue; } // 7130a3: jl 0x71304a
        pc = 0x7130a5; continue;
      case 0x7130a5:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 7130a5: mov dword ptr [esp + 0x14], ebp
        pc = 0x7130a9; continue;
      case 0x7130a9:
        R.edi = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7130a9: mov edi, dword ptr [esi + 0x19e]
        R.ecx = (((R.m.u8(((R.edi + 0x8ea9) | 0) >>> 0)) << 24 >> 24)) | 0; // 7130af: movsx ecx, byte ptr [edi + 0x8ea9]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 7130b6: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7130ba: fild dword ptr [esp + 0x20]
        R.fpush(3.0); // 7130be: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 7130c4: call 0x945ff0
        R.st[0] = R.st[0] * -200.0; // 7130c9: fmul qword ptr [0x96d828]
        R.ftol(); // 7130cf: call 0x945640
        R.ebp = ((R.eax >>> 0)) | 0; // 7130d4: mov ebp, eax
        R.eax = (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) << 16 >> 16)) | 0; // 7130d6: movsx eax, word ptr [esi + 0x19c]
        R.fpush(10000.0); // 7130dd: fld dword ptr [0x96d1b0]
        R.st[0] = R.st[0] - R.f32(((R.esi + 0x4d) | 0)); // 7130e3: fsub dword ptr [esi + 0x4d]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7130e6: lea edx, [eax + eax*4]
        R.eax = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 7130e9: movsx eax, word ptr [esi + 0x29]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7130ed: shl edx, 1
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 7130ef: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7130f1: sub eax, edx
        R.st[0] = R.st[0] * -0.20000000298023224; // 7130f3: fmul dword ptr [0x96d820]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 7130f9: lea ebx, [eax + eax*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 7130fc: shl ebx, 1
        R.ftol(); // 7130fe: call 0x945640
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 713103: sub ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 713105: sub ebx, ebp
        R.ebp = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 713107: mov ebp, dword ptr [esp + 0x58]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 71310b: test ebp, ebp
        if (R.zf) { pc = 0x713135; continue; } // 71310d: je 0x713135
        pc = 0x71310f; continue;
      case 0x71310f:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 71310f: mov ecx, dword ptr [esp + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 713113: test ecx, ecx
        if (R.cLE) { pc = 0x713135; continue; } // 713115: jle 0x713135
        pc = 0x713117; continue;
      case 0x713117:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713117: mov al, byte ptr [esp + 0x8c]
        R.sub(((R.eax >>> 0) & 0xff), 0x5e, 8); // 71311e: cmp al, 0x5e
        if (R.zf) { pc = 0x71312e; continue; } // 713120: je 0x71312e
        pc = 0x713122; continue;
      case 0x713122:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 713122: cmp al, 8
        if (R.zf) { pc = 0x71312e; continue; } // 713124: je 0x71312e
        pc = 0x713126; continue;
      case 0x713126:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 713126: cmp al, 7
        if (R.zf) { pc = 0x71312e; continue; } // 713128: je 0x71312e
        pc = 0x71312a; continue;
      case 0x71312a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71312a: cmp al, 6
        if (!R.zf) { pc = 0x713135; continue; } // 71312c: jne 0x713135
        pc = 0x71312e; continue;
      case 0x71312e:
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 71312e: add ebx, ecx
        pc = 0x713210; continue; // 713130: jmp 0x713210
      case 0x713135:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713135: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 713138: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 713139: movsx eax, byte ptr [esi + 0x27]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 71313d: add edi, eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 71313f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 713142: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 713145: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 713147: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71314a: lea edx, [ecx + ecx*4]
        R.ecx = (((R.edi + R.edx * 2 + 0x91e2) | 0)) | 0; // 71314d: lea ecx, [edi + edx*2 + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 713154: call 0x5b5270
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 713159: mov dword ptr [esp + 0x9c], eax
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 713160: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 713163: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 713165: or eax, edx
        if (R.zf) { pc = 0x713210; continue; } // 713167: je 0x713210
        pc = 0x71316d; continue;
      case 0x71316d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71316d: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 713173: test ecx, ecx
        if (R.zf) { pc = 0x71317f; continue; } // 713175: je 0x71317f
        pc = 0x713177; continue;
      case 0x713177:
        R.push((R.esi >>> 0)); // 713177: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 713178: call 0x6c38c0
        pc = 0x713181; continue; // 71317d: jmp 0x713181
      case 0x71317f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71317f: xor eax, eax
        pc = 0x713181; continue;
      case 0x713181:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 713181: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 713186: test ax, ax
        if (R.zf) { pc = 0x713210; continue; } // 713189: je 0x713210
        pc = 0x71318f; continue;
      case 0x71318f:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71318f: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 713195: test ecx, ecx
        if (R.zf) { pc = 0x7131a1; continue; } // 713197: je 0x7131a1
        pc = 0x713199; continue;
      case 0x713199:
        R.push((R.esi >>> 0)); // 713199: push esi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 71319a: call 0x6c38f0
        pc = 0x7131a3; continue; // 71319f: jmp 0x7131a3
      case 0x7131a1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7131a1: xor eax, eax
        pc = 0x7131a3; continue;
      case 0x7131a3:
        R.eax = (R.logic((R.eax >>> 0) & 0x880, 32)) | 0; // 7131a3: and eax, 0x880
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7131a8: test ax, ax
        if (R.zf) { pc = 0x713210; continue; } // 7131ab: je 0x713210
        pc = 0x7131ad; continue;
      case 0x7131ad:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7131ad: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7131b3: test cl, cl
        if (R.zf) { pc = 0x7131bc; continue; } // 7131b5: je 0x7131bc
        pc = 0x7131b7; continue;
      case 0x7131b7:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 7131b7: cmp cl, 0xb
        if (!R.zf) { pc = 0x7131c4; continue; } // 7131ba: jne 0x7131c4
        pc = 0x7131bc; continue;
      case 0x7131bc:
        R.ebx = (R.add((R.ebx >>> 0), 0x1f4, 32)) | 0; // 7131bc: add ebx, 0x1f4
        pc = 0x713210; continue; // 7131c2: jmp 0x713210
      case 0x7131c4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7131c4: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7131ca: cmp al, 2
        if (R.cL) { pc = 0x7131d2; continue; } // 7131cc: jl 0x7131d2
        pc = 0x7131ce; continue;
      case 0x7131ce:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7131ce: cmp al, 6
        if (R.cLE) { pc = 0x713210; continue; } // 7131d0: jle 0x713210
        pc = 0x7131d2; continue;
      case 0x7131d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7131d2: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7131d5: cmp al, 1
        if (!R.zf) { pc = 0x7131de; continue; } // 7131d7: jne 0x7131de
        pc = 0x7131d9; continue;
      case 0x7131d9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 7131d9: cmp cl, 3
        if (R.cL) { pc = 0x7131e7; continue; } // 7131dc: jl 0x7131e7
        pc = 0x7131de; continue;
      case 0x7131de:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7131de: test al, al
        if (!R.zf) { pc = 0x7131f2; continue; } // 7131e0: jne 0x7131f2
        pc = 0x7131e2; continue;
      case 0x7131e2:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 7131e2: cmp cl, 8
        if (R.cLE) { pc = 0x7131f2; continue; } // 7131e5: jle 0x7131f2
        pc = 0x7131e7; continue;
      case 0x7131e7:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7131e7: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7131eb: add eax, 0x7d0
        pc = 0x71320c; continue; // 7131f0: jmp 0x71320c
      case 0x7131f2:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7131f2: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 5.0); R.fpop(); // 7131f6: fcomp qword ptr [0x9688a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7131fc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7131fe: test ah, 1
        if (R.zf) { pc = 0x713210; continue; } // 713201: je 0x713210
        pc = 0x713203; continue;
      case 0x713203:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 713203: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x1770, 32)) | 0; // 713207: add eax, 0x1770
        pc = 0x71320c; continue;
      case 0x71320c:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 71320c: mov dword ptr [esp + 0x14], eax
        pc = 0x713210; continue;
      case 0x713210:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 713210: mov eax, dword ptr [esp + 0x4c]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 713214: mov edi, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713218: test eax, eax
        if (!R.zf) { pc = 0x713236; continue; } // 71321a: jne 0x713236
        pc = 0x71321c; continue;
      case 0x71321c:
        R.sub((R.edi >>> 0), 0x7d0, 32); // 71321c: cmp edi, 0x7d0
        if (R.cLE) { pc = 0x713236; continue; } // 713222: jle 0x713236
        pc = 0x713224; continue;
      case 0x713224:
        R.sub(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0xffce, 16); // 713224: cmp word ptr [esi + 0x29], -0x32
        if (R.cLE) { pc = 0x713236; continue; } // 713229: jle 0x713236
        pc = 0x71322b; continue;
      case 0x71322b:
        R.push((R.edi >>> 0)); // 71322b: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71322c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 713231: add esp, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 713234: add ebx, eax
        pc = 0x713236; continue;
      case 0x713236:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713236: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71323c: test al, al
        if (!R.zf) { pc = 0x71324b; continue; } // 71323e: jne 0x71324b
        pc = 0x713240; continue;
      case 0x713240:
        R.push((R.ebx >>> 0)); // 713240: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713241: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 713246: add esp, 4
        R.ebx = ((R.eax >>> 0)) | 0; // 713249: mov ebx, eax
        pc = 0x71324b; continue;
      case 0x71324b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71324b: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 71324e: cmp al, 1
        if (!R.zf) { pc = 0x71325b; continue; } // 713250: jne 0x71325b
        pc = 0x713252; continue;
      case 0x713252:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 713252: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x713268; continue; } // 713259: jge 0x713268
        pc = 0x71325b; continue;
      case 0x71325b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71325b: test al, al
        if (!R.zf) { pc = 0x713272; continue; } // 71325d: jne 0x713272
        pc = 0x71325f; continue;
      case 0x71325f:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 71325f: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x713272; continue; } // 713266: jge 0x713272
        pc = 0x713268; continue;
      case 0x713268:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 713268: xor eax, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 71326a: test ebx, ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 71326c: setl al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 71326f: dec eax
        R.ebx = (R.logic((R.ebx >>> 0) & (R.eax >>> 0), 32)) | 0; // 713270: and ebx, eax
        pc = 0x713272; continue;
      case 0x713272:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 713272: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713276: mov cl, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 71327c: sub eax, ebx
        R.push((R.ecx >>> 0)); // 71327e: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71327f: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 713285: mov dword ptr [esp + 0x18], eax
        R.call(0x6cb910, { n: 1, thisEcx: false, calleeClean: true }); // 713289: call 0x6cb910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71328e: test al, al
        if (R.zf) { pc = 0x713333; continue; } // 713290: je 0x713333
        pc = 0x713296; continue;
      case 0x713296:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713296: mov edx, dword ptr [esi + 0x19e]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 71329c: test edx, edx
        if (R.zf) { pc = 0x7132ad; continue; } // 71329e: je 0x7132ad
        pc = 0x7132a0; continue;
      case 0x7132a0:
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 7132a0: cmp byte ptr [edx + 0x8ea9], 3
        if (!R.cL) { pc = 0x713333; continue; } // 7132a7: jge 0x713333
        pc = 0x7132ad; continue;
      case 0x7132ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7132ad: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7132b0: test al, al
        if (!R.zf) { pc = 0x7132bd; continue; } // 7132b2: jne 0x7132bd
        pc = 0x7132b4; continue;
      case 0x7132b4:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0xb, 8); // 7132b4: cmp byte ptr [esi + 0x103], 0xb
        if (R.zf) { pc = 0x7132cb; continue; } // 7132bb: je 0x7132cb
        pc = 0x7132bd; continue;
      case 0x7132bd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7132bd: cmp al, 1
        if (!R.zf) { pc = 0x713333; continue; } // 7132bf: jne 0x713333
        pc = 0x7132c1; continue;
      case 0x7132c1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7132c1: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7132c7: test cl, cl
        if (!R.zf) { pc = 0x713333; continue; } // 7132c9: jne 0x713333
        pc = 0x7132cb; continue;
      case 0x7132cb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7132cb: test ebp, ebp
        if (R.zf) { pc = 0x7134a3; continue; } // 7132cd: je 0x7134a3
        pc = 0x7132d3; continue;
      case 0x7132d3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7132d3: mov cl, byte ptr [esp + 0x8c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 7132da: cmp cl, 8
        if (R.zf) { pc = 0x7132ed; continue; } // 7132dd: je 0x7132ed
        pc = 0x7132df; continue;
      case 0x7132df:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 7132df: cmp cl, 7
        if (R.zf) { pc = 0x7132ed; continue; } // 7132e2: je 0x7132ed
        pc = 0x7132e4; continue;
      case 0x7132e4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 7132e4: cmp cl, 6
        if (!R.zf) { pc = 0x7134a3; continue; } // 7132e7: jne 0x7134a3
        pc = 0x7132ed; continue;
      case 0x7132ed:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7132ed: mov ecx, dword ptr [esp + 0x30]
        R.ebp = (0x5dc) | 0; // 7132f1: mov ebp, 0x5dc
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 7132f6: add ecx, ebp
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7132f8: movsx eax, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 7132fb: mov dword ptr [esp + 0x30], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7132ff: mov cl, byte ptr [esi + 0x19]
        R.push((R.ecx >>> 0)); // 713302: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 713303: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 713306: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 713309: sub ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 71330b: add edx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 71330d: lea ecx, [eax + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 713310: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2 + 0x91e2) | 0)) | 0; // 713313: lea ecx, [edx + ecx*2 + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71331a: call 0x5b5270
        R.m.w32(((R.esp + 0x9c) | 0) >>> 0, (R.eax >>> 0)); // 71331f: mov dword ptr [esp + 0x9c], eax
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 713326: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 713329: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 71332b: or eax, edx
        if (R.zf) { pc = 0x713333; continue; } // 71332d: je 0x713333
        pc = 0x71332f; continue;
      case 0x71332f:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x30) | 0) >>> 0), (R.ebp >>> 0), 32)); // 71332f: add dword ptr [esp + 0x30], ebp
        pc = 0x713333; continue;
      case 0x713333:
        R.edx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 713333: movsx edx, byte ptr [esi + 0x106]
        R.eax = (0x14) | 0; // 71333a: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71333f: sub eax, edx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 713341: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 713344: lea edx, [eax + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 713347: shl edx, 1
        R.push((R.edx >>> 0)); // 713349: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71334a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 71334f: mov ecx, dword ptr [esp + 0x34]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 713353: add ecx, eax
        R.eax = (0x14) | 0; // 713355: mov eax, 0x14
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 71335a: mov dword ptr [esp + 0x34], ecx
        R.ecx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 71335e: movsx ecx, byte ptr [esi + 0x106]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713365: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 713367: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 71336a: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 71336d: shl eax, 1
        R.push((R.eax >>> 0)); // 71336f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713370: call 0x90cfc0
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 713375: mov ebp, dword ptr [esp + 0x1c]
        R.ecx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 713379: movsx ecx, byte ptr [esi + 0x106]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 713380: add ebp, eax
        R.eax = (0x14) | 0; // 713382: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 713387: sub eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 713389: mov dword ptr [esp + 0x1c], ebp
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 71338d: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 713390: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 713393: shl eax, 1
        R.push((R.eax >>> 0)); // 713395: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713396: call 0x90cfc0
        R.ebp = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 71339b: mov ebp, dword ptr [esp + 0x50]
        R.ecx = (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) << 24 >> 24)) | 0; // 71339f: movsx ecx, byte ptr [esi + 0x106]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7133a6: add ebp, eax
        R.eax = (0x14) | 0; // 7133a8: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7133ad: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7133af: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 7133b2: lea eax, [eax + edx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7133b5: shl eax, 1
        R.push((R.eax >>> 0)); // 7133b7: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7133b8: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7133bd: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7133bf: mov eax, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7133c3: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7133c6: cmp edi, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7133c8: mov bl, 3
        if (!R.cL) { pc = 0x713416; continue; } // 7133ca: jge 0x713416
        pc = 0x7133cc; continue;
      case 0x7133cc:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7133cc: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7133d2: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7133d8: cmp al, 4
        if (R.zf) { pc = 0x713416; continue; } // 7133da: je 0x713416
        pc = 0x7133dc; continue;
      case 0x7133dc:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7133dc: cmp al, 0xff
        if (R.zf) { pc = 0x713416; continue; } // 7133de: je 0x713416
        pc = 0x7133e0; continue;
      case 0x7133e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7133e0: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7133e3: test al, al
        if (!R.zf) { pc = 0x7133f9; continue; } // 7133e5: jne 0x7133f9
        pc = 0x7133e7; continue;
      case 0x7133e7:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 7133e7: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x7133f9; continue; } // 7133ee: jne 0x7133f9
        pc = 0x7133f0; continue;
      case 0x7133f0:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0xb, 8); // 7133f0: cmp byte ptr [esi + 0x103], 0xb
        if (R.zf) { pc = 0x713416; continue; } // 7133f7: je 0x713416
        pc = 0x7133f9; continue;
      case 0x7133f9:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7133f9: cmp al, 1
        if (!R.zf) { pc = 0x713410; continue; } // 7133fb: jne 0x713410
        pc = 0x7133fd; continue;
      case 0x7133fd:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 7133fd: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x713410; continue; } // 713404: jne 0x713410
        pc = 0x713406; continue;
      case 0x713406:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713406: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71340c: test al, al
        if (R.zf) { pc = 0x713416; continue; } // 71340e: je 0x713416
        pc = 0x713410; continue;
      case 0x713410:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 713410: mov edi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 713414: mov bl, 4
        pc = 0x713416; continue;
      case 0x713416:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 713416: cmp edi, ebp
        if (!R.cL) { pc = 0x71345c; continue; } // 713418: jge 0x71345c
        pc = 0x71341a; continue;
      case 0x71341a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71341a: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713420: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 713426: cmp al, 4
        if (R.zf) { pc = 0x71345c; continue; } // 713428: je 0x71345c
        pc = 0x71342a; continue;
      case 0x71342a:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 71342a: cmp al, 0xff
        if (R.zf) { pc = 0x71345c; continue; } // 71342c: je 0x71345c
        pc = 0x71342e; continue;
      case 0x71342e:
        R.push(0x1); // 71342e: push 1
        R.push((R.esi >>> 0)); // 713430: push esi
        R.call(0x6bd5b0, { n: 2, thisEcx: true, calleeClean: true }); // 713431: call 0x6bd5b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713436: test al, al
        if (!R.zf) { pc = 0x71345c; continue; } // 713438: jne 0x71345c
        pc = 0x71343a; continue;
      case 0x71343a:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0x10, 16); // 71343a: cmp word ptr [esi + 0x198], 0x10
        if (!R.zf) { pc = 0x713458; continue; } // 713442: jne 0x713458
        pc = 0x713444; continue;
      case 0x713444:
        R.edx = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 713444: movsx edx, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713448: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + R.eax + 0x8d46) | 0) >>> 0), 0xc, 8); // 71344e: cmp byte ptr [edx + eax + 0x8d46], 0xc
        if (!R.cL) { pc = 0x71345c; continue; } // 713456: jge 0x71345c
        pc = 0x713458; continue;
      case 0x713458:
        R.edi = ((R.ebp >>> 0)) | 0; // 713458: mov edi, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 71345a: mov bl, 2
        pc = 0x71345c; continue;
      case 0x71345c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 71345c: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 713463: cmp ax, 0x10
        if (R.zf) { pc = 0x71347c; continue; } // 713467: je 0x71347c
        pc = 0x713469; continue;
      case 0x713469:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713469: mov ecx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0xff, 8); // 71346f: cmp byte ptr [ecx + 0x8ea9], 0xff
        if (R.zf) { pc = 0x713738; continue; } // 713476: je 0x713738
        pc = 0x71347c; continue;
      case 0x71347c:
        R.sub((R.edi >>> 0), R.m.u32(((R.esp + 0x30) | 0) >>> 0), 32); // 71347c: cmp edi, dword ptr [esp + 0x30]
        if (!R.cL) { pc = 0x71353c; continue; } // 713480: jge 0x71353c
        pc = 0x713486; continue;
      case 0x713486:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 713486: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x71353c; continue; } // 71348e: je 0x71353c
        pc = 0x713494; continue;
      case 0x713494:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 713494: mov ecx, dword ptr [esp + 0x58]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 713498: test ecx, ecx
        if (R.zf) { pc = 0x7134d8; continue; } // 71349a: je 0x7134d8
        pc = 0x71349c; continue;
      case 0x71349c:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 71349c: mov bl, 1
        pc = 0x71373a; continue; // 71349e: jmp 0x71373a
      case 0x7134a3:
        R.push(0xa); // 7134a3: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7134a5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7134aa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7134ad: test eax, eax
        if (R.zf) { pc = 0x713333; continue; } // 7134af: je 0x713333
        pc = 0x7134b5; continue;
      case 0x7134b5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7134b5: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7134bb: test eax, eax
        if (R.zf) { pc = 0x7139e0; continue; } // 7134bd: je 0x7139e0
        pc = 0x7134c3; continue;
      case 0x7134c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7134c3: mov al, byte ptr [eax + 0x8ea9]
        R.push(0x0); // 7134c9: push 0
        R.push((R.eax >>> 0)); // 7134cb: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7134cc: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 7134ce: call 0x6fa490
        pc = 0x713cc5; continue; // 7134d3: jmp 0x713cc5
      case 0x7134d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x53) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7134d8: mov cl, byte ptr [esp + 0x53]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7134dc: test cl, cl
        if (R.zf) { pc = 0x713506; continue; } // 7134de: je 0x713506
        pc = 0x7134e0; continue;
      case 0x7134e0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7134e0: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7134e3: cmp cl, 1
        if (!R.zf) { pc = 0x7134f1; continue; } // 7134e6: jne 0x7134f1
        pc = 0x7134e8; continue;
      case 0x7134e8:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x3, 8); // 7134e8: cmp byte ptr [esi + 0x103], 3
        if (R.cL) { pc = 0x713506; continue; } // 7134ef: jl 0x713506
        pc = 0x7134f1; continue;
      case 0x7134f1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7134f1: test cl, cl
        if (!R.zf) { pc = 0x71378e; continue; } // 7134f3: jne 0x71378e
        pc = 0x7134f9; continue;
      case 0x7134f9:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x8, 8); // 7134f9: cmp byte ptr [esi + 0x103], 8
        if (R.cLE) { pc = 0x71378e; continue; } // 713500: jle 0x71378e
        pc = 0x713506; continue;
      case 0x713506:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713506: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 71350c: cmp byte ptr [edx + 0x8ea9], 4
        if (R.zf) { pc = 0x71378e; continue; } // 713513: je 0x71378e
        pc = 0x713519; continue;
      case 0x713519:
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16)) & 0xffff) << 0)) | 0; // 713519: sub ax, 0x10
        R.eax = ((R.eax & 0xffff0000) | (((R.neg(((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 71351d: neg ax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 713520: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 713522: and al, 0xf8
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 713524: add eax, 0xa
        R.push((R.eax >>> 0)); // 713527: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713528: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 71352d: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71352f: add esp, 4
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 713532: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 713534: sbb bl, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8)) & 0xff) << 0)) | 0; // 713536: and bl, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 713539: add bl, 2
        pc = 0x71353c; continue;
      case 0x71353c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 71353c: cmp bl, 3
        if (!R.zf) { pc = 0x713618; continue; } // 71353f: jne 0x713618
        pc = 0x713545; continue;
      case 0x713545:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713545: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713548: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71354a: mov al, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x713570; continue; } // 713550: jne 0x713570
        pc = 0x713552; continue;
      case 0x713552:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 713552: cmp al, 0xb
        if (!R.zf) { pc = 0x713564; continue; } // 713554: jne 0x713564
        pc = 0x713556; continue;
      case 0x713556:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713556: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 71355c: cmp al, bl
        if (R.cL) { pc = 0x713564; continue; } // 71355e: jl 0x713564
        pc = 0x713560; continue;
      case 0x713560:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 713560: cmp al, 5
        if (R.cLE) { pc = 0x7135db; continue; } // 713562: jle 0x7135db
        pc = 0x713564; continue;
      case 0x713564:
        R.push(0x0); // 713564: push 0
        R.push(0x0); // 713566: push 0
        R.push(0x0); // 713568: push 0
        R.push(0x0); // 71356a: push 0
        R.push(0xb); // 71356c: push 0xb
        pc = 0x71358c; continue; // 71356e: jmp 0x71358c
      case 0x713570:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713570: test al, al
        if (!R.zf) { pc = 0x713582; continue; } // 713572: jne 0x713582
        pc = 0x713574; continue;
      case 0x713574:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713574: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 71357a: cmp al, 3
        if (R.cL) { pc = 0x713582; continue; } // 71357c: jl 0x713582
        pc = 0x71357e; continue;
      case 0x71357e:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 71357e: cmp al, 5
        if (R.cLE) { pc = 0x7135db; continue; } // 713580: jle 0x7135db
        pc = 0x713582; continue;
      case 0x713582:
        R.push(0x0); // 713582: push 0
        R.push(0x0); // 713584: push 0
        R.push(0x0); // 713586: push 0
        R.push(0x0); // 713588: push 0
        R.push(0x0); // 71358a: push 0
        pc = 0x71358c; continue;
      case 0x71358c:
        R.push(0x4); // 71358c: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 71358e: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 713590: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713595: test al, al
        if (!R.zf) { pc = 0x7135db; continue; } // 713597: jne 0x7135db
        pc = 0x713599; continue;
      case 0x713599:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713599: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71359f: mov al, byte ptr [eax + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 7135a5: cmp al, 3
        if (!R.zf) { pc = 0x713609; continue; } // 7135a7: jne 0x713609
        pc = 0x7135a9; continue;
      case 0x7135a9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7135a9: mov bl, byte ptr [esi + 0x109]
        R.push(0xf); // 7135af: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7135b1: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7135b6: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7135b9: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7135bc: cmp ecx, eax
        if (R.cLE) { pc = 0x713738; continue; } // 7135be: jle 0x713738
        pc = 0x7135c4; continue;
      case 0x7135c4:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7135c4: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.1); R.fpop(); // 7135c8: fcomp qword ptr [0x96d700]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7135ce: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7135d0: test ah, 1
        if (R.zf) { pc = 0x713738; continue; } // 7135d3: je 0x713738
        pc = 0x7135d9; continue;
      case 0x7135d9:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 7135d9: mov bl, 3
        pc = 0x7135db; continue;
      case 0x7135db:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7135db: mov edx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7135e1: mov cl, byte ptr [edx + 0x8ea9]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 7135e7: cmp cl, 4
        if (!R.zf) { pc = 0x7135fd; continue; } // 7135ea: jne 0x7135fd
        pc = 0x7135ec; continue;
      case 0x7135ec:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7135ec: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 2.0); R.fpop(); // 7135f0: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7135f6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7135f8: test ah, 1
        if (R.zf) { pc = 0x713602; continue; } // 7135fb: je 0x713602
        pc = 0x7135fd; continue;
      case 0x7135fd:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7135fd: cmp cl, 0xff
        if (!R.zf) { pc = 0x713640; continue; } // 713600: jne 0x713640
        pc = 0x713602; continue;
      case 0x713602:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713602: mov bl, 1
        pc = 0x71373a; continue; // 713604: jmp 0x71373a
      case 0x713609:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 713609: cmp al, 4
        if (!R.zf) { pc = 0x713614; continue; } // 71360b: jne 0x713614
        pc = 0x71360d; continue;
      case 0x71360d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 71360d: mov bl, 1
        pc = 0x71373a; continue; // 71360f: jmp 0x71373a
      case 0x713614:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 713614: mov bl, 4
        pc = 0x713621; continue; // 713616: jmp 0x713621
      case 0x713618:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 713618: cmp bl, 4
        if (!R.zf) { pc = 0x71373a; continue; } // 71361b: jne 0x71373a
        pc = 0x713621; continue;
      case 0x713621:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713621: mov eax, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713627: mov al, byte ptr [eax + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 71362d: cmp al, 4
        if (R.zf) { pc = 0x713639; continue; } // 71362f: je 0x713639
        pc = 0x713631; continue;
      case 0x713631:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 713631: cmp al, 0xff
        if (!R.zf) { pc = 0x71373a; continue; } // 713633: jne 0x71373a
        pc = 0x713639; continue;
      case 0x713639:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713639: mov bl, 1
        pc = 0x71373a; continue; // 71363b: jmp 0x71373a
      case 0x713640:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713640: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 713643: cmp al, 1
        if (!R.zf) { pc = 0x713650; continue; } // 713645: jne 0x713650
        pc = 0x713647; continue;
      case 0x713647:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 713647: cmp byte ptr [esi + 0x103], 6
        if (!R.cL) { pc = 0x713690; continue; } // 71364e: jge 0x713690
        pc = 0x713650; continue;
      case 0x713650:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713650: test al, al
        if (!R.zf) { pc = 0x71365d; continue; } // 713652: jne 0x71365d
        pc = 0x713654; continue;
      case 0x713654:
        R.sub(R.m.u8(((R.esi + 0x103) | 0) >>> 0), 0x6, 8); // 713654: cmp byte ptr [esi + 0x103], 6
        if (R.cL) { pc = 0x713690; continue; } // 71365b: jl 0x713690
        pc = 0x71365d; continue;
      case 0x71365d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71365d: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 713663: cmp al, 2
        if (R.cL) { pc = 0x71366f; continue; } // 713665: jl 0x71366f
        pc = 0x713667; continue;
      case 0x713667:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 713667: cmp al, 6
        if (R.cLE) { pc = 0x71373a; continue; } // 713669: jle 0x71373a
        pc = 0x71366f; continue;
      case 0x71366f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71366f: mov cl, byte ptr [esi + 0x109]
        R.push(0x78); // 713675: push 0x78
        R.m.w8(((R.esp + 0x33) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 713677: mov byte ptr [esp + 0x33], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71367b: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x33) | 0) >>> 0)) << 24 >> 24)) | 0; // 713680: movsx edx, byte ptr [esp + 0x33]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 713685: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 713688: cmp edx, eax
        if (!R.cL) { pc = 0x71373a; continue; } // 71368a: jge 0x71373a
        pc = 0x713690; continue;
      case 0x713690:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 713690: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x71373a; continue; } // 713698: je 0x71373a
        pc = 0x71369e; continue;
      case 0x71369e:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 71369e: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7136a2: test eax, eax
        if (R.zf) { pc = 0x7136ad; continue; } // 7136a4: je 0x7136ad
        pc = 0x7136a6; continue;
      case 0x7136a6:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7136a6: mov bl, 1
        pc = 0x71373a; continue; // 7136a8: jmp 0x71373a
      case 0x7136ad:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7136ad: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7136b3: test ecx, ecx
        if (R.zf) { pc = 0x7136c0; continue; } // 7136b5: je 0x7136c0
        pc = 0x7136b7; continue;
      case 0x7136b7:
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 7136b7: cmp byte ptr [ecx + 0x8ea9], 3
        if (!R.cL) { pc = 0x71370e; continue; } // 7136be: jge 0x71370e
        pc = 0x7136c0; continue;
      case 0x7136c0:
        R.fpush(R.f32(((R.esp + 0x60) | 0))); // 7136c0: fld dword ptr [esp + 0x60]
        R.fcom(R.st[0], 1.5); R.fpop(); // 7136c4: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7136ca: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7136cc: test ah, 0x41
        if (!R.zf) { pc = 0x71370e; continue; } // 7136cf: jne 0x71370e
        pc = 0x7136d1; continue;
      case 0x7136d1:
        R.sub(R.m.u16(((R.esi + 0x198) | 0) >>> 0), 0x2, 16); // 7136d1: cmp word ptr [esi + 0x198], 2
        if (R.zf) { pc = 0x71370a; continue; } // 7136d9: je 0x71370a
        pc = 0x7136db; continue;
      case 0x7136db:
        R.fpush(R.f32(((R.esi + 0x95) | 0))); // 7136db: fld dword ptr [esi + 0x95]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7136e1: mov bl, byte ptr [esi + 0x109]
        R.ftol(); // 7136e7: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7136ec: movsx eax, ax
        R.push((R.eax >>> 0)); // 7136ef: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7136f0: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7136f5: movsx ecx, bl
        R.edi = ((R.eax >>> 0)) | 0; // 7136f8: mov edi, eax
        R.push(0x32); // 7136fa: push 0x32
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7136fc: add edi, ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7136fe: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 713703: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 713706: cmp edi, eax
        if (R.cL) { pc = 0x713738; continue; } // 713708: jl 0x713738
        pc = 0x71370a; continue;
      case 0x71370a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 71370a: mov bl, 4
        pc = 0x71373a; continue; // 71370c: jmp 0x71373a
      case 0x71370e:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71370e: test ecx, ecx
        if (R.zf) { pc = 0x713727; continue; } // 713710: je 0x713727
        pc = 0x713712; continue;
      case 0x713712:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713712: mov cl, byte ptr [ecx + 0x8ea9]
        R.push(0x0); // 713718: push 0
        R.push((R.ecx >>> 0)); // 71371a: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 71371b: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 71371d: call 0x6fa490
        pc = 0x713cc5; continue; // 713722: jmp 0x713cc5
      case 0x713727:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713727: xor cl, cl
        R.push(0x0); // 713729: push 0
        R.push((R.ecx >>> 0)); // 71372b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 71372c: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 71372e: call 0x6fa490
        pc = 0x713cc5; continue; // 713733: jmp 0x713cc5
      case 0x713738:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 713738: mov bl, 2
        pc = 0x71373a; continue;
      case 0x71373a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 71373a: mov dx, word ptr [esi + 0x198]
        R.sub(((R.edx >>> 0) & 0xffff), 0x3b, 16); // 713741: cmp dx, 0x3b
        if (!R.zf) { pc = 0x713749; continue; } // 713745: jne 0x713749
        pc = 0x713747; continue;
      case 0x713747:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 713747: mov bl, 3
        pc = 0x713749; continue;
      case 0x713749:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713749: mov cl, byte ptr [esp + 0x2bc]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 713750: cmp cl, 4
        if (!R.zf) { pc = 0x713769; continue; } // 713753: jne 0x713769
        pc = 0x713755; continue;
      case 0x713755:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 713755: cmp bl, 1
        if (R.zf) { pc = 0x713767; continue; } // 713758: je 0x713767
        pc = 0x71375a; continue;
      case 0x71375a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 71375a: cmp bl, 2
        if (R.zf) { pc = 0x713767; continue; } // 71375d: je 0x713767
        pc = 0x71375f; continue;
      case 0x71375f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71375f: mov al, byte ptr [esp + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713763: test al, al
        if (!R.zf) { pc = 0x713769; continue; } // 713765: jne 0x713769
        pc = 0x713767; continue;
      case 0x713767:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 713767: mov bl, 3
        pc = 0x713769; continue;
      case 0x713769:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713769: movsx eax, bl
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 71376c: dec eax
        R.sub((R.eax >>> 0), 0x3, 32); // 71376d: cmp eax, 3
        if (!R.cBE) { pc = 0x713ce0; continue; } // 713770: ja 0x713ce0
        pc = 0x713776; continue;
      case 0x713776:
        pc = [0x71377d, 0x7139c9, 0x713bc3, 0x7137e4][R.eax >>> 0]; continue; // 713776: jmp dword ptr [eax*4 + 0x713d78]
      case 0x71377d:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 71377d: mov eax, dword ptr [esp + 0x58]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713781: test eax, eax
        if (!R.zf) { pc = 0x7137b1; continue; } // 713783: jne 0x7137b1
        pc = 0x713785; continue;
      case 0x713785:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x9); // 713785: mov word ptr [esi + 0x198], 9
        pc = 0x71378e; continue;
      case 0x71378e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71378e: mov eax, dword ptr [esi + 0x19e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713794: test eax, eax
        if (R.zf) { pc = 0x7139e0; continue; } // 713796: je 0x7139e0
        pc = 0x71379c; continue;
      case 0x71379c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71379c: mov al, byte ptr [eax + 0x8ea9]
        R.push(0x0); // 7137a2: push 0
        R.push((R.eax >>> 0)); // 7137a4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7137a5: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 7137a7: call 0x6fa490
        pc = 0x713cc5; continue; // 7137ac: jmp 0x713cc5
      case 0x7137b1:
        R.edx = (R.m.u32(((R.esp + 0x98) | 0) >>> 0)) | 0; // 7137b1: mov edx, dword ptr [esp + 0x98]
        R.ecx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 7137b8: mov ecx, dword ptr [esp + 0x94]
        R.push((R.edx >>> 0)); // 7137bf: push edx
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7137c0: mov edx, dword ptr [esp + 0x58]
        R.push((R.ecx >>> 0)); // 7137c4: push ecx
        R.push((R.edx >>> 0)); // 7137c5: push edx
        R.push((R.eax >>> 0)); // 7137c6: push eax
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 7137c7: mov eax, dword ptr [esp + 0x9c]
        R.push((R.eax >>> 0)); // 7137ce: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7137cf: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6c); // 7137d1: mov word ptr [esi + 0x198], 0x6c
        R.call(0x6fa250, { n: 5, thisEcx: true, calleeClean: true }); // 7137da: call 0x6fa250
        pc = 0x713cc5; continue; // 7137df: jmp 0x713cc5
      case 0x7137e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7137e4: mov al, byte ptr [esp + 0x5f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7137e8: test al, al
        if (R.zf) { pc = 0x71386b; continue; } // 7137ea: je 0x71386b
        pc = 0x7137ec; continue;
      case 0x7137ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7137ec: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7137ef: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7137f1: mov al, byte ptr [esp + 0x74]
        if (!R.zf) { pc = 0x713831; continue; } // 7137f5: jne 0x713831
        pc = 0x7137f7; continue;
      case 0x7137f7:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 7137f7: cmp al, 4
        if (!R.cLE) { pc = 0x71381e; continue; } // 7137f9: jg 0x71381e
        pc = 0x7137fb; continue;
      case 0x7137fb:
        if (!R.zf) { pc = 0x71380b; continue; } // 7137fb: jne 0x71380b
        pc = 0x7137fd; continue;
      case 0x7137fd:
        R.push(0x2); // 7137fd: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7137ff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 713804: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713807: test eax, eax
        if (R.zf) { pc = 0x71381e; continue; } // 713809: je 0x71381e
        pc = 0x71380b; continue;
      case 0x71380b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71380b: xor cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 71380d: mov al, 0xb
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 71380f: mov byte ptr [esp + 0x1f], cl
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 713813: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x1); // 713817: mov byte ptr [esp + 0x43], 1
        pc = 0x713873; continue; // 71381c: jmp 0x713873
      case 0x71381e:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 71381e: mov cl, 8
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 713820: mov al, 0xb
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 713822: mov byte ptr [esp + 0x1f], cl
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 713826: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x1); // 71382a: mov byte ptr [esp + 0x43], 1
        pc = 0x713873; continue; // 71382f: jmp 0x713873
      case 0x713831:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 713831: cmp al, 4
        if (!R.cLE) { pc = 0x713858; continue; } // 713833: jg 0x713858
        pc = 0x713835; continue;
      case 0x713835:
        if (!R.zf) { pc = 0x713845; continue; } // 713835: jne 0x713845
        pc = 0x713837; continue;
      case 0x713837:
        R.push(0x2); // 713837: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713839: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71383e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713841: test eax, eax
        if (R.zf) { pc = 0x713858; continue; } // 713843: je 0x713858
        pc = 0x713845; continue;
      case 0x713845:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713845: xor cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713847: xor al, al
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 713849: mov byte ptr [esp + 0x1f], cl
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71384d: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x1); // 713851: mov byte ptr [esp + 0x43], 1
        pc = 0x713873; continue; // 713856: jmp 0x713873
      case 0x713858:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 713858: mov cl, 8
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71385a: xor al, al
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 71385c: mov byte ptr [esp + 0x1f], cl
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 713860: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x43) | 0) >>> 0, 0x1); // 713864: mov byte ptr [esp + 0x43], 1
        pc = 0x713873; continue; // 713869: jmp 0x713873
      case 0x71386b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71386b: mov cl, byte ptr [esp + 0x1f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71386f: mov al, byte ptr [esp + 0x35]
        pc = 0x713873; continue;
      case 0x713873:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713873: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 713876: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713878: mov dl, byte ptr [esi + 0x103]
        if (!R.zf) { pc = 0x7138a5; continue; } // 71387e: jne 0x7138a5
        pc = 0x713880; continue;
      case 0x713880:
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 713880: cmp dl, 0xb
        if (!R.zf) { pc = 0x713899; continue; } // 713883: jne 0x713899
        pc = 0x713885; continue;
      case 0x713885:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713885: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 71388b: cmp dl, 3
        if (R.cL) { pc = 0x713899; continue; } // 71388e: jl 0x713899
        pc = 0x713890; continue;
      case 0x713890:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 713890: cmp dl, 5
        if (R.cLE) { pc = 0x713977; continue; } // 713893: jle 0x713977
        pc = 0x713899; continue;
      case 0x713899:
        R.push(0x0); // 713899: push 0
        R.push(0x0); // 71389b: push 0
        R.push(0x0); // 71389d: push 0
        R.push(0x0); // 71389f: push 0
        R.push(0xb); // 7138a1: push 0xb
        pc = 0x7138c7; continue; // 7138a3: jmp 0x7138c7
      case 0x7138a5:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7138a5: test dl, dl
        if (!R.zf) { pc = 0x7138bd; continue; } // 7138a7: jne 0x7138bd
        pc = 0x7138a9; continue;
      case 0x7138a9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7138a9: mov dl, byte ptr [esi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 7138af: cmp dl, 3
        if (R.cL) { pc = 0x7138bd; continue; } // 7138b2: jl 0x7138bd
        pc = 0x7138b4; continue;
      case 0x7138b4:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 7138b4: cmp dl, 5
        if (R.cLE) { pc = 0x713977; continue; } // 7138b7: jle 0x713977
        pc = 0x7138bd; continue;
      case 0x7138bd:
        R.push(0x0); // 7138bd: push 0
        R.push(0x0); // 7138bf: push 0
        R.push(0x0); // 7138c1: push 0
        R.push(0x0); // 7138c3: push 0
        R.push(0x0); // 7138c5: push 0
        pc = 0x7138c7; continue;
      case 0x7138c7:
        R.push(0x4); // 7138c7: push 4
        R.ecx = ((R.esi >>> 0)) | 0; // 7138c9: mov ecx, esi
        R.call(0x6f9f90, { n: 6, thisEcx: true, calleeClean: true }); // 7138cb: call 0x6f9f90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7138d0: test al, al
        if (!R.zf) { pc = 0x71396f; continue; } // 7138d2: jne 0x71396f
        pc = 0x7138d8; continue;
      case 0x7138d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7138d8: mov al, byte ptr [esp + 0x43]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7138dc: test al, al
        if (R.zf) { pc = 0x7138ee; continue; } // 7138de: je 0x7138ee
        pc = 0x7138e0; continue;
      case 0x7138e0:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 7138e0: cmp byte ptr [esp + 0x2bc], 4
        if (!R.zf) { pc = 0x71396f; continue; } // 7138e8: jne 0x71396f
        pc = 0x7138ee; continue;
      case 0x7138ee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7138ee: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7138f1: mov cl, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7138f7: test al, al
        if (!R.zf) { pc = 0x713925; continue; } // 7138f9: jne 0x713925
        pc = 0x7138fb; continue;
      case 0x7138fb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 7138fb: cmp cl, 9
        if (!R.cL) { pc = 0x713913; continue; } // 7138fe: jge 0x713913
        pc = 0x713900; continue;
      case 0x713900:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713900: movsx eax, cl
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 713903: add eax, 3
        R.push((R.eax >>> 0)); // 713906: push eax
        R.push(0x4); // 713907: push 4
        R.push((R.ecx >>> 0)); // 713909: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71390a: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 713910: push ecx
        pc = 0x71393f; continue; // 713911: jmp 0x71393f
      case 0x713913:
        R.eax = (0xb) | 0; // 713913: mov eax, 0xb
        R.push((R.eax >>> 0)); // 713918: push eax
        R.push(0x4); // 713919: push 4
        R.push((R.ecx >>> 0)); // 71391b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71391c: mov cl, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 713922: push ecx
        pc = 0x71393f; continue; // 713923: jmp 0x71393f
      case 0x713925:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 713925: cmp cl, 3
        if (R.cLE) { pc = 0x713932; continue; } // 713928: jle 0x713932
        pc = 0x71392a; continue;
      case 0x71392a:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71392a: movsx eax, cl
        R.eax = (R.sub((R.eax >>> 0), 0x3, 32)) | 0; // 71392d: sub eax, 3
        pc = 0x713934; continue; // 713930: jmp 0x713934
      case 0x713932:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 713932: xor eax, eax
        pc = 0x713934; continue;
      case 0x713934:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713934: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 71393a: push eax
        R.push(0x4); // 71393b: push 4
        R.push((R.ecx >>> 0)); // 71393d: push ecx
        R.push((R.edx >>> 0)); // 71393e: push edx
        pc = 0x71393f; continue;
      case 0x71393f:
        R.ecx = ((R.esi >>> 0)) | 0; // 71393f: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 713941: call 0x6f4920
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713946: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71394c: mov cl, byte ptr [esi + 0x102]
        R.push(0x0); // 713952: push 0
        R.push(0x0); // 713954: push 0
        R.push(0xf); // 713956: push 0xf
        R.push((R.eax >>> 0)); // 713958: push eax
        R.push((R.ecx >>> 0)); // 713959: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 71395a: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 71395c: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0xf); // 713961: mov word ptr [esi + 0x198], 0xf
        pc = 0x713cc5; continue; // 71396a: jmp 0x713cc5
      case 0x71396f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71396f: mov cl, byte ptr [esp + 0x1f]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713973: mov al, byte ptr [esp + 0x35]
        pc = 0x713977; continue;
      case 0x713977:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713977: mov dl, byte ptr [esp + 0x43]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71397b: test dl, dl
        if (!R.zf) { pc = 0x7139f1; continue; } // 71397d: jne 0x7139f1
        pc = 0x71397f; continue;
      case 0x71397f:
        R.sub(R.m.u8(((R.esp + 0x2bc) | 0) >>> 0), 0x4, 8); // 71397f: cmp byte ptr [esp + 0x2bc], 4
        if (R.zf) { pc = 0x7139f1; continue; } // 713987: je 0x7139f1
        pc = 0x713989; continue;
      case 0x713989:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713989: mov dl, byte ptr [esi + 0x109]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71398f: test dl, dl
        if (!R.zf) { pc = 0x7139f1; continue; } // 713991: jne 0x7139f1
        pc = 0x713993; continue;
      case 0x713993:
        R.push(0xa); // 713993: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 713995: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71399a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 71399d: test eax, eax
        if (R.zf) { pc = 0x713785; continue; } // 71399f: je 0x713785
        pc = 0x7139a5; continue;
      case 0x7139a5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7139a5: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7139a8: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.neg(((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7139ae: neg dl
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 7139b0: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf5, 8)) & 0xff) << 0)) | 0; // 7139b2: and dl, 0xf5
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 7139b5: add dl, 0xb
        R.push((R.edx >>> 0)); // 7139b8: push edx
        R.push(0x4); // 7139b9: push 4
        R.push((R.esi >>> 0)); // 7139bb: push esi
        R.call(0x6cb9b0, { n: 3, thisEcx: false, calleeClean: true }); // 7139bc: call 0x6cb9b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7139c1: test al, al
        if (!R.zf) { pc = 0x713785; continue; } // 7139c3: jne 0x713785
        pc = 0x7139c9; continue;
      case 0x7139c9:
        R.push(0x0); // 7139c9: push 0
        pc = 0x7139cb; continue;
      case 0x7139cb:
        R.ecx = ((R.esi >>> 0)) | 0; // 7139cb: mov ecx, esi
        R.call(0x70ec80, { n: 1, thisEcx: true, calleeClean: true }); // 7139cd: call 0x70ec80
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x10); // 7139d2: mov word ptr [esi + 0x198], 0x10
        pc = 0x713cc5; continue; // 7139db: jmp 0x713cc5
      case 0x7139e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7139e0: xor al, al
        R.push(0x0); // 7139e2: push 0
        R.push((R.eax >>> 0)); // 7139e4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7139e5: mov ecx, esi
        R.call(0x6fa490, { n: 2, thisEcx: true, calleeClean: true }); // 7139e7: call 0x6fa490
        pc = 0x713cc5; continue; // 7139ec: jmp 0x713cc5
      case 0x7139f1:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7139f1: test cl, cl
        if (!R.cL) { pc = 0x7139fc; continue; } // 7139f3: jge 0x7139fc
        pc = 0x7139f5; continue;
      case 0x7139f5:
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 7139f5: mov byte ptr [esp + 0x3c], 0
        pc = 0x713a0a; continue; // 7139fa: jmp 0x713a0a
      case 0x7139fc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 7139fc: cmp cl, 8
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x8); // 7139ff: mov byte ptr [esp + 0x3c], 8
        if (!R.cLE) { pc = 0x713a0a; continue; } // 713a04: jg 0x713a0a
        pc = 0x713a06; continue;
      case 0x713a06:
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 713a06: mov byte ptr [esp + 0x3c], cl
        pc = 0x713a0a; continue;
      case 0x713a0a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713a0a: test al, al
        if (!R.cL) { pc = 0x713a12; continue; } // 713a0c: jge 0x713a12
        pc = 0x713a0e; continue;
      case 0x713a0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713a0e: xor al, al
        pc = 0x713a18; continue; // 713a10: jmp 0x713a18
      case 0x713a12:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 713a12: cmp al, 0xb
        if (R.cLE) { pc = 0x713a18; continue; } // 713a14: jle 0x713a18
        pc = 0x713a16; continue;
      case 0x713a16:
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 713a16: mov al, 0xb
        pc = 0x713a18; continue;
      case 0x713a18:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a18: mov bl, byte ptr [esi + 0x27]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 713a1b: mov byte ptr [esp + 0x38], al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 713a1f: test bl, bl
        if (!R.zf) { pc = 0x713a31; continue; } // 713a21: jne 0x713a31
        pc = 0x713a23; continue;
      case 0x713a23:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a23: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a29: mov dl, byte ptr [esp + 0x3c]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 713a2d: cmp dl, cl
        if (!R.cL) { pc = 0x713a44; continue; } // 713a2f: jge 0x713a44
        pc = 0x713a31; continue;
      case 0x713a31:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 713a31: cmp bl, 1
        if (!R.zf) { pc = 0x713a6f; continue; } // 713a34: jne 0x713a6f
        pc = 0x713a36; continue;
      case 0x713a36:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a36: mov cl, byte ptr [esi + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a3c: mov dl, byte ptr [esp + 0x3c]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 713a40: cmp dl, cl
        if (!R.cLE) { pc = 0x713a6f; continue; } // 713a42: jg 0x713a6f
        pc = 0x713a44; continue;
      case 0x713a44:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 713a44: movsx eax, al
        R.edx = R.eax < 0 ? -1 : 0; // 713a47: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713a48: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 713a4a: sar eax, 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 713a4c: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 713a4e: setne dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 713a51: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0x6, 32)) | 0; // 713a52: and edx, 6
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713a55: add al, dl
        R.push((R.eax >>> 0)); // 713a57: push eax
        R.eax = (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 713a58: movsx eax, byte ptr [esp + 0x40]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 713a5d: add eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 713a60: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713a61: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 713a63: sar eax, 1
        R.push((R.eax >>> 0)); // 713a65: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a66: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 713a6c: push eax
        pc = 0x713a86; continue; // 713a6d: jmp 0x713a86
      case 0x713a6f:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 713a6f: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 713a73: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a77: mov al, byte ptr [esi + 0x103]
        R.push((R.ecx >>> 0)); // 713a7d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a7e: mov cl, byte ptr [esi + 0x102]
        R.push((R.edx >>> 0)); // 713a84: push edx
        R.push((R.eax >>> 0)); // 713a85: push eax
        pc = 0x713a86; continue;
      case 0x713a86:
        R.push((R.ecx >>> 0)); // 713a86: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 713a87: mov ecx, esi
        R.call(0x6f4920, { n: 4, thisEcx: true, calleeClean: true }); // 713a89: call 0x6f4920
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713a8e: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a94: mov cl, byte ptr [eax + 0x1a7]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 713a9a: test cl, cl
        if (R.zf) { pc = 0x713ad2; continue; } // 713a9c: je 0x713ad2
        pc = 0x713a9e; continue;
      case 0x713a9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713a9e: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 713aa1: mov ecx, dword ptr [eax + 0x8f7a]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 713aa7: mov byte ptr [esp + 0x20], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713aab: mov dl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 713aae: mov byte ptr [esp + 0x4c], dl
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 713ab2: mov edx, dword ptr [esp + 0x20]
        R.push(0x0); // 713ab6: push 0
        R.push(0xffffffff); // 713ab8: push -1
        R.push(0xffffffff); // 713aba: push -1
        R.push((R.edx >>> 0)); // 713abc: push edx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 713abd: mov edx, dword ptr [esp + 0x5c]
        R.push((R.edx >>> 0)); // 713ac1: push edx
        R.push((R.eax >>> 0)); // 713ac2: push eax
        R.push(0x1f44); // 713ac3: push 0x1f44
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 713ac8: call 0x6d6f70
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x19, 16)); // 713acd: add word ptr [esi + 0x35], 0x19
        pc = 0x713ad2; continue;
      case 0x713ad2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x198) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 713ad2: mov ax, word ptr [esi + 0x198]
        R.sub(((R.eax >>> 0) & 0xffff), 0x12, 16); // 713ad9: cmp ax, 0x12
        if (R.zf) { pc = 0x713b95; continue; } // 713add: je 0x713b95
        pc = 0x713ae3; continue;
      case 0x713ae3:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 713ae3: cmp ax, 0x11
        if (R.zf) { pc = 0x713b95; continue; } // 713ae7: je 0x713b95
        pc = 0x713aed; continue;
      case 0x713aed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x68) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713aed: mov al, byte ptr [esp + 0x68]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713af1: test al, al
        if (R.zf) { pc = 0x713b67; continue; } // 713af3: je 0x713b67
        pc = 0x713af5; continue;
      case 0x713af5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713af5: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf5aa) | 0) >>> 0), 32); // 713afb: cmp esi, dword ptr [eax + 0xf5aa]
        if (!R.zf) { pc = 0x713b67; continue; } // 713b01: jne 0x713b67
        pc = 0x713b03; continue;
      case 0x713b03:
        R.eax = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 713b03: mov eax, dword ptr [eax + 0xf5a6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 713b09: test eax, eax
        if (R.zf) { pc = 0x713b67; continue; } // 713b0b: je 0x713b67
        pc = 0x713b0d; continue;
      case 0x713b0d:
        R.sub(R.m.u16(((R.esi + 0x29) | 0) >>> 0), 0xff9c, 16); // 713b0d: cmp word ptr [esi + 0x29], -0x64
        if (R.cLE) { pc = 0x713b67; continue; } // 713b12: jle 0x713b67
        pc = 0x713b14; continue;
      case 0x713b14:
        R.sub(R.m.u16(((R.eax + 0x198) | 0) >>> 0), 0x34, 16); // 713b14: cmp word ptr [eax + 0x198], 0x34
        if (R.zf) { pc = 0x713b67; continue; } // 713b1c: je 0x713b67
        pc = 0x713b1e; continue;
      case 0x713b1e:
        R.sub(R.m.u16(((R.eax + 0x198) | 0) >>> 0), 0x37, 16); // 713b1e: cmp word ptr [eax + 0x198], 0x37
        if (R.zf) { pc = 0x713b67; continue; } // 713b26: je 0x713b67
        pc = 0x713b28; continue;
      case 0x713b28:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713b28: mov cl, byte ptr [eax + 3]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 713b2b: inc cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 713b2d: mov byte ptr [eax + 3], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713b30: mov eax, dword ptr [esi + 0x19e]
        R.edx = (((R.m.u16(((R.esi + 0x29) | 0) >>> 0)) << 16 >> 16)) | 0; // 713b36: movsx edx, word ptr [esi + 0x29]
        R.ecx = (R.m.u32(((R.eax + 0xf5a6) | 0) >>> 0)) | 0; // 713b3a: mov ecx, dword ptr [eax + 0xf5a6]
        R.eax = (0x55555556) | 0; // 713b40: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 713b45: imul edx
        R.eax = ((R.edx >>> 0)) | 0; // 713b47: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 713b49: shr eax, 0x1f
        R.edx = (((R.edx + R.eax + 0x113) | 0)) | 0; // 713b4c: lea edx, [edx + eax + 0x113]
        R.m.w16(((R.ecx + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.ecx + 0x35) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 713b53: add word ptr [ecx + 0x35], dx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713b57: mov eax, dword ptr [esi + 0x19e]
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), 0x113, 32)); // 713b5d: add dword ptr [eax + 0x4782], 0x113
        pc = 0x713b67; continue;
      case 0x713b67:
        R.eax = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 713b67: mov eax, dword ptr [esp + 0x2bc]
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 713b6e: mov ecx, dword ptr [esp + 0x68]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 713b72: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 713b76: push eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 713b77: mov eax, dword ptr [esp + 0x40]
        R.push((R.ecx >>> 0)); // 713b7b: push ecx
        R.push(0x11); // 713b7c: push 0x11
        R.push((R.edx >>> 0)); // 713b7e: push edx
        R.push((R.eax >>> 0)); // 713b7f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 713b80: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 713b82: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x11); // 713b87: mov word ptr [esi + 0x198], 0x11
        pc = 0x713cc5; continue; // 713b90: jmp 0x713cc5
      case 0x713b95:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 713b95: mov ecx, dword ptr [esp + 0x2bc]
        R.edx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 713b9c: mov edx, dword ptr [esp + 0x68]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 713ba0: mov eax, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 713ba4: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 713ba5: mov ecx, dword ptr [esp + 0x40]
        R.push((R.edx >>> 0)); // 713ba9: push edx
        R.push(0x12); // 713baa: push 0x12
        R.push((R.eax >>> 0)); // 713bac: push eax
        R.push((R.ecx >>> 0)); // 713bad: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 713bae: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 713bb0: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x12); // 713bb5: mov word ptr [esi + 0x198], 0x12
        pc = 0x713cc5; continue; // 713bbe: jmp 0x713cc5
      case 0x713bc3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 713bc3: cmp cl, 4
        if (!R.zf) { pc = 0x713bf9; continue; } // 713bc6: jne 0x713bf9
        pc = 0x713bc8; continue;
      case 0x713bc8:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 713bc8: lea ecx, [esp + 0x78]
        R.m.w32(((R.esp + 0x2b4) | 0) >>> 0, 0xffffffff); // 713bcc: mov dword ptr [esp + 0x2b4], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 713bd7: call 0x68d040
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 713bdc: mov al, 1
        pc = 0x713bde; continue;
      case 0x713bde:
        R.ecx = (R.m.u32(((R.esp + 0x2ac) | 0) >>> 0)) | 0; // 713bde: mov ecx, dword ptr [esp + 0x2ac]
        R.edi = (R.pop()) | 0; // 713be5: pop edi
        R.esi = (R.pop()) | 0; // 713be6: pop esi
        R.ebp = (R.pop()) | 0; // 713be7: pop ebp
        R.ebx = (R.pop()) | 0; // 713be8: pop ebx
        /* fs */ // 713be9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2a8, 32)) | 0; // 713bf0: add esp, 0x2a8
        return R.ret(1); // 713bf6: ret 4
      case 0x713bf9:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713bf9: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713bff: mov cl, byte ptr [eax + 0x1a7]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 713c05: test cl, cl
        if (R.zf) { pc = 0x713c4d; continue; } // 713c07: je 0x713c4d
        pc = 0x713c09; continue;
      case 0x713c09:
        R.sub(((R.edx >>> 0) & 0xffff), 0x3b, 16); // 713c09: cmp dx, 0x3b
        if (R.zf) { pc = 0x713c4d; continue; } // 713c0d: je 0x713c4d
        pc = 0x713c0f; continue;
      case 0x713c0f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713c0f: mov cl, byte ptr [eax + 0x8ea9]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 713c15: test cl, cl
        if (!R.zf) { pc = 0x713c4d; continue; } // 713c17: jne 0x713c4d
        pc = 0x713c19; continue;
      case 0x713c19:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713c19: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 713c1c: mov ecx, dword ptr [eax + 0x8f7a]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 713c22: mov byte ptr [esp + 0x20], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713c26: mov dl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x4c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 713c29: mov byte ptr [esp + 0x4c], dl
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 713c2d: mov edx, dword ptr [esp + 0x20]
        R.push(0x0); // 713c31: push 0
        R.push(0xffffffff); // 713c33: push -1
        R.push(0xffffffff); // 713c35: push -1
        R.push((R.edx >>> 0)); // 713c37: push edx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 713c38: mov edx, dword ptr [esp + 0x5c]
        R.push((R.edx >>> 0)); // 713c3c: push edx
        R.push((R.eax >>> 0)); // 713c3d: push eax
        R.push(0x1f44); // 713c3e: push 0x1f44
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 713c43: call 0x6d6f70
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x19, 16)); // 713c48: add word ptr [esi + 0x35], 0x19
        pc = 0x713c4d; continue;
      case 0x713c4d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713c4d: mov al, byte ptr [esp + 0x37]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 713c51: test al, al
        if (R.zf) { pc = 0x713c83; continue; } // 713c53: je 0x713c83
        pc = 0x713c55; continue;
      case 0x713c55:
        R.eax = (((R.esp + 0x64) | 0)) | 0; // 713c55: lea eax, [esp + 0x64]
        R.ecx = (((R.esp + 0x88) | 0)) | 0; // 713c59: lea ecx, [esp + 0x88]
        R.push((R.eax >>> 0)); // 713c60: push eax
        R.push((R.ecx >>> 0)); // 713c61: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 713c62: mov ecx, esi
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 713c64: call 0x700bd0
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 713c69: movsx eax, ax
        R.edx = R.eax < 0 ? -1 : 0; // 713c6c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713c6d: sub eax, edx
        R.edi = ((R.eax >>> 0)) | 0; // 713c6f: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 713c71: mov eax, dword ptr [esp + 0xa4]
        R.edx = R.eax < 0 ? -1 : 0; // 713c78: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 713c79: sub eax, edx
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 713c7b: sar edi, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 713c7d: sar eax, 1
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 713c7f: add edi, eax
        pc = 0x713c9a; continue; // 713c81: jmp 0x713c9a
      case 0x713c83:
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 713c83: lea edx, [esp + 0x64]
        R.eax = (((R.esp + 0x88) | 0)) | 0; // 713c87: lea eax, [esp + 0x88]
        R.push((R.edx >>> 0)); // 713c8e: push edx
        R.push((R.eax >>> 0)); // 713c8f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 713c90: mov ecx, esi
        R.call(0x700bd0, { n: 2, thisEcx: true, calleeClean: true }); // 713c92: call 0x700bd0
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 713c97: movsx edi, ax
        pc = 0x713c9a; continue;
      case 0x713c9a:
        R.edx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 713c9a: mov edx, dword ptr [esp + 0x78]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 713c9e: lea ecx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 713ca2: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713ca3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 713ca9: push edx
        R.call(0x6bba80, { n: 0, thisEcx: true, calleeClean: false }); // 713caa: call 0x6bba80
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 713caf: mov ecx, dword ptr [esp + 0x90]
        R.push((R.eax >>> 0)); // 713cb6: push eax
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 713cb7: mov eax, dword ptr [esp + 0x70]
        R.push((R.eax >>> 0)); // 713cbb: push eax
        R.push((R.edi >>> 0)); // 713cbc: push edi
        R.push((R.ecx >>> 0)); // 713cbd: push ecx
        pc = 0x713cbe; continue;
      case 0x713cbe:
        R.ecx = ((R.esi >>> 0)) | 0; // 713cbe: mov ecx, esi
        R.call(0x702050, { n: 6, thisEcx: true, calleeClean: true }); // 713cc0: call 0x702050
        pc = 0x713cc5; continue;
      case 0x713cc5:
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 713cc5: lea ecx, [esp + 0x78]
        R.m.w32(((R.esp + 0x2b4) | 0) >>> 0, 0xffffffff); // 713cc9: mov dword ptr [esp + 0x2b4], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 713cd4: call 0x68d040
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 713cd9: xor al, al
        pc = 0x713bde; continue; // 713cdb: jmp 0x713bde
      case 0x713ce0:
        R.edx = (((R.esp + 0xac) | 0)) | 0; // 713ce0: lea edx, [esp + 0xac]
        R.eax = (((R.esp + 0x1ac) | 0)) | 0; // 713ce7: lea eax, [esp + 0x1ac]
        R.push((R.edx >>> 0)); // 713cee: push edx
        R.push((R.eax >>> 0)); // 713cef: push eax
        R.push(0x0); // 713cf0: push 0
        R.push(0x0); // 713cf2: push 0
        R.push(0xa16058); // 713cf4: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 713cf9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 713cfe: add esp, 0x14
        R.ecx = (((R.esp + 0xac) | 0)) | 0; // 713d01: lea ecx, [esp + 0xac]
        R.edx = (((R.esp + 0x1ac) | 0)) | 0; // 713d08: lea edx, [esp + 0x1ac]
        R.push(0x50bb); // 713d0f: push 0x50bb
        R.push((R.ecx >>> 0)); // 713d14: push ecx
        R.push((R.edx >>> 0)); // 713d15: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 713d16: call 0x90d130
        R.push((R.eax >>> 0)); // 713d1b: push eax
        R.push(0x9870e8); // 713d1c: push 0x9870e8
        R.push(0xae24d0); // 713d21: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 713d26: call 0x944c9f
        R.push(0x0); // 713d2b: push 0
        R.push(0xae24d0); // 713d2d: push 0xae24d0
        R.push(0x9870e0); // 713d32: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 713d37: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 713d3c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 713d3f: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 713d49: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 713d4e: call 0x5a8f60
        R.push(0xffffffff); // 713d53: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 713d55: call 0x945934
      default: throw new Error(`f_7109f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
