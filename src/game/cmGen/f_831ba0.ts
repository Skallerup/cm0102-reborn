// 0x831ba0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40aae0=2tc, 40cbe0=2tc, 410650=2tc, 549f70=4tc, 5e8290=6, 6699d0=1, 66f4e0=0, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_831ba0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x831ba0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x831ba0:
        R.eax = (0) | 0; // 831ba0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 831ba6: push -1
        R.push(0x961a2a); // 831ba8: push 0x961a2a
        R.push((R.eax >>> 0)); // 831bad: push eax
        /* fs */ // 831bae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 831bb5: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 831bbb: push ebx
        R.push((R.ebp >>> 0)); // 831bbc: push ebp
        R.push((R.esi >>> 0)); // 831bbd: push esi
        R.esi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 831bbe: mov esi, dword ptr [esp + 0x42c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 831bc5: xor ebp, ebp
        R.push((R.edi >>> 0)); // 831bc7: push edi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 831bc8: cmp esi, ebp
        if (!R.zf) { pc = 0x831c2f; continue; } // 831bca: jne 0x831c2f
        pc = 0x831bcc; continue;
      case 0x831bcc:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 831bcc: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 831bd0: lea ecx, [esp + 0x220]
        R.push((R.eax >>> 0)); // 831bd7: push eax
        R.push((R.ecx >>> 0)); // 831bd8: push ecx
        R.push((R.ebp >>> 0)); // 831bd9: push ebp
        R.push((R.ebp >>> 0)); // 831bda: push ebp
        R.push(0xa801dc); // 831bdb: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831be0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831be5: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 831be8: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 831bec: lea eax, [esp + 0x220]
        R.push(0x308d); // 831bf3: push 0x308d
        R.push((R.edx >>> 0)); // 831bf8: push edx
        R.push((R.eax >>> 0)); // 831bf9: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831bfa: call 0x90d130
        R.push((R.eax >>> 0)); // 831bff: push eax
        R.push(0x9870e8); // 831c00: push 0x9870e8
        R.push(0xae24d0); // 831c05: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 831c0a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 831c0f: push ebp
        R.push(0xae24d0); // 831c10: push 0xae24d0
        R.push(0x9870e0); // 831c15: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 831c1a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 831c1f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 831c22: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831c28: xor eax, eax
        pc = 0x831e8e; continue; // 831c2a: jmp 0x831e8e
      case 0x831c2f:
        R.ebx = (0x1) | 0; // 831c2f: mov ebx, 1
        R.eax = (0x5) | 0; // 831c34: mov eax, 5
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831c39: mov word ptr [esi + 0x32], bx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831c3d: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831c44: mov word ptr [esi + 0x35], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 831c48: mov cl, 6
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 831c4a: mov byte ptr [esi + 0x34], cl
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831c4d: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831c51: mov word ptr [esi + 0x41], bx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831c55: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831c5c: mov word ptr [esi + 0x46], ax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 831c60: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 831c63: push eax
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831c64: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 831c68: mov byte ptr [esi + 0x43], cl
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 831c6b: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831c70: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 831c73: test eax, eax
        if (R.zf) { pc = 0x831e5b; continue; } // 831c75: je 0x831e5b
        pc = 0x831c7b; continue;
      case 0x831c7b:
        R.push((R.ebx >>> 0)); // 831c7b: push ebx
        R.push(0xc); // 831c7c: push 0xc
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x3); // 831c7e: mov dword ptr [esi + 0xc], 3
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 831c85: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831c8a: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831c8d: cmp eax, ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831c8f: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x831d29; continue; } // 831c92: jne 0x831d29
        pc = 0x831c98; continue;
      case 0x831c98:
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 831c98: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x320) | 0)) | 0; // 831c9f: lea edx, [esp + 0x320]
        R.push((R.ecx >>> 0)); // 831ca6: push ecx
        R.push((R.edx >>> 0)); // 831ca7: push edx
        R.push((R.ebp >>> 0)); // 831ca8: push ebp
        R.push((R.ebp >>> 0)); // 831ca9: push ebp
        R.push(0xa801dc); // 831caa: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831caf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831cb4: add esp, 0x14
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 831cb7: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 831cbe: lea ecx, [esp + 0x320]
        R.push(0xa81e68); // 831cc5: push 0xa81e68
        R.push(0x30ad); // 831cca: push 0x30ad
        R.push((R.eax >>> 0)); // 831ccf: push eax
        R.push((R.ecx >>> 0)); // 831cd0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831cd1: call 0x90d130
        R.push((R.eax >>> 0)); // 831cd6: push eax
        R.push(0x9a8120); // 831cd7: push 0x9a8120
        R.push(0xae24d0); // 831cdc: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 831ce1: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 831ce6: add esp, 0x1c
        R.push(0x9a8108); // 831ce9: push 0x9a8108
        R.push(0xae28bc); // 831cee: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 831cf3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831cf8: add esp, 8
        R.push(0xae24d0); // 831cfb: push 0xae24d0
        R.push(0x9a7ff8); // 831d00: push 0x9a7ff8
        R.push(0xae26c4); // 831d05: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 831d0a: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 831d0f: push ebp
        R.push(0xae26c4); // 831d10: push 0xae26c4
        R.push(0xae28bc); // 831d15: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 831d1a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 831d1f: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831d22: xor eax, eax
        pc = 0x831e8e; continue; // 831d24: jmp 0x831e8e
      case 0x831d29:
        R.push(0xba); // 831d29: push 0xba
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831d2e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831d33: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831d36: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831d3a: cmp eax, ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 831d3c: mov dword ptr [esp + 0x428], ebp
        if (R.zf) { pc = 0x831d79; continue; } // 831d43: je 0x831d79
        pc = 0x831d45; continue;
      case 0x831d45:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831d45: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831d4c: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((0x9cf64c) | 0) >>> 0)) | 0; // 831d51: mov edx, dword ptr [0x9cf64c]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 831d57: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 831d5a: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831d5d: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831d63: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831d66: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831d68: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 831d6c: add ecx, edi
        R.push((R.ecx >>> 0)); // 831d6e: push ecx
        R.push((R.edx >>> 0)); // 831d6f: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831d70: mov ecx, eax
        R.call(0x40aae0, { n: 2, thisEcx: true, calleeClean: true }); // 831d72: call 0x40aae0
        pc = 0x831d7b; continue; // 831d77: jmp 0x831d7b
      case 0x831d79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831d79: xor eax, eax
        pc = 0x831d7b; continue;
      case 0x831d7b:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831d7b: mov ecx, dword ptr [esi + 0x10]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 831d7e: or edi, 0xffffffff
        R.push(0xba); // 831d81: push 0xba
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 831d86: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 831d8d: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831d8f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831d94: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831d97: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831d9b: cmp eax, ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 831d9d: mov dword ptr [esp + 0x428], ebx
        if (R.zf) { pc = 0x831dda; continue; } // 831da4: je 0x831dda
        pc = 0x831da6; continue;
      case 0x831da6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831da6: mov dx, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((0x9cf650) | 0) >>> 0)) | 0; // 831dad: mov ecx, dword ptr [0x9cf650]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831db3: mov word ptr [esp + 0x10], dx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 831db8: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 831dbb: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 831dbe: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 831dc1: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831dc3: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 831dc9: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831dcb: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 831dcf: push edx
        R.push((R.ecx >>> 0)); // 831dd0: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 831dd1: mov ecx, eax
        R.call(0x40cbe0, { n: 2, thisEcx: true, calleeClean: true }); // 831dd3: call 0x40cbe0
        pc = 0x831ddc; continue; // 831dd8: jmp 0x831ddc
      case 0x831dda:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831dda: xor eax, eax
        pc = 0x831ddc; continue;
      case 0x831ddc:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831ddc: mov edx, dword ptr [esi + 0x10]
        R.push(0xb2); // 831ddf: push 0xb2
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.edi >>> 0)); // 831de4: mov dword ptr [esp + 0x42c], edi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 831deb: mov dword ptr [edx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831dee: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831df3: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831df6: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831dfa: cmp eax, ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x2); // 831dfc: mov dword ptr [esp + 0x428], 2
        if (R.zf) { pc = 0x831e4a; continue; } // 831e07: je 0x831e4a
        pc = 0x831e09; continue;
      case 0x831e09:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831e09: mov cx, word ptr [0xae2c92]
        R.edx = (R.m.u32(((0x9cf7d0) | 0) >>> 0)) | 0; // 831e10: mov edx, dword ptr [0x9cf7d0]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831e16: mov word ptr [esp + 0x10], cx
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 831e1b: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 831e1e: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831e21: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831e24: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831e26: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831e2c: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831e2e: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 831e32: push ecx
        R.push((R.edx >>> 0)); // 831e33: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831e34: mov ecx, eax
        R.call(0x410650, { n: 2, thisEcx: true, calleeClean: true }); // 831e36: call 0x410650
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831e3b: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 831e3e: mov dword ptr [esp + 0x428], edi
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 831e45: mov dword ptr [ecx + 8], eax
        pc = 0x831e64; continue; // 831e48: jmp 0x831e64
      case 0x831e4a:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831e4a: mov ecx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831e4d: xor eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 831e4f: mov dword ptr [esp + 0x428], edi
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 831e56: mov dword ptr [ecx + 8], eax
        pc = 0x831e64; continue; // 831e59: jmp 0x831e64
      case 0x831e5b:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 831e5b: mov dword ptr [esi + 0xc], ebp
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 831e5e: mov dword ptr [esi + 0x10], ebp
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 831e61: or edi, 0xffffffff
        pc = 0x831e64; continue;
      case 0x831e64:
        R.push((R.edi >>> 0)); // 831e64: push edi
        R.push(0x7d1); // 831e65: push 0x7d1
        R.push(0x7); // 831e6a: push 7
        R.push(0x1c); // 831e6c: push 0x1c
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 831e6e: lea ecx, [esp + 0x28]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 831e72: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831e77: mov dx, word ptr [esp + 0x18]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 831e7c: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831e82: mov word ptr [esi + 0x15], dx
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 831e86: mov byte ptr [esi + 0x1d], bl
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.ebp >>> 0)); // 831e89: mov dword ptr [esi + 0x26], ebp
        R.eax = ((R.ebx >>> 0)) | 0; // 831e8c: mov eax, ebx
        pc = 0x831e8e; continue;
      case 0x831e8e:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 831e8e: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 831e95: pop edi
        R.esi = (R.pop()) | 0; // 831e96: pop esi
        R.ebp = (R.pop()) | 0; // 831e97: pop ebp
        R.ebx = (R.pop()) | 0; // 831e98: pop ebx
        /* fs */ // 831e99: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 831ea0: add esp, 0x41c
        return R.ret(0); // 831ea6: ret 
      default: throw new Error(`f_831ba0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
