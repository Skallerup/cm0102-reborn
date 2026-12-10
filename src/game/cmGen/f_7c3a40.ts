// 0x7c3a40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7c3e40=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c3a40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c3a40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c3a40:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c3a40: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 7c3a44: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 7c3a4a: push ebx
        R.push((R.ebp >>> 0)); // 7c3a4b: push ebp
        R.push((R.esi >>> 0)); // 7c3a4c: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c3a4d: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c3a4f: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3a51: cmp eax, esi
        if (!R.zf) { pc = 0x7c3a87; continue; } // 7c3a53: jne 0x7c3a87
        pc = 0x7c3a55; continue;
      case 0x7c3a55:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c3a55: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c3a59: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7c3a60: push eax
        R.push((R.ecx >>> 0)); // 7c3a61: push ecx
        R.push((R.esi >>> 0)); // 7c3a62: push esi
        R.push((R.esi >>> 0)); // 7c3a63: push esi
        R.push(0xa78310); // 7c3a64: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3a69: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3a6e: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c3a71: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3a75: lea eax, [esp + 0x110]
        R.push(0xabd); // 7c3a7c: push 0xabd
        R.push((R.edx >>> 0)); // 7c3a81: push edx
        pc = 0x7c3b0f; continue; // 7c3a82: jmp 0x7c3b0f
      case 0x7c3a87:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7c3a87: mov ebp, dword ptr [esp + 0x218]
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 7c3a8e: cmp ebp, esi
        if (!R.zf) { pc = 0x7c3ac2; continue; } // 7c3a90: jne 0x7c3ac2
        pc = 0x7c3a92; continue;
      case 0x7c3a92:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c3a92: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c3a99: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7c3a9d: push ecx
        R.push((R.edx >>> 0)); // 7c3a9e: push edx
        R.push((R.esi >>> 0)); // 7c3a9f: push esi
        R.push((R.esi >>> 0)); // 7c3aa0: push esi
        R.push(0xa78310); // 7c3aa1: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3aa6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3aab: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3aae: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7c3ab5: lea ecx, [esp + 0x10]
        R.push(0xac5); // 7c3ab9: push 0xac5
        R.push((R.eax >>> 0)); // 7c3abe: push eax
        R.push((R.ecx >>> 0)); // 7c3abf: push ecx
        pc = 0x7c3b10; continue; // 7c3ac0: jmp 0x7c3b10
      case 0x7c3ac2:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3ac2: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c3ac4: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7c3aca: cmp edx, ecx
        if (R.cL) { pc = 0x7c3add; continue; } // 7c3acc: jl 0x7c3add
        pc = 0x7c3ace; continue;
      case 0x7c3ace:
        R.esi = (R.pop()) | 0; // 7c3ace: pop esi
        R.ebp = (R.pop()) | 0; // 7c3acf: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3ad0: xor ax, ax
        R.ebx = (R.pop()) | 0; // 7c3ad3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3ad4: add esp, 0x204
        return R.ret(2); // 7c3ada: ret 8
      case 0x7c3add:
        R.sub(R.m.u32(((R.eax + 0x61) | 0) >>> 0), (R.esi >>> 0), 32); // 7c3add: cmp dword ptr [eax + 0x61], esi
        if (!R.zf) { pc = 0x7c3b4d; continue; } // 7c3ae0: jne 0x7c3b4d
        pc = 0x7c3ae2; continue;
      case 0x7c3ae2:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c3ae2: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7c3ae9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 7c3aed: push eax
        R.push((R.ecx >>> 0)); // 7c3aee: push ecx
        R.push((R.esi >>> 0)); // 7c3aef: push esi
        R.push((R.esi >>> 0)); // 7c3af0: push esi
        R.push(0xa78310); // 7c3af1: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3af6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3afb: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7c3afe: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c3b05: lea eax, [esp + 0x10]
        R.push(0xad7); // 7c3b09: push 0xad7
        R.push((R.edx >>> 0)); // 7c3b0e: push edx
        pc = 0x7c3b0f; continue;
      case 0x7c3b0f:
        R.push((R.eax >>> 0)); // 7c3b0f: push eax
        pc = 0x7c3b10; continue;
      case 0x7c3b10:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c3b10: call 0x90d130
        R.push((R.eax >>> 0)); // 7c3b15: push eax
        R.push(0x9870e8); // 7c3b16: push 0x9870e8
        R.push(0xae24d0); // 7c3b1b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c3b20: call 0x944c9f
        R.push((R.esi >>> 0)); // 7c3b25: push esi
        R.push(0xae24d0); // 7c3b26: push 0xae24d0
        R.push(0x9870e0); // 7c3b2b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c3b30: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c3b35: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7c3b38: mov dword ptr [0xb67a34], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c3b3e: xor ax, ax
        R.esi = (R.pop()) | 0; // 7c3b41: pop esi
        R.ebp = (R.pop()) | 0; // 7c3b42: pop ebp
        R.ebx = (R.pop()) | 0; // 7c3b43: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3b44: add esp, 0x204
        return R.ret(2); // 7c3b4a: ret 8
      case 0x7c3b4d:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7c3b4d: lea ecx, [esp + 0xc]
        R.push((R.edi >>> 0)); // 7c3b51: push edi
        R.push((R.ecx >>> 0)); // 7c3b52: push ecx
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 7c3b53: mov ecx, dword ptr [0xb74350]
        R.push((R.eax >>> 0)); // 7c3b59: push eax
        R.call(0x7c3e40, { n: 2, thisEcx: true, calleeClean: true }); // 7c3b5a: call 0x7c3e40
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c3b5f: cmp eax, esi
        if (R.zf) { pc = 0x7c3b8e; continue; } // 7c3b61: je 0x7c3b8e
        pc = 0x7c3b63; continue;
      case 0x7c3b63:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c3b63: mov edi, dword ptr [esp + 0x10]
        R.edx = (((R.eax + 0xd9) | 0)) | 0; // 7c3b67: lea edx, [eax + 0xd9]
        pc = 0x7c3b6d; continue;
      case 0x7c3b6d:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7c3b6d: cmp esi, edi
        if (!R.cL) { pc = 0x7c3b8e; continue; } // 7c3b6f: jge 0x7c3b8e
        pc = 0x7c3b71; continue;
      case 0x7c3b71:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c3b71: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c3b73: test ecx, ecx
        if (R.cL) { pc = 0x7c3b83; continue; } // 7c3b75: jl 0x7c3b83
        pc = 0x7c3b77; continue;
      case 0x7c3b77:
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 7c3b77: cmp ecx, dword ptr [ebp]
        if (!R.zf) { pc = 0x7c3b83; continue; } // 7c3b7a: jne 0x7c3b83
        pc = 0x7c3b7c; continue;
      case 0x7c3b7c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c3b7c: movzx cx, byte ptr [edx + 4]
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c3b81: add ebx, ecx
        pc = 0x7c3b83; continue;
      case 0x7c3b83:
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 7c3b83: add esi, 6
        R.edx = (R.add((R.edx >>> 0), 0x102, 32)) | 0; // 7c3b86: add edx, 0x102
        pc = 0x7c3b6d; continue; // 7c3b8c: jmp 0x7c3b6d
      case 0x7c3b8e:
        R.push((R.eax >>> 0)); // 7c3b8e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7c3b8f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c3b94: add esp, 4
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7c3b97: mov ax, bx
        R.edi = (R.pop()) | 0; // 7c3b9a: pop edi
        R.esi = (R.pop()) | 0; // 7c3b9b: pop esi
        R.ebp = (R.pop()) | 0; // 7c3b9c: pop ebp
        R.ebx = (R.pop()) | 0; // 7c3b9d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7c3b9e: add esp, 0x204
        return R.ret(2); // 7c3ba4: ret 8
      default: throw new Error(`f_7c3a40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
