// 0x8c7e20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c770=2tc, 5e8290=9, 8c7070=5tc, 8c7560=3tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7e20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7e20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7e20:
        R.eax = (0) | 0; // 8c7e20: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8c7e26: push -1
        R.push(0x963d8b); // 8c7e28: push 0x963d8b
        R.push((R.eax >>> 0)); // 8c7e2d: push eax
        /* fs */ // 8c7e2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 8c7e35: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 8c7e3b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 8c7e3c: mov ebx, dword ptr [esp + 0x238]
        R.push((R.ebp >>> 0)); // 8c7e43: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c7e44: xor ebp, ebp
        R.push((R.esi >>> 0)); // 8c7e46: push esi
        R.push((R.edi >>> 0)); // 8c7e47: push edi
        R.edi = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 8c7e48: mov edi, dword ptr [esp + 0x240]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 8c7e4f: cmp ebx, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 8c7e51: mov esi, ecx
        if (R.zf) { pc = 0x8c7fb0; continue; } // 8c7e53: je 0x8c7fb0
        pc = 0x8c7e59; continue;
      case 0x8c7e59:
        R.push(0x1); // 8c7e59: push 1
        R.push((R.ebx >>> 0)); // 8c7e5b: push ebx
        R.push((R.edi >>> 0)); // 8c7e5c: push edi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c7e5d: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7e62: test eax, eax
        if (R.zf) { pc = 0x8c7f9d; continue; } // 8c7e64: je 0x8c7f9d
        pc = 0x8c7e6a; continue;
      case 0x8c7e6a:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 8c7e6a: cmp edi, ebp
        if (R.zf) { pc = 0x8c7e7e; continue; } // 8c7e6c: je 0x8c7e7e
        pc = 0x8c7e6e; continue;
      case 0x8c7e6e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7e6e: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c7e70: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8c7e76: cmp eax, ecx
        if (!R.cL) { pc = 0x8c7f6a; continue; } // 8c7e78: jge 0x8c7f6a
        pc = 0x8c7e7e; continue;
      case 0x8c7e7e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7e7e: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c7e80: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x20, 8); // 8c7e86: test byte ptr [ecx + eax*8], 0x20
        if (R.zf) { pc = 0x8c7f6a; continue; } // 8c7e8a: je 0x8c7f6a
        pc = 0x8c7e90; continue;
      case 0x8c7e90:
        R.edx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c7e90: mov edx, dword ptr [esi + 0x93e]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8c7e96: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c7e9a: mov eax, dword ptr [esi + 0x93a]
        R.push(0x8e55c0); // 8c7ea0: push 0x8e55c0
        R.push(0xe); // 8c7ea5: push 0xe
        R.push((R.edx >>> 0)); // 8c7ea7: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8c7ea8: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8c7eac: push eax
        R.push((R.ecx >>> 0)); // 8c7ead: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8c7eae: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c7eb3: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c7eb6: cmp eax, ebp
        if (R.zf) { pc = 0x8c7f6a; continue; } // 8c7eb8: je 0x8c7f6a
        pc = 0x8c7ebe; continue;
      case 0x8c7ebe:
        R.ecx = (R.m.u32(((R.eax + 0xa) | 0) >>> 0)) | 0; // 8c7ebe: mov ecx, dword ptr [eax + 0xa]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8c7ec1: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c7ec4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c7ec7: add edx, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8c7ec9: mov ecx, dword ptr [0xae23a8]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 8c7ecf: lea edx, [ecx + edx*2]
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8c7ed2: mov ecx, dword ptr [ebx + 0x53]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 8c7ed5: cmp ecx, ebp
        if (!R.zf) { pc = 0x8c7f3a; continue; } // 8c7ed7: jne 0x8c7f3a
        pc = 0x8c7ed9; continue;
      case 0x8c7ed9:
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 8c7ed9: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 8c7edd: lea eax, [esp + 0x130]
        R.push((R.edx >>> 0)); // 8c7ee4: push edx
        R.push((R.eax >>> 0)); // 8c7ee5: push eax
        R.push((R.ebp >>> 0)); // 8c7ee6: push ebp
        R.push((R.ebp >>> 0)); // 8c7ee7: push ebp
        R.push(0xa8d514); // 8c7ee8: push 0xa8d514
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8c7eed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c7ef2: add esp, 0x14
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 8c7ef5: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 8c7ef9: lea edx, [esp + 0x130]
        R.push(0x1dc2); // 8c7f00: push 0x1dc2
        R.push((R.ecx >>> 0)); // 8c7f05: push ecx
        R.push((R.edx >>> 0)); // 8c7f06: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8c7f07: call 0x90d130
        R.push((R.eax >>> 0)); // 8c7f0c: push eax
        R.push(0x9870e8); // 8c7f0d: push 0x9870e8
        R.push(0xae24d0); // 8c7f12: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8c7f17: call 0x944c9f
        R.push((R.ebp >>> 0)); // 8c7f1c: push ebp
        R.push(0xae24d0); // 8c7f1d: push 0xae24d0
        R.push(0x9870e0); // 8c7f22: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8c7f27: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8c7f2c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 8c7f2f: mov dword ptr [0xb67a34], ebp
        pc = 0x8c8069; continue; // 8c7f35: jmp 0x8c8069
      case 0x8c7f3a:
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8c7f3a: cmp edx, ecx
        if (R.zf) { pc = 0x8c7f55; continue; } // 8c7f3c: je 0x8c7f55
        pc = 0x8c7f3e; continue;
      case 0x8c7f3e:
        R.sub(R.m.u8(((R.edx + 0x76) | 0) >>> 0), 0xe, 8); // 8c7f3e: cmp byte ptr [edx + 0x76], 0xe
        if (!R.zf) { pc = 0x8c7f4a; continue; } // 8c7f42: jne 0x8c7f4a
        pc = 0x8c7f44; continue;
      case 0x8c7f44:
        R.sub(R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 0xe, 8); // 8c7f44: cmp byte ptr [ecx + 0x76], 0xe
        if (R.zf) { pc = 0x8c7f55; continue; } // 8c7f48: je 0x8c7f55
        pc = 0x8c7f4a; continue;
      case 0x8c7f4a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c7f4a: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8c7f51: mov word ptr [eax + 8], cx
        pc = 0x8c7f55; continue;
      case 0x8c7f55:
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 8c7f55: mov word ptr [eax + 4], bp
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 8c7f59: mov word ptr [eax + 6], bp
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8c7f5d: mov edx, dword ptr [ebx + 0x53]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c7f60: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c7f62: mov dword ptr [eax + 0xa], ecx
        pc = 0x8c8069; continue; // 8c7f65: jmp 0x8c8069
      case 0x8c7f6a:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8c7f6a: lea edx, [esp + 0x10]
        R.push(0x34); // 8c7f6e: push 0x34
        R.push((R.edx >>> 0)); // 8c7f70: push edx
        R.ecx = (0xae2c90) | 0; // 8c7f71: mov ecx, 0xae2c90
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 8c7f76: call 0x54c770
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c7f7b: mov ax, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8c7f81: mov ecx, dword ptr [ebx + 0x53]
        R.push(0x1); // 8c7f84: push 1
        R.push((R.ebp >>> 0)); // 8c7f86: push ebp
        R.push((R.eax >>> 0)); // 8c7f87: push eax
        R.push((R.ecx >>> 0)); // 8c7f88: push ecx
        R.push((R.edi >>> 0)); // 8c7f89: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8c7f8a: mov ecx, esi
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, (R.ebp >>> 0)); // 8c7f8c: mov dword ptr [esp + 0x24c], ebp
        R.call(0x8c7070, { n: 5, thisEcx: true, calleeClean: true }); // 8c7f93: call 0x8c7070
        pc = 0x8c8069; continue; // 8c7f98: jmp 0x8c8069
      case 0x8c7f9d:
        R.push(0x1); // 8c7f9d: push 1
        R.push((R.ebx >>> 0)); // 8c7f9f: push ebx
        R.push((R.edi >>> 0)); // 8c7fa0: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 8c7fa1: mov ecx, esi
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c7fa3: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c7fa8: test eax, eax
        if (!R.zf) { pc = 0x8c8069; continue; } // 8c7faa: jne 0x8c8069
        pc = 0x8c7fb0; continue;
      case 0x8c7fb0:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 8c7fb0: cmp edi, ebp
        if (R.zf) { pc = 0x8c7fc3; continue; } // 8c7fb2: je 0x8c7fc3
        pc = 0x8c7fb4; continue;
      case 0x8c7fb4:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7fb4: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c7fb6: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c7fbb: cmp edx, eax
        if (!R.cL) { pc = 0x8c8069; continue; } // 8c7fbd: jge 0x8c8069
        pc = 0x8c7fc3; continue;
      case 0x8c7fc3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7fc3: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c7fc5: mov ecx, dword ptr [esi + 0x86e]
        R.logic(R.m.u8(((R.ecx + R.eax * 8) | 0) >>> 0) & 0x20, 8); // 8c7fcb: test byte ptr [ecx + eax*8], 0x20
        if (R.zf) { pc = 0x8c8069; continue; } // 8c7fcf: je 0x8c8069
        pc = 0x8c7fd5; continue;
      case 0x8c7fd5:
        R.edx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c7fd5: mov edx, dword ptr [esi + 0x93e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c7fdb: mov dword ptr [esp + 0x20], eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c7fdf: mov eax, dword ptr [esi + 0x93a]
        R.push(0x8e55c0); // 8c7fe5: push 0x8e55c0
        R.push(0xe); // 8c7fea: push 0xe
        R.push((R.edx >>> 0)); // 8c7fec: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c7fed: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 8c7ff1: push eax
        R.push((R.ecx >>> 0)); // 8c7ff2: push ecx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 8c7ff3: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c7ff8: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8c7ffb: cmp eax, ebp
        if (R.zf) { pc = 0x8c8069; continue; } // 8c7ffd: je 0x8c8069
        pc = 0x8c7fff; continue;
      case 0x8c7fff:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7fff: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8c8001: mov ecx, dword ptr [esi + 0x86e]
        R.push(0x8e55c0); // 8c8007: push 0x8e55c0
        R.push(0xe); // 8c800c: push 0xe
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c800e: mov bl, byte ptr [ecx + edx*8]
        R.ecx = (((R.ecx + R.edx * 8) | 0)) | 0; // 8c8011: lea ecx, [ecx + edx*8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 8c8014: and bl, 0xdf
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8c8017: mov byte ptr [ecx], bl
        R.ecx = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c8019: mov ecx, dword ptr [esi + 0x93e]
        R.edx = (((R.ecx * 8) | 0)) | 0; // 8c801f: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c8026: sub edx, ecx
        R.ecx = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c8028: mov ecx, dword ptr [esi + 0x93a]
        R.edx = (((R.ecx + R.edx * 2 + -0xe) | 0)) | 0; // 8c802e: lea edx, [ecx + edx*2 - 0xe]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c8032: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 8c8034: mov dword ptr [eax], ecx
        R.ecx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8c8036: mov ecx, dword ptr [edx + 4]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8c8039: mov dword ptr [eax + 4], ecx
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 8c803c: mov ecx, dword ptr [edx + 8]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8c803f: mov dword ptr [eax + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c8042: mov dx, word ptr [edx + 0xc]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8c8046: mov word ptr [eax + 0xc], dx
        R.ebp = (R.m.u32(((R.esi + 0x93e) | 0) >>> 0)) | 0; // 8c804a: mov ebp, dword ptr [esi + 0x93e]
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 8c8050: dec ebp
        R.eax = ((R.ebp >>> 0)) | 0; // 8c8051: mov eax, ebp
        R.m.w32(((R.esi + 0x93e) | 0) >>> 0, (R.ebp >>> 0)); // 8c8053: mov dword ptr [esi + 0x93e], ebp
        R.push((R.eax >>> 0)); // 8c8059: push eax
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8c805a: mov eax, dword ptr [esi + 0x93a]
        R.push((R.eax >>> 0)); // 8c8060: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8c8061: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c8066: add esp, 0x10
        pc = 0x8c8069; continue;
      case 0x8c8069:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 8c8069: mov ecx, dword ptr [esp + 0x230]
        R.edi = (R.pop()) | 0; // 8c8070: pop edi
        R.esi = (R.pop()) | 0; // 8c8071: pop esi
        R.ebp = (R.pop()) | 0; // 8c8072: pop ebp
        R.ebx = (R.pop()) | 0; // 8c8073: pop ebx
        /* fs */ // 8c8074: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 8c807b: add esp, 0x22c
        return R.ret(2); // 8c8081: ret 8
      default: throw new Error(`f_8c7e20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
