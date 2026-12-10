// 0x5a9cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 54cfe0=1, 5ac3b0=0t, 5aee90=0, 5af390=0, 5e8290=9, 66f4e0=0, 68d020=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a9cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a9cf0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a9cf0:
        R.push(0xffffffff); // 5a9cf0: push -1
        R.push(0x9595aa); // 5a9cf2: push 0x9595aa
        R.eax = (0) | 0; // 5a9cf7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a9cfd: push eax
        /* fs */ // 5a9cfe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6ec, 32)) | 0; // 5a9d05: sub esp, 0x6ec
        R.eax = (R.m.u32(((R.esp + 0x700) | 0) >>> 0)) | 0; // 5a9d0b: mov eax, dword ptr [esp + 0x700]
        R.push((R.ebx >>> 0)); // 5a9d12: push ebx
        R.push((R.ebp >>> 0)); // 5a9d13: push ebp
        R.push((R.esi >>> 0)); // 5a9d14: push esi
        R.push((R.edi >>> 0)); // 5a9d15: push edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5a9d16: xor ebp, ebp
        R.edi = ((R.ecx >>> 0)) | 0; // 5a9d18: mov edi, ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5a9d1a: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5a9d1c: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x5a9e13; continue; } // 5a9d20: jne 0x5a9e13
        pc = 0x5a9d26; continue;
      case 0x5a9d26:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x714) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9d26: mov al, byte ptr [esp + 0x714]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a9d2d: test al, al
        if (R.zf) { pc = 0x5a9e1b; continue; } // 5a9d2f: je 0x5a9e1b
        pc = 0x5a9d35; continue;
      case 0x5a9d35:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5a9d35: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5a9d39: push eax
        R.push(0xc8); // 5a9d3a: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 5a9d3f: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9d45: test eax, eax
        if (R.zf) { pc = 0x5a9dcd; continue; } // 5a9d47: je 0x5a9dcd
        pc = 0x5a9d4d; continue;
      case 0x5a9d4d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9d4d: mov al, byte ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a9d51: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a9d53: test al, al
        if (R.zf) { pc = 0x5a9dcd; continue; } // 5a9d55: je 0x5a9dcd
        pc = 0x5a9d57; continue;
      case 0x5a9d57:
        R.esi = (((R.esp + 0x1c) | 0)) | 0; // 5a9d57: lea esi, [esp + 0x1c]
        pc = 0x5a9d5b; continue;
      case 0x5a9d5b:
        R.push((R.esi >>> 0)); // 5a9d5b: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 5a9d5c: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 5a9d62: cmp eax, 5
        if (!R.zf) { pc = 0x5a9dbb; continue; } // 5a9d65: jne 0x5a9dbb
        pc = 0x5a9d67; continue;
      case 0x5a9d67:
        R.push(0x65); // 5a9d67: push 0x65
        R.push(0x78); // 5a9d69: push 0x78
        R.push(0x65); // 5a9d6b: push 0x65
        R.push(0x2e); // 5a9d6d: push 0x2e
        R.push(0x32); // 5a9d6f: push 0x32
        R.push(0x30); // 5a9d71: push 0x30
        R.push(0x31); // 5a9d73: push 0x31
        R.push(0x30); // 5a9d75: push 0x30
        R.push(0x6d); // 5a9d77: push 0x6d
        R.push(0x63); // 5a9d79: push 0x63
        R.push((R.esi >>> 0)); // 5a9d7b: push esi
        R.ecx = (((R.esp + 0x410) | 0)) | 0; // 5a9d7c: lea ecx, [esp + 0x410]
        R.push(0x987e00); // 5a9d83: push 0x987e00
        R.push((R.ecx >>> 0)); // 5a9d88: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5a9d89: call 0x944c9f
        R.edx = (((R.esp + 0x61c) | 0)) | 0; // 5a9d8e: lea edx, [esp + 0x61c]
        R.push((R.ebp >>> 0)); // 5a9d95: push ebp
        R.eax = (((R.esp + 0x41c) | 0)) | 0; // 5a9d96: lea eax, [esp + 0x41c]
        R.push((R.edx >>> 0)); // 5a9d9d: push edx
        R.push((R.eax >>> 0)); // 5a9d9e: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 5a9d9f: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5a9da4: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9da7: test eax, eax
        if (R.zf) { pc = 0x5a9e1b; continue; } // 5a9da9: je 0x5a9e1b
        pc = 0x5a9dab; continue;
      case 0x5a9dab:
        R.ecx = (((R.esp + 0x5e8) | 0)) | 0; // 5a9dab: lea ecx, [esp + 0x5e8]
        R.push((R.ecx >>> 0)); // 5a9db2: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 5a9db3: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a9db8: add esp, 4
        pc = 0x5a9dbb; continue;
      case 0x5a9dbb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5a9dbb: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a9dbe: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9dc1: mov al, byte ptr [esp + edx + 0x1c]
        R.esi = (((R.esp + R.edx + 0x1c) | 0)) | 0; // 5a9dc5: lea esi, [esp + edx + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a9dc9: test al, al
        if (!R.zf) { pc = 0x5a9d5b; continue; } // 5a9dcb: jne 0x5a9d5b
        pc = 0x5a9dcd; continue;
      case 0x5a9dcd:
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 5a9dcd: lea eax, [esp + 0x1e4]
        R.push(0x987df4); // 5a9dd4: push 0x987df4
        R.push((R.eax >>> 0)); // 5a9dd9: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5a9dda: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a9ddf: add esp, 8
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 5a9de2: lea ecx, [esp + 0xe4]
        R.push(0x987dc4); // 5a9de9: push 0x987dc4
        R.push((R.ecx >>> 0)); // 5a9dee: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5a9def: call 0x66f4e0
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 5a9df4: lea edx, [esp + 0xec]
        R.push(0x1); // 5a9dfb: push 1
        R.eax = (((R.esp + 0x1f0) | 0)) | 0; // 5a9dfd: lea eax, [esp + 0x1f0]
        R.push((R.edx >>> 0)); // 5a9e04: push edx
        R.push((R.eax >>> 0)); // 5a9e05: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 5a9e06: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a9e0b: add esp, 0x14
        pc = 0x5a9d35; continue; // 5a9e0e: jmp 0x5a9d35
      case 0x5a9e13:
        R.m.w32(((R.edi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5a9e13: mov dword ptr [edi + 0x112c], eax
        pc = 0x5a9e21; continue; // 5a9e19: jmp 0x5a9e21
      case 0x5a9e1b:
        R.m.w32(((R.edi + 0x112c) | 0) >>> 0, (R.ebp >>> 0)); // 5a9e1b: mov dword ptr [edi + 0x112c], ebp
        pc = 0x5a9e21; continue;
      case 0x5a9e21:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x714) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9e21: mov al, byte ptr [esp + 0x714]
        R.m.w32(((R.edi + 0x1128) | 0) >>> 0, (R.ebp >>> 0)); // 5a9e28: mov dword ptr [edi + 0x1128], ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a9e2e: test al, al
        R.m.w8(((R.edi + 0x1183) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a9e30: mov byte ptr [edi + 0x1183], al
        if (R.zf) { pc = 0x5a9e53; continue; } // 5a9e36: je 0x5a9e53
        pc = 0x5a9e38; continue;
      case 0x5a9e38:
        R.call(0x5aee90, { n: 0, thisEcx: false, calleeClean: false }); // 5a9e38: call 0x5aee90
        R.eax = (R.m.u32(((0xdd7110) | 0) >>> 0)) | 0; // 5a9e3d: mov eax, dword ptr [0xdd7110]
        R.edx = R.eax < 0 ? -1 : 0; // 5a9e42: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5a9e43: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5a9e45: sub eax, edx
        R.sub((R.eax >>> 0), 0x3e030, 32); // 5a9e47: cmp eax, 0x3e030
        if (R.cL) { pc = 0x5a9e53; continue; } // 5a9e4c: jl 0x5a9e53
        pc = 0x5a9e4e; continue;
      case 0x5a9e4e:
        R.call(0x5af390, { n: 0, thisEcx: false, calleeClean: false }); // 5a9e4e: call 0x5af390
        pc = 0x5a9e53; continue;
      case 0x5a9e53:
        R.eax = (R.m.u32(((R.esp + 0x70c) | 0) >>> 0)) | 0; // 5a9e53: mov eax, dword ptr [esp + 0x70c]
        R.push((R.eax >>> 0)); // 5a9e5a: push eax
        R.m.w16(((R.edi + 0x1130) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a9e5b: mov word ptr [edi + 0x1130], ax
        R.call(0x54cfe0, { n: 1, thisEcx: false, calleeClean: false }); // 5a9e62: call 0x54cfe0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a9e67: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9e6a: test eax, eax
        if (R.zf) { pc = 0x5a9e86; continue; } // 5a9e6c: je 0x5a9e86
        pc = 0x5a9e6e; continue;
      case 0x5a9e6e:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5a9e6e: xor esi, esi
        R.m.w8(((R.edi + 0x1132) | 0) >>> 0, 0x1); // 5a9e70: mov byte ptr [edi + 0x1132], 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9e77: mov cl, byte ptr [0xb64738]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5a9e7d: mov dword ptr [esp + 0x14], esi
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5a9e81: or ebp, 0xffffffff
        pc = 0x5a9ea2; continue; // 5a9e84: jmp 0x5a9ea2
      case 0x5a9e86:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5a9e86: xor esi, esi
        R.m.w8(((R.edi + 0x1132) | 0) >>> 0, 0x0); // 5a9e88: mov byte ptr [edi + 0x1132], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9e8f: mov cl, byte ptr [0xb64738]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5a9e95: mov dword ptr [esp + 0x14], esi
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5a9e99: or ebp, 0xffffffff
        pc = 0x5a9ea2; continue; // 5a9e9c: jmp 0x5a9ea2
      case 0x5a9e9e:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5a9e9e: mov edi, dword ptr [esp + 0x10]
        pc = 0x5a9ea2; continue;
      case 0x5a9ea2:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a9ea2: movsx eax, si
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5a9ea5: lea edx, [eax + eax*2]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a9ea8: movsx eax, cl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5a9eab: shl eax, 2
        R.push((R.eax >>> 0)); // 5a9eae: push eax
        R.edi = (((R.edi + R.edx * 4) | 0)) | 0; // 5a9eaf: lea edi, [edi + edx*4]
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 5a9eb2: call 0x944e46
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5a9eb7: mov dword ptr [edi], eax
        R.ecx = (((R.m.u8(((0xb64738) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a9eb9: movsx ecx, byte ptr [0xb64738]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5a9ec0: shl ecx, 2
        R.push((R.ecx >>> 0)); // 5a9ec3: push ecx
        R.call(0x944e46, { n: 0, thisEcx: false, calleeClean: false }); // 5a9ec4: call 0x944e46
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5a9ec9: mov dword ptr [edi + 4], eax
        R.edx = (((R.m.u8(((0xb64738) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a9ecc: movsx edx, byte ptr [0xb64738]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 5a9ed3: shl edx, 2
        R.push((R.edx >>> 0)); // 5a9ed6: push edx
        R.call(0x944e46, { n: 3, thisEcx: false, calleeClean: false }); // 5a9ed7: call 0x944e46
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5a9edc: mov dword ptr [edi + 8], eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a9edf: mov ecx, dword ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a9ee1: add esp, 0xc
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a9ee4: test ecx, ecx
        if (R.zf) { pc = 0x5aa08f; continue; } // 5a9ee6: je 0x5aa08f
        pc = 0x5a9eec; continue;
      case 0x5a9eec:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5a9eec: mov ecx, dword ptr [edi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a9eef: test ecx, ecx
        if (R.zf) { pc = 0x5aa08f; continue; } // 5a9ef1: je 0x5aa08f
        pc = 0x5a9ef7; continue;
      case 0x5a9ef7:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9ef7: test eax, eax
        if (R.zf) { pc = 0x5aa08f; continue; } // 5a9ef9: je 0x5aa08f
        pc = 0x5a9eff; continue;
      case 0x5a9eff:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9eff: mov cl, byte ptr [0xb64738]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5a9f05: xor ebx, ebx
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5a9f07: test cl, cl
        if (R.cLE) { pc = 0x5a9fe5; continue; } // 5a9f09: jle 0x5a9fe5
        pc = 0x5a9f0f; continue;
      case 0x5a9f0f:
        R.push(0xe); // 5a9f0f: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a9f11: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a9f16: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a9f19: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9f1d: test eax, eax
        R.m.w32(((R.esp + 0x704) | 0) >>> 0, 0x0); // 5a9f1f: mov dword ptr [esp + 0x704], 0
        if (R.zf) { pc = 0x5a9f35; continue; } // 5a9f2a: je 0x5a9f35
        pc = 0x5a9f2c; continue;
      case 0x5a9f2c:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a9f2c: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a9f2e: call 0x68d020
        pc = 0x5a9f37; continue; // 5a9f33: jmp 0x5a9f37
      case 0x5a9f35:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9f35: xor eax, eax
        pc = 0x5a9f37; continue;
      case 0x5a9f37:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a9f37: mov ecx, dword ptr [edi]
        R.push(0xe); // 5a9f39: push 0xe
        R.esi = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a9f3b: movsx esi, bx
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 5a9f3e: shl esi, 2
        R.m.w32(((R.esp + 0x708) | 0) >>> 0, (R.ebp >>> 0)); // 5a9f41: mov dword ptr [esp + 0x708], ebp
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5a9f48: mov dword ptr [ecx + esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a9f4b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a9f50: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a9f53: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9f57: test eax, eax
        R.m.w32(((R.esp + 0x704) | 0) >>> 0, 0x1); // 5a9f59: mov dword ptr [esp + 0x704], 1
        if (R.zf) { pc = 0x5a9f6f; continue; } // 5a9f64: je 0x5a9f6f
        pc = 0x5a9f66; continue;
      case 0x5a9f66:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a9f66: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a9f68: call 0x68d020
        pc = 0x5a9f71; continue; // 5a9f6d: jmp 0x5a9f71
      case 0x5a9f6f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9f6f: xor eax, eax
        pc = 0x5a9f71; continue;
      case 0x5a9f71:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5a9f71: mov edx, dword ptr [edi + 4]
        R.push(0xe); // 5a9f74: push 0xe
        R.m.w32(((R.esp + 0x708) | 0) >>> 0, (R.ebp >>> 0)); // 5a9f76: mov dword ptr [esp + 0x708], ebp
        R.m.w32(((R.esi + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5a9f7d: mov dword ptr [esi + edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a9f80: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a9f85: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a9f88: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a9f8c: test eax, eax
        R.m.w32(((R.esp + 0x704) | 0) >>> 0, 0x2); // 5a9f8e: mov dword ptr [esp + 0x704], 2
        if (R.zf) { pc = 0x5a9fa4; continue; } // 5a9f99: je 0x5a9fa4
        pc = 0x5a9f9b; continue;
      case 0x5a9f9b:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a9f9b: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a9f9d: call 0x68d020
        pc = 0x5a9fa6; continue; // 5a9fa2: jmp 0x5a9fa6
      case 0x5a9fa4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a9fa4: xor eax, eax
        pc = 0x5a9fa6; continue;
      case 0x5a9fa6:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5a9fa6: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.esp + 0x704) | 0) >>> 0, (R.ebp >>> 0)); // 5a9fa9: mov dword ptr [esp + 0x704], ebp
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5a9fb0: mov dword ptr [ecx + esi], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5a9fb3: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.edx + R.esi) | 0) >>> 0), 0x0, 32); // 5a9fb5: cmp dword ptr [edx + esi], 0
        if (R.zf) { pc = 0x5aa01d; continue; } // 5a9fb9: je 0x5aa01d
        pc = 0x5a9fbb; continue;
      case 0x5a9fbb:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5a9fbb: mov eax, dword ptr [edi + 4]
        R.sub(R.m.u32(((R.esi + R.eax) | 0) >>> 0), 0x0, 32); // 5a9fbe: cmp dword ptr [esi + eax], 0
        if (R.zf) { pc = 0x5aa01d; continue; } // 5a9fc2: je 0x5aa01d
        pc = 0x5a9fc4; continue;
      case 0x5a9fc4:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5a9fc4: mov ecx, dword ptr [edi + 8]
        R.sub(R.m.u32(((R.ecx + R.esi) | 0) >>> 0), 0x0, 32); // 5a9fc7: cmp dword ptr [ecx + esi], 0
        if (R.zf) { pc = 0x5aa01d; continue; } // 5a9fcb: je 0x5aa01d
        pc = 0x5a9fcd; continue;
      case 0x5a9fcd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a9fcd: mov cl, byte ptr [0xb64738]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5a9fd3: inc ebx
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5a9fd4: movsx dx, cl
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5a9fd8: cmp bx, dx
        if (R.cL) { pc = 0x5a9f0f; continue; } // 5a9fdb: jl 0x5a9f0f
        pc = 0x5a9fe1; continue;
      case 0x5a9fe1:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5a9fe1: mov esi, dword ptr [esp + 0x14]
        pc = 0x5a9fe5; continue;
      case 0x5a9fe5:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5a9fe5: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x16e, 16); // 5a9fe6: cmp si, 0x16e
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5a9feb: mov dword ptr [esp + 0x14], esi
        if (R.cL) { pc = 0x5a9e9e; continue; } // 5a9fef: jl 0x5a9e9e
        pc = 0x5a9ff5; continue;
      case 0x5a9ff5:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5a9ff5: mov esi, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 5a9ff9: mov ecx, esi
        R.call(0x5ac3b0, { n: 0, thisEcx: true, calleeClean: false }); // 5a9ffb: call 0x5ac3b0
        R.eax = ((R.esi >>> 0)) | 0; // 5aa000: mov eax, esi
        pc = 0x5aa002; continue;
      case 0x5aa002:
        R.ecx = (R.m.u32(((R.esp + 0x6fc) | 0) >>> 0)) | 0; // 5aa002: mov ecx, dword ptr [esp + 0x6fc]
        R.edi = (R.pop()) | 0; // 5aa009: pop edi
        R.esi = (R.pop()) | 0; // 5aa00a: pop esi
        R.ebp = (R.pop()) | 0; // 5aa00b: pop ebp
        R.ebx = (R.pop()) | 0; // 5aa00c: pop ebx
        /* fs */ // 5aa00d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x6f8, 32)) | 0; // 5aa014: add esp, 0x6f8
        return R.ret(3); // 5aa01a: ret 0xc
      case 0x5aa01d:
        R.eax = (((R.esp + 0x4e8) | 0)) | 0; // 5aa01d: lea eax, [esp + 0x4e8]
        R.ecx = (((R.esp + 0x2e4) | 0)) | 0; // 5aa024: lea ecx, [esp + 0x2e4]
        R.push((R.eax >>> 0)); // 5aa02b: push eax
        R.push((R.ecx >>> 0)); // 5aa02c: push ecx
        R.push(0x0); // 5aa02d: push 0
        R.push(0x0); // 5aa02f: push 0
        R.push(0x9cc208); // 5aa031: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aa036: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aa03b: add esp, 0x14
        R.edx = (((R.esp + 0x4e8) | 0)) | 0; // 5aa03e: lea edx, [esp + 0x4e8]
        R.eax = (((R.esp + 0x2e4) | 0)) | 0; // 5aa045: lea eax, [esp + 0x2e4]
        R.push(0xba); // 5aa04c: push 0xba
        R.push((R.edx >>> 0)); // 5aa051: push edx
        R.push((R.eax >>> 0)); // 5aa052: push eax
        pc = 0x5aa053; continue;
      case 0x5aa053:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aa053: call 0x90d130
        R.push((R.eax >>> 0)); // 5aa058: push eax
        R.push(0x9870e8); // 5aa059: push 0x9870e8
        R.push(0xae24d0); // 5aa05e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aa063: call 0x944c9f
        R.push(0x0); // 5aa068: push 0
        R.push(0xae24d0); // 5aa06a: push 0xae24d0
        R.push(0x9870e0); // 5aa06f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aa074: call 0x5e8290
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5aa079: mov eax, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aa07d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5aa080: mov dword ptr [0xb67a34], 0
        pc = 0x5aa002; continue; // 5aa08a: jmp 0x5aa002
      case 0x5aa08f:
        R.ecx = (((R.esp + 0x1e4) | 0)) | 0; // 5aa08f: lea ecx, [esp + 0x1e4]
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 5aa096: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 5aa09d: push ecx
        R.push((R.edx >>> 0)); // 5aa09e: push edx
        R.push(0x0); // 5aa09f: push 0
        R.push(0x0); // 5aa0a1: push 0
        R.push(0x9cc208); // 5aa0a3: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aa0a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aa0ad: add esp, 0x14
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 5aa0b0: lea eax, [esp + 0x1e4]
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 5aa0b7: lea ecx, [esp + 0xe4]
        R.push(0xaf); // 5aa0be: push 0xaf
        R.push((R.eax >>> 0)); // 5aa0c3: push eax
        R.push((R.ecx >>> 0)); // 5aa0c4: push ecx
        pc = 0x5aa053; continue; // 5aa0c5: jmp 0x5aa053
      default: throw new Error(`f_5a9cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
