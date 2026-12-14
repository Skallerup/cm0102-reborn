// 0x868c50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5f0=2tc, 53d980=3, 544710=3, 54a110=0t, 54cdb0=2tc, 58e340=3tc, 5e8290=9, 75c390=3c, 7c1e30=4tcf, 849ce0=4tc, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_868c50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x868c50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x868c50:
        R.push(0xffffffff); // 868c50: push -1
        R.push(0x962b76); // 868c52: push 0x962b76
        R.eax = (0) | 0; // 868c57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 868c5d: push eax
        /* fs */ // 868c5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x480, 32)) | 0; // 868c65: sub esp, 0x480
        R.push((R.ebx >>> 0)); // 868c6b: push ebx
        R.push((R.ebp >>> 0)); // 868c6c: push ebp
        R.push((R.esi >>> 0)); // 868c6d: push esi
        R.esi = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 868c6e: mov esi, dword ptr [esp + 0x49c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 868c75: xor ebp, ebp
        R.push((R.edi >>> 0)); // 868c77: push edi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 868c78: cmp esi, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 868c7a: mov dword ptr [esp + 0x14], ecx
        if (R.zf) { pc = 0x8693ff; continue; } // 868c7e: je 0x8693ff
        pc = 0x868c84; continue;
      case 0x868c84:
        R.ebx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868c84: mov ebx, dword ptr [esp + 0x4a4]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 868c8b: cmp ebx, ebp
        if (R.zf) { pc = 0x8693ff; continue; } // 868c8d: je 0x8693ff
        pc = 0x868c93; continue;
      case 0x868c93:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 868c93: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 868c95: mov ecx, dword ptr [0xadadfc]
        R.edi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 868c9b: mov edi, dword ptr [ecx + eax*4]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 868c9e: cmp edi, ebp
        if (!R.zf) { pc = 0x868cdb; continue; } // 868ca0: jne 0x868cdb
        pc = 0x868ca2; continue;
      case 0x868ca2:
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 868ca2: lea edx, [esp + 0x190]
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 868ca9: lea eax, [esp + 0x90]
        R.push((R.edx >>> 0)); // 868cb0: push edx
        R.push((R.eax >>> 0)); // 868cb1: push eax
        R.push((R.ebp >>> 0)); // 868cb2: push ebp
        R.push((R.ebp >>> 0)); // 868cb3: push ebp
        R.push(0xa83b78); // 868cb4: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 868cb9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 868cbe: add esp, 0x14
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 868cc1: lea ecx, [esp + 0x190]
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 868cc8: lea edx, [esp + 0x90]
        R.push(0x224); // 868ccf: push 0x224
        R.push((R.ecx >>> 0)); // 868cd4: push ecx
        R.push((R.edx >>> 0)); // 868cd5: push edx
        pc = 0x869433; continue; // 868cd6: jmp 0x869433
      case 0x868cdb:
        R.eax = (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868cdb: movsx eax, word ptr [ebx + 0x69]
        R.ecx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 868cdf: movsx ecx, word ptr [esi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868ce6: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868ce9: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868cec: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 868cef: shl eax, 2
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 868cf2: cmp ecx, eax
        if (!R.cL) { pc = 0x868d36; continue; } // 868cf4: jge 0x868d36
        pc = 0x868cf6; continue;
      case 0x868cf6:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868cf6: sub eax, ecx
        R.sub((R.eax >>> 0), 0x2ee, 32); // 868cf8: cmp eax, 0x2ee
        if (R.cLE) { pc = 0x868d04; continue; } // 868cfd: jle 0x868d04
        pc = 0x868cff; continue;
      case 0x868cff:
        R.eax = (0x2ee) | 0; // 868cff: mov eax, 0x2ee
        pc = 0x868d04; continue;
      case 0x868d04:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 868d04: add word ptr [esi + 0x80], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868d0b: mov ax, word ptr [esi + 0x80]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 868d12: cmp ax, 1
        if (!R.cL) { pc = 0x868d1f; continue; } // 868d16: jge 0x868d1f
        pc = 0x868d18; continue;
      case 0x868d18:
        R.eax = (0x1) | 0; // 868d18: mov eax, 1
        pc = 0x868d2f; continue; // 868d1d: jmp 0x868d2f
      case 0x868d1f:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 868d1f: cmp ax, 0x2710
        if (R.cLE) { pc = 0x868d2c; continue; } // 868d23: jle 0x868d2c
        pc = 0x868d25; continue;
      case 0x868d25:
        R.eax = (0x2710) | 0; // 868d25: mov eax, 0x2710
        pc = 0x868d2f; continue; // 868d2a: jmp 0x868d2f
      case 0x868d2c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868d2c: movsx eax, ax
        pc = 0x868d2f; continue;
      case 0x868d2f:
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 868d2f: mov word ptr [esi + 0x80], ax
        pc = 0x868d36; continue;
      case 0x868d36:
        R.sub(R.m.u32(((R.esi + 0x57) | 0) >>> 0), (R.ebp >>> 0), 32); // 868d36: cmp dword ptr [esi + 0x57], ebp
        if (R.zf) { pc = 0x868d83; continue; } // 868d39: je 0x868d83
        pc = 0x868d3b; continue;
      case 0x868d3b:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 868d3b: mov edx, dword ptr [esi + 0x69]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 868d3e: cmp edx, ebp
        if (R.zf) { pc = 0x868d83; continue; } // 868d40: je 0x868d83
        pc = 0x868d42; continue;
      case 0x868d42:
        R.ecx = (R.m.u32(((R.esi + 0x7b) | 0) >>> 0)) | 0; // 868d42: mov ecx, dword ptr [esi + 0x7b]
        R.sub((R.ecx >>> 0), 0x249f0, 32); // 868d45: cmp ecx, 0x249f0
        if (!R.cL) { pc = 0x868d66; continue; } // 868d4b: jge 0x868d66
        pc = 0x868d4d; continue;
      case 0x868d4d:
        R.eax = (R.m.u32(((R.esi + 0x73) | 0) >>> 0)) | 0; // 868d4d: mov eax, dword ptr [esi + 0x73]
        R.eax = (R.add((R.eax >>> 0), 0x1f4, 32)) | 0; // 868d50: add eax, 0x1f4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 868d55: cmp ecx, eax
        if (!R.cL) { pc = 0x868d66; continue; } // 868d57: jge 0x868d66
        pc = 0x868d59; continue;
      case 0x868d59:
        R.eax = (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868d59: movsx eax, word ptr [ebx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868d5d: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 868d60: lea ecx, [ecx + eax*4]
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.ecx >>> 0)); // 868d63: mov dword ptr [esi + 0x7b], ecx
        pc = 0x868d66; continue;
      case 0x868d66:
        R.ecx = (R.m.u32(((R.edx + 0x44) | 0) >>> 0)) | 0; // 868d66: mov ecx, dword ptr [edx + 0x44]
        R.sub((R.ecx >>> 0), 0x1d4c0, 32); // 868d69: cmp ecx, 0x1d4c0
        if (!R.cL) { pc = 0x868d83; continue; } // 868d6f: jge 0x868d83
        pc = 0x868d71; continue;
      case 0x868d71:
        R.eax = (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868d71: movsx eax, word ptr [ebx + 0x69]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 868d75: add eax, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868d78: lea eax, [eax + eax*4]
        R.ecx = (((R.ecx + R.eax * 4) | 0)) | 0; // 868d7b: lea ecx, [ecx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868d7e: add eax, ecx
        R.m.w32(((R.edx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 868d80: mov dword ptr [edx + 0x44], eax
        pc = 0x868d83; continue;
      case 0x868d83:
        R.edx = (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 868d83: movsx edx, word ptr [edi + 0x3e]
        R.eax = (((R.m.u16(((R.edi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 868d87: movsx eax, word ptr [edi + 0x3c]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 868d8b: dec edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 868d8c: imul edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 868d8f: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 868d93: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.33; // 868d97: fmul qword ptr [0x968f78]
        R.ftol(); // 868d9d: call 0x945640
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 868da2: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 868da6: mov dword ptr [esp + 0x18], eax
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 868daa: call 0x54a110
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 868daf: lea ecx, [esp + 0x1c]
        R.push(0xae2c90); // 868db3: push 0xae2c90
        R.push((R.ecx >>> 0)); // 868db8: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 868db9: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x4a0) | 0) >>> 0, (R.ebp >>> 0)); // 868dbd: mov dword ptr [esp + 0x4a0], ebp
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 868dc4: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868dc9: mov eax, dword ptr [esi + 0xcf]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 868dcf: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 868dd1: mov ecx, dword ptr [ebx]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 868dd3: cmp eax, ebp
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0x5); // 868dd5: mov byte ptr [esp + 0x30], 5
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 868dda: mov dword ptr [esp + 0x2c], edx
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.ecx >>> 0)); // 868dde: mov dword ptr [esp + 0x31], ecx
        if (R.zf) { pc = 0x86905e; continue; } // 868de2: je 0x86905e
        pc = 0x868de8; continue;
      case 0x868de8:
        R.sub(R.m.u32(((R.eax + 0x69) | 0) >>> 0), (R.ebp >>> 0), 32); // 868de8: cmp dword ptr [eax + 0x69], ebp
        if (R.zf) { pc = 0x868f6d; continue; } // 868deb: je 0x868f6d
        pc = 0x868df1; continue;
      case 0x868df1:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 868df1: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 868df7: mov ecx, dword ptr [edx + ecx*4]
        R.ecx = (((R.m.u8(((R.ecx + 0x42) | 0) >>> 0)) << 24 >> 24)) | 0; // 868dfa: movsx ecx, byte ptr [ecx + 0x42]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 868dfe: dec ecx
        if (R.zf) { pc = 0x868e0a; continue; } // 868dff: je 0x868e0a
        pc = 0x868e01; continue;
      case 0x868e01:
        R.edi = (0x190) | 0; // 868e01: mov edi, 0x190
        R.ebx = ((R.edi >>> 0)) | 0; // 868e06: mov ebx, edi
        pc = 0x868e30; continue; // 868e08: jmp 0x868e30
      case 0x868e0a:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 868e0a: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 868e0d: push 1
        R.push((R.edx >>> 0)); // 868e0f: push edx
        R.push((R.eax >>> 0)); // 868e10: push eax
        R.ebx = (0xc8) | 0; // 868e11: mov ebx, 0xc8
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 868e16: call 0x53d980
        R.edi = ((R.eax >>> 0)) | 0; // 868e1b: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 868e1d: add esp, 0xc
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 868e20: neg edi
        R.edi = (R.sub((R.edi >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 868e22: sbb edi, edi
        R.edi = (R.logic((R.edi >>> 0) & 0xffffff38, 32)) | 0; // 868e24: and edi, 0xffffff38
        R.edi = (R.add((R.edi >>> 0), 0x190, 32)) | 0; // 868e2a: add edi, 0x190
        pc = 0x868e30; continue;
      case 0x868e30:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868e30: mov eax, dword ptr [esi + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868e36: mov ecx, dword ptr [esp + 0x4a4]
        R.ebp = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 868e3d: mov ebp, dword ptr [eax + 0x69]
        R.eax = (((R.m.u16(((R.ecx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868e40: movsx eax, word ptr [ecx + 0x69]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868e44: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 868e47: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 868e4a: shl edx, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 868e4d: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 868e51: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.1639344262295082; // 868e55: fmul qword ptr [0x96ff88]
        R.ftol(); // 868e5b: call 0x945640
        R.m.w16(((R.ebp + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0xa) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 868e60: add word ptr [ebp + 0xa], ax
        R.eax = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868e64: mov eax, dword ptr [esp + 0x4a4]
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868e6b: mov ecx, dword ptr [esi + 0xcf]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868e71: mov ax, word ptr [eax + 0x69]
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 868e75: mov ecx, dword ptr [ecx + 0x69]
        { const p = BigInt(((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(400); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 868e78: imul ax, ax, 0x190
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868e7d: mov dx, word ptr [ecx + 0xa]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 868e81: cmp ax, dx
        if (R.cLE) { pc = 0x868e8b; continue; } // 868e84: jle 0x868e8b
        pc = 0x868e86; continue;
      case 0x868e86:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868e86: movsx eax, ax
        pc = 0x868e9a; continue; // 868e89: jmp 0x868e9a
      case 0x868e8b:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 868e8b: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 868e90: mov eax, 0x2710
        if (!R.cLE) { pc = 0x868e9a; continue; } // 868e95: jg 0x868e9a
        pc = 0x868e97; continue;
      case 0x868e97:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868e97: movsx eax, dx
        pc = 0x868e9a; continue;
      case 0x868e9a:
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 868e9a: mov word ptr [ecx + 0xa], ax
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868e9e: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868ea4: mov eax, dword ptr [esp + 0x4a4]
        R.ebp = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 868eab: mov ebp, dword ptr [edx + 0x69]
        R.ecx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868eae: movsx ecx, word ptr [eax + 0x69]
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868eb2: movsx edx, di
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868eb5: imul ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 868eb8: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 868ebc: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.1639344262295082; // 868ec0: fmul qword ptr [0x96ff88]
        R.ftol(); // 868ec6: call 0x945640
        R.m.w16(((R.ebp + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.ebp + 0x8) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 868ecb: add word ptr [ebp + 8], ax
        R.ebp = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868ecf: mov ebp, dword ptr [esp + 0x4a4]
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868ed6: mov ecx, dword ptr [esi + 0xcf]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868edc: mov ax, word ptr [ebp + 0x69]
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 868ee0: mov ecx, dword ptr [ecx + 0x69]
        { const p = BigInt(((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 868ee3: imul ax, di
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868ee7: mov dx, word ptr [ecx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 868eeb: cmp ax, dx
        if (R.cLE) { pc = 0x868ef5; continue; } // 868eee: jle 0x868ef5
        pc = 0x868ef0; continue;
      case 0x868ef0:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868ef0: movsx eax, ax
        pc = 0x868f04; continue; // 868ef3: jmp 0x868f04
      case 0x868ef5:
        R.sub(((R.edx >>> 0) & 0xffff), 0x2710, 16); // 868ef5: cmp dx, 0x2710
        R.eax = (0x2710) | 0; // 868efa: mov eax, 0x2710
        if (!R.cLE) { pc = 0x868f04; continue; } // 868eff: jg 0x868f04
        pc = 0x868f01; continue;
      case 0x868f01:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868f01: movsx eax, dx
        pc = 0x868f04; continue;
      case 0x868f04:
        R.m.w16(((R.ecx + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 868f04: mov word ptr [ecx + 8], ax
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868f08: mov edx, dword ptr [esi + 0xcf]
        R.eax = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868f0e: movsx eax, word ptr [ebp + 0x69]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868f12: movsx ecx, bx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 868f15: imul eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 868f18: mov dword ptr [esp + 0x10], eax
        R.edi = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 868f1c: mov edi, dword ptr [edx + 0x69]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 868f1f: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.1639344262295082; // 868f23: fmul qword ptr [0x96ff88]
        R.ftol(); // 868f29: call 0x945640
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xc) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 868f2e: add word ptr [edi + 0xc], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868f32: mov ax, word ptr [ebp + 0x69]
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868f36: mov edx, dword ptr [esi + 0xcf]
        { const p = BigInt(((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) * BigInt(((((R.eax >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = ((R.eax & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 868f3c: imul ax, bx
        R.edx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 868f40: mov edx, dword ptr [edx + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 868f43: mov cx, word ptr [edx + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 868f47: cmp ax, cx
        if (R.cLE) { pc = 0x868f51; continue; } // 868f4a: jle 0x868f51
        pc = 0x868f4c; continue;
      case 0x868f4c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868f4c: movsx eax, ax
        pc = 0x868f60; continue; // 868f4f: jmp 0x868f60
      case 0x868f51:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 868f51: cmp cx, 0x2710
        R.eax = (0x2710) | 0; // 868f56: mov eax, 0x2710
        if (!R.cLE) { pc = 0x868f60; continue; } // 868f5b: jg 0x868f60
        pc = 0x868f5d; continue;
      case 0x868f5d:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 868f5d: movsx eax, cx
        pc = 0x868f60; continue;
      case 0x868f60:
        R.ebx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 868f60: mov ebx, dword ptr [esp + 0x4a4]
        R.m.w16(((R.edx + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 868f67: mov word ptr [edx + 0xc], ax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 868f6b: xor ebp, ebp
        pc = 0x868f6d; continue;
      case 0x868f6d:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 868f6d: mov eax, dword ptr [esi + 0xcf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 868f73: cmp eax, ebp
        if (R.zf) { pc = 0x868f9e; continue; } // 868f75: je 0x868f9e
        pc = 0x868f77; continue;
      case 0x868f77:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 868f77: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 868f7b: test ecx, ecx
        if (R.zf) { pc = 0x868f9e; continue; } // 868f7d: je 0x868f9e
        pc = 0x868f7f; continue;
      case 0x868f7f:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 868f7f: mov edi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 868f83: mov edx, dword ptr [eax]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 868f85: lea ecx, [esp + 0x24]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 868f89: mov eax, dword ptr [edi + 0xc]
        R.push((R.ecx >>> 0)); // 868f8c: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 868f8d: mov ecx, dword ptr [edi]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 868f8f: lea eax, [eax + edx*8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 868f92: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 868f95: push edx
        R.push((R.eax >>> 0)); // 868f96: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 868f97: call 0x58e340
        pc = 0x869004; continue; // 868f9c: jmp 0x869004
      case 0x868f9e:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 868f9e: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 868fa5: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 868fac: push eax
        R.push((R.ecx >>> 0)); // 868fad: push ecx
        R.push((R.ebp >>> 0)); // 868fae: push ebp
        R.push((R.ebp >>> 0)); // 868faf: push ebp
        R.push(0xa83b78); // 868fb0: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 868fb5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 868fba: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 868fbd: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 868fc4: lea eax, [esp + 0x190]
        R.push(0x1010); // 868fcb: push 0x1010
        R.push((R.edx >>> 0)); // 868fd0: push edx
        R.push((R.eax >>> 0)); // 868fd1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 868fd2: call 0x90d130
        R.push((R.eax >>> 0)); // 868fd7: push eax
        R.push(0x9870e8); // 868fd8: push 0x9870e8
        R.push(0xae24d0); // 868fdd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 868fe2: call 0x944c9f
        R.push((R.ebp >>> 0)); // 868fe7: push ebp
        R.push(0xae24d0); // 868fe8: push 0xae24d0
        R.push(0x9870e0); // 868fed: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 868ff2: call 0x5e8290
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 868ff7: mov edi, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 868ffb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 868ffe: mov dword ptr [0xb67a34], ebp
        pc = 0x869004; continue;
      case 0x869004:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 869004: mov ecx, dword ptr [esi + 0xcf]
        R.push(0x1); // 86900a: push 1
        R.push((R.ecx >>> 0)); // 86900c: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 86900d: mov ecx, edi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86900f: call 0x86f5b0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 869014: cmp eax, ebp
        if (R.zf) { pc = 0x869062; continue; } // 869016: je 0x869062
        pc = 0x869018; continue;
      case 0x869018:
        R.m.w16(((R.eax + 0x8c) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0x8c) | 0) >>> 0), 1, 16)); // 869018: inc word ptr [eax + 0x8c]
        R.edx = (R.m.u32(((R.eax + 0xb6) | 0) >>> 0)) | 0; // 86901f: mov edx, dword ptr [eax + 0xb6]
        R.ecx = (((R.m.u16(((R.ebx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 869025: movsx ecx, word ptr [ebx + 0x69]
        R.ebx = (R.m.u32(((R.eax + 0xca) | 0) >>> 0)) | 0; // 869029: mov ebx, dword ptr [eax + 0xca]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 86902f: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 869032: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 869035: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 869038: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 86903b: shl ecx, 3
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86903e: add edx, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 869040: add ebx, ecx
        R.m.w32(((R.eax + 0xb6) | 0) >>> 0, (R.edx >>> 0)); // 869042: mov dword ptr [eax + 0xb6], edx
        R.edx = (R.m.u32(((R.eax + 0xba) | 0) >>> 0)) | 0; // 869048: mov edx, dword ptr [eax + 0xba]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86904e: add edx, ecx
        R.m.w32(((R.eax + 0xca) | 0) >>> 0, (R.ebx >>> 0)); // 869050: mov dword ptr [eax + 0xca], ebx
        R.m.w32(((R.eax + 0xba) | 0) >>> 0, (R.edx >>> 0)); // 869056: mov dword ptr [eax + 0xba], edx
        pc = 0x869062; continue; // 86905c: jmp 0x869062
      case 0x86905e:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86905e: mov edi, dword ptr [esp + 0x14]
        pc = 0x869062; continue;
      case 0x869062:
        R.eax = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 869062: mov eax, dword ptr [esi + 0xbf]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 869068: cmp eax, ebp
        if (R.zf) { pc = 0x8690f5; continue; } // 86906a: je 0x8690f5
        pc = 0x869070; continue;
      case 0x869070:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 869070: lea edx, [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 869074: test edx, edx
        if (R.zf) { pc = 0x869093; continue; } // 869076: je 0x869093
        pc = 0x869078; continue;
      case 0x869078:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 869078: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86907a: mov ecx, dword ptr [edi + 0xc]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86907d: lea edx, [esp + 0x24]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 869081: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 869084: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 869085: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 869088: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869089: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 86908b: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86908c: call 0x58e340
        pc = 0x8690f5; continue; // 869091: jmp 0x8690f5
      case 0x869093:
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 869093: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 86909a: lea eax, [esp + 0x190]
        R.push((R.edx >>> 0)); // 8690a1: push edx
        R.push((R.eax >>> 0)); // 8690a2: push eax
        R.push((R.ebp >>> 0)); // 8690a3: push ebp
        R.push((R.ebp >>> 0)); // 8690a4: push ebp
        R.push(0xa83b78); // 8690a5: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8690aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8690af: add esp, 0x14
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 8690b2: lea ecx, [esp + 0x90]
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 8690b9: lea edx, [esp + 0x190]
        R.push(0x1010); // 8690c0: push 0x1010
        R.push((R.ecx >>> 0)); // 8690c5: push ecx
        R.push((R.edx >>> 0)); // 8690c6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8690c7: call 0x90d130
        R.push((R.eax >>> 0)); // 8690cc: push eax
        R.push(0x9870e8); // 8690cd: push 0x9870e8
        R.push(0xae24d0); // 8690d2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8690d7: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8690dc: push ebp
        R.push(0xae24d0); // 8690dd: push 0xae24d0
        R.push(0x9870e0); // 8690e2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8690e7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8690ec: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8690ef: mov dword ptr [0xb67a34], ebp
        pc = 0x8690f5; continue;
      case 0x8690f5:
        R.edi = (((R.esi + 0xd7) | 0)) | 0; // 8690f5: lea edi, [esi + 0xd7]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x32); // 8690fb: mov dword ptr [esp + 0x10], 0x32
        R.ebx = (0x64) | 0; // 869103: mov ebx, 0x64
        pc = 0x869108; continue;
      case 0x869108:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869108: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86910a: cmp eax, ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 86910c: je 0x8692f3
        pc = 0x869112; continue;
      case 0x869112:
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 869112: mov ecx, dword ptr [eax + 0x61]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 869115: cmp ecx, ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 869117: je 0x8692f3
        pc = 0x86911d; continue;
      case 0x86911d:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86911d: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 86911f: cmp edx, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x8692f3; continue; } // 869125: jge 0x8692f3
        pc = 0x86912b; continue;
      case 0x86912b:
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.esi >>> 0), 32); // 86912b: cmp dword ptr [eax + 0x39], esi
        if (!R.zf) { pc = 0x8692f3; continue; } // 86912e: jne 0x8692f3
        pc = 0x869134; continue;
      case 0x869134:
        R.sub((R.eax >>> 0), R.m.u32(((R.esi + 0xcf) | 0) >>> 0), 32); // 869134: cmp eax, dword ptr [esi + 0xcf]
        if (R.zf) { pc = 0x8692f3; continue; } // 86913a: je 0x8692f3
        pc = 0x869140; continue;
      case 0x869140:
        R.push(0x40d00000); // 869140: push 0x40d00000
        R.push(0x1); // 869145: push 1
        R.push(0x2); // 869147: push 2
        R.push((R.ecx >>> 0)); // 869149: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 86914a: mov ecx, dword ptr [0xb74350]
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 869150: call 0x7c1e30
        R.eax = (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) << 16 >> 16)) | 0; // 869155: movsx eax, word ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 86915a: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 86915e: fild dword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 869162: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 869164: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 869166: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 869168: test ah, 0x41
        if (!R.zf) { pc = 0x8692ae; continue; } // 86916b: jne 0x8692ae
        pc = 0x869171; continue;
      case 0x869171:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869171: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 869173: cmp eax, ebp
        if (R.zf) { pc = 0x86919e; continue; } // 869175: je 0x86919e
        pc = 0x869177; continue;
      case 0x869177:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 869177: lea ecx, [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86917b: test ecx, ecx
        if (R.zf) { pc = 0x86919e; continue; } // 86917d: je 0x86919e
        pc = 0x86917f; continue;
      case 0x86917f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86917f: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 869183: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 869185: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 869188: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86918a: lea eax, [eax + edx*8]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 86918d: lea edx, [esp + 0x24]
        R.push((R.edx >>> 0)); // 869191: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869192: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 869195: push edx
        R.push((R.eax >>> 0)); // 869196: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 869197: call 0x58e340
        pc = 0x869200; continue; // 86919c: jmp 0x869200
      case 0x86919e:
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86919e: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 8691a5: lea ecx, [esp + 0x190]
        R.push((R.eax >>> 0)); // 8691ac: push eax
        R.push((R.ecx >>> 0)); // 8691ad: push ecx
        R.push((R.ebp >>> 0)); // 8691ae: push ebp
        R.push((R.ebp >>> 0)); // 8691af: push ebp
        R.push(0xa83b78); // 8691b0: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8691b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8691ba: add esp, 0x14
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 8691bd: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 8691c4: lea eax, [esp + 0x190]
        R.push(0x1010); // 8691cb: push 0x1010
        R.push((R.edx >>> 0)); // 8691d0: push edx
        R.push((R.eax >>> 0)); // 8691d1: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8691d2: call 0x90d130
        R.push((R.eax >>> 0)); // 8691d7: push eax
        R.push(0x9870e8); // 8691d8: push 0x9870e8
        R.push(0xae24d0); // 8691dd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8691e2: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8691e7: push ebp
        R.push(0xae24d0); // 8691e8: push 0xae24d0
        R.push(0x9870e0); // 8691ed: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8691f2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8691f7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8691fa: mov dword ptr [0xb67a34], ebp
        pc = 0x869200; continue;
      case 0x869200:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869200: mov ecx, dword ptr [edi]
        R.push(0x1); // 869202: push 1
        R.push(0x14); // 869204: push 0x14
        R.push((R.ecx >>> 0)); // 869206: push ecx
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 869207: call 0x544710
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86920c: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86920e: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 869214: add esp, 0xc
        R.push((R.esi >>> 0)); // 869217: push esi
        R.push((R.edx >>> 0)); // 869218: push edx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 869219: call 0x4cf5f0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 86921e: cmp eax, ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 869220: je 0x8692f3
        pc = 0x869226; continue;
      case 0x869226:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 869226: mov cl, byte ptr [eax + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 869229: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), 0x64, 32)) | 0; // 86922c: add edx, 0x64
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 86922f: cmp edx, ebx
        if (R.cLE) { pc = 0x869238; continue; } // 869231: jle 0x869238
        pc = 0x869233; continue;
      case 0x869233:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 869233: mov byte ptr [eax + 0x44], bl
        pc = 0x869248; continue; // 869236: jmp 0x869248
      case 0x869238:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 869238: cmp edx, -0x64
        if (!R.cL) { pc = 0x869243; continue; } // 86923b: jge 0x869243
        pc = 0x86923d; continue;
      case 0x86923d:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x9c); // 86923d: mov byte ptr [eax + 0x44], 0x9c
        pc = 0x869248; continue; // 869241: jmp 0x869248
      case 0x869243:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 869243: add cl, bl
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 869245: mov byte ptr [eax + 0x44], cl
        pc = 0x869248; continue;
      case 0x869248:
        R.sub(R.m.u32(((0xde1f54) | 0) >>> 0), (R.ebp >>> 0), 32); // 869248: cmp dword ptr [0xde1f54], ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 86924e: je 0x8692f3
        pc = 0x869254; continue;
      case 0x869254:
        R.ecx = (R.m.u32(((R.eax + 0x29) | 0) >>> 0)) | 0; // 869254: mov ecx, dword ptr [eax + 0x29]
        R.edx = (R.m.u32(((R.eax + 0x25) | 0) >>> 0)) | 0; // 869257: mov edx, dword ptr [eax + 0x25]
        R.push((R.ecx >>> 0)); // 86925a: push ecx
        R.push((R.edx >>> 0)); // 86925b: push edx
        R.ecx = (0xae2c90) | 0; // 86925c: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 869261: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x12c, 32); // 869266: cmp eax, 0x12c
        if (R.cLE) { pc = 0x8692f3; continue; } // 86926b: jle 0x8692f3
        pc = 0x869271; continue;
      case 0x869271:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 869271: mov eax, dword ptr [0xde1f54]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869276: mov edx, dword ptr [edi]
        R.push((R.ebp >>> 0)); // 869278: push ebp
        R.push((R.ebp >>> 0)); // 869279: push ebp
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 86927a: mov ecx, dword ptr [eax + 0x856]
        R.push((R.edx >>> 0)); // 869280: push edx
        R.push((R.esi >>> 0)); // 869281: push esi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 869282: call 0x849ce0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 869287: cmp eax, ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 869289: je 0x8692f3
        pc = 0x86928b; continue;
      case 0x86928b:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86928b: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 86928d: mov eax, dword ptr [eax + 0xf]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 869290: cmp eax, dword ptr [ecx]
        if (!R.zf) { pc = 0x8692f3; continue; } // 869292: jne 0x8692f3
        pc = 0x869294; continue;
      case 0x869294:
        R.push(0x1); // 869294: push 1
        R.push(0x3ff00000); // 869296: push 0x3ff00000
        R.push((R.ebp >>> 0)); // 86929b: push ebp
        R.push(0xffffffff); // 86929c: push -1
        R.push((R.ebp >>> 0)); // 86929e: push ebp
        R.push((R.ebp >>> 0)); // 86929f: push ebp
        R.push((R.ecx >>> 0)); // 8692a0: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8692a1: mov ecx, dword ptr [0xae1050]
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 8692a7: call 0x4cda70
        pc = 0x8692f3; continue; // 8692ac: jmp 0x8692f3
      case 0x8692ae:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8692ae: mov ecx, dword ptr [edi]
        R.push(0x1); // 8692b0: push 1
        R.push(0xa); // 8692b2: push 0xa
        R.push((R.ecx >>> 0)); // 8692b4: push ecx
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 8692b5: call 0x544710
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8692ba: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8692bc: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8692c2: add esp, 0xc
        R.push((R.esi >>> 0)); // 8692c5: push esi
        R.push((R.edx >>> 0)); // 8692c6: push edx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 8692c7: call 0x4cf5f0
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8692cc: cmp eax, ebp
        if (R.zf) { pc = 0x8692f3; continue; } // 8692ce: je 0x8692f3
        pc = 0x8692d0; continue;
      case 0x8692d0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8692d0: mov cl, byte ptr [eax + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8692d3: movsx edx, cl
        R.edx = (R.add((R.edx >>> 0), 0x32, 32)) | 0; // 8692d6: add edx, 0x32
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 8692d9: cmp edx, ebx
        if (R.cLE) { pc = 0x8692e2; continue; } // 8692db: jle 0x8692e2
        pc = 0x8692dd; continue;
      case 0x8692dd:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8692dd: mov byte ptr [eax + 0x44], bl
        pc = 0x8692f3; continue; // 8692e0: jmp 0x8692f3
      case 0x8692e2:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 8692e2: cmp edx, -0x64
        if (!R.cL) { pc = 0x8692ed; continue; } // 8692e5: jge 0x8692ed
        pc = 0x8692e7; continue;
      case 0x8692e7:
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, 0x9c); // 8692e7: mov byte ptr [eax + 0x44], 0x9c
        pc = 0x8692f3; continue; // 8692eb: jmp 0x8692f3
      case 0x8692ed:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 8692ed: add cl, 0x32
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8692f0: mov byte ptr [eax + 0x44], cl
        pc = 0x8692f3; continue;
      case 0x8692f3:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8692f3: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8692f7: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8692fa: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8692fb: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x869108; continue; } // 8692ff: jne 0x869108
        pc = 0x869305; continue;
      case 0x869305:
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 869305: lea ecx, [esp + 0x5c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 869309: call 0x54a110
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 86930e: lea eax, [esp + 0x1c]
        R.push(0xae2c90); // 869312: push 0xae2c90
        R.push((R.eax >>> 0)); // 869317: push eax
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 869318: lea ecx, [esp + 0x64]
        R.m.w8(((R.esp + 0x4a0) | 0) >>> 0, 0x1); // 86931c: mov byte ptr [esp + 0x4a0], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 869324: call 0x417c10
        R.edi = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 869329: mov edi, dword ptr [esp + 0x4a4]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 869330: lea edx, [esp + 0x5c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 869334: test edx, edx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 869336: mov ecx, dword ptr [edi]
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, 0x5); // 869338: mov byte ptr [esp + 0x64], 5
        R.m.w32(((R.esp + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 86933d: mov dword ptr [esp + 0x65], ecx
        if (R.zf) { pc = 0x869363; continue; } // 869341: je 0x869363
        pc = 0x869343; continue;
      case 0x869343:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 869343: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 869347: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 869349: mov edx, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 86934c: mov ecx, dword ptr [ecx + 4]
        R.eax = (((R.edx + R.eax * 8) | 0)) | 0; // 86934f: lea eax, [edx + eax*8]
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 869352: lea edx, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 869356: push edx
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 869357: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86935a: push edx
        R.push((R.eax >>> 0)); // 86935b: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86935c: call 0x58e340
        pc = 0x8693c5; continue; // 869361: jmp 0x8693c5
      case 0x869363:
        R.eax = (((R.esp + 0x290) | 0)) | 0; // 869363: lea eax, [esp + 0x290]
        R.ecx = (((R.esp + 0x390) | 0)) | 0; // 86936a: lea ecx, [esp + 0x390]
        R.push((R.eax >>> 0)); // 869371: push eax
        R.push((R.ecx >>> 0)); // 869372: push ecx
        R.push((R.ebp >>> 0)); // 869373: push ebp
        R.push((R.ebp >>> 0)); // 869374: push ebp
        R.push(0xa83b78); // 869375: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86937a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86937f: add esp, 0x14
        R.edx = (((R.esp + 0x290) | 0)) | 0; // 869382: lea edx, [esp + 0x290]
        R.eax = (((R.esp + 0x390) | 0)) | 0; // 869389: lea eax, [esp + 0x390]
        R.push(0x102c); // 869390: push 0x102c
        R.push((R.edx >>> 0)); // 869395: push edx
        R.push((R.eax >>> 0)); // 869396: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869397: call 0x90d130
        R.push((R.eax >>> 0)); // 86939c: push eax
        R.push(0x9870e8); // 86939d: push 0x9870e8
        R.push(0xae24d0); // 8693a2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8693a7: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8693ac: push ebp
        R.push(0xae24d0); // 8693ad: push 0xae24d0
        R.push(0x9870e0); // 8693b2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8693b7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8693bc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8693bf: mov dword ptr [0xb67a34], ebp
        pc = 0x8693c5; continue;
      case 0x8693c5:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 8693c5: mov ecx, dword ptr [0xb6b7c8]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8693cb: cmp ecx, ebp
        if (R.zf) { pc = 0x869461; continue; } // 8693cd: je 0x869461
        pc = 0x8693d3; continue;
      case 0x8693d3:
        R.sub(R.m.u16(((R.edi + 0x69) | 0) >>> 0), 0x3, 16); // 8693d3: cmp word ptr [edi + 0x69], 3
        if (R.cLE) { pc = 0x869461; continue; } // 8693d8: jle 0x869461
        pc = 0x8693de; continue;
      case 0x8693de:
        R.push(0x1); // 8693de: push 1
        R.push((R.edi >>> 0)); // 8693e0: push edi
        R.push((R.esi >>> 0)); // 8693e1: push esi
        R.call(0x75c390, { n: 3, thisEcx: false, calleeClean: true }); // 8693e2: call 0x75c390
        R.sub(R.m.u16(((R.edi + 0x69) | 0) >>> 0), 0xc, 16); // 8693e7: cmp word ptr [edi + 0x69], 0xc
        if (R.cLE) { pc = 0x869461; continue; } // 8693ec: jle 0x869461
        pc = 0x8693ee; continue;
      case 0x8693ee:
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 8693ee: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x3); // 8693f4: push 3
        R.push((R.edi >>> 0)); // 8693f6: push edi
        R.push((R.esi >>> 0)); // 8693f7: push esi
        R.call(0x75c390, { n: 3, thisEcx: false, calleeClean: true }); // 8693f8: call 0x75c390
        pc = 0x869461; continue; // 8693fd: jmp 0x869461
      case 0x8693ff:
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 8693ff: lea ecx, [esp + 0x90]
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 869406: lea edx, [esp + 0x190]
        R.push((R.ecx >>> 0)); // 86940d: push ecx
        R.push((R.edx >>> 0)); // 86940e: push edx
        R.push((R.ebp >>> 0)); // 86940f: push ebp
        R.push((R.ebp >>> 0)); // 869410: push ebp
        R.push(0xa83b78); // 869411: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 869416: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86941b: add esp, 0x14
        R.eax = (((R.esp + 0x90) | 0)) | 0; // 86941e: lea eax, [esp + 0x90]
        R.ecx = (((R.esp + 0x190) | 0)) | 0; // 869425: lea ecx, [esp + 0x190]
        R.push(0x21c); // 86942c: push 0x21c
        R.push((R.eax >>> 0)); // 869431: push eax
        R.push((R.ecx >>> 0)); // 869432: push ecx
        pc = 0x869433; continue;
      case 0x869433:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 869433: call 0x90d130
        R.push((R.eax >>> 0)); // 869438: push eax
        R.push(0x9870e8); // 869439: push 0x9870e8
        R.push(0xae24d0); // 86943e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 869443: call 0x944c9f
        R.push((R.ebp >>> 0)); // 869448: push ebp
        R.push(0xae24d0); // 869449: push 0xae24d0
        R.push(0x9870e0); // 86944e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 869453: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 869458: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 86945b: mov dword ptr [0xb67a34], ebp
        pc = 0x869461; continue;
      case 0x869461:
        R.ecx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 869461: mov ecx, dword ptr [esp + 0x490]
        R.edi = (R.pop()) | 0; // 869468: pop edi
        R.esi = (R.pop()) | 0; // 869469: pop esi
        R.ebp = (R.pop()) | 0; // 86946a: pop ebp
        R.ebx = (R.pop()) | 0; // 86946b: pop ebx
        /* fs */ // 86946c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48c, 32)) | 0; // 869473: add esp, 0x48c
        return R.ret(2); // 869479: ret 8
      default: throw new Error(`f_868c50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
