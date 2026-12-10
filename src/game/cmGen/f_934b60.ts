// 0x934b60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 933b20=2, 934e00=0, 935140=0, 935cb0=3, 936060=3, 9362b0=6, 93c680=2, 9446e0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_934b60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x934b60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x934b60:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 934b60: sub esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934b63: mov cx, word ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 934b68: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934b69: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 934b6d: push ebp
        R.push((R.esi >>> 0)); // 934b6e: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 934b6f: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 934b73: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934b74: mov di, word ptr [esp + 0x2c]
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 934b79: mov word ptr [esi + 0x1a], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934b7d: mov dx, word ptr [ebx]
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 934b80: mov word ptr [esi + 4], dx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 934b84: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.ecx >>> 0)); // 934b87: mov dword ptr [esi + 6], ecx
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 934b8a: mov edx, dword ptr [ebx + 8]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 934b8d: mov dword ptr [esi + 0xa], edx
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 934b90: mov ecx, dword ptr [ebx + 0x14]
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.ecx >>> 0)); // 934b93: mov dword ptr [esi + 0xe], ecx
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 934b96: mov edx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esi + 0x12) | 0) >>> 0, (R.edx >>> 0)); // 934b99: mov dword ptr [esi + 0x12], edx
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 934b9c: mov edx, dword ptr [ebx + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 934b9f: xor eax, eax
        R.sub(((R.edi >>> 0) & 0xffff), 0x3, 16); // 934ba1: cmp di, 3
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 934ba5: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esi + 0x16) | 0) >>> 0, (R.edx >>> 0)); // 934ba9: mov dword ptr [esi + 0x16], edx
        if (!R.zf) { pc = 0x934c8e; continue; } // 934bac: jne 0x934c8e
        pc = 0x934bb2; continue;
      case 0x934bb2:
        R.sub(R.m.u32(((R.esi + 0x346) | 0) >>> 0), (R.eax >>> 0), 32); // 934bb2: cmp dword ptr [esi + 0x346], eax
        if (R.zf) { pc = 0x934bce; continue; } // 934bb8: je 0x934bce
        pc = 0x934bba; continue;
      case 0x934bba:
        R.edi = (R.pop()) | 0; // 934bba: pop edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0xffffff9c); // 934bbb: mov dword ptr [esp + 0xc], 0xffffff9c
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 934bc3: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 934bc7: pop esi
        R.ebp = (R.pop()) | 0; // 934bc8: pop ebp
        R.ebx = (R.pop()) | 0; // 934bc9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934bca: add esp, 8
        return R.ret(0); // 934bcd: ret 
      case 0x934bce:
        R.edi = (((R.m.u16(((R.esi + 0x2da) | 0) >>> 0)) << 16 >> 16)) | 0; // 934bce: movsx edi, word ptr [esi + 0x2da]
        R.eax = (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934bd5: movsx eax, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 934bd9: mov dword ptr [esp + 0x20], edi
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 934bdd: mov ecx, dword ptr [ebx + 0x1c]
        R.edi = (((R.m.u16(((R.esi + 0x2dc) | 0) >>> 0)) << 16 >> 16)) | 0; // 934be0: movsx edi, word ptr [esi + 0x2dc]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 934be7: mov dword ptr [esp + 0x24], edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 934beb: add eax, 4
        R.edi = (((R.m.u16(((R.esi + 0x2de) | 0) >>> 0)) << 16 >> 16)) | 0; // 934bee: movsx edi, word ptr [esi + 0x2de]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 934bf5: mov dword ptr [esp + 0x1c], edi
        R.edi = (((R.m.u16(((R.esi + 0x2e0) | 0) >>> 0)) << 16 >> 16)) | 0; // 934bf9: movsx edi, word ptr [esi + 0x2e0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 934c00: test eax, eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 934c02: mov dword ptr [esp + 0x3c], edi
        if (R.cLE) { pc = 0x934df1; continue; } // 934c06: jle 0x934df1
        pc = 0x934c0c; continue;
      case 0x934c0c:
        R.ebx = ((R.ecx >>> 0)) | 0; // 934c0c: mov ebx, ecx
        R.ebp = ((R.edx >>> 0)) | 0; // 934c0e: mov ebp, edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 934c10: mov dword ptr [esp + 0x2c], eax
        pc = 0x934c14; continue;
      case 0x934c14:
        R.ecx = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 934c14: movsx ecx, word ptr [ebp]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 934c18: cmp ecx, dword ptr [esp + 0x24]
        if (R.cL) { pc = 0x934c2f; continue; } // 934c1c: jl 0x934c2f
        pc = 0x934c1e; continue;
      case 0x934c1e:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934c1e: mov edx, dword ptr [esp + 0x20]
        R.eax = (0x1) | 0; // 934c22: mov eax, 1
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 934c27: cmp ecx, edx
        if (R.cL) { pc = 0x934c4e; continue; } // 934c29: jl 0x934c4e
        pc = 0x934c2b; continue;
      case 0x934c2b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 934c2b: xor eax, eax
        pc = 0x934c4e; continue; // 934c2d: jmp 0x934c4e
      case 0x934c2f:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934c2f: mov edx, dword ptr [esp + 0x1c]
        R.eax = (0x4) | 0; // 934c33: mov eax, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 934c38: cmp ecx, edx
        if (R.cL) { pc = 0x934c43; continue; } // 934c3a: jl 0x934c43
        pc = 0x934c3c; continue;
      case 0x934c3c:
        R.eax = (0x2) | 0; // 934c3c: mov eax, 2
        pc = 0x934c4e; continue; // 934c41: jmp 0x934c4e
      case 0x934c43:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 934c43: cmp ecx, dword ptr [esp + 0x3c]
        if (R.cLE) { pc = 0x934c4e; continue; } // 934c47: jle 0x934c4e
        pc = 0x934c49; continue;
      case 0x934c49:
        R.eax = (0x3) | 0; // 934c49: mov eax, 3
        pc = 0x934c4e; continue;
      case 0x934c4e:
        R.edi = (((R.eax * 4) | 0)) | 0; // 934c4e: lea edi, [eax*4]
        R.push((R.ecx >>> 0)); // 934c55: push ecx
        R.eax = (R.m.u32(((R.edi + R.esi + 0x31e) | 0) >>> 0)) | 0; // 934c56: mov eax, dword ptr [edi + esi + 0x31e]
        R.push((R.eax >>> 0)); // 934c5d: push eax
        R.call(0x9446e0, { n: 2, thisEcx: false, calleeClean: false }); // 934c5e: call 0x9446e0
        R.ecx = (R.m.u32(((R.edi + R.esi + 0x30a) | 0) >>> 0)) | 0; // 934c63: mov ecx, dword ptr [edi + esi + 0x30a]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934c6a: add esp, 8
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 934c6d: add eax, ecx
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 934c6f: add ebp, 2
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 934c72: mov dword ptr [ebx], eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 934c74: mov eax, dword ptr [esp + 0x2c]
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 934c78: add ebx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 934c7b: dec eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 934c7c: mov dword ptr [esp + 0x2c], eax
        if (!R.zf) { pc = 0x934c14; continue; } // 934c80: jne 0x934c14
        pc = 0x934c82; continue;
      case 0x934c82:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934c82: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 934c86: pop edi
        R.esi = (R.pop()) | 0; // 934c87: pop esi
        R.ebp = (R.pop()) | 0; // 934c88: pop ebp
        R.ebx = (R.pop()) | 0; // 934c89: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934c8a: add esp, 8
        return R.ret(0); // 934c8d: ret 
      case 0x934c8e:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 934c8e: mov ecx, dword ptr [esi + 0x20]
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 934c91: mov ebp, dword ptr [esi + 0x1c]
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 934c94: cmp word ptr [esi + 4], ax
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 934c98: mov dword ptr [esi + 0x50], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 934c9b: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 934c9f: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 934ca3: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x934d0d; continue; } // 934ca7: jle 0x934d0d
        pc = 0x934ca9; continue;
      case 0x934ca9:
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 934ca9: mov edx, dword ptr [esi + 0xa]
        R.ecx = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 934cac: mov ecx, dword ptr [esi + 6]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934caf: movsx edx, word ptr [edx + eax*2]
        R.edi = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934cb3: movsx edi, word ptr [ecx + eax*2]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 934cb7: cmp edi, edx
        if (!R.cL) { pc = 0x934cee; continue; } // 934cb9: jge 0x934cee
        pc = 0x934cbb; continue;
      case 0x934cbb:
        R.ebx = ((R.edx >>> 0)) | 0; // 934cbb: mov ebx, edx
        R.eax = ((R.edi >>> 0)) | 0; // 934cbd: mov eax, edi
        R.ecx = (((R.edi + 0x1) | 0)) | 0; // 934cbf: lea ecx, [edi + 1]
        if (!R.cLE) { pc = 0x934cdf; continue; } // 934cc2: jg 0x934cdf
        pc = 0x934cc4; continue;
      case 0x934cc4:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934cc4: mov ebp, dword ptr [esp + 0x1c]
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 934cc8: mov word ptr [ebp + eax*2], bx
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 934ccd: mov ebp, dword ptr [esp + 0x14]
        R.ebx = ((R.eax >>> 0)) | 0; // 934cd1: mov ebx, eax
        R.m.w16(((R.ebp + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 934cd3: mov word ptr [ebp + eax*2], cx
        R.eax = ((R.ecx >>> 0)) | 0; // 934cd8: mov eax, ecx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 934cda: inc ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 934cdb: cmp eax, edx
        if (R.cLE) { pc = 0x934cc4; continue; } // 934cdd: jle 0x934cc4
        pc = 0x934cdf; continue;
      case 0x934cdf:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934cdf: mov ebx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934ce3: mov eax, dword ptr [esp + 0x24]
        R.m.w16(((R.ebp + R.edx * 2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 934ce7: mov word ptr [ebp + edx*2], di
        pc = 0x934cfb; continue; // 934cec: jmp 0x934cfb
      case 0x934cee:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934cee: mov edx, dword ptr [esp + 0x1c]
        R.m.w16(((R.edx + R.edi * 2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 934cf2: mov word ptr [edx + edi*2], di
        R.m.w16(((R.ebp + R.edi * 2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 934cf6: mov word ptr [ebp + edi*2], di
        pc = 0x934cfb; continue;
      case 0x934cfb:
        R.ecx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 934cfb: movsx ecx, word ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 934cff: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 934d00: cmp eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 934d02: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 0x934ca9; continue; } // 934d06: jl 0x934ca9
        pc = 0x934d08; continue;
      case 0x934d08:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934d08: mov di, word ptr [esp + 0x2c]
        pc = 0x934d0d; continue;
      case 0x934d0d:
        R.push((R.esi >>> 0)); // 934d0d: push esi
        R.call(0x934e00, { n: 0, thisEcx: false, calleeClean: false }); // 934d0e: call 0x934e00
        R.push((R.esi >>> 0)); // 934d13: push esi
        R.call(0x935140, { n: 0, thisEcx: false, calleeClean: false }); // 934d14: call 0x935140
        R.push((R.esi >>> 0)); // 934d19: push esi
        R.call(0x935cb0, { n: 3, thisEcx: false, calleeClean: false }); // 934d1a: call 0x935cb0
        R.edx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 934d1f: mov edx, dword ptr [esi + 0x28]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 934d22: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 934d24: add esp, 0xc
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 934d27: cmp word ptr [esi + 4], ax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 934d2b: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 934d2f: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x934d87; continue; } // 934d33: jle 0x934d87
        pc = 0x934d35; continue;
      case 0x934d35:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 934d35: mov ecx, dword ptr [esi + 0xa]
        R.edx = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 934d38: mov edx, dword ptr [esi + 6]
        R.ebp = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934d3b: movsx ebp, word ptr [ecx + eax*2]
        R.edi = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 934d3f: movsx edi, word ptr [edx + eax*2]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 934d43: cmp edi, ebp
        if (!R.cL) { pc = 0x934d75; continue; } // 934d45: jge 0x934d75
        pc = 0x934d47; continue;
      case 0x934d47:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934d47: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (((R.eax + R.edi * 2) | 0)) | 0; // 934d4b: lea ebx, [eax + edi*2]
        pc = 0x934d4e; continue;
      case 0x934d4e:
        R.logic(R.m.u8(((R.ebx) | 0) >>> 0) & 0x2, 8); // 934d4e: test byte ptr [ebx], 2
        if (R.zf) { pc = 0x934d65; continue; } // 934d51: je 0x934d65
        pc = 0x934d53; continue;
      case 0x934d53:
        R.push((R.edi >>> 0)); // 934d53: push edi
        R.push((R.esi >>> 0)); // 934d54: push esi
        R.call(0x933b20, { n: 2, thisEcx: false, calleeClean: false }); // 934d55: call 0x933b20
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934d5a: add esp, 8
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 934d5d: test ax, ax
        if (R.cL) { pc = 0x934d65; continue; } // 934d60: jl 0x934d65
        pc = 0x934d62; continue;
      case 0x934d62:
        R.m.w8(((R.ebx) | 0) >>> 0, R.logic(R.m.u8(((R.ebx) | 0) >>> 0) | 0x40, 8)); // 934d62: or byte ptr [ebx], 0x40
        pc = 0x934d65; continue;
      case 0x934d65:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 934d65: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x2, 32)) | 0; // 934d66: add ebx, 2
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 934d69: cmp edi, ebp
        if (R.cLE) { pc = 0x934d4e; continue; } // 934d6b: jle 0x934d4e
        pc = 0x934d6d; continue;
      case 0x934d6d:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934d6d: mov ebx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934d71: mov eax, dword ptr [esp + 0x24]
        pc = 0x934d75; continue;
      case 0x934d75:
        R.ecx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 934d75: movsx ecx, word ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 934d79: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 934d7a: cmp eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 934d7c: mov dword ptr [esp + 0x24], eax
        if (R.cL) { pc = 0x934d35; continue; } // 934d80: jl 0x934d35
        pc = 0x934d82; continue;
      case 0x934d82:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 934d82: mov di, word ptr [esp + 0x2c]
        pc = 0x934d87; continue;
      case 0x934d87:
        R.edx = (R.m.u32(((R.esi + 0x58) | 0) >>> 0)) | 0; // 934d87: mov edx, dword ptr [esi + 0x58]
        R.eax = (((R.esi + 0x50) | 0)) | 0; // 934d8a: lea eax, [esi + 0x50]
        R.push((R.eax >>> 0)); // 934d8d: push eax
        R.push((R.edx >>> 0)); // 934d8e: push edx
        R.push((R.esi >>> 0)); // 934d8f: push esi
        R.call(0x936060, { n: 3, thisEcx: false, calleeClean: false }); // 934d90: call 0x936060
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 934d95: add esp, 0xc
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 934d98: test di, di
        if (!R.zf) { pc = 0x934db3; continue; } // 934d9b: jne 0x934db3
        pc = 0x934d9d; continue;
      case 0x934d9d:
        R.push((R.esi >>> 0)); // 934d9d: push esi
        R.push((R.ebx >>> 0)); // 934d9e: push ebx
        R.call(0x93c680, { n: 2, thisEcx: false, calleeClean: false }); // 934d9f: call 0x93c680
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934da4: add esp, 8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 934da7: mov dword ptr [esp + 0x10], eax
        R.edi = (R.pop()) | 0; // 934dab: pop edi
        R.esi = (R.pop()) | 0; // 934dac: pop esi
        R.ebp = (R.pop()) | 0; // 934dad: pop ebp
        R.ebx = (R.pop()) | 0; // 934dae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934daf: add esp, 8
        return R.ret(0); // 934db2: ret 
      case 0x934db3:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2, 16); // 934db3: cmp di, 2
        if (!R.zf) { pc = 0x934de3; continue; } // 934db7: jne 0x934de3
        pc = 0x934db9; continue;
      case 0x934db9:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 934db9: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 934dbd: mov ecx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 934dc1: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 934dc5: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 934dc6: mov eax, dword ptr [esp + 0x34]
        R.push((R.ecx >>> 0)); // 934dca: push ecx
        R.push((R.edx >>> 0)); // 934dcb: push edx
        R.push((R.eax >>> 0)); // 934dcc: push eax
        R.push((R.ebx >>> 0)); // 934dcd: push ebx
        R.push((R.esi >>> 0)); // 934dce: push esi
        R.call(0x9362b0, { n: 6, thisEcx: false, calleeClean: false }); // 934dcf: call 0x9362b0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 934dd4: add esp, 0x18
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 934dd7: mov dword ptr [esp + 0x10], eax
        R.edi = (R.pop()) | 0; // 934ddb: pop edi
        R.esi = (R.pop()) | 0; // 934ddc: pop esi
        R.ebp = (R.pop()) | 0; // 934ddd: pop ebp
        R.ebx = (R.pop()) | 0; // 934dde: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934ddf: add esp, 8
        return R.ret(0); // 934de2: ret 
      case 0x934de3:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 934de3: cmp di, 1
        if (R.zf) { pc = 0x934df1; continue; } // 934de7: je 0x934df1
        pc = 0x934de9; continue;
      case 0x934de9:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 934de9: mov dword ptr [esp + 0x10], 0xffffffff
        pc = 0x934df1; continue;
      case 0x934df1:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 934df1: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 934df5: pop edi
        R.esi = (R.pop()) | 0; // 934df6: pop esi
        R.ebp = (R.pop()) | 0; // 934df7: pop ebp
        R.ebx = (R.pop()) | 0; // 934df8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 934df9: add esp, 8
        return R.ret(0); // 934dfc: ret 
      default: throw new Error(`f_934b60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
