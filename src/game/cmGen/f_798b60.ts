// 0x798b60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=0, 521f10=0, 5e8290=9, 68a160=0, 68a1c0=21, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_798b60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x798b60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x798b60:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 798b60: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 798b66: push ebx
        R.push((R.ebp >>> 0)); // 798b67: push ebp
        R.push((R.esi >>> 0)); // 798b68: push esi
        R.push((R.edi >>> 0)); // 798b69: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 798b6a: mov edi, ecx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798b6c: movsx eax, word ptr [edi + 0x40]
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 798b70: and eax, 0x80000003
        if (!R.sf) { pc = 0x798b7c; continue; } // 798b75: jns 0x798b7c
        pc = 0x798b77; continue;
      case 0x798b77:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 798b77: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 798b78: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 798b7b: inc eax
        pc = 0x798b7c; continue;
      case 0x798b7c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 798b7c: mov cl, byte ptr [esp + 0x214]
        R.ebp = (0x2) | 0; // 798b83: mov ebp, 2
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 798b88: cmp eax, ebp
        if (!R.zf) { pc = 0x798eec; continue; } // 798b8a: jne 0x798eec
        pc = 0x798b90; continue;
      case 0x798b90:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 798b90: cmp cl, 1
        if (!R.cL) { pc = 0x798d21; continue; } // 798b93: jge 0x798d21
        pc = 0x798b99; continue;
      case 0x798b99:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 798b99: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 798ba0: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 798ba2: cmp eax, ebx
        if (R.zf) { pc = 0x798bac; continue; } // 798ba4: je 0x798bac
        pc = 0x798ba6; continue;
      case 0x798ba6:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 798ba6: mov dword ptr [eax], 1
        pc = 0x798bac; continue;
      case 0x798bac:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 798bac: mov edx, dword ptr [esp + 0x218]
        R.push(0xc3); // 798bb3: push 0xc3
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 798bb8: movsx ax, cl
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 798bbc: mov ecx, dword ptr [esp + 0x220]
        R.eax = (R.add((R.eax >>> 0), 0x3e9, 32)) | 0; // 798bc3: add eax, 0x3e9
        R.m.w16(((R.edx) | 0) >>> 0, 0x3); // 798bc8: mov word ptr [edx], 3
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 798bcd: mov word ptr [ecx], ax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 798bd0: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 798bd5: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 798bd7: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 798bda: cmp esi, ebx
        if (!R.zf) { pc = 0x798c11; continue; } // 798bdc: jne 0x798c11
        pc = 0x798bde; continue;
      case 0x798bde:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 798bde: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 798be2: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 798be9: push edx
        R.push((R.eax >>> 0)); // 798bea: push eax
        R.push((R.ebx >>> 0)); // 798beb: push ebx
        R.push((R.ebx >>> 0)); // 798bec: push ebx
        R.push(0xa6a0ec); // 798bed: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 798bf2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 798bf7: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 798bfa: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 798bfe: lea edx, [esp + 0x110]
        R.push(0xa0); // 798c05: push 0xa0
        R.push((R.ecx >>> 0)); // 798c0a: push ecx
        R.push((R.edx >>> 0)); // 798c0b: push edx
        pc = 0x7990e5; continue; // 798c0c: jmp 0x7990e5
      case 0x798c11:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798c11: mov ax, word ptr [edi + 0x40]
        R.push(0x1); // 798c15: push 1
        R.push((R.eax >>> 0)); // 798c17: push eax
        R.push(0x1); // 798c18: push 1
        R.push(0x4); // 798c1a: push 4
        R.push((R.ebx >>> 0)); // 798c1c: push ebx
        R.push(0xa); // 798c1d: push 0xa
        R.push(0xa); // 798c1f: push 0xa
        R.push((R.ebx >>> 0)); // 798c21: push ebx
        R.push((R.esi >>> 0)); // 798c22: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798c23: call 0x68a160
        R.push((R.ebx >>> 0)); // 798c28: push ebx
        R.push(0xffffffff); // 798c29: push -1
        R.push(0xffffffff); // 798c2b: push -1
        R.push(0xffffffff); // 798c2d: push -1
        R.push(0x1); // 798c2f: push 1
        R.push((R.ebx >>> 0)); // 798c31: push ebx
        R.push((R.esi >>> 0)); // 798c32: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798c33: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798c38: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798c3c: add esp, 0x40
        R.push(0x1); // 798c3f: push 1
        R.push((R.ecx >>> 0)); // 798c41: push ecx
        R.push(0x1); // 798c42: push 1
        R.push((R.ebx >>> 0)); // 798c44: push ebx
        R.push((R.ebx >>> 0)); // 798c45: push ebx
        R.push(0xa); // 798c46: push 0xa
        R.push(0xd); // 798c48: push 0xd
        R.push(0x1); // 798c4a: push 1
        R.push((R.esi >>> 0)); // 798c4c: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798c4d: call 0x68a160
        R.push((R.ebx >>> 0)); // 798c52: push ebx
        R.push(0xffffffff); // 798c53: push -1
        R.push(0xffffffff); // 798c55: push -1
        R.push(0xffffffff); // 798c57: push -1
        R.push(0x1); // 798c59: push 1
        R.push(0x1); // 798c5b: push 1
        R.push((R.esi >>> 0)); // 798c5d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798c5e: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798c63: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798c67: add esp, 0x40
        R.push(0x1); // 798c6a: push 1
        R.push((R.edx >>> 0)); // 798c6c: push edx
        R.push(0x1); // 798c6d: push 1
        R.push((R.ebp >>> 0)); // 798c6f: push ebp
        R.push((R.ebx >>> 0)); // 798c70: push ebx
        R.push(0xa); // 798c71: push 0xa
        R.push(0xf); // 798c73: push 0xf
        R.push((R.ebp >>> 0)); // 798c75: push ebp
        R.push((R.esi >>> 0)); // 798c76: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798c77: call 0x68a160
        R.push((R.ebx >>> 0)); // 798c7c: push ebx
        R.push(0xffffffff); // 798c7d: push -1
        R.push(0xffffffff); // 798c7f: push -1
        R.push(0xffffffff); // 798c81: push -1
        R.push(0x1); // 798c83: push 1
        R.push((R.ebp >>> 0)); // 798c85: push ebp
        R.push((R.esi >>> 0)); // 798c86: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798c87: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 798c8c: mov al, byte ptr [esp + 0x254]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798c93: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 798c96: cmp al, 0xff
        if (R.zf) { pc = 0x798ce0; continue; } // 798c98: je 0x798ce0
        pc = 0x798c9a; continue;
      case 0x798c9a:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 798c9a: cmp al, bl
        if (!R.zf) { pc = 0x7992ee; continue; } // 798c9c: jne 0x7992ee
        pc = 0x798ca2; continue;
      case 0x798ca2:
        R.push(0x40); // 798ca2: push 0x40
        R.push(0x3); // 798ca4: push 3
        R.push((R.ebp >>> 0)); // 798ca6: push ebp
        R.push(0x4); // 798ca7: push 4
        R.push((R.ebx >>> 0)); // 798ca9: push ebx
        R.push((R.ebx >>> 0)); // 798caa: push ebx
        R.push((R.esi >>> 0)); // 798cab: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 798cac: call 0x68a1c0
        R.push(0x4); // 798cb1: push 4
        R.push(0x3); // 798cb3: push 3
        R.push((R.ebp >>> 0)); // 798cb5: push ebp
        R.push((R.ebx >>> 0)); // 798cb6: push ebx
        R.push((R.ebx >>> 0)); // 798cb7: push ebx
        R.push(0x1); // 798cb8: push 1
        R.push((R.esi >>> 0)); // 798cba: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 798cbb: call 0x68a1c0
        R.push(0x40); // 798cc0: push 0x40
        R.push(0x3); // 798cc2: push 3
        R.push((R.ebp >>> 0)); // 798cc4: push ebp
        R.push((R.ebp >>> 0)); // 798cc5: push ebp
        R.push((R.ebx >>> 0)); // 798cc6: push ebx
        R.push((R.ebp >>> 0)); // 798cc7: push ebp
        R.push((R.esi >>> 0)); // 798cc8: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 798cc9: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 798cce: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 798cd1: mov eax, esi
        R.edi = (R.pop()) | 0; // 798cd3: pop edi
        R.esi = (R.pop()) | 0; // 798cd4: pop esi
        R.ebp = (R.pop()) | 0; // 798cd5: pop ebp
        R.ebx = (R.pop()) | 0; // 798cd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 798cd7: add esp, 0x200
        return R.ret(4); // 798cdd: ret 0x10
      case 0x798ce0:
        R.push(0x4); // 798ce0: push 4
        R.push(0x3); // 798ce2: push 3
        R.push(0x1); // 798ce4: push 1
        R.push(0x4); // 798ce6: push 4
        R.push((R.ebx >>> 0)); // 798ce8: push ebx
        R.push((R.ebx >>> 0)); // 798ce9: push ebx
        R.push((R.esi >>> 0)); // 798cea: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 798ceb: call 0x68a1c0
        R.push(0x40); // 798cf0: push 0x40
        R.push(0x3); // 798cf2: push 3
        R.push(0x1); // 798cf4: push 1
        R.push((R.ebx >>> 0)); // 798cf6: push ebx
        R.push((R.ebx >>> 0)); // 798cf7: push ebx
        R.push(0x1); // 798cf8: push 1
        R.push((R.esi >>> 0)); // 798cfa: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 798cfb: call 0x68a1c0
        R.push(0x4); // 798d00: push 4
        R.push(0x3); // 798d02: push 3
        R.push(0x1); // 798d04: push 1
        R.push((R.ebp >>> 0)); // 798d06: push ebp
        R.push((R.ebx >>> 0)); // 798d07: push ebx
        R.push((R.ebp >>> 0)); // 798d08: push ebp
        R.push((R.esi >>> 0)); // 798d09: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 798d0a: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 798d0f: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 798d12: mov eax, esi
        R.edi = (R.pop()) | 0; // 798d14: pop edi
        R.esi = (R.pop()) | 0; // 798d15: pop esi
        R.ebp = (R.pop()) | 0; // 798d16: pop ebp
        R.ebx = (R.pop()) | 0; // 798d17: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 798d18: add esp, 0x200
        return R.ret(4); // 798d1e: ret 0x10
      case 0x798d21:
        if (!R.zf) { pc = 0x799113; continue; } // 798d21: jne 0x799113
        pc = 0x798d27; continue;
      case 0x798d27:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 798d27: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 798d2e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 798d30: cmp eax, ebx
        if (R.zf) { pc = 0x798d36; continue; } // 798d32: je 0x798d36
        pc = 0x798d34; continue;
      case 0x798d34:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 798d34: mov dword ptr [eax], ebx
        pc = 0x798d36; continue;
      case 0x798d36:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 798d36: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 798d3d: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x138); // 798d44: push 0x138
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 798d49: mov word ptr [eax], 3
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798d4e: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 798d51: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 798d56: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 798d58: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 798d5b: cmp esi, ebx
        if (!R.zf) { pc = 0x798d92; continue; } // 798d5d: jne 0x798d92
        pc = 0x798d5f; continue;
      case 0x798d5f:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 798d5f: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 798d66: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 798d6a: push edx
        R.push((R.eax >>> 0)); // 798d6b: push eax
        R.push((R.ebx >>> 0)); // 798d6c: push ebx
        R.push((R.ebx >>> 0)); // 798d6d: push ebx
        R.push(0xa6a0ec); // 798d6e: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 798d73: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 798d78: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 798d7b: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 798d82: lea edx, [esp + 0x10]
        R.push(0xcc); // 798d86: push 0xcc
        R.push((R.ecx >>> 0)); // 798d8b: push ecx
        R.push((R.edx >>> 0)); // 798d8c: push edx
        pc = 0x7990e5; continue; // 798d8d: jmp 0x7990e5
      case 0x798d92:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798d92: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 798d96: push eax
        R.push(0x3); // 798d97: push 3
        R.push((R.ebx >>> 0)); // 798d99: push ebx
        R.push(0xa); // 798d9a: push 0xa
        R.push(0x10); // 798d9c: push 0x10
        R.push((R.ebx >>> 0)); // 798d9e: push ebx
        R.push((R.esi >>> 0)); // 798d9f: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 798da0: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798da5: movsx ecx, word ptr [edi + 0x40]
        R.push(0x1); // 798da9: push 1
        R.push((R.ecx >>> 0)); // 798dab: push ecx
        R.push(0x1); // 798dac: push 1
        R.push(0x4); // 798dae: push 4
        R.push((R.ebx >>> 0)); // 798db0: push ebx
        R.push(0xa); // 798db1: push 0xa
        R.push(0x11); // 798db3: push 0x11
        R.push((R.ebx >>> 0)); // 798db5: push ebx
        R.push((R.esi >>> 0)); // 798db6: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 798db7: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798dbc: add esp, 0x40
        R.push(0x40); // 798dbf: push 0x40
        R.push(0x3); // 798dc1: push 3
        R.push((R.ebp >>> 0)); // 798dc3: push ebp
        R.push(0x4); // 798dc4: push 4
        R.push((R.ebx >>> 0)); // 798dc6: push ebx
        R.push((R.ebx >>> 0)); // 798dc7: push ebx
        R.push((R.esi >>> 0)); // 798dc8: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 798dc9: call 0x521f10
        R.push(0x4); // 798dce: push 4
        R.push(0x3); // 798dd0: push 3
        R.push(0x1); // 798dd2: push 1
        R.push(0x4); // 798dd4: push 4
        R.push(0x1); // 798dd6: push 1
        R.push((R.ebx >>> 0)); // 798dd8: push ebx
        R.push((R.esi >>> 0)); // 798dd9: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 798dda: call 0x521f10
        R.push((R.ebx >>> 0)); // 798ddf: push ebx
        R.push(0xffffffff); // 798de0: push -1
        R.push(0xffffffff); // 798de2: push -1
        R.push(0xffffffff); // 798de4: push -1
        R.push((R.ebp >>> 0)); // 798de6: push ebp
        R.push((R.ebx >>> 0)); // 798de7: push ebx
        R.push((R.esi >>> 0)); // 798de8: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 798de9: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 798dee: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798df4: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798df8: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x303); // 798dfc: mov word ptr [esi + 0xd], 0x303
        R.eax = (0x4) | 0; // 798e02: mov eax, 4
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 798e07: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 798e0b: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 798e0f: mov word ptr [esi + 0x1a], bp
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 798e13: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e17: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e1b: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 798e1f: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 798e22: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 798e26: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 798e29: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 798e2c: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 798e2f: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 798e32: add esp, 0x54
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798e35: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 798e39: push edx
        R.push(0x5); // 798e3a: push 5
        R.push((R.ebx >>> 0)); // 798e3c: push ebx
        R.push(0xa); // 798e3d: push 0xa
        R.push(0x12); // 798e3f: push 0x12
        R.push(0x1); // 798e41: push 1
        R.push((R.esi >>> 0)); // 798e43: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 798e44: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798e49: movsx eax, word ptr [edi + 0x40]
        R.push(0x4); // 798e4d: push 4
        R.push((R.eax >>> 0)); // 798e4f: push eax
        R.push((R.ebp >>> 0)); // 798e50: push ebp
        R.push(0x6); // 798e51: push 6
        R.push((R.ebx >>> 0)); // 798e53: push ebx
        R.push(0xa); // 798e54: push 0xa
        R.push(0x13); // 798e56: push 0x13
        R.push(0x1); // 798e58: push 1
        R.push((R.esi >>> 0)); // 798e5a: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 798e5b: call 0x521eb0
        R.eax = (0x1) | 0; // 798e60: mov eax, 1
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 798e65: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 798e6b: mov word ptr [esi + 0x71], ax
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e6f: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 798e73: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 798e79: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 798e7d: mov word ptr [esi + 0x80], bp
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 798e84: mov word ptr [esi + 0x82], ax
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e8b: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e92: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 798e96: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 798e9d: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 798ea3: mov byte ptr [esi + 0x89], al
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 798ea9: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 798eaf: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 798eb5: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 798ebb: mov dword ptr [esi + 0xcc], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798ec1: add esp, 0x40
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798ec4: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 798ec8: push ecx
        R.push(0x5); // 798ec9: push 5
        R.push((R.ebx >>> 0)); // 798ecb: push ebx
        R.push(0xa); // 798ecc: push 0xa
        R.push(0x12); // 798ece: push 0x12
        R.push((R.ebp >>> 0)); // 798ed0: push ebp
        R.push((R.esi >>> 0)); // 798ed1: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 798ed2: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 798ed7: movsx edx, word ptr [edi + 0x40]
        R.push(0x40); // 798edb: push 0x40
        R.push((R.edx >>> 0)); // 798edd: push edx
        R.push(0x1); // 798ede: push 1
        R.push(0x6); // 798ee0: push 6
        R.push((R.ebx >>> 0)); // 798ee2: push ebx
        R.push(0xa); // 798ee3: push 0xa
        R.push(0x13); // 798ee5: push 0x13
        pc = 0x799273; continue; // 798ee7: jmp 0x799273
      case 0x798eec:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 798eec: cmp cl, 1
        if (!R.cL) { pc = 0x799079; continue; } // 798eef: jge 0x799079
        pc = 0x798ef5; continue;
      case 0x798ef5:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 798ef5: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 798efc: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 798efe: cmp eax, ebx
        if (R.zf) { pc = 0x798f08; continue; } // 798f00: je 0x798f08
        pc = 0x798f02; continue;
      case 0x798f02:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 798f02: mov dword ptr [eax], 1
        pc = 0x798f08; continue;
      case 0x798f08:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 798f08: mov eax, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 798f0f: mov edx, dword ptr [esp + 0x21c]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 798f16: movsx cx, cl
        R.ecx = (R.add((R.ecx >>> 0), 0x3e9, 32)) | 0; // 798f1a: add ecx, 0x3e9
        R.m.w16(((R.eax) | 0) >>> 0, 0x3); // 798f20: mov word ptr [eax], 3
        R.push(0xc3); // 798f25: push 0xc3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 798f2a: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 798f2d: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 798f32: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 798f34: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 798f37: cmp esi, ebx
        if (!R.zf) { pc = 0x798f6d; continue; } // 798f39: jne 0x798f6d
        pc = 0x798f3b; continue;
      case 0x798f3b:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 798f3b: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 798f42: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 798f46: push eax
        R.push((R.ecx >>> 0)); // 798f47: push ecx
        R.push((R.ebx >>> 0)); // 798f48: push ebx
        R.push((R.ebx >>> 0)); // 798f49: push ebx
        R.push(0xa6a0ec); // 798f4a: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 798f4f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 798f54: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 798f57: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 798f5e: lea eax, [esp + 0x10]
        R.push(0x11f); // 798f62: push 0x11f
        R.push((R.edx >>> 0)); // 798f67: push edx
        pc = 0x7990e4; continue; // 798f68: jmp 0x7990e4
      case 0x798f6d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798f6d: mov cx, word ptr [edi + 0x40]
        R.push(0x1); // 798f71: push 1
        R.push((R.ecx >>> 0)); // 798f73: push ecx
        R.push(0x1); // 798f74: push 1
        R.push((R.ebx >>> 0)); // 798f76: push ebx
        R.push((R.ebx >>> 0)); // 798f77: push ebx
        R.push(0x5); // 798f78: push 5
        R.push(0x13); // 798f7a: push 0x13
        R.push((R.ebx >>> 0)); // 798f7c: push ebx
        R.push((R.esi >>> 0)); // 798f7d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798f7e: call 0x68a160
        R.push((R.ebx >>> 0)); // 798f83: push ebx
        R.push(0xffffffff); // 798f84: push -1
        R.push(0xffffffff); // 798f86: push -1
        R.push(0xffffffff); // 798f88: push -1
        R.push(0x1); // 798f8a: push 1
        R.push((R.ebx >>> 0)); // 798f8c: push ebx
        R.push((R.esi >>> 0)); // 798f8d: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798f8e: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798f93: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798f97: add esp, 0x40
        R.push(0x1); // 798f9a: push 1
        R.push((R.edx >>> 0)); // 798f9c: push edx
        R.push(0x1); // 798f9d: push 1
        R.push((R.ebp >>> 0)); // 798f9f: push ebp
        R.push((R.ebx >>> 0)); // 798fa0: push ebx
        R.push(0x5); // 798fa1: push 5
        R.push(0x15); // 798fa3: push 0x15
        R.push(0x1); // 798fa5: push 1
        R.push((R.esi >>> 0)); // 798fa7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798fa8: call 0x68a160
        R.push((R.ebx >>> 0)); // 798fad: push ebx
        R.push(0xffffffff); // 798fae: push -1
        R.push(0xffffffff); // 798fb0: push -1
        R.push(0xffffffff); // 798fb2: push -1
        R.push(0x1); // 798fb4: push 1
        R.push(0x1); // 798fb6: push 1
        R.push((R.esi >>> 0)); // 798fb8: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798fb9: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 798fbe: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798fc2: add esp, 0x40
        R.push(0x1); // 798fc5: push 1
        R.push((R.eax >>> 0)); // 798fc7: push eax
        R.push(0x1); // 798fc8: push 1
        R.push(0x4); // 798fca: push 4
        R.push((R.ebx >>> 0)); // 798fcc: push ebx
        R.push(0x5); // 798fcd: push 5
        R.push(0x17); // 798fcf: push 0x17
        R.push((R.ebp >>> 0)); // 798fd1: push ebp
        R.push((R.esi >>> 0)); // 798fd2: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 798fd3: call 0x68a160
        R.push((R.ebx >>> 0)); // 798fd8: push ebx
        R.push(0xffffffff); // 798fd9: push -1
        R.push(0xffffffff); // 798fdb: push -1
        R.push(0xffffffff); // 798fdd: push -1
        R.push(0x1); // 798fdf: push 1
        R.push((R.ebp >>> 0)); // 798fe1: push ebp
        R.push((R.esi >>> 0)); // 798fe2: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 798fe3: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x254) | 0) >>> 0)) & 0xff) << 0)) | 0; // 798fe8: mov al, byte ptr [esp + 0x254]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 798fef: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 798ff2: cmp al, 0xff
        if (R.zf) { pc = 0x799038; continue; } // 798ff4: je 0x799038
        pc = 0x798ff6; continue;
      case 0x798ff6:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 798ff6: cmp al, bl
        if (!R.zf) { pc = 0x79906a; continue; } // 798ff8: jne 0x79906a
        pc = 0x798ffa; continue;
      case 0x798ffa:
        R.push(0x40); // 798ffa: push 0x40
        R.push(0x3); // 798ffc: push 3
        R.push((R.ebp >>> 0)); // 798ffe: push ebp
        R.push((R.ebx >>> 0)); // 798fff: push ebx
        R.push((R.ebx >>> 0)); // 799000: push ebx
        R.push((R.ebx >>> 0)); // 799001: push ebx
        R.push((R.esi >>> 0)); // 799002: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 799003: call 0x68a1c0
        R.push(0x4); // 799008: push 4
        R.push(0x3); // 79900a: push 3
        R.push((R.ebp >>> 0)); // 79900c: push ebp
        R.push((R.ebp >>> 0)); // 79900d: push ebp
        R.push((R.ebx >>> 0)); // 79900e: push ebx
        R.push(0x1); // 79900f: push 1
        R.push((R.esi >>> 0)); // 799011: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 799012: call 0x68a1c0
        R.push(0x40); // 799017: push 0x40
        R.push(0x3); // 799019: push 3
        R.push((R.ebp >>> 0)); // 79901b: push ebp
        R.push(0x4); // 79901c: push 4
        R.push((R.ebx >>> 0)); // 79901e: push ebx
        R.push((R.ebp >>> 0)); // 79901f: push ebp
        R.push((R.esi >>> 0)); // 799020: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 799021: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 799026: add esp, 0x54
        R.eax = ((R.esi >>> 0)) | 0; // 799029: mov eax, esi
        R.edi = (R.pop()) | 0; // 79902b: pop edi
        R.esi = (R.pop()) | 0; // 79902c: pop esi
        R.ebp = (R.pop()) | 0; // 79902d: pop ebp
        R.ebx = (R.pop()) | 0; // 79902e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79902f: add esp, 0x200
        return R.ret(4); // 799035: ret 0x10
      case 0x799038:
        R.push(0x4); // 799038: push 4
        R.push(0x3); // 79903a: push 3
        R.push(0x1); // 79903c: push 1
        R.push((R.ebx >>> 0)); // 79903e: push ebx
        R.push((R.ebx >>> 0)); // 79903f: push ebx
        R.push((R.ebx >>> 0)); // 799040: push ebx
        R.push((R.esi >>> 0)); // 799041: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 799042: call 0x68a1c0
        R.push(0x40); // 799047: push 0x40
        R.push(0x3); // 799049: push 3
        R.push(0x1); // 79904b: push 1
        R.push((R.ebp >>> 0)); // 79904d: push ebp
        R.push((R.ebx >>> 0)); // 79904e: push ebx
        R.push(0x1); // 79904f: push 1
        R.push((R.esi >>> 0)); // 799051: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 799052: call 0x68a1c0
        R.push(0x4); // 799057: push 4
        R.push(0x3); // 799059: push 3
        R.push(0x1); // 79905b: push 1
        R.push(0x4); // 79905d: push 4
        R.push((R.ebx >>> 0)); // 79905f: push ebx
        R.push((R.ebp >>> 0)); // 799060: push ebp
        R.push((R.esi >>> 0)); // 799061: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 799062: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 799067: add esp, 0x54
        pc = 0x79906a; continue;
      case 0x79906a:
        R.eax = ((R.esi >>> 0)) | 0; // 79906a: mov eax, esi
        R.edi = (R.pop()) | 0; // 79906c: pop edi
        R.esi = (R.pop()) | 0; // 79906d: pop esi
        R.ebp = (R.pop()) | 0; // 79906e: pop ebp
        R.ebx = (R.pop()) | 0; // 79906f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 799070: add esp, 0x200
        return R.ret(4); // 799076: ret 0x10
      case 0x799079:
        if (!R.zf) { pc = 0x799113; continue; } // 799079: jne 0x799113
        pc = 0x79907f; continue;
      case 0x79907f:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 79907f: mov eax, dword ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 799086: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 799088: cmp eax, ebx
        if (R.zf) { pc = 0x79908e; continue; } // 79908a: je 0x79908e
        pc = 0x79908c; continue;
      case 0x79908c:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 79908c: mov dword ptr [eax], ebx
        pc = 0x79908e; continue;
      case 0x79908e:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 79908e: mov ecx, dword ptr [esp + 0x218]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 799095: mov edx, dword ptr [esp + 0x21c]
        R.push(0x138); // 79909c: push 0x138
        R.m.w16(((R.ecx) | 0) >>> 0, 0x3); // 7990a1: mov word ptr [ecx], 3
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7990a6: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7990a9: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 7990ae: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7990b0: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7990b3: cmp esi, ebx
        if (!R.zf) { pc = 0x799122; continue; } // 7990b5: jne 0x799122
        pc = 0x7990b7; continue;
      case 0x7990b7:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7990b7: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7990be: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7990c2: push eax
        R.push((R.ecx >>> 0)); // 7990c3: push ecx
        R.push((R.ebx >>> 0)); // 7990c4: push ebx
        R.push((R.ebx >>> 0)); // 7990c5: push ebx
        R.push(0xa6a0ec); // 7990c6: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7990cb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7990d0: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7990d3: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7990da: lea eax, [esp + 0x10]
        R.push(0x14b); // 7990de: push 0x14b
        R.push((R.edx >>> 0)); // 7990e3: push edx
        pc = 0x7990e4; continue;
      case 0x7990e4:
        R.push((R.eax >>> 0)); // 7990e4: push eax
        pc = 0x7990e5; continue;
      case 0x7990e5:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7990e5: call 0x90d130
        R.push((R.eax >>> 0)); // 7990ea: push eax
        R.push(0x9870e8); // 7990eb: push 0x9870e8
        R.push(0xae24d0); // 7990f0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7990f5: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7990fa: push ebx
        R.push(0xae24d0); // 7990fb: push 0xae24d0
        R.push(0x9870e0); // 799100: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 799105: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79910a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79910d: mov dword ptr [0xb67a34], ebx
        pc = 0x799113; continue;
      case 0x799113:
        R.edi = (R.pop()) | 0; // 799113: pop edi
        R.esi = (R.pop()) | 0; // 799114: pop esi
        R.ebp = (R.pop()) | 0; // 799115: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799116: xor eax, eax
        R.ebx = (R.pop()) | 0; // 799118: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 799119: add esp, 0x200
        return R.ret(4); // 79911f: ret 0x10
      case 0x799122:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 799122: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 799126: push ecx
        R.push(0x5); // 799127: push 5
        R.push((R.ebx >>> 0)); // 799129: push ebx
        R.push(0x5); // 79912a: push 5
        R.push(0x18); // 79912c: push 0x18
        R.push((R.ebx >>> 0)); // 79912e: push ebx
        R.push((R.esi >>> 0)); // 79912f: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 799130: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 799135: movsx edx, word ptr [edi + 0x40]
        R.push(0x1); // 799139: push 1
        R.push((R.edx >>> 0)); // 79913b: push edx
        R.push(0x1); // 79913c: push 1
        R.push(0x6); // 79913e: push 6
        R.push((R.ebx >>> 0)); // 799140: push ebx
        R.push(0x5); // 799141: push 5
        R.push(0x19); // 799143: push 0x19
        R.push((R.ebx >>> 0)); // 799145: push ebx
        R.push((R.esi >>> 0)); // 799146: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 799147: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79914c: add esp, 0x40
        R.push(0x40); // 79914f: push 0x40
        R.push(0x3); // 799151: push 3
        R.push((R.ebp >>> 0)); // 799153: push ebp
        R.push(0x6); // 799154: push 6
        R.push((R.ebx >>> 0)); // 799156: push ebx
        R.push((R.ebx >>> 0)); // 799157: push ebx
        R.push((R.esi >>> 0)); // 799158: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 799159: call 0x521f10
        R.push(0x4); // 79915e: push 4
        R.push(0x3); // 799160: push 3
        R.push(0x1); // 799162: push 1
        R.push(0x6); // 799164: push 6
        R.push(0x1); // 799166: push 1
        R.push((R.ebx >>> 0)); // 799168: push ebx
        R.push((R.esi >>> 0)); // 799169: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 79916a: call 0x521f10
        R.push((R.ebx >>> 0)); // 79916f: push ebx
        R.push(0xffffffff); // 799170: push -1
        R.push(0xffffffff); // 799172: push -1
        R.push(0xffffffff); // 799174: push -1
        R.push((R.ebp >>> 0)); // 799176: push ebp
        R.push((R.ebx >>> 0)); // 799177: push ebx
        R.push((R.esi >>> 0)); // 799178: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 799179: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x82); // 79917e: mov word ptr [esi + 7], 0x82
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799184: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799188: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x303); // 79918c: mov word ptr [esi + 0xd], 0x303
        R.eax = (0x4) | 0; // 799192: mov eax, 4
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 799197: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79919b: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 79919f: mov word ptr [esi + 0x1a], bp
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7991a3: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7991a7: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7991ab: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7991af: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 7991b2: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7991b6: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 7991b9: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 7991bc: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 7991bf: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 7991c2: add esp, 0x54
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 7991c5: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 7991c9: push eax
        R.push((R.ebx >>> 0)); // 7991ca: push ebx
        R.push((R.ebx >>> 0)); // 7991cb: push ebx
        R.push(0x5); // 7991cc: push 5
        R.push(0x1a); // 7991ce: push 0x1a
        R.push(0x1); // 7991d0: push 1
        R.push((R.esi >>> 0)); // 7991d2: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 7991d3: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 7991d8: movsx ecx, word ptr [edi + 0x40]
        R.push(0x4); // 7991dc: push 4
        R.push((R.ecx >>> 0)); // 7991de: push ecx
        R.push((R.ebp >>> 0)); // 7991df: push ebp
        R.push((R.ebp >>> 0)); // 7991e0: push ebp
        R.push((R.ebx >>> 0)); // 7991e1: push ebx
        R.push(0x5); // 7991e2: push 5
        R.push(0x1c); // 7991e4: push 0x1c
        R.push(0x1); // 7991e6: push 1
        R.push((R.esi >>> 0)); // 7991e8: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 7991e9: call 0x521eb0
        R.eax = (0x1) | 0; // 7991ee: mov eax, 1
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x96); // 7991f3: mov word ptr [esi + 0x6f], 0x96
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7991f9: mov word ptr [esi + 0x71], ax
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7991fd: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x3); // 799201: mov word ptr [esi + 0x75], 3
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0xa); // 799207: mov byte ptr [esi + 0x7f], 0xa
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 79920b: mov word ptr [esi + 0x80], bp
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 799212: mov word ptr [esi + 0x82], ax
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799219: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799220: mov word ptr [esi + 0x77], bx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 799224: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 79922b: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 799231: mov byte ptr [esi + 0x89], al
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 799237: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 79923d: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 799243: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 799249: mov dword ptr [esi + 0xcc], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 79924f: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 799252: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 799256: push edx
        R.push((R.ebx >>> 0)); // 799257: push ebx
        R.push((R.ebx >>> 0)); // 799258: push ebx
        R.push(0x5); // 799259: push 5
        R.push(0x1a); // 79925b: push 0x1a
        R.push((R.ebp >>> 0)); // 79925d: push ebp
        R.push((R.esi >>> 0)); // 79925e: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 79925f: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 799264: movsx eax, word ptr [edi + 0x40]
        R.push(0x40); // 799268: push 0x40
        R.push((R.eax >>> 0)); // 79926a: push eax
        R.push(0x1); // 79926b: push 1
        R.push((R.ebp >>> 0)); // 79926d: push ebp
        R.push((R.ebx >>> 0)); // 79926e: push ebx
        R.push(0x5); // 79926f: push 5
        R.push(0x1c); // 799271: push 0x1c
        pc = 0x799273; continue;
      case 0x799273:
        R.push((R.ebp >>> 0)); // 799273: push ebp
        R.push((R.esi >>> 0)); // 799274: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 799275: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x8c); // 79927a: mov word ptr [esi + 0xd7], 0x8c
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 799283: mov word ptr [esi + 0xd9], bp
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79928a: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x3); // 799291: mov word ptr [esi + 0xdd], 3
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0xa); // 79929a: mov byte ptr [esi + 0xe7], 0xa
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 7992a1: mov word ptr [esi + 0xe8], bp
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 7992a8: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7992b1: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7992b8: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7992bf: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7992c6: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 7992cc: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7992d3: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 7992d9: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 7992df: mov dword ptr [esi + 0x130], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7992e5: add esp, 0x40
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 7992e8: mov dword ptr [esi + 0x134], ebx
        pc = 0x7992ee; continue;
      case 0x7992ee:
        R.eax = ((R.esi >>> 0)) | 0; // 7992ee: mov eax, esi
        R.edi = (R.pop()) | 0; // 7992f0: pop edi
        R.esi = (R.pop()) | 0; // 7992f1: pop esi
        R.ebp = (R.pop()) | 0; // 7992f2: pop ebp
        R.ebx = (R.pop()) | 0; // 7992f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7992f4: add esp, 0x200
        return R.ret(4); // 7992fa: ret 0x10
      default: throw new Error(`f_798b60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
