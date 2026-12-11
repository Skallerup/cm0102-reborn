// 0x7c3bb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7c3e40=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c3bb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c3bb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c3bb0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c3bb0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7c3bb4: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 7c3bba: push ebx
        R.push((R.ebp >>> 0)); // 7c3bbb: push ebp
        R.push((R.esi >>> 0)); // 7c3bbc: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c3bbd: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c3bbf: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3bc1: cmp eax, esi
        if (!R.zf) { pc = 0x7c3bf7; continue; } // 7c3bc3: jne 0x7c3bf7
        pc = 0x7c3bc5; continue;
      case 0x7c3bc5:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c3bc5: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c3bc9: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7c3bd0: push eax
        R.push((R.ecx >>> 0)); // 7c3bd1: push ecx
        R.push((R.esi >>> 0)); // 7c3bd2: push esi
        R.push((R.esi >>> 0)); // 7c3bd3: push esi
        R.push(0xa78310); // 7c3bd4: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3bd9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3bde: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c3be1: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3be5: lea eax, [esp + 0x110]
        R.push(0xb04); // 7c3bec: push 0xb04
        R.push((R.edx >>> 0)); // 7c3bf1: push edx
        pc = 0x7c3c7f; continue; // 7c3bf2: jmp 0x7c3c7f
      case 0x7c3bf7:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7c3bf7: mov ebp, dword ptr [esp + 0x218]
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 7c3bfe: cmp ebp, esi
        if (!R.zf) { pc = 0x7c3c32; continue; } // 7c3c00: jne 0x7c3c32
        pc = 0x7c3c02; continue;
      case 0x7c3c02:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c3c02: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c3c09: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7c3c0d: push ecx
        R.push((R.edx >>> 0)); // 7c3c0e: push edx
        R.push((R.esi >>> 0)); // 7c3c0f: push esi
        R.push((R.esi >>> 0)); // 7c3c10: push esi
        R.push(0xa78310); // 7c3c11: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3c16: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3c1b: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3c1e: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7c3c25: lea ecx, [esp + 0x10]
        R.push(0xb0c); // 7c3c29: push 0xb0c
        R.push((R.eax >>> 0)); // 7c3c2e: push eax
        R.push((R.ecx >>> 0)); // 7c3c2f: push ecx
        pc = 0x7c3c80; continue; // 7c3c30: jmp 0x7c3c80
      case 0x7c3c32:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3c32: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c3c34: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7c3c3a: cmp edx, ecx
        if (R.cL) { pc = 0x7c3c4d; continue; } // 7c3c3c: jl 0x7c3c4d
        pc = 0x7c3c3e; continue;
      case 0x7c3c3e:
        R.esi = (R.pop()) | 0; // 7c3c3e: pop esi
        R.ebp = (R.pop()) | 0; // 7c3c3f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3c40: xor ax, ax
        R.ebx = (R.pop()) | 0; // 7c3c43: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3c44: add esp, 0x204
        return R.ret(2); // 7c3c4a: ret 8
      case 0x7c3c4d:
        R.sub(R.m.u32(((R.eax + 0x61) | 0) >>> 0), (R.esi >>> 0), 32); // 7c3c4d: cmp dword ptr [eax + 0x61], esi
        if (!R.zf) { pc = 0x7c3cbd; continue; } // 7c3c50: jne 0x7c3cbd
        pc = 0x7c3c52; continue;
      case 0x7c3c52:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3c52: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7c3c59: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7c3c5d: push eax
        R.push((R.ecx >>> 0)); // 7c3c5e: push ecx
        R.push((R.esi >>> 0)); // 7c3c5f: push esi
        R.push((R.esi >>> 0)); // 7c3c60: push esi
        R.push(0xa78310); // 7c3c61: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3c66: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3c6b: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7c3c6e: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c3c75: lea eax, [esp + 0x10]
        R.push(0xb1e); // 7c3c79: push 0xb1e
        R.push((R.edx >>> 0)); // 7c3c7e: push edx
        pc = 0x7c3c7f; continue;
      case 0x7c3c7f:
        R.push((R.eax >>> 0)); // 7c3c7f: push eax
        pc = 0x7c3c80; continue;
      case 0x7c3c80:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c3c80: call 0x90d130
        R.push((R.eax >>> 0)); // 7c3c85: push eax
        R.push(0x9870e8); // 7c3c86: push 0x9870e8
        R.push(0xae24d0); // 7c3c8b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c3c90: call 0x944c9f
        R.push((R.esi >>> 0)); // 7c3c95: push esi
        R.push(0xae24d0); // 7c3c96: push 0xae24d0
        R.push(0x9870e0); // 7c3c9b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c3ca0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c3ca5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7c3ca8: mov dword ptr [0xb67a34], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3cae: xor ax, ax
        R.esi = (R.pop()) | 0; // 7c3cb1: pop esi
        R.ebp = (R.pop()) | 0; // 7c3cb2: pop ebp
        R.ebx = (R.pop()) | 0; // 7c3cb3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3cb4: add esp, 0x204
        return R.ret(2); // 7c3cba: ret 8
      case 0x7c3cbd:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7c3cbd: lea ecx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 7c3cc1: push edi
        R.push((R.ecx >>> 0)); // 7c3cc2: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7c3cc3: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 7c3cc9: push eax
        R.call(0x7c3e40, { n: 2, thisEcx: true, calleeClean: true }); // 7c3cca: call 0x7c3e40
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3ccf: cmp eax, esi
        if (R.zf) { pc = 0x7c3cfe; continue; } // 7c3cd1: je 0x7c3cfe
        pc = 0x7c3cd3; continue;
      case 0x7c3cd3:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c3cd3: mov edi, dword ptr [esp + 0x10]
        R.edx = (((R.eax + 0xd9) | 0)) | 0; // 7c3cd7: lea edx, [eax + 0xd9]
        pc = 0x7c3cdd; continue;
      case 0x7c3cdd:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7c3cdd: cmp esi, edi
        if (!R.cL) { pc = 0x7c3cfe; continue; } // 7c3cdf: jge 0x7c3cfe
        pc = 0x7c3ce1; continue;
      case 0x7c3ce1:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c3ce1: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c3ce3: test ecx, ecx
        if (R.cL) { pc = 0x7c3cf3; continue; } // 7c3ce5: jl 0x7c3cf3
        pc = 0x7c3ce7; continue;
      case 0x7c3ce7:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 7c3ce7: cmp ecx, dword ptr [ebp]
        if (!R.zf) { pc = 0x7c3cf3; continue; } // 7c3cea: jne 0x7c3cf3
        pc = 0x7c3cec; continue;
      case 0x7c3cec:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c3cec: movzx cx, byte ptr [edx + 6]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c3cf1: add ebx, ecx
        pc = 0x7c3cf3; continue;
      case 0x7c3cf3:
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 7c3cf3: add esi, 6
        R.edx = (R.add((R.edx >>> 0), 0x102, 32)) | 0; // 7c3cf6: add edx, 0x102
        pc = 0x7c3cdd; continue; // 7c3cfc: jmp 0x7c3cdd
      case 0x7c3cfe:
        R.push((R.eax >>> 0)); // 7c3cfe: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c3cff: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c3d04: add esp, 4
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7c3d07: mov ax, bx
        R.edi = (R.pop()) | 0; // 7c3d0a: pop edi
        R.esi = (R.pop()) | 0; // 7c3d0b: pop esi
        R.ebp = (R.pop()) | 0; // 7c3d0c: pop ebp
        R.ebx = (R.pop()) | 0; // 7c3d0d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3d0e: add esp, 0x204
        return R.ret(2); // 7c3d14: ret 8
      default: throw new Error(`f_7c3bb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
