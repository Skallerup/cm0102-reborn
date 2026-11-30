// 0x546ab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 543540=3, 7c1e30=4tcf, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x546ab0, 0x546ac7, 0x546ad3, 0x546adc, 0x546ae4, 0x546aec, 0x546af1, 0x546af6, 0x546afb, 0x546b01, 0x546b07, 0x546b0c, 0x546b12, 0x546b18, 0x546b1e, 0x546b23, 0x546b29, 0x546b2f, 0x546b35, 0x546b3a, 0x546b40, 0x546b45, 0x546b4b, 0x546b50, 0x546b75, 0x546b7f, 0x546b8a, 0x546b92, 0x546b99, 0x546bd8, 0x546be0, 0x546bf9, 0x546c01, 0x546c23, 0x546c44, 0x546c5c, 0x546ca1, 0x546cb9, 0x546cc1, 0x546ce7, 0x546cef, 0x546d08, 0x546d21, 0x546d32, 0x546d51, 0x546d73, 0x546db8, 0x546dc0, 0x546dd8, 0x546de0, 0x546df8, 0x546e00, 0x546e18, 0x546e20, 0x546e3f, 0x546e47, 0x546e69, 0x546e71, 0x546e93, 0x546e9b, 0x546ebd, 0x546ec5, 0x546eeb, 0x546ef1, 0x546f09, 0x546f0f, 0x546f2f, 0x546f74, 0x546f7a, 0x546fc1, 0x547023, 0x547029, 0x54704e, 0x547073, 0x5470b8, 0x5470be, 0x5470c7]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 9, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11]);
function f_546ab0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 546ab0
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 546ab0: sub esp, 0xc
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 546ab3: mov eax, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 546ab7: push esi
        R.push((R.edi >>> 0)); // 546ab8: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 546ab9: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 546abb: cmp eax, edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 546abd: mov dword ptr [esp + 8], edi
        if (R.zf) { pc = 76; continue; } // 546ac1: je 0x5470c7
        pc = 1; continue;
      case 1: // 546ac7
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 546ac7: mov esi, dword ptr [esp + 0x18]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 546acb: cmp esi, edi
        if (R.zf) { pc = 76; continue; } // 546acd: je 0x5470c7
        pc = 2; continue;
      case 2: // 546ad3
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546ad3: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 546ad6: cmp byte ptr [eax + 0xf], 0x14
        if (!R.zf) { pc = 4; continue; } // 546ada: jne 0x546ae4
        pc = 3; continue;
      case 3: // 546adc
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x1); // 546adc: mov dword ptr [esp + 8], 1
        pc = 4; continue;
      case 4: // 546ae4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 546ae4: mov cl, byte ptr [eax + 0x11]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 546ae7: cmp cl, 0x14
        if (!R.zf) { pc = 11; continue; } // 546aea: jne 0x546b0c
        pc = 5; continue;
      case 5: // 546aec
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 546aec: cmp byte ptr [eax + 0x19], cl
        if (!R.zf) { pc = 7; continue; } // 546aef: jne 0x546af6
        pc = 6; continue;
      case 6: // 546af1
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x4, 32)); // 546af1: add dword ptr [esp + 8], 4
        pc = 7; continue;
      case 7: // 546af6
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 546af6: cmp cl, 0x14
        if (!R.zf) { pc = 11; continue; } // 546af9: jne 0x546b0c
        pc = 8; continue;
      case 8: // 546afb
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0x14, 8); // 546afb: cmp byte ptr [eax + 0x17], 0x14
        if (R.zf) { pc = 10; continue; } // 546aff: je 0x546b07
        pc = 9; continue;
      case 9: // 546b01
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x14, 8); // 546b01: cmp byte ptr [eax + 0x18], 0x14
        if (!R.zf) { pc = 11; continue; } // 546b05: jne 0x546b0c
        pc = 10; continue;
      case 10: // 546b07
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x2, 32)); // 546b07: add dword ptr [esp + 8], 2
        pc = 11; continue;
      case 11: // 546b0c
        R.sub(R.m.u8(((R.eax + 0x12) | 0) >>> 0), 0x14, 8); // 546b0c: cmp byte ptr [eax + 0x12], 0x14
        if (!R.zf) { pc = 15; continue; } // 546b10: jne 0x546b23
        pc = 12; continue;
      case 12: // 546b12
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 546b12: cmp byte ptr [eax + 0x18], 0xf
        if (!R.cL) { pc = 15; continue; } // 546b16: jge 0x546b23
        pc = 13; continue;
      default: return pc;
    }
  }
}
function f_546ab0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 13: // 546b18
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0xf, 8); // 546b18: cmp byte ptr [eax + 0x17], 0xf
        if (!R.cL) { pc = 15; continue; } // 546b1c: jge 0x546b23
        pc = 14; continue;
      case 14: // 546b1e
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x8, 32)); // 546b1e: add dword ptr [esp + 8], 8
        pc = 15; continue;
      case 15: // 546b23
        R.sub(R.m.u8(((R.eax + 0x13) | 0) >>> 0), 0x14, 8); // 546b23: cmp byte ptr [eax + 0x13], 0x14
        if (!R.zf) { pc = 19; continue; } // 546b27: jne 0x546b3a
        pc = 16; continue;
      case 16: // 546b29
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0xf, 8); // 546b29: cmp byte ptr [eax + 0x18], 0xf
        if (!R.cL) { pc = 19; continue; } // 546b2d: jge 0x546b3a
        pc = 17; continue;
      case 17: // 546b2f
        R.sub(R.m.u8(((R.eax + 0x17) | 0) >>> 0), 0xf, 8); // 546b2f: cmp byte ptr [eax + 0x17], 0xf
        if (!R.cL) { pc = 19; continue; } // 546b33: jge 0x546b3a
        pc = 18; continue;
      case 18: // 546b35
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x10, 32)); // 546b35: add dword ptr [esp + 8], 0x10
        pc = 19; continue;
      case 19: // 546b3a
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0x14, 8); // 546b3a: cmp byte ptr [eax + 0x14], 0x14
        if (!R.zf) { pc = 21; continue; } // 546b3e: jne 0x546b45
        pc = 20; continue;
      case 20: // 546b40
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x20, 32)); // 546b40: add dword ptr [esp + 8], 0x20
        pc = 21; continue;
      case 21: // 546b45
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 546b45: cmp byte ptr [eax + 0x15], 0x14
        if (!R.zf) { pc = 23; continue; } // 546b49: jne 0x546b50
        pc = 22; continue;
      case 22: // 546b4b
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x40, 32)); // 546b4b: add dword ptr [esp + 8], 0x40
        pc = 23; continue;
      case 23: // 546b50
        R.push(0x3); // 546b50: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546b52: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 546b57: mov ecx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546b59: add esp, 4
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 546b5c: lea edx, [ecx + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 546b5f: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 546b62: sub edx, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 546b64: mov ecx, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 546b6a: mov dl, byte ptr [edx + ecx + 0xb]
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 546b6e: and edx, 0xf
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546b71: cmp edx, eax
        if (R.cLE) { pc = 27; continue; } // 546b73: jle 0x546b92
        pc = 24; continue;
      case 24: // 546b75
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 546b75: mov ecx, dword ptr [0xde1f54]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 546b7b: cmp ecx, edi
        if (R.zf) { pc = 27; continue; } // 546b7d: je 0x546b92
        pc = 25; continue;
      default: return pc;
    }
  }
}
function f_546ab0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 25: // 546b7f
        R.push((R.edi >>> 0)); // 546b7f: push edi
        R.push((R.esi >>> 0)); // 546b80: push esi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 546b81: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 546b86: test eax, eax
        if (!R.zf) { pc = 27; continue; } // 546b88: jne 0x546b92
        pc = 26; continue;
      case 26: // 546b8a
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x1000000, 32)); // 546b8a: add dword ptr [esp + 8], 0x1000000
        pc = 27; continue;
      case 27: // 546b92
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546b92: mov eax, dword ptr [esi + 0x61]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 546b95: cmp eax, edi
        if (R.zf) { pc = 30; continue; } // 546b97: je 0x546be0
        pc = 28; continue;
      case 28: // 546b99
        R.ecx = (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 546b99: movsx ecx, byte ptr [eax + 0x19]
        R.edx = (((R.m.u8(((R.eax + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 546b9d: movsx edx, byte ptr [eax + 0x18]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546ba1: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 546ba3: movsx edx, byte ptr [eax + 0x17]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546ba7: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 546ba9: movsx edx, byte ptr [eax + 0x16]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bad: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x15) | 0) >>> 0)) << 24 >> 24)) | 0; // 546baf: movsx edx, byte ptr [eax + 0x15]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bb3: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 546bb5: movsx edx, byte ptr [eax + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bb9: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 546bbb: movsx edx, byte ptr [eax + 0x13]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bbf: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 546bc1: movsx edx, byte ptr [eax + 0x12]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bc5: add ecx, edx
        R.edx = (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 546bc7: movsx edx, byte ptr [eax + 0x11]
        R.eax = (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 546bcb: movsx eax, byte ptr [eax + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546bcf: add ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 546bd1: add ecx, eax
        R.sub((R.ecx >>> 0), 0x6e, 32); // 546bd3: cmp ecx, 0x6e
        if (R.cLE) { pc = 30; continue; } // 546bd6: jle 0x546be0
        pc = 29; continue;
      case 29: // 546bd8
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x8) | 0) >>> 0), 0x80, 32)); // 546bd8: add dword ptr [esp + 8], 0x80
        pc = 30; continue;
      case 30: // 546be0
        R.push((R.ebp >>> 0)); // 546be0: push ebp
        R.ebp = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546be1: mov ebp, dword ptr [esi + 0x61]
        R.push(0x3); // 546be4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546be6: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebp + 0x3c) | 0) >>> 0)) << 24 >> 24)) | 0; // 546beb: movsx ecx, byte ptr [ebp + 0x3c]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546bef: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546bf2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546bf5: cmp ecx, eax
        if (R.cLE) { pc = 32; continue; } // 546bf7: jle 0x546c01
        pc = 31; continue;
      case 31: // 546bf9
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0xc) | 0) >>> 0), 0x100, 32)); // 546bf9: add dword ptr [esp + 0xc], 0x100
        pc = 32; continue;
      default: return pc;
    }
  }
}
function f_546ab0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 32: // 546c01
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546c01: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546c07: push 0x40d00000
        R.push(0x16); // 546c0c: push 0x16
        R.push(0x2); // 546c0e: push 2
        R.push((R.ebp >>> 0)); // 546c10: push ebp
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546c11: call 0x7c1e30
        R.fcom(R.st[0], 180.0); R.fpop(); // 546c16: fcomp dword ptr [0x969570]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546c1c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 546c1e: test ah, 0x41
        if (!R.zf) { pc = 36; continue; } // 546c21: jne 0x546ca1
        pc = 33; continue;
      case 33: // 546c23
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546c23: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546c26: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546c2c: push 0x40d00000
        R.push(0xd); // 546c31: push 0xd
        R.push(0x2); // 546c33: push 2
        R.push((R.edx >>> 0)); // 546c35: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546c36: call 0x7c1e30
        R.ftol(); // 546c3b: call 0x945640
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 546c40: cmp al, 0xa
        if (R.cLE) { pc = 35; continue; } // 546c42: jle 0x546c5c
        pc = 34; continue;
      case 34: // 546c44
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546c44: movsx eax, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 546c47: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 546c4b: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] - 65.0; // 546c4f: fsub qword ptr [0x969568]
        R.ftol(); // 546c55: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 546c5a: mov edi, eax
        pc = 35; continue;
      case 35: // 546c5c
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546c5c: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 546c5f: push 0x40d00000
        R.push(0x5); // 546c64: push 5
        R.push(0x2); // 546c66: push 2
        R.push((R.ecx >>> 0)); // 546c68: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546c69: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546c6f: call 0x7c1e30
        R.st[0] = R.st[0] * 50.0; // 546c74: fmul dword ptr [0x969560]
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546c7a: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546c7d: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546c83: push 0x40d00000
        R.push(0x1); // 546c88: push 1
        R.push(0x2); // 546c8a: push 2
        R.push((R.edx >>> 0)); // 546c8c: push edx
        R.m.wf32(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 546c8d: fstp dword ptr [esp + 0x30]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546c91: call 0x7c1e30
        R.st[0] = R.f32(((R.esp + 0x20) | 0)) / R.st[0]; // 546c96: fdivr dword ptr [esp + 0x20]
        R.ftol(); // 546c9a: call 0x945640
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 546c9f: add edi, eax
        pc = 36; continue;
      default: return pc;
    }
  }
}
function f_546ab0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 36: // 546ca1
        R.push((R.ebx >>> 0)); // 546ca1: push ebx
        R.ebx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546ca2: mov ebx, dword ptr [esi + 0x61]
        R.push(0x32); // 546ca5: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546ca7: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.ebx + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 546cac: movsx ecx, byte ptr [ebx + 0x37]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 546cb0: add ecx, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546cb2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546cb5: cmp ecx, eax
        if (R.cLE) { pc = 38; continue; } // 546cb7: jle 0x546cc1
        pc = 37; continue;
      case 37: // 546cb9
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x200, 32)); // 546cb9: add dword ptr [esp + 0x10], 0x200
        pc = 38; continue;
      case 38: // 546cc1
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546cc1: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546cc7: push 0x40d00000
        R.push(0xe); // 546ccc: push 0xe
        R.push(0x2); // 546cce: push 2
        R.push((R.ebx >>> 0)); // 546cd0: push ebx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546cd1: call 0x7c1e30
        R.m.wf32(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 546cd6: fst dword ptr [esp + 0x24]
        R.fcom(R.st[0], 8.0); R.fpop(); // 546cda: fcomp qword ptr [0x968f10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546ce0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 546ce2: test ah, 0x41
        if (!R.zf) { pc = 40; continue; } // 546ce5: jne 0x546cef
        pc = 39; continue;
      case 39: // 546ce7
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x800000, 32)); // 546ce7: add dword ptr [esp + 0x10], 0x800000
        pc = 40; continue;
      case 40: // 546cef
        R.push(0x32); // 546cef: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546cf1: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546cf6: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546cf9: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x39) | 0) >>> 0)) << 24 >> 24)) | 0; // 546cfc: movsx ecx, byte ptr [edx + 0x39]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546d00: cmp ecx, eax
        if (R.cLE) { pc = 47; continue; } // 546d02: jle 0x546dc0
        pc = 41; continue;
      case 41: // 546d08
        R.push(0x32); // 546d08: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546d0a: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546d0f: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546d12: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x3e) | 0) >>> 0)) << 24 >> 24)) | 0; // 546d15: movsx ecx, byte ptr [edx + 0x3e]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546d19: cmp ecx, eax
        if (R.cLE) { pc = 47; continue; } // 546d1b: jle 0x546dc0
        pc = 42; continue;
      case 42: // 546d21
        R.fpush(R.f32(((R.esp + 0x24) | 0))); // 546d21: fld dword ptr [esp + 0x24]
        R.fcom(R.st[0], 0.0); R.fpop(); // 546d25: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546d2b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 546d2d: test ah, 0x41
        if (!R.zf) { pc = 44; continue; } // 546d30: jne 0x546d51
        pc = 43; continue;
      default: return pc;
    }
  }
}
function f_546ab0_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 43: // 546d32
        R.push(0xa); // 546d32: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546d34: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x28) | 0))); // 546d39: fld dword ptr [esp + 0x28]
        R.edi = ((R.eax >>> 0)) | 0; // 546d3d: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546d3f: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 546d42: add edi, 5
        R.ftol(); // 546d45: call 0x945640
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546d4a: movsx edx, al
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 546d4d: cmp edx, edi
        if (!R.cLE) { pc = 46; continue; } // 546d4f: jg 0x546db8
        pc = 44; continue;
      case 44: // 546d51
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546d51: mov eax, dword ptr [esi + 0x61]
        R.push(0x17); // 546d54: push 0x17
        R.push((R.eax >>> 0)); // 546d56: push eax
        R.push((R.esi >>> 0)); // 546d57: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546d58: call 0x543540
        R.push(0x5); // 546d5d: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546d5f: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546d61: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546d66: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546d69: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546d6c: add esp, 0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546d6f: cmp ecx, eax
        if (R.cLE) { pc = 47; continue; } // 546d71: jle 0x546dc0
        pc = 45; continue;
      case 45: // 546d73
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546d73: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546d76: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546d7c: push 0x40d00000
        R.push(0x7); // 546d81: push 7
        R.push(0x2); // 546d83: push 2
        R.push((R.edx >>> 0)); // 546d85: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546d86: call 0x7c1e30
        R.st[0] = R.st[0] * 150.0; // 546d8b: fmul qword ptr [0x968f50]
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546d91: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546d94: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546d9a: push 0x40d00000
        R.push(0x16); // 546d9f: push 0x16
        R.push(0x2); // 546da1: push 2
        R.push((R.eax >>> 0)); // 546da3: push eax
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 546da4: fstp qword ptr [esp + 0x24]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546da8: call 0x7c1e30
        R.fcom(R.st[0], R.f64(((R.esp + 0x14) | 0))); R.fpop(); // 546dad: fcomp qword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546db1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 546db3: test ah, 0x41
        if (!R.zf) { pc = 47; continue; } // 546db6: jne 0x546dc0
        pc = 46; continue;
      case 46: // 546db8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x400, 32)); // 546db8: add dword ptr [esp + 0x10], 0x400
        pc = 47; continue;
      default: return pc;
    }
  }
}
function f_546ab0_6(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 47: // 546dc0
        R.push(0x5); // 546dc0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546dc2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546dc7: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546dca: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546dcd: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) << 24 >> 24)) | 0; // 546dd0: movsx edx, byte ptr [ecx + 0x2e]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546dd4: cmp edx, eax
        if (R.cLE) { pc = 49; continue; } // 546dd6: jle 0x546de0
        pc = 48; continue;
      case 48: // 546dd8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x800, 32)); // 546dd8: add dword ptr [esp + 0x10], 0x800
        pc = 49; continue;
      case 49: // 546de0
        R.push(0x5); // 546de0: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546de2: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546de7: mov ecx, dword ptr [esi + 0x61]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546dea: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546ded: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) << 24 >> 24)) | 0; // 546df0: movsx edx, byte ptr [ecx + 0x40]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546df4: cmp edx, eax
        if (R.cLE) { pc = 51; continue; } // 546df6: jle 0x546e00
        pc = 50; continue;
      case 50: // 546df8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x1000, 32)); // 546df8: add dword ptr [esp + 0x10], 0x1000
        pc = 51; continue;
      case 51: // 546e00
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546e00: mov edi, dword ptr [esi + 0x61]
        R.push(0x5); // 546e03: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546e05: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 546e0a: movsx ecx, byte ptr [edi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546e0e: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546e11: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546e14: cmp ecx, eax
        if (R.cLE) { pc = 53; continue; } // 546e16: jle 0x546e20
        pc = 52; continue;
      case 52: // 546e18
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x2000, 32)); // 546e18: add dword ptr [esp + 0x10], 0x2000
        pc = 53; continue;
      case 53: // 546e20
        R.push(0x4); // 546e20: push 4
        R.push((R.edi >>> 0)); // 546e22: push edi
        R.push((R.esi >>> 0)); // 546e23: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546e24: call 0x543540
        R.push(0x5); // 546e29: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546e2b: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546e2d: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546e32: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546e35: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546e38: add esp, 0x10
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546e3b: cmp edx, eax
        if (R.cLE) { pc = 55; continue; } // 546e3d: jle 0x546e47
        pc = 54; continue;
      case 54: // 546e3f
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x4000, 32)); // 546e3f: add dword ptr [esp + 0x10], 0x4000
        pc = 55; continue;
      default: return pc;
    }
  }
}
function f_546ab0_7(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 55: // 546e47
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546e47: mov eax, dword ptr [esi + 0x61]
        R.push(0xd); // 546e4a: push 0xd
        R.push((R.eax >>> 0)); // 546e4c: push eax
        R.push((R.esi >>> 0)); // 546e4d: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546e4e: call 0x543540
        R.push(0x5); // 546e53: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546e55: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546e57: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546e5c: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546e5f: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546e62: add esp, 0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546e65: cmp ecx, eax
        if (R.cLE) { pc = 57; continue; } // 546e67: jle 0x546e71
        pc = 56; continue;
      case 56: // 546e69
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x20000, 32)); // 546e69: add dword ptr [esp + 0x10], 0x20000
        pc = 57; continue;
      case 57: // 546e71
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546e71: mov eax, dword ptr [esi + 0x61]
        R.push(0x14); // 546e74: push 0x14
        R.push((R.eax >>> 0)); // 546e76: push eax
        R.push((R.esi >>> 0)); // 546e77: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546e78: call 0x543540
        R.push(0x5); // 546e7d: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546e7f: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546e81: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546e86: movsx edx, bl
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546e89: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546e8c: add esp, 0x10
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546e8f: cmp edx, eax
        if (R.cLE) { pc = 59; continue; } // 546e91: jle 0x546e9b
        pc = 58; continue;
      case 58: // 546e93
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x100000, 32)); // 546e93: add dword ptr [esp + 0x10], 0x100000
        pc = 59; continue;
      case 59: // 546e9b
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546e9b: mov eax, dword ptr [esi + 0x61]
        R.push(0x15); // 546e9e: push 0x15
        R.push((R.eax >>> 0)); // 546ea0: push eax
        R.push((R.esi >>> 0)); // 546ea1: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546ea2: call 0x543540
        R.push(0x5); // 546ea7: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546ea9: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546eab: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546eb0: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546eb3: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546eb6: add esp, 0x10
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546eb9: cmp ecx, eax
        if (R.cLE) { pc = 61; continue; } // 546ebb: jle 0x546ec5
        pc = 60; continue;
      case 60: // 546ebd
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), 0x200000, 32)); // 546ebd: add dword ptr [esp + 0x10], 0x200000
        pc = 61; continue;
      default: return pc;
    }
  }
}
function f_546ab0_8(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 61: // 546ec5
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546ec5: mov eax, dword ptr [esi + 0x61]
        R.push(0x1); // 546ec8: push 1
        R.push((R.eax >>> 0)); // 546eca: push eax
        R.push((R.esi >>> 0)); // 546ecb: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546ecc: call 0x543540
        R.push(0x5); // 546ed1: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546ed3: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546ed5: call 0x90cfc0
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 546eda: mov ebp, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 546ede: add eax, 0xf
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546ee1: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546ee4: add esp, 0x10
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546ee7: cmp edx, eax
        if (R.cLE) { pc = 63; continue; } // 546ee9: jle 0x546ef1
        pc = 62; continue;
      case 62: // 546eeb
        R.ebp = (R.add((R.ebp >>> 0), 0x400000, 32)) | 0; // 546eeb: add ebp, 0x400000
        pc = 63; continue;
      case 63: // 546ef1
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546ef1: mov edi, dword ptr [esi + 0x61]
        R.push(0x3); // 546ef4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546ef6: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.edi + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 546efb: movsx ecx, byte ptr [edi + 0x21]
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 546eff: add eax, 0x10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546f02: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 546f05: cmp ecx, eax
        if (R.cLE) { pc = 65; continue; } // 546f07: jle 0x546f0f
        pc = 64; continue;
      case 64: // 546f09
        R.ebp = (R.add((R.ebp >>> 0), 0x8000, 32)) | 0; // 546f09: add ebp, 0x8000
        pc = 65; continue;
      case 65: // 546f0f
        R.push(0xb); // 546f0f: push 0xb
        R.push((R.edi >>> 0)); // 546f11: push edi
        R.push((R.esi >>> 0)); // 546f12: push esi
        R.call(0x543540, { n: 3, thisEcx: false, calleeClean: false }); // 546f13: call 0x543540
        R.push(0x4); // 546f18: push 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 546f1a: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546f1c: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 546f21: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 546f24: add esp, 0x10
        R.eax = (R.add((R.eax >>> 0), 0xe, 32)) | 0; // 546f27: add eax, 0xe
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 546f2a: cmp edx, eax
        R.ebx = (R.pop()) | 0; // 546f2c: pop ebx
        if (R.cLE) { pc = 68; continue; } // 546f2d: jle 0x546f7a
        pc = 66; continue;
      default: return pc;
    }
  }
}
function f_546ab0_9(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 66: // 546f2f
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546f2f: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546f32: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546f38: push 0x40d00000
        R.push(0xf); // 546f3d: push 0xf
        R.push(0x2); // 546f3f: push 2
        R.push((R.eax >>> 0)); // 546f41: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546f42: call 0x7c1e30
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 546f47: fstp qword ptr [esp + 0x10]
        R.push(0x14); // 546f4b: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546f4d: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 546f52: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 546f56: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 546f59: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 546f5d: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 7.5; // 546f63: fadd qword ptr [0x968eb0]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 546f69: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546f6d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 546f6f: test ah, 1
        if (R.zf) { pc = 68; continue; } // 546f72: je 0x546f7a
        pc = 67; continue;
      case 67: // 546f74
        R.ebp = (R.add((R.ebp >>> 0), 0x10000, 32)) | 0; // 546f74: add ebp, 0x10000
        pc = 68; continue;
      case 68: // 546f7a
        R.edi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546f7a: mov edi, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 546f7d: push 0x40d00000
        R.push(0x16); // 546f82: push 0x16
        R.ecx = ((R.edi >>> 0)) | 0; // 546f84: mov ecx, edi
        R.push(0x2); // 546f86: push 2
        R.push((R.ecx >>> 0)); // 546f88: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546f89: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546f8f: call 0x7c1e30
        R.ecx = (((R.m.u16(((R.edi + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 546f94: movsx ecx, word ptr [edi + 0xb]
        R.eax = (0x66666667) | 0; // 546f98: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 546f9d: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 546f9f: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 546fa2: mov eax, edx
        R.ecx = (0x578) | 0; // 546fa4: mov ecx, 0x578
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 546fa9: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 546fac: add edx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 546fae: sub ecx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 546fb0: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 546fb4: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 546fb8: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 546fba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 546fbc: test ah, 1
        if (R.zf) { pc = 71; continue; } // 546fbf: je 0x547029
        pc = 69; continue;
      default: return pc;
    }
  }
}
function f_546ab0_10(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 69: // 546fc1
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546fc1: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 546fc7: push 0x40d00000
        R.push(0x2); // 546fcc: push 2
        R.push(0x6); // 546fce: push 6
        R.push((R.edi >>> 0)); // 546fd0: push edi
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546fd1: call 0x7c1e30
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 546fd6: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 546fd9: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 546fdf: fstp dword ptr [esp + 0xc]
        R.push(0x40d00000); // 546fe3: push 0x40d00000
        R.push(0x1); // 546fe8: push 1
        R.push(0x6); // 546fea: push 6
        R.push((R.edx >>> 0)); // 546fec: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 546fed: call 0x7c1e30
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 546ff2: fstp dword ptr [esp + 0x1c]
        R.push(0x3); // 546ff6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 546ff8: call 0x90cfc0
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 546ffd: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547001: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 547004: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 547008: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + 0.5; // 54700e: fadd qword ptr [0x968968]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x1c) | 0)); // 547014: fmul dword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); R.fpop(); // 547018: fcomp dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 54701c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 54701e: test ah, 1
        if (R.zf) { pc = 71; continue; } // 547021: je 0x547029
        pc = 70; continue;
      case 70: // 547023
        R.ebp = (R.add((R.ebp >>> 0), 0x40000, 32)) | 0; // 547023: add ebp, 0x40000
        pc = 71; continue;
      case 71: // 547029
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547029: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54702c: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 547032: push 0x40d00000
        R.push(0x15); // 547037: push 0x15
        R.push(0x2); // 547039: push 2
        R.push((R.eax >>> 0)); // 54703b: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 54703c: call 0x7c1e30
        R.fcom(R.st[0], 3.0); R.fpop(); // 547041: fcomp qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 547047: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 547049: test ah, 1
        if (R.zf) { pc = 75; continue; } // 54704c: je 0x5470be
        pc = 72; continue;
      case 72: // 54704e
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 54704e: mov ecx, dword ptr [esi + 0x61]
        R.push(0x40d00000); // 547051: push 0x40d00000
        R.push(0x10); // 547056: push 0x10
        R.push(0x2); // 547058: push 2
        R.push((R.ecx >>> 0)); // 54705a: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 54705b: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547061: call 0x7c1e30
        R.fcom(R.st[0], 50.0); R.fpop(); // 547066: fcomp qword ptr [0x968ff8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 54706c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 54706e: test ah, 0x41
        if (!R.zf) { pc = 75; continue; } // 547071: jne 0x5470be
        pc = 73; continue;
      default: return pc;
    }
  }
}
function f_546ab0_11(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 73: // 547073
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547073: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547076: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 54707c: push 0x40d00000
        R.push(0x2); // 547081: push 2
        R.push(0x2); // 547083: push 2
        R.push((R.edx >>> 0)); // 547085: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 547086: call 0x7c1e30
        R.st[0] = R.st[0] * 3.0; // 54708b: fmul qword ptr [0x968930]
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 547091: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 547094: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 54709a: push 0x40d00000
        R.push(0x1); // 54709f: push 1
        R.push(0x2); // 5470a1: push 2
        R.push((R.eax >>> 0)); // 5470a3: push eax
        R.m.wf64(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 5470a4: fstp qword ptr [esp + 0x20]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 5470a8: call 0x7c1e30
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); R.fpop(); // 5470ad: fcomp qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5470b1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5470b3: test ah, 0x41
        if (!R.zf) { pc = 75; continue; } // 5470b6: jne 0x5470be
        pc = 74; continue;
      case 74: // 5470b8
        R.ebp = (R.add((R.ebp >>> 0), 0x80000, 32)) | 0; // 5470b8: add ebp, 0x80000
        pc = 75; continue;
      case 75: // 5470be
        R.eax = ((R.ebp >>> 0)) | 0; // 5470be: mov eax, ebp
        R.ebp = (R.pop()) | 0; // 5470c0: pop ebp
        R.edi = (R.pop()) | 0; // 5470c1: pop edi
        R.esi = (R.pop()) | 0; // 5470c2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5470c3: add esp, 0xc
        R.rv = R.ret(0); return -1; // 5470c6: ret 
      case 76: // 5470c7
        R.edi = (R.pop()) | 0; // 5470c7: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5470c8: xor eax, eax
        R.esi = (R.pop()) | 0; // 5470ca: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5470cb: add esp, 0xc
        R.rv = R.ret(0); return -1; // 5470ce: ret 
      default: return pc;
    }
  }
}
export function f_546ab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 77) throw new Error(`f_546ab0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_546ab0_0(R, pc); break;
      case 1: np = f_546ab0_1(R, pc); break;
      case 2: np = f_546ab0_2(R, pc); break;
      case 3: np = f_546ab0_3(R, pc); break;
      case 4: np = f_546ab0_4(R, pc); break;
      case 5: np = f_546ab0_5(R, pc); break;
      case 6: np = f_546ab0_6(R, pc); break;
      case 7: np = f_546ab0_7(R, pc); break;
      case 8: np = f_546ab0_8(R, pc); break;
      case 9: np = f_546ab0_9(R, pc); break;
      case 10: np = f_546ab0_10(R, pc); break;
      case 11: np = f_546ab0_11(R, pc); break;
      default: throw new Error(`f_546ab0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_546ab0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_546ab0.shared = true;
