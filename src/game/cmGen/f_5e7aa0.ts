// 0x5e7aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e7aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e7aa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e7aa0:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5e7aa0: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 5e7aa3: push ebx
        R.push((R.ebp >>> 0)); // 5e7aa4: push ebp
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e7aa5: mov ebx, dword ptr [esp + 0x28]
        R.push((R.esi >>> 0)); // 5e7aa9: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e7aaa: mov esi, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 5e7aae: push edi
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7aaf: mov edi, dword ptr [esp + 0x38]
        R.edx = (((R.ebx + 0x1) | 0)) | 0; // 5e7ab3: lea edx, [ebx + 1]
        R.eax = (((R.esi + 0x1) | 0)) | 0; // 5e7ab6: lea eax, [esi + 1]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5e7ab9: mov dword ptr [esp + 0x14], ebx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e7abd: movsx ecx, ax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7ac0: mov eax, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5e7ac4: mov dword ptr [esp + 0x20], ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e7ac8: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e7aca: inc eax
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e7acb: movsx ecx, dx
        R.edx = R.eax < 0 ? -1 : 0; // 5e7ace: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7acf: sub eax, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5e7ad1: mov dword ptr [esp + 0x24], ecx
        R.ebp = ((R.eax >>> 0)) | 0; // 5e7ad5: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7ad7: mov eax, dword ptr [esp + 0x44]
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 5e7adb: sar ebp, 1
        R.ebp = (R.add((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 5e7add: add ebp, edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7adf: mov edi, dword ptr [esp + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e7ae3: sub eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 5e7ae5: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e7ae9: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5e7aea: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7aeb: sub eax, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5e7aed: mov edx, eax
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 5e7aef: sar edx, 1
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e7af1: add edx, edi
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 5e7af3: cmp ebx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7af5: mov ecx, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5e7af9: mov dword ptr [esp + 0x18], edx
        if (!R.cL) { pc = 0x5e7cea; continue; } // 5e7afd: jge 0x5e7cea
        pc = 0x5e7b03; continue;
      case 0x5e7b03:
        R.eax = ((R.edx >>> 0)) | 0; // 5e7b03: mov eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e7b05: add edx, esi
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e7b07: sub eax, esi
        R.esi = ((R.ebp >>> 0)) | 0; // 5e7b09: mov esi, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e7b0b: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 5e7b0f: mov dword ptr [esp + 0x4c], edx
        R.edi = (((R.ebx + R.ebp) | 0)) | 0; // 5e7b13: lea edi, [ebx + ebp]
        R.esi = (R.sub((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7b16: sub esi, ebx
        pc = 0x5e7b1e; continue; // 5e7b18: jmp 0x5e7b1e
      case 0x5e7b1a:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7b1a: mov edx, dword ptr [esp + 0x4c]
        pc = 0x5e7b1e; continue;
      case 0x5e7b1e:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7b1e: mov ebx, dword ptr [esp + 0x3c]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5e7b22: dec ebx
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5e7b23: cmp edx, ebx
        if (R.cL) { pc = 0x5e7b90; continue; } // 5e7b25: jl 0x5e7b90
        pc = 0x5e7b27; continue;
      case 0x5e7b27:
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7b27: mov ebx, dword ptr [esp + 0x44]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e7b2b: inc ebx
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5e7b2c: cmp edx, ebx
        if (!R.cLE) { pc = 0x5e7b90; continue; } // 5e7b2e: jg 0x5e7b90
        pc = 0x5e7b30; continue;
      case 0x5e7b30:
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7b30: mov ebx, dword ptr [esp + 0x38]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 5e7b34: dec ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5e7b35: cmp edi, ebx
        if (R.cL) { pc = 0x5e7b90; continue; } // 5e7b37: jl 0x5e7b90
        pc = 0x5e7b39; continue;
      case 0x5e7b39:
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7b39: mov ebx, dword ptr [esp + 0x40]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e7b3d: inc ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5e7b3e: cmp edi, ebx
        if (!R.cLE) { pc = 0x5e7b90; continue; } // 5e7b40: jg 0x5e7b90
        pc = 0x5e7b42; continue;
      case 0x5e7b42:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7b42: test ecx, ecx
        if (R.zf) { pc = 0x5e7b6e; continue; } // 5e7b44: je 0x5e7b6e
        pc = 0x5e7b46; continue;
      case 0x5e7b46:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7b46: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7b4a: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7b4e: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e7b50: mov edx, dword ptr [esp + 0x34]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7b54: add edx, eax
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7b56: cmp edi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7b60; continue; } // 5e7b5a: jge 0x5e7b60
        pc = 0x5e7b5c; continue;
      case 0x5e7b5c:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5e7b5c: mov dword ptr [ecx + edx*8 + 8], edi
        pc = 0x5e7b60; continue;
      case 0x5e7b60:
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7b60: cmp edi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7b6a; continue; } // 5e7b64: jle 0x5e7b6a
        pc = 0x5e7b66; continue;
      case 0x5e7b66:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5e7b66: mov dword ptr [ecx + edx*8 + 0xc], edi
        pc = 0x5e7b6a; continue;
      case 0x5e7b6a:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7b6a: mov edx, dword ptr [esp + 0x4c]
        pc = 0x5e7b6e; continue;
      case 0x5e7b6e:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e7b6e: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7b72: lea edx, [edx + edx*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7b75: lea eax, [edx + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7b78: mov dx, word ptr [esp + 0x48]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7b7d: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7b80: add eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7b82: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7b86: add eax, ebp
        R.m.w16(((R.ebx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7b88: mov word ptr [ebx + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7b8c: mov eax, dword ptr [esp + 0x1c]
        pc = 0x5e7b90; continue;
      case 0x5e7b90:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7b90: mov ebx, dword ptr [esp + 0x3c]
        R.edx = (((R.ebx + -0x1) | 0)) | 0; // 5e7b94: lea edx, [ebx - 1]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7b97: cmp eax, edx
        if (R.cL) { pc = 0x5e7c55; continue; } // 5e7b99: jl 0x5e7c55
        pc = 0x5e7b9f; continue;
      case 0x5e7b9f:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7b9f: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7ba3: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7ba4: cmp eax, edx
        if (!R.cLE) { pc = 0x5e7bf8; continue; } // 5e7ba6: jg 0x5e7bf8
        pc = 0x5e7ba8; continue;
      case 0x5e7ba8:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7ba8: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7bac: dec edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7bad: cmp edi, edx
        if (R.cL) { pc = 0x5e7bf8; continue; } // 5e7baf: jl 0x5e7bf8
        pc = 0x5e7bb1; continue;
      case 0x5e7bb1:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7bb1: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7bb5: inc edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7bb6: cmp edi, edx
        if (!R.cLE) { pc = 0x5e7bf8; continue; } // 5e7bb8: jg 0x5e7bf8
        pc = 0x5e7bba; continue;
      case 0x5e7bba:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7bba: test ecx, ecx
        if (R.zf) { pc = 0x5e7bd6; continue; } // 5e7bbc: je 0x5e7bd6
        pc = 0x5e7bbe; continue;
      case 0x5e7bbe:
        R.edx = ((R.eax >>> 0)) | 0; // 5e7bbe: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7bc0: sub edx, ebx
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7bc2: cmp edi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7bcc; continue; } // 5e7bc6: jge 0x5e7bcc
        pc = 0x5e7bc8; continue;
      case 0x5e7bc8:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5e7bc8: mov dword ptr [ecx + edx*8 + 8], edi
        pc = 0x5e7bcc; continue;
      case 0x5e7bcc:
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7bcc: cmp edi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7bd6; continue; } // 5e7bd0: jle 0x5e7bd6
        pc = 0x5e7bd2; continue;
      case 0x5e7bd2:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5e7bd2: mov dword ptr [ecx + edx*8 + 0xc], edi
        pc = 0x5e7bd6; continue;
      case 0x5e7bd6:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e7bd6: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7bda: lea edx, [eax + eax*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7bdd: lea eax, [edx + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7be0: mov dx, word ptr [esp + 0x48]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7be5: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7be8: add eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7bea: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7bee: add eax, ebp
        R.m.w16(((R.ebx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7bf0: mov word ptr [ebx + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7bf4: mov eax, dword ptr [esp + 0x1c]
        pc = 0x5e7bf8; continue;
      case 0x5e7bf8:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7bf8: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7bfc: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7bfd: cmp eax, edx
        if (!R.cLE) { pc = 0x5e7c55; continue; } // 5e7bff: jg 0x5e7c55
        pc = 0x5e7c01; continue;
      case 0x5e7c01:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7c01: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7c05: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7c06: cmp esi, edx
        if (R.cL) { pc = 0x5e7c55; continue; } // 5e7c08: jl 0x5e7c55
        pc = 0x5e7c0a; continue;
      case 0x5e7c0a:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7c0a: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7c0e: inc edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7c0f: cmp esi, edx
        if (!R.cLE) { pc = 0x5e7c55; continue; } // 5e7c11: jg 0x5e7c55
        pc = 0x5e7c13; continue;
      case 0x5e7c13:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7c13: test ecx, ecx
        if (R.zf) { pc = 0x5e7c33; continue; } // 5e7c15: je 0x5e7c33
        pc = 0x5e7c17; continue;
      case 0x5e7c17:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7c17: mov ebx, dword ptr [esp + 0x3c]
        R.edx = ((R.eax >>> 0)) | 0; // 5e7c1b: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7c1d: sub edx, ebx
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7c1f: cmp esi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7c29; continue; } // 5e7c23: jge 0x5e7c29
        pc = 0x5e7c25; continue;
      case 0x5e7c25:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5e7c25: mov dword ptr [ecx + edx*8 + 8], esi
        pc = 0x5e7c29; continue;
      case 0x5e7c29:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7c29: cmp esi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7c33; continue; } // 5e7c2d: jle 0x5e7c33
        pc = 0x5e7c2f; continue;
      case 0x5e7c2f:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e7c2f: mov dword ptr [ecx + edx*8 + 0xc], esi
        pc = 0x5e7c33; continue;
      case 0x5e7c33:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e7c33: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7c37: lea edx, [eax + eax*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7c3a: lea eax, [edx + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7c3d: mov dx, word ptr [esp + 0x48]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7c42: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7c45: sub eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7c47: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7c4b: add eax, ebp
        R.m.w16(((R.ebx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7c4d: mov word ptr [ebx + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7c51: mov eax, dword ptr [esp + 0x1c]
        pc = 0x5e7c55; continue;
      case 0x5e7c55:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7c55: mov edx, dword ptr [esp + 0x3c]
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7c59: mov ebx, dword ptr [esp + 0x4c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7c5d: dec edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5e7c5e: cmp ebx, edx
        if (R.cL) { pc = 0x5e7ccb; continue; } // 5e7c60: jl 0x5e7ccb
        pc = 0x5e7c62; continue;
      case 0x5e7c62:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7c62: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7c66: inc edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5e7c67: cmp ebx, edx
        if (!R.cLE) { pc = 0x5e7ccb; continue; } // 5e7c69: jg 0x5e7ccb
        pc = 0x5e7c6b; continue;
      case 0x5e7c6b:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7c6b: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7c6f: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7c70: cmp esi, edx
        if (R.cL) { pc = 0x5e7ccb; continue; } // 5e7c72: jl 0x5e7ccb
        pc = 0x5e7c74; continue;
      case 0x5e7c74:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7c74: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7c78: inc edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7c79: cmp esi, edx
        if (!R.cLE) { pc = 0x5e7ccb; continue; } // 5e7c7b: jg 0x5e7ccb
        pc = 0x5e7c7d; continue;
      case 0x5e7c7d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7c7d: test ecx, ecx
        if (R.zf) { pc = 0x5e7ca9; continue; } // 5e7c7f: je 0x5e7ca9
        pc = 0x5e7c81; continue;
      case 0x5e7c81:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7c81: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7c85: mov edx, dword ptr [esp + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7c89: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e7c8b: mov edx, dword ptr [esp + 0x34]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7c8f: add edx, eax
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7c91: cmp esi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7c9b; continue; } // 5e7c95: jge 0x5e7c9b
        pc = 0x5e7c97; continue;
      case 0x5e7c97:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5e7c97: mov dword ptr [ecx + edx*8 + 8], esi
        pc = 0x5e7c9b; continue;
      case 0x5e7c9b:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7c9b: cmp esi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7ca5; continue; } // 5e7c9f: jle 0x5e7ca5
        pc = 0x5e7ca1; continue;
      case 0x5e7ca1:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e7ca1: mov dword ptr [ecx + edx*8 + 0xc], esi
        pc = 0x5e7ca5; continue;
      case 0x5e7ca5:
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7ca5: mov ebx, dword ptr [esp + 0x4c]
        pc = 0x5e7ca9; continue;
      case 0x5e7ca9:
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 5e7ca9: lea edx, [ebx + ebx*4]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e7cac: mov ebx, dword ptr [esp + 0x14]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7cb0: lea eax, [edx + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7cb3: mov dx, word ptr [esp + 0x48]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7cb8: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e7cbb: sub eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7cbd: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7cc1: add eax, ebp
        R.m.w16(((R.ebx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7cc3: mov word ptr [ebx + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7cc7: mov eax, dword ptr [esp + 0x1c]
        pc = 0x5e7ccb; continue;
      case 0x5e7ccb:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e7ccb: mov edx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e7ccf: mov ebx, dword ptr [esp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7cd3: inc edx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e7cd4: inc edi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5e7cd5: dec esi
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 5e7cd6: cmp edx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e7cd8: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x5e7b1a; continue; } // 5e7cdc: jl 0x5e7b1a
        pc = 0x5e7ce2; continue;
      case 0x5e7ce2:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e7ce2: mov esi, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7ce6: mov edx, dword ptr [esp + 0x18]
        pc = 0x5e7cea; continue;
      case 0x5e7cea:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7cea: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 5e7cee: mov dword ptr [esp + 0x4c], esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5e7cf2: cmp esi, eax
        if (!R.cL) { pc = 0x5e7eeb; continue; } // 5e7cf4: jge 0x5e7eeb
        pc = 0x5e7cfa; continue;
      case 0x5e7cfa:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e7cfa: mov eax, dword ptr [esp + 0x30]
        R.ebx = ((R.edx >>> 0)) | 0; // 5e7cfe: mov ebx, edx
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7d00: sub ebx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7d02: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e7d04: mov edx, dword ptr [esp + 0x34]
        R.esi = ((R.ebp >>> 0)) | 0; // 5e7d08: mov esi, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e7d0a: mov dword ptr [esp + 0x1c], eax
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7d0e: sub esi, edx
        R.edi = (((R.edx + R.ebp) | 0)) | 0; // 5e7d10: lea edi, [edx + ebp]
        pc = 0x5e7d19; continue; // 5e7d13: jmp 0x5e7d19
      case 0x5e7d15:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7d15: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7d19; continue;
      case 0x5e7d19:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7d19: mov edx, dword ptr [esp + 0x3c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7d1d: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7d1e: cmp eax, edx
        if (R.cL) { pc = 0x5e7d90; continue; } // 5e7d20: jl 0x5e7d90
        pc = 0x5e7d22; continue;
      case 0x5e7d22:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7d22: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7d26: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7d27: cmp eax, edx
        if (!R.cLE) { pc = 0x5e7d90; continue; } // 5e7d29: jg 0x5e7d90
        pc = 0x5e7d2b; continue;
      case 0x5e7d2b:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7d2b: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7d2f: dec edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7d30: cmp edi, edx
        if (R.cL) { pc = 0x5e7d90; continue; } // 5e7d32: jl 0x5e7d90
        pc = 0x5e7d34; continue;
      case 0x5e7d34:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7d34: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7d38: inc edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7d39: cmp edi, edx
        if (!R.cLE) { pc = 0x5e7d90; continue; } // 5e7d3b: jg 0x5e7d90
        pc = 0x5e7d3d; continue;
      case 0x5e7d3d:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7d3d: test ecx, ecx
        if (R.zf) { pc = 0x5e7d69; continue; } // 5e7d3f: je 0x5e7d69
        pc = 0x5e7d41; continue;
      case 0x5e7d41:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7d41: mov edx, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7d45: mov ebp, dword ptr [esp + 0x3c]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7d49: sub edx, ebp
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e7d4b: mov ebp, dword ptr [esp + 0x30]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7d4f: add edx, ebp
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7d51: cmp edi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7d5b; continue; } // 5e7d55: jge 0x5e7d5b
        pc = 0x5e7d57; continue;
      case 0x5e7d57:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5e7d57: mov dword ptr [ecx + edx*8 + 8], edi
        pc = 0x5e7d5b; continue;
      case 0x5e7d5b:
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7d5b: cmp edi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7d65; continue; } // 5e7d5f: jle 0x5e7d65
        pc = 0x5e7d61; continue;
      case 0x5e7d61:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5e7d61: mov dword ptr [ecx + edx*8 + 0xc], edi
        pc = 0x5e7d65; continue;
      case 0x5e7d65:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7d65: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7d69; continue;
      case 0x5e7d69:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7d69: lea edx, [eax + eax*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7d6c: lea eax, [edx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7d6f: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7d73: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7d76: add eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7d78: mov dx, word ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7d7d: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7d7f: mov ebp, dword ptr [esp + 0x2c]
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7d83: mov word ptr [ebp + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7d88: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7d8c: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7d90; continue;
      case 0x5e7d90:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7d90: mov edx, dword ptr [esp + 0x3c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7d94: dec edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5e7d95: cmp ebx, edx
        if (R.cL) { pc = 0x5e7e61; continue; } // 5e7d97: jl 0x5e7e61
        pc = 0x5e7d9d; continue;
      case 0x5e7d9d:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7d9d: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7da1: inc edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5e7da2: cmp ebx, edx
        if (!R.cLE) { pc = 0x5e7dff; continue; } // 5e7da4: jg 0x5e7dff
        pc = 0x5e7da6; continue;
      case 0x5e7da6:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7da6: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7daa: dec edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7dab: cmp edi, edx
        if (R.cL) { pc = 0x5e7dff; continue; } // 5e7dad: jl 0x5e7dff
        pc = 0x5e7daf; continue;
      case 0x5e7daf:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7daf: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7db3: inc edx
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 5e7db4: cmp edi, edx
        if (!R.cLE) { pc = 0x5e7dff; continue; } // 5e7db6: jg 0x5e7dff
        pc = 0x5e7db8; continue;
      case 0x5e7db8:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7db8: test ecx, ecx
        if (R.zf) { pc = 0x5e7dd8; continue; } // 5e7dba: je 0x5e7dd8
        pc = 0x5e7dbc; continue;
      case 0x5e7dbc:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7dbc: mov eax, dword ptr [esp + 0x3c]
        R.edx = ((R.ebx >>> 0)) | 0; // 5e7dc0: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7dc2: sub edx, eax
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7dc4: cmp edi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7dce; continue; } // 5e7dc8: jge 0x5e7dce
        pc = 0x5e7dca; continue;
      case 0x5e7dca:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 5e7dca: mov dword ptr [ecx + edx*8 + 8], edi
        pc = 0x5e7dce; continue;
      case 0x5e7dce:
        R.sub((R.edi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7dce: cmp edi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7dd8; continue; } // 5e7dd2: jle 0x5e7dd8
        pc = 0x5e7dd4; continue;
      case 0x5e7dd4:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 5e7dd4: mov dword ptr [ecx + edx*8 + 0xc], edi
        pc = 0x5e7dd8; continue;
      case 0x5e7dd8:
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 5e7dd8: lea edx, [ebx + ebx*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7ddb: lea eax, [edx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7dde: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7de2: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7de5: add eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7de7: mov dx, word ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7dec: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7dee: mov ebp, dword ptr [esp + 0x2c]
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7df2: mov word ptr [ebp + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7df7: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7dfb: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7dff; continue;
      case 0x5e7dff:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7dff: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7e03: inc edx
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 5e7e04: cmp ebx, edx
        if (!R.cLE) { pc = 0x5e7e61; continue; } // 5e7e06: jg 0x5e7e61
        pc = 0x5e7e08; continue;
      case 0x5e7e08:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7e08: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7e0c: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7e0d: cmp esi, edx
        if (R.cL) { pc = 0x5e7e61; continue; } // 5e7e0f: jl 0x5e7e61
        pc = 0x5e7e11; continue;
      case 0x5e7e11:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7e11: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7e15: inc edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7e16: cmp esi, edx
        if (!R.cLE) { pc = 0x5e7e61; continue; } // 5e7e18: jg 0x5e7e61
        pc = 0x5e7e1a; continue;
      case 0x5e7e1a:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7e1a: test ecx, ecx
        if (R.zf) { pc = 0x5e7e3a; continue; } // 5e7e1c: je 0x5e7e3a
        pc = 0x5e7e1e; continue;
      case 0x5e7e1e:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7e1e: mov eax, dword ptr [esp + 0x3c]
        R.edx = ((R.ebx >>> 0)) | 0; // 5e7e22: mov edx, ebx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7e24: sub edx, eax
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7e26: cmp esi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7e30; continue; } // 5e7e2a: jge 0x5e7e30
        pc = 0x5e7e2c; continue;
      case 0x5e7e2c:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5e7e2c: mov dword ptr [ecx + edx*8 + 8], esi
        pc = 0x5e7e30; continue;
      case 0x5e7e30:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7e30: cmp esi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7e3a; continue; } // 5e7e34: jle 0x5e7e3a
        pc = 0x5e7e36; continue;
      case 0x5e7e36:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e7e36: mov dword ptr [ecx + edx*8 + 0xc], esi
        pc = 0x5e7e3a; continue;
      case 0x5e7e3a:
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 5e7e3a: lea edx, [ebx + ebx*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7e3d: lea eax, [edx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7e40: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7e44: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7e47: sub eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7e49: mov dx, word ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7e4e: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7e50: mov ebp, dword ptr [esp + 0x2c]
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7e54: mov word ptr [ebp + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7e59: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7e5d: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7e61; continue;
      case 0x5e7e61:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7e61: mov edx, dword ptr [esp + 0x3c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7e65: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7e66: cmp eax, edx
        if (R.cL) { pc = 0x5e7ed4; continue; } // 5e7e68: jl 0x5e7ed4
        pc = 0x5e7e6a; continue;
      case 0x5e7e6a:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e7e6a: mov edx, dword ptr [esp + 0x44]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7e6e: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e7e6f: cmp eax, edx
        if (!R.cLE) { pc = 0x5e7ed4; continue; } // 5e7e71: jg 0x5e7ed4
        pc = 0x5e7e73; continue;
      case 0x5e7e73:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7e73: mov edx, dword ptr [esp + 0x38]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e7e77: dec edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7e78: cmp esi, edx
        if (R.cL) { pc = 0x5e7ed4; continue; } // 5e7e7a: jl 0x5e7ed4
        pc = 0x5e7e7c; continue;
      case 0x5e7e7c:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e7e7c: mov edx, dword ptr [esp + 0x40]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7e80: inc edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5e7e81: cmp esi, edx
        if (!R.cLE) { pc = 0x5e7ed4; continue; } // 5e7e83: jg 0x5e7ed4
        pc = 0x5e7e85; continue;
      case 0x5e7e85:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e7e85: test ecx, ecx
        if (R.zf) { pc = 0x5e7eb1; continue; } // 5e7e87: je 0x5e7eb1
        pc = 0x5e7e89; continue;
      case 0x5e7e89:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7e89: mov edx, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7e8d: mov ebp, dword ptr [esp + 0x3c]
        R.edx = (R.sub((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7e91: sub edx, ebp
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e7e93: mov ebp, dword ptr [esp + 0x30]
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7e97: add edx, ebp
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0), 32); // 5e7e99: cmp esi, dword ptr [ecx + edx*8 + 8]
        if (!R.cL) { pc = 0x5e7ea3; continue; } // 5e7e9d: jge 0x5e7ea3
        pc = 0x5e7e9f; continue;
      case 0x5e7e9f:
        R.m.w32(((R.ecx + R.edx * 8 + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 5e7e9f: mov dword ptr [ecx + edx*8 + 8], esi
        pc = 0x5e7ea3; continue;
      case 0x5e7ea3:
        R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0), 32); // 5e7ea3: cmp esi, dword ptr [ecx + edx*8 + 0xc]
        if (R.cLE) { pc = 0x5e7ead; continue; } // 5e7ea7: jle 0x5e7ead
        pc = 0x5e7ea9; continue;
      case 0x5e7ea9:
        R.m.w32(((R.ecx + R.edx * 8 + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e7ea9: mov dword ptr [ecx + edx*8 + 0xc], esi
        pc = 0x5e7ead; continue;
      case 0x5e7ead:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7ead: mov ebp, dword ptr [esp + 0x10]
        pc = 0x5e7eb1; continue;
      case 0x5e7eb1:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7eb1: lea edx, [eax + eax*4]
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5e7eb4: lea eax, [edx + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7eb7: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7ebb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7ebe: sub eax, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x48) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7ec0: mov dx, word ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e7ec5: add eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e7ec7: mov ebp, dword ptr [esp + 0x2c]
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5e7ecb: mov word ptr [ebp + eax*2], dx
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e7ed0: mov eax, dword ptr [esp + 0x1c]
        pc = 0x5e7ed4; continue;
      case 0x5e7ed4:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e7ed4: mov edx, dword ptr [esp + 0x4c]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7ed8: mov ebp, dword ptr [esp + 0x20]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e7edc: inc edx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e7edd: inc edi
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5e7ede: dec esi
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 5e7edf: cmp edx, ebp
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 5e7ee1: mov dword ptr [esp + 0x4c], edx
        if (R.cL) { pc = 0x5e7d15; continue; } // 5e7ee5: jl 0x5e7d15
        pc = 0x5e7eeb; continue;
      case 0x5e7eeb:
        R.edi = (R.pop()) | 0; // 5e7eeb: pop edi
        R.esi = (R.pop()) | 0; // 5e7eec: pop esi
        R.ebp = (R.pop()) | 0; // 5e7eed: pop ebp
        R.ebx = (R.pop()) | 0; // 5e7eee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e7eef: add esp, 0x18
        return R.ret(0); // 5e7ef2: ret 
      default: throw new Error(`f_5e7aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
