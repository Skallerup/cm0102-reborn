// 0x6b5a70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 600a50=5, 6b66a0=1, 6b7e50=0t, 6b7f20=4tc, 90d130=0, 90d2f0=3tc, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b5a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b5a70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b5a70:
        R.eax = (0) | 0; // 6b5a70: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6b5a76: push -1
        R.push(0x95d23e); // 6b5a78: push 0x95d23e
        R.push((R.eax >>> 0)); // 6b5a7d: push eax
        /* fs */ // 6b5a7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x408, 32)) | 0; // 6b5a85: sub esp, 0x408
        R.push((R.ebx >>> 0)); // 6b5a8b: push ebx
        R.push((R.ebp >>> 0)); // 6b5a8c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6b5a8d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6b5a8f: push esi
        R.push((R.edi >>> 0)); // 6b5a90: push edi
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6b5a91: mov ecx, dword ptr [ebp + 0x2f]
        R.sub((R.ecx >>> 0), 0xfffffffe, 32); // 6b5a94: cmp ecx, -2
        if (R.zf) { pc = 0x6b5cbd; continue; } // 6b5a97: je 0x6b5cbd
        pc = 0x6b5a9d; continue;
      case 0x6b5a9d:
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6b5a9d: cmp ecx, -1
        if (R.cLE) { pc = 0x6b5b1d; continue; } // 6b5aa0: jle 0x6b5b1d
        pc = 0x6b5aa2; continue;
      case 0x6b5aa2:
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b5aa2: lea eax, [ecx*8]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b5aa9: xor edi, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b5aab: sub eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b5aad: mov ecx, dword ptr [ebp + 0x19]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b5ab0: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b5ab3: lea eax, [eax + eax*4]
        R.sub(R.m.u32(((R.eax + R.ecx + 0x57) | 0) >>> 0), (R.edi >>> 0), 32); // 6b5ab6: cmp dword ptr [eax + ecx + 0x57], edi
        if (R.zf) { pc = 0x6b5b1f; continue; } // 6b5aba: je 0x6b5b1f
        pc = 0x6b5abc; continue;
      case 0x6b5abc:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6b5abc: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 6b5ac0: lea eax, [esp + 0x218]
        R.push((R.edx >>> 0)); // 6b5ac7: push edx
        R.push((R.eax >>> 0)); // 6b5ac8: push eax
        R.push((R.edi >>> 0)); // 6b5ac9: push edi
        R.push((R.edi >>> 0)); // 6b5aca: push edi
        R.push(0xa15708); // 6b5acb: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b5ad0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5ad5: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6b5ad8: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 6b5adc: lea edx, [esp + 0x218]
        R.push(0x68d); // 6b5ae3: push 0x68d
        R.push((R.ecx >>> 0)); // 6b5ae8: push ecx
        R.push((R.edx >>> 0)); // 6b5ae9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b5aea: call 0x90d130
        R.push((R.eax >>> 0)); // 6b5aef: push eax
        R.push(0x9870e8); // 6b5af0: push 0x9870e8
        R.push(0xae24d0); // 6b5af5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b5afa: call 0x944c9f
        R.push((R.edi >>> 0)); // 6b5aff: push edi
        R.push(0xae24d0); // 6b5b00: push 0xae24d0
        R.push(0x9870e0); // 6b5b05: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b5b0a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b5b0f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b5b12: mov dword ptr [0xb67a34], edi
        pc = 0x6b5cbd; continue; // 6b5b18: jmp 0x6b5cbd
      case 0x6b5b1d:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b5b1d: xor edi, edi
        pc = 0x6b5b1f; continue;
      case 0x6b5b1f:
        R.ebx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6b5b1f: mov ebx, dword ptr [ebp + 0x2f]
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b5b22: mov eax, dword ptr [ebp + 0x21]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6b5b25: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6b5b26: cmp ebx, eax
        if (!R.cL) { pc = 0x6b5c7c; continue; } // 6b5b28: jge 0x6b5c7c
        pc = 0x6b5b2e; continue;
      case 0x6b5b2e:
        R.eax = (((R.ebx * 8) | 0)) | 0; // 6b5b2e: lea eax, [ebx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 6b5b35: sub eax, ebx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b5b37: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b5b3a: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b5b3d: mov dword ptr [esp + 0x10], eax
        pc = 0x6b5b41; continue;
      case 0x6b5b41:
        R.esi = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b5b41: mov esi, dword ptr [ebp + 0x19]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6b5b44: add esi, eax
        R.sub(R.m.u8(((R.esi + 0x47) | 0) >>> 0), 0xfe, 8); // 6b5b46: cmp byte ptr [esi + 0x47], 0xfe
        if (R.zf) { pc = 0x6b5c65; continue; } // 6b5b4a: je 0x6b5c65
        pc = 0x6b5b50; continue;
      case 0x6b5b50:
        R.sub(R.m.u8(((R.ebp + 0x33) | 0) >>> 0), 0x1, 8); // 6b5b50: cmp byte ptr [ebp + 0x33], 1
        if (!R.zf) { pc = 0x6b5b62; continue; } // 6b5b54: jne 0x6b5b62
        pc = 0x6b5b56; continue;
      case 0x6b5b56:
        R.eax = (R.m.u32(((R.esi + 0x63) | 0) >>> 0)) | 0; // 6b5b56: mov eax, dword ptr [esi + 0x63]
        R.sub(R.m.u32(((R.eax + 0x10) | 0) >>> 0), (R.edi >>> 0), 32); // 6b5b59: cmp dword ptr [eax + 0x10], edi
        if (R.zf) { pc = 0x6b5c65; continue; } // 6b5b5c: je 0x6b5c65
        pc = 0x6b5b62; continue;
      case 0x6b5b62:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5b62: mov cl, byte ptr [esi + 0x44]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b5b65: mov edx, dword ptr [esi + 0x20]
        R.push((R.edi >>> 0)); // 6b5b68: push edi
        R.push((R.edi >>> 0)); // 6b5b69: push edi
        R.push((R.ecx >>> 0)); // 6b5b6a: push ecx
        R.push((R.edi >>> 0)); // 6b5b6b: push edi
        R.push((R.edx >>> 0)); // 6b5b6c: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b5b6d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5b72: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5b75: test eax, eax
        if (!R.zf) { pc = 0x6b5c65; continue; } // 6b5b77: jne 0x6b5c65
        pc = 0x6b5b7d; continue;
      case 0x6b5b7d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5b7d: mov al, byte ptr [esi + 0x45]
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 6b5b80: mov ecx, dword ptr [esi + 0x24]
        R.push((R.edi >>> 0)); // 6b5b83: push edi
        R.push((R.edi >>> 0)); // 6b5b84: push edi
        R.push((R.eax >>> 0)); // 6b5b85: push eax
        R.push((R.edi >>> 0)); // 6b5b86: push edi
        R.push((R.ecx >>> 0)); // 6b5b87: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b5b88: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5b8d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b5b90: test eax, eax
        if (!R.zf) { pc = 0x6b5c65; continue; } // 6b5b92: jne 0x6b5c65
        pc = 0x6b5b98; continue;
      case 0x6b5b98:
        R.sub(R.m.u8(((R.esi + 0x47) | 0) >>> 0), 0xff, 8); // 6b5b98: cmp byte ptr [esi + 0x47], 0xff
        if (!R.zf) { pc = 0x6b5c65; continue; } // 6b5b9c: jne 0x6b5c65
        pc = 0x6b5ba2; continue;
      case 0x6b5ba2:
        R.sub(R.m.u32(((R.esi + 0x57) | 0) >>> 0), (R.edi >>> 0), 32); // 6b5ba2: cmp dword ptr [esi + 0x57], edi
        if (!R.zf) { pc = 0x6b5c65; continue; } // 6b5ba5: jne 0x6b5c65
        pc = 0x6b5bab; continue;
      case 0x6b5bab:
        R.sub(R.m.u32(((R.esi + 0x53) | 0) >>> 0), (R.edi >>> 0), 32); // 6b5bab: cmp dword ptr [esi + 0x53], edi
        if (!R.zf) { pc = 0x6b5c65; continue; } // 6b5bae: jne 0x6b5c65
        pc = 0x6b5bb4; continue;
      case 0x6b5bb4:
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b5bb4: mov ecx, dword ptr [0xde2f70]
        R.push((R.edi >>> 0)); // 6b5bba: push edi
        R.edx = (((R.esi + 0x4) | 0)) | 0; // 6b5bbb: lea edx, [esi + 4]
        R.push(0xfffffffd); // 6b5bbe: push -3
        R.push((R.edx >>> 0)); // 6b5bc0: push edx
        R.call(0x90d2f0, { n: 3, thisEcx: true, calleeClean: true }); // 6b5bc1: call 0x90d2f0
        R.push(0xf63b); // 6b5bc6: push 0xf63b
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b5bcb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b5bd0: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b5bd3: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b5bd7: cmp eax, edi
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, (R.edi >>> 0)); // 6b5bd9: mov dword ptr [esp + 0x420], edi
        if (R.zf) { pc = 0x6b5beb; continue; } // 6b5be0: je 0x6b5beb
        pc = 0x6b5be2; continue;
      case 0x6b5be2:
        R.ecx = ((R.eax >>> 0)) | 0; // 6b5be2: mov ecx, eax
        R.call(0x6b7e50, { n: 0, thisEcx: true, calleeClean: false }); // 6b5be4: call 0x6b7e50
        pc = 0x6b5bed; continue; // 6b5be9: jmp 0x6b5bed
      case 0x6b5beb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5beb: xor eax, eax
        pc = 0x6b5bed; continue;
      case 0x6b5bed:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b5bed: cmp eax, edi
        R.m.w32(((R.esp + 0x420) | 0) >>> 0, 0xffffffff); // 6b5bef: mov dword ptr [esp + 0x420], 0xffffffff
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.eax >>> 0)); // 6b5bfa: mov dword ptr [esi + 0x57], eax
        if (!R.zf) { pc = 0x6b5c92; continue; } // 6b5bfd: jne 0x6b5c92
        pc = 0x6b5c03; continue;
      case 0x6b5c03:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 6b5c03: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 6b5c0a: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 6b5c11: push eax
        R.push((R.ecx >>> 0)); // 6b5c12: push ecx
        R.push((R.edi >>> 0)); // 6b5c13: push edi
        R.push((R.edi >>> 0)); // 6b5c14: push edi
        R.push(0xa15708); // 6b5c15: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b5c1a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5c1f: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 6b5c22: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 6b5c29: lea eax, [esp + 0x318]
        R.push(0x6b2); // 6b5c30: push 0x6b2
        R.push((R.edx >>> 0)); // 6b5c35: push edx
        R.push((R.eax >>> 0)); // 6b5c36: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b5c37: call 0x90d130
        R.push((R.eax >>> 0)); // 6b5c3c: push eax
        R.push(0x9870e8); // 6b5c3d: push 0x9870e8
        R.push(0xae24d0); // 6b5c42: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b5c47: call 0x944c9f
        R.push((R.edi >>> 0)); // 6b5c4c: push edi
        R.push(0xae24d0); // 6b5c4d: push 0xae24d0
        R.push(0x9870e0); // 6b5c52: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b5c57: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b5c5c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b5c5f: mov dword ptr [0xb67a34], edi
        pc = 0x6b5c65; continue;
      case 0x6b5c65:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b5c65: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b5c69: mov ecx, dword ptr [ebp + 0x21]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6b5c6c: inc ebx
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 6b5c6d: add eax, 0x69
        R.sub((R.ebx >>> 0), (R.ecx >>> 0), 32); // 6b5c70: cmp ebx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b5c72: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x6b5b41; continue; } // 6b5c76: jl 0x6b5b41
        pc = 0x6b5c7c; continue;
      case 0x6b5c7c:
        R.sub(R.m.u8(((R.ebp + 0x33) | 0) >>> 0), 0x1, 8); // 6b5c7c: cmp byte ptr [ebp + 0x33], 1
        if (!R.zf) { pc = 0x6b5cb6; continue; } // 6b5c80: jne 0x6b5cb6
        pc = 0x6b5c82; continue;
      case 0x6b5c82:
        R.m.w8(((R.ebp + 0x33) | 0) >>> 0, 0x2); // 6b5c82: mov byte ptr [ebp + 0x33], 2
        R.m.w32(((R.ebp + 0x2f) | 0) >>> 0, 0xffffffff); // 6b5c86: mov dword ptr [ebp + 0x2f], 0xffffffff
        pc = 0x6b5b1f; continue; // 6b5c8d: jmp 0x6b5b1f
      case 0x6b5c92:
        R.edi = (((R.esi + 0x4) | 0)) | 0; // 6b5c92: lea edi, [esi + 4]
        R.push(0x0); // 6b5c95: push 0
        R.push(0x0); // 6b5c97: push 0
        R.push((R.edi >>> 0)); // 6b5c99: push edi
        R.call(0x6b66a0, { n: 1, thisEcx: false, calleeClean: false }); // 6b5c9a: call 0x6b66a0
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5c9f: mov ecx, dword ptr [esi + 0x57]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b5ca2: add esp, 4
        R.push((R.eax >>> 0)); // 6b5ca5: push eax
        R.push((R.edi >>> 0)); // 6b5ca6: push edi
        R.call(0x6b7f20, { n: 4, thisEcx: true, calleeClean: true }); // 6b5ca7: call 0x6b7f20
        R.m.w32(((R.ebp + 0x2f) | 0) >>> 0, (R.ebx >>> 0)); // 6b5cac: mov dword ptr [ebp + 0x2f], ebx
        R.eax = (0x1) | 0; // 6b5caf: mov eax, 1
        pc = 0x6b5cbf; continue; // 6b5cb4: jmp 0x6b5cbf
      case 0x6b5cb6:
        R.m.w32(((R.ebp + 0x2f) | 0) >>> 0, 0xfffffffe); // 6b5cb6: mov dword ptr [ebp + 0x2f], 0xfffffffe
        pc = 0x6b5cbd; continue;
      case 0x6b5cbd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5cbd: xor eax, eax
        pc = 0x6b5cbf; continue;
      case 0x6b5cbf:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 6b5cbf: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 6b5cc6: pop edi
        R.esi = (R.pop()) | 0; // 6b5cc7: pop esi
        R.ebp = (R.pop()) | 0; // 6b5cc8: pop ebp
        R.ebx = (R.pop()) | 0; // 6b5cc9: pop ebx
        /* fs */ // 6b5cca: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x414, 32)) | 0; // 6b5cd1: add esp, 0x414
        return R.ret(0); // 6b5cd7: ret 
      default: throw new Error(`f_6b5a70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
