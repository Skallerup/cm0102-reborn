// 0x6b6cc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a31a0=2tcf, 4cf5f0=2tc, 5afe00=2tc, 600a50=5, 72c1f0=5tc, 744240=4tc, 76d940=1c, 7c1e30=4tcf, 849ce0=4tc, 867560=1tc, 8676f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b6cc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b6cc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b6cc0:
        R.push((R.ebp >>> 0)); // 6b6cc0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6b6cc1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6b6cc3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 6b6cc6: sub esp, 0x3c
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 6b6cc9: mov ecx, dword ptr [0xb74318]
        R.push((R.ebx >>> 0)); // 6b6ccf: push ebx
        R.push((R.esi >>> 0)); // 6b6cd0: push esi
        R.esi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b6cd1: mov esi, dword ptr [ebp + 8]
        R.push((R.edi >>> 0)); // 6b6cd4: push edi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6b6cd5: mov eax, dword ptr [esi + 0x14]
        R.push((R.eax >>> 0)); // 6b6cd8: push eax
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 6b6cd9: call 0x76d940
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6b6cde: mov dword ptr [esp + 0x2c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cc270) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6ce2: mov al, byte ptr [0x9cc270]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b6ce7: test al, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6b6ce9: mov dword ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6b6cf1: mov byte ptr [esp + 0x12], 0
        if (R.zf) { pc = 0x6b6d0c; continue; } // 6b6cf6: je 0x6b6d0c
        pc = 0x6b6cf8; continue;
      case 0x6b6cf8:
        R.ecx = (R.m.u32(((0xae2a60) | 0) >>> 0)) | 0; // 6b6cf8: mov ecx, dword ptr [0xae2a60]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b6cfe: test ecx, ecx
        if (R.zf) { pc = 0x6b6d0c; continue; } // 6b6d00: je 0x6b6d0c
        pc = 0x6b6d02; continue;
      case 0x6b6d02:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6b6d02: mov edx, dword ptr [ebp + 0xc]
        R.push((R.edx >>> 0)); // 6b6d05: push edx
        R.push((R.esi >>> 0)); // 6b6d06: push esi
        R.call(0x5afe00, { n: 2, thisEcx: true, calleeClean: true }); // 6b6d07: call 0x5afe00
        pc = 0x6b6d0c; continue;
      case 0x6b6d0c:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b6d0c: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6b6d0e: cmp eax, -1
        if (R.cLE) { pc = 0x6b6d23; continue; } // 6b6d11: jle 0x6b6d23
        pc = 0x6b6d13; continue;
      case 0x6b6d13:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b6d13: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6b6d19: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 6b6d1c: mov eax, dword ptr [edx + 8]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6b6d1f: mov dword ptr [esp + 0x18], eax
        pc = 0x6b6d23; continue;
      case 0x6b6d23:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b6d23: xor cl, cl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b6d25: mov byte ptr [esp + 0x11], cl
        pc = 0x6b6d2f; continue; // 6b6d29: jmp 0x6b6d2f
      case 0x6b6d2b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6d2b: mov cl, byte ptr [esp + 0x11]
        pc = 0x6b6d2f; continue;
      case 0x6b6d2f:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6b6d2f: mov edi, dword ptr [ebp + 0xc]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b6d32: test cl, cl
        if (!R.zf) { pc = 0x6b6d3a; continue; } // 6b6d34: jne 0x6b6d3a
        pc = 0x6b6d36; continue;
      case 0x6b6d36:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b6d36: mov eax, dword ptr [edi]
        pc = 0x6b6d3d; continue; // 6b6d38: jmp 0x6b6d3d
      case 0x6b6d3a:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6b6d3a: mov eax, dword ptr [edi + 4]
        pc = 0x6b6d3d; continue;
      case 0x6b6d3d:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6b6d3d: mov esi, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b6d43: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6b6d46: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b6d49: add edx, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 6b6d4b: add esi, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x14); // 6b6d4d: mov dword ptr [esp + 0x24], 0x14
        R.eax = (((R.esi + R.edx * 4) | 0)) | 0; // 6b6d55: lea eax, [esi + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b6d58: mov dword ptr [esp + 0x14], eax
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b6d5c: movsx eax, cl
        R.ecx = ((R.eax >>> 0)) | 0; // 6b6d5f: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6b6d61: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b6d64: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b6d66: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6b6d69: add eax, edi
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b6d6b: lea edx, [ecx + ecx*2]
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 6b6d6e: lea ebx, [eax + edx*4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 6b6d71: mov dword ptr [esp + 0x20], ebx
        R.ecx = (((R.ebx + 0x1c5) | 0)) | 0; // 6b6d75: lea ecx, [ebx + 0x1c5]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b6d7b: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6b6d7f; continue;
      case 0x6b6d7f:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b6d7f: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + -0x35) | 0) >>> 0)) | 0; // 6b6d83: mov eax, dword ptr [edx - 0x35]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6b6d86: cmp eax, -1
        if (R.zf) { pc = 0x6b729c; continue; } // 6b6d89: je 0x6b729c
        pc = 0x6b6d8f; continue;
      case 0x6b6d8f:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6d8f: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b6d92: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6d95: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b6d98: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b6d9d: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 6b6da0: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6da4: test eax, eax
        if (R.zf) { pc = 0x6b729c; continue; } // 6b6da6: je 0x6b729c
        pc = 0x6b6dac; continue;
      case 0x6b6dac:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b6dac: test esi, esi
        if (R.zf) { pc = 0x6b6dbf; continue; } // 6b6dae: je 0x6b6dbf
        pc = 0x6b6db0; continue;
      case 0x6b6db0:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b6db0: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b6db2: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b6db7: cmp ecx, eax
        if (!R.cL) { pc = 0x6b729c; continue; } // 6b6db9: jge 0x6b729c
        pc = 0x6b6dbf; continue;
      case 0x6b6dbf:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b6dbf: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6dc3: test eax, eax
        if (R.zf) { pc = 0x6b701a; continue; } // 6b6dc5: je 0x6b701a
        pc = 0x6b6dcb; continue;
      case 0x6b6dcb:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b6dcb: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b6dce: mov ecx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 6b6dd2: mov eax, dword ptr [edx + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6b6dd5: mov edx, dword ptr [ecx + 0x57]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6b6dd8: cmp eax, edx
        if (!R.zf) { pc = 0x6b701a; continue; } // 6b6dda: jne 0x6b701a
        pc = 0x6b6de0; continue;
      case 0x6b6de0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6de0: mov al, byte ptr [edi + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b6de3: test al, al
        if (!R.zf) { pc = 0x6b701a; continue; } // 6b6de5: jne 0x6b701a
        pc = 0x6b6deb; continue;
      case 0x6b6deb:
        R.edx = ((R.ecx >>> 0)) | 0; // 6b6deb: mov edx, ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b6ded: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 6b6df3: push edx
        R.push((R.esi >>> 0)); // 6b6df4: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b6df5: call 0x4cf5f0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b6dfa: mov ecx, dword ptr [esp + 0x18]
        R.edi = ((R.eax >>> 0)) | 0; // 6b6dfe: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b6e00: mov eax, dword ptr [esi + 0x61]
        R.push(0x1); // 6b6e03: push 1
        R.push((R.eax >>> 0)); // 6b6e05: push eax
        R.call(0x4a31a0, { n: 2, thisEcx: true, calleeClean: true }); // 6b6e06: call 0x4a31a0
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b6e0b: mov ecx, dword ptr [esi + 0x61]
        R.push(0x11); // 6b6e0e: push 0x11
        R.m.wf64(((R.esp + 0x44) | 0) >>> 0, R.st[0]); R.fpop(); // 6b6e10: fstp qword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 6b6e14: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b6e15: mov ecx, dword ptr [esp + 0x20]
        R.call(0x4a31a0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6b6e19: call 0x4a31a0
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 6b6e1e: fstp qword ptr [esp + 0x30]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b6e22: test edi, edi
        if (R.zf) { pc = 0x6b7017; continue; } // 6b6e24: je 0x6b7017
        pc = 0x6b6e2a; continue;
      case 0x6b6e2a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6e2a: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 6b6e2d: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 6b6e2f: cmp al, 0x30
        if (R.zf) { pc = 0x6b6e3f; continue; } // 6b6e31: je 0x6b6e3f
        pc = 0x6b6e33; continue;
      case 0x6b6e33:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 6b6e33: cmp al, 0x10
        if (R.zf) { pc = 0x6b6e3f; continue; } // 6b6e35: je 0x6b6e3f
        pc = 0x6b6e37; continue;
      case 0x6b6e37:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 6b6e37: cmp al, 0x20
        if (!R.zf) { pc = 0x6b7017; continue; } // 6b6e39: jne 0x6b7017
        pc = 0x6b6e3f; continue;
      case 0x6b6e3f:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 6b6e3f: mov edx, dword ptr [0xde1f54]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b6e45: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 6b6e49: push 0
        R.push(0x0); // 6b6e4b: push 0
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 6b6e4d: mov ecx, dword ptr [edx + 0x856]
        R.push((R.esi >>> 0)); // 6b6e53: push esi
        R.push((R.eax >>> 0)); // 6b6e54: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 6b6e55: call 0x849ce0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b6e5a: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 6b6e5e: push 0
        R.push(0x0); // 6b6e60: push 0
        R.push(0x1); // 6b6e62: push 1
        R.push(0x0); // 6b6e64: push 0
        R.push((R.ecx >>> 0)); // 6b6e66: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 6b6e67: mov edi, eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b6e69: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b6e6e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6e71: test eax, eax
        if (!R.zf) { pc = 0x6b6e8a; continue; } // 6b6e73: jne 0x6b6e8a
        pc = 0x6b6e75; continue;
      case 0x6b6e75:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b6e75: test edi, edi
        if (R.zf) { pc = 0x6b7017; continue; } // 6b6e77: je 0x6b7017
        pc = 0x6b6e7d; continue;
      case 0x6b6e7d:
        R.edx = (R.m.u32(((R.edi + 0xf) | 0) >>> 0)) | 0; // 6b6e7d: mov edx, dword ptr [edi + 0xf]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b6e80: mov eax, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b6e82: cmp edx, eax
        if (!R.zf) { pc = 0x6b7017; continue; } // 6b6e84: jne 0x6b7017
        pc = 0x6b6e8a; continue;
      case 0x6b6e8a:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b6e8a: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b6e8e: mov ax, word ptr [ecx + 3]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1388, 16); // 6b6e92: cmp ax, 0x1388
        if (R.cLE) { pc = 0x6b7017; continue; } // 6b6e96: jle 0x6b7017
        pc = 0x6b6e9c; continue;
      case 0x6b6e9c:
        R.edx = (((R.m.u16(((R.ebx + 0x18e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b6e9c: movsx edx, word ptr [ebx + 0x18e]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b6ea3: movsx eax, ax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6b6ea6: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b6eaa: fild dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b6eae: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b6eb2: fild dword ptr [esp + 0x28]
        R.fpush(R.st[1]); // 6b6eb6: fld st(1)
        R.st[0] = R.st[0] * 1.1; // 6b6eb8: fmul qword ptr [0x9689c0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6b6ebe: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6ec0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b6ec2: test ah, 1
        if (!R.zf) { pc = 0x6b6f0a; continue; } // 6b6ec5: jne 0x6b6f0a
        pc = 0x6b6ec7; continue;
      case 0x6b6ec7:
        R.edx = (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b6ec7: movsx edx, word ptr [ecx + 7]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6b6ecb: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b6ecf: fild dword ptr [esp + 0x28]
        R.fpush(R.st[1]); // 6b6ed3: fld st(1)
        R.st[0] = R.st[0] * 0.9; // 6b6ed5: fmul qword ptr [0x9689d8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6b6edb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6edd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b6edf: test ah, 1
        if (!R.zf) { pc = 0x6b6f0a; continue; } // 6b6ee2: jne 0x6b6f0a
        pc = 0x6b6ee4; continue;
      case 0x6b6ee4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b6ee4: mov eax, dword ptr [esi + 0x61]
        R.edx = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b6ee7: movsx edx, word ptr [eax + 5]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6b6eeb: mov dword ptr [esp + 0x28], edx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b6eef: fild dword ptr [esp + 0x28]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6b6ef3: fxch st(1)
        R.st[0] = R.st[0] * 0.024; // 6b6ef5: fmul qword ptr [0x96a708]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6b6efb: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6efd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b6eff: test ah, 1
        if (R.zf) { pc = 0x6b7017; continue; } // 6b6f02: je 0x6b7017
        pc = 0x6b6f08; continue;
      case 0x6b6f08:
        pc = 0x6b6f0c; continue; // 6b6f08: jmp 0x6b6f0c
      case 0x6b6f0a:
        R.fpop(); // 6b6f0a: fstp st(0)
        pc = 0x6b6f0c; continue;
      case 0x6b6f0c:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x6, 8); // 6b6f0c: cmp byte ptr [ecx], 6
        if (!R.cBE) { pc = 0x6b7017; continue; } // 6b6f0f: ja 0x6b7017
        pc = 0x6b6f15; continue;
      case 0x6b6f15:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6f15: mov cl, byte ptr [esp + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b6f19: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b6f1b: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b6f1d: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 6b6f20: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6b6f22: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b6f25: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b6f27: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b6f2a: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6b6f2d: mov ecx, dword ptr [ebp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b6f30: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6b6f32: lea eax, [ecx + edx*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b6f35: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b6f37: xor ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x120) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6f39: mov dl, byte ptr [eax + 0x120]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6f3f: mov cl, byte ptr [eax + 0x11f]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b6f45: add edx, ecx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b6f47: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x120) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6f49: mov al, byte ptr [ebx + 0x120]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b6f4f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6f51: mov cl, byte ptr [ebx + 0x11f]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b6f57: add eax, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6b6f59: cmp eax, edx
        if (!R.cLE) { pc = 0x6b7017; continue; } // 6b6f5b: jg 0x6b7017
        pc = 0x6b6f61; continue;
      case 0x6b6f61:
        R.push(0xa); // 6b6f61: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b6f63: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6b6f68: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b6f6b: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b6f6e: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b6f72: fild dword ptr [esp + 0x28]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 6b6f76: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6f7a: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b6f7c: test ah, 1
        if (R.zf) { pc = 0x6b7017; continue; } // 6b6f7f: je 0x6b7017
        pc = 0x6b6f85; continue;
      case 0x6b6f85:
        R.push(0xa); // 6b6f85: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b6f87: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b6f8c: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b6f8f: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b6f92: movsx ecx, byte ptr [edx + 0x45]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b6f96: cmp ecx, eax
        if (!R.cL) { pc = 0x6b7017; continue; } // 6b6f98: jge 0x6b7017
        pc = 0x6b6f9a; continue;
      case 0x6b6f9a:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b6f9a: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6b6fa0: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b6fa3: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6fa9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b6fab: test ah, 0x40
        if (!R.zf) { pc = 0x6b6fb8; continue; } // 6b6fae: jne 0x6b6fb8
        pc = 0x6b6fb0; continue;
      case 0x6b6fb0:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6b6fb0: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6b6fb3: fdiv qword ptr [ecx + 0x18]
        pc = 0x6b6fbe; continue; // 6b6fb6: jmp 0x6b6fbe
      case 0x6b6fb8:
        R.fpush(6.8); // 6b6fb8: fld qword ptr [0x968998]
        pc = 0x6b6fbe; continue;
      case 0x6b6fbe:
        R.st[0] = R.st[0] + 0.2; // 6b6fbe: fadd qword ptr [0x968918]
        R.fcom(R.st[0], R.f64(((R.esp + 0x30) | 0))); R.fpop(); // 6b6fc4: fcomp qword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6fc8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b6fca: test ah, 0x41
        if (!R.zf) { pc = 0x6b7017; continue; } // 6b6fcd: jne 0x6b7017
        pc = 0x6b6fcf; continue;
      case 0x6b6fcf:
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6b6fcf: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b6fd2: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6fd8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b6fda: test ah, 0x40
        if (!R.zf) { pc = 0x6b6fe7; continue; } // 6b6fdd: jne 0x6b6fe7
        pc = 0x6b6fdf; continue;
      case 0x6b6fdf:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6b6fdf: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6b6fe2: fdiv qword ptr [ecx + 0x18]
        pc = 0x6b6fed; continue; // 6b6fe5: jmp 0x6b6fed
      case 0x6b6fe7:
        R.fpush(6.8); // 6b6fe7: fld qword ptr [0x968998]
        pc = 0x6b6fed; continue;
      case 0x6b6fed:
        R.st[0] = R.st[0] - 0.2; // 6b6fed: fsub qword ptr [0x968918]
        R.fcom(R.st[0], R.f64(((R.esp + 0x30) | 0))); R.fpop(); // 6b6ff3: fcomp qword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b6ff7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b6ff9: test ah, 1
        if (R.zf) { pc = 0x6b7017; continue; } // 6b6ffc: je 0x6b7017
        pc = 0x6b6ffe; continue;
      case 0x6b6ffe:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b6ffe: mov edx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b7001: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b7005: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x0); // 6b700b: push 0
        R.push((R.edx >>> 0)); // 6b700d: push edx
        R.push(0x11); // 6b700e: push 0x11
        R.push((R.eax >>> 0)); // 6b7010: push eax
        R.push((R.esi >>> 0)); // 6b7011: push esi
        R.call(0x72c1f0, { n: 5, thisEcx: true, calleeClean: true }); // 6b7012: call 0x72c1f0
        pc = 0x6b7017; continue;
      case 0x6b7017:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6b7017: mov edi, dword ptr [ebp + 0xc]
        pc = 0x6b701a; continue;
      case 0x6b701a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6b701a: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b701e: test eax, eax
        if (R.zf) { pc = 0x6b7165; continue; } // 6b7020: je 0x6b7165
        pc = 0x6b7026; continue;
      case 0x6b7026:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b7026: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b702a: test eax, eax
        if (R.zf) { pc = 0x6b7165; continue; } // 6b702c: je 0x6b7165
        pc = 0x6b7032; continue;
      case 0x6b7032:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7032: mov al, byte ptr [edi + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b7035: test al, al
        if (!R.zf) { pc = 0x6b7165; continue; } // 6b7037: jne 0x6b7165
        pc = 0x6b703d; continue;
      case 0x6b703d:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b703d: mov ecx, dword ptr [esi + 0x61]
        R.push(0x1); // 6b7040: push 1
        R.push((R.ecx >>> 0)); // 6b7042: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b7043: mov ecx, dword ptr [esp + 0x20]
        R.call(0x4a31a0, { n: 2, thisEcx: true, calleeClean: true }); // 6b7047: call 0x4a31a0
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b704c: mov edx, dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6b7050: fstp qword ptr [esp + 0x40]
        R.sub(R.m.u8(((R.edx) | 0) >>> 0), 0x9, 8); // 6b7054: cmp byte ptr [edx], 9
        if (R.cf) { pc = 0x6b7165; continue; } // 6b7057: jb 0x6b7165
        pc = 0x6b705d; continue;
      case 0x6b705d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b705d: mov cl, byte ptr [esp + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b7061: xor eax, eax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b7063: test cl, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b7065: sete al
        R.ecx = ((R.eax >>> 0)) | 0; // 6b7068: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 6b706a: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b706d: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b706f: lea ecx, [eax + ecx*2]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6b7072: add eax, edi
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b7074: lea edx, [ecx + ecx*2]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b7077: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4 + 0x120) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7079: mov cl, byte ptr [eax + edx*4 + 0x120]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 6b7080: lea eax, [eax + edx*4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b7083: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7085: mov dl, byte ptr [eax + 0x11f]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b708b: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x120) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b708d: mov al, byte ptr [ebx + 0x120]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6b7093: add ecx, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b7095: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x11f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7097: mov dl, byte ptr [ebx + 0x11f]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b709d: add eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b709f: cmp eax, ecx
        if (R.cL) { pc = 0x6b7165; continue; } // 6b70a1: jl 0x6b7165
        pc = 0x6b70a7; continue;
      case 0x6b70a7:
        R.push(0x5); // 6b70a7: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b70a9: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6b70ae: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b70b1: add esp, 4
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b70b4: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b70b8: fild dword ptr [esp + 0x28]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 6b70bc: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b70c0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b70c2: test ah, 1
        if (R.zf) { pc = 0x6b7165; continue; } // 6b70c5: je 0x6b7165
        pc = 0x6b70cb; continue;
      case 0x6b70cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b70cb: mov al, byte ptr [esp + 0x12]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b70cf: test al, al
        if (!R.zf) { pc = 0x6b7165; continue; } // 6b70d1: jne 0x6b7165
        pc = 0x6b70d7; continue;
      case 0x6b70d7:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b70d7: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6b70dd: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b70e0: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b70e6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b70e8: test ah, 0x40
        if (!R.zf) { pc = 0x6b70f9; continue; } // 6b70eb: jne 0x6b70f9
        pc = 0x6b70ed; continue;
      case 0x6b70ed:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6b70ed: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6b70f0: fdiv qword ptr [ecx + 0x18]
        R.m.wf64(((R.esp + 0x38) | 0) >>> 0, R.st[0]); R.fpop(); // 6b70f3: fstp qword ptr [esp + 0x38]
        pc = 0x6b7109; continue; // 6b70f7: jmp 0x6b7109
      case 0x6b70f9:
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x33333333); // 6b70f9: mov dword ptr [esp + 0x38], 0x33333333
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x401b3333); // 6b7101: mov dword ptr [esp + 0x3c], 0x401b3333
        pc = 0x6b7109; continue;
      case 0x6b7109:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7109: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b710c: mov ecx, dword ptr [esp + 0x18]
        R.push(0x11); // 6b7110: push 0x11
        R.push((R.eax >>> 0)); // 6b7112: push eax
        R.call(0x4a31a0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6b7113: call 0x4a31a0
        R.m.wf64(((R.esp + 0x40) | 0) >>> 0, R.st[0]); R.fpop(); // 6b7118: fstp qword ptr [esp + 0x40]
        R.push(0x9); // 6b711c: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b711e: call 0x90cfc0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6b7123: mov dword ptr [esp + 0x2c], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7127: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b712a: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.1; // 6b712e: fmul qword ptr [0x967880]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x38) | 0)); // 6b7134: fadd qword ptr [esp + 0x38]
        R.st[0] = R.st[0] + 0.5; // 6b7138: fadd qword ptr [0x968968]
        R.fcom(R.st[0], R.f64(((R.esp + 0x40) | 0))); R.fpop(); // 6b713e: fcomp qword ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b7142: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b7144: test ah, 1
        if (R.zf) { pc = 0x6b7165; continue; } // 6b7147: je 0x6b7165
        pc = 0x6b7149; continue;
      case 0x6b7149:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b7149: mov ecx, dword ptr [ebp + 8]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b714c: mov edx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6b7150: push ecx
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 6b7151: mov ecx, dword ptr [0xb6b7c8]
        R.push(0x34); // 6b7157: push 0x34
        R.push((R.edx >>> 0)); // 6b7159: push edx
        R.push((R.esi >>> 0)); // 6b715a: push esi
        R.call(0x744240, { n: 4, thisEcx: true, calleeClean: true }); // 6b715b: call 0x744240
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 6b7160: mov byte ptr [esp + 0x12], 1
        pc = 0x6b7165; continue;
      case 0x6b7165:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b7165: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7169: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + -0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b716c: mov dl, byte ptr [eax - 4]
        R.m.w8(((R.ecx + 0x45) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b716f: mov byte ptr [ecx + 0x45], dl
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7172: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7175: mov dx, word ptr [eax + 3]
        R.m.w16(((R.ecx + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6b7179: mov word ptr [ecx + 0xb], dx
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b717d: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7180: mov dx, word ptr [eax + 5]
        R.m.w16(((R.ecx + 0x9) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6b7184: mov word ptr [ecx + 9], dx
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b7188: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b718b: mov dx, word ptr [eax + 7]
        R.m.w16(((R.ecx + 0xd) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6b718f: mov word ptr [ecx + 0xd], dx
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6b7193: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6b7196: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6b719c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6b719f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b71a2: add edx, eax
        R.ebx = (((R.ecx + R.eax) | 0)) | 0; // 6b71a4: lea ebx, [ecx + eax]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b71a7: mov eax, dword ptr [edi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b71a9: add ecx, eax
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 6b71ab: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 6b71ae: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6b71b1: add edi, eax
        R.eax = (R.m.u32(((R.ecx + R.edi * 4 + 0x53) | 0) >>> 0)) | 0; // 6b71b3: mov eax, dword ptr [ecx + edi*4 + 0x53]
        R.ecx = (R.m.u32(((R.ebx + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 6b71b7: mov ecx, dword ptr [ebx + edx*4 + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b71bb: cmp eax, ecx
        if (!R.zf) { pc = 0x6b7295; continue; } // 6b71bd: jne 0x6b7295
        pc = 0x6b71c3; continue;
      case 0x6b71c3:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b71c3: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + -0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b71c7: mov al, byte ptr [ecx - 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b71ca: test al, al
        if (R.zf) { pc = 0x6b7295; continue; } // 6b71cc: je 0x6b7295
        pc = 0x6b71d2; continue;
      case 0x6b71d2:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b71d2: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b71d5: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6b71db: push 0x40d00000
        R.push(0xb); // 6b71e0: push 0xb
        R.push(0x6); // 6b71e2: push 6
        R.push((R.edx >>> 0)); // 6b71e4: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6b71e5: call 0x7c1e30
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b71ea: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b71f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b71f2: test ah, 0x40
        if (!R.zf) { pc = 0x6b7295; continue; } // 6b71f5: jne 0x6b7295
        pc = 0x6b71fb; continue;
      case 0x6b71fb:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6b71fb: mov ecx, dword ptr [esi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b71fe: test ecx, ecx
        if (R.zf) { pc = 0x6b7295; continue; } // 6b7200: je 0x6b7295
        pc = 0x6b7206; continue;
      case 0x6b7206:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b7206: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 6b720a: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b720d: test eax, eax
        if (R.zf) { pc = 0x6b7295; continue; } // 6b720f: je 0x6b7295
        pc = 0x6b7215; continue;
      case 0x6b7215:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7215: mov dl, byte ptr [ecx + 0x76]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7218: mov bl, byte ptr [eax + 0x76]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6b721b: cmp dl, bl
        if (R.zf) { pc = 0x6b7295; continue; } // 6b721d: je 0x6b7295
        pc = 0x6b721f; continue;
      case 0x6b721f:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b721f: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b7222: test eax, eax
        if (R.zf) { pc = 0x6b7295; continue; } // 6b7224: je 0x6b7295
        pc = 0x6b7226; continue;
      case 0x6b7226:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1676, 16); // 6b7226: cmp word ptr [eax + 0xb], 0x1676
        if (R.cLE) { pc = 0x6b7295; continue; } // 6b722c: jle 0x6b7295
        pc = 0x6b722e; continue;
      case 0x6b722e:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 6b722e: cmp byte ptr [esi + 0x57], 0xa
        if (R.cLE) { pc = 0x6b7295; continue; } // 6b7232: jle 0x6b7295
        pc = 0x6b7234; continue;
      case 0x6b7234:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xf, 8); // 6b7234: cmp byte ptr [esi + 0x59], 0xf
        if (!R.cL) { pc = 0x6b7295; continue; } // 6b7238: jge 0x6b7295
        pc = 0x6b723a; continue;
      case 0x6b723a:
        R.sub(R.m.u8(((R.esi + 0x5c) | 0) >>> 0), 0xa, 8); // 6b723a: cmp byte ptr [esi + 0x5c], 0xa
        if (R.cL) { pc = 0x6b7246; continue; } // 6b723e: jl 0x6b7246
        pc = 0x6b7240; continue;
      case 0x6b7240:
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0xa, 8); // 6b7240: cmp byte ptr [esi + 0x5d], 0xa
        if (!R.cL) { pc = 0x6b7295; continue; } // 6b7244: jge 0x6b7295
        pc = 0x6b7246; continue;
      case 0x6b7246:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b7246: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 6b7248: mov ecx, dword ptr [0x9cf300]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b724e: cmp eax, ecx
        if (!R.zf) { pc = 0x6b7260; continue; } // 6b7250: jne 0x6b7260
        pc = 0x6b7252; continue;
      case 0x6b7252:
        R.push(0x3); // 6b7252: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7254: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7259: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b725c: test eax, eax
        if (R.zf) { pc = 0x6b726e; continue; } // 6b725e: je 0x6b726e
        pc = 0x6b7260; continue;
      case 0x6b7260:
        R.push(0xa); // 6b7260: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b7262: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b7267: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b726a: test eax, eax
        if (!R.zf) { pc = 0x6b7295; continue; } // 6b726c: jne 0x6b7295
        pc = 0x6b726e; continue;
      case 0x6b726e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b726e: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 6b7274: push edi
        R.push((R.esi >>> 0)); // 6b7275: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b7276: call 0x4cf5f0
        R.esi = ((R.eax >>> 0)) | 0; // 6b727b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b727d: test esi, esi
        if (R.zf) { pc = 0x6b7295; continue; } // 6b727f: je 0x6b7295
        pc = 0x6b7281; continue;
      case 0x6b7281:
        R.ecx = ((R.esi >>> 0)) | 0; // 6b7281: mov ecx, esi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b7283: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6b7288: test al, 0x20
        if (!R.zf) { pc = 0x6b7295; continue; } // 6b728a: jne 0x6b7295
        pc = 0x6b728c; continue;
      case 0x6b728c:
        R.push(0x20); // 6b728c: push 0x20
        R.ecx = ((R.esi >>> 0)) | 0; // 6b728e: mov ecx, esi
        R.call(0x867560, { n: 1, thisEcx: true, calleeClean: true }); // 6b7290: call 0x867560
        pc = 0x6b7295; continue;
      case 0x6b7295:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 6b7295: mov edi, dword ptr [ebp + 0xc]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b7298: mov ebx, dword ptr [esp + 0x20]
        pc = 0x6b729c; continue;
      case 0x6b729c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b729c: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b72a0: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.add((R.ecx >>> 0), 0x49, 32)) | 0; // 6b72a4: add ecx, 0x49
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b72a7: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6b72a8: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6b72ac: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x6b6d7f; continue; } // 6b72b0: jne 0x6b6d7f
        pc = 0x6b72b6; continue;
      case 0x6b72b6:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b72b6: mov edi, dword ptr [esp + 0x20]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b72ba: xor ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 6b72bc: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 6b72c0: mov dword ptr [esp + 0x24], ebx
        R.eax = (R.m.u32(((R.edi + 0x184) | 0) >>> 0)) | 0; // 6b72c4: mov eax, dword ptr [edi + 0x184]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6b72ca: cmp eax, -1
        if (R.cLE) { pc = 0x6b7492; continue; } // 6b72cd: jle 0x6b7492
        pc = 0x6b72d3; continue;
      case 0x6b72d3:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b72d3: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b72d6: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b72d9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b72dc: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 6b72e1: lea edx, [eax + edx*2]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 6b72e4: cmp edx, ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6b72e6: mov dword ptr [esp + 0x30], edx
        if (R.zf) { pc = 0x6b733d; continue; } // 6b72ea: je 0x6b733d
        pc = 0x6b72ec; continue;
      case 0x6b72ec:
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6b72ec: mov ecx, dword ptr [edx + 0x69]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6b72ef: cmp ecx, ebx
        if (R.zf) { pc = 0x6b733d; continue; } // 6b72f1: je 0x6b733d
        pc = 0x6b72f3; continue;
      case 0x6b72f3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b72f3: mov ax, word ptr [ecx + 0xa]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x188) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b72f7: mov si, word ptr [edi + 0x188]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6b72fe: sub si, ax
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6b7301: add eax, esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 6b7303: mov dword ptr [esp + 0x24], esi
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7307: mov word ptr [ecx + 0xa], ax
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6b730b: mov eax, dword ptr [edx + 0x69]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + 0x18a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b730e: mov bx, word ptr [edi + 0x18a]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7315: mov cx, word ptr [eax + 8]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.sub(((R.ebx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6b7319: sub bx, cx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6b731c: add ecx, ebx
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b731e: mov word ptr [eax + 8], cx
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6b7322: mov eax, dword ptr [edx + 0x69]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x18c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7325: mov si, word ptr [edi + 0x18c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b732c: mov cx, word ptr [eax + 0xc]
        R.esi = ((R.esi & 0xffff0000) | (((R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6b7330: sub si, cx
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6b7333: add ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 6b7335: mov dword ptr [esp + 0x1c], esi
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b7339: mov word ptr [eax + 0xc], cx
        pc = 0x6b733d; continue;
      case 0x6b733d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b733d: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6b7341: or cl, 0xff
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b7344: mov byte ptr [esp + 0x13], cl
        pc = 0x6b7348; continue;
      case 0x6b7348:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6b7348: cmp cl, 0xff
        if (!R.zf) { pc = 0x6b7355; continue; } // 6b734b: jne 0x6b7355
        pc = 0x6b734d; continue;
      case 0x6b734d:
        R.esi = (R.m.u32(((R.eax + 0xd3) | 0) >>> 0)) | 0; // 6b734d: mov esi, dword ptr [eax + 0xd3]
        pc = 0x6b735f; continue; // 6b7353: jmp 0x6b735f
      case 0x6b7355:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b7355: movsx esi, cl
        R.esi = (R.m.u32(((R.eax + R.esi * 4 + 0x19f) | 0) >>> 0)) | 0; // 6b7358: mov esi, dword ptr [eax + esi*4 + 0x19f]
        pc = 0x6b735f; continue;
      case 0x6b735f:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b735f: test esi, esi
        if (R.zf) { pc = 0x6b7458; continue; } // 6b7361: je 0x6b7458
        pc = 0x6b7367; continue;
      case 0x6b7367:
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6b7367: cmp esi, edx
        if (R.zf) { pc = 0x6b7458; continue; } // 6b7369: je 0x6b7458
        pc = 0x6b736f; continue;
      case 0x6b736f:
        R.edi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b736f: mov edi, dword ptr [esi + 0x69]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b7372: test edi, edi
        if (R.zf) { pc = 0x6b7458; continue; } // 6b7374: je 0x6b7458
        pc = 0x6b737a; continue;
      case 0x6b737a:
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b737a: movsx ecx, word ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6b737f: mov dword ptr [esp + 0x28], ecx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b7383: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.25; // 6b7387: fmul qword ptr [0x9689e0]
        R.ftol(); // 6b738d: call 0x945640
        R.m.w16(((R.edi + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xa) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6b7392: add word ptr [edi + 0xa], ax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b7396: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7399: mov cx, word ptr [eax + 0xa]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6b739d: cmp cx, 1
        if (!R.cL) { pc = 0x6b73aa; continue; } // 6b73a1: jge 0x6b73aa
        pc = 0x6b73a3; continue;
      case 0x6b73a3:
        R.ecx = (0x1) | 0; // 6b73a3: mov ecx, 1
        pc = 0x6b73bb; continue; // 6b73a8: jmp 0x6b73bb
      case 0x6b73aa:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 6b73aa: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6b73b8; continue; } // 6b73af: jle 0x6b73b8
        pc = 0x6b73b1; continue;
      case 0x6b73b1:
        R.ecx = (0x2710) | 0; // 6b73b1: mov ecx, 0x2710
        pc = 0x6b73bb; continue; // 6b73b6: jmp 0x6b73bb
      case 0x6b73b8:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b73b8: movsx ecx, cx
        pc = 0x6b73bb; continue;
      case 0x6b73bb:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b73bb: movsx edx, bx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6b73be: mov dword ptr [esp + 0x28], edx
        R.m.w16(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b73c2: mov word ptr [eax + 0xa], cx
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b73c6: fild dword ptr [esp + 0x28]
        R.edi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b73ca: mov edi, dword ptr [esi + 0x69]
        R.st[0] = R.st[0] * 0.25; // 6b73cd: fmul qword ptr [0x9689e0]
        R.ftol(); // 6b73d3: call 0x945640
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0x8) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6b73d8: add word ptr [edi + 8], ax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b73dc: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b73df: mov cx, word ptr [eax + 8]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6b73e3: cmp cx, 1
        if (!R.cL) { pc = 0x6b73f0; continue; } // 6b73e7: jge 0x6b73f0
        pc = 0x6b73e9; continue;
      case 0x6b73e9:
        R.ecx = (0x1) | 0; // 6b73e9: mov ecx, 1
        pc = 0x6b7401; continue; // 6b73ee: jmp 0x6b7401
      case 0x6b73f0:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 6b73f0: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6b73fe; continue; } // 6b73f5: jle 0x6b73fe
        pc = 0x6b73f7; continue;
      case 0x6b73f7:
        R.ecx = (0x2710) | 0; // 6b73f7: mov ecx, 0x2710
        pc = 0x6b7401; continue; // 6b73fc: jmp 0x6b7401
      case 0x6b73fe:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b73fe: movsx ecx, cx
        pc = 0x6b7401; continue;
      case 0x6b7401:
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b7401: mov word ptr [eax + 8], cx
        R.edi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b7405: mov edi, dword ptr [esi + 0x69]
        R.eax = (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b7408: movsx eax, word ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6b740d: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 6b7411: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.25; // 6b7415: fmul qword ptr [0x9689e0]
        R.ftol(); // 6b741b: call 0x945640
        R.m.w16(((R.edi + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.edi + 0xc) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6b7420: add word ptr [edi + 0xc], ax
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6b7424: mov esi, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7427: mov ax, word ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6b742b: cmp ax, 1
        if (!R.cL) { pc = 0x6b7438; continue; } // 6b742f: jge 0x6b7438
        pc = 0x6b7431; continue;
      case 0x6b7431:
        R.eax = (0x1) | 0; // 6b7431: mov eax, 1
        pc = 0x6b7448; continue; // 6b7436: jmp 0x6b7448
      case 0x6b7438:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 6b7438: cmp ax, 0x2710
        if (R.cLE) { pc = 0x6b7445; continue; } // 6b743c: jle 0x6b7445
        pc = 0x6b743e; continue;
      case 0x6b743e:
        R.eax = (0x2710) | 0; // 6b743e: mov eax, 0x2710
        pc = 0x6b7448; continue; // 6b7443: jmp 0x6b7448
      case 0x6b7445:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b7445: movsx eax, ax
        pc = 0x6b7448; continue;
      case 0x6b7448:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6b7448: mov edx, dword ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b744c: mov cl, byte ptr [esp + 0x13]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7450: mov word ptr [esi + 0xc], ax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b7454: mov eax, dword ptr [esp + 0x14]
        pc = 0x6b7458; continue;
      case 0x6b7458:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b7458: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 6b745a: cmp cl, 5
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b745d: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x6b7348; continue; } // 6b7461: jl 0x6b7348
        pc = 0x6b7467; continue;
      case 0x6b7467:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b7467: mov edi, dword ptr [esp + 0x20]
        pc = 0x6b746b; continue;
      case 0x6b746b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x18e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b746b: mov cx, word ptr [edi + 0x18e]
        R.m.w16(((R.eax + 0x80) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b7472: mov word ptr [eax + 0x80], cx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7479: mov al, byte ptr [esp + 0x11]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b747d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b747f: cmp al, 2
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b7481: mov byte ptr [esp + 0x11], al
        if (R.cL) { pc = 0x6b6d2b; continue; } // 6b7485: jl 0x6b6d2b
        pc = 0x6b748b; continue;
      case 0x6b748b:
        R.edi = (R.pop()) | 0; // 6b748b: pop edi
        R.esi = (R.pop()) | 0; // 6b748c: pop esi
        R.ebx = (R.pop()) | 0; // 6b748d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6b748e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6b7490: pop ebp
        return R.ret(0); // 6b7491: ret 
      case 0x6b7492:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b7492: mov eax, dword ptr [esp + 0x14]
        pc = 0x6b746b; continue; // 6b7496: jmp 0x6b746b
      default: throw new Error(`f_6b6cc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
