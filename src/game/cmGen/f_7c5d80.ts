// 0x7c5d80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=0, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c5d80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c5d80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c5d80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7c5d80: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7c5d84: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7c5d8a: push ebx
        R.push((R.ebp >>> 0)); // 7c5d8b: push ebp
        R.push((R.esi >>> 0)); // 7c5d8c: push esi
        R.push((R.edi >>> 0)); // 7c5d8d: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c5d8e: xor edi, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 7c5d90: mov esi, ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c5d92: cmp eax, edi
        if (!R.zf) { pc = 0x7c5dc9; continue; } // 7c5d94: jne 0x7c5dc9
        pc = 0x7c5d96; continue;
      case 0x7c5d96:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c5d96: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c5d9a: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7c5da1: push eax
        R.push((R.ecx >>> 0)); // 7c5da2: push ecx
        R.push((R.edi >>> 0)); // 7c5da3: push edi
        R.push((R.edi >>> 0)); // 7c5da4: push edi
        R.push(0xa78310); // 7c5da5: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c5daa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c5daf: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c5db2: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c5db6: lea eax, [esp + 0x110]
        R.push(0xe92); // 7c5dbd: push 0xe92
        R.push((R.edx >>> 0)); // 7c5dc2: push edx
        R.push((R.eax >>> 0)); // 7c5dc3: push eax
        pc = 0x7c5f8a; continue; // 7c5dc4: jmp 0x7c5f8a
      case 0x7c5dc9:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c5dc9: mov ecx, dword ptr [eax]
        R.ebx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 7c5dcb: mov ebx, dword ptr [esi + 0x30]
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7c5dce: lea eax, [ecx + ecx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 7c5dd1: shl eax, 3
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c5dd4: sub eax, ecx
        R.ecx = (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c5dd6: movsx ecx, byte ptr [esp + 0x218]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c5dde: add eax, ebx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c5de0: dec ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 7c5de1: cmp ecx, 5
        if (!R.cBE) { pc = 0x7c5f5c; continue; } // 7c5de4: ja 0x7c5f5c
        pc = 0x7c5dea; continue;
      case 0x7c5dea:
        pc = [0x7c5df1, 0x7c5df5, 0x7c5dfa, 0x7c5dff, 0x7c5e04, 0x7c5e09][R.ecx >>> 0]; continue; // 7c5dea: jmp dword ptr [ecx*4 + 0x7c5fc8]
      case 0x7c5df1:
        R.ebp = ((R.eax >>> 0)) | 0; // 7c5df1: mov ebp, eax
        pc = 0x7c5e0c; continue; // 7c5df3: jmp 0x7c5e0c
      case 0x7c5df5:
        R.ebp = (((R.eax + 0x4) | 0)) | 0; // 7c5df5: lea ebp, [eax + 4]
        pc = 0x7c5e0c; continue; // 7c5df8: jmp 0x7c5e0c
      case 0x7c5dfa:
        R.ebp = (((R.eax + 0x8) | 0)) | 0; // 7c5dfa: lea ebp, [eax + 8]
        pc = 0x7c5e0c; continue; // 7c5dfd: jmp 0x7c5e0c
      case 0x7c5dff:
        R.ebp = (((R.eax + 0xc) | 0)) | 0; // 7c5dff: lea ebp, [eax + 0xc]
        pc = 0x7c5e0c; continue; // 7c5e02: jmp 0x7c5e0c
      case 0x7c5e04:
        R.ebp = (((R.eax + 0x10) | 0)) | 0; // 7c5e04: lea ebp, [eax + 0x10]
        pc = 0x7c5e0c; continue; // 7c5e07: jmp 0x7c5e0c
      case 0x7c5e09:
        R.ebp = (((R.eax + 0x14) | 0)) | 0; // 7c5e09: lea ebp, [eax + 0x14]
        pc = 0x7c5e0c; continue;
      case 0x7c5e0c:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7c5e0c: mov eax, dword ptr [ebp]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c5e0f: or ecx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c5e12: cmp eax, ecx
        if (!R.zf) { pc = 0x7c5f44; continue; } // 7c5e14: jne 0x7c5f44
        pc = 0x7c5e1a; continue;
      case 0x7c5e1a:
        R.sub(R.m.u32(((R.esi + 0x38) | 0) >>> 0), (R.edi >>> 0), 32); // 7c5e1a: cmp dword ptr [esi + 0x38], edi
        if (R.zf) { pc = 0x7c5e3d; continue; } // 7c5e1d: je 0x7c5e3d
        pc = 0x7c5e1f; continue;
      case 0x7c5e1f:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7c5e1f: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c5e22: mov edx, dword ptr [esi + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c5e25: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c5e27: cmp eax, edi
        if (R.cLE) { pc = 0x7c5e3d; continue; } // 7c5e29: jle 0x7c5e3d
        pc = 0x7c5e2b; continue;
      case 0x7c5e2b:
        R.sub(R.m.u16(((R.edx + 0xe) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7c5e2b: cmp word ptr [edx + 0xe], cx
        if (R.zf) { pc = 0x7c5eff; continue; } // 7c5e2f: je 0x7c5eff
        pc = 0x7c5e35; continue;
      case 0x7c5e35:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7c5e35: inc ebx
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 7c5e36: add edx, 0x20
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7c5e39: cmp ebx, eax
        if (R.cL) { pc = 0x7c5e2b; continue; } // 7c5e3b: jl 0x7c5e2b
        pc = 0x7c5e3d; continue;
      case 0x7c5e3d:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7c5e3d: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7c5e40: mov ecx, dword ptr [esi + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7c5e43: cmp ecx, eax
        if (R.cL) { pc = 0x7c5f23; continue; } // 7c5e45: jl 0x7c5f23
        pc = 0x7c5e4b; continue;
      case 0x7c5e4b:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c5e4b: mov ecx, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 7c5e4e: add eax, 0x64
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7c5e51: mov dword ptr [esi + 8], eax
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 7c5e54: shl eax, 5
        R.push((R.eax >>> 0)); // 7c5e57: push eax
        R.push((R.ecx >>> 0)); // 7c5e58: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7c5e59: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c5e5e: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c5e61: cmp eax, edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7c5e63: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7c5f23; continue; } // 7c5e66: jne 0x7c5f23
        pc = 0x7c5e6c; continue;
      case 0x7c5e6c:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 7c5e6c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7c5e73: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 7c5e77: push edx
        R.push((R.eax >>> 0)); // 7c5e78: push eax
        R.push((R.edi >>> 0)); // 7c5e79: push edi
        R.push((R.edi >>> 0)); // 7c5e7a: push edi
        R.push(0xa78310); // 7c5e7b: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c5e80: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c5e85: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c5e88: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c5e8f: lea edx, [esp + 0x10]
        R.push(0xa784fc); // 7c5e93: push 0xa784fc
        R.push(0xef4); // 7c5e98: push 0xef4
        R.push((R.ecx >>> 0)); // 7c5e9d: push ecx
        R.push((R.edx >>> 0)); // 7c5e9e: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c5e9f: call 0x90d130
        R.push((R.eax >>> 0)); // 7c5ea4: push eax
        R.push(0x9a8120); // 7c5ea5: push 0x9a8120
        R.push(0xae24d0); // 7c5eaa: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 7c5eaf: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 7c5eb4: add esp, 0x1c
        R.push(0x9a8108); // 7c5eb7: push 0x9a8108
        R.push(0xae28bc); // 7c5ebc: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7c5ec1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c5ec6: add esp, 8
        R.push(0xae24d0); // 7c5ec9: push 0xae24d0
        R.push(0x9a7ff8); // 7c5ece: push 0x9a7ff8
        R.push(0xae26c4); // 7c5ed3: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7c5ed8: call 0x66f4e0
        R.push((R.edi >>> 0)); // 7c5edd: push edi
        R.push(0xae26c4); // 7c5ede: push 0xae26c4
        R.push(0xae28bc); // 7c5ee3: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 7c5ee8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7c5eed: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c5ef0: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c5ef2: pop edi
        R.esi = (R.pop()) | 0; // 7c5ef3: pop esi
        R.ebp = (R.pop()) | 0; // 7c5ef4: pop ebp
        R.ebx = (R.pop()) | 0; // 7c5ef5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c5ef6: add esp, 0x200
        return R.ret(2); // 7c5efc: ret 8
      case 0x7c5eff:
        R.ecx = (0x8) | 0; // 7c5eff: mov ecx, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c5f04: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 7c5f06: mov edi, edx
        R.str('rep stosd'); // 7c5f08: rep stosd dword ptr es:[edi], eax
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ebx >>> 0)); // 7c5f0a: mov dword ptr [ebp], ebx
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 7c5f0d: mov eax, dword ptr [esi + 0x38]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7c5f10: dec eax
        R.edi = (R.pop()) | 0; // 7c5f11: pop edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 7c5f12: mov dword ptr [esi + 0x38], eax
        R.esi = (R.pop()) | 0; // 7c5f15: pop esi
        R.ebp = (R.pop()) | 0; // 7c5f16: pop ebp
        R.eax = ((R.edx >>> 0)) | 0; // 7c5f17: mov eax, edx
        R.ebx = (R.pop()) | 0; // 7c5f19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c5f1a: add esp, 0x200
        return R.ret(2); // 7c5f20: ret 8
      case 0x7c5f23:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7c5f23: mov eax, dword ptr [esi + 0xc]
        R.ecx = (0x8) | 0; // 7c5f26: mov ecx, 8
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 7c5f2b: mov dword ptr [ebp], eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7c5f2e: mov eax, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c5f31: mov edx, dword ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c5f34: inc eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7c5f35: mov dword ptr [esi + 0xc], eax
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7c5f38: mov edi, dword ptr [ebp]
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 7c5f3b: shl edi, 5
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c5f3e: xor eax, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 7c5f40: add edi, edx
        R.str('rep stosd'); // 7c5f42: rep stosd dword ptr es:[edi], eax
        pc = 0x7c5f44; continue;
      case 0x7c5f44:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7c5f44: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7c5f47: mov ecx, dword ptr [esi + 4]
        R.edi = (R.pop()) | 0; // 7c5f4a: pop edi
        R.esi = (R.pop()) | 0; // 7c5f4b: pop esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 7c5f4c: shl eax, 5
        R.ebp = (R.pop()) | 0; // 7c5f4f: pop ebp
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c5f50: add eax, ecx
        R.ebx = (R.pop()) | 0; // 7c5f52: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c5f53: add esp, 0x200
        return R.ret(2); // 7c5f59: ret 8
      case 0x7c5f5c:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7c5f5c: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7c5f63: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 7c5f67: push ecx
        R.push((R.edx >>> 0)); // 7c5f68: push edx
        R.push((R.edi >>> 0)); // 7c5f69: push edi
        R.push((R.edi >>> 0)); // 7c5f6a: push edi
        R.push(0xa78310); // 7c5f6b: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c5f70: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c5f75: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7c5f78: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7c5f7f: lea ecx, [esp + 0x10]
        R.push(0xeca); // 7c5f83: push 0xeca
        R.push((R.eax >>> 0)); // 7c5f88: push eax
        R.push((R.ecx >>> 0)); // 7c5f89: push ecx
        pc = 0x7c5f8a; continue;
      case 0x7c5f8a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c5f8a: call 0x90d130
        R.push((R.eax >>> 0)); // 7c5f8f: push eax
        R.push(0x9870e8); // 7c5f90: push 0x9870e8
        R.push(0xae24d0); // 7c5f95: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c5f9a: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c5f9f: push edi
        R.push(0xae24d0); // 7c5fa0: push 0xae24d0
        R.push(0x9870e0); // 7c5fa5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c5faa: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c5faf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c5fb2: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c5fb8: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c5fba: pop edi
        R.esi = (R.pop()) | 0; // 7c5fbb: pop esi
        R.ebp = (R.pop()) | 0; // 7c5fbc: pop ebp
        R.ebx = (R.pop()) | 0; // 7c5fbd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7c5fbe: add esp, 0x200
        return R.ret(2); // 7c5fc4: ret 8
      default: throw new Error(`f_7c5d80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
