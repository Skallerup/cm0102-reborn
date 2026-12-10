// 0x935cb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 935f90=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_935cb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x935cb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x935cb0:
        R.esp = (R.sub((R.esp >>> 0), 0x40, 32)) | 0; // 935cb0: sub esp, 0x40
        R.push((R.ebx >>> 0)); // 935cb3: push ebx
        R.push((R.ebp >>> 0)); // 935cb4: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 935cb5: mov ebp, dword ptr [esp + 0x4c]
        R.push((R.esi >>> 0)); // 935cb9: push esi
        R.push((R.edi >>> 0)); // 935cba: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 935cbb: xor ebx, ebx
        R.eax = (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 935cbd: movsx eax, word ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 935cc1: mov ecx, dword ptr [ebp + 0xa]
        R.esi = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 935cc4: mov esi, dword ptr [ebp + 0x28]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 935cc7: xor edx, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 935cc9: mov dword ptr [esp + 0x2c], esi
        R.edi = (((R.m.u16(((R.ecx + R.eax * 2 + -0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935ccd: movsx edi, word ptr [ecx + eax*2 - 2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 935cd2: xor eax, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 935cd4: cmp edi, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 935cd6: mov dword ptr [esp + 0x28], edx
        if (R.cL) { pc = 0x935d19; continue; } // 935cda: jl 0x935d19
        pc = 0x935cdc; continue;
      case 0x935cdc:
        R.ecx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 935cdc: mov ecx, dword ptr [ebp + 0x34]
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, 0xffff); // 935cdf: mov word ptr [ecx + eax*2], 0xffff
        R.ecx = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 935ce5: mov ecx, dword ptr [ebp + 0x38]
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, 0xffff); // 935ce8: mov word ptr [ecx + eax*2], 0xffff
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935cee: mov cx, word ptr [esi + eax*2]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x83, 8); // 935cf2: test cl, 0x83
        if (R.zf) { pc = 0x935d10; continue; } // 935cf5: je 0x935d10
        pc = 0x935cf7; continue;
      case 0x935cf7:
        R.logic(((R.ecx >>> 8) & 0xff) & 0x78, 8); // 935cf7: test ch, 0x78
        if (R.zf) { pc = 0x935d10; continue; } // 935cfa: je 0x935d10
        pc = 0x935cfc; continue;
      case 0x935cfc:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 935cfc: mov ecx, dword ptr [ebp + 0x1c]
        R.ecx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935cff: movsx ecx, word ptr [ecx + eax*2]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 935d03: cmp ecx, eax
        if (R.zf) { pc = 0x935d10; continue; } // 935d05: je 0x935d10
        pc = 0x935d07; continue;
      case 0x935d07:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 935d07: mov ecx, dword ptr [ebp + 0x24]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 935d0a: inc edx
        R.m.w16(((R.ecx + R.edx * 2 + -0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 935d0b: mov word ptr [ecx + edx*2 - 2], ax
        pc = 0x935d10; continue;
      case 0x935d10:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935d10: inc eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 935d11: cmp eax, edi
        if (R.cLE) { pc = 0x935cdc; continue; } // 935d13: jle 0x935cdc
        pc = 0x935d15; continue;
      case 0x935d15:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 935d15: mov dword ptr [esp + 0x28], edx
        pc = 0x935d19; continue;
      case 0x935d19:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 935d19: cmp edx, ebx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 935d1b: mov dword ptr [esp + 0x4c], ebx
        if (R.cLE) { pc = 0x935f7b; continue; } // 935d1f: jle 0x935f7b
        pc = 0x935d25; continue;
      case 0x935d25:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 935d25: xor eax, eax
        pc = 0x935d2f; continue; // 935d27: jmp 0x935d2f
      case 0x935d29:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 935d29: mov esi, dword ptr [esp + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 935d2d: xor ebx, ebx
        pc = 0x935d2f; continue;
      case 0x935d2f:
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 935d2f: mov edx, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((R.ebp + 0x40) | 0) >>> 0)) | 0; // 935d32: mov ecx, dword ptr [ebp + 0x40]
        R.edi = (R.m.u32(((R.ebp + 0x4c) | 0) >>> 0)) | 0; // 935d35: mov edi, dword ptr [ebp + 0x4c]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935d38: movsx edx, word ptr [edx + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 935d3c: mov dword ptr [esp + 0x14], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935d40: mov ax, word ptr [esi + edx*2]
        R.edi = (R.m.u32(((R.edi + R.edx * 4) | 0) >>> 0)) | 0; // 935d44: mov edi, dword ptr [edi + edx*4]
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 935d47: mov word ptr [esp + 0x54], ax
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 935d4c: mov eax, dword ptr [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x44) | 0) >>> 0)) | 0; // 935d4f: mov ecx, dword ptr [ebp + 0x44]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 935d52: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 935d56: mov dword ptr [esp + 0x40], edi
        R.esi = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 935d5a: mov esi, dword ptr [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x48) | 0) >>> 0)) | 0; // 935d5d: mov ecx, dword ptr [ebp + 0x48]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 935d60: mov dword ptr [esp + 0x30], esi
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 935d64: mov ecx, dword ptr [ecx + edx*4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 935d67: cmp ecx, eax
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 935d69: mov dword ptr [esp + 0x44], ecx
        if (!R.zf) { pc = 0x935d7b; continue; } // 935d6d: jne 0x935d7b
        pc = 0x935d6f; continue;
      case 0x935d6f:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 935d6f: cmp edi, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x1); // 935d71: mov dword ptr [esp + 0x24], 1
        if (R.zf) { pc = 0x935d7f; continue; } // 935d79: je 0x935d7f
        pc = 0x935d7b; continue;
      case 0x935d7b:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 935d7b: mov dword ptr [esp + 0x24], ebx
        pc = 0x935d7f; continue;
      case 0x935d7f:
        R.eax = (0x7fff) | 0; // 935d7f: mov eax, 0x7fff
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 935d84: mov dword ptr [esp + 0x48], ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 935d88: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 935d8c: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 935d90: xor eax, eax
        pc = 0x935d92; continue;
      case 0x935d92:
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 935d92: mov ecx, dword ptr [ebp + 0x24]
        R.ebx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935d95: movsx ebx, word ptr [ecx + eax*2]
        R.sub((R.ebx >>> 0), (R.edx >>> 0), 32); // 935d99: cmp ebx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 935d9b: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x935f35; continue; } // 935d9f: je 0x935f35
        pc = 0x935da5; continue;
      case 0x935da5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 935da5: mov eax, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935da9: mov ax, word ptr [eax + ebx*2]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 935dad: and eax, 0xffff
        R.ecx = ((R.eax >>> 0)) | 0; // 935db2: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x5000, 32)) | 0; // 935db4: and ecx, 0x5000
        R.eax = (R.logic((R.eax >>> 0) & 0x2800, 32)) | 0; // 935dba: and eax, 0x2800
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 935dbf: mov dword ptr [esp + 0x3c], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 935dc3: mov dword ptr [esp + 0x38], eax
        if (R.zf) { pc = 0x935dd2; continue; } // 935dc7: je 0x935dd2
        pc = 0x935dc9; continue;
      case 0x935dc9:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935dc9: mov eax, dword ptr [esp + 0x54]
        R.logic(((R.eax >>> 8) & 0xff) & 0x28, 8); // 935dcd: test ah, 0x28
        if (!R.zf) { pc = 0x935de7; continue; } // 935dd0: jne 0x935de7
        pc = 0x935dd2; continue;
      case 0x935dd2:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935dd2: test ecx, ecx
        if (R.zf) { pc = 0x935f35; continue; } // 935dd4: je 0x935f35
        pc = 0x935dda; continue;
      case 0x935dda:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935dda: mov eax, dword ptr [esp + 0x54]
        R.logic(((R.eax >>> 8) & 0xff) & 0x50, 8); // 935dde: test ah, 0x50
        if (R.zf) { pc = 0x935f35; continue; } // 935de1: je 0x935f35
        pc = 0x935de7; continue;
      case 0x935de7:
        R.eax = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 935de7: mov eax, dword ptr [ebp + 0x2c]
        R.esi = (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935dea: movsx esi, word ptr [eax + ebx*2]
        R.ecx = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935dee: movsx ecx, word ptr [eax + edx*2]
        R.eax = (R.m.u32(((R.ebp + 0x30) | 0) >>> 0)) | 0; // 935df2: mov eax, dword ptr [ebp + 0x30]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 935df5: sub esi, ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 935df7: mov ecx, esi
        R.edi = (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935df9: movsx edi, word ptr [eax + ebx*2]
        R.eax = (((R.m.u16(((R.eax + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935dfd: movsx eax, word ptr [eax + edx*2]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 935e01: sub edi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 935e03: test esi, esi
        if (!R.cL) { pc = 0x935e09; continue; } // 935e05: jge 0x935e09
        pc = 0x935e07; continue;
      case 0x935e07:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 935e07: neg ecx
        pc = 0x935e09; continue;
      case 0x935e09:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 935e09: test edi, edi
        R.eax = ((R.edi >>> 0)) | 0; // 935e0b: mov eax, edi
        if (!R.cL) { pc = 0x935e11; continue; } // 935e0d: jge 0x935e11
        pc = 0x935e0f; continue;
      case 0x935e0f:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 935e0f: neg eax
        pc = 0x935e11; continue;
      case 0x935e11:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 935e11: cmp ecx, eax
        if (R.cLE) { pc = 0x935e22; continue; } // 935e13: jle 0x935e22
        pc = 0x935e15; continue;
      case 0x935e15:
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 935e15: sar eax, 2
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 935e18: sar ecx, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 935e1a: add eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 935e1c: mov dword ptr [esp + 0x18], eax
        pc = 0x935e2d; continue; // 935e20: jmp 0x935e2d
      case 0x935e22:
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 935e22: sar eax, 1
        R.ecx = (R.sar((R.ecx >>> 0), 0x2, 32)) | 0; // 935e24: sar ecx, 2
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 935e27: add eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 935e29: mov dword ptr [esp + 0x18], eax
        pc = 0x935e2d; continue;
      case 0x935e2d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 935e2d: cmp eax, dword ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x935eb7; continue; } // 935e31: jge 0x935eb7
        pc = 0x935e37; continue;
      case 0x935e37:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 935e37: mov ecx, dword ptr [esp + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935e3b: test ecx, ecx
        if (R.zf) { pc = 0x935e48; continue; } // 935e3d: je 0x935e48
        pc = 0x935e3f; continue;
      case 0x935e3f:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935e3f: mov ecx, dword ptr [esp + 0x54]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x8, 8); // 935e43: test ch, 8
        if (!R.zf) { pc = 0x935e59; continue; } // 935e46: jne 0x935e59
        pc = 0x935e48; continue;
      case 0x935e48:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 935e48: mov ecx, dword ptr [esp + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935e4c: test ecx, ecx
        if (R.zf) { pc = 0x935eb7; continue; } // 935e4e: je 0x935eb7
        pc = 0x935e50; continue;
      case 0x935e50:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935e50: mov ecx, dword ptr [esp + 0x54]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x10, 8); // 935e54: test ch, 0x10
        if (R.zf) { pc = 0x935eb7; continue; } // 935e57: je 0x935eb7
        pc = 0x935e59; continue;
      case 0x935e59:
        R.ecx = ((R.esi >>> 0)) | 0; // 935e59: mov ecx, esi
        R.ebx = ((R.edi >>> 0)) | 0; // 935e5b: mov ebx, edi
        { const p = BigInt(((R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 935e5d: imul ecx, dword ptr [esp + 0x30]
        { const p = BigInt(((R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 935e62: imul ebx, dword ptr [esp + 0x34]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 935e67: sub ebx, ecx
        R.ebx = (R.sar((R.ebx >>> 0), 0xe, 32)) | 0; // 935e69: sar ebx, 0xe
        if (!R.sf) { pc = 0x935e70; continue; } // 935e6c: jns 0x935e70
        pc = 0x935e6e; continue;
      case 0x935e6e:
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 935e6e: neg ebx
        pc = 0x935e70; continue;
      case 0x935e70:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935e70: mov ecx, dword ptr [esp + 0x1c]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 935e74: add ebx, eax
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 935e76: cmp ebx, ecx
        if (!R.cL) { pc = 0x935eb3; continue; } // 935e78: jge 0x935eb3
        pc = 0x935e7a; continue;
      case 0x935e7a:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 935e7a: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 935e7e: mov ecx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 935e82: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935e83: mov eax, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 935e87: push ecx
        R.push((R.eax >>> 0)); // 935e88: push eax
        R.push((R.edx >>> 0)); // 935e89: push edx
        R.push((R.ebp >>> 0)); // 935e8a: push ebp
        R.call(0x935f90, { n: 5, thisEcx: false, calleeClean: false }); // 935e8b: call 0x935f90
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 935e90: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935e93: test eax, eax
        if (R.zf) { pc = 0x935eab; continue; } // 935e95: je 0x935eab
        pc = 0x935e97; continue;
      case 0x935e97:
        R.ecx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 935e97: mov ecx, dword ptr [ebp + 0x34]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935e9a: mov eax, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935e9e: mov dx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 935ea3: mov dword ptr [esp + 0x1c], ebx
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 935ea7: mov word ptr [ecx + eax*2], dx
        pc = 0x935eab; continue;
      case 0x935eab:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935eab: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935eaf: mov eax, dword ptr [esp + 0x18]
        pc = 0x935eb3; continue;
      case 0x935eb3:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935eb3: mov ebx, dword ptr [esp + 0x10]
        pc = 0x935eb7; continue;
      case 0x935eb7:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935eb7: mov ecx, dword ptr [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935ebb: test ecx, ecx
        if (!R.zf) { pc = 0x935f35; continue; } // 935ebd: jne 0x935f35
        pc = 0x935ebf; continue;
      case 0x935ebf:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 935ebf: cmp eax, dword ptr [esp + 0x20]
        if (!R.cL) { pc = 0x935f35; continue; } // 935ec3: jge 0x935f35
        pc = 0x935ec5; continue;
      case 0x935ec5:
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 935ec5: mov ecx, dword ptr [esp + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935ec9: test ecx, ecx
        if (R.zf) { pc = 0x935ed6; continue; } // 935ecb: je 0x935ed6
        pc = 0x935ecd; continue;
      case 0x935ecd:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935ecd: mov ecx, dword ptr [esp + 0x54]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x20, 8); // 935ed1: test ch, 0x20
        if (!R.zf) { pc = 0x935ee7; continue; } // 935ed4: jne 0x935ee7
        pc = 0x935ed6; continue;
      case 0x935ed6:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 935ed6: mov ecx, dword ptr [esp + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935eda: test ecx, ecx
        if (R.zf) { pc = 0x935f35; continue; } // 935edc: je 0x935f35
        pc = 0x935ede; continue;
      case 0x935ede:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935ede: mov ecx, dword ptr [esp + 0x54]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x40, 8); // 935ee2: test ch, 0x40
        if (R.zf) { pc = 0x935f35; continue; } // 935ee5: je 0x935f35
        pc = 0x935ee7; continue;
      case 0x935ee7:
        { const p = BigInt(((R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 935ee7: imul esi, dword ptr [esp + 0x40]
        { const p = BigInt(((R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0)) * BigInt((((R.edi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edi = (Number(BigInt.asIntN(32, p))) | 0; } // 935eec: imul edi, dword ptr [esp + 0x44]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 935ef1: sub edi, esi
        R.edi = (R.sar((R.edi >>> 0), 0xe, 32)) | 0; // 935ef3: sar edi, 0xe
        if (!R.sf) { pc = 0x935efa; continue; } // 935ef6: jns 0x935efa
        pc = 0x935ef8; continue;
      case 0x935ef8:
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 935ef8: neg edi
        pc = 0x935efa; continue;
      case 0x935efa:
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 935efa: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 935efc: mov eax, dword ptr [esp + 0x20]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 935f00: cmp edi, eax
        if (!R.cL) { pc = 0x935f35; continue; } // 935f02: jge 0x935f35
        pc = 0x935f04; continue;
      case 0x935f04:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 935f04: mov ecx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 935f08: mov eax, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 935f0c: push ecx
        R.push((R.eax >>> 0)); // 935f0d: push eax
        R.push((R.ebx >>> 0)); // 935f0e: push ebx
        R.push((R.edx >>> 0)); // 935f0f: push edx
        R.push((R.ebp >>> 0)); // 935f10: push ebp
        R.call(0x935f90, { n: 5, thisEcx: false, calleeClean: false }); // 935f11: call 0x935f90
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 935f16: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935f19: test eax, eax
        if (R.zf) { pc = 0x935f31; continue; } // 935f1b: je 0x935f31
        pc = 0x935f1d; continue;
      case 0x935f1d:
        R.ecx = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 935f1d: mov ecx, dword ptr [ebp + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935f20: mov eax, dword ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935f24: mov dx, word ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 935f29: mov dword ptr [esp + 0x20], edi
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 935f2d: mov word ptr [ecx + eax*2], dx
        pc = 0x935f31; continue;
      case 0x935f31:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935f31: mov edx, dword ptr [esp + 0x14]
        pc = 0x935f35; continue;
      case 0x935f35:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 935f35: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935f39: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935f3d: inc eax
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 935f3e: mov dword ptr [esp + 0x48], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935f42: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 935f45: cmp eax, ecx
        if (R.cL) { pc = 0x935d92; continue; } // 935f47: jl 0x935d92
        pc = 0x935f4d; continue;
      case 0x935f4d:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935f4d: mov eax, dword ptr [esp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935f51: test eax, eax
        if (R.zf) { pc = 0x935f63; continue; } // 935f53: je 0x935f63
        pc = 0x935f55; continue;
      case 0x935f55:
        R.ecx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 935f55: mov ecx, dword ptr [ebp + 0x34]
        R.eax = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 935f58: mov eax, dword ptr [ebp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935f5b: mov cx, word ptr [ecx + edx*2]
        R.m.w16(((R.eax + R.edx * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 935f5f: mov word ptr [eax + edx*2], cx
        pc = 0x935f63; continue;
      case 0x935f63:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 935f63: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935f67: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935f6b: inc eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 935f6c: mov dword ptr [esp + 0x4c], eax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935f70: movsx eax, ax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 935f73: cmp eax, ecx
        if (R.cL) { pc = 0x935d29; continue; } // 935f75: jl 0x935d29
        pc = 0x935f7b; continue;
      case 0x935f7b:
        R.edi = (R.pop()) | 0; // 935f7b: pop edi
        R.esi = (R.pop()) | 0; // 935f7c: pop esi
        R.ebp = (R.pop()) | 0; // 935f7d: pop ebp
        R.ebx = (R.pop()) | 0; // 935f7e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 935f7f: add esp, 0x40
        return R.ret(0); // 935f82: ret 
      default: throw new Error(`f_935cb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
