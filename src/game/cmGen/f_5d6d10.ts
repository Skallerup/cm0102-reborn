// 0x5d6d10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 547840=2, 547a10=3, 547af0=3, 547c10=2, 547c50=2, 587c60=3, 5888a0=0, 5d7190=2, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5d6d10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5d6d10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5d6d10:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5d6d10: sub esp, 8
        R.push((R.ebx >>> 0)); // 5d6d13: push ebx
        R.push((R.ebp >>> 0)); // 5d6d14: push ebp
        R.push((R.esi >>> 0)); // 5d6d15: push esi
        R.push((R.edi >>> 0)); // 5d6d16: push edi
        R.ebp = (0xa) | 0; // 5d6d17: mov ebp, 0xa
        pc = 0x5d6d1c; continue;
      case 0x5d6d1c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5d6d1c: mov eax, dword ptr [0xae235c]
        R.push((R.eax >>> 0)); // 5d6d21: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6d22: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6d27: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6d2d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6d30: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6d33: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6d35: add edx, eax
        R.push(0x32); // 5d6d37: push 0x32
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6d39: lea edi, [edx + ecx*4]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6d3c: call 0x90cfc0
        R.esi = (R.m.u32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0)) | 0; // 5d6d41: mov esi, dword ptr [edi + eax*4 + 0xd7]
        R.push(0x32); // 5d6d48: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6d4a: call 0x90cfc0
        R.edi = (R.m.u32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0)) | 0; // 5d6d4f: mov edi, dword ptr [edi + eax*4 + 0xd7]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d6d56: add esp, 0xc
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5d6d59: test esi, esi
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6d5b: je 0x5d6ed2
        pc = 0x5d6d61; continue;
      case 0x5d6d61:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5d6d61: test edi, edi
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6d63: je 0x5d6ed2
        pc = 0x5d6d69; continue;
      case 0x5d6d69:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5d6d69: cmp esi, edi
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6d6b: je 0x5d6ed2
        pc = 0x5d6d71; continue;
      case 0x5d6d71:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6d71: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 5d6d75: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6d76: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6d7b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6d7e: test eax, eax
        if (!R.zf) { pc = 0x5d6ed2; continue; } // 5d6d80: jne 0x5d6ed2
        pc = 0x5d6d86; continue;
      case 0x5d6d86:
        R.push((R.esi >>> 0)); // 5d6d86: push esi
        R.push((R.edi >>> 0)); // 5d6d87: push edi
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 5d6d88: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d6d8d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6d90: test eax, eax
        if (R.zf) { pc = 0x5d6e90; continue; } // 5d6d92: je 0x5d6e90
        pc = 0x5d6d98; continue;
      case 0x5d6d98:
        R.push((R.edi >>> 0)); // 5d6d98: push edi
        R.push((R.esi >>> 0)); // 5d6d99: push esi
        R.call(0x547c50, { n: 2, thisEcx: false, calleeClean: false }); // 5d6d9a: call 0x547c50
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6d9f: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d6da5: add esp, 8
        R.push((R.esi >>> 0)); // 5d6da8: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6da9: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6dae: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6db0: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6db5: je 0x5d6ed2
        pc = 0x5d6dbb; continue;
      case 0x5d6dbb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6dbb: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6dbe: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6dc4: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6dc6: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6dc9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6dcc: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6dce: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6dd1: test eax, eax
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6dd3: je 0x5d6ed2
        pc = 0x5d6dd9; continue;
      case 0x5d6dd9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6dd9: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d6ddf: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6de0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6de5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6de7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6e06; continue; } // 5d6dec: je 0x5d6e06
        pc = 0x5d6dee; continue;
      case 0x5d6dee:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6dee: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6df1: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6df7: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6dfa: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6dfd: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6dff: add edx, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6e01: lea ebx, [edx + ecx*4]
        pc = 0x5d6e08; continue; // 5d6e04: jmp 0x5d6e08
      case 0x5d6e06:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5d6e06: xor ebx, ebx
        pc = 0x5d6e08; continue;
      case 0x5d6e08:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6e08: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 5d6e0e: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6e0f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6e14: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6e16: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6e35; continue; } // 5d6e1b: je 0x5d6e35
        pc = 0x5d6e1d; continue;
      case 0x5d6e1d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6e1d: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6e20: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6e26: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6e29: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6e2c: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6e2e: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6e30: lea eax, [edx + ecx*4]
        pc = 0x5d6e37; continue; // 5d6e33: jmp 0x5d6e37
      case 0x5d6e35:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d6e35: xor eax, eax
        pc = 0x5d6e37; continue;
      case 0x5d6e37:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 5d6e37: cmp ebx, eax
        if (!R.zf) { pc = 0x5d6ed2; continue; } // 5d6e39: jne 0x5d6ed2
        pc = 0x5d6e3f; continue;
      case 0x5d6e3f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6e3f: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d6e45: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6e46: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6e4b: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6e4d: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d6e6c; continue; } // 5d6e52: je 0x5d6e6c
        pc = 0x5d6e54; continue;
      case 0x5d6e54:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6e54: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6e57: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6e5d: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6e60: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6e63: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6e65: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6e67: lea eax, [edx + ecx*4]
        pc = 0x5d6e6e; continue; // 5d6e6a: jmp 0x5d6e6e
      case 0x5d6e6c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5d6e6c: xor eax, eax
        pc = 0x5d6e6e; continue;
      case 0x5d6e6e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6e6e: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 5d6e74: push eax
        R.push((R.esi >>> 0)); // 5d6e75: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6e76: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6e7b: test eax, eax
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6e7d: je 0x5d6ed2
        pc = 0x5d6e7f; continue;
      case 0x5d6e7f:
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 5d6e7f: mov ecx, dword ptr [eax + 0x45]
        R.logic(((R.ecx >>> 8) & 0xff) & 0x8, 8); // 5d6e82: test ch, 8
        if (R.zf) { pc = 0x5d6ed2; continue; } // 5d6e85: je 0x5d6ed2
        pc = 0x5d6e87; continue;
      case 0x5d6e87:
        R.push((R.edi >>> 0)); // 5d6e87: push edi
        R.push((R.esi >>> 0)); // 5d6e88: push esi
        R.call(0x5888a0, { n: 0, thisEcx: false, calleeClean: false }); // 5d6e89: call 0x5888a0
        pc = 0x5d6ecf; continue; // 5d6e8e: jmp 0x5d6ecf
      case 0x5d6e90:
        R.push(0x3); // 5d6e90: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6e92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6e97: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6e9a: test eax, eax
        if (!R.zf) { pc = 0x5d6eac; continue; } // 5d6e9c: jne 0x5d6eac
        pc = 0x5d6e9e; continue;
      case 0x5d6e9e:
        R.push(0x1); // 5d6e9e: push 1
        R.push((R.edi >>> 0)); // 5d6ea0: push edi
        R.push((R.esi >>> 0)); // 5d6ea1: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5d6ea2: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d6ea7: add esp, 0xc
        pc = 0x5d6ed2; continue; // 5d6eaa: jmp 0x5d6ed2
      case 0x5d6eac:
        R.push(0x3); // 5d6eac: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6eae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6eb3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6eb6: test eax, eax
        if (!R.zf) { pc = 0x5d6ec8; continue; } // 5d6eb8: jne 0x5d6ec8
        pc = 0x5d6eba; continue;
      case 0x5d6eba:
        R.push(0x1); // 5d6eba: push 1
        R.push((R.edi >>> 0)); // 5d6ebc: push edi
        R.push((R.esi >>> 0)); // 5d6ebd: push esi
        R.call(0x547a10, { n: 3, thisEcx: false, calleeClean: false }); // 5d6ebe: call 0x547a10
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d6ec3: add esp, 0xc
        pc = 0x5d6ed2; continue; // 5d6ec6: jmp 0x5d6ed2
      case 0x5d6ec8:
        R.push((R.edi >>> 0)); // 5d6ec8: push edi
        R.push((R.esi >>> 0)); // 5d6ec9: push esi
        R.call(0x547c10, { n: 2, thisEcx: false, calleeClean: false }); // 5d6eca: call 0x547c10
        pc = 0x5d6ecf; continue;
      case 0x5d6ecf:
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d6ecf: add esp, 8
        pc = 0x5d6ed2; continue;
      case 0x5d6ed2:
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 5d6ed2: dec ebp
        if (!R.zf) { pc = 0x5d6d1c; continue; } // 5d6ed3: jne 0x5d6d1c
        pc = 0x5d6ed9; continue;
      case 0x5d6ed9:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d6ed9: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 5d6ee0: cdq 
        R.ecx = (0x32) | 0; // 5d6ee1: mov ecx, 0x32
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d6ee6: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5d6ee8: test edx, edx
        if (R.zf) { pc = 0x5d712c; continue; } // 5d6eea: je 0x5d712c
        pc = 0x5d6ef0; continue;
      case 0x5d6ef0:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5d6ef0: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5d6ef5: mov esi, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4 + -0x55) | 0)) | 0; // 5d6efb: lea edx, [eax + eax*4 - 0x55]
        R.eax = (((R.eax + R.edx * 2 + -0x11) | 0)) | 0; // 5d6eff: lea eax, [eax + edx*2 - 0x11]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5d6f03: lea eax, [eax + eax*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 5d6f06: lea eax, [esi + eax*2]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5d6f09: cmp esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5d6f0b: mov dword ptr [esp + 0x14], eax
        if (!R.cf) { pc = 0x5d7187; continue; } // 5d6f0f: jae 0x5d7187
        pc = 0x5d6f15; continue;
      case 0x5d6f15:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5d6f15: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6f18: test eax, eax
        if (R.zf) { pc = 0x5d7115; continue; } // 5d6f1a: je 0x5d7115
        pc = 0x5d6f20; continue;
      case 0x5d6f20:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5d6f20: mov eax, dword ptr [esi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6f23: test eax, eax
        if (R.zf) { pc = 0x5d7115; continue; } // 5d6f25: je 0x5d7115
        pc = 0x5d6f2b; continue;
      case 0x5d6f2b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6f2b: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5d6f31: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5d6f32: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6f37: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5d6f39: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5d7115; continue; } // 5d6f3e: je 0x5d7115
        pc = 0x5d6f44; continue;
      case 0x5d6f44:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5d6f44: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d6f47: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6f4d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d6f4f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d6f52: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6f55: add ecx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d6f57: lea ebp, [edx + ecx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5d6f5a: test ebp, ebp
        if (R.zf) { pc = 0x5d7115; continue; } // 5d6f5c: je 0x5d7115
        pc = 0x5d6f62; continue;
      case 0x5d6f62:
        R.eax = (R.m.u32(((R.ebp + 0xff) | 0) >>> 0)) | 0; // 5d6f62: mov eax, dword ptr [ebp + 0xff]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5d6f68: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5d6f6e: push ebp
        R.push((R.eax >>> 0)); // 5d6f6f: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5d6f70: call 0x4cf5f0
        R.ebx = ((R.eax >>> 0)) | 0; // 5d6f75: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5d6f77: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 5d6f79: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x5d7115; continue; } // 5d6f7d: je 0x5d7115
        pc = 0x5d6f83; continue;
      case 0x5d6f83:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6f83: movsx ecx, byte ptr [esi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 5d6f87: add ecx, 5
        R.push((R.ecx >>> 0)); // 5d6f8a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6f8b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6f90: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6f93: test eax, eax
        if (R.zf) { pc = 0x5d6fc3; continue; } // 5d6f95: je 0x5d6fc3
        pc = 0x5d6f97; continue;
      case 0x5d6f97:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6f97: movsx edx, byte ptr [esi + 0x5d]
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5d6f9b: add edx, 5
        R.push((R.edx >>> 0)); // 5d6f9e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6f9f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6fa4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6fa7: test eax, eax
        if (R.zf) { pc = 0x5d6fc3; continue; } // 5d6fa9: je 0x5d6fc3
        pc = 0x5d6fab; continue;
      case 0x5d6fab:
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fab: movsx eax, byte ptr [esi + 0x5a]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5d6faf: add eax, 5
        R.push((R.eax >>> 0)); // 5d6fb2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6fb3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6fb8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6fbb: test eax, eax
        if (!R.zf) { pc = 0x5d7115; continue; } // 5d6fbd: jne 0x5d7115
        pc = 0x5d6fc3; continue;
      case 0x5d6fc3:
        R.ecx = (((R.m.u8(((R.esi + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fc3: movsx ecx, byte ptr [esi + 0x5c]
        R.edx = (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fc7: movsx edx, byte ptr [esi + 0x18]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fcb: movsx eax, byte ptr [esi + 0x59]
        R.edi = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fcf: movsx edi, byte ptr [esi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5d6fd3: add ecx, edx
        R.push((R.eax >>> 0)); // 5d6fd5: push eax
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fd6: movsx edx, byte ptr [esi + 0x5a]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d6fda: add edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5d6fdc: add edx, ecx
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5d6fde: add edi, edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6fe0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6fe5: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6fe8: test eax, eax
        if (!R.zf) { pc = 0x5d6fef; continue; } // 5d6fea: jne 0x5d6fef
        pc = 0x5d6fec; continue;
      case 0x5d6fec:
        R.edi = (R.sub((R.edi >>> 0), 0x3, 32)) | 0; // 5d6fec: sub edi, 3
        pc = 0x5d6fef; continue;
      case 0x5d6fef:
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d6fef: movsx eax, byte ptr [esi + 0x5a]
        R.push((R.eax >>> 0)); // 5d6ff3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d6ff4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d6ff9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d6ffc: test eax, eax
        if (!R.zf) { pc = 0x5d7003; continue; } // 5d6ffe: jne 0x5d7003
        pc = 0x5d7000; continue;
      case 0x5d7000:
        R.edi = (R.sub((R.edi >>> 0), 0x5, 32)) | 0; // 5d7000: sub edi, 5
        pc = 0x5d7003; continue;
      case 0x5d7003:
        R.eax = (R.m.u32(((R.ebx + 0x45) | 0) >>> 0)) | 0; // 5d7003: mov eax, dword ptr [ebx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7006: test eax, eax
        if (!R.zf) { pc = 0x5d7018; continue; } // 5d7008: jne 0x5d7018
        pc = 0x5d700a; continue;
      case 0x5d700a:
        R.push(0x64); // 5d700a: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d700c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d7011: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7014: test eax, eax
        if (!R.zf) { pc = 0x5d7040; continue; } // 5d7016: jne 0x5d7040
        pc = 0x5d7018; continue;
      case 0x5d7018:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d7018: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 5d701c: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d701d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d7022: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7025: test eax, eax
        if (!R.zf) { pc = 0x5d702c; continue; } // 5d7027: jne 0x5d702c
        pc = 0x5d7029; continue;
      case 0x5d7029:
        R.edi = (R.sub((R.edi >>> 0), 0xf, 32)) | 0; // 5d7029: sub edi, 0xf
        pc = 0x5d702c; continue;
      case 0x5d702c:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5d702c: movsx edx, byte ptr [esi + 0x5d]
        R.push((R.edx >>> 0)); // 5d7030: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d7031: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d7036: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7039: test eax, eax
        if (!R.zf) { pc = 0x5d7040; continue; } // 5d703b: jne 0x5d7040
        pc = 0x5d703d; continue;
      case 0x5d703d:
        R.edi = (R.sub((R.edi >>> 0), 0xf, 32)) | 0; // 5d703d: sub edi, 0xf
        pc = 0x5d7040; continue;
      case 0x5d7040:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5d7040: mov eax, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5d7043: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1194, 16); // 5d7047: cmp ax, 0x1194
        if (R.cLE) { pc = 0x5d7059; continue; } // 5d704b: jle 0x5d7059
        pc = 0x5d704d; continue;
      case 0x5d704d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x80) | 0) >>> 0), 16); // 5d704d: cmp ax, word ptr [ebp + 0x80]
        if (R.cLE) { pc = 0x5d7059; continue; } // 5d7054: jle 0x5d7059
        pc = 0x5d7056; continue;
      case 0x5d7056:
        R.edi = (R.sub((R.edi >>> 0), 0x5, 32)) | 0; // 5d7056: sub edi, 5
        pc = 0x5d7059; continue;
      case 0x5d7059:
        R.push((R.edi >>> 0)); // 5d7059: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d705a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5d705f: add esp, 4
        R.sub((R.eax >>> 0), 0x1, 32); // 5d7062: cmp eax, 1
        if (!R.cL) { pc = 0x5d7115; continue; } // 5d7065: jge 0x5d7115
        pc = 0x5d706b; continue;
      case 0x5d706b:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5d706b: mov eax, dword ptr [esi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d706e: test eax, eax
        if (R.zf) { pc = 0x5d7115; continue; } // 5d7070: je 0x5d7115
        pc = 0x5d7076; continue;
      case 0x5d7076:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5d7076: xor edi, edi
        R.ebx = (((R.ebp + 0xd7) | 0)) | 0; // 5d7078: lea ebx, [ebp + 0xd7]
        pc = 0x5d707e; continue;
      case 0x5d707e:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5d707e: mov eax, dword ptr [ebx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5d7080: cmp esi, eax
        if (R.zf) { pc = 0x5d7096; continue; } // 5d7082: je 0x5d7096
        pc = 0x5d7084; continue;
      case 0x5d7084:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7084: test eax, eax
        if (R.zf) { pc = 0x5d7096; continue; } // 5d7086: je 0x5d7096
        pc = 0x5d7088; continue;
      case 0x5d7088:
        R.push((R.esi >>> 0)); // 5d7088: push esi
        R.push((R.eax >>> 0)); // 5d7089: push eax
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 5d708a: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d708f: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5d7092: test eax, eax
        if (!R.zf) { pc = 0x5d70a1; continue; } // 5d7094: jne 0x5d70a1
        pc = 0x5d7096; continue;
      case 0x5d7096:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5d7096: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 5d7097: add ebx, 4
        R.sub((R.edi >>> 0), 0x32, 32); // 5d709a: cmp edi, 0x32
        if (R.cL) { pc = 0x5d707e; continue; } // 5d709d: jl 0x5d707e
        pc = 0x5d709f; continue;
      case 0x5d709f:
        pc = 0x5d7115; continue; // 5d709f: jmp 0x5d7115
      case 0x5d70a1:
        R.ecx = (R.m.u32(((R.ebp + R.edi * 4 + 0xd7) | 0) >>> 0)) | 0; // 5d70a1: mov ecx, dword ptr [ebp + edi*4 + 0xd7]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5d70a8: test ecx, ecx
        if (R.zf) { pc = 0x5d7115; continue; } // 5d70aa: je 0x5d7115
        pc = 0x5d70ac; continue;
      case 0x5d70ac:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 5d70ac: movsx eax, word ptr [0xae2c90]
        R.edx = R.eax < 0 ? -1 : 0; // 5d70b3: cdq 
        R.edi = (0xe) | 0; // 5d70b4: mov edi, 0xe
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5d70b9: idiv edi
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.esi) | 0) >>> 0), 32)) | 0; // 5d70bb: add edx, dword ptr [esi]
        if (!R.zf) { pc = 0x5d7115; continue; } // 5d70bd: jne 0x5d7115
        pc = 0x5d70bf; continue;
      case 0x5d70bf:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0xcf) | 0) >>> 0), 32); // 5d70bf: cmp ecx, dword ptr [ebp + 0xcf]
        if (!R.zf) { pc = 0x5d70dc; continue; } // 5d70c5: jne 0x5d70dc
        pc = 0x5d70c7; continue;
      case 0x5d70c7:
        R.push(0x0); // 5d70c7: push 0
        R.push((R.ecx >>> 0)); // 5d70c9: push ecx
        R.push((R.esi >>> 0)); // 5d70ca: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d70cb: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d70d0: add esp, 0xc
        R.push(0x0); // 5d70d3: push 0
        R.push(0x2000); // 5d70d5: push 0x2000
        pc = 0x5d710c; continue; // 5d70da: jmp 0x5d710c
      case 0x5d70dc:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0xd3) | 0) >>> 0), 32); // 5d70dc: cmp ecx, dword ptr [ebp + 0xd3]
        if (!R.zf) { pc = 0x5d70f9; continue; } // 5d70e2: jne 0x5d70f9
        pc = 0x5d70e4; continue;
      case 0x5d70e4:
        R.push(0x1); // 5d70e4: push 1
        R.push((R.ecx >>> 0)); // 5d70e6: push ecx
        R.push((R.esi >>> 0)); // 5d70e7: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d70e8: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d70ed: add esp, 0xc
        R.push(0x0); // 5d70f0: push 0
        R.push(0x1000); // 5d70f2: push 0x1000
        pc = 0x5d710c; continue; // 5d70f7: jmp 0x5d710c
      case 0x5d70f9:
        R.push(0x2); // 5d70f9: push 2
        R.push((R.ecx >>> 0)); // 5d70fb: push ecx
        R.push((R.esi >>> 0)); // 5d70fc: push esi
        R.call(0x587c60, { n: 3, thisEcx: false, calleeClean: false }); // 5d70fd: call 0x587c60
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5d7102: add esp, 0xc
        R.push(0x0); // 5d7105: push 0
        R.push(0x800); // 5d7107: push 0x800
        pc = 0x5d710c; continue;
      case 0x5d710c:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5d710c: mov ecx, dword ptr [esp + 0x18]
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5d7110: call 0x867700
        pc = 0x5d7115; continue;
      case 0x5d7115:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5d7115: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 5d7119: add esi, 0x6e
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5d711c: cmp esi, eax
        if (R.cf) { pc = 0x5d6f15; continue; } // 5d711e: jb 0x5d6f15
        pc = 0x5d7124; continue;
      case 0x5d7124:
        R.edi = (R.pop()) | 0; // 5d7124: pop edi
        R.esi = (R.pop()) | 0; // 5d7125: pop esi
        R.ebp = (R.pop()) | 0; // 5d7126: pop ebp
        R.ebx = (R.pop()) | 0; // 5d7127: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d7128: add esp, 8
        return R.ret(0); // 5d712b: ret 
      case 0x5d712c:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5d712c: mov ecx, dword ptr [0xae235c]
        R.eax = (0x51eb851f) | 0; // 5d7132: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d7137: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5d7139: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5d713c: mov eax, edx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5d713e: xor esi, esi
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d7140: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d7143: add edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5d7145: test edx, edx
        if (R.cLE) { pc = 0x5d7187; continue; } // 5d7147: jle 0x5d7187
        pc = 0x5d7149; continue;
      case 0x5d7149:
        R.push((R.ecx >>> 0)); // 5d7149: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5d714a: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5d714f: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5d7155: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5d7158: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d715b: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d715d: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5d715f: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 5d7162: push eax
        R.call(0x5d7190, { n: 2, thisEcx: false, calleeClean: false }); // 5d7163: call 0x5d7190
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5d7168: mov ecx, dword ptr [0xae235c]
        R.eax = (0x51eb851f) | 0; // 5d716e: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5d7173: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5d7175: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 5d7178: mov eax, edx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d717a: add esp, 8
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 5d717d: shr eax, 0x1f
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5d7180: inc esi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5d7181: add edx, eax
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5d7183: cmp esi, edx
        if (R.cL) { pc = 0x5d7149; continue; } // 5d7185: jl 0x5d7149
        pc = 0x5d7187; continue;
      case 0x5d7187:
        R.edi = (R.pop()) | 0; // 5d7187: pop edi
        R.esi = (R.pop()) | 0; // 5d7188: pop esi
        R.ebp = (R.pop()) | 0; // 5d7189: pop ebp
        R.ebx = (R.pop()) | 0; // 5d718a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5d718b: add esp, 8
        return R.ret(0); // 5d718e: ret 
      default: throw new Error(`f_5d6d10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
