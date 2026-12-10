// 0x5e6d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t, 5e5160=6, 5e5ad0=2, 68d020=0t, 68d040=0t, 68d0d0=2tc, 68d1b0=0t, 944c94=1, 944c9f=3, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e6d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e6d80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e6d80:
        R.push(0xffffffff); // 5e6d80: push -1
        R.push(0x95a91e); // 5e6d82: push 0x95a91e
        R.eax = (0) | 0; // 5e6d87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5e6d8d: push eax
        /* fs */ // 5e6d8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2b0, 32)) | 0; // 5e6d95: sub esp, 0x2b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xad9c64) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e6d9b: mov al, byte ptr [0xad9c64]
        R.push((R.ebx >>> 0)); // 5e6da0: push ebx
        R.push((R.esi >>> 0)); // 5e6da1: push esi
        R.push((R.edi >>> 0)); // 5e6da2: push edi
        R.m.w8(((R.esp + 0x1c0) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6da3: mov byte ptr [esp + 0x1c0], al
        R.ecx = (0x3e) | 0; // 5e6daa: mov ecx, 0x3e
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6daf: xor eax, eax
        R.edi = (((R.esp + 0x1c1) | 0)) | 0; // 5e6db1: lea edi, [esp + 0x1c1]
        R.str('rep stosd'); // 5e6db8: rep stosd dword ptr es:[edi], eax
        R.str('stosb'); // 5e6dba: stosb byte ptr es:[edi], al
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e6dbb: mov eax, dword ptr [0xaebe0c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e6dc0: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e6dc2: cmp eax, esi
        if (!R.zf) { pc = 0x5e7694; continue; } // 5e6dc4: jne 0x5e7694
        pc = 0x5e6dca; continue;
      case 0x5e6dca:
        R.sub(R.m.u16(((R.esp + 0x2e0) | 0) >>> 0), 0xffff, 16); // 5e6dca: cmp word ptr [esp + 0x2e0], -1
        if (R.zf) { pc = 0x5e7694; continue; } // 5e6dd3: je 0x5e7694
        pc = 0x5e6dd9; continue;
      case 0x5e6dd9:
        R.ebx = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 5e6dd9: mov ebx, dword ptr [esp + 0x2e8]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5e6de0: cmp ebx, esi
        if (R.zf) { pc = 0x5e7694; continue; } // 5e6de2: je 0x5e7694
        pc = 0x5e6de8; continue;
      case 0x5e6de8:
        R.eax = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 5e6de8: mov eax, dword ptr [esp + 0x2d4]
        R.edi = (R.m.u32(((R.esp + 0x2cc) | 0) >>> 0)) | 0; // 5e6def: mov edi, dword ptr [esp + 0x2cc]
        R.ecx = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 5e6df6: mov ecx, dword ptr [esp + 0x2d0]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e6dfd: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e6dff: inc eax
        R.push(0xe); // 5e6e00: push 0xe
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e6e02: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esp + 0x2dc) | 0) >>> 0)) | 0; // 5e6e06: mov eax, dword ptr [esp + 0x2dc]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6e0d: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e6e0f: inc eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5e6e10: mov dword ptr [esp + 0x28], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5e6e14: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e6e19: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5e6e1c: mov dword ptr [esp + 0x28], eax
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e6e20: cmp eax, esi
        R.m.w32(((R.esp + 0x2c4) | 0) >>> 0, (R.esi >>> 0)); // 5e6e22: mov dword ptr [esp + 0x2c4], esi
        if (R.zf) { pc = 0x5e6e38; continue; } // 5e6e29: je 0x5e6e38
        pc = 0x5e6e2b; continue;
      case 0x5e6e2b:
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6e2b: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5e6e2d: call 0x68d020
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6e32: mov dword ptr [esp + 0x14], eax
        pc = 0x5e6e3c; continue; // 5e6e36: jmp 0x5e6e3c
      case 0x5e6e38:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5e6e38: mov dword ptr [esp + 0x14], esi
        pc = 0x5e6e3c; continue;
      case 0x5e6e3c:
        R.edi = (0xad9c64) | 0; // 5e6e3c: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6e41: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6e44: xor eax, eax
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 5e6e46: lea edx, [esp + 0x58]
        R.str('repne scasb'); // 5e6e4a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e6e4c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6e4e: sub edi, ecx
        R.push((R.ebp >>> 0)); // 5e6e50: push ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6e51: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5e6e53: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5e6e55: mov edi, edx
        R.ebp = (0x1) | 0; // 5e6e57: mov ebp, 1
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e6e5c: shr ecx, 2
        R.str('rep movsd'); // 5e6e5f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6e61: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6e63: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e6e65: and ecx, 3
        R.m.w32(((R.esp + 0x2c8) | 0) >>> 0, 0xffffffff); // 5e6e68: mov dword ptr [esp + 0x2c8], 0xffffffff
        R.str('rep movsb'); // 5e6e73: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = ((R.ebx >>> 0)) | 0; // 5e6e75: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6e77: or ecx, 0xffffffff
        R.str('repne scasb'); // 5e6e7a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e6e7c: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e6e7e: dec ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e6e7f: mov dword ptr [esp + 0x10], 0
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5e6e87: cmp ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5e6e89: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x5e70c0; continue; } // 5e6e8d: jl 0x5e70c0
        pc = 0x5e6e93; continue;
      case 0x5e6e93:
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 5e6e93: lea eax, [esp + 0x5c]
        R.eax = (R.sub((R.eax >>> 0), 0x5, 32)) | 0; // 5e6e97: sub eax, 5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6e9a: mov dword ptr [esp + 0x14], eax
        pc = 0x5e6e9e; continue;
      case 0x5e6e9e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.ebp + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e6e9e: mov al, byte ptr [ebx + ebp - 1]
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 5e6ea2: cmp al, 0x20
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e6ea4: mov byte ptr [esp + 0x1c], al
        if (R.cf) { pc = 0x5e7003; continue; } // 5e6ea8: jb 0x5e7003
        pc = 0x5e6eae; continue;
      case 0x5e6eae:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e6eae: mov edx, dword ptr [esp + 0x10]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e6eb2: test edx, edx
        if (!R.zf) { pc = 0x5e7003; continue; } // 5e6eb4: jne 0x5e7003
        pc = 0x5e6eba; continue;
      case 0x5e6eba:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 5e6eba: cmp al, 0x23
        if (!R.zf) { pc = 0x5e6f09; continue; } // 5e6ebc: jne 0x5e6f09
        pc = 0x5e6ebe; continue;
      case 0x5e6ebe:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffffc, 32)) | 0; // 5e6ebe: add ecx, -4
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 5e6ec1: cmp ebp, ecx
        if (!R.cL) { pc = 0x5e6f09; continue; } // 5e6ec3: jge 0x5e6f09
        pc = 0x5e6ec5; continue;
      case 0x5e6ec5:
        R.sub(R.m.u8(((R.ebx + R.ebp + 0x4) | 0) >>> 0), 0x23, 8); // 5e6ec5: cmp byte ptr [ebx + ebp + 4], 0x23
        if (!R.zf) { pc = 0x5e6f09; continue; } // 5e6eca: jne 0x5e6f09
        pc = 0x5e6ecc; continue;
      case 0x5e6ecc:
        R.ecx = (((R.m.u8(((R.ebx + R.ebp + 0x3) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e6ecc: movsx ecx, byte ptr [ebx + ebp + 3]
        R.edx = (((R.m.u8(((R.ebx + R.ebp + 0x2) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e6ed1: movsx edx, byte ptr [ebx + ebp + 2]
        R.eax = (((R.m.u8(((R.ebx + R.ebp + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e6ed6: movsx eax, byte ptr [ebx + ebp + 1]
        R.push(0x23); // 5e6edb: push 0x23
        R.push((R.ecx >>> 0)); // 5e6edd: push ecx
        R.ecx = (((R.m.u8(((R.ebx + R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 5e6ede: movsx ecx, byte ptr [ebx + ebp]
        R.push((R.edx >>> 0)); // 5e6ee2: push edx
        R.push((R.eax >>> 0)); // 5e6ee3: push eax
        R.push((R.ecx >>> 0)); // 5e6ee4: push ecx
        R.push(0x23); // 5e6ee5: push 0x23
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 5e6ee7: lea edx, [esp + 0x5c]
        R.push(0x99ec0c); // 5e6eeb: push 0x99ec0c
        R.push((R.edx >>> 0)); // 5e6ef0: push edx
        R.call(0x944c9f, { n: 8, thisEcx: false, calleeClean: false }); // 5e6ef1: call 0x944c9f
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e6ef6: mov eax, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5e6efa: add esp, 0x20
        R.ebp = (R.add((R.ebp >>> 0), 0x5, 32)) | 0; // 5e6efd: add ebp, 5
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5e6f00: add eax, 5
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e6f03: mov dword ptr [esp + 0x14], eax
        pc = 0x5e6f25; continue; // 5e6f07: jmp 0x5e6f25
      case 0x5e6f09:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e6f09: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 5e6f0d: lea ecx, [esp + 0x44]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e6f11: and eax, 0xff
        R.push((R.eax >>> 0)); // 5e6f16: push eax
        R.push(0x99ec1c); // 5e6f17: push 0x99ec1c
        R.push((R.ecx >>> 0)); // 5e6f1c: push ecx
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 5e6f1d: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5e6f22: add esp, 0xc
        pc = 0x5e6f25; continue;
      case 0x5e6f25:
        R.edi = (((R.esp + 0x44) | 0)) | 0; // 5e6f25: lea edi, [esp + 0x44]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6f29: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6f2c: xor eax, eax
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 5e6f2e: lea edx, [esp + 0x5c]
        R.str('repne scasb'); // 5e6f32: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e6f34: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6f36: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5e6f38: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5e6f3a: mov edi, edx
        R.edx = ((R.ecx >>> 0)) | 0; // 5e6f3c: mov edx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6f3e: or ecx, 0xffffffff
        R.str('repne scasb'); // 5e6f41: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6f43: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5e6f45: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e6f46: shr ecx, 2
        R.str('rep movsd'); // 5e6f49: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5e6f4b: mov ecx, edx
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 5e6f4d: lea eax, [esp + 0x5c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e6f51: and ecx, 3
        R.push((R.eax >>> 0)); // 5e6f54: push eax
        R.str('rep movsb'); // 5e6f55: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 5e6f57: mov ecx, dword ptr [esp + 0x2e8]
        R.push((R.ecx >>> 0)); // 5e6f5e: push ecx
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5e6f5f: call 0x5e5ad0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e6f64: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e6f68: add esp, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e6f6b: cmp eax, ecx
        if (R.cLE) { pc = 0x5e7003; continue; } // 5e6f6d: jle 0x5e7003
        pc = 0x5e6f73; continue;
      case 0x5e6f73:
        R.sub((R.ebp >>> 0), 0x6, 32); // 5e6f73: cmp ebp, 6
        R.edx = (((R.ebp + -0x1) | 0)) | 0; // 5e6f76: lea edx, [ebp - 1]
        if (R.cLE) { pc = 0x5e6fb7; continue; } // 5e6f79: jle 0x5e6fb7
        pc = 0x5e6f7b; continue;
      case 0x5e6f7b:
        R.sub(R.m.u8(((R.esp + R.ebp + 0x5b) | 0) >>> 0), 0x23, 8); // 5e6f7b: cmp byte ptr [esp + ebp + 0x5b], 0x23
        if (!R.zf) { pc = 0x5e6fb7; continue; } // 5e6f80: jne 0x5e6fb7
        pc = 0x5e6f82; continue;
      case 0x5e6f82:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e6f82: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6f86: or ecx, 0xffffffff
        R.edi = ((R.edx >>> 0)) | 0; // 5e6f89: mov edi, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6f8b: xor eax, eax
        R.str('repne scasb'); // 5e6f8d: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e6f8f: not ecx
        R.esi = (((R.esp + 0x1c4) | 0)) | 0; // 5e6f91: lea esi, [esp + 0x1c4]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6f98: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6f9a: mov eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5e6f9c: mov dword ptr [esp + 0x10], esi
        R.esi = ((R.edi >>> 0)) | 0; // 5e6fa0: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e6fa2: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e6fa6: shr ecx, 2
        R.str('rep movsd'); // 5e6fa9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6fab: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e6fad: and ecx, 3
        R.str('rep movsb'); // 5e6fb0: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.edx) | 0) >>> 0, 0x0); // 5e6fb2: mov byte ptr [edx], 0
        pc = 0x5e6ffb; continue; // 5e6fb5: jmp 0x5e6ffb
      case 0x5e6fb7:
        R.sub((R.ebp >>> 0), 0x1, 32); // 5e6fb7: cmp ebp, 1
        if (R.cLE) { pc = 0x5e6fc8; continue; } // 5e6fba: jle 0x5e6fc8
        pc = 0x5e6fbc; continue;
      case 0x5e6fbc:
        R.sub(R.m.u8(((R.esp + R.edx + 0x5c) | 0) >>> 0), 0x20, 8); // 5e6fbc: cmp byte ptr [esp + edx + 0x5c], 0x20
        if (R.zf) { pc = 0x5e6fc8; continue; } // 5e6fc1: je 0x5e6fc8
        pc = 0x5e6fc3; continue;
      case 0x5e6fc3:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e6fc3: dec edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e6fc4: test edx, edx
        if (!R.cLE) { pc = 0x5e6fbc; continue; } // 5e6fc6: jg 0x5e6fbc
        pc = 0x5e6fc8; continue;
      case 0x5e6fc8:
        R.edi = (((R.esp + R.edx + 0x5d) | 0)) | 0; // 5e6fc8: lea edi, [esp + edx + 0x5d]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e6fcc: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e6fcf: xor eax, eax
        R.esi = (((R.esp + 0x1c4) | 0)) | 0; // 5e6fd1: lea esi, [esp + 0x1c4]
        R.str('repne scasb'); // 5e6fd8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e6fda: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e6fdc: sub edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5e6fde: mov dword ptr [esp + 0x10], esi
        R.eax = ((R.ecx >>> 0)) | 0; // 5e6fe2: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5e6fe4: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e6fe6: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e6fea: shr ecx, 2
        R.str('rep movsd'); // 5e6fed: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e6fef: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e6ff1: and ecx, 3
        R.str('rep movsb'); // 5e6ff4: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.esp + R.edx + 0x5c) | 0) >>> 0, 0x0); // 5e6ff6: mov byte ptr [esp + edx + 0x5c], 0
        pc = 0x5e6ffb; continue;
      case 0x5e6ffb:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5e6ffb: mov dword ptr [esp + 0x10], 1
        pc = 0x5e7003; continue;
      case 0x5e7003:
        R.sub(R.m.u8(((R.ebx + R.ebp + -0x1) | 0) >>> 0), 0xa, 8); // 5e7003: cmp byte ptr [ebx + ebp - 1], 0xa
        if (R.zf) { pc = 0x5e701e; continue; } // 5e7008: je 0x5e701e
        pc = 0x5e700a; continue;
      case 0x5e700a:
        R.eax = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 5e700a: mov eax, dword ptr [esp + 0x2e0]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5e7011: test ah, 1
        if (R.zf) { pc = 0x5e7072; continue; } // 5e7014: je 0x5e7072
        pc = 0x5e7016; continue;
      case 0x5e7016:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7016: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e701a: test eax, eax
        if (R.zf) { pc = 0x5e7072; continue; } // 5e701c: je 0x5e7072
        pc = 0x5e701e; continue;
      case 0x5e701e:
        R.edi = (((R.esp + 0x5c) | 0)) | 0; // 5e701e: lea edi, [esp + 0x5c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e7022: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e7025: xor eax, eax
        R.str('repne scasb'); // 5e7027: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e7029: not ecx
        R.push((R.ecx >>> 0)); // 5e702b: push ecx
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5e702c: lea ecx, [esp + 0x60]
        R.push((R.ecx >>> 0)); // 5e7030: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e7031: mov ecx, dword ptr [esp + 0x20]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5e7035: call 0x68d0d0
        R.edi = (((R.esp + 0x1c4) | 0)) | 0; // 5e703a: lea edi, [esp + 0x1c4]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e7041: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e7044: xor eax, eax
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 5e7046: lea edx, [esp + 0x5c]
        R.str('repne scasb'); // 5e704a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e704c: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e704e: sub edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5e7050: mov dword ptr [esp + 0x10], 0
        R.eax = ((R.ecx >>> 0)) | 0; // 5e7058: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5e705a: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5e705c: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e705e: shr ecx, 2
        R.str('rep movsd'); // 5e7061: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e7063: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e7065: and ecx, 3
        R.str('rep movsb'); // 5e7068: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.esp + 0x1c4) | 0) >>> 0, 0x0); // 5e706a: mov byte ptr [esp + 0x1c4], 0
        pc = 0x5e7072; continue;
      case 0x5e7072:
        R.edi = ((R.ebx >>> 0)) | 0; // 5e7072: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e7074: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e7077: xor eax, eax
        R.str('repne scasb'); // 5e7079: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e707b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e707d: dec ecx
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 5e707e: cmp ebp, ecx
        if (!R.zf) { pc = 0x5e70aa; continue; } // 5e7080: jne 0x5e70aa
        pc = 0x5e7082; continue;
      case 0x5e7082:
        R.edi = (((R.esp + 0x5c) | 0)) | 0; // 5e7082: lea edi, [esp + 0x5c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e7086: or ecx, 0xffffffff
        R.str('repne scasb'); // 5e7089: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e708b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e708d: dec ecx
        if (R.zf) { pc = 0x5e70aa; continue; } // 5e708e: je 0x5e70aa
        pc = 0x5e7090; continue;
      case 0x5e7090:
        R.edi = (((R.esp + 0x5c) | 0)) | 0; // 5e7090: lea edi, [esp + 0x5c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e7094: or ecx, 0xffffffff
        R.str('repne scasb'); // 5e7097: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e7099: not ecx
        R.push((R.ecx >>> 0)); // 5e709b: push ecx
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 5e709c: lea ecx, [esp + 0x60]
        R.push((R.ecx >>> 0)); // 5e70a0: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e70a1: mov ecx, dword ptr [esp + 0x20]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5e70a5: call 0x68d0d0
        pc = 0x5e70aa; continue;
      case 0x5e70aa:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e70aa: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e70ae: inc ebp
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e70af: inc ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e70b0: mov dword ptr [esp + 0x14], ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e70b4: mov ecx, dword ptr [esp + 0x24]
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 5e70b8: cmp ebp, ecx
        if (R.cLE) { pc = 0x5e6e9e; continue; } // 5e70ba: jle 0x5e6e9e
        pc = 0x5e70c0; continue;
      case 0x5e70c0:
        R.sub(R.m.u32(((R.esp + 0x2f0) | 0) >>> 0), 0xffffffff, 32); // 5e70c0: cmp dword ptr [esp + 0x2f0], -1
        if (R.cLE) { pc = 0x5e70e2; continue; } // 5e70c8: jle 0x5e70e2
        pc = 0x5e70ca; continue;
      case 0x5e70ca:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e70ca: mov edx, dword ptr [esp + 0x18]
        R.sub(R.m.u16(((R.edx) | 0) >>> 0), 0x0, 16); // 5e70ce: cmp word ptr [edx], 0
        if (!R.zf) { pc = 0x5e70e2; continue; } // 5e70d2: jne 0x5e70e2
        pc = 0x5e70d4; continue;
      case 0x5e70d4:
        R.push(0x1); // 5e70d4: push 1
        R.push(0xad9c64); // 5e70d6: push 0xad9c64
        R.ecx = ((R.edx >>> 0)) | 0; // 5e70db: mov ecx, edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5e70dd: call 0x68d0d0
        pc = 0x5e70e2; continue;
      case 0x5e70e2:
        R.ebx = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 5e70e2: mov ebx, dword ptr [esp + 0x2e0]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 5e70e9: test bl, 2
        if (R.zf) { pc = 0x5e70fa; continue; } // 5e70ec: je 0x5e70fa
        pc = 0x5e70ee; continue;
      case 0x5e70ee:
        R.eax = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 5e70ee: mov eax, dword ptr [esp + 0x2d4]
        pc = 0x5e717d; continue; // 5e70f5: jmp 0x5e717d
      case 0x5e70fa:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e70fa: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 5e70fe: mov eax, dword ptr [0x9cc2c4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5e7103: cmp eax, -1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7106: mov cx, word ptr [ecx]
        R.eax = (((R.m.u16(((R.esp + 0x2e4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e7109: movsx eax, word ptr [esp + 0x2e4]
        if (R.zf) { pc = 0x5e7154; continue; } // 5e7111: je 0x5e7154
        pc = 0x5e7113; continue;
      case 0x5e7113:
        R.sub((R.eax >>> 0), 0x7, 32); // 5e7113: cmp eax, 7
        if (!R.cBE) { pc = 0x5e7150; continue; } // 5e7116: ja 0x5e7150
        pc = 0x5e7118; continue;
      case 0x5e7118:
        pc = [0x5e711f, 0x5e711f, 0x5e7126, 0x5e712d, 0x5e7134, 0x5e713b, 0x5e7142, 0x5e7149][R.eax >>> 0]; continue; // 5e7118: jmp dword ptr [eax*4 + 0x5e76ac]
      case 0x5e711f:
        R.eax = (0xf) | 0; // 5e711f: mov eax, 0xf
        pc = 0x5e7163; continue; // 5e7124: jmp 0x5e7163
      case 0x5e7126:
        R.eax = (0x12) | 0; // 5e7126: mov eax, 0x12
        pc = 0x5e7163; continue; // 5e712b: jmp 0x5e7163
      case 0x5e712d:
        R.eax = (0x15) | 0; // 5e712d: mov eax, 0x15
        pc = 0x5e7163; continue; // 5e7132: jmp 0x5e7163
      case 0x5e7134:
        R.eax = (0x18) | 0; // 5e7134: mov eax, 0x18
        pc = 0x5e7163; continue; // 5e7139: jmp 0x5e7163
      case 0x5e713b:
        R.eax = (0x1b) | 0; // 5e713b: mov eax, 0x1b
        pc = 0x5e7163; continue; // 5e7140: jmp 0x5e7163
      case 0x5e7142:
        R.eax = (0x27) | 0; // 5e7142: mov eax, 0x27
        pc = 0x5e7163; continue; // 5e7147: jmp 0x5e7163
      case 0x5e7149:
        R.eax = (0x2d) | 0; // 5e7149: mov eax, 0x2d
        pc = 0x5e7163; continue; // 5e714e: jmp 0x5e7163
      case 0x5e7150:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e7150: xor eax, eax
        pc = 0x5e7163; continue; // 5e7152: jmp 0x5e7163
      case 0x5e7154:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7154: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5e7157: shl edx, 8
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e715a: add edx, eax
        R.eax = (R.m.u32(((R.edx * 4 + 0xae1dac) | 0) >>> 0)) | 0; // 5e715c: mov eax, dword ptr [edx*4 + 0xae1dac]
        pc = 0x5e7163; continue;
      case 0x5e7163:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e7163: movsx ecx, cx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e7166: imul ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e7169: mov eax, dword ptr [esp + 0x28]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e716d: sub eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 5e716f: mov ecx, dword ptr [esp + 0x2d4]
        R.edx = R.eax < 0 ? -1 : 0; // 5e7176: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e7177: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e7179: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e717b: add eax, ecx
        pc = 0x5e717d; continue;
      case 0x5e717d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e717d: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e7181: mov dword ptr [esp + 0x14], eax
        R.edx = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 5e7185: mov edx, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5e7188: mov dword ptr [ecx + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5e718b: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5e7190: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e7192: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5e7194: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x5e767b; continue; } // 5e7198: je 0x5e767b
        pc = 0x5e719e; continue;
      case 0x5e719e:
        R.eax = ((R.ebx >>> 0)) | 0; // 5e719e: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x80, 32)) | 0; // 5e71a0: and eax, 0x80
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e71a5: mov dword ptr [esp + 0x24], eax
        pc = 0x5e71ba; continue; // 5e71a9: jmp 0x5e71ba
      case 0x5e71ab:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e71ab: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e71af: mov esi, dword ptr [esp + 0x10]
        R.ebx = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 5e71b3: mov ebx, dword ptr [esp + 0x2e0]
        pc = 0x5e71ba; continue;
      case 0x5e71ba:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e71ba: test eax, eax
        if (R.zf) { pc = 0x5e71e5; continue; } // 5e71bc: je 0x5e71e5
        pc = 0x5e71be; continue;
      case 0x5e71be:
        R.edi = ((R.esi >>> 0)) | 0; // 5e71be: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e71c0: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e71c3: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e71c5: xor edx, edx
        R.str('repne scasb'); // 5e71c7: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e71c9: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e71cb: dec ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e71cc: test ecx, ecx
        if (R.cLE) { pc = 0x5e71e5; continue; } // 5e71ce: jle 0x5e71e5
        pc = 0x5e71d0; continue;
      case 0x5e71d0:
        R.m.w8(((R.edx + R.esi) | 0) >>> 0, 0x2a); // 5e71d0: mov byte ptr [edx + esi], 0x2a
        R.edi = ((R.esi >>> 0)) | 0; // 5e71d4: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5e71d6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e71d9: xor eax, eax
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e71db: inc edx
        R.str('repne scasb'); // 5e71dc: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5e71de: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e71e0: dec ecx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5e71e1: cmp edx, ecx
        if (R.cL) { pc = 0x5e71d0; continue; } // 5e71e3: jl 0x5e71d0
        pc = 0x5e71e5; continue;
      case 0x5e71e5:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 5e71e5: test bl, 1
        if (R.zf) { pc = 0x5e71f3; continue; } // 5e71e8: je 0x5e71f3
        pc = 0x5e71ea; continue;
      case 0x5e71ea:
        R.ebx = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 5e71ea: mov ebx, dword ptr [esp + 0x2d0]
        pc = 0x5e724a; continue; // 5e71f1: jmp 0x5e724a
      case 0x5e71f3:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 5e71f3: test bl, 0x40
        if (R.zf) { pc = 0x5e721d; continue; } // 5e71f6: je 0x5e721d
        pc = 0x5e71f8; continue;
      case 0x5e71f8:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e71f8: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5e71fc: mov esi, dword ptr [esp + 0x2e4]
        R.push((R.eax >>> 0)); // 5e7203: push eax
        R.push((R.esi >>> 0)); // 5e7204: push esi
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5e7205: call 0x5e5ad0
        R.ebx = (R.m.u32(((R.esp + 0x2e0) | 0) >>> 0)) | 0; // 5e720a: mov ebx, dword ptr [esp + 0x2e0]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e7211: add esp, 8
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7214: sub ebx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e7216: inc ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5e7217: mov dword ptr [esp + 0x1c], ebx
        pc = 0x5e7255; continue; // 5e721b: jmp 0x5e7255
      case 0x5e721d:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e721d: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5e7221: mov edx, dword ptr [esp + 0x2e4]
        R.push((R.ecx >>> 0)); // 5e7228: push ecx
        R.push((R.edx >>> 0)); // 5e7229: push edx
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5e722a: call 0x5e5ad0
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e722f: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e7233: add esp, 8
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7236: sub ecx, eax
        R.eax = ((R.ecx >>> 0)) | 0; // 5e7238: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5e723a: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e723b: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 5e723d: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 5e723f: mov eax, dword ptr [esp + 0x2d0]
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 5e7246: sar ebx, 1
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7248: add ebx, eax
        pc = 0x5e724a; continue;
      case 0x5e724a:
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5e724a: mov esi, dword ptr [esp + 0x2e4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5e7251: mov dword ptr [esp + 0x1c], ebx
        pc = 0x5e7255; continue;
      case 0x5e7255:
        R.logic(R.m.u8(((R.esp + 0x2e0) | 0) >>> 0) & 0x20, 8); // 5e7255: test byte ptr [esp + 0x2e0], 0x20
        if (R.zf) { pc = 0x5e75db; continue; } // 5e725d: je 0x5e75db
        pc = 0x5e7263; continue;
      case 0x5e7263:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e7263: mov eax, dword ptr [esp + 0x28]
        R.ebp = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 5e7267: mov ebp, dword ptr [esp + 0x2d4]
        R.edx = R.eax < 0 ? -1 : 0; // 5e726e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e726f: sub eax, edx
        R.edi = (R.m.u32(((R.esp + 0x2d0) | 0) >>> 0)) | 0; // 5e7271: mov edi, dword ptr [esp + 0x2d0]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e7278: mov ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e727a: mov eax, dword ptr [esp + 0x20]
        R.edx = R.eax < 0 ? -1 : 0; // 5e727e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e727f: sub eax, edx
        R.edx = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e7281: mov edx, dword ptr [0xaebe0c]
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5e7287: sar ecx, 1
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e7289: sar eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5e728b: add ecx, ebp
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e728d: add eax, edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e728f: test edx, edx
        if (R.zf) { pc = 0x5e729a; continue; } // 5e7291: je 0x5e729a
        pc = 0x5e7293; continue;
      case 0x5e7293:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e7293: xor edi, edi
        pc = 0x5e7421; continue; // 5e7295: jmp 0x5e7421
      case 0x5e729a:
        R.edx = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e729a: mov edx, dword ptr [0xaebde4]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e72a0: test edx, edx
        if (!R.zf) { pc = 0x5e73bf; continue; } // 5e72a2: jne 0x5e73bf
        pc = 0x5e72a8; continue;
      case 0x5e72a8:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e72a8: xor edi, edi
        pc = 0x5e72aa; continue;
      case 0x5e72aa:
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e72aa: mov edx, dword ptr [0xae3168]
        R.ecx = ((R.edi >>> 0)) | 0; // 5e72b0: mov ecx, edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e72b2: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e72b8: mov eax, ecx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e72ba: lea esi, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e72bd: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e72bf: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e72c1: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e72c4: div esi
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e72c6: mov esi, dword ptr [0xae316c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e72cc: xor edx, edx
        R.ebx = (((R.esi + 0x1) | 0)) | 0; // 5e72ce: lea ebx, [esi + 1]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e72d1: mov byte ptr [esp + 0x40], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e72d5: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e72d7: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e72d9: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ebx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e72dc: div ebx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e72de: xor edx, edx
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e72e0: mov byte ptr [esp + 0x30], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e72e4: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e72e6: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e72ec: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e72ee: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e72f1: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e72f2: div ecx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e72f4: mov byte ptr [esp + 0x3c], al
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e72f8: mov eax, dword ptr [esp + 0x40]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e72fc: and eax, 0xff
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7301: lea edx, [eax + eax*4]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 5e7304: lea ecx, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 5e7307: lea ecx, [eax + ecx*2]
        R.eax = (0x51eb851f) | 0; // 5e730a: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e730f: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e7311: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e7313: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e7316: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e7318: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e731b: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e731d: mov eax, dword ptr [esp + 0x30]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e7321: and eax, 0xff
        R.ebx = ((R.edx >>> 0)) | 0; // 5e7326: mov ebx, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e7328: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5e732b: lea edx, [eax + ecx*8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e732e: lea ecx, [eax + edx*2]
        R.eax = (0x51eb851f) | 0; // 5e7331: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e7336: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e7338: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e733a: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e733d: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e733f: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7342: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e7344: mov eax, dword ptr [esp + 0x3c]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e7348: and eax, 0xff
        R.ebp = ((R.edx >>> 0)) | 0; // 5e734d: mov ebp, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e734f: lea ecx, [eax + eax*4]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5e7352: lea edx, [eax + ecx*8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 5e7355: lea ecx, [eax + edx*2]
        R.eax = (0x51eb851f) | 0; // 5e7358: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e735d: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e735f: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e7361: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e7364: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e7366: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7369: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e736b: cmp edx, 0xff
        if (R.cL) { pc = 0x5e7378; continue; } // 5e7371: jl 0x5e7378
        pc = 0x5e7373; continue;
      case 0x5e7373:
        R.edx = (0xff) | 0; // 5e7373: mov edx, 0xff
        pc = 0x5e7378; continue;
      case 0x5e7378:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e7378: cmp ebp, 0xff
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e737e: mov ecx, ebp
        if (R.cL) { pc = 0x5e7387; continue; } // 5e7380: jl 0x5e7387
        pc = 0x5e7382; continue;
      case 0x5e7382:
        R.ecx = (0xff) | 0; // 5e7382: mov ecx, 0xff
        pc = 0x5e7387; continue;
      case 0x5e7387:
        R.sub((R.ebx >>> 0), 0xff, 32); // 5e7387: cmp ebx, 0xff
        R.eax = ((R.ebx >>> 0)) | 0; // 5e738d: mov eax, ebx
        if (R.cL) { pc = 0x5e7396; continue; } // 5e738f: jl 0x5e7396
        pc = 0x5e7391; continue;
      case 0x5e7391:
        R.eax = (0xff) | 0; // 5e7391: mov eax, 0xff
        pc = 0x5e7396; continue;
      case 0x5e7396:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e7396: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e7432; continue; } // 5e739c: jne 0x5e7432
        pc = 0x5e73a2; continue;
      case 0x5e73a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e73a2: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e73a4: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e73a8: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e73ac: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e73af: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e73b5: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e73b7: shl eax, 3
        pc = 0x5e744d; continue; // 5e73ba: jmp 0x5e744d
      case 0x5e73bf:
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 5e73bf: lea edx, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 5e73c3: push edx
        R.push((R.ecx >>> 0)); // 5e73c4: push ecx
        R.push((R.eax >>> 0)); // 5e73c5: push eax
        R.push((R.ecx >>> 0)); // 5e73c6: push ecx
        R.push((R.eax >>> 0)); // 5e73c7: push eax
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e73c8: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e73cd: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e73d0: test eax, eax
        if (!R.zf) { pc = 0x5e73d8; continue; } // 5e73d2: jne 0x5e73d8
        pc = 0x5e73d4; continue;
      case 0x5e73d4:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e73d4: xor edi, edi
        pc = 0x5e7421; continue; // 5e73d6: jmp 0x5e7421
      case 0x5e73d8:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e73d8: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e73dd: push 0
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5e73df: lea edx, [esp + 0x15c]
        R.push(0x11); // 5e73e6: push 0x11
        R.push((R.edx >>> 0)); // 5e73e8: push edx
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 5e73e9: lea edx, [esp + 0x58]
        R.m.w32(((R.esp + 0x164) | 0) >>> 0, 0x6c); // 5e73ed: mov dword ptr [esp + 0x164], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e73f8: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e73fa: push edx
        R.push((R.eax >>> 0)); // 5e73fb: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e73fc: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e73ff: test eax, eax
        if (R.zf) { pc = 0x5e7407; continue; } // 5e7401: je 0x5e7407
        pc = 0x5e7403; continue;
      case 0x5e7403:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e7403: xor edi, edi
        pc = 0x5e7421; continue; // 5e7405: jmp 0x5e7421
      case 0x5e7407:
        R.eax = (R.m.u32(((R.esp + 0x17c) | 0) >>> 0)) | 0; // 5e7407: mov eax, dword ptr [esp + 0x17c]
        R.push(0x0); // 5e740e: push 0
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7410: mov di, word ptr [eax]
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e7413: mov eax, dword ptr [0xaebde4]
        R.push((R.eax >>> 0)); // 5e7418: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e7419: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e741b: call dword ptr [ecx + 0x80]
        pc = 0x5e7421; continue;
      case 0x5e7421:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e7421: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7426: test eax, eax
        if (R.zf) { pc = 0x5e72aa; continue; } // 5e7428: je 0x5e72aa
        pc = 0x5e742e; continue;
      case 0x5e742e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e742e: xor eax, eax
        pc = 0x5e7461; continue; // 5e7430: jmp 0x5e7461
      case 0x5e7432:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e7432: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e7436: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e743a: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e743f: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e7445: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e7448: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e744a: shl eax, 2
        pc = 0x5e744d; continue;
      case 0x5e744d:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e744d: mov ebx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5e7451: mov esi, dword ptr [esp + 0x2e4]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e7458: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e745b: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e745f: or eax, edx
        pc = 0x5e7461; continue;
      case 0x5e7461:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 5e7461: mov ecx, dword ptr [esp + 0x2f0]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7468: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5e746c: push ecx
        R.push((R.edx >>> 0)); // 5e746d: push edx
        R.push((R.eax >>> 0)); // 5e746e: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e746f: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e7473: inc eax
        R.push((R.esi >>> 0)); // 5e7474: push esi
        R.ecx = (((R.ebx + 0x1) | 0)) | 0; // 5e7475: lea ecx, [ebx + 1]
        R.push((R.eax >>> 0)); // 5e7478: push eax
        R.push((R.ecx >>> 0)); // 5e7479: push ecx
        R.call(0x5e5160, { n: 6, thisEcx: false, calleeClean: false }); // 5e747a: call 0x5e5160
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e747f: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e7484: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e7487: test eax, eax
        if (R.zf) { pc = 0x5e7492; continue; } // 5e7489: je 0x5e7492
        pc = 0x5e748b; continue;
      case 0x5e748b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e748b: xor eax, eax
        pc = 0x5e75c5; continue; // 5e748d: jmp 0x5e75c5
      case 0x5e7492:
        R.edx = (R.m.u32(((0xae3168) | 0) >>> 0)) | 0; // 5e7492: mov edx, dword ptr [0xae3168]
        R.ecx = ((R.edi >>> 0)) | 0; // 5e7498: mov ecx, edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5e749a: and ecx, 0xffff
        R.eax = ((R.ecx >>> 0)) | 0; // 5e74a0: mov eax, ecx
        R.esi = (((R.edx + 0x1) | 0)) | 0; // 5e74a2: lea esi, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 5e74a5: and eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e74a7: xor edx, edx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e74a9: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.esi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e74ac: div esi
        R.esi = (R.m.u32(((0xae316c) | 0) >>> 0)) | 0; // 5e74ae: mov esi, dword ptr [0xae316c]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e74b4: xor edx, edx
        R.edi = (((R.esi + 0x1) | 0)) | 0; // 5e74b6: lea edi, [esi + 1]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e74b9: mov byte ptr [esp + 0x34], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e74bd: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.esi >>> 0), 32)) | 0; // 5e74bf: and eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e74c1: shl eax, 8
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.edi >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e74c4: div edi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e74c6: xor edx, edx
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e74c8: mov byte ptr [esp + 0x38], al
        R.eax = ((R.ecx >>> 0)) | 0; // 5e74cc: mov eax, ecx
        R.ecx = (R.m.u32(((0xae3170) | 0) >>> 0)) | 0; // 5e74ce: mov ecx, dword ptr [0xae3170]
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e74d4: and eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e74d6: shl eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e74d9: inc ecx
        { const n = (BigInt(R.edx >>> 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((R.ecx >>> 0)); R.eax = Number(BigInt.asIntN(32, n / d)); R.edx = Number(BigInt.asIntN(32, n % d)); } // 5e74da: div ecx
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5e74dc: mov byte ptr [esp + 0x2c], al
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e74e0: mov eax, dword ptr [esp + 0x34]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e74e4: and eax, 0xff
        R.ecx = ((R.eax >>> 0)) | 0; // 5e74e9: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e74eb: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e74ee: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e74f0: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e74f5: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e74f7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e74f9: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e74fc: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e74fe: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7501: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e7503: mov eax, dword ptr [esp + 0x38]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e7507: and eax, 0xff
        R.ebp = ((R.edx >>> 0)) | 0; // 5e750c: mov ebp, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e750e: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e7510: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7513: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e7515: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e751a: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e751c: imul ecx
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e751e: mov eax, dword ptr [esp + 0x2c]
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e7522: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5e7525: mov ecx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5e7527: and eax, 0xff
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5e752c: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e752f: add edx, ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5e7531: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 5e7533: shl ecx, 5
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7536: add ecx, eax
        R.eax = (0x51eb851f) | 0; // 5e7538: mov eax, 0x51eb851f
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e753d: shl ecx, 1
        R.edi = ((R.edx >>> 0)) | 0; // 5e753f: mov edi, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5e7541: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5e7543: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5e7546: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5e7548: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e754b: add edx, eax
        R.sub((R.edx >>> 0), 0xff, 32); // 5e754d: cmp edx, 0xff
        if (R.cL) { pc = 0x5e755a; continue; } // 5e7553: jl 0x5e755a
        pc = 0x5e7555; continue;
      case 0x5e7555:
        R.edx = (0xff) | 0; // 5e7555: mov edx, 0xff
        pc = 0x5e755a; continue;
      case 0x5e755a:
        R.sub((R.edi >>> 0), 0xff, 32); // 5e755a: cmp edi, 0xff
        R.ecx = ((R.edi >>> 0)) | 0; // 5e7560: mov ecx, edi
        if (R.cL) { pc = 0x5e7569; continue; } // 5e7562: jl 0x5e7569
        pc = 0x5e7564; continue;
      case 0x5e7564:
        R.ecx = (0xff) | 0; // 5e7564: mov ecx, 0xff
        pc = 0x5e7569; continue;
      case 0x5e7569:
        R.sub((R.ebp >>> 0), 0xff, 32); // 5e7569: cmp ebp, 0xff
        R.eax = ((R.ebp >>> 0)) | 0; // 5e756f: mov eax, ebp
        if (R.cL) { pc = 0x5e7578; continue; } // 5e7571: jl 0x5e7578
        pc = 0x5e7573; continue;
      case 0x5e7573:
        R.eax = (0xff) | 0; // 5e7573: mov eax, 0xff
        pc = 0x5e7578; continue;
      case 0x5e7578:
        R.sub((R.esi >>> 0), 0x7e0, 32); // 5e7578: cmp esi, 0x7e0
        if (!R.zf) { pc = 0x5e759a; continue; } // 5e757e: jne 0x5e759a
        pc = 0x5e7580; continue;
      case 0x5e7580:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 5e7580: and al, 0xf8
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e7582: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e7586: movzx cx, cl
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e758a: shl eax, 5
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffc, 32)) | 0; // 5e758d: and ecx, 0xfffc
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e7593: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 5e7595: shl eax, 3
        pc = 0x5e75b5; continue; // 5e7598: jmp 0x5e75b5
      case 0x5e759a:
        R.eax = ((R.eax & 0xffff0000) | (((((R.eax >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e759a: movzx ax, al
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ecx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e759e: movzx cx, cl
        R.eax = (R.logic((R.eax >>> 0) & 0xfff8, 32)) | 0; // 5e75a2: and eax, 0xfff8
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff8, 32)) | 0; // 5e75a7: and ecx, 0xfff8
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e75ad: shl eax, 5
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 5e75b0: or eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5e75b2: shl eax, 2
        pc = 0x5e75b5; continue;
      case 0x5e75b5:
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 5e75b5: mov esi, dword ptr [esp + 0x2e4]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 5e75bc: shr dl, 3
        R.edx = ((R.edx & 0xffff0000) | (((((R.edx >>> 0) & 0xff)) & 0xffff) << 0)) | 0; // 5e75bf: movzx dx, dl
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 5e75c3: or eax, edx
        pc = 0x5e75c5; continue;
      case 0x5e75c5:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 5e75c5: mov ecx, dword ptr [esp + 0x2f0]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e75cc: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5e75d0: push ecx
        R.push((R.edx >>> 0)); // 5e75d1: push edx
        R.push((R.eax >>> 0)); // 5e75d2: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e75d3: mov eax, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 5e75d7: push esi
        R.push((R.eax >>> 0)); // 5e75d8: push eax
        pc = 0x5e75f6; continue; // 5e75d9: jmp 0x5e75f6
      case 0x5e75db:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 5e75db: mov ecx, dword ptr [esp + 0x2f0]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e75e2: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x2e8) | 0) >>> 0)) | 0; // 5e75e6: mov eax, dword ptr [esp + 0x2e8]
        R.push((R.ecx >>> 0)); // 5e75ed: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e75ee: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 5e75f2: push edx
        R.push((R.eax >>> 0)); // 5e75f3: push eax
        R.push((R.esi >>> 0)); // 5e75f4: push esi
        R.push((R.ecx >>> 0)); // 5e75f5: push ecx
        pc = 0x5e75f6; continue;
      case 0x5e75f6:
        R.push((R.ebx >>> 0)); // 5e75f6: push ebx
        R.call(0x5e5160, { n: 6, thisEcx: false, calleeClean: false }); // 5e75f7: call 0x5e5160
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 5e75fc: mov eax, dword ptr [0x9cc2c4]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e7601: add esp, 0x18
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5e7604: cmp eax, -1
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5e7607: movsx eax, si
        if (R.zf) { pc = 0x5e764d; continue; } // 5e760a: je 0x5e764d
        pc = 0x5e760c; continue;
      case 0x5e760c:
        R.sub((R.eax >>> 0), 0x7, 32); // 5e760c: cmp eax, 7
        if (!R.cBE) { pc = 0x5e7649; continue; } // 5e760f: ja 0x5e7649
        pc = 0x5e7611; continue;
      case 0x5e7611:
        pc = [0x5e7618, 0x5e7618, 0x5e761f, 0x5e7626, 0x5e762d, 0x5e7634, 0x5e763b, 0x5e7642][R.eax >>> 0]; continue; // 5e7611: jmp dword ptr [eax*4 + 0x5e76cc]
      case 0x5e7618:
        R.eax = (0xf) | 0; // 5e7618: mov eax, 0xf
        pc = 0x5e765c; continue; // 5e761d: jmp 0x5e765c
      case 0x5e761f:
        R.eax = (0x12) | 0; // 5e761f: mov eax, 0x12
        pc = 0x5e765c; continue; // 5e7624: jmp 0x5e765c
      case 0x5e7626:
        R.eax = (0x15) | 0; // 5e7626: mov eax, 0x15
        pc = 0x5e765c; continue; // 5e762b: jmp 0x5e765c
      case 0x5e762d:
        R.eax = (0x18) | 0; // 5e762d: mov eax, 0x18
        pc = 0x5e765c; continue; // 5e7632: jmp 0x5e765c
      case 0x5e7634:
        R.eax = (0x1b) | 0; // 5e7634: mov eax, 0x1b
        pc = 0x5e765c; continue; // 5e7639: jmp 0x5e765c
      case 0x5e763b:
        R.eax = (0x27) | 0; // 5e763b: mov eax, 0x27
        pc = 0x5e765c; continue; // 5e7640: jmp 0x5e765c
      case 0x5e7642:
        R.eax = (0x2d) | 0; // 5e7642: mov eax, 0x2d
        pc = 0x5e765c; continue; // 5e7647: jmp 0x5e765c
      case 0x5e7649:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e7649: xor eax, eax
        pc = 0x5e765c; continue; // 5e764b: jmp 0x5e765c
      case 0x5e764d:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5e764d: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5e7650: shl edx, 8
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7653: add edx, eax
        R.eax = (R.m.u32(((R.edx * 4 + 0xae1dac) | 0) >>> 0)) | 0; // 5e7655: mov eax, dword ptr [edx*4 + 0xae1dac]
        pc = 0x5e765c; continue;
      case 0x5e765c:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e765c: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e7660: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e7664: add edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e7666: mov dword ptr [esp + 0x14], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5e766a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e766f: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e7671: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5e71ab; continue; } // 5e7675: jne 0x5e71ab
        pc = 0x5e767b; continue;
      case 0x5e767b:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e767b: mov esi, dword ptr [esp + 0x18]
        R.ebp = (R.pop()) | 0; // 5e767f: pop ebp
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e7680: test esi, esi
        if (R.zf) { pc = 0x5e7694; continue; } // 5e7682: je 0x5e7694
        pc = 0x5e7684; continue;
      case 0x5e7684:
        R.ecx = ((R.esi >>> 0)) | 0; // 5e7684: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5e7686: call 0x68d040
        R.push((R.esi >>> 0)); // 5e768b: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5e768c: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e7691: add esp, 4
        pc = 0x5e7694; continue;
      case 0x5e7694:
        R.ecx = (R.m.u32(((R.esp + 0x2bc) | 0) >>> 0)) | 0; // 5e7694: mov ecx, dword ptr [esp + 0x2bc]
        R.edi = (R.pop()) | 0; // 5e769b: pop edi
        R.esi = (R.pop()) | 0; // 5e769c: pop esi
        R.ebx = (R.pop()) | 0; // 5e769d: pop ebx
        /* fs */ // 5e769e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2bc, 32)) | 0; // 5e76a5: add esp, 0x2bc
        return R.ret(0); // 5e76ab: ret 
      default: throw new Error(`f_5e6d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
