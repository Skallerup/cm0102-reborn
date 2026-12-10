// 0x785d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5fd210=1c, 784100=2tc, 784eb0=1tc, 786010=1tc, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_785d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x785d40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x785d40:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 785d40: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 785d46: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 785d47: mov ebx, dword ptr [esp + 0x208]
        R.push((R.ebp >>> 0)); // 785d4e: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 785d4f: xor ebp, ebp
        R.push((R.esi >>> 0)); // 785d51: push esi
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 785d52: cmp ebx, ebp
        R.push((R.edi >>> 0)); // 785d54: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 785d55: mov esi, ecx
        if (!R.zf) { pc = 0x785d8b; continue; } // 785d57: jne 0x785d8b
        pc = 0x785d59; continue;
      case 0x785d59:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 785d59: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 785d5d: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 785d64: push eax
        R.push((R.ecx >>> 0)); // 785d65: push ecx
        R.push((R.ebp >>> 0)); // 785d66: push ebp
        R.push((R.ebp >>> 0)); // 785d67: push ebp
        R.push(0xa693ec); // 785d68: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785d6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785d72: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 785d75: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 785d79: lea eax, [esp + 0x110]
        R.push(0x1f3f); // 785d80: push 0x1f3f
        R.push((R.edx >>> 0)); // 785d85: push edx
        pc = 0x785e8f; continue; // 785d86: jmp 0x785e8f
      case 0x785d8b:
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 785d8b: mov edi, dword ptr [esp + 0x218]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 785d92: cmp edi, ebp
        if (!R.zf) { pc = 0x785dc9; continue; } // 785d94: jne 0x785dc9
        pc = 0x785d96; continue;
      case 0x785d96:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 785d96: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 785d9d: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 785da1: push ecx
        R.push((R.edx >>> 0)); // 785da2: push edx
        R.push((R.ebp >>> 0)); // 785da3: push ebp
        R.push((R.ebp >>> 0)); // 785da4: push ebp
        R.push(0xa693ec); // 785da5: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785daa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785daf: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 785db2: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 785db9: lea ecx, [esp + 0x10]
        R.push(0x1f47); // 785dbd: push 0x1f47
        R.push((R.eax >>> 0)); // 785dc2: push eax
        R.push((R.ecx >>> 0)); // 785dc3: push ecx
        pc = 0x785e90; continue; // 785dc4: jmp 0x785e90
      case 0x785dc9:
        R.push((R.edi >>> 0)); // 785dc9: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 785dca: mov ecx, ebx
        R.call(0x784eb0, { n: 1, thisEcx: true, calleeClean: true }); // 785dcc: call 0x784eb0
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 785dd1: mov byte ptr [ebx + 4], al
        R.m.w32(((R.ebx + 0xda) | 0) >>> 0, (R.ebp >>> 0)); // 785dd4: mov dword ptr [ebx + 0xda], ebp
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 785dda: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 785ddc: mov edx, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 785de2: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 785de4: add eax, 0x10
        if (!R.sf) { pc = 0x785e19; continue; } // 785de7: jns 0x785e19
        pc = 0x785de9; continue;
      case 0x785de9:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 785de9: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 785df0: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 785df4: push edx
        R.push((R.eax >>> 0)); // 785df5: push eax
        R.push((R.ebp >>> 0)); // 785df6: push ebp
        R.push((R.ebp >>> 0)); // 785df7: push ebp
        R.push(0xa693ec); // 785df8: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785dfd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785e02: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 785e05: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 785e0c: lea edx, [esp + 0x10]
        R.push(0x1f58); // 785e10: push 0x1f58
        R.push((R.ecx >>> 0)); // 785e15: push ecx
        R.push((R.edx >>> 0)); // 785e16: push edx
        pc = 0x785e90; continue; // 785e17: jmp 0x785e90
      case 0x785e19:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 785e19: mov ecx, dword ptr [esi + 8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 785e1c: lea eax, [eax + eax*2]
        R.edi = (((R.ecx + R.eax * 4) | 0)) | 0; // 785e1f: lea edi, [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 785e22: mov eax, dword ptr [ecx + eax*4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 785e25: cmp eax, -1
        if (!R.zf) { pc = 0x785f0f; continue; } // 785e28: jne 0x785f0f
        pc = 0x785e2e; continue;
      case 0x785e2e:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 785e2e: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 785e31: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 785e33: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 785e36: mov dword ptr [edi + 4], eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 785e39: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 785e3c: add eax, 0x64
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785e3f: mov edx, dword ptr [esi]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 785e41: mov dword ptr [esi + 4], eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 785e44: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785e4b: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 785e4d: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785e50: sub ecx, eax
        R.push((R.ecx >>> 0)); // 785e52: push ecx
        R.push((R.edx >>> 0)); // 785e53: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 785e54: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 785e59: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 785e5c: cmp eax, ebp
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 785e5e: mov dword ptr [esi], eax
        if (!R.zf) { pc = 0x785ecd; continue; } // 785e60: jne 0x785ecd
        pc = 0x785e62; continue;
      case 0x785e62:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 785e62: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 785e69: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 785e6d: push eax
        R.push((R.ecx >>> 0)); // 785e6e: push ecx
        R.push((R.ebp >>> 0)); // 785e6f: push ebp
        R.push((R.ebp >>> 0)); // 785e70: push ebp
        R.push(0xa693ec); // 785e71: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785e76: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785e7b: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 785e7e: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 785e85: lea eax, [esp + 0x10]
        R.push(0x1f6d); // 785e89: push 0x1f6d
        R.push((R.edx >>> 0)); // 785e8e: push edx
        pc = 0x785e8f; continue;
      case 0x785e8f:
        R.push((R.eax >>> 0)); // 785e8f: push eax
        pc = 0x785e90; continue;
      case 0x785e90:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 785e90: call 0x90d130
        R.push((R.eax >>> 0)); // 785e95: push eax
        R.push(0x9870e8); // 785e96: push 0x9870e8
        R.push(0xae24d0); // 785e9b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 785ea0: call 0x944c9f
        R.push((R.ebp >>> 0)); // 785ea5: push ebp
        R.push(0xae24d0); // 785ea6: push 0xae24d0
        R.push(0x9870e0); // 785eab: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 785eb0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 785eb5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 785eb8: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 785ebe: xor eax, eax
        R.edi = (R.pop()) | 0; // 785ec0: pop edi
        R.esi = (R.pop()) | 0; // 785ec1: pop esi
        R.ebp = (R.pop()) | 0; // 785ec2: pop ebp
        R.ebx = (R.pop()) | 0; // 785ec3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785ec4: add esp, 0x200
        return R.ret(3); // 785eca: ret 0xc
      case 0x785ecd:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 785ecd: xor ecx, ecx
        pc = 0x785ecf; continue;
      case 0x785ecf:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 785ecf: mov eax, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 785ed1: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 785ed3: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 785eda: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 785edc: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 785edf: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785ee1: mov eax, dword ptr [esi]
        R.m.w32(((R.edx + R.eax + 0xd6) | 0) >>> 0, (R.ebp >>> 0)); // 785ee3: mov dword ptr [edx + eax + 0xd6], ebp
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 785eea: mov eax, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 785eec: add eax, ecx
        R.edx = (((R.eax * 8) | 0)) | 0; // 785eee: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 785ef5: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 785ef7: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 785efa: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785efc: mov eax, dword ptr [esi]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 785efe: inc ecx
        R.sub((R.ecx >>> 0), 0x64, 32); // 785eff: cmp ecx, 0x64
        R.m.w32(((R.edx + R.eax + 0xda) | 0) >>> 0, 0x1); // 785f02: mov dword ptr [edx + eax + 0xda], 1
        if (R.cL) { pc = 0x785ecf; continue; } // 785f0d: jl 0x785ecf
        pc = 0x785f0f; continue;
      case 0x785f0f:
        R.sub(R.m.u32(((R.ebx + 0xd6) | 0) >>> 0), (R.ebp >>> 0), 32); // 785f0f: cmp dword ptr [ebx + 0xd6], ebp
        if (!R.zf) { pc = 0x785f24; continue; } // 785f15: jne 0x785f24
        pc = 0x785f17; continue;
      case 0x785f17:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 785f17: mov eax, dword ptr [esi + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 785f1a: inc eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 785f1b: mov dword ptr [esi + 0x10], eax
        R.m.w32(((R.ebx + 0xd6) | 0) >>> 0, (R.eax >>> 0)); // 785f1e: mov dword ptr [ebx + 0xd6], eax
        pc = 0x785f24; continue;
      case 0x785f24:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 785f24: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 785f27: mov ecx, dword ptr [edi]
        R.eax = (((R.edx + -0x1) | 0)) | 0; // 785f29: lea eax, [edx - 1]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 785f2c: cmp eax, ecx
        if (!R.cL) { pc = 0x785f33; continue; } // 785f2e: jge 0x785f33
        pc = 0x785f30; continue;
      case 0x785f30:
        R.eax = (((R.ecx + 0x63) | 0)) | 0; // 785f30: lea eax, [ecx + 0x63]
        pc = 0x785f33; continue;
      case 0x785f33:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785f33: mov ebp, dword ptr [esi]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 785f35: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785f3c: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 785f3e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785f41: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.ebp + 0xd6) | 0) >>> 0)) | 0; // 785f43: mov eax, dword ptr [ecx + ebp + 0xd6]
        R.ecx = (R.m.u32(((R.ebx + 0xd6) | 0) >>> 0)) | 0; // 785f4a: mov ecx, dword ptr [ebx + 0xd6]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 785f50: cmp eax, ecx
        if (R.zf) { pc = 0x785ff0; continue; } // 785f52: je 0x785ff0
        pc = 0x785f58; continue;
      case 0x785f58:
        R.ecx = (((R.edx * 8) | 0)) | 0; // 785f58: lea ecx, [edx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 785f5f: sub ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 785f61: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 785f64: sub ecx, edx
        R.eax = (R.m.u32(((R.ecx + R.ebp + 0xda) | 0) >>> 0)) | 0; // 785f66: mov eax, dword ptr [ecx + ebp + 0xda]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785f6d: test eax, eax
        if (!R.zf) { pc = 0x785f74; continue; } // 785f6f: jne 0x785f74
        pc = 0x785f71; continue;
      case 0x785f71:
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.edi + 0x8) | 0) >>> 0), -1, 32)); // 785f71: dec dword ptr [edi + 8]
        pc = 0x785f74; continue;
      case 0x785f74:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785f74: mov ebp, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 785f76: push ebx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 785f77: add ecx, ebp
        R.call(0x786010, { n: 1, thisEcx: true, calleeClean: true }); // 785f79: call 0x786010
        R.ebp = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 785f7e: mov ebp, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 785f81: mov ecx, dword ptr [edi]
        R.eax = (((R.ebp + 0x1) | 0)) | 0; // 785f83: lea eax, [ebp + 1]
        R.edx = (((R.ecx + 0x64) | 0)) | 0; // 785f86: lea edx, [ecx + 0x64]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 785f89: cmp eax, edx
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 785f8b: mov dword ptr [edi + 4], eax
        if (!R.zf) { pc = 0x785f93; continue; } // 785f8e: jne 0x785f93
        pc = 0x785f90; continue;
      case 0x785f90:
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 785f90: mov dword ptr [edi + 4], ecx
        pc = 0x785f93; continue;
      case 0x785f93:
        R.sub(R.m.u16(((0xdd6bec) | 0) >>> 0), 0x0, 16); // 785f93: cmp word ptr [0xdd6bec], 0
        if (!R.zf) { pc = 0x785fb4; continue; } // 785f9b: jne 0x785fb4
        pc = 0x785f9d; continue;
      case 0x785f9d:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 785f9d: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 785fa4: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 785faa: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 785fab: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785fb0: test eax, eax
        if (R.zf) { pc = 0x785fed; continue; } // 785fb2: je 0x785fed
        pc = 0x785fb4; continue;
      case 0x785fb4:
        R.ebx = (((R.ebp * 8) | 0)) | 0; // 785fb4: lea ebx, [ebp*8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785fbb: mov edx, dword ptr [esi]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 785fbd: sub ebx, ebp
        R.ebx = (R.shl((R.ebx >>> 0), 0x5, 32)) | 0; // 785fbf: shl ebx, 5
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 785fc2: sub ebx, ebp
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 785fc4: mov ebp, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 785fcb: mov ecx, dword ptr [ebp + 0x39]
        R.push((R.ecx >>> 0)); // 785fce: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 785fcf: mov ecx, ebx
        R.push((R.ebp >>> 0)); // 785fd1: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 785fd2: add ecx, edx
        R.call(0x784100, { n: 2, thisEcx: true, calleeClean: true }); // 785fd4: call 0x784100
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 785fd9: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785fdc: test eax, eax
        if (R.zf) { pc = 0x785fed; continue; } // 785fde: je 0x785fed
        pc = 0x785fe0; continue;
      case 0x785fe0:
        R.push((R.eax >>> 0)); // 785fe0: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785fe1: mov eax, dword ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 785fe3: mov ecx, ebx
        R.push((R.ebp >>> 0)); // 785fe5: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 785fe6: add ecx, eax
        R.call(0x784100, { n: 2, thisEcx: true, calleeClean: true }); // 785fe8: call 0x784100
        pc = 0x785fed; continue;
      case 0x785fed:
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.edi + 0x8) | 0) >>> 0), 1, 32)); // 785fed: inc dword ptr [edi + 8]
        pc = 0x785ff0; continue;
      case 0x785ff0:
        R.edi = (R.pop()) | 0; // 785ff0: pop edi
        R.esi = (R.pop()) | 0; // 785ff1: pop esi
        R.ebp = (R.pop()) | 0; // 785ff2: pop ebp
        R.eax = (0x1) | 0; // 785ff3: mov eax, 1
        R.ebx = (R.pop()) | 0; // 785ff8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 785ff9: add esp, 0x200
        return R.ret(3); // 785fff: ret 0xc
      default: throw new Error(`f_785d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
