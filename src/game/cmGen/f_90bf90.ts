// 0x90bf90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=3t, 9475b5=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90bf90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90bf90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90bf90:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 90bf90: sub esp, 0x224
        R.push((R.esi >>> 0)); // 90bf96: push esi
        R.esi = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 90bf97: mov esi, dword ptr [esp + 0x22c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90bf9e: test esi, esi
        R.push((R.edi >>> 0)); // 90bfa0: push edi
        if (!R.zf) { pc = 0x90bfd3; continue; } // 90bfa1: jne 0x90bfd3
        pc = 0x90bfa3; continue;
      case 0x90bfa3:
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 90bfa3: lea eax, [esp + 0x2c]
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 90bfa7: lea ecx, [esp + 0x12c]
        R.push((R.eax >>> 0)); // 90bfae: push eax
        R.push((R.ecx >>> 0)); // 90bfaf: push ecx
        R.push((R.esi >>> 0)); // 90bfb0: push esi
        R.push((R.esi >>> 0)); // 90bfb1: push esi
        R.push(0xad4134); // 90bfb2: push 0xad4134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90bfb7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90bfbc: add esp, 0x14
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 90bfbf: lea edx, [esp + 0x2c]
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 90bfc3: lea eax, [esp + 0x12c]
        R.push(0x29d); // 90bfca: push 0x29d
        R.push((R.edx >>> 0)); // 90bfcf: push edx
        R.push((R.eax >>> 0)); // 90bfd0: push eax
        pc = 0x90c00f; continue; // 90bfd1: jmp 0x90c00f
      case 0x90bfd3:
        R.edi = ((R.esi >>> 0)) | 0; // 90bfd3: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90bfd5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90bfd8: xor eax, eax
        R.str('repne scasb'); // 90bfda: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90bfdc: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90bfde: dec ecx
        if (!R.zf) { pc = 0x90c04d; continue; } // 90bfdf: jne 0x90c04d
        pc = 0x90bfe1; continue;
      case 0x90bfe1:
        R.ecx = (((R.esp + 0x12c) | 0)) | 0; // 90bfe1: lea ecx, [esp + 0x12c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 90bfe8: lea edx, [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 90bfec: push ecx
        R.push((R.edx >>> 0)); // 90bfed: push edx
        R.push((R.eax >>> 0)); // 90bfee: push eax
        R.push((R.eax >>> 0)); // 90bfef: push eax
        R.push(0xad4134); // 90bff0: push 0xad4134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90bff5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90bffa: add esp, 0x14
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 90bffd: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 90c004: lea ecx, [esp + 0x2c]
        R.push(0x2a4); // 90c008: push 0x2a4
        R.push((R.eax >>> 0)); // 90c00d: push eax
        R.push((R.ecx >>> 0)); // 90c00e: push ecx
        pc = 0x90c00f; continue;
      case 0x90c00f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90c00f: call 0x90d130
        R.push((R.eax >>> 0)); // 90c014: push eax
        R.push(0x9870e8); // 90c015: push 0x9870e8
        R.push(0xae24d0); // 90c01a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90c01f: call 0x944c9f
        R.push(0x0); // 90c024: push 0
        R.push(0xae24d0); // 90c026: push 0xae24d0
        R.push(0x9870e0); // 90c02b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90c030: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90c035: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 90c038: mov dword ptr [0xb67a34], 0
        pc = 0x90c042; continue;
      case 0x90c042:
        R.edi = (R.pop()) | 0; // 90c042: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c043: xor eax, eax
        R.esi = (R.pop()) | 0; // 90c045: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 90c046: add esp, 0x224
        return R.ret(0); // 90c04c: ret 
      case 0x90c04d:
        R.edi = ((R.esi >>> 0)) | 0; // 90c04d: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c04f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c052: xor eax, eax
        R.push((R.ebp >>> 0)); // 90c054: push ebp
        R.str('repne scasb'); // 90c055: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c057: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 90c059: inc ecx
        R.push((R.ecx >>> 0)); // 90c05a: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90c05b: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 90c060: mov ebp, eax
        R.edi = ((R.esi >>> 0)) | 0; // 90c062: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c064: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c067: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90c069: add esp, 4
        R.str('repne scasb'); // 90c06c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c06e: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90c070: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 90c072: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90c074: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 90c076: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90c078: shr ecx, 2
        R.str('rep movsd'); // 90c07b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90c07d: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90c07f: and ecx, 3
        R.str('rep movsb'); // 90c082: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = ((R.ebp >>> 0)) | 0; // 90c084: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c086: or ecx, 0xffffffff
        R.str('repne scasb'); // 90c089: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c08b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90c08d: dec ecx
        R.sub(R.m.u8(((R.ecx + R.ebp + -0x1) | 0) >>> 0), 0x5c, 8); // 90c08e: cmp byte ptr [ecx + ebp - 1], 0x5c
        if (!R.zf) { pc = 0x90c0a5; continue; } // 90c093: jne 0x90c0a5
        pc = 0x90c095; continue;
      case 0x90c095:
        R.edi = ((R.ebp >>> 0)) | 0; // 90c095: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c097: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c09a: xor eax, eax
        R.str('repne scasb'); // 90c09c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c09e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90c0a0: dec ecx
        R.m.w8(((R.ecx + R.ebp + -0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90c0a1: mov byte ptr [ecx + ebp - 1], al
        pc = 0x90c0a5; continue;
      case 0x90c0a5:
        R.edi = ((R.ebp >>> 0)) | 0; // 90c0a5: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c0a7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c0aa: xor eax, eax
        R.str('repne scasb'); // 90c0ac: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c0ae: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 90c0b0: dec ecx
        R.sub(R.m.u8(((R.ecx + R.ebp + -0x1) | 0) >>> 0), 0x3a, 8); // 90c0b1: cmp byte ptr [ecx + ebp - 1], 0x3a
        if (!R.zf) { pc = 0x90c0e2; continue; } // 90c0b6: jne 0x90c0e2
        pc = 0x90c0b8; continue;
      case 0x90c0b8:
        R.edi = (0x9c3730) | 0; // 90c0b8: mov edi, 0x9c3730
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c0bd: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90c0c0: xor eax, eax
        R.str('repne scasb'); // 90c0c2: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 90c0c4: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 90c0c6: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 90c0c8: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 90c0ca: mov edx, ecx
        R.edi = ((R.ebp >>> 0)) | 0; // 90c0cc: mov edi, ebp
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 90c0ce: or ecx, 0xffffffff
        R.str('repne scasb'); // 90c0d1: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90c0d3: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90c0d5: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 90c0d6: shr ecx, 2
        R.str('rep movsd'); // 90c0d9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 90c0db: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 90c0dd: and ecx, 3
        R.str('rep movsb'); // 90c0e0: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x90c0e2; continue;
      case 0x90c0e2:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 90c0e2: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 90c0e6: push eax
        R.push((R.ebp >>> 0)); // 90c0e7: push ebp
        R.call(0x9475b5, { n: 0, thisEcx: false, calleeClean: false }); // 90c0e8: call 0x9475b5
        R.push((R.ebp >>> 0)); // 90c0ed: push ebp
        R.esi = ((R.eax >>> 0)) | 0; // 90c0ee: mov esi, eax
        R.call(0x9452ca, { n: 3, thisEcx: true, calleeClean: false }); // 90c0f0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90c0f5: add esp, 0xc
        R.sub((R.esi >>> 0), 0xffffffff, 32); // 90c0f8: cmp esi, -1
        R.ebp = (R.pop()) | 0; // 90c0fb: pop ebp
        if (R.zf) { pc = 0x90c042; continue; } // 90c0fc: je 0x90c042
        pc = 0x90c102; continue;
      case 0x90c102:
        R.eax = (R.m.u32(((R.esp + 0xe) | 0) >>> 0)) | 0; // 90c102: mov eax, dword ptr [esp + 0xe]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 90c106: test ah, 0x40
        if (R.zf) { pc = 0x90c042; continue; } // 90c109: je 0x90c042
        pc = 0x90c10f; continue;
      case 0x90c10f:
        R.edi = (R.pop()) | 0; // 90c10f: pop edi
        R.eax = (0x1) | 0; // 90c110: mov eax, 1
        R.esi = (R.pop()) | 0; // 90c115: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 90c116: add esp, 0x224
        return R.ret(0); // 90c11c: ret 
      default: throw new Error(`f_90bf90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
