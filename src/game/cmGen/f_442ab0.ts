// 0x442ab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 443cd0=1tc, 4c0aa0=16, 4c0c10=1, 58e280=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_442ab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x442ab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x442ab0:
        R.eax = (0) | 0; // 442ab0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 442ab6: push -1
        R.push(0x954f0c); // 442ab8: push 0x954f0c
        R.push((R.eax >>> 0)); // 442abd: push eax
        /* fs */ // 442abe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6e4, 32)) | 0; // 442ac5: sub esp, 0x6e4
        R.push((R.ebx >>> 0)); // 442acb: push ebx
        R.push((R.ebp >>> 0)); // 442acc: push ebp
        R.push((R.esi >>> 0)); // 442acd: push esi
        R.push((R.edi >>> 0)); // 442ace: push edi
        R.edi = (0x5858e8) | 0; // 442acf: mov edi, dword ptr [0x967100]
        R.ebp = ((R.ecx >>> 0)) | 0; // 442ad5: mov ebp, ecx
        pc = 0x442ad7; continue;
      case 0x442ad7:
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 442ad7: lea eax, [esp + 0x214]
        R.push((R.eax >>> 0)); // 442ade: push eax
        R.push(0xc8); // 442adf: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 442ae4: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442aea: test eax, eax
        if (R.zf) { pc = 0x442b7b; continue; } // 442aec: je 0x442b7b
        pc = 0x442af2; continue;
      case 0x442af2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442af2: mov al, byte ptr [esp + 0x214]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 442af9: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 442afb: test al, al
        if (R.zf) { pc = 0x442b7b; continue; } // 442afd: je 0x442b7b
        pc = 0x442aff; continue;
      case 0x442aff:
        R.esi = (((R.esp + 0x214) | 0)) | 0; // 442aff: lea esi, [esp + 0x214]
        pc = 0x442b06; continue;
      case 0x442b06:
        R.push((R.esi >>> 0)); // 442b06: push esi
        R.callInd((R.edi >>> 0)); // 442b07: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 442b09: cmp eax, 5
        if (!R.zf) { pc = 0x442b63; continue; } // 442b0c: jne 0x442b63
        pc = 0x442b0e; continue;
      case 0x442b0e:
        R.push(0x65); // 442b0e: push 0x65
        R.push(0x78); // 442b10: push 0x78
        R.push(0x65); // 442b12: push 0x65
        R.push(0x2e); // 442b14: push 0x2e
        R.push(0x32); // 442b16: push 0x32
        R.push(0x30); // 442b18: push 0x30
        R.push(0x31); // 442b1a: push 0x31
        R.push(0x30); // 442b1c: push 0x30
        R.push(0x6d); // 442b1e: push 0x6d
        R.push(0x63); // 442b20: push 0x63
        R.push((R.esi >>> 0)); // 442b22: push esi
        R.ecx = (((R.esp + 0x408) | 0)) | 0; // 442b23: lea ecx, [esp + 0x408]
        R.push(0x987e00); // 442b2a: push 0x987e00
        R.push((R.ecx >>> 0)); // 442b2f: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442b30: call 0x944c9f
        R.edx = (((R.esp + 0x614) | 0)) | 0; // 442b35: lea edx, [esp + 0x614]
        R.push(0x0); // 442b3c: push 0
        R.eax = (((R.esp + 0x414) | 0)) | 0; // 442b3e: lea eax, [esp + 0x414]
        R.push((R.edx >>> 0)); // 442b45: push edx
        R.push((R.eax >>> 0)); // 442b46: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 442b47: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 442b4c: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442b4f: test eax, eax
        if (R.zf) { pc = 0x442bbb; continue; } // 442b51: je 0x442bbb
        pc = 0x442b53; continue;
      case 0x442b53:
        R.ecx = (((R.esp + 0x5e0) | 0)) | 0; // 442b53: lea ecx, [esp + 0x5e0]
        R.push((R.ecx >>> 0)); // 442b5a: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 442b5b: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442b60: add esp, 4
        pc = 0x442b63; continue;
      case 0x442b63:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 442b63: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 442b66: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442b69: mov al, byte ptr [esp + edx + 0x214]
        R.esi = (((R.esp + R.edx + 0x214) | 0)) | 0; // 442b70: lea esi, [esp + edx + 0x214]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 442b77: test al, al
        if (!R.zf) { pc = 0x442b06; continue; } // 442b79: jne 0x442b06
        pc = 0x442b7b; continue;
      case 0x442b7b:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 442b7b: lea eax, [esp + 0x14]
        R.push(0x987df4); // 442b7f: push 0x987df4
        R.push((R.eax >>> 0)); // 442b84: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 442b85: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 442b8a: add esp, 8
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 442b8d: lea ecx, [esp + 0x114]
        R.push(0x987dc4); // 442b94: push 0x987dc4
        R.push((R.ecx >>> 0)); // 442b99: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 442b9a: call 0x66f4e0
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 442b9f: lea edx, [esp + 0x11c]
        R.push(0x1); // 442ba6: push 1
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 442ba8: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 442bac: push edx
        R.push((R.eax >>> 0)); // 442bad: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 442bae: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442bb3: add esp, 0x14
        pc = 0x442ad7; continue; // 442bb6: jmp 0x442ad7
      case 0x442bbb:
        R.push(0x8); // 442bbb: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 442bbd: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 442bc2: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442bc4: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 442bc7: mov dword ptr [esp + 0x10], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 442bcb: xor eax, eax
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 442bcd: cmp esi, eax
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.eax >>> 0)); // 442bcf: mov dword ptr [esp + 0x6fc], eax
        if (R.zf) { pc = 0x442bf4; continue; } // 442bd6: je 0x442bf4
        pc = 0x442bd8; continue;
      case 0x442bd8:
        R.push(0x15); // 442bd8: push 0x15
        R.push(0x98b674); // 442bda: push 0x98b674
        R.push(0x987da0); // 442bdf: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 442be4: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 442be9: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 442bec: mov ecx, esi
        R.push((R.eax >>> 0)); // 442bee: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 442bef: call 0x58e280
        pc = 0x442bf4; continue;
      case 0x442bf4:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 442bf4: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 442bf6: or edi, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 442bf9: cmp eax, ebx
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.edi >>> 0)); // 442bfb: mov dword ptr [esp + 0x6fc], edi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 442c02: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x442c70; continue; } // 442c05: jne 0x442c70
        pc = 0x442c07; continue;
      case 0x442c07:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 442c07: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 442c0b: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 442c12: push ecx
        R.push((R.edx >>> 0)); // 442c13: push edx
        R.push((R.ebx >>> 0)); // 442c14: push ebx
        R.push((R.ebx >>> 0)); // 442c15: push ebx
        R.push(0x98b644); // 442c16: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442c1b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442c20: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 442c23: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 442c27: lea ecx, [esp + 0x114]
        R.push(0x41); // 442c2e: push 0x41
        R.push((R.eax >>> 0)); // 442c30: push eax
        R.push((R.ecx >>> 0)); // 442c31: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 442c32: call 0x90d130
        R.push((R.eax >>> 0)); // 442c37: push eax
        R.push(0x9870e8); // 442c38: push 0x9870e8
        R.push(0xae24d0); // 442c3d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442c42: call 0x944c9f
        R.push((R.ebx >>> 0)); // 442c47: push ebx
        R.push(0xae24d0); // 442c48: push 0xae24d0
        R.push(0x9870e0); // 442c4d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 442c52: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 442c57: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 442c5a: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 442c60: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 442c65: call 0x5a8f60
        R.push((R.edi >>> 0)); // 442c6a: push edi
        throw new Error('C++-undtagelse (0x945934)'); // 442c6b: call 0x945934
        pc = 0x442c70; continue;
      case 0x442c70:
        R.push(0x8); // 442c70: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 442c72: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 442c77: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442c79: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 442c7c: mov dword ptr [esp + 0x10], esi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 442c80: cmp esi, ebx
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, 0x1); // 442c82: mov dword ptr [esp + 0x6fc], 1
        if (R.zf) { pc = 0x442cad; continue; } // 442c8d: je 0x442cad
        pc = 0x442c8f; continue;
      case 0x442c8f:
        R.push(0xb); // 442c8f: push 0xb
        R.push(0x98b62c); // 442c91: push 0x98b62c
        R.push(0x987da0); // 442c96: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 442c9b: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 442ca0: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 442ca3: mov ecx, esi
        R.push((R.eax >>> 0)); // 442ca5: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 442ca6: call 0x58e280
        pc = 0x442caf; continue; // 442cab: jmp 0x442caf
      case 0x442cad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 442cad: xor eax, eax
        pc = 0x442caf; continue;
      case 0x442caf:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 442caf: cmp eax, ebx
        R.m.w32(((R.esp + 0x6fc) | 0) >>> 0, (R.edi >>> 0)); // 442cb1: mov dword ptr [esp + 0x6fc], edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 442cb8: mov dword ptr [ebp + 4], eax
        if (!R.zf) { pc = 0x442d26; continue; } // 442cbb: jne 0x442d26
        pc = 0x442cbd; continue;
      case 0x442cbd:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 442cbd: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 442cc1: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 442cc8: push edx
        R.push((R.eax >>> 0)); // 442cc9: push eax
        R.push((R.ebx >>> 0)); // 442cca: push ebx
        R.push((R.ebx >>> 0)); // 442ccb: push ebx
        R.push(0x98b644); // 442ccc: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442cd1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442cd6: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 442cd9: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 442cdd: lea edx, [esp + 0x114]
        R.push(0x49); // 442ce4: push 0x49
        R.push((R.ecx >>> 0)); // 442ce6: push ecx
        R.push((R.edx >>> 0)); // 442ce7: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 442ce8: call 0x90d130
        R.push((R.eax >>> 0)); // 442ced: push eax
        R.push(0x9870e8); // 442cee: push 0x9870e8
        R.push(0xae24d0); // 442cf3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442cf8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 442cfd: push ebx
        R.push(0xae24d0); // 442cfe: push 0xae24d0
        R.push(0x9870e0); // 442d03: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 442d08: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 442d0d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 442d10: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 442d16: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 442d1b: call 0x5a8f60
        R.push((R.edi >>> 0)); // 442d20: push edi
        throw new Error('C++-undtagelse (0x945934)'); // 442d21: call 0x945934
        pc = 0x442d26; continue;
      case 0x442d26:
        R.eax = (R.m.u32(((R.esp + 0x704) | 0) >>> 0)) | 0; // 442d26: mov eax, dword ptr [esp + 0x704]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 442d2d: cmp eax, ebx
        if (R.zf) { pc = 0x442d41; continue; } // 442d2f: je 0x442d41
        pc = 0x442d31; continue;
      case 0x442d31:
        R.push((R.eax >>> 0)); // 442d31: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 442d32: mov ecx, ebp
        R.call(0x443cd0, { n: 1, thisEcx: true, calleeClean: true }); // 442d34: call 0x443cd0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442d39: test eax, eax
        if (!R.zf) { pc = 0x442df4; continue; } // 442d3b: jne 0x442df4
        pc = 0x442d41; continue;
      case 0x442d41:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 442d41: mov eax, dword ptr [0xae235c]
        R.ecx = ((R.eax >>> 0)) | 0; // 442d46: mov ecx, eax
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 442d48: mov dword ptr [ebp + 0xc], eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 442d4b: shl ecx, 4
        R.push((R.ecx >>> 0)); // 442d4e: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 442d4f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442d54: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 442d57: cmp eax, ebx
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 442d59: mov dword ptr [ebp + 8], eax
        if (!R.zf) { pc = 0x442dcd; continue; } // 442d5c: jne 0x442dcd
        pc = 0x442d5e; continue;
      case 0x442d5e:
        R.edx = (((R.esp + 0x2dc) | 0)) | 0; // 442d5e: lea edx, [esp + 0x2dc]
        R.eax = (((R.esp + 0x4e0) | 0)) | 0; // 442d65: lea eax, [esp + 0x4e0]
        R.push((R.edx >>> 0)); // 442d6c: push edx
        R.push((R.eax >>> 0)); // 442d6d: push eax
        R.push((R.ebx >>> 0)); // 442d6e: push ebx
        R.push((R.ebx >>> 0)); // 442d6f: push ebx
        R.push(0x98b644); // 442d70: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442d75: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442d7a: add esp, 0x14
        R.ecx = (((R.esp + 0x2dc) | 0)) | 0; // 442d7d: lea ecx, [esp + 0x2dc]
        R.edx = (((R.esp + 0x4e0) | 0)) | 0; // 442d84: lea edx, [esp + 0x4e0]
        R.push(0x5e); // 442d8b: push 0x5e
        R.push((R.ecx >>> 0)); // 442d8d: push ecx
        R.push((R.edx >>> 0)); // 442d8e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 442d8f: call 0x90d130
        R.push((R.eax >>> 0)); // 442d94: push eax
        R.push(0x9870e8); // 442d95: push 0x9870e8
        R.push(0xae24d0); // 442d9a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442d9f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 442da4: push ebx
        R.push(0xae24d0); // 442da5: push 0xae24d0
        R.push(0x9870e0); // 442daa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 442daf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 442db4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 442db7: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 442dbd: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 442dc2: call 0x5a8f60
        R.push((R.edi >>> 0)); // 442dc7: push edi
        throw new Error('C++-undtagelse (0x945934)'); // 442dc8: call 0x945934
        pc = 0x442dcd; continue;
      case 0x442dcd:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 442dcd: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 442dd0: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 442dd2: cmp eax, ebx
        if (R.cLE) { pc = 0x442df4; continue; } // 442dd4: jle 0x442df4
        pc = 0x442dd6; continue;
      case 0x442dd6:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 442dd6: xor edx, edx
        pc = 0x442dd8; continue;
      case 0x442dd8:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 442dd8: mov eax, dword ptr [ebp + 8]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.edi >>> 0)); // 442ddb: mov dword ptr [eax + edx], edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 442dde: add eax, edx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 442de0: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 442de1: add edx, 0x10
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 442de4: mov dword ptr [eax + 4], edi
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 442de7: mov dword ptr [eax + 8], edi
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 442dea: mov dword ptr [eax + 0xc], edi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 442ded: mov eax, dword ptr [ebp + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 442df0: cmp ecx, eax
        if (R.cL) { pc = 0x442dd8; continue; } // 442df2: jl 0x442dd8
        pc = 0x442df4; continue;
      case 0x442df4:
        R.ecx = (R.m.u32(((R.esp + 0x6f4) | 0) >>> 0)) | 0; // 442df4: mov ecx, dword ptr [esp + 0x6f4]
        R.edi = (R.pop()) | 0; // 442dfb: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 442dfc: mov eax, ebp
        R.esi = (R.pop()) | 0; // 442dfe: pop esi
        R.ebp = (R.pop()) | 0; // 442dff: pop ebp
        R.ebx = (R.pop()) | 0; // 442e00: pop ebx
        /* fs */ // 442e01: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x6f0, 32)) | 0; // 442e08: add esp, 0x6f0
        return R.ret(1); // 442e0e: ret 4
      default: throw new Error(`f_442ab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
