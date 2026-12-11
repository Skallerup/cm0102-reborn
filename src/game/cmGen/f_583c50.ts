// 0x583c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 521e60=14, 521eb0=9, 521f10=7, 549f70=4tc, 54c8e0=2tc, 5e8290=9, 68a160=18, 68a1c0=7, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_583c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x583c50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x583c50:
        R.eax = (0) | 0; // 583c50: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 583c56: push -1
        R.push(0x958ac6); // 583c58: push 0x958ac6
        R.push((R.eax >>> 0)); // 583c5d: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583c5e: mov al, byte ptr [esp + 0x10]
        /* fs */ // 583c62: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x418, 32)) | 0; // 583c69: sub esp, 0x418
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 583c6f: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 583c71: push ebx
        R.push((R.ebp >>> 0)); // 583c72: push ebp
        R.push((R.esi >>> 0)); // 583c73: push esi
        R.push((R.edi >>> 0)); // 583c74: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 583c75: mov edi, ecx
        if (!R.zf) { pc = 0x583ea6; continue; } // 583c77: jne 0x583ea6
        pc = 0x583c7d; continue;
      case 0x583c7d:
        R.eax = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 583c7d: mov eax, dword ptr [esp + 0x444]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 583c84: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 583c86: cmp eax, ebx
        if (R.zf) { pc = 0x583c8c; continue; } // 583c88: je 0x583c8c
        pc = 0x583c8a; continue;
      case 0x583c8a:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 583c8a: mov dword ptr [eax], ebx
        pc = 0x583c8c; continue;
      case 0x583c8c:
        R.eax = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 583c8c: mov eax, dword ptr [esp + 0x43c]
        R.ecx = (R.m.u32(((R.esp + 0x440) | 0) >>> 0)) | 0; // 583c93: mov ecx, dword ptr [esp + 0x440]
        R.ebp = (0x3) | 0; // 583c9a: mov ebp, 3
        R.push(0x138); // 583c9f: push 0x138
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 583ca4: mov word ptr [eax], bp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 583ca7: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 583caa: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 583caf: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583cb1: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 583cb4: cmp esi, ebx
        if (!R.zf) { pc = 0x583cea; continue; } // 583cb6: jne 0x583cea
        pc = 0x583cb8; continue;
      case 0x583cb8:
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 583cb8: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 583cbc: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 583cc3: push edx
        R.push((R.eax >>> 0)); // 583cc4: push eax
        R.push((R.ebx >>> 0)); // 583cc5: push ebx
        R.push((R.ebx >>> 0)); // 583cc6: push ebx
        R.push(0x9c4900); // 583cc7: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 583ccc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 583cd1: add esp, 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 583cd4: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 583cd8: lea edx, [esp + 0x128]
        R.push(0x12c); // 583cdf: push 0x12c
        R.push((R.ecx >>> 0)); // 583ce4: push ecx
        pc = 0x5842f8; continue; // 583ce5: jmp 0x5842f8
      case 0x583cea:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583cea: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 583cee: push eax
        R.push(0x2); // 583cef: push 2
        R.push((R.ebx >>> 0)); // 583cf1: push ebx
        R.push(0x5); // 583cf2: push 5
        R.push(0x1c); // 583cf4: push 0x1c
        R.push((R.ebx >>> 0)); // 583cf6: push ebx
        R.push((R.esi >>> 0)); // 583cf7: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 583cf8: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583cfd: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583d01: push ebx
        R.push((R.ecx >>> 0)); // 583d02: push ecx
        R.push(0x2); // 583d03: push 2
        R.push(0x2); // 583d05: push 2
        R.push((R.ebx >>> 0)); // 583d07: push ebx
        R.push(0x6); // 583d08: push 6
        R.push(0xc); // 583d0a: push 0xc
        R.push((R.ebx >>> 0)); // 583d0c: push ebx
        R.push((R.esi >>> 0)); // 583d0d: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 583d0e: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xfa); // 583d13: mov word ptr [esi + 7], 0xfa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 583d19: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, 0x4); // 583d1d: mov word ptr [esi + 0xb], 4
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 583d23: mov word ptr [esi + 0xd], bx
        R.eax = (0x12) | 0; // 583d27: mov eax, 0x12
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x8); // 583d2c: mov byte ptr [esi + 0x17], 8
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 583d30: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x9); // 583d34: mov word ptr [esi + 0x1a], 9
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 583d3a: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 583d3e: mov word ptr [esi + 0xf], bp
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 583d42: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 583d46: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 583d49: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x7); // 583d4d: mov byte ptr [esi + 0x22], 7
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 583d51: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 583d54: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 583d57: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 583d5a: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583d5d: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 583d61: push edx
        R.push(0x2); // 583d62: push 2
        R.push((R.ebx >>> 0)); // 583d64: push ebx
        R.push(0x5); // 583d65: push 5
        R.push(0x1c); // 583d67: push 0x1c
        R.push(0x1); // 583d69: push 1
        R.push((R.esi >>> 0)); // 583d6b: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 583d6c: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583d71: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583d75: push ebx
        R.push((R.eax >>> 0)); // 583d76: push eax
        R.push(0x2); // 583d77: push 2
        R.push(0x2); // 583d79: push 2
        R.push((R.ebx >>> 0)); // 583d7b: push ebx
        R.push(0x6); // 583d7c: push 6
        R.push(0x1a); // 583d7e: push 0x1a
        R.push(0x1); // 583d80: push 1
        R.push((R.esi >>> 0)); // 583d82: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 583d83: call 0x521eb0
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x104); // 583d88: mov word ptr [esi + 0x6f], 0x104
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 583d8e: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, 0x4); // 583d94: mov word ptr [esi + 0x73], 4
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, 0x400); // 583d9a: mov word ptr [esi + 0x75], 0x400
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x8); // 583da0: mov byte ptr [esi + 0x7f], 8
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x1c); // 583da4: mov word ptr [esi + 0x80], 0x1c
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0xe); // 583dad: mov word ptr [esi + 0x82], 0xe
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, 0x13); // 583db6: mov word ptr [esi + 0x84], 0x13
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 583dbf: mov word ptr [esi + 0x77], bp
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, 0x12); // 583dc3: mov word ptr [esi + 0x86], 0x12
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 583dcc: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x2); // 583dd2: mov byte ptr [esi + 0x89], 2
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, 0x7); // 583dd9: mov byte ptr [esi + 0x8a], 7
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 583de0: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 583de6: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 583dec: mov dword ptr [esi + 0xcc], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583df2: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 583df6: add esp, 0x40
        R.push((R.ecx >>> 0)); // 583df9: push ecx
        R.push(0x4); // 583dfa: push 4
        R.push((R.ebx >>> 0)); // 583dfc: push ebx
        R.push(0x6); // 583dfd: push 6
        R.push(0x15); // 583dff: push 0x15
        R.push(0x2); // 583e01: push 2
        R.push((R.esi >>> 0)); // 583e03: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 583e04: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583e09: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583e0d: push ebx
        R.push((R.edx >>> 0)); // 583e0e: push edx
        R.push(0x2); // 583e0f: push 2
        R.push(0x2); // 583e11: push 2
        R.push((R.ebx >>> 0)); // 583e13: push ebx
        R.push(0x7); // 583e14: push 7
        R.push(0x9); // 583e16: push 9
        R.push(0x2); // 583e18: push 2
        R.push((R.esi >>> 0)); // 583e1a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 583e1b: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 583e20: add esp, 0x40
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x10e); // 583e23: mov word ptr [esi + 0xd7], 0x10e
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 583e2c: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, 0x4); // 583e35: mov word ptr [esi + 0xdb], 4
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x400); // 583e3e: mov word ptr [esi + 0xdd], 0x400
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x8); // 583e47: mov byte ptr [esi + 0xe7], 8
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x20); // 583e4e: mov word ptr [esi + 0xe8], 0x20
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x10); // 583e57: mov word ptr [esi + 0xea], 0x10
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, 0x12); // 583e60: mov word ptr [esi + 0xec], 0x12
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 583e69: mov word ptr [esi + 0xdf], bp
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, 0x25); // 583e70: mov word ptr [esi + 0xee], 0x25
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 583e79: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x2); // 583e7f: mov byte ptr [esi + 0xf1], 2
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, 0xe); // 583e86: mov byte ptr [esi + 0xf2], 0xe
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 583e8d: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 583e93: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 583e99: mov dword ptr [esi + 0x134], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 583e9f: mov eax, esi
        pc = 0x584329; continue; // 583ea1: jmp 0x584329
      case 0x583ea6:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 583ea6: cmp al, 8
        if (!R.cL) { pc = 0x58406b; continue; } // 583ea8: jge 0x58406b
        pc = 0x583eae; continue;
      case 0x583eae:
        R.ecx = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 583eae: mov ecx, dword ptr [esp + 0x444]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 583eb5: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 583eb7: cmp ecx, ebx
        if (R.zf) { pc = 0x583ec1; continue; } // 583eb9: je 0x583ec1
        pc = 0x583ebb; continue;
      case 0x583ebb:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 583ebb: mov dword ptr [ecx], 1
        pc = 0x583ec1; continue;
      case 0x583ec1:
        R.ecx = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 583ec1: mov ecx, dword ptr [esp + 0x43c]
        R.push(0x186); // 583ec8: push 0x186
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 583ecd: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 583ed1: mov eax, dword ptr [esp + 0x444]
        R.edx = (R.add((R.edx >>> 0), 0x43d, 32)) | 0; // 583ed8: add edx, 0x43d
        R.m.w16(((R.ecx) | 0) >>> 0, 0x6); // 583ede: mov word ptr [ecx], 6
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 583ee3: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 583ee6: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 583eeb: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 583eed: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 583ef0: cmp esi, ebx
        if (!R.zf) { pc = 0x583f27; continue; } // 583ef2: jne 0x583f27
        pc = 0x583ef4; continue;
      case 0x583ef4:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 583ef4: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 583efb: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 583eff: push ecx
        R.push((R.edx >>> 0)); // 583f00: push edx
        R.push((R.ebx >>> 0)); // 583f01: push ebx
        R.push((R.ebx >>> 0)); // 583f02: push ebx
        R.push(0x9c4900); // 583f03: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 583f08: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 583f0d: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 583f10: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 583f17: lea ecx, [esp + 0x28]
        R.push(0x17a); // 583f1b: push 0x17a
        R.push((R.eax >>> 0)); // 583f20: push eax
        R.push((R.ecx >>> 0)); // 583f21: push ecx
        pc = 0x5842f9; continue; // 583f22: jmp 0x5842f9
      case 0x583f27:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583f27: mov al, byte ptr [esp + 0x438]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583f2e: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583f32: push ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 583f33: cmp al, 4
        R.push((R.edx >>> 0)); // 583f35: push edx
        R.push(0x2); // 583f36: push 2
        if (!R.cL) { pc = 0x583fbf; continue; } // 583f38: jge 0x583fbf
        pc = 0x583f3e; continue;
      case 0x583f3e:
        R.push(0x1); // 583f3e: push 1
        R.push((R.ebx >>> 0)); // 583f40: push ebx
        R.push(0x8); // 583f41: push 8
        R.push(0xc); // 583f43: push 0xc
        R.push((R.ebx >>> 0)); // 583f45: push ebx
        R.push((R.esi >>> 0)); // 583f46: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 583f47: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583f4c: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583f50: push ebx
        R.push((R.eax >>> 0)); // 583f51: push eax
        R.push(0x2); // 583f52: push 2
        R.push(0x2); // 583f54: push 2
        R.push((R.ebx >>> 0)); // 583f56: push ebx
        R.push(0x8); // 583f57: push 8
        R.push(0x14); // 583f59: push 0x14
        R.push(0x1); // 583f5b: push 1
        R.push((R.esi >>> 0)); // 583f5d: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 583f5e: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583f63: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 583f67: add esp, 0x48
        R.push((R.ebx >>> 0)); // 583f6a: push ebx
        R.push((R.ecx >>> 0)); // 583f6b: push ecx
        R.push(0x2); // 583f6c: push 2
        R.push(0x2); // 583f6e: push 2
        R.push((R.ebx >>> 0)); // 583f70: push ebx
        R.push(0x8); // 583f71: push 8
        R.push(0x1b); // 583f73: push 0x1b
        R.push(0x2); // 583f75: push 2
        R.push((R.esi >>> 0)); // 583f77: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 583f78: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583f7d: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583f81: push ebx
        R.push((R.edx >>> 0)); // 583f82: push edx
        R.push(0x2); // 583f83: push 2
        R.push(0x1); // 583f85: push 1
        R.push((R.ebx >>> 0)); // 583f87: push ebx
        R.push(0x9); // 583f88: push 9
        R.push(0x11); // 583f8a: push 0x11
        R.push(0x3); // 583f8c: push 3
        R.push((R.esi >>> 0)); // 583f8e: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 583f8f: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583f94: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 583f98: add esp, 0x48
        R.push((R.ebx >>> 0)); // 583f9b: push ebx
        R.push((R.eax >>> 0)); // 583f9c: push eax
        R.push(0x2); // 583f9d: push 2
        R.push(0x2); // 583f9f: push 2
        R.push((R.ebx >>> 0)); // 583fa1: push ebx
        R.push(0x9); // 583fa2: push 9
        R.push(0x19); // 583fa4: push 0x19
        R.push(0x4); // 583fa6: push 4
        R.push((R.esi >>> 0)); // 583fa8: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 583fa9: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583fae: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583fb2: push ebx
        R.push((R.ecx >>> 0)); // 583fb3: push ecx
        R.push(0x2); // 583fb4: push 2
        R.push(0x1); // 583fb6: push 1
        R.push((R.ebx >>> 0)); // 583fb8: push ebx
        R.push(0xa); // 583fb9: push 0xa
        R.push(0x7); // 583fbb: push 7
        pc = 0x58403e; continue; // 583fbd: jmp 0x58403e
      case 0x583fbf:
        R.push(0x2); // 583fbf: push 2
        R.push((R.ebx >>> 0)); // 583fc1: push ebx
        R.push(0x8); // 583fc2: push 8
        R.push(0xd); // 583fc4: push 0xd
        R.push((R.ebx >>> 0)); // 583fc6: push ebx
        R.push((R.esi >>> 0)); // 583fc7: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 583fc8: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583fcd: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 583fd1: push ebx
        R.push((R.eax >>> 0)); // 583fd2: push eax
        R.push(0x2); // 583fd3: push 2
        R.push(0x1); // 583fd5: push 1
        R.push((R.ebx >>> 0)); // 583fd7: push ebx
        R.push(0x8); // 583fd8: push 8
        R.push(0x13); // 583fda: push 0x13
        R.push(0x1); // 583fdc: push 1
        R.push((R.esi >>> 0)); // 583fde: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 583fdf: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583fe4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 583fe8: add esp, 0x48
        R.push((R.ebx >>> 0)); // 583feb: push ebx
        R.push((R.ecx >>> 0)); // 583fec: push ecx
        R.push(0x2); // 583fed: push 2
        R.push(0x1); // 583fef: push 1
        R.push((R.ebx >>> 0)); // 583ff1: push ebx
        R.push(0x8); // 583ff2: push 8
        R.push(0x1a); // 583ff4: push 0x1a
        R.push(0x2); // 583ff6: push 2
        R.push((R.esi >>> 0)); // 583ff8: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 583ff9: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583ffe: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 584002: push ebx
        R.push((R.edx >>> 0)); // 584003: push edx
        R.push(0x2); // 584004: push 2
        R.push(0x2); // 584006: push 2
        R.push((R.ebx >>> 0)); // 584008: push ebx
        R.push(0x9); // 584009: push 9
        R.push(0x12); // 58400b: push 0x12
        R.push(0x3); // 58400d: push 3
        R.push((R.esi >>> 0)); // 58400f: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 584010: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584015: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 584019: add esp, 0x48
        R.push((R.ebx >>> 0)); // 58401c: push ebx
        R.push((R.eax >>> 0)); // 58401d: push eax
        R.push(0x2); // 58401e: push 2
        R.push(0x1); // 584020: push 1
        R.push((R.ebx >>> 0)); // 584022: push ebx
        R.push(0x9); // 584023: push 9
        R.push(0x18); // 584025: push 0x18
        R.push(0x4); // 584027: push 4
        R.push((R.esi >>> 0)); // 584029: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 58402a: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58402f: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 584033: push ebx
        R.push((R.ecx >>> 0)); // 584034: push ecx
        R.push(0x2); // 584035: push 2
        R.push(0x2); // 584037: push 2
        R.push((R.ebx >>> 0)); // 584039: push ebx
        R.push(0xa); // 58403a: push 0xa
        R.push(0x8); // 58403c: push 8
        pc = 0x58403e; continue;
      case 0x58403e:
        R.push(0x5); // 58403e: push 5
        R.push((R.esi >>> 0)); // 584040: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 584041: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 584046: add esp, 0x48
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584049: xor edi, edi
        pc = 0x58404b; continue;
      case 0x58404b:
        R.push((R.ebx >>> 0)); // 58404b: push ebx
        R.push(0xffffffff); // 58404c: push -1
        R.push(0xffffffff); // 58404e: push -1
        R.push(0xffffffff); // 584050: push -1
        R.push((R.ebx >>> 0)); // 584052: push ebx
        R.push((R.edi >>> 0)); // 584053: push edi
        R.push((R.esi >>> 0)); // 584054: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 584055: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58405a: add esp, 0x1c
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 58405d: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x6, 16); // 58405e: cmp di, 6
        if (R.cL) { pc = 0x58404b; continue; } // 584062: jl 0x58404b
        pc = 0x584064; continue;
      case 0x584064:
        R.eax = ((R.esi >>> 0)) | 0; // 584064: mov eax, esi
        pc = 0x584329; continue; // 584066: jmp 0x584329
      case 0x58406b:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 58406b: cmp al, 0xc
        if (!R.cL) { pc = 0x584284; continue; } // 58406d: jge 0x584284
        pc = 0x584073; continue;
      case 0x584073:
        R.ecx = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 584073: mov ecx, dword ptr [esp + 0x444]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58407a: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 58407c: cmp ecx, ebx
        if (R.zf) { pc = 0x584086; continue; } // 58407e: je 0x584086
        pc = 0x584080; continue;
      case 0x584080:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 584080: mov dword ptr [ecx], 1
        pc = 0x584086; continue;
      case 0x584086:
        R.edx = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 584086: mov edx, dword ptr [esp + 0x43c]
        R.ecx = (R.m.u32(((R.esp + 0x440) | 0) >>> 0)) | 0; // 58408d: mov ecx, dword ptr [esp + 0x440]
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 584094: movsx ax, al
        R.eax = (R.add((R.eax >>> 0), 0x43d, 32)) | 0; // 584098: add eax, 0x43d
        R.m.w16(((R.edx) | 0) >>> 0, 0x6); // 58409d: mov word ptr [edx], 6
        R.push(0x186); // 5840a2: push 0x186
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5840a7: mov word ptr [ecx], ax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5840aa: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5840af: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5840b1: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5840b4: cmp esi, ebx
        if (!R.zf) { pc = 0x5840ea; continue; } // 5840b6: jne 0x5840ea
        pc = 0x5840b8; continue;
      case 0x5840b8:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5840b8: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5840bf: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5840c3: push edx
        R.push((R.eax >>> 0)); // 5840c4: push eax
        R.push((R.ebx >>> 0)); // 5840c5: push ebx
        R.push((R.ebx >>> 0)); // 5840c6: push ebx
        R.push(0x9c4900); // 5840c7: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5840cc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5840d1: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5840d4: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5840db: lea edx, [esp + 0x28]
        R.push(0x1aa); // 5840df: push 0x1aa
        R.push((R.ecx >>> 0)); // 5840e4: push ecx
        pc = 0x5842f8; continue; // 5840e5: jmp 0x5842f8
      case 0x5840ea:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5840ea: mov ax, word ptr [edi + 0x40]
        R.push(0x2); // 5840ee: push 2
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 5840f0: inc ax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5840f2: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 5840f6: push eax
        R.push(0x2); // 5840f7: push 2
        R.push(0x1); // 5840f9: push 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5840fb: call 0x549f70
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 584100: lea ecx, [esp + 0x18]
        R.push(0x1); // 584104: push 1
        R.push((R.ecx >>> 0)); // 584106: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 584107: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x438) | 0) >>> 0, (R.ebx >>> 0)); // 58410b: mov dword ptr [esp + 0x438], ebx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 584112: call 0x54c8e0
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 584117: lea edx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 58411b: push eax
        R.push((R.edx >>> 0)); // 58411c: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58411d: lea ecx, [esp + 0x18]
        R.m.w8(((R.esp + 0x438) | 0) >>> 0, 0x1); // 584121: mov byte ptr [esp + 0x438], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 584129: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 58412e: mov al, byte ptr [esp + 0x438]
        R.push((R.ebx >>> 0)); // 584135: push ebx
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 584136: cmp al, 0xa
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584138: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 58413c: push eax
        R.m.w8(((R.esp + 0x438) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58413d: mov byte ptr [esp + 0x438], bl
        R.push(0x2); // 584144: push 2
        if (!R.cL) { pc = 0x5841d4; continue; } // 584146: jge 0x5841d4
        pc = 0x58414c; continue;
      case 0x58414c:
        R.push(0x1); // 58414c: push 1
        R.push((R.ebx >>> 0)); // 58414e: push ebx
        R.push(0xa); // 58414f: push 0xa
        R.push(0x15); // 584151: push 0x15
        R.push((R.ebx >>> 0)); // 584153: push ebx
        R.push((R.esi >>> 0)); // 584154: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 584155: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58415a: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 58415e: push ebx
        R.push((R.ecx >>> 0)); // 58415f: push ecx
        R.push(0x2); // 584160: push 2
        R.push(0x2); // 584162: push 2
        R.push((R.ebx >>> 0)); // 584164: push ebx
        R.push(0xb); // 584165: push 0xb
        R.push(0x6); // 584167: push 6
        R.push(0x1); // 584169: push 1
        R.push((R.esi >>> 0)); // 58416b: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 58416c: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584171: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 584175: add esp, 0x48
        R.push((R.ebx >>> 0)); // 584178: push ebx
        R.push((R.edx >>> 0)); // 584179: push edx
        R.push(0x2); // 58417a: push 2
        R.push(0x2); // 58417c: push 2
        R.push(0x1); // 58417e: push 1
        R.push(0x1); // 584180: push 1
        R.push(0xe); // 584182: push 0xe
        R.push(0x2); // 584184: push 2
        R.push((R.esi >>> 0)); // 584186: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 584187: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58418c: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 584190: push ebx
        R.push((R.eax >>> 0)); // 584191: push eax
        R.push(0x2); // 584192: push 2
        R.push(0x1); // 584194: push 1
        R.push(0x1); // 584196: push 1
        R.push(0x1); // 584198: push 1
        R.push(0x14); // 58419a: push 0x14
        R.push(0x3); // 58419c: push 3
        R.push((R.esi >>> 0)); // 58419e: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 58419f: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5841a4: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5841a8: add esp, 0x48
        R.push((R.ebx >>> 0)); // 5841ab: push ebx
        R.push((R.ecx >>> 0)); // 5841ac: push ecx
        R.push(0x2); // 5841ad: push 2
        R.push(0x2); // 5841af: push 2
        R.push(0x1); // 5841b1: push 1
        R.push(0x2); // 5841b3: push 2
        R.push(0x7); // 5841b5: push 7
        R.push(0x4); // 5841b7: push 4
        R.push((R.esi >>> 0)); // 5841b9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5841ba: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5841bf: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5841c3: push ebx
        R.push((R.edx >>> 0)); // 5841c4: push edx
        R.push(0x2); // 5841c5: push 2
        R.push(0x1); // 5841c7: push 1
        R.push(0x1); // 5841c9: push 1
        R.push(0x2); // 5841cb: push 2
        R.push(0xd); // 5841cd: push 0xd
        pc = 0x584257; continue; // 5841cf: jmp 0x584257
      case 0x5841d4:
        R.push(0x2); // 5841d4: push 2
        R.push((R.ebx >>> 0)); // 5841d6: push ebx
        R.push(0xa); // 5841d7: push 0xa
        R.push(0x16); // 5841d9: push 0x16
        R.push((R.ebx >>> 0)); // 5841db: push ebx
        R.push((R.esi >>> 0)); // 5841dc: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 5841dd: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5841e2: mov cx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5841e6: push ebx
        R.push((R.ecx >>> 0)); // 5841e7: push ecx
        R.push(0x2); // 5841e8: push 2
        R.push(0x1); // 5841ea: push 1
        R.push((R.ebx >>> 0)); // 5841ec: push ebx
        R.push(0xb); // 5841ed: push 0xb
        R.push(0x5); // 5841ef: push 5
        R.push(0x1); // 5841f1: push 1
        R.push((R.esi >>> 0)); // 5841f3: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 5841f4: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5841f9: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5841fd: add esp, 0x48
        R.push((R.ebx >>> 0)); // 584200: push ebx
        R.push((R.edx >>> 0)); // 584201: push edx
        R.push(0x2); // 584202: push 2
        R.push(0x1); // 584204: push 1
        R.push(0x1); // 584206: push 1
        R.push(0x1); // 584208: push 1
        R.push(0xd); // 58420a: push 0xd
        R.push(0x2); // 58420c: push 2
        R.push((R.esi >>> 0)); // 58420e: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 58420f: call 0x68a160
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584214: mov ax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 584218: push ebx
        R.push((R.eax >>> 0)); // 584219: push eax
        R.push(0x2); // 58421a: push 2
        R.push(0x2); // 58421c: push 2
        R.push(0x1); // 58421e: push 1
        R.push(0x1); // 584220: push 1
        R.push(0x15); // 584222: push 0x15
        R.push(0x3); // 584224: push 3
        R.push((R.esi >>> 0)); // 584226: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 584227: call 0x68a160
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58422c: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 584230: add esp, 0x48
        R.push((R.ebx >>> 0)); // 584233: push ebx
        R.push((R.ecx >>> 0)); // 584234: push ecx
        R.push(0x2); // 584235: push 2
        R.push(0x1); // 584237: push 1
        R.push(0x1); // 584239: push 1
        R.push(0x2); // 58423b: push 2
        R.push(0x6); // 58423d: push 6
        R.push(0x4); // 58423f: push 4
        R.push((R.esi >>> 0)); // 584241: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 584242: call 0x68a160
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584247: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 58424b: push ebx
        R.push((R.edx >>> 0)); // 58424c: push edx
        R.push(0x2); // 58424d: push 2
        R.push(0x2); // 58424f: push 2
        R.push(0x1); // 584251: push 1
        R.push(0x2); // 584253: push 2
        R.push(0xe); // 584255: push 0xe
        pc = 0x584257; continue;
      case 0x584257:
        R.push(0x5); // 584257: push 5
        R.push((R.esi >>> 0)); // 584259: push esi
        R.call(0x68a160, { n: 18, thisEcx: false, calleeClean: false }); // 58425a: call 0x68a160
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 58425f: add esp, 0x48
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584262: xor edi, edi
        pc = 0x584264; continue;
      case 0x584264:
        R.push((R.ebx >>> 0)); // 584264: push ebx
        R.push(0xffffffff); // 584265: push -1
        R.push(0xffffffff); // 584267: push -1
        R.push(0xffffffff); // 584269: push -1
        R.push((R.ebx >>> 0)); // 58426b: push ebx
        R.push((R.edi >>> 0)); // 58426c: push edi
        R.push((R.esi >>> 0)); // 58426d: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 58426e: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 584273: add esp, 0x1c
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 584276: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), 0x6, 16); // 584277: cmp di, 6
        if (R.cL) { pc = 0x584264; continue; } // 58427b: jl 0x584264
        pc = 0x58427d; continue;
      case 0x58427d:
        R.eax = ((R.esi >>> 0)) | 0; // 58427d: mov eax, esi
        pc = 0x584329; continue; // 58427f: jmp 0x584329
      case 0x584284:
        if (!R.zf) { pc = 0x584327; continue; } // 584284: jne 0x584327
        pc = 0x58428a; continue;
      case 0x58428a:
        R.eax = (R.m.u32(((R.esp + 0x444) | 0) >>> 0)) | 0; // 58428a: mov eax, dword ptr [esp + 0x444]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 584291: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 584293: cmp eax, ebx
        if (R.zf) { pc = 0x584299; continue; } // 584295: je 0x584299
        pc = 0x584297; continue;
      case 0x584297:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 584297: mov dword ptr [eax], ebx
        pc = 0x584299; continue;
      case 0x584299:
        R.eax = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 584299: mov eax, dword ptr [esp + 0x43c]
        R.ecx = (R.m.u32(((R.esp + 0x440) | 0) >>> 0)) | 0; // 5842a0: mov ecx, dword ptr [esp + 0x440]
        R.ebp = (0x3) | 0; // 5842a7: mov ebp, 3
        R.push(0x138); // 5842ac: push 0x138
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5842b1: mov word ptr [eax], bp
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5842b4: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5842b7: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 5842bc: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5842be: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5842c1: cmp esi, ebx
        if (!R.zf) { pc = 0x584344; continue; } // 5842c3: jne 0x584344
        pc = 0x5842c5; continue;
      case 0x5842c5:
        R.edx = (((R.esp + 0x228) | 0)) | 0; // 5842c5: lea edx, [esp + 0x228]
        R.eax = (((R.esp + 0x328) | 0)) | 0; // 5842cc: lea eax, [esp + 0x328]
        R.push((R.edx >>> 0)); // 5842d3: push edx
        R.push((R.eax >>> 0)); // 5842d4: push eax
        R.push((R.ebx >>> 0)); // 5842d5: push ebx
        R.push((R.ebx >>> 0)); // 5842d6: push ebx
        R.push(0x9c4900); // 5842d7: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5842dc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5842e1: add esp, 0x14
        R.ecx = (((R.esp + 0x228) | 0)) | 0; // 5842e4: lea ecx, [esp + 0x228]
        R.edx = (((R.esp + 0x328) | 0)) | 0; // 5842eb: lea edx, [esp + 0x328]
        R.push(0x1db); // 5842f2: push 0x1db
        R.push((R.ecx >>> 0)); // 5842f7: push ecx
        pc = 0x5842f8; continue;
      case 0x5842f8:
        R.push((R.edx >>> 0)); // 5842f8: push edx
        pc = 0x5842f9; continue;
      case 0x5842f9:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5842f9: call 0x90d130
        R.push((R.eax >>> 0)); // 5842fe: push eax
        R.push(0x9870e8); // 5842ff: push 0x9870e8
        R.push(0xae24d0); // 584304: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 584309: call 0x944c9f
        R.push((R.ebx >>> 0)); // 58430e: push ebx
        R.push(0xae24d0); // 58430f: push 0xae24d0
        R.push(0x9870e0); // 584314: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 584319: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58431e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 584321: mov dword ptr [0xb67a34], ebx
        pc = 0x584327; continue;
      case 0x584327:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 584327: xor eax, eax
        pc = 0x584329; continue;
      case 0x584329:
        R.ecx = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 584329: mov ecx, dword ptr [esp + 0x428]
        R.edi = (R.pop()) | 0; // 584330: pop edi
        R.esi = (R.pop()) | 0; // 584331: pop esi
        R.ebp = (R.pop()) | 0; // 584332: pop ebp
        R.ebx = (R.pop()) | 0; // 584333: pop ebx
        /* fs */ // 584334: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x424, 32)) | 0; // 58433b: add esp, 0x424
        return R.ret(4); // 584341: ret 0x10
      case 0x584344:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 584344: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 584348: push eax
        R.push((R.ebp >>> 0)); // 584349: push ebp
        R.push(0x1); // 58434a: push 1
        R.push(0x2); // 58434c: push 2
        R.push(0xf); // 58434e: push 0xf
        R.push((R.ebx >>> 0)); // 584350: push ebx
        R.push((R.esi >>> 0)); // 584351: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 584352: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 584357: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 58435b: push ebx
        R.push((R.ecx >>> 0)); // 58435c: push ecx
        R.push(0x2); // 58435d: push 2
        R.push(0x2); // 58435f: push 2
        R.push(0x1); // 584361: push 1
        R.push((R.ebp >>> 0)); // 584363: push ebp
        R.push(0x4); // 584364: push 4
        R.push((R.ebx >>> 0)); // 584366: push ebx
        R.push((R.esi >>> 0)); // 584367: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 584368: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 58436d: add esp, 0x40
        R.push((R.ebx >>> 0)); // 584370: push ebx
        R.push(0xffffffff); // 584371: push -1
        R.push(0xffffffff); // 584373: push -1
        R.push(0xffffffff); // 584375: push -1
        R.push((R.ebx >>> 0)); // 584377: push ebx
        R.push((R.ebx >>> 0)); // 584378: push ebx
        R.push((R.esi >>> 0)); // 584379: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 58437a: call 0x521f10
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x78); // 58437f: mov word ptr [esi + 7], 0x78
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584385: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584389: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x200); // 58438d: mov word ptr [esi + 0xd], 0x200
        R.eax = (0x8) | 0; // 584393: mov eax, 8
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x8); // 584398: mov byte ptr [esi + 0x17], 8
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 58439c: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 5843a0: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5843a6: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 5843aa: mov word ptr [esi + 0xf], bp
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5843ae: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5843b2: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 5843b5: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xe); // 5843b9: mov byte ptr [esi + 0x22], 0xe
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, 0x186a00); // 5843bd: mov dword ptr [esi + 0x5c], 0x186a00
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 5843c4: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 5843c7: mov dword ptr [esi + 0x64], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5843ca: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 5843ce: push edx
        R.push(0x4); // 5843cf: push 4
        R.push(0x1); // 5843d1: push 1
        R.push((R.ebp >>> 0)); // 5843d3: push ebp
        R.push(0x14); // 5843d4: push 0x14
        R.push(0x1); // 5843d6: push 1
        R.push((R.esi >>> 0)); // 5843d8: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 5843d9: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 5843de: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 5843e2: push ebx
        R.push((R.eax >>> 0)); // 5843e3: push eax
        R.push(0x2); // 5843e4: push 2
        R.push(0x2); // 5843e6: push 2
        R.push(0x1); // 5843e8: push 1
        R.push(0x4); // 5843ea: push 4
        R.push(0x2); // 5843ec: push 2
        R.push(0x1); // 5843ee: push 1
        R.push((R.esi >>> 0)); // 5843f0: push esi
        R.call(0x521eb0, { n: 23, thisEcx: false, calleeClean: false }); // 5843f1: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5843f6: add esp, 0x5c
        R.push((R.ebx >>> 0)); // 5843f9: push ebx
        R.push(0xffffffff); // 5843fa: push -1
        R.push(0xffffffff); // 5843fc: push -1
        R.push(0xffffffff); // 5843fe: push -1
        R.push((R.ebx >>> 0)); // 584400: push ebx
        R.push(0x1); // 584401: push 1
        R.push((R.esi >>> 0)); // 584403: push esi
        R.call(0x521f10, { n: 0, thisEcx: false, calleeClean: false }); // 584404: call 0x521f10
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x82); // 584409: mov word ptr [esi + 0x6f], 0x82
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 58440f: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584415: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584419: mov word ptr [esi + 0x75], bx
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x8); // 58441d: mov byte ptr [esi + 0x7f], 8
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x4); // 584421: mov word ptr [esi + 0x80], 4
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x2); // 58442a: mov word ptr [esi + 0x82], 2
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584433: mov word ptr [esi + 0x84], bx
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 58443a: mov word ptr [esi + 0x77], bp
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58443e: mov word ptr [esi + 0x86], bx
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584445: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x2); // 58444b: mov byte ptr [esi + 0x89], 2
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, 0x7); // 584452: mov byte ptr [esi + 0x8a], 7
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, 0x1e8480); // 584459: mov dword ptr [esi + 0xc4], 0x1e8480
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 584463: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 584469: mov dword ptr [esi + 0xcc], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 58446f: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 584473: push ecx
        R.push((R.ebp >>> 0)); // 584474: push ebp
        R.push(0x1); // 584475: push 1
        R.push(0x4); // 584477: push 4
        R.push((R.ebp >>> 0)); // 584479: push ebp
        R.push(0x2); // 58447a: push 2
        R.push((R.esi >>> 0)); // 58447c: push esi
        R.call(0x521e60, { n: 14, thisEcx: false, calleeClean: false }); // 58447d: call 0x521e60
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584482: mov di, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 584486: add esp, 0x38
        R.sub(((R.edi >>> 0) & 0xffff), 0x7d0, 16); // 584489: cmp di, 0x7d0
        if (!R.zf) { pc = 0x58449c; continue; } // 58448e: jne 0x58449c
        pc = 0x584490; continue;
      case 0x584490:
        R.push(0x80); // 584490: push 0x80
        R.push(0x7d0); // 584495: push 0x7d0
        pc = 0x5844a2; continue; // 58449a: jmp 0x5844a2
      case 0x58449c:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 58449c: movsx edx, di
        R.push(0x4); // 58449f: push 4
        R.push((R.edx >>> 0)); // 5844a1: push edx
        pc = 0x5844a2; continue;
      case 0x5844a2:
        R.push(0x2); // 5844a2: push 2
        R.push(0x2); // 5844a4: push 2
        R.push(0x1); // 5844a6: push 1
        R.push(0x4); // 5844a8: push 4
        R.push(0x17); // 5844aa: push 0x17
        R.push(0x2); // 5844ac: push 2
        R.push((R.esi >>> 0)); // 5844ae: push esi
        R.call(0x521eb0, { n: 9, thisEcx: false, calleeClean: false }); // 5844af: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5844b4: add esp, 0x24
        R.edi = (0x2) | 0; // 5844b7: mov edi, 2
        R.push((R.ebx >>> 0)); // 5844bc: push ebx
        R.push(0xffffffff); // 5844bd: push -1
        R.push(0xffffffff); // 5844bf: push -1
        R.push(0xffffffff); // 5844c1: push -1
        R.push((R.ebx >>> 0)); // 5844c3: push ebx
        R.push((R.edi >>> 0)); // 5844c4: push edi
        R.push((R.esi >>> 0)); // 5844c5: push esi
        R.call(0x521f10, { n: 7, thisEcx: false, calleeClean: false }); // 5844c6: call 0x521f10
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5844cb: add esp, 0x1c
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x96); // 5844ce: mov word ptr [esi + 0xd7], 0x96
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5844d7: mov word ptr [esi + 0xd9], di
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5844de: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, 0x83); // 5844e5: mov word ptr [esi + 0xdd], 0x83
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x8); // 5844ee: mov byte ptr [esi + 0xe7], 8
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5844f5: mov word ptr [esi + 0xe8], di
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x1); // 5844fc: mov word ptr [esi + 0xea], 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584505: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 58450c: mov word ptr [esi + 0xdf], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 584513: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 58451a: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 584520: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584527: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 58452d: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, 0x3d0900); // 584533: mov dword ptr [esi + 0x130], 0x3d0900
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, 0x30d400); // 58453d: mov dword ptr [esi + 0x134], 0x30d400
        R.eax = ((R.esi >>> 0)) | 0; // 584547: mov eax, esi
        pc = 0x584329; continue; // 584549: jmp 0x584329
      default: throw new Error(`f_583c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
