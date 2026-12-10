// 0x8c1af0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4196a0=1tc, 4cca70=2tc, 4cf5a0=1tc, 4cf6d0=1tc, 4d0b50=1tc, 53c190=5, 599920=1tc, 5a0590=1tc, 5e8290=6, 66f4e0=0, 7c5fe0=6tc, 843e10=4tc, 85fa00=0t, 896c60=4tc, 8c7e20=2tc, 8cb4f0=1tc, 8cb590=1tc, 8cb630=1tc, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c1af0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c1af0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c1af0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 8c1af0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 8c1af6: push ebx
        R.push((R.ebp >>> 0)); // 8c1af7: push ebp
        R.push((R.esi >>> 0)); // 8c1af8: push esi
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8c1af9: mov esi, dword ptr [esp + 0x218]
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c1b00: mov ebp, ecx
        R.push((R.edi >>> 0)); // 8c1b02: push edi
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1b03: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1b09: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1b0a: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1b0f: test eax, eax
        if (!R.zf) { pc = 0x8c1e24; continue; } // 8c1b11: jne 0x8c1e24
        pc = 0x8c1b17; continue;
      case 0x8c1b17:
        R.eax = (R.m.u32(((R.ebp + 0x866) | 0) >>> 0)) | 0; // 8c1b17: mov eax, dword ptr [ebp + 0x866]
        R.ecx = (R.m.u32(((R.ebp + 0x86a) | 0) >>> 0)) | 0; // 8c1b1d: mov ecx, dword ptr [ebp + 0x86a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c1b23: cmp eax, ecx
        if (!R.zf) { pc = 0x8c1c01; continue; } // 8c1b25: jne 0x8c1c01
        pc = 0x8c1b2b; continue;
      case 0x8c1b2b:
        R.ecx = (R.m.u32(((R.ebp + 0x862) | 0) >>> 0)) | 0; // 8c1b2b: mov ecx, dword ptr [ebp + 0x862]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 8c1b31: add eax, 0x64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c1b34: test ecx, ecx
        R.m.w32(((R.ebp + 0x866) | 0) >>> 0, (R.eax >>> 0)); // 8c1b36: mov dword ptr [ebp + 0x866], eax
        if (!R.zf) { pc = 0x8c1b4f; continue; } // 8c1b3c: jne 0x8c1b4f
        pc = 0x8c1b3e; continue;
      case 0x8c1b3e:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c1b3e: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8c1b41: lea edx, [eax + ecx*4]
        R.push((R.edx >>> 0)); // 8c1b44: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 8c1b45: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c1b4a: add esp, 4
        pc = 0x8c1b5f; continue; // 8c1b4d: jmp 0x8c1b5f
      case 0x8c1b4f:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c1b4f: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 8c1b52: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 8c1b55: push eax
        R.push((R.ecx >>> 0)); // 8c1b56: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 8c1b57: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c1b5c: add esp, 8
        pc = 0x8c1b5f; continue;
      case 0x8c1b5f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1b5f: test eax, eax
        R.m.w32(((R.ebp + 0x862) | 0) >>> 0, (R.eax >>> 0)); // 8c1b61: mov dword ptr [ebp + 0x862], eax
        if (!R.zf) { pc = 0x8c1c01; continue; } // 8c1b67: jne 0x8c1c01
        pc = 0x8c1b6d; continue;
      case 0x8c1b6d:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c1b6d: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 8c1b71: lea edx, [esp + 0x118]
        R.push((R.ecx >>> 0)); // 8c1b78: push ecx
        R.push((R.edx >>> 0)); // 8c1b79: push edx
        R.push(0x0); // 8c1b7a: push 0
        R.push(0x0); // 8c1b7c: push 0
        R.push(0xa8d514); // 8c1b7e: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c1b83: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c1b88: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8c1b8b: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 8c1b8f: lea ecx, [esp + 0x118]
        R.push(0xa8e998); // 8c1b96: push 0xa8e998
        R.push(0xce9); // 8c1b9b: push 0xce9
        R.push((R.eax >>> 0)); // 8c1ba0: push eax
        R.push((R.ecx >>> 0)); // 8c1ba1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c1ba2: call 0x90d130
        R.push((R.eax >>> 0)); // 8c1ba7: push eax
        R.push(0x9a8120); // 8c1ba8: push 0x9a8120
        R.push(0xae24d0); // 8c1bad: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 8c1bb2: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c1bb7: add esp, 0x1c
        R.push(0x9a8108); // 8c1bba: push 0x9a8108
        R.push(0xae28bc); // 8c1bbf: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8c1bc4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c1bc9: add esp, 8
        R.push(0xae24d0); // 8c1bcc: push 0xae24d0
        R.push(0x9a7ff8); // 8c1bd1: push 0x9a7ff8
        R.push(0xae26c4); // 8c1bd6: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8c1bdb: call 0x66f4e0
        R.push(0x0); // 8c1be0: push 0
        R.push(0xae26c4); // 8c1be2: push 0xae26c4
        R.push(0xae28bc); // 8c1be7: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8c1bec: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8c1bf1: add esp, 0x18
        R.edi = (R.pop()) | 0; // 8c1bf4: pop edi
        R.esi = (R.pop()) | 0; // 8c1bf5: pop esi
        R.ebp = (R.pop()) | 0; // 8c1bf6: pop ebp
        R.ebx = (R.pop()) | 0; // 8c1bf7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8c1bf8: add esp, 0x208
        return R.ret(5); // 8c1bfe: ret 0x14
      case 0x8c1c01:
        R.eax = (R.m.u32(((R.ebp + 0x86a) | 0) >>> 0)) | 0; // 8c1c01: mov eax, dword ptr [ebp + 0x86a]
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 8c1c07: mov ebx, dword ptr [esp + 0x220]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c1c0e: lea edx, [eax + eax*8]
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 8c1c11: lea edi, [eax + edx*4]
        R.edx = (R.m.u32(((R.ebp + 0x862) | 0) >>> 0)) | 0; // 8c1c14: mov edx, dword ptr [ebp + 0x862]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 8c1c1a: add edi, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 8c1c1c: inc eax
        R.m.w32(((R.ebp + 0x86a) | 0) >>> 0, (R.eax >>> 0)); // 8c1c1d: mov dword ptr [ebp + 0x86a], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8c1c23: or eax, 0xffffffff
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c1c26: test ebx, ebx
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c1c28: mov dword ptr [edi + 0x10], eax
        if (R.zf) { pc = 0x8c1c2f; continue; } // 8c1c2b: je 0x8c1c2f
        pc = 0x8c1c2d; continue;
      case 0x8c1c2d:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c1c2d: mov eax, dword ptr [ebx]
        pc = 0x8c1c2f; continue;
      case 0x8c1c2f:
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8c1c2f: mov dword ptr [edi + 0x14], eax
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 8c1c32: lea eax, [esp + 0x10]
        R.push(0xae2c90); // 8c1c36: push 0xae2c90
        R.push((R.eax >>> 0)); // 8c1c3b: push eax
        R.ecx = (((R.edi + 0x1d) | 0)) | 0; // 8c1c3c: lea ecx, [edi + 0x1d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c1c3f: call 0x417c10
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c1c44: mov ecx, dword ptr [esi]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 8c1c46: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c1c48: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8c1c4b: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 8c1c4e: mov dword ptr [edi + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c1c51: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8c1c54: mov edx, dword ptr [ecx + 0x33]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8c1c57: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c1c5a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8c1c5d: mov ecx, dword ptr [eax + 0x33]
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 8c1c60: mov eax, dword ptr [esp + 0x22c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1c67: test eax, eax
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8c1c69: mov dword ptr [edi + 0xc], ecx
        if (R.zf) { pc = 0x8c1c74; continue; } // 8c1c6c: je 0x8c1c74
        pc = 0x8c1c6e; continue;
      case 0x8c1c6e:
        R.m.w8(((R.edi + 0x1c) | 0) >>> 0, 0x5); // 8c1c6e: mov byte ptr [edi + 0x1c], 5
        pc = 0x8c1c78; continue; // 8c1c72: jmp 0x8c1c78
      case 0x8c1c74:
        R.m.w8(((R.edi + 0x1c) | 0) >>> 0, 0x3); // 8c1c74: mov byte ptr [edi + 0x1c], 3
        pc = 0x8c1c78; continue;
      case 0x8c1c78:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1c78: test eax, eax
        R.m.w32(((R.edi + 0x18) | 0) >>> 0, 0x0); // 8c1c7a: mov dword ptr [edi + 0x18], 0
        if (!R.zf) { pc = 0x8c1e24; continue; } // 8c1c81: jne 0x8c1e24
        pc = 0x8c1c87; continue;
      case 0x8c1c87:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 8c1c87: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1c8a: test eax, eax
        if (R.zf) { pc = 0x8c1caa; continue; } // 8c1c8c: je 0x8c1caa
        pc = 0x8c1c8e; continue;
      case 0x8c1c8e:
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 8c1c8e: mov edx, dword ptr [esp + 0x224]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8c1c95: mov ecx, dword ptr [0xb74350]
        R.push(0x0); // 8c1c9b: push 0
        R.push((R.edx >>> 0)); // 8c1c9d: push edx
        R.push(0xffffffff); // 8c1c9e: push -1
        R.push(0x0); // 8c1ca0: push 0
        R.push(0x0); // 8c1ca2: push 0
        R.push((R.esi >>> 0)); // 8c1ca4: push esi
        R.call(0x7c5fe0, { n: 6, thisEcx: true, calleeClean: true }); // 8c1ca5: call 0x7c5fe0
        pc = 0x8c1caa; continue;
      case 0x8c1caa:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c1caa: test ebx, ebx
        if (R.zf) { pc = 0x8c1d74; continue; } // 8c1cac: je 0x8c1d74
        pc = 0x8c1cb2; continue;
      case 0x8c1cb2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1cb2: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1cb8: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1cb9: call 0x4cf5a0
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 8c1cbe: mov edx, dword ptr [esp + 0x228]
        R.edi = ((R.eax >>> 0)) | 0; // 8c1cc5: mov edi, eax
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 8c1cc7: cmp edx, -1
        if (!R.zf) { pc = 0x8c1cfe; continue; } // 8c1cca: jne 0x8c1cfe
        pc = 0x8c1ccc; continue;
      case 0x8c1ccc:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c1ccc: test edi, edi
        if (R.zf) { pc = 0x8c1cfc; continue; } // 8c1cce: je 0x8c1cfc
        pc = 0x8c1cd0; continue;
      case 0x8c1cd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c1cd0: mov al, byte ptr [edi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c1cd3: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c1cd5: cmp al, 2
        if (!R.zf) { pc = 0x8c1cfc; continue; } // 8c1cd7: jne 0x8c1cfc
        pc = 0x8c1cd9; continue;
      case 0x8c1cd9:
        R.ecx = ((R.edi >>> 0)) | 0; // 8c1cd9: mov ecx, edi
        R.call(0x85fa00, { n: 0, thisEcx: true, calleeClean: false }); // 8c1cdb: call 0x85fa00
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c1ce0: movsx ecx, ax
        { const p = BigInt(((R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8c1ce3: imul ecx, dword ptr [edi + 0xc]
        R.eax = (0x92492493) | 0; // 8c1ce7: mov eax, 0x92492493
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c1cec: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c1cee: add edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 8c1cf0: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 8c1cf3: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 8c1cf5: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c1cf8: add edx, ecx
        pc = 0x8c1cfe; continue; // 8c1cfa: jmp 0x8c1cfe
      case 0x8c1cfc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c1cfc: xor edx, edx
        pc = 0x8c1cfe; continue;
      case 0x8c1cfe:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c1cfe: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 8c1d04: push edx
        R.push((R.ebx >>> 0)); // 8c1d05: push ebx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c1d06: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8c1d0b: mov ecx, eax
        R.call(0x599920, { n: 1, thisEcx: true, calleeClean: true }); // 8c1d0d: call 0x599920
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c1d12: mov ecx, dword ptr [ebp + 0x856]
        R.push(0x2); // 8c1d18: push 2
        R.push(0x4); // 8c1d1a: push 4
        R.push((R.ebx >>> 0)); // 8c1d1c: push ebx
        R.push((R.esi >>> 0)); // 8c1d1d: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c1d1e: call 0x843e10
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c1d23: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1d26: test eax, eax
        if (R.zf) { pc = 0x8c1d62; continue; } // 8c1d28: je 0x8c1d62
        pc = 0x8c1d2a; continue;
      case 0x8c1d2a:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 8c1d2a: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 8c1d30: push 1
        R.push(0x1); // 8c1d32: push 1
        R.push((R.esi >>> 0)); // 8c1d34: push esi
        R.push((R.eax >>> 0)); // 8c1d35: push eax
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 8c1d36: call 0x896c60
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c1d3b: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 8c1d3e: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 8c1d44: push 1
        R.push(0x0); // 8c1d46: push 0
        R.push((R.esi >>> 0)); // 8c1d48: push esi
        R.push((R.edx >>> 0)); // 8c1d49: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 8c1d4a: call 0x896c60
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c1d4f: mov eax, dword ptr [esi + 0x39]
        R.push(0x0); // 8c1d52: push 0
        R.push(0x1); // 8c1d54: push 1
        R.push(0x0); // 8c1d56: push 0
        R.push((R.esi >>> 0)); // 8c1d58: push esi
        R.push((R.eax >>> 0)); // 8c1d59: push eax
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 8c1d5a: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c1d5f: add esp, 0x14
        pc = 0x8c1d62; continue;
      case 0x8c1d62:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c1d62: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 8c1d66: push 0xae2c90
        R.push((R.ecx >>> 0)); // 8c1d6b: push ecx
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 8c1d6c: lea ecx, [esi + 0x3e]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c1d6f: call 0x417c10
        pc = 0x8c1d74; continue;
      case 0x8c1d74:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1d74: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1d7a: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1d7b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1d80: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c1d82: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c1ddf; continue; } // 8c1d87: je 0x8c1ddf
        pc = 0x8c1d89; continue;
      case 0x8c1d89:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c1d89: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c1d8c: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1d92: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c1d94: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c1d97: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1d9a: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c1d9c: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1d9f: test eax, eax
        if (R.zf) { pc = 0x8c1ddf; continue; } // 8c1da1: je 0x8c1ddf
        pc = 0x8c1da3; continue;
      case 0x8c1da3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1da3: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1da9: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1daa: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1daf: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c1db1: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c1dd0; continue; } // 8c1db6: je 0x8c1dd0
        pc = 0x8c1db8; continue;
      case 0x8c1db8:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c1db8: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c1dbb: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c1dc1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c1dc4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1dc7: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c1dc9: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c1dcb: lea eax, [ecx + edx*4]
        pc = 0x8c1dd2; continue; // 8c1dce: jmp 0x8c1dd2
      case 0x8c1dd0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c1dd0: xor eax, eax
        pc = 0x8c1dd2; continue;
      case 0x8c1dd2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1dd2: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c1dd8: push eax
        R.push((R.esi >>> 0)); // 8c1dd9: push esi
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c1dda: call 0x4cca70
        pc = 0x8c1ddf; continue;
      case 0x8c1ddf:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1ddf: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8c1de5: push esi
        R.call(0x4d0b50, { n: 1, thisEcx: true, calleeClean: true }); // 8c1de6: call 0x4d0b50
        R.push((R.esi >>> 0)); // 8c1deb: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c1dec: mov ecx, ebp
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, 0x0); // 8c1dee: mov dword ptr [esi + 0x52], 0
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x0); // 8c1df5: mov byte ptr [esi + 0x6d], 0
        R.call(0x8cb4f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1df9: call 0x8cb4f0
        R.push((R.esi >>> 0)); // 8c1dfe: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c1dff: mov ecx, ebp
        R.call(0x8cb590, { n: 1, thisEcx: true, calleeClean: true }); // 8c1e01: call 0x8cb590
        R.push((R.esi >>> 0)); // 8c1e06: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c1e07: mov ecx, ebp
        R.call(0x8cb630, { n: 1, thisEcx: true, calleeClean: true }); // 8c1e09: call 0x8cb630
        R.push(0x0); // 8c1e0e: push 0
        R.push((R.esi >>> 0)); // 8c1e10: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c1e11: mov ecx, ebp
        R.call(0x8c7e20, { n: 2, thisEcx: true, calleeClean: true }); // 8c1e13: call 0x8c7e20
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 8c1e18: mov ecx, dword ptr [0xad9c6c]
        R.push((R.esi >>> 0)); // 8c1e1e: push esi
        R.call(0x4196a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c1e1f: call 0x4196a0
        pc = 0x8c1e24; continue;
      case 0x8c1e24:
        R.edi = (R.pop()) | 0; // 8c1e24: pop edi
        R.esi = (R.pop()) | 0; // 8c1e25: pop esi
        R.ebp = (R.pop()) | 0; // 8c1e26: pop ebp
        R.ebx = (R.pop()) | 0; // 8c1e27: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 8c1e28: add esp, 0x208
        return R.ret(5); // 8c1e2e: ret 0x14
      default: throw new Error(`f_8c1af0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
