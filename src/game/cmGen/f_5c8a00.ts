// 0x5c8a00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 5c88f0=2tc, 5e8290=0, 68d020=0t, 68d040=0t, 68d0d0=2tc, 765e30=1tc, 766800=1tc, 90bde0=2, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 945a09=10, 945b00=2, 945bfe=4t, 9462bb=4c, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c8a00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c8a00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c8a00:
        R.push(0xffffffff); // 5c8a00: push -1
        R.push(0x95a33b); // 5c8a02: push 0x95a33b
        R.eax = (0) | 0; // 5c8a07: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c8a0d: push eax
        /* fs */ // 5c8a0e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x3b8, 32)) | 0; // 5c8a15: sub esp, 0x3b8
        R.push((R.ebx >>> 0)); // 5c8a1b: push ebx
        R.push((R.ebp >>> 0)); // 5c8a1c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5c8a1d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 5c8a1f: push esi
        R.push((R.edi >>> 0)); // 5c8a20: push edi
        R.ecx = (((R.esp + 0x360) | 0)) | 0; // 5c8a21: lea ecx, [esp + 0x360]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5c8a28: mov dword ptr [esp + 0x24], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c8a2c: call 0x54a110
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c8a31: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x3d0) | 0) >>> 0, 0x0); // 5c8a35: mov dword ptr [esp + 0x3d0], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c8a40: call 0x54a110
        R.push(0x5a53c0); // 5c8a45: push 0x5a53c0
        R.push(0x645800); // 5c8a4a: push 0x645800
        R.push(0xa); // 5c8a4f: push 0xa
        R.eax = (((R.esp + 0x69) | 0)) | 0; // 5c8a51: lea eax, [esp + 0x69]
        R.push(0x19); // 5c8a55: push 0x19
        R.push((R.eax >>> 0)); // 5c8a57: push eax
        R.m.w8(((R.esp + 0x3e4) | 0) >>> 0, 0x1); // 5c8a58: mov byte ptr [esp + 0x3e4], 1
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 5c8a60: call 0x9463af
        R.push(0x98f928); // 5c8a65: push 0x98f928
        R.push(0x9cd0f4); // 5c8a6a: push 0x9cd0f4
        R.push(0x987da0); // 5c8a6f: push 0x987da0
        R.m.w8(((R.esp + 0x3dc) | 0) >>> 0, 0x2); // 5c8a74: mov byte ptr [esp + 0x3dc], 2
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5c8a7c: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c8a81: add esp, 8
        R.push((R.eax >>> 0)); // 5c8a84: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5c8a85: call 0x945b00
        R.ebx = ((R.eax >>> 0)) | 0; // 5c8a8a: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5c8a8c: add esp, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5c8a8f: test ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5c8a91: mov dword ptr [esp + 0x14], ebx
        if (!R.zf) { pc = 0x5c8ab9; continue; } // 5c8a95: jne 0x5c8ab9
        pc = 0x5c8a97; continue;
      case 0x5c8a97:
        R.push(0x5a53c0); // 5c8a97: push 0x5a53c0
        R.push(0xa); // 5c8a9c: push 0xa
        R.ecx = (((R.esp + 0x65) | 0)) | 0; // 5c8a9e: lea ecx, [esp + 0x65]
        R.push(0x19); // 5c8aa2: push 0x19
        R.push((R.ecx >>> 0)); // 5c8aa4: push ecx
        R.m.w8(((R.esp + 0x3e0) | 0) >>> 0, 0x1); // 5c8aa5: mov byte ptr [esp + 0x3e0], 1
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c8aad: call 0x9462bb
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8ab2: xor eax, eax
        pc = 0x5c94f0; continue; // 5c8ab4: jmp 0x5c94f0
      case 0x5c8ab9:
        R.push((R.ebx >>> 0)); // 5c8ab9: push ebx
        R.push(0x1); // 5c8aba: push 1
        R.edx = (((R.ebp + 0xa7) | 0)) | 0; // 5c8abc: lea edx, [ebp + 0xa7]
        R.push(0x8); // 5c8ac2: push 8
        R.push((R.edx >>> 0)); // 5c8ac4: push edx
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 5c8ac5: call 0x945bfe
        R.push((R.ebx >>> 0)); // 5c8aca: push ebx
        R.eax = (((R.ebp + 0xaf) | 0)) | 0; // 5c8acb: lea eax, [ebp + 0xaf]
        R.push(0x1); // 5c8ad1: push 1
        R.push(0x2); // 5c8ad3: push 2
        R.push((R.eax >>> 0)); // 5c8ad5: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 5c8ad6: call 0x945bfe
        R.push((R.ebx >>> 0)); // 5c8adb: push ebx
        R.push(0x1); // 5c8adc: push 1
        R.eax = (((R.ebp + 0x34dc) | 0)) | 0; // 5c8ade: lea eax, [ebp + 0x34dc]
        R.push(0x4); // 5c8ae4: push 4
        R.push((R.eax >>> 0)); // 5c8ae6: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 5c8ae7: call 0x945bfe
        R.push((R.ebx >>> 0)); // 5c8aec: push ebx
        R.edi = (((R.ebp + 0x34e0) | 0)) | 0; // 5c8aed: lea edi, [ebp + 0x34e0]
        R.push(0x1); // 5c8af3: push 1
        R.push(0x4); // 5c8af5: push 4
        R.push((R.edi >>> 0)); // 5c8af7: push edi
        R.call(0x945bfe, { n: 16, thisEcx: true, calleeClean: false }); // 5c8af8: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5c8afd: add esp, 0x40
        R.esi = (((R.ebp + 0x34e4) | 0)) | 0; // 5c8b00: lea esi, [ebp + 0x34e4]
        R.push((R.ebx >>> 0)); // 5c8b06: push ebx
        R.push(0x1); // 5c8b07: push 1
        R.push(0x4); // 5c8b09: push 4
        R.push((R.esi >>> 0)); // 5c8b0b: push esi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8b0c: call 0x945bfe
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c8b11: mov esi, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8b13: add esp, 0x10
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c8b16: test esi, esi
        if (R.cLE) { pc = 0x5c8bb4; continue; } // 5c8b18: jle 0x5c8bb4
        pc = 0x5c8b1e; continue;
      case 0x5c8b1e:
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 5c8b1e: lea ecx, [esi + esi*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5c8b21: shl ecx, 2
        R.push((R.ecx >>> 0)); // 5c8b24: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5c8b25: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8b2a: add esp, 4
        R.m.w32(((R.ebp + 0x34d8) | 0) >>> 0, (R.eax >>> 0)); // 5c8b2d: mov dword ptr [ebp + 0x34d8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8b33: test eax, eax
        if (!R.zf) { pc = 0x5c8ba5; continue; } // 5c8b35: jne 0x5c8ba5
        pc = 0x5c8b37; continue;
      case 0x5c8b37:
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c8b37: lea edx, [esp + 0x15c]
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c8b3e: lea eax, [esp + 0x25c]
        R.push((R.edx >>> 0)); // 5c8b45: push edx
        R.push((R.eax >>> 0)); // 5c8b46: push eax
        R.push(0x0); // 5c8b47: push 0
        R.push(0x0); // 5c8b49: push 0
        R.push(0x9cd0a0); // 5c8b4b: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c8b50: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c8b55: add esp, 0x14
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c8b58: lea ecx, [esp + 0x15c]
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 5c8b5f: lea edx, [esp + 0x25c]
        R.push(0x121a); // 5c8b66: push 0x121a
        R.push((R.ecx >>> 0)); // 5c8b6b: push ecx
        R.push((R.edx >>> 0)); // 5c8b6c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c8b6d: call 0x90d130
        R.push((R.eax >>> 0)); // 5c8b72: push eax
        R.push(0x9870e8); // 5c8b73: push 0x9870e8
        R.push(0xae24d0); // 5c8b78: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c8b7d: call 0x944c9f
        R.push(0x0); // 5c8b82: push 0
        R.push(0xae24d0); // 5c8b84: push 0xae24d0
        R.push(0x9870e0); // 5c8b89: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c8b8e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c8b93: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c8b96: mov dword ptr [0xb67a34], 0
        pc = 0x5c960b; continue; // 5c8ba0: jmp 0x5c960b
      case 0x5c8ba5:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c8ba5: mov ecx, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 5c8ba7: push ebx
        R.push((R.ecx >>> 0)); // 5c8ba8: push ecx
        R.push(0x14); // 5c8ba9: push 0x14
        R.push((R.eax >>> 0)); // 5c8bab: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8bac: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8bb1: add esp, 0x10
        pc = 0x5c8bb4; continue;
      case 0x5c8bb4:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c8bb4: mov edx, dword ptr [esp + 0x14]
        R.edi = (((R.ebp + 0xb1) | 0)) | 0; // 5c8bb8: lea edi, [ebp + 0xb1]
        R.push((R.edx >>> 0)); // 5c8bbe: push edx
        R.push(0x7f); // 5c8bbf: push 0x7f
        R.push(0x69); // 5c8bc1: push 0x69
        R.push((R.edi >>> 0)); // 5c8bc3: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8bc4: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8bc9: add esp, 0x10
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c8bcc: xor ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x7f); // 5c8bce: mov dword ptr [esp + 0x1c], 0x7f
        pc = 0x5c8bd6; continue;
      case 0x5c8bd6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c8bd6: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c8bd8: cmp eax, -1
        if (R.zf) { pc = 0x5c8bf4; continue; } // 5c8bdb: je 0x5c8bf4
        pc = 0x5c8bdd; continue;
      case 0x5c8bdd:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c8bdd: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c8be3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c8be6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8be9: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8beb: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c8bed: lea eax, [edx + ecx*4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 5c8bf0: mov dword ptr [edi], eax
        pc = 0x5c8bfa; continue; // 5c8bf2: jmp 0x5c8bfa
      case 0x5c8bf4:
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 5c8bf4: mov dword ptr [edi], 0
        pc = 0x5c8bfa; continue;
      case 0x5c8bfa:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 5c8bfa: cmp dword ptr [edi], 0
        if (R.zf) { pc = 0x5c8ce3; continue; } // 5c8bfd: je 0x5c8ce3
        pc = 0x5c8c03; continue;
      case 0x5c8c03:
        R.ecx = (((R.edi + 0x15) | 0)) | 0; // 5c8c03: lea ecx, [edi + 0x15]
        R.edx = (0x4) | 0; // 5c8c06: mov edx, 4
        pc = 0x5c8c0b; continue;
      case 0x5c8c0b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c8c0b: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c8c0d: cmp eax, -1
        if (R.zf) { pc = 0x5c8c2e; continue; } // 5c8c10: je 0x5c8c2e
        pc = 0x5c8c12; continue;
      case 0x5c8c12:
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c8c12: mov ebp, dword ptr [0xae23b4]
        R.esi = (((R.eax + R.eax * 8) | 0)) | 0; // 5c8c18: lea esi, [eax + eax*8]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5c8c1b: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8c1e: add esi, eax
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8c20: add ebp, eax
        R.eax = (((R.ebp + R.esi * 4) | 0)) | 0; // 5c8c22: lea eax, [ebp + esi*4]
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c8c26: mov ebp, dword ptr [esp + 0x24]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5c8c2a: mov dword ptr [ecx], eax
        pc = 0x5c8c34; continue; // 5c8c2c: jmp 0x5c8c34
      case 0x5c8c2e:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5c8c2e: mov dword ptr [ecx], 0
        pc = 0x5c8c34; continue;
      case 0x5c8c34:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5c8c34: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5c8c37: dec edx
        if (!R.zf) { pc = 0x5c8c0b; continue; } // 5c8c38: jne 0x5c8c0b
        pc = 0x5c8c3a; continue;
      case 0x5c8c3a:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5c8c3a: mov eax, dword ptr [edi + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8c3d: test eax, eax
        if (R.zf) { pc = 0x5c8ce3; continue; } // 5c8c3f: je 0x5c8ce3
        pc = 0x5c8c45; continue;
      case 0x5c8c45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c8c45: mov al, byte ptr [edi + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5c8c48: cmp al, 2
        if (!R.zf) { pc = 0x5c8c8f; continue; } // 5c8c4a: jne 0x5c8c8f
        pc = 0x5c8c4c; continue;
      case 0x5c8c4c:
        R.push(0xf6); // 5c8c4c: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c8c51: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8c56: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c8c59: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8c5d: test eax, eax
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x3); // 5c8c5f: mov byte ptr [esp + 0x3d0], 3
        if (R.zf) { pc = 0x5c8cd6; continue; } // 5c8c67: je 0x5c8cd6
        pc = 0x5c8c69; continue;
      case 0x5c8c69:
        R.edx = (((R.m.u16(((R.ebp + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c8c69: movsx edx, word ptr [ebp + 0xaf]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5c8c70: add edx, ebx
        R.esi = (((R.edx + R.edx * 2) | 0)) | 0; // 5c8c72: lea esi, [edx + edx*2]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 5c8c75: lea ecx, [esi + esi*8]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5c8c78: mov esi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5c8c7e: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c8c81: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5c8c83: add ecx, esi
        R.push((R.ecx >>> 0)); // 5c8c85: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c8c86: mov ecx, eax
        R.call(0x766800, { n: 1, thisEcx: true, calleeClean: true }); // 5c8c88: call 0x766800
        pc = 0x5c8cd8; continue; // 5c8c8d: jmp 0x5c8cd8
      case 0x5c8c8f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c8c8f: cmp al, 1
        if (!R.zf) { pc = 0x5c8ce3; continue; } // 5c8c91: jne 0x5c8ce3
        pc = 0x5c8c93; continue;
      case 0x5c8c93:
        R.push(0xbc); // 5c8c93: push 0xbc
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c8c98: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8c9d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c8ca0: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8ca4: test eax, eax
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x4); // 5c8ca6: mov byte ptr [esp + 0x3d0], 4
        if (R.zf) { pc = 0x5c8cd6; continue; } // 5c8cae: je 0x5c8cd6
        pc = 0x5c8cb0; continue;
      case 0x5c8cb0:
        R.edx = (((R.m.u16(((R.ebp + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c8cb0: movsx edx, word ptr [ebp + 0xaf]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5c8cb7: add edx, ebx
        R.esi = (((R.edx + R.edx * 2) | 0)) | 0; // 5c8cb9: lea esi, [edx + edx*2]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 5c8cbc: lea ecx, [esi + esi*8]
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5c8cbf: mov esi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5c8cc5: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c8cc8: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5c8cca: add ecx, esi
        R.push((R.ecx >>> 0)); // 5c8ccc: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c8ccd: mov ecx, eax
        R.call(0x765e30, { n: 1, thisEcx: true, calleeClean: true }); // 5c8ccf: call 0x765e30
        pc = 0x5c8cd8; continue; // 5c8cd4: jmp 0x5c8cd8
      case 0x5c8cd6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8cd6: xor eax, eax
        pc = 0x5c8cd8; continue;
      case 0x5c8cd8:
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x2); // 5c8cd8: mov byte ptr [esp + 0x3d0], 2
        R.m.w32(((R.edi + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 5c8ce0: mov dword ptr [edi + 0x65], eax
        pc = 0x5c8ce3; continue;
      case 0x5c8ce3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c8ce3: mov eax, dword ptr [esp + 0x1c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5c8ce7: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x69, 32)) | 0; // 5c8ce8: add edi, 0x69
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c8ceb: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c8cec: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x5c8bd6; continue; } // 5c8cf0: jne 0x5c8bd6
        pc = 0x5c8cf6; continue;
      case 0x5c8cf6:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c8cf6: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c8cfa: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 5c8cfe: push edx
        R.push(0x1); // 5c8cff: push 1
        R.push(0x4); // 5c8d01: push 4
        R.push((R.eax >>> 0)); // 5c8d03: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8d04: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8d09: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c8d0c: cmp eax, 1
        if (R.zf) { pc = 0x5c8da0; continue; } // 5c8d0f: je 0x5c8da0
        pc = 0x5c8d15; continue;
      case 0x5c8d15:
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 5c8d15: lea ecx, [esp + 0x25c]
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c8d1c: lea edx, [esp + 0x15c]
        R.push((R.ecx >>> 0)); // 5c8d23: push ecx
        R.push((R.edx >>> 0)); // 5c8d24: push edx
        R.push(0x0); // 5c8d25: push 0
        R.push(0x0); // 5c8d27: push 0
        R.push(0x9cd0a0); // 5c8d29: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c8d2e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c8d33: add esp, 0x14
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c8d36: lea eax, [esp + 0x25c]
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c8d3d: lea ecx, [esp + 0x15c]
        R.push(0x1257); // 5c8d44: push 0x1257
        R.push((R.eax >>> 0)); // 5c8d49: push eax
        R.push((R.ecx >>> 0)); // 5c8d4a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c8d4b: call 0x90d130
        R.push((R.eax >>> 0)); // 5c8d50: push eax
        R.push(0x9870e8); // 5c8d51: push 0x9870e8
        R.push(0xae24d0); // 5c8d56: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c8d5b: call 0x944c9f
        R.push(0x0); // 5c8d60: push 0
        R.push(0xae24d0); // 5c8d62: push 0xae24d0
        R.push(0x9870e0); // 5c8d67: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c8d6c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c8d71: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c8d74: mov dword ptr [0xb67a34], 0
        pc = 0x5c8d7e; continue;
      case 0x5c8d7e:
        R.push(0x5a53c0); // 5c8d7e: push 0x5a53c0
        R.push(0xa); // 5c8d83: push 0xa
        R.edx = (((R.esp + 0x65) | 0)) | 0; // 5c8d85: lea edx, [esp + 0x65]
        R.push(0x19); // 5c8d89: push 0x19
        R.push((R.edx >>> 0)); // 5c8d8b: push edx
        R.m.w8(((R.esp + 0x3e0) | 0) >>> 0, 0x1); // 5c8d8c: mov byte ptr [esp + 0x3e0], 1
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c8d94: call 0x9462bb
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8d99: xor eax, eax
        pc = 0x5c94f0; continue; // 5c8d9b: jmp 0x5c94f0
      case 0x5c8da0:
        R.esi = (R.m.u32(((R.ebp + 0x34c8) | 0) >>> 0)) | 0; // 5c8da0: mov esi, dword ptr [ebp + 0x34c8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c8da6: xor ebx, ebx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5c8da8: cmp esi, ebx
        if (R.zf) { pc = 0x5c8dc2; continue; } // 5c8daa: je 0x5c8dc2
        pc = 0x5c8dac; continue;
      case 0x5c8dac:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c8dac: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c8dae: call 0x68d040
        R.push((R.esi >>> 0)); // 5c8db3: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c8db4: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8db9: add esp, 4
        R.m.w32(((R.ebp + 0x34c8) | 0) >>> 0, (R.ebx >>> 0)); // 5c8dbc: mov dword ptr [ebp + 0x34c8], ebx
        pc = 0x5c8dc2; continue;
      case 0x5c8dc2:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c8dc2: cmp dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x5c8eaa; continue; } // 5c8dc6: je 0x5c8eaa
        pc = 0x5c8dcc; continue;
      case 0x5c8dcc:
        R.push(0xe); // 5c8dcc: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c8dce: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8dd3: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c8dd6: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8dda: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x5); // 5c8ddc: mov byte ptr [esp + 0x3d0], 5
        if (R.zf) { pc = 0x5c8def; continue; } // 5c8de4: je 0x5c8def
        pc = 0x5c8de6; continue;
      case 0x5c8de6:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c8de6: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c8de8: call 0x68d020
        pc = 0x5c8df1; continue; // 5c8ded: jmp 0x5c8df1
      case 0x5c8def:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8def: xor eax, eax
        pc = 0x5c8df1; continue;
      case 0x5c8df1:
        R.m.w32(((R.ebp + 0x34c8) | 0) >>> 0, (R.eax >>> 0)); // 5c8df1: mov dword ptr [ebp + 0x34c8], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c8df7: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c8dfb: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8dfd: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x2); // 5c8dff: mov byte ptr [esp + 0x3d0], 2
        if (R.cLE) { pc = 0x5c8eaa; continue; } // 5c8e07: jle 0x5c8eaa
        pc = 0x5c8e0d; continue;
      case 0x5c8e0d:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c8e0d: mov edi, dword ptr [esp + 0x14]
        pc = 0x5c8e11; continue;
      case 0x5c8e11:
        R.push((R.edi >>> 0)); // 5c8e11: push edi
        R.push(0x1); // 5c8e12: push 1
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5c8e14: lea eax, [esp + 0x38]
        R.push(0x19); // 5c8e18: push 0x19
        R.push((R.eax >>> 0)); // 5c8e1a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8e1b: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5c8e20: mov eax, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c8e24: mov ecx, dword ptr [0xae23b4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8e2a: add esp, 0x10
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c8e2d: cmp eax, -1
        if (R.zf) { pc = 0x5c8e45; continue; } // 5c8e30: je 0x5c8e45
        pc = 0x5c8e32; continue;
      case 0x5c8e32:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c8e32: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c8e35: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8e38: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c8e3a: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 5c8e3c: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 5c8e3f: mov dword ptr [esp + 0x3c], edx
        pc = 0x5c8e49; continue; // 5c8e43: jmp 0x5c8e49
      case 0x5c8e45:
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 5c8e45: mov dword ptr [esp + 0x3c], ebx
        pc = 0x5c8e49; continue;
      case 0x5c8e49:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5c8e49: mov eax, dword ptr [esp + 0x40]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c8e4d: cmp eax, -1
        if (R.zf) { pc = 0x5c8e65; continue; } // 5c8e50: je 0x5c8e65
        pc = 0x5c8e52; continue;
      case 0x5c8e52:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c8e52: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c8e55: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8e58: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c8e5a: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 5c8e5c: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 5c8e5f: mov dword ptr [esp + 0x40], edx
        pc = 0x5c8e69; continue; // 5c8e63: jmp 0x5c8e69
      case 0x5c8e65:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 5c8e65: mov dword ptr [esp + 0x40], ebx
        pc = 0x5c8e69; continue;
      case 0x5c8e69:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5c8e69: mov eax, dword ptr [esp + 0x44]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c8e6d: cmp eax, -1
        if (R.zf) { pc = 0x5c8e85; continue; } // 5c8e70: je 0x5c8e85
        pc = 0x5c8e72; continue;
      case 0x5c8e72:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c8e72: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c8e75: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8e78: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c8e7a: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c8e7c: lea eax, [ecx + edx*4]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 5c8e7f: mov dword ptr [esp + 0x44], eax
        pc = 0x5c8e89; continue; // 5c8e83: jmp 0x5c8e89
      case 0x5c8e85:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 5c8e85: mov dword ptr [esp + 0x44], ebx
        pc = 0x5c8e89; continue;
      case 0x5c8e89:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5c8e89: lea ecx, [esp + 0x30]
        R.push(0x19); // 5c8e8d: push 0x19
        R.push((R.ecx >>> 0)); // 5c8e8f: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x34c8) | 0) >>> 0)) | 0; // 5c8e90: mov ecx, dword ptr [ebp + 0x34c8]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c8e96: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c8e9b: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c8e9f: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c8ea0: cmp esi, eax
        if (R.cL) { pc = 0x5c8e11; continue; } // 5c8ea2: jl 0x5c8e11
        pc = 0x5c8ea8; continue;
      case 0x5c8ea8:
        pc = 0x5c8eae; continue; // 5c8ea8: jmp 0x5c8eae
      case 0x5c8eaa:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c8eaa: mov edi, dword ptr [esp + 0x14]
        pc = 0x5c8eae; continue;
      case 0x5c8eae:
        R.push((R.edi >>> 0)); // 5c8eae: push edi
        R.push(0x1); // 5c8eaf: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5c8eb1: lea edx, [esp + 0x18]
        R.push(0x4); // 5c8eb5: push 4
        R.push((R.edx >>> 0)); // 5c8eb7: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8eb8: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8ebd: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c8ec0: cmp eax, 1
        if (R.zf) { pc = 0x5c8f2c; continue; } // 5c8ec3: je 0x5c8f2c
        pc = 0x5c8ec5; continue;
      case 0x5c8ec5:
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c8ec5: lea eax, [esp + 0x25c]
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c8ecc: lea ecx, [esp + 0x15c]
        R.push((R.eax >>> 0)); // 5c8ed3: push eax
        R.push((R.ecx >>> 0)); // 5c8ed4: push ecx
        R.push((R.ebx >>> 0)); // 5c8ed5: push ebx
        R.push((R.ebx >>> 0)); // 5c8ed6: push ebx
        R.push(0x9cd0a0); // 5c8ed7: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c8edc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c8ee1: add esp, 0x14
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 5c8ee4: lea edx, [esp + 0x25c]
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 5c8eeb: lea eax, [esp + 0x15c]
        R.push(0x1287); // 5c8ef2: push 0x1287
        R.push((R.edx >>> 0)); // 5c8ef7: push edx
        R.push((R.eax >>> 0)); // 5c8ef8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c8ef9: call 0x90d130
        R.push((R.eax >>> 0)); // 5c8efe: push eax
        R.push(0x9870e8); // 5c8eff: push 0x9870e8
        R.push(0xae24d0); // 5c8f04: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c8f09: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c8f0e: push ebx
        R.push(0xae24d0); // 5c8f0f: push 0xae24d0
        R.push(0x9870e0); // 5c8f14: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c8f19: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c8f1e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c8f21: mov dword ptr [0xb67a34], ebx
        pc = 0x5c8a97; continue; // 5c8f27: jmp 0x5c8a97
      case 0x5c8f2c:
        R.esi = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c8f2c: mov esi, dword ptr [ebp + 0x34d0]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5c8f32: cmp esi, ebx
        if (R.zf) { pc = 0x5c8f4c; continue; } // 5c8f34: je 0x5c8f4c
        pc = 0x5c8f36; continue;
      case 0x5c8f36:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c8f36: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c8f38: call 0x68d040
        R.push((R.esi >>> 0)); // 5c8f3d: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c8f3e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8f43: add esp, 4
        R.m.w32(((R.ebp + 0x34d0) | 0) >>> 0, (R.ebx >>> 0)); // 5c8f46: mov dword ptr [ebp + 0x34d0], ebx
        pc = 0x5c8f4c; continue;
      case 0x5c8f4c:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c8f4c: cmp dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x5c8ff6; continue; } // 5c8f50: je 0x5c8ff6
        pc = 0x5c8f56; continue;
      case 0x5c8f56:
        R.push(0xe); // 5c8f56: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c8f58: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c8f5d: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c8f60: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8f64: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x6); // 5c8f66: mov byte ptr [esp + 0x3d0], 6
        if (R.zf) { pc = 0x5c8f79; continue; } // 5c8f6e: je 0x5c8f79
        pc = 0x5c8f70; continue;
      case 0x5c8f70:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c8f70: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c8f72: call 0x68d020
        pc = 0x5c8f7b; continue; // 5c8f77: jmp 0x5c8f7b
      case 0x5c8f79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8f79: xor eax, eax
        pc = 0x5c8f7b; continue;
      case 0x5c8f7b:
        R.m.w32(((R.ebp + 0x34d0) | 0) >>> 0, (R.eax >>> 0)); // 5c8f7b: mov dword ptr [ebp + 0x34d0], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c8f81: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c8f85: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8f87: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x2); // 5c8f89: mov byte ptr [esp + 0x3d0], 2
        if (R.cLE) { pc = 0x5c8ff6; continue; } // 5c8f91: jle 0x5c8ff6
        pc = 0x5c8f93; continue;
      case 0x5c8f93:
        R.push((R.edi >>> 0)); // 5c8f93: push edi
        R.push(0x1); // 5c8f94: push 1
        R.edx = (((R.esp + 0x23) | 0)) | 0; // 5c8f96: lea edx, [esp + 0x23]
        R.push(0x1); // 5c8f9a: push 1
        R.push((R.edx >>> 0)); // 5c8f9c: push edx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c8f9d: call 0x945bfe
        R.eax = (((R.ebp + 0xb1) | 0)) | 0; // 5c8fa2: lea eax, [ebp + 0xb1]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c8fa8: add esp, 0x10
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c8fab: cmp eax, ebx
        if (!R.zf) { pc = 0x5c8fb3; continue; } // 5c8fad: jne 0x5c8fb3
        pc = 0x5c8faf; continue;
      case 0x5c8faf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c8faf: xor eax, eax
        pc = 0x5c8fd7; continue; // 5c8fb1: jmp 0x5c8fd7
      case 0x5c8fb3:
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c8fb3: movsx ecx, byte ptr [esp + 0x1b]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 5c8fb8: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c8fbf: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5c8fc1: lea eax, [eax + eax*2]
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 5c8fc4: lea ecx, [ebp + eax*4]
        R.ecx = (((R.eax + R.ecx + 0xb1) | 0)) | 0; // 5c8fc8: lea ecx, [eax + ecx + 0xb1]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5c8fcf: mov eax, dword ptr [ecx]
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5c8fd1: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5c8fd3: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5c8fd5: and eax, ecx
        pc = 0x5c8fd7; continue;
      case 0x5c8fd7:
        R.ecx = (R.m.u32(((R.ebp + 0x34d0) | 0) >>> 0)) | 0; // 5c8fd7: mov ecx, dword ptr [ebp + 0x34d0]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5c8fdd: lea edx, [esp + 0x24]
        R.push(0x4); // 5c8fe1: push 4
        R.push((R.edx >>> 0)); // 5c8fe3: push edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5c8fe4: mov dword ptr [esp + 0x2c], eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c8fe8: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c8fed: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c8ff1: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c8ff2: cmp esi, eax
        if (R.cL) { pc = 0x5c8f93; continue; } // 5c8ff4: jl 0x5c8f93
        pc = 0x5c8ff6; continue;
      case 0x5c8ff6:
        R.push((R.edi >>> 0)); // 5c8ff6: push edi
        R.push(0x1); // 5c8ff7: push 1
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5c8ff9: lea eax, [esp + 0x18]
        R.push(0x4); // 5c8ffd: push 4
        R.push((R.eax >>> 0)); // 5c8fff: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c9000: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c9005: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c9008: cmp eax, 1
        if (R.zf) { pc = 0x5c9074; continue; } // 5c900b: je 0x5c9074
        pc = 0x5c900d; continue;
      case 0x5c900d:
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 5c900d: lea ecx, [esp + 0x25c]
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c9014: lea edx, [esp + 0x15c]
        R.push((R.ecx >>> 0)); // 5c901b: push ecx
        R.push((R.edx >>> 0)); // 5c901c: push edx
        R.push((R.ebx >>> 0)); // 5c901d: push ebx
        R.push((R.ebx >>> 0)); // 5c901e: push ebx
        R.push(0x9cd0a0); // 5c901f: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c9024: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c9029: add esp, 0x14
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c902c: lea eax, [esp + 0x25c]
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c9033: lea ecx, [esp + 0x15c]
        R.push(0x12ad); // 5c903a: push 0x12ad
        R.push((R.eax >>> 0)); // 5c903f: push eax
        R.push((R.ecx >>> 0)); // 5c9040: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c9041: call 0x90d130
        R.push((R.eax >>> 0)); // 5c9046: push eax
        R.push(0x9870e8); // 5c9047: push 0x9870e8
        R.push(0xae24d0); // 5c904c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c9051: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c9056: push ebx
        R.push(0xae24d0); // 5c9057: push 0xae24d0
        R.push(0x9870e0); // 5c905c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c9061: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c9066: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c9069: mov dword ptr [0xb67a34], ebx
        pc = 0x5c8d7e; continue; // 5c906f: jmp 0x5c8d7e
      case 0x5c9074:
        R.esi = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c9074: mov esi, dword ptr [ebp + 0x34d4]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5c907a: cmp esi, ebx
        if (R.zf) { pc = 0x5c9094; continue; } // 5c907c: je 0x5c9094
        pc = 0x5c907e; continue;
      case 0x5c907e:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c907e: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c9080: call 0x68d040
        R.push((R.esi >>> 0)); // 5c9085: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c9086: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c908b: add esp, 4
        R.m.w32(((R.ebp + 0x34d4) | 0) >>> 0, (R.ebx >>> 0)); // 5c908e: mov dword ptr [ebp + 0x34d4], ebx
        pc = 0x5c9094; continue;
      case 0x5c9094:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c9094: cmp dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x5c9167; continue; } // 5c9098: je 0x5c9167
        pc = 0x5c909e; continue;
      case 0x5c909e:
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 5c909e: lea ecx, [esp + 0x4c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c90a2: call 0x54a110
        R.ebx = ((R.ebx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 5c90a7: mov bl, 7
        R.push(0xe); // 5c90a9: push 0xe
        R.m.w8(((R.esp + 0x3d4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c90ab: mov byte ptr [esp + 0x3d4], bl
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c90b2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c90b7: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c90ba: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c90be: test eax, eax
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x8); // 5c90c0: mov byte ptr [esp + 0x3d0], 8
        if (R.zf) { pc = 0x5c90d3; continue; } // 5c90c8: je 0x5c90d3
        pc = 0x5c90ca; continue;
      case 0x5c90ca:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c90ca: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c90cc: call 0x68d020
        pc = 0x5c90d5; continue; // 5c90d1: jmp 0x5c90d5
      case 0x5c90d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c90d3: xor eax, eax
        pc = 0x5c90d5; continue;
      case 0x5c90d5:
        R.m.w32(((R.ebp + 0x34d4) | 0) >>> 0, (R.eax >>> 0)); // 5c90d5: mov dword ptr [ebp + 0x34d4], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c90db: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c90df: xor esi, esi
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c90e1: mov byte ptr [esp + 0x3d0], bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c90e8: test eax, eax
        if (R.cLE) { pc = 0x5c915d; continue; } // 5c90ea: jle 0x5c915d
        pc = 0x5c90ec; continue;
      case 0x5c90ec:
        R.push((R.edi >>> 0)); // 5c90ec: push edi
        R.push(0x1); // 5c90ed: push 1
        R.eax = (((R.esp + 0x54) | 0)) | 0; // 5c90ef: lea eax, [esp + 0x54]
        R.push(0x8); // 5c90f3: push 8
        R.push((R.eax >>> 0)); // 5c90f5: push eax
        R.call(0x945bfe, { n: 0, thisEcx: true, calleeClean: false }); // 5c90f6: call 0x945bfe
        R.push((R.edi >>> 0)); // 5c90fb: push edi
        R.push(0x1); // 5c90fc: push 1
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c90fe: lea ecx, [esp + 0x34]
        R.push(0x4); // 5c9102: push 4
        R.push((R.ecx >>> 0)); // 5c9104: push ecx
        R.call(0x945bfe, { n: 8, thisEcx: true, calleeClean: false }); // 5c9105: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5c910a: mov eax, dword ptr [esp + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5c910e: add esp, 0x20
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c9111: cmp eax, -1
        if (R.zf) { pc = 0x5c912b; continue; } // 5c9114: je 0x5c912b
        pc = 0x5c9116; continue;
      case 0x5c9116:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c9116: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c911c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5c911f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c9122: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c9124: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 5c9126: lea eax, [ecx + edx*4]
        pc = 0x5c912d; continue; // 5c9129: jmp 0x5c912d
      case 0x5c912b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c912b: xor eax, eax
        pc = 0x5c912d; continue;
      case 0x5c912d:
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 5c912d: lea edx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5c9131: push eax
        R.push((R.edx >>> 0)); // 5c9132: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 5c9133: mov ecx, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c9135: mov dword ptr [esp + 0x24], eax
        R.call(0x5c88f0, { n: 2, thisEcx: true, calleeClean: true }); // 5c9139: call 0x5c88f0
        R.ecx = (R.m.u32(((R.ebp + 0x34d4) | 0) >>> 0)) | 0; // 5c913e: mov ecx, dword ptr [ebp + 0x34d4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c9144: mov dword ptr [esp + 0x24], eax
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5c9148: lea eax, [esp + 0x24]
        R.push(0x4); // 5c914c: push 4
        R.push((R.eax >>> 0)); // 5c914e: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c914f: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c9154: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c9158: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c9159: cmp esi, eax
        if (R.cL) { pc = 0x5c90ec; continue; } // 5c915b: jl 0x5c90ec
        pc = 0x5c915d; continue;
      case 0x5c915d:
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x2); // 5c915d: mov byte ptr [esp + 0x3d0], 2
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c9165: xor ebx, ebx
        pc = 0x5c9167; continue;
      case 0x5c9167:
        R.push((R.edi >>> 0)); // 5c9167: push edi
        R.push(0x1); // 5c9168: push 1
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c916a: lea ecx, [esp + 0x18]
        R.push(0x4); // 5c916e: push 4
        R.push((R.ecx >>> 0)); // 5c9170: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c9171: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c9176: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c9179: cmp eax, 1
        if (R.zf) { pc = 0x5c91e5; continue; } // 5c917c: je 0x5c91e5
        pc = 0x5c917e; continue;
      case 0x5c917e:
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 5c917e: lea edx, [esp + 0x25c]
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 5c9185: lea eax, [esp + 0x15c]
        R.push((R.edx >>> 0)); // 5c918c: push edx
        R.push((R.eax >>> 0)); // 5c918d: push eax
        R.push((R.ebx >>> 0)); // 5c918e: push ebx
        R.push((R.ebx >>> 0)); // 5c918f: push ebx
        R.push(0x9cd0a0); // 5c9190: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c9195: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c919a: add esp, 0x14
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 5c919d: lea ecx, [esp + 0x25c]
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c91a4: lea edx, [esp + 0x15c]
        R.push(0x12db); // 5c91ab: push 0x12db
        R.push((R.ecx >>> 0)); // 5c91b0: push ecx
        R.push((R.edx >>> 0)); // 5c91b1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c91b2: call 0x90d130
        R.push((R.eax >>> 0)); // 5c91b7: push eax
        R.push(0x9870e8); // 5c91b8: push 0x9870e8
        R.push(0xae24d0); // 5c91bd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c91c2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c91c7: push ebx
        R.push(0xae24d0); // 5c91c8: push 0xae24d0
        R.push(0x9870e0); // 5c91cd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c91d2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c91d7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c91da: mov dword ptr [0xb67a34], ebx
        pc = 0x5c960b; continue; // 5c91e0: jmp 0x5c960b
      case 0x5c91e5:
        R.esi = (R.m.u32(((R.ebp + 0x34cc) | 0) >>> 0)) | 0; // 5c91e5: mov esi, dword ptr [ebp + 0x34cc]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5c91eb: cmp esi, ebx
        if (R.zf) { pc = 0x5c9205; continue; } // 5c91ed: je 0x5c9205
        pc = 0x5c91ef; continue;
      case 0x5c91ef:
        R.ecx = ((R.esi >>> 0)) | 0; // 5c91ef: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5c91f1: call 0x68d040
        R.push((R.esi >>> 0)); // 5c91f6: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5c91f7: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c91fc: add esp, 4
        R.m.w32(((R.ebp + 0x34cc) | 0) >>> 0, (R.ebx >>> 0)); // 5c91ff: mov dword ptr [ebp + 0x34cc], ebx
        pc = 0x5c9205; continue;
      case 0x5c9205:
        R.sub(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.ebx >>> 0), 32); // 5c9205: cmp dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x5c936d; continue; } // 5c9209: je 0x5c936d
        pc = 0x5c920f; continue;
      case 0x5c920f:
        R.push(0xe); // 5c920f: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c9211: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c9216: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c9219: mov dword ptr [esp + 0x20], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c921d: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x9); // 5c921f: mov byte ptr [esp + 0x3d0], 9
        if (R.zf) { pc = 0x5c9232; continue; } // 5c9227: je 0x5c9232
        pc = 0x5c9229; continue;
      case 0x5c9229:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c9229: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c922b: call 0x68d020
        pc = 0x5c9234; continue; // 5c9230: jmp 0x5c9234
      case 0x5c9232:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c9232: xor eax, eax
        pc = 0x5c9234; continue;
      case 0x5c9234:
        R.m.w32(((R.ebp + 0x34cc) | 0) >>> 0, (R.eax >>> 0)); // 5c9234: mov dword ptr [ebp + 0x34cc], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c923a: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c923e: xor esi, esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c9240: cmp eax, ebx
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x2); // 5c9242: mov byte ptr [esp + 0x3d0], 2
        if (R.cLE) { pc = 0x5c936d; continue; } // 5c924a: jle 0x5c936d
        pc = 0x5c9250; continue;
      case 0x5c9250:
        pc = 0x5c9254; continue; // 5c9250: jmp 0x5c9254
      case 0x5c9252:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c9252: xor ebx, ebx
        pc = 0x5c9254; continue;
      case 0x5c9254:
        R.push((R.edi >>> 0)); // 5c9254: push edi
        R.push(0x1); // 5c9255: push 1
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 5c9257: lea ecx, [esp + 0x5c]
        R.push(0x107); // 5c925b: push 0x107
        R.push((R.ecx >>> 0)); // 5c9260: push ecx
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c9261: call 0x945bfe
        R.eax = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 5c9266: mov eax, dword ptr [esp + 0x64]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c926a: mov edx, dword ptr [0xae23b4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c9270: add esp, 0x10
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c9273: cmp eax, -1
        if (R.zf) { pc = 0x5c928b; continue; } // 5c9276: je 0x5c928b
        pc = 0x5c9278; continue;
      case 0x5c9278:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c9278: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c927b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c927e: add ecx, eax
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5c9280: add eax, edx
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 5c9282: lea ecx, [eax + ecx*4]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 5c9285: mov dword ptr [esp + 0x54], ecx
        pc = 0x5c928f; continue; // 5c9289: jmp 0x5c928f
      case 0x5c928b:
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 5c928b: mov dword ptr [esp + 0x54], ebx
        pc = 0x5c928f; continue;
      case 0x5c928f:
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5c928f: mov eax, dword ptr [esp + 0x58]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5c9293: cmp eax, -1
        if (R.zf) { pc = 0x5c92ae; continue; } // 5c9296: je 0x5c92ae
        pc = 0x5c9298; continue;
      case 0x5c9298:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c9298: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c929b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c929e: add ecx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5c92a0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 5c92a5: lea ecx, [eax + ecx*2]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 5c92a8: mov dword ptr [esp + 0x58], ecx
        pc = 0x5c92b2; continue; // 5c92ac: jmp 0x5c92b2
      case 0x5c92ae:
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 5c92ae: mov dword ptr [esp + 0x58], ebx
        pc = 0x5c92b2; continue;
      case 0x5c92b2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c92b2: mov al, byte ptr [esp + 0x5c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c92b6: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c92b8: test al, al
        if (R.cLE) { pc = 0x5c9349; continue; } // 5c92ba: jle 0x5c9349
        pc = 0x5c92c0; continue;
      case 0x5c92c0:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c92c0: movsx ecx, bl
        R.eax = (((R.ecx + R.ecx * 2) | 0)) | 0; // 5c92c3: lea eax, [ecx + ecx*2]
        R.eax = (((R.esp + R.eax * 8 + 0x5d) | 0)) | 0; // 5c92c6: lea eax, [esp + eax*8 + 0x5d]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c92ca: add eax, ecx
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5c92cc: mov ecx, dword ptr [eax + 0xc]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5c92cf: cmp ecx, -1
        if (R.zf) { pc = 0x5c92ea; continue; } // 5c92d2: je 0x5c92ea
        pc = 0x5c92d4; continue;
      case 0x5c92d4:
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c92d4: lea edi, [ecx + ecx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 5c92d7: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c92da: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c92dc: add ecx, edx
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 5c92de: lea ecx, [ecx + edi*4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c92e1: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5c92e5: mov dword ptr [eax + 0xc], ecx
        pc = 0x5c92f1; continue; // 5c92e8: jmp 0x5c92f1
      case 0x5c92ea:
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, 0x0); // 5c92ea: mov dword ptr [eax + 0xc], 0
        pc = 0x5c92f1; continue;
      case 0x5c92f1:
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 5c92f1: mov ecx, dword ptr [eax + 0x10]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5c92f4: cmp ecx, -1
        if (R.zf) { pc = 0x5c930f; continue; } // 5c92f7: je 0x5c930f
        pc = 0x5c92f9; continue;
      case 0x5c92f9:
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c92f9: lea edi, [ecx + ecx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 5c92fc: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c92ff: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c9301: add ecx, edx
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 5c9303: lea ecx, [ecx + edi*4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c9306: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5c930a: mov dword ptr [eax + 0x10], ecx
        pc = 0x5c9316; continue; // 5c930d: jmp 0x5c9316
      case 0x5c930f:
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, 0x0); // 5c930f: mov dword ptr [eax + 0x10], 0
        pc = 0x5c9316; continue;
      case 0x5c9316:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5c9316: mov ecx, dword ptr [eax + 0x14]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 5c9319: cmp ecx, -1
        if (R.zf) { pc = 0x5c9334; continue; } // 5c931c: je 0x5c9334
        pc = 0x5c931e; continue;
      case 0x5c931e:
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 5c931e: lea edi, [ecx + ecx*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 5c9321: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c9324: add edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c9326: add ecx, edx
        R.ecx = (((R.ecx + R.edi * 4) | 0)) | 0; // 5c9328: lea ecx, [ecx + edi*4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c932b: mov edi, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5c932f: mov dword ptr [eax + 0x14], ecx
        pc = 0x5c933b; continue; // 5c9332: jmp 0x5c933b
      case 0x5c9334:
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, 0x0); // 5c9334: mov dword ptr [eax + 0x14], 0
        pc = 0x5c933b; continue;
      case 0x5c933b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c933b: mov al, byte ptr [esp + 0x5c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c933f: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c9341: cmp bl, al
        if (R.cL) { pc = 0x5c92c0; continue; } // 5c9343: jl 0x5c92c0
        pc = 0x5c9349; continue;
      case 0x5c9349:
        R.ecx = (R.m.u32(((R.ebp + 0x34cc) | 0) >>> 0)) | 0; // 5c9349: mov ecx, dword ptr [ebp + 0x34cc]
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 5c934f: lea edx, [esp + 0x54]
        R.push(0x107); // 5c9353: push 0x107
        R.push((R.edx >>> 0)); // 5c9358: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c9359: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c935e: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c9362: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5c9363: cmp esi, eax
        if (R.cL) { pc = 0x5c9252; continue; } // 5c9365: jl 0x5c9252
        pc = 0x5c936b; continue;
      case 0x5c936b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c936b: xor ebx, ebx
        pc = 0x5c936d; continue;
      case 0x5c936d:
        R.push((R.edi >>> 0)); // 5c936d: push edi
        R.push(0x1); // 5c936e: push 1
        R.eax = (((R.ebp + 0x34f4) | 0)) | 0; // 5c9370: lea eax, [ebp + 0x34f4]
        R.push(0x2); // 5c9376: push 2
        R.push((R.eax >>> 0)); // 5c9378: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c9379: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c937e: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c9381: cmp eax, 1
        if (R.zf) { pc = 0x5c9414; continue; } // 5c9384: je 0x5c9414
        pc = 0x5c938a; continue;
      case 0x5c938a:
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 5c938a: lea ecx, [esp + 0x25c]
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c9391: lea edx, [esp + 0x15c]
        R.push((R.ecx >>> 0)); // 5c9398: push ecx
        R.push((R.edx >>> 0)); // 5c9399: push edx
        R.push((R.ebx >>> 0)); // 5c939a: push ebx
        R.push((R.ebx >>> 0)); // 5c939b: push ebx
        R.push(0x9cd0a0); // 5c939c: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c93a1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c93a6: add esp, 0x14
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c93a9: lea eax, [esp + 0x25c]
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c93b0: lea ecx, [esp + 0x15c]
        R.push(0x131b); // 5c93b7: push 0x131b
        R.push((R.eax >>> 0)); // 5c93bc: push eax
        R.push((R.ecx >>> 0)); // 5c93bd: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c93be: call 0x90d130
        R.push((R.eax >>> 0)); // 5c93c3: push eax
        R.push(0x9870e8); // 5c93c4: push 0x9870e8
        R.push(0xae24d0); // 5c93c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c93ce: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5c93d3: push ebx
        R.push(0xae24d0); // 5c93d4: push 0xae24d0
        R.push(0x9870e0); // 5c93d9: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5c93de: call 0x5e8290
        R.push((R.edi >>> 0)); // 5c93e3: push edi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5c93e4: mov dword ptr [0xb67a34], ebx
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5c93ea: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5c93ef: add esp, 0x28
        R.edx = (((R.esp + 0x5d) | 0)) | 0; // 5c93f2: lea edx, [esp + 0x5d]
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x1); // 5c93f6: mov byte ptr [esp + 0x3d0], 1
        R.push(0x5a53c0); // 5c93fe: push 0x5a53c0
        R.push(0xa); // 5c9403: push 0xa
        R.push(0x19); // 5c9405: push 0x19
        R.push((R.edx >>> 0)); // 5c9407: push edx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c9408: call 0x9462bb
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c940d: xor eax, eax
        pc = 0x5c94f0; continue; // 5c940f: jmp 0x5c94f0
      case 0x5c9414:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c9414: mov eax, dword ptr [0xae2350]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c9419: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c941d: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c941f: test eax, eax
        if (R.cLE) { pc = 0x5c94c7; continue; } // 5c9421: jle 0x5c94c7
        pc = 0x5c9427; continue;
      case 0x5c9427:
        R.push(0xe); // 5c9427: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c9429: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c942e: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5c9431: mov dword ptr [esp + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c9435: test eax, eax
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0xa); // 5c9437: mov byte ptr [esp + 0x3d0], 0xa
        if (R.zf) { pc = 0x5c944a; continue; } // 5c943f: je 0x5c944a
        pc = 0x5c9441; continue;
      case 0x5c9441:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c9441: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c9443: call 0x68d020
        pc = 0x5c944c; continue; // 5c9448: jmp 0x5c944c
      case 0x5c944a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c944a: xor eax, eax
        pc = 0x5c944c; continue;
      case 0x5c944c:
        R.ecx = (R.m.u32(((R.ebp + 0x34f6) | 0) >>> 0)) | 0; // 5c944c: mov ecx, dword ptr [ebp + 0x34f6]
        R.push((R.ebx >>> 0)); // 5c9452: push ebx
        R.push(0x1); // 5c9453: push 1
        R.edx = (((R.esp + 0x32) | 0)) | 0; // 5c9455: lea edx, [esp + 0x32]
        R.push(0x2); // 5c9459: push 2
        R.push((R.edx >>> 0)); // 5c945b: push edx
        R.m.w8(((R.esp + 0x3e0) | 0) >>> 0, 0x2); // 5c945c: mov byte ptr [esp + 0x3e0], 2
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 5c9464: mov dword ptr [ecx + edi*4], eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c9467: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c946c: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c946f: cmp eax, 1
        if (!R.zf) { pc = 0x5c950b; continue; } // 5c9472: jne 0x5c950b
        pc = 0x5c9478; continue;
      case 0x5c9478:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5c9478: xor esi, esi
        R.sub(R.m.u16(((R.esp + 0x2a) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5c947a: cmp word ptr [esp + 0x2a], si
        if (R.cLE) { pc = 0x5c94b9; continue; } // 5c947f: jle 0x5c94b9
        pc = 0x5c9481; continue;
      case 0x5c9481:
        R.push((R.ebx >>> 0)); // 5c9481: push ebx
        R.push(0x1); // 5c9482: push 1
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5c9484: lea eax, [esp + 0x34]
        R.push(0x4); // 5c9488: push 4
        R.push((R.eax >>> 0)); // 5c948a: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5c948b: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5c9490: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5c9493: cmp eax, 1
        if (!R.zf) { pc = 0x5c959c; continue; } // 5c9496: jne 0x5c959c
        pc = 0x5c949c; continue;
      case 0x5c949c:
        R.edx = (R.m.u32(((R.ebp + 0x34f6) | 0) >>> 0)) | 0; // 5c949c: mov edx, dword ptr [ebp + 0x34f6]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c94a2: lea ecx, [esp + 0x2c]
        R.push(0x4); // 5c94a6: push 4
        R.push((R.ecx >>> 0)); // 5c94a8: push ecx
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 5c94a9: mov ecx, dword ptr [edx + edi*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c94ac: call 0x68d0d0
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5c94b1: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2a) | 0) >>> 0), 16); // 5c94b2: cmp si, word ptr [esp + 0x2a]
        if (R.cL) { pc = 0x5c9481; continue; } // 5c94b7: jl 0x5c9481
        pc = 0x5c94b9; continue;
      case 0x5c94b9:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5c94b9: mov eax, dword ptr [0xae2350]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5c94be: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5c94bf: cmp edi, eax
        if (R.cL) { pc = 0x5c9427; continue; } // 5c94c1: jl 0x5c9427
        pc = 0x5c94c7; continue;
      case 0x5c94c7:
        R.push((R.ebx >>> 0)); // 5c94c7: push ebx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5c94c8: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c94cd: add esp, 4
        R.ecx = (((R.esp + 0x5d) | 0)) | 0; // 5c94d0: lea ecx, [esp + 0x5d]
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x1); // 5c94d4: mov byte ptr [esp + 0x3d0], 1
        R.push(0x5a53c0); // 5c94dc: push 0x5a53c0
        R.push(0xa); // 5c94e1: push 0xa
        R.push(0x19); // 5c94e3: push 0x19
        R.push((R.ecx >>> 0)); // 5c94e5: push ecx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c94e6: call 0x9462bb
        R.eax = (0x1) | 0; // 5c94eb: mov eax, 1
        pc = 0x5c94f0; continue;
      case 0x5c94f0:
        R.ecx = (R.m.u32(((R.esp + 0x3c8) | 0) >>> 0)) | 0; // 5c94f0: mov ecx, dword ptr [esp + 0x3c8]
        R.edi = (R.pop()) | 0; // 5c94f7: pop edi
        R.esi = (R.pop()) | 0; // 5c94f8: pop esi
        R.ebp = (R.pop()) | 0; // 5c94f9: pop ebp
        R.ebx = (R.pop()) | 0; // 5c94fa: pop ebx
        /* fs */ // 5c94fb: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x3c4, 32)) | 0; // 5c9502: add esp, 0x3c4
        return R.ret(1); // 5c9508: ret 4
      case 0x5c950b:
        R.eax = (((R.esp + 0x25c) | 0)) | 0; // 5c950b: lea eax, [esp + 0x25c]
        R.ecx = (((R.esp + 0x15c) | 0)) | 0; // 5c9512: lea ecx, [esp + 0x15c]
        R.push((R.eax >>> 0)); // 5c9519: push eax
        R.push((R.ecx >>> 0)); // 5c951a: push ecx
        R.push(0x0); // 5c951b: push 0
        R.push(0x0); // 5c951d: push 0
        R.push(0x9cd0a0); // 5c951f: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c9524: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c9529: add esp, 0x14
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 5c952c: lea edx, [esp + 0x25c]
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 5c9533: lea eax, [esp + 0x15c]
        R.push(0x1329); // 5c953a: push 0x1329
        R.push((R.edx >>> 0)); // 5c953f: push edx
        R.push((R.eax >>> 0)); // 5c9540: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c9541: call 0x90d130
        R.push((R.eax >>> 0)); // 5c9546: push eax
        R.push(0x9870e8); // 5c9547: push 0x9870e8
        R.push(0xae24d0); // 5c954c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c9551: call 0x944c9f
        R.push(0x0); // 5c9556: push 0
        R.push(0xae24d0); // 5c9558: push 0xae24d0
        R.push(0x9870e0); // 5c955d: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5c9562: call 0x5e8290
        R.push((R.ebx >>> 0)); // 5c9567: push ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c9568: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5c9572: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5c9577: add esp, 0x28
        R.ecx = (((R.esp + 0x5d) | 0)) | 0; // 5c957a: lea ecx, [esp + 0x5d]
        R.m.w8(((R.esp + 0x3d0) | 0) >>> 0, 0x1); // 5c957e: mov byte ptr [esp + 0x3d0], 1
        R.push(0x5a53c0); // 5c9586: push 0x5a53c0
        R.push(0xa); // 5c958b: push 0xa
        R.push(0x19); // 5c958d: push 0x19
        R.push((R.ecx >>> 0)); // 5c958f: push ecx
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c9590: call 0x9462bb
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c9595: xor eax, eax
        pc = 0x5c94f0; continue; // 5c9597: jmp 0x5c94f0
      case 0x5c959c:
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 5c959c: lea edx, [esp + 0x25c]
        R.eax = (((R.esp + 0x15c) | 0)) | 0; // 5c95a3: lea eax, [esp + 0x15c]
        R.push((R.edx >>> 0)); // 5c95aa: push edx
        R.push((R.eax >>> 0)); // 5c95ab: push eax
        R.push(0x0); // 5c95ac: push 0
        R.push(0x0); // 5c95ae: push 0
        R.push(0x9cd0a0); // 5c95b0: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c95b5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c95ba: add esp, 0x14
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 5c95bd: lea ecx, [esp + 0x25c]
        R.edx = (((R.esp + 0x15c) | 0)) | 0; // 5c95c4: lea edx, [esp + 0x15c]
        R.push(0x1334); // 5c95cb: push 0x1334
        R.push((R.ecx >>> 0)); // 5c95d0: push ecx
        R.push((R.edx >>> 0)); // 5c95d1: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c95d2: call 0x90d130
        R.push((R.eax >>> 0)); // 5c95d7: push eax
        R.push(0x9870e8); // 5c95d8: push 0x9870e8
        R.push(0xae24d0); // 5c95dd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c95e2: call 0x944c9f
        R.push(0x0); // 5c95e7: push 0
        R.push(0xae24d0); // 5c95e9: push 0xae24d0
        R.push(0x9870e0); // 5c95ee: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5c95f3: call 0x5e8290
        R.push((R.ebx >>> 0)); // 5c95f8: push ebx
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c95f9: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5c9603: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5c9608: add esp, 0x28
        pc = 0x5c960b; continue;
      case 0x5c960b:
        R.push(0x5a53c0); // 5c960b: push 0x5a53c0
        R.push(0xa); // 5c9610: push 0xa
        R.eax = (((R.esp + 0x65) | 0)) | 0; // 5c9612: lea eax, [esp + 0x65]
        R.push(0x19); // 5c9616: push 0x19
        R.push((R.eax >>> 0)); // 5c9618: push eax
        R.m.w8(((R.esp + 0x3e0) | 0) >>> 0, 0x1); // 5c9619: mov byte ptr [esp + 0x3e0], 1
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 5c9621: call 0x9462bb
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c9626: xor eax, eax
        pc = 0x5c94f0; continue; // 5c9628: jmp 0x5c94f0
      default: throw new Error(`f_5c8a00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
