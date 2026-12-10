// 0x933b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_933b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x933b20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x933b20:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 933b20: sub esp, 0x28
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 933b23: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 933b27: push ebx
        R.push((R.ebp >>> 0)); // 933b28: push ebp
        R.push((R.esi >>> 0)); // 933b29: push esi
        R.eax = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 933b2a: mov eax, dword ptr [ecx + 0x40]
        R.push((R.edi >>> 0)); // 933b2d: push edi
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 933b2e: mov edi, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 933b32: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), 0x3f07, 32); // 933b35: cmp eax, 0x3f07
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 933b3a: mov dword ptr [esp + 0x28], eax
        if (!R.cLE) { pc = 0x933b54; continue; } // 933b3e: jg 0x933b54
        pc = 0x933b40; continue;
      case 0x933b40:
        R.edx = (R.m.u32(((R.ecx + 0x48) | 0) >>> 0)) | 0; // 933b40: mov edx, dword ptr [ecx + 0x48]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 933b43: mov dword ptr [esp + 0x40], 1
        R.sub(R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0), 0x3f07, 32); // 933b4b: cmp dword ptr [edx + edi*4], 0x3f07
        if (R.cLE) { pc = 0x933b5c; continue; } // 933b52: jle 0x933b5c
        pc = 0x933b54; continue;
      case 0x933b54:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 933b54: mov dword ptr [esp + 0x40], 0
        pc = 0x933b5c; continue;
      case 0x933b5c:
        R.sub((R.eax >>> 0), 0xffffc0f9, 32); // 933b5c: cmp eax, 0xffffc0f9
        if (R.cL) { pc = 0x933b77; continue; } // 933b61: jl 0x933b77
        pc = 0x933b63; continue;
      case 0x933b63:
        R.eax = (R.m.u32(((R.ecx + 0x48) | 0) >>> 0)) | 0; // 933b63: mov eax, dword ptr [ecx + 0x48]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 933b66: mov dword ptr [esp + 0x3c], 1
        R.sub(R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0), 0xffffc0f9, 32); // 933b6e: cmp dword ptr [eax + edi*4], 0xffffc0f9
        if (!R.cL) { pc = 0x933b7f; continue; } // 933b75: jge 0x933b7f
        pc = 0x933b77; continue;
      case 0x933b77:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 933b77: mov dword ptr [esp + 0x3c], 0
        pc = 0x933b7f; continue;
      case 0x933b7f:
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 933b7f: mov eax, dword ptr [ecx + 0x1c]
        R.edx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 933b82: mov edx, dword ptr [ecx + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 933b85: mov ebp, dword ptr [esp + 0x40]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933b89: mov bx, word ptr [eax + edi*2]
        R.eax = (R.m.u32(((R.ecx + 0x16) | 0) >>> 0)) | 0; // 933b8d: mov eax, dword ptr [ecx + 0x16]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933b90: mov si, word ptr [edx + edi*2]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 933b94: mov dword ptr [esp + 0x24], ebx
        R.edx = (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933b98: movsx edx, word ptr [eax + edi*2]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 933b9c: test ebp, ebp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 933b9e: mov dword ptr [esp + 0x2c], esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 933ba2: mov dword ptr [esp + 0x34], edx
        if (R.zf) { pc = 0x933bd0; continue; } // 933ba6: je 0x933bd0
        pc = 0x933ba8; continue;
      case 0x933ba8:
        R.ebp = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 933ba8: mov ebp, dword ptr [ecx + 0x28]
        R.logic(R.m.u8(((R.ebp + R.edi * 2) | 0) >>> 0) & 0x8, 8); // 933bab: test byte ptr [ebp + edi*2], 8
        if (R.zf) { pc = 0x933bd0; continue; } // 933bb0: je 0x933bd0
        pc = 0x933bb2; continue;
      case 0x933bb2:
        R.ebp = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933bb2: movsx ebp, si
        R.ebp = (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933bb5: movsx ebp, word ptr [eax + ebp*2]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 933bb9: cmp edx, ebp
        if (R.cLE) { pc = 0x933bd0; continue; } // 933bbb: jle 0x933bd0
        pc = 0x933bbd; continue;
      case 0x933bbd:
        R.ebp = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933bbd: movsx ebp, bx
        R.ebp = (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933bc0: movsx ebp, word ptr [eax + ebp*2]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 933bc4: cmp edx, ebp
        if (R.cLE) { pc = 0x933bd0; continue; } // 933bc6: jle 0x933bd0
        pc = 0x933bc8; continue;
      case 0x933bc8:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 933bc8: mov dword ptr [esp + 0x40], 0
        pc = 0x933bd0; continue;
      case 0x933bd0:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 933bd0: mov ebp, dword ptr [esp + 0x3c]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 933bd4: test ebp, ebp
        if (R.zf) { pc = 0x933c00; continue; } // 933bd6: je 0x933c00
        pc = 0x933bd8; continue;
      case 0x933bd8:
        R.ebp = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 933bd8: mov ebp, dword ptr [ecx + 0x28]
        R.logic(R.m.u8(((R.ebp + R.edi * 2) | 0) >>> 0) & 0x8, 8); // 933bdb: test byte ptr [ebp + edi*2], 8
        if (R.zf) { pc = 0x933c00; continue; } // 933be0: je 0x933c00
        pc = 0x933be2; continue;
      case 0x933be2:
        R.esi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933be2: movsx esi, si
        R.esi = (((R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933be5: movsx esi, word ptr [eax + esi*2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 933be9: cmp edx, esi
        if (!R.cL) { pc = 0x933c00; continue; } // 933beb: jge 0x933c00
        pc = 0x933bed; continue;
      case 0x933bed:
        R.esi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933bed: movsx esi, bx
        R.eax = (((R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933bf0: movsx eax, word ptr [eax + esi*2]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 933bf4: cmp edx, eax
        if (!R.cL) { pc = 0x933c00; continue; } // 933bf6: jge 0x933c00
        pc = 0x933bf8; continue;
      case 0x933bf8:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x0); // 933bf8: mov dword ptr [esp + 0x3c], 0
        pc = 0x933c00; continue;
      case 0x933c00:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 933c00: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 933c04: test eax, eax
        if (R.zf) { pc = 0x933c1c; continue; } // 933c06: je 0x933c1c
        pc = 0x933c08; continue;
      case 0x933c08:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 933c08: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 933c0c: test eax, eax
        if (R.zf) { pc = 0x933c1c; continue; } // 933c0e: je 0x933c1c
        pc = 0x933c10; continue;
      case 0x933c10:
        R.edi = (R.pop()) | 0; // 933c10: pop edi
        R.esi = (R.pop()) | 0; // 933c11: pop esi
        R.ebp = (R.pop()) | 0; // 933c12: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 933c13: or ax, 0xffff
        R.ebx = (R.pop()) | 0; // 933c17: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 933c18: add esp, 0x28
        return R.ret(0); // 933c1b: ret 
      case 0x933c1c:
        R.esi = (((R.m.u16(((R.ecx + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933c1c: movsx esi, word ptr [ecx + 0x29c]
        R.edx = (((R.ecx + 0x34e) | 0)) | 0; // 933c23: lea edx, [ecx + 0x34e]
        R.eax = ((R.esi >>> 0)) | 0; // 933c29: mov eax, esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 933c2b: mov dword ptr [esp + 0x30], edx
        R.ebx = (R.m.u32(((R.ecx + 0xe) | 0) >>> 0)) | 0; // 933c2f: mov ebx, dword ptr [ecx + 0xe]
        R.edx = R.eax < 0 ? -1 : 0; // 933c32: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 933c33: and edx, 3
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 933c36: mov dword ptr [esp + 0x1c], 0xffffffff
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933c3e: add eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 933c40: mov dword ptr [esp + 0x18], 1
        R.ebp = ((R.eax >>> 0)) | 0; // 933c48: mov ebp, eax
        R.eax = (0x3e0f83e1) | 0; // 933c4a: mov eax, 0x3e0f83e1
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 933c4f: imul esi
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 933c51: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 933c54: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 933c56: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 933c59: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 933c5b: mov al, byte ptr [ebx + edi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 933c5e: mov dword ptr [esp + 0x10], edx
        R.edx = (((R.m.u16(((R.ecx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 933c62: movsx edx, word ptr [ecx + 0x1a]
        R.ebp = (R.sar((R.ebp >>> 0), 0x2, 32)) | 0; // 933c66: sar ebp, 2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 933c69: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 933c6b: mov dword ptr [esp + 0x14], edx
        if (R.zf) { pc = 0x933d01; continue; } // 933c6f: je 0x933d01
        pc = 0x933c75; continue;
      case 0x933c75:
        R.eax = ((R.esi >>> 0)) | 0; // 933c75: mov eax, esi
        R.esi = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 933c77: movsx esi, word ptr [esp + 0x24]
        R.edx = R.eax < 0 ? -1 : 0; // 933c7c: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 933c7d: and edx, 0xf
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 933c80: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 933c82: sar eax, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 933c85: mov dword ptr [esp + 0x20], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 933c89: mov al, byte ptr [ebx + esi]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 933c8c: test al, al
        if (R.zf) { pc = 0x933cbb; continue; } // 933c8e: je 0x933cbb
        pc = 0x933c90; continue;
      case 0x933c90:
        R.eax = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 933c90: mov eax, dword ptr [ecx + 0x12]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933c93: mov dx, word ptr [eax + edi*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + R.esi * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 933c97: sub dx, word ptr [eax + esi*2]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 933c9b: test dx, dx
        if (!R.cL) { pc = 0x933ca2; continue; } // 933c9e: jge 0x933ca2
        pc = 0x933ca0; continue;
      case 0x933ca0:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 933ca0: neg edx
        pc = 0x933ca2; continue;
      case 0x933ca2:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 933ca2: cmp dx, word ptr [esp + 0x20]
        if (R.cLE) { pc = 0x933cbb; continue; } // 933ca7: jle 0x933cbb
        pc = 0x933ca9; continue;
      case 0x933ca9:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 933ca9: mov eax, dword ptr [esp + 0x28]
        R.sub((R.eax >>> 0), 0x3fc2, 32); // 933cad: cmp eax, 0x3fc2
        if (!R.cLE) { pc = 0x933cf5; continue; } // 933cb2: jg 0x933cf5
        pc = 0x933cb4; continue;
      case 0x933cb4:
        R.sub((R.eax >>> 0), 0xffffc03e, 32); // 933cb4: cmp eax, 0xffffc03e
        if (R.cL) { pc = 0x933cf5; continue; } // 933cb9: jl 0x933cf5
        pc = 0x933cbb; continue;
      case 0x933cbb:
        R.eax = (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) << 16 >> 16)) | 0; // 933cbb: movsx eax, word ptr [esp + 0x2c]
        R.sub(R.m.u8(((R.ebx + R.eax) | 0) >>> 0), 0x0, 8); // 933cc0: cmp byte ptr [ebx + eax], 0
        if (R.zf) { pc = 0x933cfd; continue; } // 933cc4: je 0x933cfd
        pc = 0x933cc6; continue;
      case 0x933cc6:
        R.esi = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 933cc6: mov esi, dword ptr [ecx + 0x12]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933cc9: mov dx, word ptr [esi + edi*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + R.eax * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 933ccd: sub dx, word ptr [esi + eax*2]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 933cd1: test dx, dx
        if (!R.cL) { pc = 0x933cd8; continue; } // 933cd4: jge 0x933cd8
        pc = 0x933cd6; continue;
      case 0x933cd6:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 933cd6: neg edx
        pc = 0x933cd8; continue;
      case 0x933cd8:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x20) | 0) >>> 0), 16); // 933cd8: cmp dx, word ptr [esp + 0x20]
        if (R.cLE) { pc = 0x933cfd; continue; } // 933cdd: jle 0x933cfd
        pc = 0x933cdf; continue;
      case 0x933cdf:
        R.ecx = (R.m.u32(((R.ecx + 0x48) | 0) >>> 0)) | 0; // 933cdf: mov ecx, dword ptr [ecx + 0x48]
        R.edi = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 933ce2: mov edi, dword ptr [ecx + edi*4]
        R.sub((R.edi >>> 0), 0x3fc2, 32); // 933ce5: cmp edi, 0x3fc2
        if (!R.cLE) { pc = 0x933cf5; continue; } // 933ceb: jg 0x933cf5
        pc = 0x933ced; continue;
      case 0x933ced:
        R.sub((R.edi >>> 0), 0xffffc03e, 32); // 933ced: cmp edi, 0xffffc03e
        if (!R.cL) { pc = 0x933cfd; continue; } // 933cf3: jge 0x933cfd
        pc = 0x933cf5; continue;
      case 0x933cf5:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 933cf5: mov dword ptr [esp + 0x18], 0
        pc = 0x933cfd; continue;
      case 0x933cfd:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 933cfd: mov edx, dword ptr [esp + 0x14]
        pc = 0x933d01; continue;
      case 0x933d01:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 933d01: mov edi, dword ptr [esp + 0x30]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 933d05: xor ecx, ecx
        R.ebx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 933d07: movsx ebx, bp
        pc = 0x933d0a; continue;
      case 0x933d0a:
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 933d0a: movsx eax, word ptr [edi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 933d0d: cmp eax, ebx
        if (R.cLE) { pc = 0x933d1b; continue; } // 933d0f: jle 0x933d1b
        pc = 0x933d11; continue;
      case 0x933d11:
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 933d11: mov esi, dword ptr [esp + 0x40]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 933d15: test esi, esi
        if (!R.zf) { pc = 0x933d80; continue; } // 933d17: jne 0x933d80
        pc = 0x933d19; continue;
      case 0x933d19:
        pc = 0x933d23; continue; // 933d19: jmp 0x933d23
      case 0x933d1b:
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 933d1b: mov esi, dword ptr [esp + 0x3c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 933d1f: test esi, esi
        if (!R.zf) { pc = 0x933d80; continue; } // 933d21: jne 0x933d80
        pc = 0x933d23; continue;
      case 0x933d23:
        R.sub((R.ecx >>> 0), 0x2, 32); // 933d23: cmp ecx, 2
        if (R.zf) { pc = 0x933d33; continue; } // 933d26: je 0x933d33
        pc = 0x933d28; continue;
      case 0x933d28:
        R.sub((R.ecx >>> 0), 0x6, 32); // 933d28: cmp ecx, 6
        if (R.zf) { pc = 0x933d33; continue; } // 933d2b: je 0x933d33
        pc = 0x933d2d; continue;
      case 0x933d2d:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 933d2d: test edx, edx
        if (R.zf) { pc = 0x933d37; continue; } // 933d2f: je 0x933d37
        pc = 0x933d31; continue;
      case 0x933d31:
        pc = 0x933d80; continue; // 933d31: jmp 0x933d80
      case 0x933d33:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 933d33: test edx, edx
        if (R.zf) { pc = 0x933d80; continue; } // 933d35: je 0x933d80
        pc = 0x933d37; continue;
      case 0x933d37:
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 933d37: mov esi, dword ptr [esp + 0x34]
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 933d3b: sub eax, esi
        if (!R.sf) { pc = 0x933d41; continue; } // 933d3d: jns 0x933d41
        pc = 0x933d3f; continue;
      case 0x933d3f:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 933d3f: neg eax
        pc = 0x933d41; continue;
      case 0x933d41:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 933d41: cmp eax, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x933d56; continue; } // 933d45: jge 0x933d56
        pc = 0x933d47; continue;
      case 0x933d47:
        R.ebp = (((R.ecx + R.ecx) | 0)) | 0; // 933d47: lea ebp, [ecx + ecx]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 933d4a: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 933d4e: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 933d50: mov dword ptr [esp + 0x1c], ebp
        if (R.zf) { pc = 0x933d89; continue; } // 933d54: je 0x933d89
        pc = 0x933d56; continue;
      case 0x933d56:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 933d56: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 933d5a: test eax, eax
        if (R.zf) { pc = 0x933d80; continue; } // 933d5c: je 0x933d80
        pc = 0x933d5e; continue;
      case 0x933d5e:
        R.ebp = (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 933d5e: movsx ebp, word ptr [edi + 2]
        R.eax = ((R.esi >>> 0)) | 0; // 933d62: mov eax, esi
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 933d64: sub eax, ebp
        if (!R.sf) { pc = 0x933d6a; continue; } // 933d66: jns 0x933d6a
        pc = 0x933d68; continue;
      case 0x933d68:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 933d68: neg eax
        pc = 0x933d6a; continue;
      case 0x933d6a:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 933d6a: cmp eax, dword ptr [esp + 0x10]
        if (!R.cL) { pc = 0x933d80; continue; } // 933d6e: jge 0x933d80
        pc = 0x933d70; continue;
      case 0x933d70:
        R.esi = (((R.ecx + R.ecx + 0x1) | 0)) | 0; // 933d70: lea esi, [ecx + ecx + 1]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 933d74: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 933d78: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 933d7a: mov dword ptr [esp + 0x1c], esi
        if (R.zf) { pc = 0x933d89; continue; } // 933d7e: je 0x933d89
        pc = 0x933d80; continue;
      case 0x933d80:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 933d80: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 933d81: add edi, 6
        R.sub((R.ecx >>> 0), 0x9, 32); // 933d84: cmp ecx, 9
        if (R.cLE) { pc = 0x933d0a; continue; } // 933d87: jle 0x933d0a
        pc = 0x933d89; continue;
      case 0x933d89:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 933d89: mov ax, word ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 933d8e: pop edi
        R.esi = (R.pop()) | 0; // 933d8f: pop esi
        R.ebp = (R.pop()) | 0; // 933d90: pop ebp
        R.ebx = (R.pop()) | 0; // 933d91: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 933d92: add esp, 0x28
        return R.ret(0); // 933d95: ret 
      default: throw new Error(`f_933b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
