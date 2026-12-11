// 0x8b3d40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8b2230=771t, 8b3930=2tc, 8b4e50=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b3d40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b3d40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b3d40:
        R.esp = (R.sub((R.esp >>> 0), 0xc0c, 32)) | 0; // 8b3d40: sub esp, 0xc0c
        R.push((R.ebx >>> 0)); // 8b3d46: push ebx
        R.push((R.ebp >>> 0)); // 8b3d47: push ebp
        R.push((R.esi >>> 0)); // 8b3d48: push esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8b3d49: xor ebp, ebp
        R.push((R.edi >>> 0)); // 8b3d4b: push edi
        R.push((R.ebp >>> 0)); // 8b3d4c: push ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 8b3d4d: mov esi, ecx
        R.push((R.ebp >>> 0)); // 8b3d4f: push ebp
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d50: call 0x8b4e50
        R.push(0x1); // 8b3d55: push 1
        R.push(0x1); // 8b3d57: push 1
        R.ecx = (((R.esi + 0x9b) | 0)) | 0; // 8b3d59: lea ecx, [esi + 0x9b]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d5f: call 0x8b4e50
        R.push(0x2); // 8b3d64: push 2
        R.push(0x2); // 8b3d66: push 2
        R.ecx = (((R.esi + 0x136) | 0)) | 0; // 8b3d68: lea ecx, [esi + 0x136]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d6e: call 0x8b4e50
        R.push(0x3); // 8b3d73: push 3
        R.push(0x3); // 8b3d75: push 3
        R.ecx = (((R.esi + 0x1d1) | 0)) | 0; // 8b3d77: lea ecx, [esi + 0x1d1]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d7d: call 0x8b4e50
        R.push(0x4); // 8b3d82: push 4
        R.push(0x4); // 8b3d84: push 4
        R.ecx = (((R.esi + 0x26c) | 0)) | 0; // 8b3d86: lea ecx, [esi + 0x26c]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d8c: call 0x8b4e50
        R.push(0x5); // 8b3d91: push 5
        R.push(0x5); // 8b3d93: push 5
        R.ecx = (((R.esi + 0x307) | 0)) | 0; // 8b3d95: lea ecx, [esi + 0x307]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3d9b: call 0x8b4e50
        R.push(0x6); // 8b3da0: push 6
        R.push(0x6); // 8b3da2: push 6
        R.ecx = (((R.esi + 0x3a2) | 0)) | 0; // 8b3da4: lea ecx, [esi + 0x3a2]
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3daa: call 0x8b4e50
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 8b3daf: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x10); // 8b3db3: mov dword ptr [esp + 0x18], 0x10
        pc = 0x8b3dbb; continue;
      case 0x8b3dbb:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3dbb: mov ecx, dword ptr [0xae2364]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8b3dc1: mov ebx, dword ptr [esp + 0x10]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3dc5: mov eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 8b3dc7: sub eax, ebx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3dc9: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3dca: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8b3dcd: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8b3dd0: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3dd6: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 8b3dd9: lea edi, [edx + eax*2]
        R.edx = (R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0)) | 0; // 8b3ddc: mov edx, dword ptr [edx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3ddf: sub ecx, edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8b3de1: dec ecx
        if (R.sf) { pc = 0x8b3dff; continue; } // 8b3de2: js 0x8b3dff
        pc = 0x8b3de4; continue;
      case 0x8b3de4:
        R.sub((R.ecx >>> 0), 0x10, 32); // 8b3de4: cmp ecx, 0x10
        if (!R.cL) { pc = 0x8b3dff; continue; } // 8b3de7: jge 0x8b3dff
        pc = 0x8b3de9; continue;
      case 0x8b3de9:
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3de9: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b3deb: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3dee: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3df0: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3df3: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2 + 0x43d) | 0)) | 0; // 8b3df6: lea ecx, [esi + eax*2 + 0x43d]
        pc = 0x8b3e63; continue; // 8b3dfd: jmp 0x8b3e63
      case 0x8b3dff:
        R.ecx = (((R.esp + 0x81c) | 0)) | 0; // 8b3dff: lea ecx, [esp + 0x81c]
        R.edx = (((R.esp + 0x21c) | 0)) | 0; // 8b3e06: lea edx, [esp + 0x21c]
        R.push((R.ecx >>> 0)); // 8b3e0d: push ecx
        R.push((R.edx >>> 0)); // 8b3e0e: push edx
        R.push((R.ebp >>> 0)); // 8b3e0f: push ebp
        R.push((R.ebp >>> 0)); // 8b3e10: push ebp
        R.push(0xa8ccd0); // 8b3e11: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3e16: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3e1b: add esp, 0x14
        R.eax = (((R.esp + 0x81c) | 0)) | 0; // 8b3e1e: lea eax, [esp + 0x81c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 8b3e25: lea ecx, [esp + 0x21c]
        R.push(0x68f); // 8b3e2c: push 0x68f
        R.push((R.eax >>> 0)); // 8b3e31: push eax
        R.push((R.ecx >>> 0)); // 8b3e32: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3e33: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3e38: push eax
        R.push(0x9870e8); // 8b3e39: push 0x9870e8
        R.push(0xae24d0); // 8b3e3e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3e43: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b3e48: push ebp
        R.push(0xae24d0); // 8b3e49: push 0xae24d0
        R.push(0x9870e0); // 8b3e4e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b3e53: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b3e58: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b3e5b: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b3e61: xor ecx, ecx
        pc = 0x8b3e63; continue;
      case 0x8b3e63:
        R.push(0xffffffff); // 8b3e63: push -1
        R.push((R.ebp >>> 0)); // 8b3e65: push ebp
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3e66: call 0x8b4e50
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3e6b: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3e70: mov edx, dword ptr [edi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3e72: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3e74: dec eax
        if (R.sf) { pc = 0x8b3e92; continue; } // 8b3e75: js 0x8b3e92
        pc = 0x8b3e77; continue;
      case 0x8b3e77:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b3e77: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b3e92; continue; } // 8b3e7a: jge 0x8b3e92
        pc = 0x8b3e7c; continue;
      case 0x8b3e7c:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b3e7c: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8b3e7e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3e81: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8b3e83: lea eax, [ecx + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3e86: lea edx, [eax + eax*4]
        R.ecx = (((R.esi + R.edx * 2 + 0x4d8) | 0)) | 0; // 8b3e89: lea ecx, [esi + edx*2 + 0x4d8]
        pc = 0x8b3ef6; continue; // 8b3e90: jmp 0x8b3ef6
      case 0x8b3e92:
        R.eax = (((R.esp + 0xa1c) | 0)) | 0; // 8b3e92: lea eax, [esp + 0xa1c]
        R.ecx = (((R.esp + 0x41c) | 0)) | 0; // 8b3e99: lea ecx, [esp + 0x41c]
        R.push((R.eax >>> 0)); // 8b3ea0: push eax
        R.push((R.ecx >>> 0)); // 8b3ea1: push ecx
        R.push((R.ebp >>> 0)); // 8b3ea2: push ebp
        R.push((R.ebp >>> 0)); // 8b3ea3: push ebp
        R.push(0xa8ccd0); // 8b3ea4: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3ea9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3eae: add esp, 0x14
        R.edx = (((R.esp + 0xa1c) | 0)) | 0; // 8b3eb1: lea edx, [esp + 0xa1c]
        R.eax = (((R.esp + 0x41c) | 0)) | 0; // 8b3eb8: lea eax, [esp + 0x41c]
        R.push(0x68f); // 8b3ebf: push 0x68f
        R.push((R.edx >>> 0)); // 8b3ec4: push edx
        R.push((R.eax >>> 0)); // 8b3ec5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3ec6: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3ecb: push eax
        R.push(0x9870e8); // 8b3ecc: push 0x9870e8
        R.push(0xae24d0); // 8b3ed1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3ed6: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b3edb: push ebp
        R.push(0xae24d0); // 8b3edc: push 0xae24d0
        R.push(0x9870e0); // 8b3ee1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b3ee6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b3eeb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b3eee: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b3ef4: xor ecx, ecx
        pc = 0x8b3ef6; continue;
      case 0x8b3ef6:
        R.push((R.ebp >>> 0)); // 8b3ef6: push ebp
        R.push(0x1); // 8b3ef7: push 1
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3ef9: call 0x8b4e50
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3efe: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3f03: mov edx, dword ptr [edi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3f05: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3f07: dec eax
        if (R.sf) { pc = 0x8b3f25; continue; } // 8b3f08: js 0x8b3f25
        pc = 0x8b3f0a; continue;
      case 0x8b3f0a:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b3f0a: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b3f25; continue; } // 8b3f0d: jge 0x8b3f25
        pc = 0x8b3f0f; continue;
      case 0x8b3f0f:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b3f0f: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8b3f11: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b3f14: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8b3f16: lea eax, [ecx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3f19: lea ecx, [eax + eax*4]
        R.ecx = (((R.esi + R.ecx * 2 + 0x573) | 0)) | 0; // 8b3f1c: lea ecx, [esi + ecx*2 + 0x573]
        pc = 0x8b3f83; continue; // 8b3f23: jmp 0x8b3f83
      case 0x8b3f25:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8b3f25: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x61c) | 0)) | 0; // 8b3f29: lea eax, [esp + 0x61c]
        R.push((R.edx >>> 0)); // 8b3f30: push edx
        R.push((R.eax >>> 0)); // 8b3f31: push eax
        R.push((R.ebp >>> 0)); // 8b3f32: push ebp
        R.push((R.ebp >>> 0)); // 8b3f33: push ebp
        R.push(0xa8ccd0); // 8b3f34: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3f39: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3f3e: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8b3f41: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x61c) | 0)) | 0; // 8b3f45: lea edx, [esp + 0x61c]
        R.push(0x68f); // 8b3f4c: push 0x68f
        R.push((R.ecx >>> 0)); // 8b3f51: push ecx
        R.push((R.edx >>> 0)); // 8b3f52: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3f53: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3f58: push eax
        R.push(0x9870e8); // 8b3f59: push 0x9870e8
        R.push(0xae24d0); // 8b3f5e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3f63: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b3f68: push ebp
        R.push(0xae24d0); // 8b3f69: push 0xae24d0
        R.push(0x9870e0); // 8b3f6e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b3f73: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b3f78: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b3f7b: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b3f81: xor ecx, ecx
        pc = 0x8b3f83; continue;
      case 0x8b3f83:
        R.push(0x1); // 8b3f83: push 1
        R.push(0x2); // 8b3f85: push 2
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b3f87: call 0x8b4e50
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b3f8c: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b3f91: mov edx, dword ptr [edi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b3f93: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b3f95: dec eax
        if (R.sf) { pc = 0x8b3fb2; continue; } // 8b3f96: js 0x8b3fb2
        pc = 0x8b3f98; continue;
      case 0x8b3f98:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b3f98: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b3fb2; continue; } // 8b3f9b: jge 0x8b3fb2
        pc = 0x8b3f9d; continue;
      case 0x8b3f9d:
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 8b3f9d: lea ecx, [eax + 1]
        R.eax = ((R.ecx >>> 0)) | 0; // 8b3fa0: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 8b3fa2: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8b3fa5: sub eax, ecx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3fa7: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8b3faa: lea eax, [eax + eax*4]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 8b3fad: lea ecx, [esi + eax*2]
        pc = 0x8b4016; continue; // 8b3fb0: jmp 0x8b4016
      case 0x8b3fb2:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8b3fb2: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 8b3fb9: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 8b3fc0: push ecx
        R.push((R.edx >>> 0)); // 8b3fc1: push edx
        R.push((R.ebp >>> 0)); // 8b3fc2: push ebp
        R.push((R.ebp >>> 0)); // 8b3fc3: push ebp
        R.push(0xa8ccd0); // 8b3fc4: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b3fc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b3fce: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 8b3fd1: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 8b3fd8: lea ecx, [esp + 0x31c]
        R.push(0x68f); // 8b3fdf: push 0x68f
        R.push((R.eax >>> 0)); // 8b3fe4: push eax
        R.push((R.ecx >>> 0)); // 8b3fe5: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b3fe6: call 0x90d130
        R.push((R.eax >>> 0)); // 8b3feb: push eax
        R.push(0x9870e8); // 8b3fec: push 0x9870e8
        R.push(0xae24d0); // 8b3ff1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b3ff6: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b3ffb: push ebp
        R.push(0xae24d0); // 8b3ffc: push 0xae24d0
        R.push(0x9870e0); // 8b4001: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b4006: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b400b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b400e: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b4014: xor ecx, ecx
        pc = 0x8b4016; continue;
      case 0x8b4016:
        R.push(0x2); // 8b4016: push 2
        R.push(0x3); // 8b4018: push 3
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b401a: call 0x8b4e50
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b401f: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b4024: mov edx, dword ptr [edi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b4026: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b4028: dec eax
        if (R.sf) { pc = 0x8b4046; continue; } // 8b4029: js 0x8b4046
        pc = 0x8b402b; continue;
      case 0x8b402b:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b402b: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b4046; continue; } // 8b402e: jge 0x8b4046
        pc = 0x8b4030; continue;
      case 0x8b4030:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b4030: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8b4032: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b4035: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8b4037: lea eax, [ecx + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b403a: lea edx, [eax + eax*4]
        R.ecx = (((R.esi + R.edx * 2 + 0x6a9) | 0)) | 0; // 8b403d: lea ecx, [esi + edx*2 + 0x6a9]
        pc = 0x8b40aa; continue; // 8b4044: jmp 0x8b40aa
      case 0x8b4046:
        R.eax = (((R.esp + 0x51c) | 0)) | 0; // 8b4046: lea eax, [esp + 0x51c]
        R.ecx = (((R.esp + 0x71c) | 0)) | 0; // 8b404d: lea ecx, [esp + 0x71c]
        R.push((R.eax >>> 0)); // 8b4054: push eax
        R.push((R.ecx >>> 0)); // 8b4055: push ecx
        R.push((R.ebp >>> 0)); // 8b4056: push ebp
        R.push((R.ebp >>> 0)); // 8b4057: push ebp
        R.push(0xa8ccd0); // 8b4058: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b405d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b4062: add esp, 0x14
        R.edx = (((R.esp + 0x51c) | 0)) | 0; // 8b4065: lea edx, [esp + 0x51c]
        R.eax = (((R.esp + 0x71c) | 0)) | 0; // 8b406c: lea eax, [esp + 0x71c]
        R.push(0x68f); // 8b4073: push 0x68f
        R.push((R.edx >>> 0)); // 8b4078: push edx
        R.push((R.eax >>> 0)); // 8b4079: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b407a: call 0x90d130
        R.push((R.eax >>> 0)); // 8b407f: push eax
        R.push(0x9870e8); // 8b4080: push 0x9870e8
        R.push(0xae24d0); // 8b4085: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b408a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b408f: push ebp
        R.push(0xae24d0); // 8b4090: push 0xae24d0
        R.push(0x9870e0); // 8b4095: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b409a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b409f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b40a2: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b40a8: xor ecx, ecx
        pc = 0x8b40aa; continue;
      case 0x8b40aa:
        R.push(0x3); // 8b40aa: push 3
        R.push(0x4); // 8b40ac: push 4
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b40ae: call 0x8b4e50
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8b40b3: mov eax, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8b40b8: mov edx, dword ptr [edi]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8b40ba: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b40bc: dec eax
        if (R.sf) { pc = 0x8b40da; continue; } // 8b40bd: js 0x8b40da
        pc = 0x8b40bf; continue;
      case 0x8b40bf:
        R.sub((R.eax >>> 0), 0x10, 32); // 8b40bf: cmp eax, 0x10
        if (!R.cL) { pc = 0x8b40da; continue; } // 8b40c2: jge 0x8b40da
        pc = 0x8b40c4; continue;
      case 0x8b40c4:
        R.ecx = ((R.eax >>> 0)) | 0; // 8b40c4: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8b40c6: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8b40c9: sub ecx, eax
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8b40cb: lea eax, [ecx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8b40ce: lea ecx, [eax + eax*4]
        R.ecx = (((R.esi + R.ecx * 2 + 0x744) | 0)) | 0; // 8b40d1: lea ecx, [esi + ecx*2 + 0x744]
        pc = 0x8b413e; continue; // 8b40d8: jmp 0x8b413e
      case 0x8b40da:
        R.edx = (((R.esp + 0x91c) | 0)) | 0; // 8b40da: lea edx, [esp + 0x91c]
        R.eax = (((R.esp + 0xb1c) | 0)) | 0; // 8b40e1: lea eax, [esp + 0xb1c]
        R.push((R.edx >>> 0)); // 8b40e8: push edx
        R.push((R.eax >>> 0)); // 8b40e9: push eax
        R.push((R.ebp >>> 0)); // 8b40ea: push ebp
        R.push((R.ebp >>> 0)); // 8b40eb: push ebp
        R.push(0xa8ccd0); // 8b40ec: push 0xa8ccd0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8b40f1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8b40f6: add esp, 0x14
        R.ecx = (((R.esp + 0x91c) | 0)) | 0; // 8b40f9: lea ecx, [esp + 0x91c]
        R.edx = (((R.esp + 0xb1c) | 0)) | 0; // 8b4100: lea edx, [esp + 0xb1c]
        R.push(0x68f); // 8b4107: push 0x68f
        R.push((R.ecx >>> 0)); // 8b410c: push ecx
        R.push((R.edx >>> 0)); // 8b410d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8b410e: call 0x90d130
        R.push((R.eax >>> 0)); // 8b4113: push eax
        R.push(0x9870e8); // 8b4114: push 0x9870e8
        R.push(0xae24d0); // 8b4119: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8b411e: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8b4123: push ebp
        R.push(0xae24d0); // 8b4124: push 0xae24d0
        R.push(0x9870e0); // 8b4129: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8b412e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8b4133: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8b4136: mov dword ptr [0xb67a34], ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b413c: xor ecx, ecx
        pc = 0x8b413e; continue;
      case 0x8b413e:
        R.push(0x4); // 8b413e: push 4
        R.push(0x5); // 8b4140: push 5
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b4142: call 0x8b4e50
        R.push(0x5); // 8b4147: push 5
        R.push(0x6); // 8b4149: push 6
        R.push(0x6); // 8b414b: push 6
        R.push((R.edi >>> 0)); // 8b414d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8b414e: mov ecx, esi
        R.call(0x8b3930, { n: 2, thisEcx: true, calleeClean: true }); // 8b4150: call 0x8b3930
        R.ecx = ((R.eax >>> 0)) | 0; // 8b4155: mov ecx, eax
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b4157: call 0x8b4e50
        R.push(0x6); // 8b415c: push 6
        R.push(0x7); // 8b415e: push 7
        R.push(0x7); // 8b4160: push 7
        R.push((R.edi >>> 0)); // 8b4162: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8b4163: mov ecx, esi
        R.call(0x8b3930, { n: 2, thisEcx: true, calleeClean: true }); // 8b4165: call 0x8b3930
        R.ecx = ((R.eax >>> 0)) | 0; // 8b416a: mov ecx, eax
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b416c: call 0x8b4e50
        R.ebx = ((R.ebx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 8b4171: mov bl, 8
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b4173: mov byte ptr [esp + 0x14], bl
        pc = 0x8b4177; continue;
      case 0x8b4177:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8b4177: mov eax, dword ptr [esp + 0x14]
        R.push(0x7); // 8b417b: push 7
        R.push((R.eax >>> 0)); // 8b417d: push eax
        R.push((R.eax >>> 0)); // 8b417e: push eax
        R.push((R.edi >>> 0)); // 8b417f: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8b4180: mov ecx, esi
        R.call(0x8b3930, { n: 2, thisEcx: true, calleeClean: true }); // 8b4182: call 0x8b3930
        R.ecx = ((R.eax >>> 0)) | 0; // 8b4187: mov ecx, eax
        R.call(0x8b4e50, { n: 2, thisEcx: true, calleeClean: true }); // 8b4189: call 0x8b4e50
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8b418e: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 8b4190: cmp bl, 0xa
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8b4193: mov byte ptr [esp + 0x14], bl
        if (R.cL) { pc = 0x8b4177; continue; } // 8b4197: jl 0x8b4177
        pc = 0x8b4199; continue;
      case 0x8b4199:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8b4199: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8b419d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8b41a1: inc ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8b41a2: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8b41a3: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8b41a7: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x8b3dbb; continue; } // 8b41ab: jne 0x8b3dbb
        pc = 0x8b41b1; continue;
      case 0x8b41b1:
        R.ecx = ((R.esi >>> 0)) | 0; // 8b41b1: mov ecx, esi
        R.call(0x8b2230, { n: 771, thisEcx: true, calleeClean: false }); // 8b41b3: call 0x8b2230
        R.edi = (R.pop()) | 0; // 8b41b8: pop edi
        R.esi = (R.pop()) | 0; // 8b41b9: pop esi
        R.ebp = (R.pop()) | 0; // 8b41ba: pop ebp
        R.ebx = (R.pop()) | 0; // 8b41bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc0c, 32)) | 0; // 8b41bc: add esp, 0xc0c
        return R.ret(0); // 8b41c2: ret 
      default: throw new Error(`f_8b3d40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
