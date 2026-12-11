// 0x5c6e00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c6e00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c6e00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c6e00:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5c6e00: sub esp, 8
        R.push((R.ebx >>> 0)); // 5c6e03: push ebx
        R.push((R.esi >>> 0)); // 5c6e04: push esi
        R.push((R.edi >>> 0)); // 5c6e05: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c6e06: xor edi, edi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c6e08: xor esi, esi
        pc = 0x5c6e0a; continue;
      case 0x5c6e0a:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c6e0a: movsx edx, si
        R.eax = (((R.edx * 8) | 0)) | 0; // 5c6e0d: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c6e14: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c6e16: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 5c6e19: lea edx, [ecx + eax*4]
        R.sub(R.m.u32(((R.eax + R.edx + 0xb1) | 0) >>> 0), (R.edi >>> 0), 32); // 5c6e1c: cmp dword ptr [eax + edx + 0xb1], edi
        if (R.zf) { pc = 0x5c6e37; continue; } // 5c6e23: je 0x5c6e37
        pc = 0x5c6e25; continue;
      case 0x5c6e25:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c6e25: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x7f, 16); // 5c6e26: cmp si, 0x7f
        if (R.cL) { pc = 0x5c6e0a; continue; } // 5c6e2a: jl 0x5c6e0a
        pc = 0x5c6e2c; continue;
      case 0x5c6e2c:
        R.edi = (R.pop()) | 0; // 5c6e2c: pop edi
        R.esi = (R.pop()) | 0; // 5c6e2d: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6e2e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5c6e30: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c6e31: add esp, 8
        return R.ret(10); // 5c6e34: ret 0x28
      case 0x5c6e37:
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c6e37: movsx edx, si
        R.eax = (((R.edx * 8) | 0)) | 0; // 5c6e3a: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c6e41: sub eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c6e43: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 5c6e46: lea ecx, [ecx + eax*4]
        R.ebx = (((R.eax + R.ecx + 0xb1) | 0)) | 0; // 5c6e49: lea ebx, [eax + ecx + 0xb1]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 5c6e50: cmp ebx, edi
        if (!R.zf) { pc = 0x5c6e5f; continue; } // 5c6e52: jne 0x5c6e5f
        pc = 0x5c6e54; continue;
      case 0x5c6e54:
        R.edi = (R.pop()) | 0; // 5c6e54: pop edi
        R.esi = (R.pop()) | 0; // 5c6e55: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6e56: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5c6e58: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c6e59: add esp, 8
        return R.ret(10); // 5c6e5c: ret 0x28
      case 0x5c6e5f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6e5f: mov al, byte ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6e63: mov cl, byte ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c6e67: mov edx, dword ptr [esp + 0x18]
        R.m.w8(((R.ebx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c6e6b: mov byte ptr [ebx + 0xc], al
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c6e6e: mov eax, dword ptr [esp + 0x20]
        R.m.w8(((R.ebx + 0xd) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c6e72: mov byte ptr [ebx + 0xd], cl
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c6e75: lea ecx, [esp + 0xc]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 5c6e79: mov dword ptr [ebx], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c6e7b: mov dl, byte ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 5c6e7f: push eax
        R.push((R.ecx >>> 0)); // 5c6e80: push ecx
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 5c6e81: lea ecx, [ebx + 4]
        R.m.w8(((R.ebx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c6e84: mov byte ptr [ebx + 0xe], dl
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c6e87: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6e8c: mov ax, word ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6e91: mov cx, word ptr [esp + 0x34]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c6e96: mov dx, word ptr [esp + 0x2c]
        R.m.w16(((R.ebx + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c6e9b: mov word ptr [ebx + 0x11], ax
        R.m.w16(((R.ebx + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5c6e9f: mov word ptr [ebx + 0x13], cx
        R.m.w32(((R.ebx + 0x65) | 0) >>> 0, (R.edi >>> 0)); // 5c6ea3: mov dword ptr [ebx + 0x65], edi
        R.m.w32(((R.ebx + 0x29) | 0) >>> 0, (R.edi >>> 0)); // 5c6ea6: mov dword ptr [ebx + 0x29], edi
        R.m.w32(((R.ebx + 0x2d) | 0) >>> 0, (R.edi >>> 0)); // 5c6ea9: mov dword ptr [ebx + 0x2d], edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c6eac: mov edi, dword ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5c6eb0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c6eb3: xor eax, eax
        R.m.w16(((R.ebx + 0xf) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5c6eb5: mov word ptr [ebx + 0xf], dx
        R.str('repne scasb'); // 5c6eb9: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5c6ebb: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c6ebd: sub edi, ecx
        R.edx = (((R.ebx + 0x31) | 0)) | 0; // 5c6ebf: lea edx, [ebx + 0x31]
        R.eax = ((R.ecx >>> 0)) | 0; // 5c6ec2: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5c6ec4: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5c6ec6: mov edi, edx
        R.edx = (((R.ebx + 0x25) | 0)) | 0; // 5c6ec8: lea edx, [ebx + 0x25]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5c6ecb: shr ecx, 2
        R.str('rep movsd'); // 5c6ece: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5c6ed0: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5c6ed2: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5c6ed6: and ecx, 3
        R.str('rep movsb'); // 5c6ed9: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.ebx + 0x15) | 0)) | 0; // 5c6edb: lea ecx, [ebx + 0x15]
        R.esi = (0x4) | 0; // 5c6ede: mov esi, 4
        pc = 0x5c6ee3; continue;
      case 0x5c6ee3:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c6ee3: mov edi, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 5c6ee5: add eax, 4
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 5c6ee8: mov dword ptr [ecx], edi
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 5c6eea: mov byte ptr [edx], 1
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5c6eed: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5c6ef0: inc edx
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 5c6ef1: dec esi
        if (!R.zf) { pc = 0x5c6ee3; continue; } // 5c6ef2: jne 0x5c6ee3
        pc = 0x5c6ef4; continue;
      case 0x5c6ef4:
        R.edi = (R.pop()) | 0; // 5c6ef4: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 5c6ef5: mov eax, ebx
        R.esi = (R.pop()) | 0; // 5c6ef7: pop esi
        R.ebx = (R.pop()) | 0; // 5c6ef8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c6ef9: add esp, 8
        return R.ret(10); // 5c6efc: ret 0x28
      default: throw new Error(`f_5c6e00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
