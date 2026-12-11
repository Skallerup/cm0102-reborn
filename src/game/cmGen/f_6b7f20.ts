// 0x6b7f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 53b900=1, 547810=2, 547d60=2, 5481a0=1t, 549ef0=2tc, 54ae10=3tc, 54cdb0=2tc, 5c6710=1tc, 5e8290=9, 68d020=0t, 68d0d0=2tc, 6bbb60=1tc, 6bbf60=0t, 6d47e0=6, 6d5bf0=1tc, 6db500=9tc, 6e9470=2tc, 717400=0t, 717450=0t, 7c1e30=4tcf, 85cba0=2tc, 8676f0=0t, 897590=3tc, 90d130=0, 923010=2tc, 923630=1tc, 923970=2c, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b7f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b7f20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b7f20:
        R.push((R.ebp >>> 0)); // 6b7f20: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 6b7f21: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 6b7f23: and esp, 0xfffffff8
        R.push(0xffffffff); // 6b7f26: push -1
        R.push(0x95d352); // 6b7f28: push 0x95d352
        R.eax = (0) | 0; // 6b7f2d: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6b7f33: push eax
        /* fs */ // 6b7f34: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x314, 32)) | 0; // 6b7f3b: sub esp, 0x314
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b7f41: mov edx, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 6b7f44: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 6b7f45: mov ebx, ecx
        R.push((R.esi >>> 0)); // 6b7f47: push esi
        R.push((R.edi >>> 0)); // 6b7f48: push edi
        R.ecx = (0x7d0) | 0; // 6b7f49: mov ecx, 0x7d0
        R.m.w32(((R.ebx + 0x4792) | 0) >>> 0, (R.edx >>> 0)); // 6b7f4e: mov dword ptr [ebx + 0x4792], edx
        R.m.w8(((R.ebx + 0x8eb3) | 0) >>> 0, 0x0); // 6b7f54: mov byte ptr [ebx + 0x8eb3], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b7f5b: xor eax, eax
        R.edi = (((R.ebx + 0x21e) | 0)) | 0; // 6b7f5d: lea edi, [ebx + 0x21e]
        R.m.w8(((R.ebx + 0x8eb4) | 0) >>> 0, 0x0); // 6b7f63: mov byte ptr [ebx + 0x8eb4], 0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6b7f6a: xor esi, esi
        R.str('rep stosd'); // 6b7f6c: rep stosd dword ptr es:[edi], eax
        R.m.w8(((R.ebx + 0x8ea5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b7f6e: mov byte ptr [ebx + 0x8ea5], al
        R.m.w8(((R.ebx + 0x1a3) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b7f74: mov byte ptr [ebx + 0x1a3], al
        R.m.w8(((R.ebx + 0x1cc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b7f7a: mov byte ptr [ebx + 0x1cc], al
        R.m.w8(((R.ebx + 0x1cb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b7f80: mov byte ptr [ebx + 0x1cb], al
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b7f86: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b7f8c: mov ecx, dword ptr [eax + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7f8f: mov ax, word ptr [ecx + 0x80]
        R.m.w16(((R.ebx + 0x1d6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7f96: mov word ptr [ebx + 0x1d6], ax
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b7f9d: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b7fa3: mov eax, dword ptr [ecx + 0x20]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7fa6: mov cx, word ptr [eax + 0x80]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6b7fad: or eax, 0xffffffff
        R.m.w16(((R.ebx + 0x1d8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b7fb0: mov word ptr [ebx + 0x1d8], cx
        R.m.w8(((R.ebx + 0xaf) | 0) >>> 0, 0x0); // 6b7fb7: mov byte ptr [ebx + 0xaf], 0
        R.m.w8(((R.ebx + 0xb0) | 0) >>> 0, 0x0); // 6b7fbe: mov byte ptr [ebx + 0xb0], 0
        R.m.w32(((R.ebx + 0xf596) | 0) >>> 0, (R.esi >>> 0)); // 6b7fc5: mov dword ptr [ebx + 0xf596], esi
        R.m.w32(((R.ebx + 0xf59a) | 0) >>> 0, (R.esi >>> 0)); // 6b7fcb: mov dword ptr [ebx + 0xf59a], esi
        R.m.w16(((R.ebx + 0x8d4c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7fd1: mov word ptr [ebx + 0x8d4c], ax
        R.m.w8(((R.ebx + 0x8d4e) | 0) >>> 0, 0x0); // 6b7fd8: mov byte ptr [ebx + 0x8d4e], 0
        R.m.w16(((R.ebx + 0x8d4a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b7fdf: mov word ptr [ebx + 0x8d4a], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b7fe6: mov al, byte ptr [edx + 0x4d]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6b7fe9: and al, 0xf
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6b7feb: cmp al, 9
        if (R.cBE) { pc = 0x6b8006; continue; } // 6b7fed: jbe 0x6b8006
        pc = 0x6b7fef; continue;
      case 0x6b7fef:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b7fef: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b7ff5: mov cx, word ptr [eax + 0x4d]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfff9, 32)) | 0; // 6b7ff9: and ecx, 0xfff9
        R.ecx = (R.logic((R.ecx >>> 0) | 0x9, 32)) | 0; // 6b7fff: or ecx, 9
        R.m.w16(((R.eax + 0x4d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b8002: mov word ptr [eax + 0x4d], cx
        pc = 0x6b8006; continue;
      case 0x6b8006:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8006: mov dl, byte ptr [edx + 0x4d]
        R.edx = (R.logic((R.edx >>> 0) & 0xf0, 32)) | 0; // 6b8009: and edx, 0xf0
        R.sub((R.edx >>> 0), 0x90, 32); // 6b800f: cmp edx, 0x90
        if (R.cBE) { pc = 0x6b802e; continue; } // 6b8015: jbe 0x6b802e
        pc = 0x6b8017; continue;
      case 0x6b8017:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8017: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b801d: mov cx, word ptr [eax + 0x4d]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff9f, 32)) | 0; // 6b8021: and ecx, 0xff9f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x90, 8)) & 0xff) << 0)) | 0; // 6b8027: or cl, 0x90
        R.m.w16(((R.eax + 0x4d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b802a: mov word ptr [eax + 0x4d], cx
        pc = 0x6b802e; continue;
      case 0x6b802e:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b802e: mov edx, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b8034: mov ecx, dword ptr [0xde2f74]
        R.edi = (((R.ebx + 0x4756) | 0)) | 0; // 6b803a: lea edi, [ebx + 0x4756]
        R.push((R.edx >>> 0)); // 6b8040: push edx
        R.push((R.edi >>> 0)); // 6b8041: push edi
        R.call(0x923010, { n: 2, thisEcx: true, calleeClean: true }); // 6b8042: call 0x923010
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8047: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b804d: mov ecx, dword ptr [0xde2f74]
        R.push((R.eax >>> 0)); // 6b8053: push eax
        R.push((R.edi >>> 0)); // 6b8054: push edi
        R.call(0x923970, { n: 2, thisEcx: false, calleeClean: true }); // 6b8055: call 0x923970
        R.m.w8(((R.ebx + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b805a: mov byte ptr [ebx + 1], al
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b805d: mov ecx, dword ptr [ebx + 0x4792]
        R.push((R.ecx >>> 0)); // 6b8063: push ecx
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b8064: mov ecx, dword ptr [0xde2f74]
        R.call(0x923630, { n: 1, thisEcx: true, calleeClean: true }); // 6b806a: call 0x923630
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b806f: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 6b8075: and al, 3
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6b8077: movsx dx, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b807b: mov ax, word ptr [ecx + 0x4d]
        R.edx = (R.shl((R.edx >>> 0), 0xc, 32)) | 0; // 6b807f: shl edx, 0xc
        R.eax = (R.logic((R.eax >>> 0) & 0xcfff, 32)) | 0; // 6b8082: and eax, 0xcfff
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 6b8087: or edx, eax
        R.m.w16(((R.ecx + 0x4d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6b8089: mov word ptr [ecx + 0x4d], dx
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b808d: mov ecx, dword ptr [ebx + 0x4792]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b8093: mov ax, word ptr [ecx + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 6b8097: test ah, 0x20
        if (R.zf) { pc = 0x6b80e7; continue; } // 6b809a: je 0x6b80e7
        pc = 0x6b809c; continue;
      case 0x6b809c:
        R.push(0x2); // 6b809c: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b809e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b80a3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b80a6: test eax, eax
        if (R.zf) { pc = 0x6b80b8; continue; } // 6b80a8: je 0x6b80b8
        pc = 0x6b80aa; continue;
      case 0x6b80aa:
        R.push(0x19); // 6b80aa: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b80ac: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b80b1: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xf, 8)) & 0xff) << 0)) | 0; // 6b80b4: add al, 0xf
        pc = 0x6b80c4; continue; // 6b80b6: jmp 0x6b80c4
      case 0x6b80b8:
        R.push(0x1e); // 6b80b8: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b80ba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b80bf: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 6b80c2: add al, 0x32
        pc = 0x6b80c4; continue;
      case 0x6b80c4:
        R.m.w8(((R.ebx + 0xf638) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b80c4: mov byte ptr [ebx + 0xf638], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b80ca: mov al, byte ptr [ebx + 1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b80cd: test al, al
        if (R.zf) { pc = 0x6b80d9; continue; } // 6b80cf: je 0x6b80d9
        pc = 0x6b80d1; continue;
      case 0x6b80d1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b80d1: cmp al, 2
        if (R.zf) { pc = 0x6b80d9; continue; } // 6b80d3: je 0x6b80d9
        pc = 0x6b80d5; continue;
      case 0x6b80d5:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6b80d5: cmp al, 4
        if (!R.zf) { pc = 0x6b80f7; continue; } // 6b80d7: jne 0x6b80f7
        pc = 0x6b80d9; continue;
      case 0x6b80d9:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b80d9: mov eax, dword ptr [ebx + 0x4792]
        R.m.w16(((R.eax + 0x4d) | 0) >>> 0, R.logic(R.m.u16(((R.eax + 0x4d) | 0) >>> 0) & 0xcfff, 16)); // 6b80df: and word ptr [eax + 0x4d], 0xcfff
        pc = 0x6b80f0; continue; // 6b80e5: jmp 0x6b80f0
      case 0x6b80e7:
        R.eax = (R.logic((R.eax >>> 0) & 0xcfff, 32)) | 0; // 6b80e7: and eax, 0xcfff
        R.m.w16(((R.ecx + 0x4d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b80ec: mov word ptr [ecx + 0x4d], ax
        pc = 0x6b80f0; continue;
      case 0x6b80f0:
        R.m.w8(((R.ebx + 0xf638) | 0) >>> 0, 0xff); // 6b80f0: mov byte ptr [ebx + 0xf638], 0xff
        pc = 0x6b80f7; continue;
      case 0x6b80f7:
        R.ecx = (((R.ebx + 0x97cd) | 0)) | 0; // 6b80f7: lea ecx, [ebx + 0x97cd]
        R.edx = (((R.ebx + 0xb9f8) | 0)) | 0; // 6b80fd: lea edx, [ebx + 0xb9f8]
        R.m.w32(((R.ebx + 0xf56e) | 0) >>> 0, (R.ecx >>> 0)); // 6b8103: mov dword ptr [ebx + 0xf56e], ecx
        R.eax = (((R.ebx + 0x930f) | 0)) | 0; // 6b8109: lea eax, [ebx + 0x930f]
        R.m.w32(((R.ebx + 0xf572) | 0) >>> 0, (R.edx >>> 0)); // 6b810f: mov dword ptr [ebx + 0xf572], edx
        R.ecx = (((R.ebx + 0xabf2) | 0)) | 0; // 6b8115: lea ecx, [ebx + 0xabf2]
        R.m.w32(((R.ebx + 0x8ebc) | 0) >>> 0, (R.eax >>> 0)); // 6b811b: mov dword ptr [ebx + 0x8ebc], eax
        R.edx = (((R.ebx + 0x9330) | 0)) | 0; // 6b8121: lea edx, [ebx + 0x9330]
        R.m.w32(((R.ebx + 0x8ec0) | 0) >>> 0, (R.ecx >>> 0)); // 6b8127: mov dword ptr [ebx + 0x8ec0], ecx
        R.eax = (((R.ebx + 0xac13) | 0)) | 0; // 6b812d: lea eax, [ebx + 0xac13]
        R.m.w32(((R.ebx + 0x8ec4) | 0) >>> 0, (R.edx >>> 0)); // 6b8133: mov dword ptr [ebx + 0x8ec4], edx
        R.m.w32(((R.ebx + 0x8ec8) | 0) >>> 0, (R.eax >>> 0)); // 6b8139: mov dword ptr [ebx + 0x8ec8], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xa15854) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b813f: mov al, byte ptr [0xa15854]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8144: test al, al
        if (R.zf) { pc = 0x6b8285; continue; } // 6b8146: je 0x6b8285
        pc = 0x6b814c; continue;
      case 0x6b814c:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 6b814c: mov eax, dword ptr [esp + 0x50]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xfffffff8); // 6b8150: mov dword ptr [esp + 0x14], 0xfffffff8
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b8158: mov ecx, dword ptr [esp + 0x14]
        pc = 0x6b815c; continue;
      case 0x6b815c:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b815c: lea edx, [ecx + ecx*2]
        R.edi = (0xfffffff5) | 0; // 6b815f: mov edi, 0xfffffff5
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 6b8164: shl edx, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6b8167: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6b816b: mov dword ptr [esp + 0x20], edx
        pc = 0x6b816f; continue;
      case 0x6b816f:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b816f: cmp ecx, esi
        if (!R.zf) { pc = 0x6b8199; continue; } // 6b8171: jne 0x6b8199
        pc = 0x6b8173; continue;
      case 0x6b8173:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b8173: cmp edi, esi
        if (R.cLE) { pc = 0x6b817e; continue; } // 6b8175: jle 0x6b817e
        pc = 0x6b8177; continue;
      case 0x6b8177:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8177: xor eax, eax
        pc = 0x6b8254; continue; // 6b8179: jmp 0x6b8254
      case 0x6b817e:
        if (!R.cL) { pc = 0x6b818a; continue; } // 6b817e: jge 0x6b818a
        pc = 0x6b8180; continue;
      case 0x6b8180:
        R.eax = (0xb4) | 0; // 6b8180: mov eax, 0xb4
        pc = 0x6b8254; continue; // 6b8185: jmp 0x6b8254
      case 0x6b818a:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b818a: cmp edi, esi
        if (!R.zf) { pc = 0x6b8240; continue; } // 6b818c: jne 0x6b8240
        pc = 0x6b8192; continue;
      case 0x6b8192:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8192: xor eax, eax
        pc = 0x6b8254; continue; // 6b8194: jmp 0x6b8254
      case 0x6b8199:
        if (R.cLE) { pc = 0x6b81a9; continue; } // 6b8199: jle 0x6b81a9
        pc = 0x6b819b; continue;
      case 0x6b819b:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b819b: cmp edi, esi
        if (!R.zf) { pc = 0x6b81a9; continue; } // 6b819d: jne 0x6b81a9
        pc = 0x6b819f; continue;
      case 0x6b819f:
        R.eax = (0x5a) | 0; // 6b819f: mov eax, 0x5a
        pc = 0x6b8254; continue; // 6b81a4: jmp 0x6b8254
      case 0x6b81a9:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b81a9: cmp ecx, esi
        if (!R.cL) { pc = 0x6b81bd; continue; } // 6b81ab: jge 0x6b81bd
        pc = 0x6b81ad; continue;
      case 0x6b81ad:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b81ad: cmp edi, esi
        if (!R.zf) { pc = 0x6b81bb; continue; } // 6b81af: jne 0x6b81bb
        pc = 0x6b81b1; continue;
      case 0x6b81b1:
        R.eax = (0x10e) | 0; // 6b81b1: mov eax, 0x10e
        pc = 0x6b8254; continue; // 6b81b6: jmp 0x6b8254
      case 0x6b81bb:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b81bb: cmp ecx, esi
        pc = 0x6b81bd; continue;
      case 0x6b81bd:
        if (R.cLE) { pc = 0x6b81f9; continue; } // 6b81bd: jle 0x6b81f9
        pc = 0x6b81bf; continue;
      case 0x6b81bf:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b81bf: cmp edi, esi
        if (R.cLE) { pc = 0x6b81d9; continue; } // 6b81c1: jle 0x6b81d9
        pc = 0x6b81c3; continue;
      case 0x6b81c3:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6b81c3: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6b81c7: fidiv dword ptr [esp + 0x18]
        R.st[0] = Math.abs(R.st[0]); // 6b81cb: fabs 
        R.fpush(1); // 6b81cd: fld1 
        R.st[1] = Math.atan2(R.st[1], R.st[0]); R.fpop(); // 6b81cf: fpatan 
        R.st[0] = R.st[0] * 57.29577951471995; // 6b81d1: fmul qword ptr [0x96d2b8]
        pc = 0x6b8237; continue; // 6b81d7: jmp 0x6b8237
      case 0x6b81d9:
        if (!R.cL) { pc = 0x6b81f7; continue; } // 6b81d9: jge 0x6b81f7
        pc = 0x6b81db; continue;
      case 0x6b81db:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6b81db: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6b81df: fidiv dword ptr [esp + 0x14]
        R.st[0] = Math.abs(R.st[0]); // 6b81e3: fabs 
        R.fpush(1); // 6b81e5: fld1 
        R.st[1] = Math.atan2(R.st[1], R.st[0]); R.fpop(); // 6b81e7: fpatan 
        R.st[0] = R.st[0] * 57.29577951471995; // 6b81e9: fmul qword ptr [0x96d2b8]
        R.st[0] = R.st[0] + 90.0; // 6b81ef: fadd qword ptr [0x96d2b0]
        pc = 0x6b8237; continue; // 6b81f5: jmp 0x6b8237
      case 0x6b81f7:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 6b81f7: cmp ecx, esi
        pc = 0x6b81f9; continue;
      case 0x6b81f9:
        if (!R.cL) { pc = 0x6b8240; continue; } // 6b81f9: jge 0x6b8240
        pc = 0x6b81fb; continue;
      case 0x6b81fb:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 6b81fb: cmp edi, esi
        if (!R.cL) { pc = 0x6b821b; continue; } // 6b81fd: jge 0x6b821b
        pc = 0x6b81ff; continue;
      case 0x6b81ff:
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6b81ff: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 6b8203: fidiv dword ptr [esp + 0x18]
        R.st[0] = Math.abs(R.st[0]); // 6b8207: fabs 
        R.fpush(1); // 6b8209: fld1 
        R.st[1] = Math.atan2(R.st[1], R.st[0]); R.fpop(); // 6b820b: fpatan 
        R.st[0] = R.st[0] * 57.29577951471995; // 6b820d: fmul qword ptr [0x96d2b8]
        R.st[0] = R.st[0] + 180.0; // 6b8213: fadd qword ptr [0x96d2a8]
        pc = 0x6b8237; continue; // 6b8219: jmp 0x6b8237
      case 0x6b821b:
        if (R.cLE) { pc = 0x6b8240; continue; } // 6b821b: jle 0x6b8240
        pc = 0x6b821d; continue;
      case 0x6b821d:
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6b821d: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6b8221: fidiv dword ptr [esp + 0x14]
        R.st[0] = Math.abs(R.st[0]); // 6b8225: fabs 
        R.fpush(1); // 6b8227: fld1 
        R.st[1] = Math.atan2(R.st[1], R.st[0]); R.fpop(); // 6b8229: fpatan 
        R.st[0] = R.st[0] * 57.29577951471995; // 6b822b: fmul qword ptr [0x96d2b8]
        R.st[0] = R.st[0] + 270.0; // 6b8231: fadd qword ptr [0x96d2a0]
        pc = 0x6b8237; continue;
      case 0x6b8237:
        R.ftol(); // 6b8237: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b823c: mov ecx, dword ptr [esp + 0x14]
        pc = 0x6b8240; continue;
      case 0x6b8240:
        R.sub(((R.eax >>> 0) & 0xffff), 0x167, 16); // 6b8240: cmp ax, 0x167
        if (R.cLE) { pc = 0x6b824a; continue; } // 6b8244: jle 0x6b824a
        pc = 0x6b8246; continue;
      case 0x6b8246:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8246: xor eax, eax
        pc = 0x6b8254; continue; // 6b8248: jmp 0x6b8254
      case 0x6b824a:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 6b824a: cmp ax, si
        if (!R.cL) { pc = 0x6b8254; continue; } // 6b824d: jge 0x6b8254
        pc = 0x6b824f; continue;
      case 0x6b824f:
        R.eax = (R.add((R.eax >>> 0), 0x168, 32)) | 0; // 6b824f: add eax, 0x168
        pc = 0x6b8254; continue;
      case 0x6b8254:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b8254: mov edx, dword ptr [esp + 0x20]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6b8258: add edx, edi
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6b825a: inc edi
        R.sub((R.edi >>> 0), 0xc, 32); // 6b825b: cmp edi, 0xc
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6b825e: mov dword ptr [esp + 0x18], edi
        R.m.w16(((R.edx * 2 + 0xb67c30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b8262: mov word ptr [edx*2 + 0xb67c30], ax
        if (R.cL) { pc = 0x6b816f; continue; } // 6b826a: jl 0x6b816f
        pc = 0x6b8270; continue;
      case 0x6b8270:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b8270: inc ecx
        R.sub((R.ecx >>> 0), 0x9, 32); // 6b8271: cmp ecx, 9
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6b8274: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x6b815c; continue; } // 6b8278: jl 0x6b815c
        pc = 0x6b827e; continue;
      case 0x6b827e:
        R.m.w8(((0xa15854) | 0) >>> 0, 0x0); // 6b827e: mov byte ptr [0xa15854], 0
        pc = 0x6b8285; continue;
      case 0x6b8285:
        R.m.w16(((R.ebx + 0xf639) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8285: mov word ptr [ebx + 0xf639], si
        R.m.w8(((R.ebx + 0x8eba) | 0) >>> 0, 0x0); // 6b828c: mov byte ptr [ebx + 0x8eba], 0
        R.m.w16(((R.ebx + 0x8ed0) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8293: mov word ptr [ebx + 0x8ed0], si
        R.m.w8(((R.ebx + 0x8eb7) | 0) >>> 0, 0x0); // 6b829a: mov byte ptr [ebx + 0x8eb7], 0
        R.m.w8(((R.ebx + 0x8eb5) | 0) >>> 0, 0x0); // 6b82a1: mov byte ptr [ebx + 0x8eb5], 0
        R.m.w16(((R.ebx + 0x8ed4) | 0) >>> 0, 0x1ef); // 6b82a8: mov word ptr [ebx + 0x8ed4], 0x1ef
        R.m.w16(((R.ebx + 0x8ed2) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b82b1: mov word ptr [ebx + 0x8ed2], si
        R.m.w8(((R.ebx + 0x1a8) | 0) >>> 0, 0x0); // 6b82b8: mov byte ptr [ebx + 0x1a8], 0
        R.m.w8(((R.ebx + 0x1a9) | 0) >>> 0, 0x0); // 6b82bf: mov byte ptr [ebx + 0x1a9], 0
        R.m.w8(((R.ebx + 0x1aa) | 0) >>> 0, 0x0); // 6b82c6: mov byte ptr [ebx + 0x1aa], 0
        R.m.w16(((R.ebx + 0x8ecc) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b82cd: mov word ptr [ebx + 0x8ecc], si
        R.m.w16(((R.ebx + 0x8ece) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b82d4: mov word ptr [ebx + 0x8ece], si
        R.m.w8(((R.ebx + 0x4) | 0) >>> 0, 0xb); // 6b82db: mov byte ptr [ebx + 4], 0xb
        R.eax = (0x2710) | 0; // 6b82df: mov eax, 0x2710
        R.m.w8(((R.ebx + 0x5) | 0) >>> 0, 0xb); // 6b82e4: mov byte ptr [ebx + 5], 0xb
        R.m.w16(((R.ebx + 0x1d2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b82e8: mov word ptr [ebx + 0x1d2], ax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6b82ef: or ecx, 0xffffffff
        R.m.w16(((R.ebx + 0x1d4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b82f2: mov word ptr [ebx + 0x1d4], ax
        R.m.w32(((R.ebx + 0x477a) | 0) >>> 0, (R.ecx >>> 0)); // 6b82f9: mov dword ptr [ebx + 0x477a], ecx
        R.m.w8(((R.ebx + 0x1a4) | 0) >>> 0, 0x0); // 6b82ff: mov byte ptr [ebx + 0x1a4], 0
        R.m.w8(((R.ebx + 0x1cd) | 0) >>> 0, 0x0); // 6b8306: mov byte ptr [ebx + 0x1cd], 0
        R.m.w8(((R.ebx + 0x8) | 0) >>> 0, 0x0); // 6b830d: mov byte ptr [ebx + 8], 0
        R.m.w8(((R.ebx + 0x9) | 0) >>> 0, 0x0); // 6b8311: mov byte ptr [ebx + 9], 0
        R.m.w8(((R.ebx + 0x6) | 0) >>> 0, 0x0); // 6b8315: mov byte ptr [ebx + 6], 0
        R.m.w8(((R.ebx + 0x7) | 0) >>> 0, 0x0); // 6b8319: mov byte ptr [ebx + 7], 0
        R.m.w8(((R.ebx + 0x1a5) | 0) >>> 0, 0x0); // 6b831d: mov byte ptr [ebx + 0x1a5], 0
        R.m.w8(((R.ebx + 0x1a6) | 0) >>> 0, 0x0); // 6b8324: mov byte ptr [ebx + 0x1a6], 0
        R.m.w32(((R.ebx + 0x4786) | 0) >>> 0, (R.esi >>> 0)); // 6b832b: mov dword ptr [ebx + 0x4786], esi
        R.m.w32(((R.ebx + 0x4782) | 0) >>> 0, (R.esi >>> 0)); // 6b8331: mov dword ptr [ebx + 0x4782], esi
        R.m.w8(((R.ebx + 0x1ab) | 0) >>> 0, 0xff); // 6b8337: mov byte ptr [ebx + 0x1ab], 0xff
        R.eax = (0xc47a0000) | 0; // 6b833e: mov eax, 0xc47a0000
        R.m.w8(((R.ebx + 0x1ac) | 0) >>> 0, 0xff); // 6b8343: mov byte ptr [ebx + 0x1ac], 0xff
        R.m.w32(((R.ebx + 0x476a) | 0) >>> 0, (R.eax >>> 0)); // 6b834a: mov dword ptr [ebx + 0x476a], eax
        R.m.w32(((R.ebx + 0x476e) | 0) >>> 0, (R.eax >>> 0)); // 6b8350: mov dword ptr [ebx + 0x476e], eax
        R.m.w8(((R.ebx + 0x1c5) | 0) >>> 0, 0x0); // 6b8356: mov byte ptr [ebx + 0x1c5], 0
        R.m.w8(((R.ebx + 0x1c6) | 0) >>> 0, 0x0); // 6b835d: mov byte ptr [ebx + 0x1c6], 0
        R.m.w8(((R.ebx + 0x1c7) | 0) >>> 0, 0x0); // 6b8364: mov byte ptr [ebx + 0x1c7], 0
        R.m.w32(((R.ebx + 0x477e) | 0) >>> 0, (R.esi >>> 0)); // 6b836b: mov dword ptr [ebx + 0x477e], esi
        R.m.w8(((R.ebx + 0x8eb1) | 0) >>> 0, 0x0); // 6b8371: mov byte ptr [ebx + 0x8eb1], 0
        R.m.w8(((R.ebx + 0x1a7) | 0) >>> 0, 0x0); // 6b8378: mov byte ptr [ebx + 0x1a7], 0
        R.m.w8(((R.ebx + 0x8d48) | 0) >>> 0, 0x0); // 6b837f: mov byte ptr [ebx + 0x8d48], 0
        R.m.w8(((R.ebx + 0x8d49) | 0) >>> 0, 0x0); // 6b8386: mov byte ptr [ebx + 0x8d49], 0
        R.m.w16(((R.ebx + 0x475f) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6b838d: mov word ptr [ebx + 0x475f], cx
        R.m.w32(((R.ebx + 0x4761) | 0) >>> 0, (R.esi >>> 0)); // 6b8394: mov dword ptr [ebx + 0x4761], esi
        R.m.w32(((R.ebx + 0x4765) | 0) >>> 0, (R.esi >>> 0)); // 6b839a: mov dword ptr [ebx + 0x4765], esi
        R.m.w8(((R.ebx + 0x4769) | 0) >>> 0, 0x0); // 6b83a0: mov byte ptr [ebx + 0x4769], 0
        R.m.w8(((R.ebx + 0x475a) | 0) >>> 0, 0x0); // 6b83a7: mov byte ptr [ebx + 0x475a], 0
        R.m.w8(((R.ebx + 0x475b) | 0) >>> 0, 0xff); // 6b83ae: mov byte ptr [ebx + 0x475b], 0xff
        R.m.w8(((R.ebx + 0x475c) | 0) >>> 0, 0xff); // 6b83b5: mov byte ptr [ebx + 0x475c], 0xff
        R.m.w8(((R.ebx + 0x475d) | 0) >>> 0, 0xff); // 6b83bc: mov byte ptr [ebx + 0x475d], 0xff
        R.m.w8(((R.ebx + 0x475e) | 0) >>> 0, 0xff); // 6b83c3: mov byte ptr [ebx + 0x475e], 0xff
        R.m.w32(((R.ebx + 0x478a) | 0) >>> 0, (R.esi >>> 0)); // 6b83ca: mov dword ptr [ebx + 0x478a], esi
        R.m.w8(((R.ebx + 0x2) | 0) >>> 0, 0xff); // 6b83d0: mov byte ptr [ebx + 2], 0xff
        R.m.w8(((R.ebx + 0x3) | 0) >>> 0, 0xff); // 6b83d4: mov byte ptr [ebx + 3], 0xff
        R.ecx = (((R.ebx + 0x200) | 0)) | 0; // 6b83d8: lea ecx, [ebx + 0x200]
        R.eax = (((R.ebx + 0x8f52) | 0)) | 0; // 6b83de: lea eax, [ebx + 0x8f52]
        R.edx = (0x5) | 0; // 6b83e4: mov edx, 5
        pc = 0x6b83e9; continue;
      case 0x6b83e9:
        R.m.w32(((R.eax + -0x50) | 0) >>> 0, (R.esi >>> 0)); // 6b83e9: mov dword ptr [eax - 0x50], esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6b83ec: mov dword ptr [eax], esi
        R.m.w32(((R.eax + -0x28) | 0) >>> 0, (R.esi >>> 0)); // 6b83ee: mov dword ptr [eax - 0x28], esi
        R.m.w32(((R.eax + -0x3c) | 0) >>> 0, (R.esi >>> 0)); // 6b83f1: mov dword ptr [eax - 0x3c], esi
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6b83f4: mov dword ptr [eax + 0x14], esi
        R.m.w32(((R.eax + -0x14) | 0) >>> 0, (R.esi >>> 0)); // 6b83f7: mov dword ptr [eax - 0x14], esi
        R.m.w16(((R.ecx + -0xa) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b83fa: mov word ptr [ecx - 0xa], si
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b83fe: mov word ptr [ecx], si
        R.m.w16(((R.ecx + 0xa) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8401: mov word ptr [ecx + 0xa], si
        R.m.w16(((R.ecx + 0x14) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8405: mov word ptr [ecx + 0x14], si
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 6b8409: add ecx, 2
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6b840c: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6b840f: dec edx
        if (!R.zf) { pc = 0x6b83e9; continue; } // 6b8410: jne 0x6b83e9
        pc = 0x6b8412; continue;
      case 0x6b8412:
        R.ecx = (0xd) | 0; // 6b8412: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8417: xor eax, eax
        R.edi = (((R.ebx + 0xa) | 0)) | 0; // 6b8419: lea edi, [ebx + 0xa]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x2); // 6b841c: mov dword ptr [esp + 0x44], 2
        R.str('rep stosd'); // 6b8424: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b8426: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b8428: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b8429: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b842e: xor eax, eax
        R.edi = (((R.ebx + 0x41) | 0)) | 0; // 6b8430: lea edi, [ebx + 0x41]
        R.str('rep stosd'); // 6b8433: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b8435: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b8437: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b8438: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b843d: xor eax, eax
        R.edi = (((R.ebx + 0x78) | 0)) | 0; // 6b843f: lea edi, [ebx + 0x78]
        R.str('rep stosd'); // 6b8442: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b8444: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b8446: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b8447: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b844c: xor eax, eax
        R.edi = (((R.ebx + 0x8d51) | 0)) | 0; // 6b844e: lea edi, [ebx + 0x8d51]
        R.str('rep stosd'); // 6b8454: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b8456: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b8458: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b8459: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b845e: xor eax, eax
        R.edi = (((R.ebx + 0x8d88) | 0)) | 0; // 6b8460: lea edi, [ebx + 0x8d88]
        R.str('rep stosd'); // 6b8466: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b8468: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b846a: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b846b: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8470: xor eax, eax
        R.edi = (((R.ebx + 0x8dbf) | 0)) | 0; // 6b8472: lea edi, [ebx + 0x8dbf]
        R.str('rep stosd'); // 6b8478: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b847a: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b847c: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b847d: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8482: xor eax, eax
        R.edi = (((R.ebx + 0x8df6) | 0)) | 0; // 6b8484: lea edi, [ebx + 0x8df6]
        R.str('rep stosd'); // 6b848a: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b848c: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b848e: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b848f: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8494: xor eax, eax
        R.edi = (((R.ebx + 0x8e2d) | 0)) | 0; // 6b8496: lea edi, [ebx + 0x8e2d]
        R.str('rep stosd'); // 6b849c: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b849e: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b84a0: stosb byte ptr es:[edi], al
        R.ecx = (0xd) | 0; // 6b84a1: mov ecx, 0xd
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b84a6: xor eax, eax
        R.edi = (((R.ebx + 0x8e64) | 0)) | 0; // 6b84a8: lea edi, [ebx + 0x8e64]
        R.str('rep stosd'); // 6b84ae: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 6b84b0: stosw word ptr es:[edi], ax
        R.str('stosb'); // 6b84b2: stosb byte ptr es:[edi], al
        R.ecx = (0x97e) | 0; // 6b84b3: mov ecx, 0x97e
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b84b8: xor eax, eax
        R.edi = (((R.ebx + 0x215e) | 0)) | 0; // 6b84ba: lea edi, [ebx + 0x215e]
        R.m.w8(((R.ebx + 0x8e9b) | 0) >>> 0, 0x0); // 6b84c0: mov byte ptr [ebx + 0x8e9b], 0
        R.m.w8(((R.ebx + 0x8eab) | 0) >>> 0, 0xff); // 6b84c7: mov byte ptr [ebx + 0x8eab], 0xff
        R.m.w16(((R.ebx + 0x8ed8) | 0) >>> 0, 0xb4); // 6b84ce: mov word ptr [ebx + 0x8ed8], 0xb4
        R.m.w8(((R.ebx + 0x8eaa) | 0) >>> 0, 0x0); // 6b84d7: mov byte ptr [ebx + 0x8eaa], 0
        R.m.w32(((R.ebx + 0xf582) | 0) >>> 0, (R.esi >>> 0)); // 6b84de: mov dword ptr [ebx + 0xf582], esi
        R.m.w8(((R.ebx + 0x8ea9) | 0) >>> 0, 0x0); // 6b84e4: mov byte ptr [ebx + 0x8ea9], 0
        R.m.w32(((R.ebx + 0xf576) | 0) >>> 0, (R.esi >>> 0)); // 6b84eb: mov dword ptr [ebx + 0xf576], esi
        R.m.w32(((R.ebx + 0xf57a) | 0) >>> 0, (R.esi >>> 0)); // 6b84f1: mov dword ptr [ebx + 0xf57a], esi
        R.m.w32(((R.ebx + 0xf57e) | 0) >>> 0, (R.esi >>> 0)); // 6b84f7: mov dword ptr [ebx + 0xf57e], esi
        R.m.w32(((R.ebx + 0xf5ae) | 0) >>> 0, (R.esi >>> 0)); // 6b84fd: mov dword ptr [ebx + 0xf5ae], esi
        R.m.w32(((R.ebx + 0x91de) | 0) >>> 0, (R.esi >>> 0)); // 6b8503: mov dword ptr [ebx + 0x91de], esi
        R.m.w32(((R.ebx + 0xf586) | 0) >>> 0, (R.esi >>> 0)); // 6b8509: mov dword ptr [ebx + 0xf586], esi
        R.m.w32(((R.ebx + 0xf58a) | 0) >>> 0, (R.esi >>> 0)); // 6b850f: mov dword ptr [ebx + 0xf58a], esi
        R.m.w32(((R.ebx + 0xf5a6) | 0) >>> 0, (R.esi >>> 0)); // 6b8515: mov dword ptr [ebx + 0xf5a6], esi
        R.m.w32(((R.ebx + 0xf5aa) | 0) >>> 0, (R.esi >>> 0)); // 6b851b: mov dword ptr [ebx + 0xf5aa], esi
        R.m.w32(((R.ebx + 0xf58e) | 0) >>> 0, (R.esi >>> 0)); // 6b8521: mov dword ptr [ebx + 0xf58e], esi
        R.m.w32(((R.ebx + 0xf592) | 0) >>> 0, (R.esi >>> 0)); // 6b8527: mov dword ptr [ebx + 0xf592], esi
        R.str('rep stosd'); // 6b852d: rep stosd dword ptr es:[edi], eax
        R.m.w32(((R.ebx + 0xf59e) | 0) >>> 0, (R.esi >>> 0)); // 6b852f: mov dword ptr [ebx + 0xf59e], esi
        R.m.w32(((R.ebx + 0xf5a2) | 0) >>> 0, (R.esi >>> 0)); // 6b8535: mov dword ptr [ebx + 0xf5a2], esi
        R.edi = (((R.ebx + 0x8d46) | 0)) | 0; // 6b853b: lea edi, [ebx + 0x8d46]
        R.eax = (((R.ebx + 0xf5bd) | 0)) | 0; // 6b8541: lea eax, [ebx + 0xf5bd]
        pc = 0x6b8547; continue;
      case 0x6b8547:
        R.m.w8(((R.eax + -0x1) | 0) >>> 0, 0x0); // 6b8547: mov byte ptr [eax - 1], 0
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 6b854b: mov byte ptr [eax], 0
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x0); // 6b854e: mov byte ptr [eax + 1], 0
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x0); // 6b8552: mov byte ptr [eax + 2], 0
        R.m.w16(((R.eax + 0x25) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8556: mov word ptr [eax + 0x25], si
        R.m.w16(((R.eax + 0x27) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b855a: mov word ptr [eax + 0x27], si
        R.m.w16(((R.eax + 0x29) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b855e: mov word ptr [eax + 0x29], si
        R.m.w16(((R.eax + 0x2b) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8562: mov word ptr [eax + 0x2b], si
        R.m.w16(((R.eax + 0x2d) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8566: mov word ptr [eax + 0x2d], si
        R.m.w16(((R.eax + 0x2f) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b856a: mov word ptr [eax + 0x2f], si
        R.m.w16(((R.eax + 0x31) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b856e: mov word ptr [eax + 0x31], si
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x0); // 6b8572: mov byte ptr [eax + 6], 0
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, 0x0); // 6b8576: mov byte ptr [eax + 7], 0
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, 0x0); // 6b857a: mov byte ptr [eax + 8], 0
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, 0x0); // 6b857e: mov byte ptr [eax + 9], 0
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, 0x0); // 6b8582: mov byte ptr [eax + 0xa], 0
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, 0x0); // 6b8586: mov byte ptr [eax + 0xb], 0
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x0); // 6b858a: mov byte ptr [eax + 3], 0
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x0); // 6b858e: mov byte ptr [eax + 4], 0
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0x0); // 6b8592: mov byte ptr [eax + 0xc], 0
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, 0x0); // 6b8596: mov byte ptr [eax + 0xd], 0
        R.m.w16(((R.eax + 0x33) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b859a: mov word ptr [eax + 0x33], si
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, 0x0); // 6b859e: mov byte ptr [eax + 0xe], 0
        R.m.w8(((R.eax + 0xf) | 0) >>> 0, 0x0); // 6b85a2: mov byte ptr [eax + 0xf], 0
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x0); // 6b85a6: mov byte ptr [eax + 5], 0
        R.ecx = (((R.eax + 0x16) | 0)) | 0; // 6b85aa: lea ecx, [eax + 0x16]
        R.edx = (0x5) | 0; // 6b85ad: mov edx, 5
        pc = 0x6b85b2; continue;
      case 0x6b85b2:
        R.m.w8(((R.ecx + -0x5) | 0) >>> 0, 0x0); // 6b85b2: mov byte ptr [ecx - 5], 0
        R.m.w8(((R.ecx) | 0) >>> 0, 0x0); // 6b85b6: mov byte ptr [ecx], 0
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, 0x0); // 6b85b9: mov byte ptr [ecx + 5], 0
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, 0x0); // 6b85bd: mov byte ptr [ecx + 0xa], 0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b85c1: inc ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6b85c2: dec edx
        if (!R.zf) { pc = 0x6b85b2; continue; } // 6b85c3: jne 0x6b85b2
        pc = 0x6b85c5; continue;
      case 0x6b85c5:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6b85c5: mov ecx, dword ptr [esp + 0x44]
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 6b85c9: mov byte ptr [edi], 0
        R.eax = (R.add((R.eax >>> 0), 0x36, 32)) | 0; // 6b85cc: add eax, 0x36
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6b85cf: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6b85d0: dec ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 6b85d1: mov dword ptr [esp + 0x44], ecx
        if (!R.zf) { pc = 0x6b8547; continue; } // 6b85d5: jne 0x6b8547
        pc = 0x6b85db; continue;
      case 0x6b85db:
        R.eax = (0x40c00000) | 0; // 6b85db: mov eax, 0x40c00000
        R.m.w32(((R.ebx + 0xf628) | 0) >>> 0, (R.eax >>> 0)); // 6b85e0: mov dword ptr [ebx + 0xf628], eax
        R.m.w32(((R.ebx + 0xf62c) | 0) >>> 0, (R.eax >>> 0)); // 6b85e6: mov dword ptr [ebx + 0xf62c], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b85ec: mov al, byte ptr [ebp + 0xc]
        R.m.w32(((R.ebx + 0xf630) | 0) >>> 0, 0x40a00000); // 6b85ef: mov dword ptr [ebx + 0xf630], 0x40a00000
        R.m.w8(((R.ebx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b85f9: mov byte ptr [ebx], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xa5a390) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b85fb: mov al, byte ptr [0xa5a390]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8600: test al, al
        if (!R.zf) { pc = 0x6b860e; continue; } // 6b8602: jne 0x6b860e
        pc = 0x6b8604; continue;
      case 0x6b8604:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1); // 6b8604: mov byte ptr [ebx], 1
        R.m.w8(((R.ebx + 0x8e9d) | 0) >>> 0, 0x0); // 6b8607: mov byte ptr [ebx + 0x8e9d], 0
        pc = 0x6b860e; continue;
      case 0x6b860e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b860e: mov cl, byte ptr [ebp + 0x14]
        R.push(0x1); // 6b8611: push 1
        R.m.w8(((R.ebx + 0x8ebb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b8613: mov byte ptr [ebx + 0x8ebb], cl
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8619: mov eax, dword ptr [ebx + 0x4792]
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b861f: mov edx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8622: mov eax, dword ptr [eax + 0x1c]
        R.push((R.edx >>> 0)); // 6b8625: push edx
        R.push((R.eax >>> 0)); // 6b8626: push eax
        R.call(0x6d47e0, { n: 0, thisEcx: false, calleeClean: false }); // 6b8627: call 0x6d47e0
        R.m.w8(((R.ebx + 0x8d4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b862c: mov byte ptr [ebx + 0x8d4f], al
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8632: mov eax, dword ptr [ebx + 0x4792]
        R.push((R.esi >>> 0)); // 6b8638: push esi
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8639: mov ecx, dword ptr [eax + 0x1c]
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b863c: mov edx, dword ptr [eax + 0x20]
        R.push((R.ecx >>> 0)); // 6b863f: push ecx
        R.push((R.edx >>> 0)); // 6b8640: push edx
        R.call(0x6d47e0, { n: 6, thisEcx: false, calleeClean: false }); // 6b8641: call 0x6d47e0
        R.m.w8(((R.ebx + 0x8d50) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b8646: mov byte ptr [ebx + 0x8d50], al
        R.eax = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 6b864c: mov eax, dword ptr [0xb74340]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 6b8651: add esp, 0x18
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 6b8654: cmp eax, esi
        if (R.zf) { pc = 0x6b8687; continue; } // 6b8656: je 0x6b8687
        pc = 0x6b8658; continue;
      case 0x6b8658:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b8658: mov eax, dword ptr [ebp + 8]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6b865b: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6b8687; continue; } // 6b865e: je 0x6b8687
        pc = 0x6b8660; continue;
      case 0x6b8660:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b8660: mov ax, word ptr [eax + 0x2e]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 6b8664: cmp ax, 0xffff
        if (R.cLE) { pc = 0x6b8687; continue; } // 6b8668: jle 0x6b8687
        pc = 0x6b866a; continue;
      case 0x6b866a:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b866a: movsx ecx, ax
        R.edx = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 6b866d: mov edx, dword ptr [0xae23e8]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b8673: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b867a: sub eax, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b867c: add edx, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b867e: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 6b8681: lea eax, [edx + eax*2]
        R.push((R.eax >>> 0)); // 6b8684: push eax
        pc = 0x6b8688; continue; // 6b8685: jmp 0x6b8688
      case 0x6b8687:
        R.push((R.esi >>> 0)); // 6b8687: push esi
        pc = 0x6b8688; continue;
      case 0x6b8688:
        R.push((R.ebx >>> 0)); // 6b8688: push ebx
        R.ecx = (((R.ebx + 0xf5b2) | 0)) | 0; // 6b8689: lea ecx, [ebx + 0xf5b2]
        R.call(0x6e9470, { n: 2, thisEcx: true, calleeClean: true }); // 6b868f: call 0x6e9470
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8694: mov eax, dword ptr [ebx + 0x4792]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6b869a: cmp dword ptr [eax], -2
        if (R.zf) { pc = 0x6b86c9; continue; } // 6b869d: je 0x6b86c9
        pc = 0x6b869f; continue;
      case 0x6b869f:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6b869f: mov ecx, dword ptr [eax + 0x14]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b86a2: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 6b86a4: mov ecx, dword ptr [0x9cf684]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6b86aa: cmp edx, ecx
        if (R.zf) { pc = 0x6b86c9; continue; } // 6b86ac: je 0x6b86c9
        pc = 0x6b86ae; continue;
      case 0x6b86ae:
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 6b86ae: mov ecx, dword ptr [0xdd7ef4]
        R.edi = (((R.ebx + 0x91d2) | 0)) | 0; // 6b86b4: lea edi, [ebx + 0x91d2]
        R.push((R.edi >>> 0)); // 6b86ba: push edi
        R.push((R.eax >>> 0)); // 6b86bb: push eax
        R.call(0x85cba0, { n: 2, thisEcx: true, calleeClean: true }); // 6b86bc: call 0x85cba0
        R.m.w32(((R.ebx + 0xf634) | 0) >>> 0, (R.eax >>> 0)); // 6b86c1: mov dword ptr [ebx + 0xf634], eax
        pc = 0x6b86e3; continue; // 6b86c7: jmp 0x6b86e3
      case 0x6b86c9:
        R.edi = (((R.ebx + 0x91d2) | 0)) | 0; // 6b86c9: lea edi, [ebx + 0x91d2]
        R.m.w32(((R.ebx + 0xf634) | 0) >>> 0, (R.esi >>> 0)); // 6b86cf: mov dword ptr [ebx + 0xf634], esi
        R.m.w32(((R.edi) | 0) >>> 0, (R.esi >>> 0)); // 6b86d5: mov dword ptr [edi], esi
        R.m.w32(((R.ebx + 0x91d6) | 0) >>> 0, (R.esi >>> 0)); // 6b86d7: mov dword ptr [ebx + 0x91d6], esi
        R.m.w32(((R.ebx + 0x91da) | 0) >>> 0, (R.esi >>> 0)); // 6b86dd: mov dword ptr [ebx + 0x91da], esi
        pc = 0x6b86e3; continue;
      case 0x6b86e3:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.esi >>> 0), 32); // 6b86e3: cmp dword ptr [edi], esi
        if (!R.zf) { pc = 0x6b8701; continue; } // 6b86e5: jne 0x6b8701
        pc = 0x6b86e7; continue;
      case 0x6b86e7:
        R.m.w32(((R.edi) | 0) >>> 0, 0x64); // 6b86e7: mov dword ptr [edi], 0x64
        R.m.w32(((R.ebx + 0x91d6) | 0) >>> 0, 0x5a); // 6b86ed: mov dword ptr [ebx + 0x91d6], 0x5a
        R.m.w32(((R.ebx + 0x91da) | 0) >>> 0, 0xa); // 6b86f7: mov dword ptr [ebx + 0x91da], 0xa
        pc = 0x6b8701; continue;
      case 0x6b8701:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8701: mov eax, dword ptr [ebx + 0x4792]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xfffffffe, 32); // 6b8707: cmp dword ptr [eax], -2
        if (!R.zf) { pc = 0x6b871a; continue; } // 6b870a: jne 0x6b871a
        pc = 0x6b870c; continue;
      case 0x6b870c:
        R.ecx = (((R.ebx + 0x1ad) | 0)) | 0; // 6b870c: lea ecx, [ebx + 0x1ad]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 6b8712: mov word ptr [ecx], si
        pc = 0x6b8835; continue; // 6b8715: jmp 0x6b8835
      case 0x6b871a:
        R.fpush(R.m.s32(((R.ebx + 0x91d6) | 0) >>> 0)); // 6b871a: fild dword ptr [ebx + 0x91d6]
        R.st[0] = R.st[0] * 100.0; // 6b8720: fmul qword ptr [0x9688a8]
        R.st[0] = R.st[0] / R.m.s32(((R.edi) | 0) >>> 0); // 6b8726: fidiv dword ptr [edi]
        R.fpush(R.st[0]); // 6b8728: fld st(0)
        R.st[0] = 100.0 - R.st[0]; // 6b872a: fsubr qword ptr [0x9688a8]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6b8730: fstp dword ptr [esp + 0x20]
        R.fpush(R.m.s32(((R.ebx + 0x91da) | 0) >>> 0)); // 6b8734: fild dword ptr [ebx + 0x91da]
        R.st[0] = R.st[0] * 0.0001; // 6b873a: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] + 5.0; // 6b8740: fadd qword ptr [0x9688a0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6b8746: fxch st(1)
        R.st[0] = R.st[0] * 0.3333333333333333; // 6b8748: fmul qword ptr [0x968a80]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6b874e: fsubp st(1)
        R.fpush(R.st[0]); // 6b8750: fld st(0)
        R.fcom(R.st[0], 10.0); R.fpop(); // 6b8752: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b8758: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b875a: test ah, 0x41
        if (R.zf) { pc = 0x6b8778; continue; } // 6b875d: je 0x6b8778
        pc = 0x6b875f; continue;
      case 0x6b875f:
        R.fpush(R.st[0]); // 6b875f: fld st(0)
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b8761: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b8767: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b8769: test ah, 1
        if (R.zf) { pc = 0x6b8778; continue; } // 6b876c: je 0x6b8778
        pc = 0x6b876e; continue;
      case 0x6b876e:
        R.fpop(); // 6b876e: fstp st(0)
        R.fpush(0.0); // 6b8770: fld qword ptr [0x9689a0]
        pc = 0x6b878f; continue; // 6b8776: jmp 0x6b878f
      case 0x6b8778:
        R.fpush(R.st[0]); // 6b8778: fld st(0)
        R.fcom(R.st[0], 10.0); R.fpop(); // 6b877a: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b8780: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b8782: test ah, 0x41
        if (!R.zf) { pc = 0x6b878f; continue; } // 6b8785: jne 0x6b878f
        pc = 0x6b8787; continue;
      case 0x6b8787:
        R.fpop(); // 6b8787: fstp st(0)
        R.fpush(10.0); // 6b8789: fld qword ptr [0x9688b0]
        pc = 0x6b878f; continue;
      case 0x6b878f:
        R.ftol(); // 6b878f: call 0x945640
        R.m.w8(((R.ebx + 0x1ad) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b8794: mov byte ptr [ebx + 0x1ad], al
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b879a: mov eax, dword ptr [ebx + 0x4792]
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b87a0: mov edx, dword ptr [eax + 0x1c]
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6b87a3: mov ecx, dword ptr [edx + 0x69]
        R.edx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 6b87a6: mov edx, dword ptr [eax + 0x18]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6b87a9: cmp ecx, edx
        if (R.zf) { pc = 0x6b87bd; continue; } // 6b87ab: je 0x6b87bd
        pc = 0x6b87ad; continue;
      case 0x6b87ad:
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b87ad: mov eax, dword ptr [eax + 0x20]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x69) | 0) >>> 0), 32); // 6b87b0: cmp ecx, dword ptr [eax + 0x69]
        if (R.zf) { pc = 0x6b87bd; continue; } // 6b87b3: je 0x6b87bd
        pc = 0x6b87b5; continue;
      case 0x6b87b5:
        R.fpush(0.0); // 6b87b5: fld dword ptr [0x968970]
        pc = 0x6b87c3; continue; // 6b87bb: jmp 0x6b87c3
      case 0x6b87bd:
        R.fpush(1.0); // 6b87bd: fld dword ptr [0x968e70]
        pc = 0x6b87c3; continue;
      case 0x6b87c3:
        R.fpush(R.m.s32(((R.ebx + 0x91d6) | 0) >>> 0)); // 6b87c3: fild dword ptr [ebx + 0x91d6]
        R.st[0] = R.st[0] * 0.0001; // 6b87c9: fmul qword ptr [0x96a5c0]
        R.st[0] = R.st[0] + 5.0; // 6b87cf: fadd qword ptr [0x9688a0]
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6b87d5: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.3333333333333333; // 6b87d9: fmul qword ptr [0x968a80]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 6b87df: fsubp st(1)
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 6b87e1: fst dword ptr [esp + 0x18]
        R.fcom(R.st[0], 10.0); R.fpop(); // 6b87e5: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b87eb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b87ed: test ah, 0x41
        if (!R.zf) { pc = 0x6b87fa; continue; } // 6b87f0: jne 0x6b87fa
        pc = 0x6b87f2; continue;
      case 0x6b87f2:
        R.fpush(10.0); // 6b87f2: fld qword ptr [0x9688b0]
        pc = 0x6b87fe; continue; // 6b87f8: jmp 0x6b87fe
      case 0x6b87fa:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6b87fa: fld dword ptr [esp + 0x18]
        pc = 0x6b87fe; continue;
      case 0x6b87fe:
        R.fpush(R.st[1]); // 6b87fe: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6b8800: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b8802: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b8804: test ah, 0x41
        R.fpop(); // 6b8807: fstp st(0)
        if (R.zf) { pc = 0x6b882a; continue; } // 6b8809: je 0x6b882a
        pc = 0x6b880b; continue;
      case 0x6b880b:
        R.fpop(); // 6b880b: fstp st(0)
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6b880d: fld dword ptr [esp + 0x18]
        R.fcom(R.st[0], 10.0); R.fpop(); // 6b8811: fcomp qword ptr [0x9688b0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b8817: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b8819: test ah, 0x41
        if (!R.zf) { pc = 0x6b8826; continue; } // 6b881c: jne 0x6b8826
        pc = 0x6b881e; continue;
      case 0x6b881e:
        R.fpush(10.0); // 6b881e: fld qword ptr [0x9688b0]
        pc = 0x6b882a; continue; // 6b8824: jmp 0x6b882a
      case 0x6b8826:
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 6b8826: fld dword ptr [esp + 0x18]
        pc = 0x6b882a; continue;
      case 0x6b882a:
        R.ftol(); // 6b882a: call 0x945640
        R.m.w8(((R.ebx + 0x1ae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b882f: mov byte ptr [ebx + 0x1ae], al
        pc = 0x6b8835; continue;
      case 0x6b8835:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8835: mov eax, dword ptr [ebx + 0x4792]
        R.edx = (((R.esp + 0x4b) | 0)) | 0; // 6b883b: lea edx, [esp + 0x4b]
        R.push((R.edx >>> 0)); // 6b883f: push edx
        R.push((R.eax >>> 0)); // 6b8840: push eax
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8841: mov ecx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8844: mov eax, dword ptr [eax + 0x20]
        R.push((R.eax >>> 0)); // 6b8847: push eax
        R.push((R.ecx >>> 0)); // 6b8848: push ecx
        R.edx = (((R.ebx + 0x4796) | 0)) | 0; // 6b8849: lea edx, [ebx + 0x4796]
        R.push((R.esi >>> 0)); // 6b884f: push esi
        R.eax = (((R.ecx + 0xd7) | 0)) | 0; // 6b8850: lea eax, [ecx + 0xd7]
        R.ecx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6b8856: mov ecx, dword ptr [ecx + 0xcf]
        R.push((R.edx >>> 0)); // 6b885c: push edx
        R.push((R.eax >>> 0)); // 6b885d: push eax
        R.push((R.ecx >>> 0)); // 6b885e: push ecx
        R.push((R.ebx >>> 0)); // 6b885f: push ebx
        R.ecx = (((R.ebx + 0x9032) | 0)) | 0; // 6b8860: lea ecx, [ebx + 0x9032]
        R.call(0x6db500, { n: 9, thisEcx: true, calleeClean: true }); // 6b8866: call 0x6db500
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6b886b: cmp al, 0xb
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b886d: mov byte ptr [esp + 0x13], al
        if (!R.cL) { pc = 0x6b8987; continue; } // 6b8871: jge 0x6b8987
        pc = 0x6b8877; continue;
      case 0x6b8877:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8877: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 6b887d: lea ecx, [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b8881: mov dx, word ptr [eax + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b8885: mov ax, word ptr [eax + 0x2a]
        R.push((R.edx >>> 0)); // 6b8889: push edx
        R.push((R.eax >>> 0)); // 6b888a: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 6b888b: call 0x549ef0
        R.push(0xff); // 6b8890: push 0xff
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 6b8895: lea ecx, [esp + 0x5c]
        R.push(0xc8); // 6b8899: push 0xc8
        R.push((R.ecx >>> 0)); // 6b889e: push ecx
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 6b889f: lea ecx, [esp + 0x5c]
        R.m.w32(((R.esp + 0x334) | 0) >>> 0, (R.esi >>> 0)); // 6b88a3: mov dword ptr [esp + 0x334], esi
        R.call(0x54ae10, { n: 3, thisEcx: true, calleeClean: true }); // 6b88aa: call 0x54ae10
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b88af: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b88b5: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), 0xfffffffe, 32); // 6b88b7: cmp ecx, -2
        if (R.zf) { pc = 0x6b88ea; continue; } // 6b88ba: je 0x6b88ea
        pc = 0x6b88bc; continue;
      case 0x6b88bc:
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 6b88bc: lea edx, [esp + 0x58]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6b88c0: cmp ecx, -1
        R.push((R.edx >>> 0)); // 6b88c3: push edx
        if (R.zf) { pc = 0x6b88cf; continue; } // 6b88c4: je 0x6b88cf
        pc = 0x6b88c6; continue;
      case 0x6b88c6:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6b88c6: mov ecx, dword ptr [eax + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b88c9: add ecx, 0x38
        R.push((R.ecx >>> 0)); // 6b88cc: push ecx
        pc = 0x6b88f4; continue; // 6b88cd: jmp 0x6b88f4
      case 0x6b88cf:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b88cf: mov ecx, dword ptr [eax + 0x20]
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b88d2: mov edx, dword ptr [eax + 0x1c]
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b88d5: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b88da: add ecx, 0x38
        R.push(0xa158ec); // 6b88dd: push 0xa158ec
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b88e2: add edx, 0x38
        R.push((R.ecx >>> 0)); // 6b88e5: push ecx
        R.push((R.edx >>> 0)); // 6b88e6: push edx
        R.push((R.eax >>> 0)); // 6b88e7: push eax
        pc = 0x6b8908; continue; // 6b88e8: jmp 0x6b8908
      case 0x6b88ea:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 6b88ea: lea ecx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 6b88ee: push ecx
        R.push(0xa158dc); // 6b88ef: push 0xa158dc
        pc = 0x6b88f4; continue;
      case 0x6b88f4:
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b88f4: mov edx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b88f7: mov eax, dword ptr [eax + 0x1c]
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b88fa: movsx ecx, byte ptr [esp + 0x1b]
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b88ff: add edx, 0x38
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 6b8902: add eax, 0x38
        R.push((R.edx >>> 0)); // 6b8905: push edx
        R.push((R.eax >>> 0)); // 6b8906: push eax
        R.push((R.ecx >>> 0)); // 6b8907: push ecx
        pc = 0x6b8908; continue;
      case 0x6b8908:
        R.push(0xa158b0); // 6b8908: push 0xa158b0
        R.push(0xde1f64); // 6b890d: push 0xde1f64
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 6b8912: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b8917: add esp, 0x1c
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 6b891a: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 6b8921: lea eax, [esp + 0x220]
        R.push((R.edx >>> 0)); // 6b8928: push edx
        R.push((R.eax >>> 0)); // 6b8929: push eax
        R.push((R.esi >>> 0)); // 6b892a: push esi
        R.push((R.esi >>> 0)); // 6b892b: push esi
        R.push(0xa15884); // 6b892c: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b8931: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b8936: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 6b8939: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x220) | 0)) | 0; // 6b8940: lea edx, [esp + 0x220]
        R.push(0x264); // 6b8947: push 0x264
        R.push((R.ecx >>> 0)); // 6b894c: push ecx
        R.push((R.edx >>> 0)); // 6b894d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b894e: call 0x90d130
        R.push((R.eax >>> 0)); // 6b8953: push eax
        R.push(0x9870e8); // 6b8954: push 0x9870e8
        R.push(0xae24d0); // 6b8959: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b895e: call 0x944c9f
        R.push((R.esi >>> 0)); // 6b8963: push esi
        R.push(0xae24d0); // 6b8964: push 0xae24d0
        R.push(0x9870e0); // 6b8969: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b896e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b8973: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6b8976: mov dword ptr [0xb67a34], esi
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, 0xffffffff); // 6b897c: mov dword ptr [esp + 0x328], 0xffffffff
        pc = 0x6b8987; continue;
      case 0x6b8987:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8987: mov eax, dword ptr [ebx + 0x4792]
        R.edx = (((R.esp + 0x4a) | 0)) | 0; // 6b898d: lea edx, [esp + 0x4a]
        R.push((R.edx >>> 0)); // 6b8991: push edx
        R.push((R.eax >>> 0)); // 6b8992: push eax
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8993: mov ecx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8996: mov eax, dword ptr [eax + 0x1c]
        R.push((R.eax >>> 0)); // 6b8999: push eax
        R.push((R.ecx >>> 0)); // 6b899a: push ecx
        R.edx = (((R.ebx + 0x6a6e) | 0)) | 0; // 6b899b: lea edx, [ebx + 0x6a6e]
        R.push(0x1); // 6b89a1: push 1
        R.eax = (((R.ecx + 0xd7) | 0)) | 0; // 6b89a3: lea eax, [ecx + 0xd7]
        R.ecx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6b89a9: mov ecx, dword ptr [ecx + 0xcf]
        R.push((R.edx >>> 0)); // 6b89af: push edx
        R.push((R.eax >>> 0)); // 6b89b0: push eax
        R.push((R.ecx >>> 0)); // 6b89b1: push ecx
        R.push((R.ebx >>> 0)); // 6b89b2: push ebx
        R.ecx = (((R.ebx + 0x9102) | 0)) | 0; // 6b89b3: lea ecx, [ebx + 0x9102]
        R.call(0x6db500, { n: 9, thisEcx: true, calleeClean: true }); // 6b89b9: call 0x6db500
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6b89be: cmp al, 0xb
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b89c0: mov byte ptr [esp + 0x13], al
        if (!R.cL) { pc = 0x6b8ade; continue; } // 6b89c4: jge 0x6b8ade
        pc = 0x6b89ca; continue;
      case 0x6b89ca:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b89ca: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 6b89d0: lea ecx, [esp + 0x50]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b89d4: mov dx, word ptr [eax + 0x28]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b89d8: mov ax, word ptr [eax + 0x2a]
        R.push((R.edx >>> 0)); // 6b89dc: push edx
        R.push((R.eax >>> 0)); // 6b89dd: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 6b89de: call 0x549ef0
        R.push(0xff); // 6b89e3: push 0xff
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 6b89e8: lea ecx, [esp + 0x5c]
        R.push(0xc8); // 6b89ec: push 0xc8
        R.push((R.ecx >>> 0)); // 6b89f1: push ecx
        R.ecx = (((R.esp + 0x5c) | 0)) | 0; // 6b89f2: lea ecx, [esp + 0x5c]
        R.m.w32(((R.esp + 0x334) | 0) >>> 0, 0x1); // 6b89f6: mov dword ptr [esp + 0x334], 1
        R.call(0x54ae10, { n: 3, thisEcx: true, calleeClean: true }); // 6b8a01: call 0x54ae10
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8a06: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b8a0c: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), 0xfffffffe, 32); // 6b8a0e: cmp ecx, -2
        if (R.zf) { pc = 0x6b8a41; continue; } // 6b8a11: je 0x6b8a41
        pc = 0x6b8a13; continue;
      case 0x6b8a13:
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 6b8a13: lea edx, [esp + 0x58]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 6b8a17: cmp ecx, -1
        R.push((R.edx >>> 0)); // 6b8a1a: push edx
        if (R.zf) { pc = 0x6b8a26; continue; } // 6b8a1b: je 0x6b8a26
        pc = 0x6b8a1d; continue;
      case 0x6b8a1d:
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6b8a1d: mov ecx, dword ptr [eax + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b8a20: add ecx, 0x38
        R.push((R.ecx >>> 0)); // 6b8a23: push ecx
        pc = 0x6b8a4b; continue; // 6b8a24: jmp 0x6b8a4b
      case 0x6b8a26:
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8a26: mov ecx, dword ptr [eax + 0x20]
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8a29: mov edx, dword ptr [eax + 0x1c]
        R.eax = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b8a2c: movsx eax, byte ptr [esp + 0x17]
        R.ecx = (R.add((R.ecx >>> 0), 0x38, 32)) | 0; // 6b8a31: add ecx, 0x38
        R.push(0xa158ec); // 6b8a34: push 0xa158ec
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b8a39: add edx, 0x38
        R.push((R.ecx >>> 0)); // 6b8a3c: push ecx
        R.push((R.edx >>> 0)); // 6b8a3d: push edx
        R.push((R.eax >>> 0)); // 6b8a3e: push eax
        pc = 0x6b8a5f; continue; // 6b8a3f: jmp 0x6b8a5f
      case 0x6b8a41:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 6b8a41: lea ecx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 6b8a45: push ecx
        R.push(0xa158dc); // 6b8a46: push 0xa158dc
        pc = 0x6b8a4b; continue;
      case 0x6b8a4b:
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8a4b: mov edx, dword ptr [eax + 0x20]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8a4e: mov eax, dword ptr [eax + 0x1c]
        R.ecx = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b8a51: movsx ecx, byte ptr [esp + 0x1b]
        R.edx = (R.add((R.edx >>> 0), 0x38, 32)) | 0; // 6b8a56: add edx, 0x38
        R.eax = (R.add((R.eax >>> 0), 0x38, 32)) | 0; // 6b8a59: add eax, 0x38
        R.push((R.edx >>> 0)); // 6b8a5c: push edx
        R.push((R.eax >>> 0)); // 6b8a5d: push eax
        R.push((R.ecx >>> 0)); // 6b8a5e: push ecx
        pc = 0x6b8a5f; continue;
      case 0x6b8a5f:
        R.push(0xa15858); // 6b8a5f: push 0xa15858
        R.push(0xde1f64); // 6b8a64: push 0xde1f64
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 6b8a69: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 6b8a6e: add esp, 0x1c
        R.edx = (((R.esp + 0x220) | 0)) | 0; // 6b8a71: lea edx, [esp + 0x220]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 6b8a78: lea eax, [esp + 0x120]
        R.push((R.edx >>> 0)); // 6b8a7f: push edx
        R.push((R.eax >>> 0)); // 6b8a80: push eax
        R.push((R.esi >>> 0)); // 6b8a81: push esi
        R.push((R.esi >>> 0)); // 6b8a82: push esi
        R.push(0xa15884); // 6b8a83: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b8a88: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b8a8d: add esp, 0x14
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 6b8a90: lea ecx, [esp + 0x220]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 6b8a97: lea edx, [esp + 0x120]
        R.push(0x28c); // 6b8a9e: push 0x28c
        R.push((R.ecx >>> 0)); // 6b8aa3: push ecx
        R.push((R.edx >>> 0)); // 6b8aa4: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b8aa5: call 0x90d130
        R.push((R.eax >>> 0)); // 6b8aaa: push eax
        R.push(0x9870e8); // 6b8aab: push 0x9870e8
        R.push(0xae24d0); // 6b8ab0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b8ab5: call 0x944c9f
        R.push((R.esi >>> 0)); // 6b8aba: push esi
        R.push(0xae24d0); // 6b8abb: push 0xae24d0
        R.push(0x9870e0); // 6b8ac0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b8ac5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b8aca: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 6b8acd: mov dword ptr [0xb67a34], esi
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, 0xffffffff); // 6b8ad3: mov dword ptr [esp + 0x328], 0xffffffff
        pc = 0x6b8ade; continue;
      case 0x6b8ade:
        R.eax = (((R.m.u8(((R.esp + 0x4a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b8ade: movsx eax, byte ptr [esp + 0x4a]
        R.ecx = (((R.m.u8(((R.esp + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b8ae3: movsx ecx, byte ptr [esp + 0x4b]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b8ae8: add eax, ecx
        R.sub((R.eax >>> 0), 0x5, 32); // 6b8aea: cmp eax, 5
        if (!R.cL) { pc = 0x6b8af9; continue; } // 6b8aed: jge 0x6b8af9
        pc = 0x6b8aef; continue;
      case 0x6b8aef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8aef: mov al, byte ptr [ebp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8af2: test al, al
        if (!R.zf) { pc = 0x6b8af9; continue; } // 6b8af4: jne 0x6b8af9
        pc = 0x6b8af6; continue;
      case 0x6b8af6:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1); // 6b8af6: mov byte ptr [ebx], 1
        pc = 0x6b8af9; continue;
      case 0x6b8af9:
        R.ecx = (0xc71) | 0; // 6b8af9: mov ecx, 0xc71
        R.esi = (((R.ebx + 0x91e2) | 0)) | 0; // 6b8afe: lea esi, [ebx + 0x91e2]
        R.edi = (((R.ebx + 0xc3a8) | 0)) | 0; // 6b8b04: lea edi, [ebx + 0xc3a8]
        R.eax = (0x6e) | 0; // 6b8b0a: mov eax, 0x6e
        R.str('rep movsd'); // 6b8b0f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6b8b11: movsw word ptr es:[edi], word ptr [esi]
        R.m.w16(((R.ebx + 0x1ce) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b8b13: mov word ptr [ebx + 0x1ce], ax
        R.m.w16(((R.ebx + 0x1d0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6b8b1a: mov word ptr [ebx + 0x1d0], ax
        R.m.w32(((R.ebx + 0x8f7a) | 0) >>> 0, 0x0); // 6b8b21: mov dword ptr [ebx + 0x8f7a], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x8eba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8b2b: mov al, byte ptr [ebx + 0x8eba]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8b31: test al, al
        if (R.zf) { pc = 0x6b8b58; continue; } // 6b8b33: je 0x6b8b58
        pc = 0x6b8b35; continue;
      case 0x6b8b35:
        R.m.w8(((R.ebx) | 0) >>> 0, 0x1); // 6b8b35: mov byte ptr [ebx], 1
        R.m.w8(((R.ebx + 0x8e9d) | 0) >>> 0, 0x0); // 6b8b38: mov byte ptr [ebx + 0x8e9d], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b8b3f: xor al, al
        R.ecx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 6b8b41: mov ecx, dword ptr [esp + 0x320]
        /* fs */ // 6b8b48: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 6b8b4f: pop edi
        R.esi = (R.pop()) | 0; // 6b8b50: pop esi
        R.ebx = (R.pop()) | 0; // 6b8b51: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6b8b52: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6b8b54: pop ebp
        return R.ret(4); // 6b8b55: ret 0x10
      case 0x6b8b58:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6b8b58: mov eax, dword ptr [ebp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8b5b: test eax, eax
        if (R.zf) { pc = 0x6b8b6e; continue; } // 6b8b5d: je 0x6b8b6e
        pc = 0x6b8b5f; continue;
      case 0x6b8b5f:
        R.m.w32(((R.ebx + 0x8f7a) | 0) >>> 0, (R.eax >>> 0)); // 6b8b5f: mov dword ptr [ebx + 0x8f7a], eax
        R.m.w8(((R.ebx + 0x8e9d) | 0) >>> 0, 0x0); // 6b8b65: mov byte ptr [ebx + 0x8e9d], 0
        pc = 0x6b8bc1; continue; // 6b8b6c: jmp 0x6b8bc1
      case 0x6b8b6e:
        R.push(0x2db1); // 6b8b6e: push 0x2db1
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b8b73: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b8b78: add esp, 4
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6b8b7b: mov dword ptr [esp + 0x50], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8b7f: test eax, eax
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, 0x2); // 6b8b81: mov dword ptr [esp + 0x328], 2
        if (R.zf) { pc = 0x6b8b9e; continue; } // 6b8b8c: je 0x6b8b9e
        pc = 0x6b8b8e; continue;
      case 0x6b8b8e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8b8e: mov dl, byte ptr [ebx + 0x8ebb]
        R.ecx = ((R.eax >>> 0)) | 0; // 6b8b94: mov ecx, eax
        R.push((R.edx >>> 0)); // 6b8b96: push edx
        R.call(0x6d5bf0, { n: 1, thisEcx: true, calleeClean: true }); // 6b8b97: call 0x6d5bf0
        pc = 0x6b8ba0; continue; // 6b8b9c: jmp 0x6b8ba0
      case 0x6b8b9e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8b9e: xor eax, eax
        pc = 0x6b8ba0; continue;
      case 0x6b8ba0:
        R.m.w32(((R.ebx + 0x8f7a) | 0) >>> 0, (R.eax >>> 0)); // 6b8ba0: mov dword ptr [ebx + 0x8f7a], eax
        R.m.w8(((R.ebx + 0x8e9d) | 0) >>> 0, 0x1); // 6b8ba6: mov byte ptr [ebx + 0x8e9d], 1
        R.eax = (R.m.u32(((R.ebx + 0x8f7a) | 0) >>> 0)) | 0; // 6b8bad: mov eax, dword ptr [ebx + 0x8f7a]
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, 0xffffffff); // 6b8bb3: mov dword ptr [esp + 0x328], 0xffffffff
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 6b8bbe: mov byte ptr [eax], 1
        pc = 0x6b8bc1; continue;
      case 0x6b8bc1:
        R.push(0x0); // 6b8bc1: push 0
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b8bc3: mov ecx, ebx
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6b8bc5: call 0x6bbb60
        R.push(0x1); // 6b8bca: push 1
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b8bcc: mov ecx, ebx
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6b8bce: call 0x6bbb60
        R.ecx = ((R.ebx >>> 0)) | 0; // 6b8bd3: mov ecx, ebx
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6b8bd5: call 0x6bbf60
        R.m.w8(((R.ebx + 0x8ea5) | 0) >>> 0, 0x1); // 6b8bda: mov byte ptr [ebx + 0x8ea5], 1
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8be1: mov eax, dword ptr [ebx + 0x4792]
        R.push(0x0); // 6b8be7: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8be9: mov cl, byte ptr [eax + 0x40]
        R.eax = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8bec: mov eax, dword ptr [eax + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b8bef: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b8bf1: sete cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8bf4: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b8bf7: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6b8bfd: push edx
        R.push((R.eax >>> 0)); // 6b8bfe: push eax
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b8bff: call 0x897590
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8c04: movsx eax, al
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b8c07: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8c0e: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b8c10: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8c13: sub ecx, eax
        R.eax = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6b8c15: lea eax, [ebx + ecx*2 + 0x4796]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8c1c: test eax, eax
        if (R.zf) { pc = 0x6b8c6a; continue; } // 6b8c1e: je 0x6b8c6a
        pc = 0x6b8c20; continue;
      case 0x6b8c20:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8c20: mov eax, dword ptr [ebx + 0x4792]
        R.push(0x0); // 6b8c26: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8c28: mov cl, byte ptr [eax + 0x40]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b8c2b: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b8c2d: sete dl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8c30: movsx ecx, dl
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8c33: mov edx, dword ptr [eax + 0x1c]
        R.push((R.ecx >>> 0)); // 6b8c36: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b8c37: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6b8c3d: push edx
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b8c3e: call 0x897590
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8c43: movsx eax, al
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b8c46: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8c4d: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b8c4f: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8c52: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx * 2 + 0x4796) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8c54: mov dl, byte ptr [ebx + ecx*2 + 0x4796]
        R.eax = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6b8c5b: lea eax, [ebx + ecx*2 + 0x4796]
        R.m.w8(((R.ebx + 0xf5cd) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b8c62: mov byte ptr [ebx + 0xf5cd], dl
        pc = 0x6b8c71; continue; // 6b8c68: jmp 0x6b8c71
      case 0x6b8c6a:
        R.m.w8(((R.ebx + 0xf5cd) | 0) >>> 0, 0xff); // 6b8c6a: mov byte ptr [ebx + 0xf5cd], 0xff
        pc = 0x6b8c71; continue;
      case 0x6b8c71:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8c71: mov eax, dword ptr [ebx + 0x4792]
        R.push(0x0); // 6b8c77: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8c79: mov cl, byte ptr [eax + 0x41]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8c7c: mov eax, dword ptr [eax + 0x20]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b8c7f: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b8c81: sete cl
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8c84: movsx edx, cl
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b8c87: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6b8c8d: push edx
        R.push((R.eax >>> 0)); // 6b8c8e: push eax
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b8c8f: call 0x897590
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8c94: movsx eax, al
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b8c97: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8c9e: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b8ca0: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8ca3: sub ecx, eax
        R.eax = (((R.ebx + R.ecx * 2 + 0x6a6e) | 0)) | 0; // 6b8ca5: lea eax, [ebx + ecx*2 + 0x6a6e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8cac: test eax, eax
        if (R.zf) { pc = 0x6b8cfa; continue; } // 6b8cae: je 0x6b8cfa
        pc = 0x6b8cb0; continue;
      case 0x6b8cb0:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8cb0: mov eax, dword ptr [ebx + 0x4792]
        R.push(0x0); // 6b8cb6: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8cb8: mov cl, byte ptr [eax + 0x41]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b8cbb: test cl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b8cbd: sete dl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8cc0: movsx ecx, dl
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6b8cc3: mov edx, dword ptr [eax + 0x20]
        R.push((R.ecx >>> 0)); // 6b8cc6: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b8cc7: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 6b8ccd: push edx
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b8cce: call 0x897590
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b8cd3: movsx eax, al
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b8cd6: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8cdd: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b8cdf: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b8ce2: sub ecx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + R.ecx * 2 + 0x6a6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8ce4: mov dl, byte ptr [ebx + ecx*2 + 0x6a6e]
        R.eax = (((R.ebx + R.ecx * 2 + 0x6a6e) | 0)) | 0; // 6b8ceb: lea eax, [ebx + ecx*2 + 0x6a6e]
        R.m.w8(((R.ebx + 0xf603) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b8cf2: mov byte ptr [ebx + 0xf603], dl
        pc = 0x6b8d01; continue; // 6b8cf8: jmp 0x6b8d01
      case 0x6b8cfa:
        R.m.w8(((R.ebx + 0xf603) | 0) >>> 0, 0xff); // 6b8cfa: mov byte ptr [ebx + 0xf603], 0xff
        pc = 0x6b8d01; continue;
      case 0x6b8d01:
        R.push(0xe); // 6b8d01: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b8d03: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b8d08: add esp, 4
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 6b8d0b: mov dword ptr [esp + 0x50], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8d0f: test eax, eax
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, 0x3); // 6b8d11: mov dword ptr [esp + 0x328], 3
        if (R.zf) { pc = 0x6b8d27; continue; } // 6b8d1c: je 0x6b8d27
        pc = 0x6b8d1e; continue;
      case 0x6b8d1e:
        R.ecx = ((R.eax >>> 0)) | 0; // 6b8d1e: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 6b8d20: call 0x68d020
        pc = 0x6b8d29; continue; // 6b8d25: jmp 0x6b8d29
      case 0x6b8d27:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b8d27: xor eax, eax
        pc = 0x6b8d29; continue;
      case 0x6b8d29:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 6b8d29: or esi, 0xffffffff
        R.m.w32(((R.ebx + 0x478e) | 0) >>> 0, (R.eax >>> 0)); // 6b8d2c: mov dword ptr [ebx + 0x478e], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8d32: test eax, eax
        R.m.w32(((R.esp + 0x328) | 0) >>> 0, (R.esi >>> 0)); // 6b8d34: mov dword ptr [esp + 0x328], esi
        if (R.zf) { pc = 0x6b9748; continue; } // 6b8d3b: je 0x6b9748
        pc = 0x6b8d41; continue;
      case 0x6b8d41:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8d41: mov eax, dword ptr [ebx + 0x4792]
        R.ecx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8d47: mov ecx, dword ptr [eax + 0x1c]
        R.push((R.ecx >>> 0)); // 6b8d4a: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b8d4b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b8d50: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8d53: test eax, eax
        if (!R.zf) { pc = 0x6b9748; continue; } // 6b8d55: jne 0x6b9748
        pc = 0x6b8d5b; continue;
      case 0x6b8d5b:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6b8d5b: cmp byte ptr [ebx], 0
        if (!R.zf) { pc = 0x6b9787; continue; } // 6b8d5e: jne 0x6b9787
        pc = 0x6b8d64; continue;
      case 0x6b8d64:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b8d64: mov edx, dword ptr [ebp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8d67: mov al, byte ptr [edx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8d6a: test al, al
        if (R.zf) { pc = 0x6b9748; continue; } // 6b8d6c: je 0x6b9748
        pc = 0x6b8d72; continue;
      case 0x6b8d72:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8d72: mov eax, dword ptr [ebx + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 6b8d78: mov eax, dword ptr [eax + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8d7b: test eax, eax
        if (R.zf) { pc = 0x6b9748; continue; } // 6b8d7d: je 0x6b9748
        pc = 0x6b8d83; continue;
      case 0x6b8d83:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6b8d83: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b8d89: test ecx, ecx
        if (R.zf) { pc = 0x6b8d9b; continue; } // 6b8d8b: je 0x6b8d9b
        pc = 0x6b8d8d; continue;
      case 0x6b8d8d:
        R.push((R.eax >>> 0)); // 6b8d8d: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6b8d8e: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8d93: test eax, eax
        if (!R.zf) { pc = 0x6b9748; continue; } // 6b8d95: jne 0x6b9748
        pc = 0x6b8d9b; continue;
      case 0x6b8d9b:
        R.m.w32(((R.esp + 0x3d) | 0) >>> 0, (R.esi >>> 0)); // 6b8d9b: mov dword ptr [esp + 0x3d], esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 6b8d9f: mov byte ptr [esp + 0x13], 0
        pc = 0x6b8da4; continue;
      case 0x6b8da4:
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b8da4: movsx ecx, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 6b8da9: mov dword ptr [esp + 0x4c], ecx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 6b8dad: mov dword ptr [esp + 0x44], 0
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b8db5: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b8dbc: sub eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6b8dbe: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b8dc1: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b8dc3: lea ecx, [eax + eax*4]
        R.edx = (((R.ebx + R.ecx * 8 + 0x4796) | 0)) | 0; // 6b8dc6: lea edx, [ebx + ecx*8 + 0x4796]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6b8dcd: mov dword ptr [esp + 0x14], edx
        pc = 0x6b8dd1; continue;
      case 0x6b8dd1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b8dd1: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8dd5: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b8dd8: test cl, cl
        if (R.cL) { pc = 0x6b9716; continue; } // 6b8dda: jl 0x6b9716
        pc = 0x6b8de0; continue;
      case 0x6b8de0:
        R.ecx = ((R.eax >>> 0)) | 0; // 6b8de0: mov ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8de2: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b8de6: test al, al
        R.esi = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6b8de8: mov esi, dword ptr [ecx + 0x69]
        if (R.zf) { pc = 0x6b8df8; continue; } // 6b8deb: je 0x6b8df8
        pc = 0x6b8ded; continue;
      case 0x6b8ded:
        R.edx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8ded: mov edx, dword ptr [ebx + 0x4792]
        R.edi = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6b8df3: mov edi, dword ptr [edx + 0x20]
        pc = 0x6b8e01; continue; // 6b8df6: jmp 0x6b8e01
      case 0x6b8df8:
        R.eax = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b8df8: mov eax, dword ptr [ebx + 0x4792]
        R.edi = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 6b8dfe: mov edi, dword ptr [eax + 0x1c]
        pc = 0x6b8e01; continue;
      case 0x6b8e01:
        R.push((R.edi >>> 0)); // 6b8e01: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 6b8e02: mov dword ptr [esp + 0x20], edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b8e06: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b8e0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8e0e: test eax, eax
        if (!R.zf) { pc = 0x6b9736; continue; } // 6b8e10: jne 0x6b9736
        pc = 0x6b8e16; continue;
      case 0x6b8e16:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 6b8e16: mov eax, dword ptr [edi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8e19: test eax, eax
        if (R.zf) { pc = 0x6b9736; continue; } // 6b8e1b: je 0x6b9736
        pc = 0x6b8e21; continue;
      case 0x6b8e21:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b8e21: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8e24: test eax, eax
        if (R.zf) { pc = 0x6b9716; continue; } // 6b8e26: je 0x6b9716
        pc = 0x6b8e2c; continue;
      case 0x6b8e2c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b8e2c: mov ecx, edi
        R.push((R.ecx >>> 0)); // 6b8e2e: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6b8e2f: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 6b8e35: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b8e36: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8e3b: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6b8e3d: mov dword ptr [esp + 0x24], eax
        if (R.zf) { pc = 0x6b9716; continue; } // 6b8e41: je 0x6b9716
        pc = 0x6b8e47; continue;
      case 0x6b8e47:
        R.push((R.esi >>> 0)); // 6b8e47: push esi
        R.call(0x5481a0, { n: 1, thisEcx: true, calleeClean: false }); // 6b8e48: call 0x5481a0
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b8e4d: mov edi, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b8e51: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 6b8e54: mov ecx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6b8e56: mov dword ptr [esp + 0x18], eax
        R.call(0x717400, { n: 0, thisEcx: true, calleeClean: false }); // 6b8e5a: call 0x717400
        R.ecx = ((R.edi >>> 0)) | 0; // 6b8e5f: mov ecx, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6b8e61: mov dword ptr [esp + 0x20], eax
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6b8e65: call 0x717450
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b8e6a: mov ecx, dword ptr [esp + 0x24]
        R.edi = ((R.eax >>> 0)) | 0; // 6b8e6e: mov edi, eax
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b8e70: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6b8e75: test al, 0x40
        if (!R.zf) { pc = 0x6b8e86; continue; } // 6b8e77: jne 0x6b8e86
        pc = 0x6b8e79; continue;
      case 0x6b8e79:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b8e79: mov edx, dword ptr [esp + 0x24]
        R.logic(R.m.u32(((R.edx + 0x45) | 0) >>> 0) & 0x2000000, 32); // 6b8e7d: test dword ptr [edx + 0x45], 0x2000000
        if (R.zf) { pc = 0x6b8eea; continue; } // 6b8e84: je 0x6b8eea
        pc = 0x6b8e86; continue;
      case 0x6b8e86:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b8e86: mov eax, dword ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b8e8a: test ax, ax
        if (R.zf) { pc = 0x6b8eea; continue; } // 6b8e8d: je 0x6b8eea
        pc = 0x6b8e8f; continue;
      case 0x6b8e8f:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b8e8f: mov ecx, edi
        R.ecx = (R.logic((R.ecx >>> 0) & (R.eax >>> 0), 32)) | 0; // 6b8e91: and ecx, eax
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6b8e93: cmp cx, di
        if (R.zf) { pc = 0x6b8ea5; continue; } // 6b8e96: je 0x6b8ea5
        pc = 0x6b8e98; continue;
      case 0x6b8e98:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b8e98: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.ecx >>> 0)) | 0; // 6b8e9c: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 6b8e9e: and edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6b8ea0: cmp dx, cx
        if (R.zf) { pc = 0x6b8eee; continue; } // 6b8ea3: je 0x6b8eee
        pc = 0x6b8ea5; continue;
      case 0x6b8ea5:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b8ea5: mov eax, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b8ea9: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b8eae: mov dword ptr [esp + 0x37], 0xffffffff
        R.push(0x19); // 6b8eb6: push 0x19
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b8eb8: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8eba: mov al, byte ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6b8ebe: mov dword ptr [esp + 0x30], ecx
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 6b8ec2: mov byte ptr [esp + 0x38], 0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b8ec7: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6b8ec9: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6b8ecd: mov dword ptr [esp + 0x2c], edx
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b8ed1: mov byte ptr [esp + 0x39], al
        R.m.w16(((R.esp + 0x3f) | 0) >>> 0, 0x13); // 6b8ed5: mov word ptr [esp + 0x3f], 0x13
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 6b8edc: mov dword ptr [esp + 0x34], 0
        R.push((R.ecx >>> 0)); // 6b8ee4: push ecx
        pc = 0x6b916f; continue; // 6b8ee5: jmp 0x6b916f
      case 0x6b8eea:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b8eea: mov ecx, dword ptr [esp + 0x20]
        pc = 0x6b8eee; continue;
      case 0x6b8eee:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xc, 8); // 6b8eee: cmp byte ptr [esi + 0x3d], 0xc
        if (R.zf) { pc = 0x6b917a; continue; } // 6b8ef2: je 0x6b917a
        pc = 0x6b8ef8; continue;
      case 0x6b8ef8:
        R.sub(R.m.u16(((R.esp + 0x18) | 0) >>> 0), 0x0, 16); // 6b8ef8: cmp word ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x6b917a; continue; } // 6b8efe: je 0x6b917a
        pc = 0x6b8f04; continue;
      case 0x6b8f04:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b8f04: mov eax, dword ptr [esp + 0x18]
        R.edx = ((R.edi >>> 0)) | 0; // 6b8f08: mov edx, edi
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 6b8f0a: and edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 6b8f0c: cmp dx, di
        if (R.zf) { pc = 0x6b917a; continue; } // 6b8f0f: je 0x6b917a
        pc = 0x6b8f15; continue;
      case 0x6b8f15:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b8f15: mov edx, dword ptr [esp + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 6b8f19: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 6b8f1b: and eax, edx
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 6b8f1d: cmp ax, cx
        if (R.zf) { pc = 0x6b917a; continue; } // 6b8f20: je 0x6b917a
        pc = 0x6b8f26; continue;
      case 0x6b8f26:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1, 16); // 6b8f26: cmp dx, 1
        if (!R.zf) { pc = 0x6b8f33; continue; } // 6b8f2a: jne 0x6b8f33
        pc = 0x6b8f2c; continue;
      case 0x6b8f2c:
        R.ecx = (0x6) | 0; // 6b8f2c: mov ecx, 6
        pc = 0x6b8f96; continue; // 6b8f31: jmp 0x6b8f96
      case 0x6b8f33:
        R.eax = ((R.edi >>> 0)) | 0; // 6b8f33: mov eax, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 6b8f35: or al, 4
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b8f37: test ax, ax
        if (R.zf) { pc = 0x6b8f66; continue; } // 6b8f3a: je 0x6b8f66
        pc = 0x6b8f3c; continue;
      case 0x6b8f3c:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b8f3c: mov ecx, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.ecx + 0x11) | 0) >>> 0), 0xa, 8); // 6b8f3f: cmp byte ptr [ecx + 0x11], 0xa
        if (!R.cL) { pc = 0x6b8f52; continue; } // 6b8f43: jge 0x6b8f52
        pc = 0x6b8f45; continue;
      case 0x6b8f45:
        R.sub(R.m.u8(((R.ecx + 0x12) | 0) >>> 0), 0xa, 8); // 6b8f45: cmp byte ptr [ecx + 0x12], 0xa
        if (!R.cL) { pc = 0x6b8f52; continue; } // 6b8f49: jge 0x6b8f52
        pc = 0x6b8f4b; continue;
      case 0x6b8f4b:
        R.ecx = (0x2) | 0; // 6b8f4b: mov ecx, 2
        pc = 0x6b8f96; continue; // 6b8f50: jmp 0x6b8f96
      case 0x6b8f52:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b8f52: test ax, ax
        if (R.zf) { pc = 0x6b8f66; continue; } // 6b8f55: je 0x6b8f66
        pc = 0x6b8f57; continue;
      case 0x6b8f57:
        R.ecx = ((R.edx >>> 0)) | 0; // 6b8f57: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0x4, 32)) | 0; // 6b8f59: or ecx, 4
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6b8f5c: test cx, cx
        if (R.zf) { pc = 0x6b8f66; continue; } // 6b8f5f: je 0x6b8f66
        pc = 0x6b8f61; continue;
      case 0x6b8f61:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 6b8f61: or ecx, 0xffffffff
        pc = 0x6b8f96; continue; // 6b8f64: jmp 0x6b8f96
      case 0x6b8f66:
        R.eax = ((R.edi >>> 0)) | 0; // 6b8f66: mov eax, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 6b8f68: or al, 0x10
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b8f6a: test ax, ax
        if (R.zf) { pc = 0x6b8f7d; continue; } // 6b8f6d: je 0x6b8f7d
        pc = 0x6b8f6f; continue;
      case 0x6b8f6f:
        R.ecx = ((R.edx >>> 0)) | 0; // 6b8f6f: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0x10, 32)) | 0; // 6b8f71: or ecx, 0x10
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6b8f74: test cx, cx
        if (R.zf) { pc = 0x6b8f7d; continue; } // 6b8f77: je 0x6b8f7d
        pc = 0x6b8f79; continue;
      case 0x6b8f79:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b8f79: xor ecx, ecx
        pc = 0x6b8f96; continue; // 6b8f7b: jmp 0x6b8f96
      case 0x6b8f7d:
        R.edi = (R.logic((R.edi >>> 0) | 0x40, 32)) | 0; // 6b8f7d: or edi, 0x40
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 6b8f80: test di, di
        if (R.zf) { pc = 0x6b8f91; continue; } // 6b8f83: je 0x6b8f91
        pc = 0x6b8f85; continue;
      case 0x6b8f85:
        R.edx = (R.logic((R.edx >>> 0) | 0x40, 32)) | 0; // 6b8f85: or edx, 0x40
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 6b8f88: test dx, dx
        if (R.zf) { pc = 0x6b8f91; continue; } // 6b8f8b: je 0x6b8f91
        pc = 0x6b8f8d; continue;
      case 0x6b8f8d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b8f8d: xor ecx, ecx
        pc = 0x6b8f96; continue; // 6b8f8f: jmp 0x6b8f96
      case 0x6b8f91:
        R.ecx = (0x1) | 0; // 6b8f91: mov ecx, 1
        pc = 0x6b8f96; continue;
      case 0x6b8f96:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b8f96: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b8f9a: test eax, eax
        if (R.zf) { pc = 0x6b92be; continue; } // 6b8f9c: je 0x6b92be
        pc = 0x6b8fa2; continue;
      case 0x6b8fa2:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b8fa2: mov edx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b8fa5: mov dx, word ptr [edx + 0xb]
        R.sub(((R.edx >>> 0) & 0xffff), 0xcb2, 16); // 6b8fa9: cmp dx, 0xcb2
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 6b8fae: mov dword ptr [esp + 0x20], edx
        if (R.cLE) { pc = 0x6b917a; continue; } // 6b8fb2: jle 0x6b917a
        pc = 0x6b8fb8; continue;
      case 0x6b8fb8:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1d4c, 16); // 6b8fb8: cmp dx, 0x1d4c
        if (!R.cLE) { pc = 0x6b8fe5; continue; } // 6b8fbd: jg 0x6b8fe5
        pc = 0x6b8fbf; continue;
      case 0x6b8fbf:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6b8fbf: movsx ax, byte ptr [esi + 0x57]
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6b8fc4: lea edi, [ecx + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 6b8fc7: shl edi, 2
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6b8fca: add eax, edi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b8fcc: lea eax, [eax + eax*4]
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 6b8fcf: lea edx, [edx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b8fd2: add eax, edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b8fd4: mov edx, dword ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x80) | 0) >>> 0), 16); // 6b8fd8: cmp ax, word ptr [edx + 0x80]
        if (R.cLE) { pc = 0x6b917a; continue; } // 6b8fdf: jle 0x6b917a
        pc = 0x6b8fe5; continue;
      case 0x6b8fe5:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8fe5: mov dl, byte ptr [esi + 0x5b]
        R.sub(((R.edx >>> 0) & 0xff), 0xf, 8); // 6b8fe8: cmp dl, 0xf
        if (!R.cL) { pc = 0x6b917a; continue; } // 6b8feb: jge 0x6b917a
        pc = 0x6b8ff1; continue;
      case 0x6b8ff1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b8ff1: mov al, byte ptr [esi + 0x57]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6b8ff4: cmp al, 5
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b8ff6: mov byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x6b917a; continue; } // 6b8ffa: jle 0x6b917a
        pc = 0x6b9000; continue;
      case 0x6b9000:
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9000: movsx eax, byte ptr [esi + 0x5d]
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9004: movsx edi, dl
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6b9007: add eax, edi
        R.sub((R.eax >>> 0), 0x19, 32); // 6b9009: cmp eax, 0x19
        if (!R.cL) { pc = 0x6b917a; continue; } // 6b900c: jge 0x6b917a
        pc = 0x6b9012; continue;
      case 0x6b9012:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b9012: xor edi, edi
        R.sub(((R.ecx >>> 0) & 0xffff), 0x6, 16); // 6b9014: cmp cx, 6
        if (!R.zf) { pc = 0x6b9021; continue; } // 6b9018: jne 0x6b9021
        pc = 0x6b901a; continue;
      case 0x6b901a:
        R.edi = (0x19) | 0; // 6b901a: mov edi, 0x19
        pc = 0x6b9038; continue; // 6b901f: jmp 0x6b9038
      case 0x6b9021:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2, 16); // 6b9021: cmp cx, 2
        if (!R.zf) { pc = 0x6b902e; continue; } // 6b9025: jne 0x6b902e
        pc = 0x6b9027; continue;
      case 0x6b9027:
        R.edi = (0x5) | 0; // 6b9027: mov edi, 5
        pc = 0x6b9038; continue; // 6b902c: jmp 0x6b9038
      case 0x6b902e:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 6b902e: test cx, cx
        if (!R.zf) { pc = 0x6b9038; continue; } // 6b9031: jne 0x6b9038
        pc = 0x6b9033; continue;
      case 0x6b9033:
        R.edi = (0xfffffffd) | 0; // 6b9033: mov edi, 0xfffffffd
        pc = 0x6b9038; continue;
      case 0x6b9038:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6b9038: cmp dl, 1
        if (!R.zf) { pc = 0x6b9042; continue; } // 6b903b: jne 0x6b9042
        pc = 0x6b903d; continue;
      case 0x6b903d:
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 6b903d: add edi, 0x14
        pc = 0x6b904f; continue; // 6b9040: jmp 0x6b904f
      case 0x6b9042:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6b9042: cmp dl, 6
        if (!R.cL) { pc = 0x6b904c; continue; } // 6b9045: jge 0x6b904c
        pc = 0x6b9047; continue;
      case 0x6b9047:
        R.edi = (R.add((R.edi >>> 0), 0xa, 32)) | 0; // 6b9047: add edi, 0xa
        pc = 0x6b904f; continue; // 6b904a: jmp 0x6b904f
      case 0x6b904c:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b904c: add edi, 5
        pc = 0x6b904f; continue;
      case 0x6b904f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b904f: mov eax, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 6b9053: or al, 4
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6b9055: test ax, ax
        if (R.zf) { pc = 0x6b905d; continue; } // 6b9058: je 0x6b905d
        pc = 0x6b905a; continue;
      case 0x6b905a:
        R.edi = (R.sub((R.edi >>> 0), 0x5, 32)) | 0; // 6b905a: sub edi, 5
        pc = 0x6b905d; continue;
      case 0x6b905d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b905d: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6b9061: cmp cl, 1
        if (!R.zf) { pc = 0x6b906b; continue; } // 6b9064: jne 0x6b906b
        pc = 0x6b9066; continue;
      case 0x6b9066:
        R.edi = (R.sub((R.edi >>> 0), 0x3, 32)) | 0; // 6b9066: sub edi, 3
        pc = 0x6b9071; continue; // 6b9069: jmp 0x6b9071
      case 0x6b906b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6b906b: cmp cl, 6
        if (!R.cL) { pc = 0x6b9071; continue; } // 6b906e: jge 0x6b9071
        pc = 0x6b9070; continue;
      case 0x6b9070:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6b9070: dec edi
        pc = 0x6b9071; continue;
      case 0x6b9071:
        R.sub(R.m.u16(((R.esp + 0x20) | 0) >>> 0), 0x186a, 16); // 6b9071: cmp word ptr [esp + 0x20], 0x186a
        if (R.cLE) { pc = 0x6b908c; continue; } // 6b9078: jle 0x6b908c
        pc = 0x6b907a; continue;
      case 0x6b907a:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6b907a: cmp cl, 0xf
        if (R.cLE) { pc = 0x6b9089; continue; } // 6b907d: jle 0x6b9089
        pc = 0x6b907f; continue;
      case 0x6b907f:
        R.sub(((R.edx >>> 0) & 0xff), 0x6, 8); // 6b907f: cmp dl, 6
        if (!R.cL) { pc = 0x6b9089; continue; } // 6b9082: jge 0x6b9089
        pc = 0x6b9084; continue;
      case 0x6b9084:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b9084: add edi, 5
        pc = 0x6b908c; continue; // 6b9087: jmp 0x6b908c
      case 0x6b9089:
        R.edi = (R.add((R.edi >>> 0), 0x3, 32)) | 0; // 6b9089: add edi, 3
        pc = 0x6b908c; continue;
      case 0x6b908c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b908c: mov al, byte ptr [esi + 0x5a]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6b908f: cmp al, 0xa
        if (R.cLE) { pc = 0x6b90a1; continue; } // 6b9091: jle 0x6b90a1
        pc = 0x6b9093; continue;
      case 0x6b9093:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 6b9093: cmp byte ptr [esi + 0x18], 0x18
        if (!R.cL) { pc = 0x6b90a1; continue; } // 6b9097: jge 0x6b90a1
        pc = 0x6b9099; continue;
      case 0x6b9099:
        R.sub(((R.ecx >>> 0) & 0xff), 0xf, 8); // 6b9099: cmp cl, 0xf
        if (R.cLE) { pc = 0x6b90a1; continue; } // 6b909c: jle 0x6b90a1
        pc = 0x6b909e; continue;
      case 0x6b909e:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b909e: add edi, 5
        pc = 0x6b90a1; continue;
      case 0x6b90a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6b90a1: cmp al, 1
        if (!R.zf) { pc = 0x6b90aa; continue; } // 6b90a3: jne 0x6b90aa
        pc = 0x6b90a5; continue;
      case 0x6b90a5:
        R.edi = (R.sub((R.edi >>> 0), 0xa, 32)) | 0; // 6b90a5: sub edi, 0xa
        pc = 0x6b90b1; continue; // 6b90a8: jmp 0x6b90b1
      case 0x6b90aa:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6b90aa: cmp al, 6
        if (!R.cL) { pc = 0x6b90b1; continue; } // 6b90ac: jge 0x6b90b1
        pc = 0x6b90ae; continue;
      case 0x6b90ae:
        R.edi = (R.sub((R.edi >>> 0), 0x5, 32)) | 0; // 6b90ae: sub edi, 5
        pc = 0x6b90b1; continue;
      case 0x6b90b1:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b90b1: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.ecx + 0x45) | 0) >>> 0)) | 0; // 6b90b5: mov eax, dword ptr [ecx + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b90b8: test eax, eax
        if (R.zf) { pc = 0x6b90c1; continue; } // 6b90ba: je 0x6b90c1
        pc = 0x6b90bc; continue;
      case 0x6b90bc:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b90bc: add edi, 5
        pc = 0x6b90d4; continue; // 6b90bf: jmp 0x6b90d4
      case 0x6b90c1:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b90c1: mov ecx, dword ptr [esp + 0x24]
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b90c5: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b90ca: test eax, eax
        if (R.zf) { pc = 0x6b90d1; continue; } // 6b90cc: je 0x6b90d1
        pc = 0x6b90ce; continue;
      case 0x6b90ce:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6b90ce: inc edi
        pc = 0x6b90d4; continue; // 6b90cf: jmp 0x6b90d4
      case 0x6b90d1:
        R.edi = (R.sub((R.edi >>> 0), 0x3, 32)) | 0; // 6b90d1: sub edi, 3
        pc = 0x6b90d4; continue;
      case 0x6b90d4:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b90d4: mov ecx, dword ptr [esp + 0x24]
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 6b90d8: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6b90dd: test al, 0x40
        if (R.zf) { pc = 0x6b90e4; continue; } // 6b90df: je 0x6b90e4
        pc = 0x6b90e1; continue;
      case 0x6b90e1:
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 6b90e1: add edi, 5
        pc = 0x6b90e4; continue;
      case 0x6b90e4:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b90e4: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6b90e8: push edx
        R.push((R.esi >>> 0)); // 6b90e9: push esi
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 6b90ea: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b90ef: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b90f2: test eax, eax
        if (R.zf) { pc = 0x6b90f9; continue; } // 6b90f4: je 0x6b90f9
        pc = 0x6b90f6; continue;
      case 0x6b90f6:
        R.edi = (R.sub((R.edi >>> 0), 0x3, 32)) | 0; // 6b90f6: sub edi, 3
        pc = 0x6b90f9; continue;
      case 0x6b90f9:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b90f9: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6b90fd: mov eax, dword ptr [eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9103: test eax, eax
        if (R.zf) { pc = 0x6b9118; continue; } // 6b9105: je 0x6b9118
        pc = 0x6b9107; continue;
      case 0x6b9107:
        R.push((R.eax >>> 0)); // 6b9107: push eax
        R.push((R.esi >>> 0)); // 6b9108: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 6b9109: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b910e: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9111: test eax, eax
        if (R.zf) { pc = 0x6b9118; continue; } // 6b9113: je 0x6b9118
        pc = 0x6b9115; continue;
      case 0x6b9115:
        R.edi = (R.sub((R.edi >>> 0), 0x5, 32)) | 0; // 6b9115: sub edi, 5
        pc = 0x6b9118; continue;
      case 0x6b9118:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5, 16); // 6b9118: cmp di, 5
        if (R.cLE) { pc = 0x6b917a; continue; } // 6b911c: jle 0x6b917a
        pc = 0x6b911e; continue;
      case 0x6b911e:
        R.push(0x1e); // 6b911e: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9120: call 0x90cfc0
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b9125: movsx ecx, di
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b9128: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b912b: cmp ecx, eax
        if (R.cLE) { pc = 0x6b917a; continue; } // 6b912d: jle 0x6b917a
        pc = 0x6b912f; continue;
      case 0x6b912f:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b912f: mov edx, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b9133: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b9138: mov dword ptr [esp + 0x37], 0xffffffff
        R.push(0x19); // 6b9140: push 0x19
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6b9142: mov eax, dword ptr [edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9144: mov dl, byte ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6b9148: mov dword ptr [esp + 0x30], eax
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 6b914c: mov byte ptr [esp + 0x38], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b9151: mov ecx, dword ptr [esi]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6b9153: lea eax, [esp + 0x2c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6b9157: mov dword ptr [esp + 0x2c], ecx
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b915b: mov byte ptr [esp + 0x39], dl
        R.m.w16(((R.esp + 0x3f) | 0) >>> 0, 0x13); // 6b915f: mov word ptr [esp + 0x3f], 0x13
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x40); // 6b9166: mov dword ptr [esp + 0x34], 0x40
        R.push((R.eax >>> 0)); // 6b916e: push eax
        pc = 0x6b916f; continue;
      case 0x6b916f:
        R.ecx = (R.m.u32(((R.ebx + 0x478e) | 0) >>> 0)) | 0; // 6b916f: mov ecx, dword ptr [ebx + 0x478e]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b9175: call 0x68d0d0
        pc = 0x6b917a; continue;
      case 0x6b917a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b917a: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b917e: test eax, eax
        if (R.zf) { pc = 0x6b92be; continue; } // 6b9180: je 0x6b92be
        pc = 0x6b9186; continue;
      case 0x6b9186:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b9186: mov ecx, dword ptr [esp + 0x14]
        R.push(0x7); // 6b918a: push 7
        R.edi = (R.m.u32(((R.ecx + 0x6d) | 0) >>> 0)) | 0; // 6b918c: mov edi, dword ptr [ecx + 0x6d]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b918f: call 0x90cfc0
        R.edx = (((R.m.u8(((R.edi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9194: movsx edx, byte ptr [edi + 0x2f]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 6b9198: add eax, 6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b919b: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b919e: cmp edx, eax
        if (R.cLE) { pc = 0x6b92be; continue; } // 6b91a0: jle 0x6b92be
        pc = 0x6b91a6; continue;
      case 0x6b91a6:
        R.sub(R.m.u16(((R.edi + 0xb) | 0) >>> 0), 0xea6, 16); // 6b91a6: cmp word ptr [edi + 0xb], 0xea6
        if (R.cLE) { pc = 0x6b92be; continue; } // 6b91ac: jle 0x6b92be
        pc = 0x6b91b2; continue;
      case 0x6b91b2:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0x7, 8); // 6b91b2: cmp byte ptr [esi + 0x5b], 7
        if (!R.cL) { pc = 0x6b92be; continue; } // 6b91b6: jge 0x6b92be
        pc = 0x6b91bc; continue;
      case 0x6b91bc:
        R.push(0xf); // 6b91bc: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b91be: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b91c3: movsx ecx, byte ptr [esi + 0x5b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b91c7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b91ca: cmp ecx, eax
        if (!R.cL) { pc = 0x6b92be; continue; } // 6b91cc: jge 0x6b92be
        pc = 0x6b91d2; continue;
      case 0x6b91d2:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b91d2: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x6d) | 0) >>> 0)) | 0; // 6b91d6: mov eax, dword ptr [edx + 0x6d]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b91d9: movsx ecx, word ptr [eax + 0xb]
        R.push((R.ecx >>> 0)); // 6b91dd: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b91de: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b91e3: mov edx, dword ptr [esp + 0x20]
        R.edi = ((R.eax >>> 0)) | 0; // 6b91e7: mov edi, eax
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b91e9: movsx eax, word ptr [edx + 0x80]
        R.push((R.eax >>> 0)); // 6b91f0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b91f1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b91f6: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6b91f9: cmp edi, eax
        if (R.cLE) { pc = 0x6b92be; continue; } // 6b91fb: jle 0x6b92be
        pc = 0x6b9201; continue;
      case 0x6b9201:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b9201: mov eax, dword ptr [esp + 0x24]
        R.logic(R.m.u32(((R.eax + 0x45) | 0) >>> 0) & 0x2f7a0b, 32); // 6b9205: test dword ptr [eax + 0x45], 0x2f7a0b
        if (R.zf) { pc = 0x6b92be; continue; } // 6b920c: je 0x6b92be
        pc = 0x6b9212; continue;
      case 0x6b9212:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b9212: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b9216: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6b9218: mov dword ptr [esp + 0x2c], edx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b921c: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6b921e: mov dword ptr [esp + 0x28], ecx
        R.edx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 6b9222: mov edx, dword ptr [eax + 0x45]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9225: mov al, byte ptr [esp + 0x13]
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b9229: mov ecx, dword ptr [ebx + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b922f: test al, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6b9231: mov dword ptr [esp + 0x30], edx
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b9235: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b9239: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b923e: mov dword ptr [esp + 0x37], 0xffffffff
        R.m.w16(((R.esp + 0x3b) | 0) >>> 0, 0x1e); // 6b9246: mov word ptr [esp + 0x3b], 0x1e
        if (R.zf) { pc = 0x6b925e; continue; } // 6b924d: je 0x6b925e
        pc = 0x6b924f; continue;
      case 0x6b924f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b924f: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b9252: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b9255: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9257: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9259: sete al
        pc = 0x6b926b; continue; // 6b925c: jmp 0x6b926b
      case 0x6b925e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b925e: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b9261: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b9264: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9266: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9268: sete al
        pc = 0x6b926b; continue;
      case 0x6b926b:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b926b: movsx eax, al
        R.push(0x0); // 6b926e: push 0
        R.push((R.eax >>> 0)); // 6b9270: push eax
        R.push((R.ecx >>> 0)); // 6b9271: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b9272: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b9278: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b927d: movsx ecx, al
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6b9280: mov eax, dword ptr [esp + 0x4c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b9284: mov edi, dword ptr [esp + 0x14]
        R.push(0x19); // 6b9288: push 0x19
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b928a: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6b928d: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b9290: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b9297: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b9299: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b929c: sub ecx, eax
        R.edx = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6b929e: lea edx, [ebx + ecx*2 + 0x4796]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6b92a5: lea ecx, [esp + 0x2c]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6b92a9: cmp edi, edx
        R.push((R.ecx >>> 0)); // 6b92ab: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x478e) | 0) >>> 0)) | 0; // 6b92ac: mov ecx, dword ptr [ebx + 0x478e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b92b2: sete al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b92b5: mov byte ptr [esp + 0x3c], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b92b9: call 0x68d0d0
        pc = 0x6b92be; continue;
      case 0x6b92be:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b92be: mov eax, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b92c1: mov dl, byte ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b92c4: test eax, eax
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6b92c6: mov byte ptr [esp + 0x12], dl
        if (R.zf) { pc = 0x6b9339; continue; } // 6b92ca: je 0x6b9339
        pc = 0x6b92cc; continue;
      case 0x6b92cc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b92cc: mov dl, byte ptr [eax + 0xf]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6b92cf: cmp dl, 0x14
        if (!R.zf) { pc = 0x6b92dd; continue; } // 6b92d2: jne 0x6b92dd
        pc = 0x6b92d4; continue;
      case 0x6b92d4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b92d4: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6b92d8: add cl, 0xfe
        pc = 0x6b92fd; continue; // 6b92db: jmp 0x6b92fd
      case 0x6b92dd:
        R.sub(R.m.u8(((R.eax + 0x11) | 0) >>> 0), 0x14, 8); // 6b92dd: cmp byte ptr [eax + 0x11], 0x14
        if (!R.zf) { pc = 0x6b92eb; continue; } // 6b92e1: jne 0x6b92eb
        pc = 0x6b92e3; continue;
      case 0x6b92e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b92e3: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6b92e7: dec cl
        pc = 0x6b92fd; continue; // 6b92e9: jmp 0x6b92fd
      case 0x6b92eb:
        R.sub(R.m.u8(((R.eax + 0x15) | 0) >>> 0), 0x14, 8); // 6b92eb: cmp byte ptr [eax + 0x15], 0x14
        if (R.zf) { pc = 0x6b92f7; continue; } // 6b92ef: je 0x6b92f7
        pc = 0x6b92f1; continue;
      case 0x6b92f1:
        R.sub(R.m.u8(((R.eax + 0x14) | 0) >>> 0), 0x14, 8); // 6b92f1: cmp byte ptr [eax + 0x14], 0x14
        if (!R.zf) { pc = 0x6b9301; continue; } // 6b92f5: jne 0x6b9301
        pc = 0x6b92f7; continue;
      case 0x6b92f7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b92f7: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b92fb: inc cl
        pc = 0x6b92fd; continue;
      case 0x6b92fd:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b92fd: mov byte ptr [esp + 0x12], cl
        pc = 0x6b9301; continue;
      case 0x6b9301:
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6b9301: cmp dl, 0x14
        if (R.zf) { pc = 0x6b9315; continue; } // 6b9304: je 0x6b9315
        pc = 0x6b9306; continue;
      case 0x6b9306:
        R.sub(R.m.u8(((R.eax + 0x3c) | 0) >>> 0), 0xf, 8); // 6b9306: cmp byte ptr [eax + 0x3c], 0xf
        if (R.cLE) { pc = 0x6b9315; continue; } // 6b930a: jle 0x6b9315
        pc = 0x6b930c; continue;
      case 0x6b930c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b930c: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 6b9310: add cl, 0xfe
        pc = 0x6b9335; continue; // 6b9313: jmp 0x6b9335
      case 0x6b9315:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9315: mov cl, byte ptr [eax + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6b9318: cmp cl, 0xa
        if (R.cLE) { pc = 0x6b9325; continue; } // 6b931b: jle 0x6b9325
        pc = 0x6b931d; continue;
      case 0x6b931d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b931d: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6b9321: dec cl
        pc = 0x6b9335; continue; // 6b9323: jmp 0x6b9335
      case 0x6b9325:
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6b9325: cmp dl, 0x14
        if (R.zf) { pc = 0x6b9339; continue; } // 6b9328: je 0x6b9339
        pc = 0x6b932a; continue;
      case 0x6b932a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6b932a: cmp cl, 6
        if (!R.cL) { pc = 0x6b9339; continue; } // 6b932d: jge 0x6b9339
        pc = 0x6b932f; continue;
      case 0x6b932f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b932f: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b9333: inc cl
        pc = 0x6b9335; continue;
      case 0x6b9335:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6b9335: mov byte ptr [esp + 0x12], cl
        pc = 0x6b9339; continue;
      case 0x6b9339:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9339: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), 0x17, 8); // 6b933d: cmp cl, 0x17
        if (!R.cL) { pc = 0x6b9489; continue; } // 6b9340: jge 0x6b9489
        pc = 0x6b9346; continue;
      case 0x6b9346:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b9346: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6b934c: push 0x40d00000
        R.push(0x1); // 6b9351: push 1
        R.push(0x6); // 6b9353: push 6
        R.push((R.eax >>> 0)); // 6b9355: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6b9356: call 0x7c1e30
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b935b: mov eax, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b935e: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 6b9364: fstp dword ptr [esp + 0x18]
        R.push(0x40d00000); // 6b9368: push 0x40d00000
        R.push(0x11); // 6b936d: push 0x11
        R.push(0x6); // 6b936f: push 6
        R.push((R.eax >>> 0)); // 6b9371: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6b9372: call 0x7c1e30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9377: mov al, byte ptr [esi + 0x5b]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b937a: mov dl, byte ptr [esi + 0x5a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b937d: mov cl, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b9380: add al, dl
        R.m.wf32(((R.esp + 0x50) | 0) >>> 0, R.st[0]); R.fpop(); // 6b9382: fstp dword ptr [esp + 0x50]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b9386: add al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8)) & 0xff) << 0)) | 0; // 6b9388: sub al, 0x1e
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6b938a: cmp al, 4
        if (!R.cL) { pc = 0x6b9392; continue; } // 6b938c: jge 0x6b9392
        pc = 0x6b938e; continue;
      case 0x6b938e:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 6b938e: mov al, 4
        pc = 0x6b93ac; continue; // 6b9390: jmp 0x6b93ac
      case 0x6b9392:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x12, 8); // 6b9392: cmp byte ptr [esp + 0x12], 0x12
        if (!R.cL) { pc = 0x6b93ac; continue; } // 6b9397: jge 0x6b93ac
        pc = 0x6b9399; continue;
      case 0x6b9399:
        R.sub(((R.eax >>> 0) & 0xff), 0x19, 8); // 6b9399: cmp al, 0x19
        if (R.cLE) { pc = 0x6b93ac; continue; } // 6b939b: jle 0x6b93ac
        pc = 0x6b939d; continue;
      case 0x6b939d:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b939d: mov ecx, dword ptr [esi + 0x61]
        R.eax = ((R.eax & 0xffffff00) | (((0x19) & 0xff) << 0)) | 0; // 6b93a0: mov al, 0x19
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b93a2: mov cl, byte ptr [ecx + 0x3c]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6b93a5: cmp cl, 0xa
        if (!R.cL) { pc = 0x6b93ac; continue; } // 6b93a8: jge 0x6b93ac
        pc = 0x6b93aa; continue;
      case 0x6b93aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6b93aa: sub al, cl
        pc = 0x6b93ac; continue;
      case 0x6b93ac:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b93ac: mov ecx, dword ptr [esi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b93af: test ecx, ecx
        if (R.zf) { pc = 0x6b95ec; continue; } // 6b93b1: je 0x6b95ec
        pc = 0x6b93b7; continue;
      case 0x6b93b7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b93b7: mov dl, byte ptr [esi + 0x22]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b93ba: test dl, dl
        if (!R.zf) { pc = 0x6b95ec; continue; } // 6b93bc: jne 0x6b95ec
        pc = 0x6b93c2; continue;
      case 0x6b93c2:
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1b58, 16); // 6b93c2: cmp word ptr [ecx + 0xb], 0x1b58
        if (!R.cL) { pc = 0x6b95ec; continue; } // 6b93c8: jge 0x6b95ec
        pc = 0x6b93ce; continue;
      case 0x6b93ce:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b93ce: mov edi, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), 0xcb2, 16); // 6b93d2: cmp word ptr [edi + 0x80], 0xcb2
        if (R.cLE) { pc = 0x6b95ec; continue; } // 6b93db: jle 0x6b95ec
        pc = 0x6b93e1; continue;
      case 0x6b93e1:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b93e1: movsx ecx, al
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 6b93e4: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 6b93e8: fild dword ptr [esp + 0x20]
        R.fcom(R.st[0], R.f32(((R.esp + 0x18) | 0))); R.fpop(); // 6b93ec: fcomp dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b93f0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b93f2: test ah, 1
        if (R.zf) { pc = 0x6b95ec; continue; } // 6b93f5: je 0x6b95ec
        pc = 0x6b93fb; continue;
      case 0x6b93fb:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 6b93fb: mov edx, dword ptr [ebp + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b93fe: mov al, byte ptr [edx + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9401: test al, al
        if (R.zf) { pc = 0x6b95ec; continue; } // 6b9403: je 0x6b95ec
        pc = 0x6b9409; continue;
      case 0x6b9409:
        R.push((R.ecx >>> 0)); // 6b9409: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b940a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b940f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9412: test eax, eax
        if (!R.zf) { pc = 0x6b95ec; continue; } // 6b9414: jne 0x6b95ec
        pc = 0x6b941a; continue;
      case 0x6b941a:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b941a: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6b9420: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b9423: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b9429: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b942b: test ah, 0x40
        if (!R.zf) { pc = 0x6b9438; continue; } // 6b942e: jne 0x6b9438
        pc = 0x6b9430; continue;
      case 0x6b9430:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6b9430: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6b9433: fdiv qword ptr [ecx + 0x18]
        pc = 0x6b943e; continue; // 6b9436: jmp 0x6b943e
      case 0x6b9438:
        R.fpush(6.8); // 6b9438: fld qword ptr [0x968998]
        pc = 0x6b943e; continue;
      case 0x6b943e:
        R.fpush(R.f32(((R.esp + 0x50) | 0))); // 6b943e: fld dword ptr [esp + 0x50]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 6b9442: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b9444: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b9446: test ah, 1
        R.fpop(); // 6b9449: fstp st(0)
        if (R.zf) { pc = 0x6b95ec; continue; } // 6b944b: je 0x6b95ec
        pc = 0x6b9451; continue;
      case 0x6b9451:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6b9451: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b9453: mov edx, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6b9457: mov dword ptr [esp + 0x2c], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b945b: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6b945d: mov dword ptr [esp + 0x28], ecx
        R.eax = (R.m.u32(((R.edx + 0x45) | 0) >>> 0)) | 0; // 6b9461: mov eax, dword ptr [edx + 0x45]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 6b9464: mov dword ptr [esp + 0x30], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9468: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b946c: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b9470: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b9475: mov dword ptr [esp + 0x37], 0xffffffff
        R.m.w16(((R.esp + 0x3b) | 0) >>> 0, 0x5); // 6b947d: mov word ptr [esp + 0x3b], 5
        pc = 0x6b956f; continue; // 6b9484: jmp 0x6b956f
      case 0x6b9489:
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 6b9489: cmp cl, 0x20
        if (R.cLE) { pc = 0x6b95ec; continue; } // 6b948c: jle 0x6b95ec
        pc = 0x6b9492; continue;
      case 0x6b9492:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b9492: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 6b9498: push 0x40d00000
        R.push(0x1); // 6b949d: push 1
        R.push(0x6); // 6b949f: push 6
        R.push((R.eax >>> 0)); // 6b94a1: push eax
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6b94a2: call 0x7c1e30
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b94a7: mov edx, dword ptr [esi + 0x61]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b94aa: mov ecx, dword ptr [0xb74350]
        R.m.wf32(((R.esp + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 6b94b0: fstp dword ptr [esp + 0x20]
        R.push(0x40d00000); // 6b94b4: push 0x40d00000
        R.push(0x11); // 6b94b9: push 0x11
        R.push(0x6); // 6b94bb: push 6
        R.push((R.edx >>> 0)); // 6b94bd: push edx
        R.call(0x7c1e30, { n: 4, thisEcx: true, calleeClean: true, float: true }); // 6b94be: call 0x7c1e30
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6b94c3: fld dword ptr [esp + 0x20]
        R.fcom(R.st[0], 2.0); R.fpop(); // 6b94c7: fcomp dword ptr [0x9689a8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b94cd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b94cf: test ah, 0x41
        if (!R.zf) { pc = 0x6b95ea; continue; } // 6b94d2: jne 0x6b95ea
        pc = 0x6b94d8; continue;
      case 0x6b94d8:
        R.fpush(R.f32(((R.esp + 0x20) | 0))); // 6b94d8: fld dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.1; // 6b94dc: fmul qword ptr [0x967880]
        R.fcom(R.st[0], 1.0); // 6b94e2: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b94e8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6b94ea: test ah, 1
        if (!R.zf) { pc = 0x6b94f7; continue; } // 6b94ed: jne 0x6b94f7
        pc = 0x6b94ef; continue;
      case 0x6b94ef:
        R.fpop(); // 6b94ef: fstp st(0)
        R.fpush(1.0); // 6b94f1: fld qword ptr [0x967890]
        pc = 0x6b94f7; continue;
      case 0x6b94f7:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 6b94f7: mov ecx, dword ptr [0xb74350]
        R.fpush(R.f64(((R.ecx + 0x18) | 0))); // 6b94fd: fld qword ptr [ecx + 0x18]
        R.fcom(R.st[0], 0.0); R.fpop(); // 6b9500: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b9506: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6b9508: test ah, 0x40
        if (!R.zf) { pc = 0x6b9515; continue; } // 6b950b: jne 0x6b9515
        pc = 0x6b950d; continue;
      case 0x6b950d:
        R.fpush(R.f64(((R.ecx + 0x10) | 0))); // 6b950d: fld qword ptr [ecx + 0x10]
        R.st[0] = R.st[0] / R.f64(((R.ecx + 0x18) | 0)); // 6b9510: fdiv qword ptr [ecx + 0x18]
        pc = 0x6b951b; continue; // 6b9513: jmp 0x6b951b
      case 0x6b9515:
        R.fpush(6.8); // 6b9515: fld qword ptr [0x968998]
        pc = 0x6b951b; continue;
      case 0x6b951b:
        R.st[0] = R.st[0] - 1.0; // 6b951b: fsub qword ptr [0x967890]
        R.st[0] = R.st[0] + R.st[1]; // 6b9521: fadd st(1)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 6b9523: fxch st(2)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 6b9525: fxch st(1)
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 6b9527: fxch st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6b9529: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6b952b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6b952d: test ah, 0x41
        R.fpop(); // 6b9530: fstp st(0)
        if (!R.zf) { pc = 0x6b95ec; continue; } // 6b9532: jne 0x6b95ec
        pc = 0x6b9538; continue;
      case 0x6b9538:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b9538: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b953c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b953e: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 6b9542: mov dword ptr [esp + 0x2c], ecx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b9546: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6b9548: mov dword ptr [esp + 0x28], edx
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 6b954c: mov ecx, dword ptr [eax + 0x45]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b954f: mov al, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 6b9553: mov dword ptr [esp + 0x30], ecx
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b9557: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b955b: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b9560: mov dword ptr [esp + 0x37], 0xffffffff
        R.m.w16(((R.esp + 0x3b) | 0) >>> 0, 0x4); // 6b9568: mov word ptr [esp + 0x3b], 4
        pc = 0x6b956f; continue;
      case 0x6b956f:
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b956f: mov ecx, dword ptr [ebx + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9575: test al, al
        if (R.zf) { pc = 0x6b9588; continue; } // 6b9577: je 0x6b9588
        pc = 0x6b9579; continue;
      case 0x6b9579:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9579: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b957c: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b957f: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9581: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9583: sete al
        pc = 0x6b9595; continue; // 6b9586: jmp 0x6b9595
      case 0x6b9588:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9588: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b958b: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b958e: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b9590: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b9592: sete al
        pc = 0x6b9595; continue;
      case 0x6b9595:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b9595: movsx edx, al
        R.push(0x0); // 6b9598: push 0
        R.push((R.edx >>> 0)); // 6b959a: push edx
        R.push((R.ecx >>> 0)); // 6b959b: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b959c: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b95a2: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b95a7: movsx ecx, al
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6b95aa: mov eax, dword ptr [esp + 0x4c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b95ae: mov edi, dword ptr [esp + 0x14]
        R.push(0x19); // 6b95b2: push 0x19
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b95b4: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6b95b7: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b95ba: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b95c1: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b95c3: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b95c6: sub ecx, eax
        R.edx = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6b95c8: lea edx, [ebx + ecx*2 + 0x4796]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6b95cf: lea ecx, [esp + 0x2c]
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 6b95d3: cmp edi, edx
        R.push((R.ecx >>> 0)); // 6b95d5: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x478e) | 0) >>> 0)) | 0; // 6b95d6: mov ecx, dword ptr [ebx + 0x478e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b95dc: sete al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b95df: mov byte ptr [esp + 0x3c], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b95e3: call 0x68d0d0
        pc = 0x6b95ec; continue; // 6b95e8: jmp 0x6b95ec
      case 0x6b95ea:
        R.fpop(); // 6b95ea: fstp st(0)
        pc = 0x6b95ec; continue;
      case 0x6b95ec:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b95ec: movsx edx, byte ptr [esi + 0x5d]
        R.push((R.edx >>> 0)); // 6b95f0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b95f1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b95f6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b95f9: test eax, eax
        if (!R.zf) { pc = 0x6b9716; continue; } // 6b95fb: jne 0x6b9716
        pc = 0x6b9601; continue;
      case 0x6b9601:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 6b9601: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u8(((R.eax + 0x25) | 0) >>> 0), 0xf, 8); // 6b9604: cmp byte ptr [eax + 0x25], 0xf
        if (R.cLE) { pc = 0x6b9716; continue; } // 6b9608: jle 0x6b9716
        pc = 0x6b960e; continue;
      case 0x6b960e:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 6b960e: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 6b9611: mov edx, dword ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 6b9614: push ecx
        R.push((R.edx >>> 0)); // 6b9615: push edx
        R.ecx = (0xae2c90) | 0; // 6b9616: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 6b961b: call 0x54cdb0
        R.push(0xc8); // 6b9620: push 0xc8
        R.edi = ((R.eax >>> 0)) | 0; // 6b9625: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9627: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 6b962c: add eax, 0x32
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b962f: add esp, 4
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 6b9632: cmp edi, eax
        if (R.cLE) { pc = 0x6b9716; continue; } // 6b9634: jle 0x6b9716
        pc = 0x6b963a; continue;
      case 0x6b963a:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 0x17, 8); // 6b963a: cmp byte ptr [esp + 0x12], 0x17
        if (R.cLE) { pc = 0x6b9716; continue; } // 6b963f: jle 0x6b9716
        pc = 0x6b9645; continue;
      case 0x6b9645:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6b9645: mov edi, dword ptr [esp + 0x24]
        R.push(0x4); // 6b9649: push 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b964b: mov al, byte ptr [edi + 0x3f]
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b964e: mov byte ptr [esp + 0x16], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b9652: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b9657: movsx ecx, byte ptr [esp + 0x16]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6b965c: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b965f: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b9662: cmp ecx, eax
        if (R.cLE) { pc = 0x6b9716; continue; } // 6b9664: jle 0x6b9716
        pc = 0x6b966a; continue;
      case 0x6b966a:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b966a: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6b966e: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 6b9670: mov dword ptr [esp + 0x2c], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b9674: mov ecx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9676: mov al, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 6b967a: mov dword ptr [esp + 0x28], ecx
        R.edx = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 6b967e: mov edx, dword ptr [edi + 0x45]
        R.ecx = (R.m.u32(((R.ebx + 0x4792) | 0) >>> 0)) | 0; // 6b9681: mov ecx, dword ptr [ebx + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b9687: test al, al
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 6b9689: mov dword ptr [esp + 0x30], edx
        R.m.w8(((R.esp + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b968d: mov byte ptr [esp + 0x35], al
        R.m.w8(((R.esp + 0x36) | 0) >>> 0, 0x0); // 6b9691: mov byte ptr [esp + 0x36], 0
        R.m.w32(((R.esp + 0x37) | 0) >>> 0, 0xffffffff); // 6b9696: mov dword ptr [esp + 0x37], 0xffffffff
        R.m.w16(((R.esp + 0x3b) | 0) >>> 0, 0x6); // 6b969e: mov word ptr [esp + 0x3b], 6
        if (R.zf) { pc = 0x6b96b6; continue; } // 6b96a5: je 0x6b96b6
        pc = 0x6b96a7; continue;
      case 0x6b96a7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b96a7: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6b96aa: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b96ad: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b96af: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b96b1: sete al
        pc = 0x6b96c3; continue; // 6b96b4: jmp 0x6b96c3
      case 0x6b96b6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b96b6: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b96b9: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b96bc: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6b96be: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b96c0: sete al
        pc = 0x6b96c3; continue;
      case 0x6b96c3:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b96c3: movsx eax, al
        R.push(0x0); // 6b96c6: push 0
        R.push((R.eax >>> 0)); // 6b96c8: push eax
        R.push((R.ecx >>> 0)); // 6b96c9: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6b96ca: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6b96d0: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b96d5: movsx ecx, al
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6b96d8: mov eax, dword ptr [esp + 0x4c]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b96dc: mov esi, dword ptr [esp + 0x14]
        R.push(0x19); // 6b96e0: push 0x19
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b96e2: lea edx, [eax + eax*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6b96e5: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b96e8: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b96ef: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6b96f1: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b96f4: sub ecx, eax
        R.edx = (((R.ebx + R.ecx * 2 + 0x4796) | 0)) | 0; // 6b96f6: lea edx, [ebx + ecx*2 + 0x4796]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 6b96fd: lea ecx, [esp + 0x2c]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 6b9701: cmp esi, edx
        R.push((R.ecx >>> 0)); // 6b9703: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x478e) | 0) >>> 0)) | 0; // 6b9704: mov ecx, dword ptr [ebx + 0x478e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6b970a: sete al
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b970d: mov byte ptr [esp + 0x3c], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 6b9711: call 0x68d0d0
        pc = 0x6b9716; continue;
      case 0x6b9716:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6b9716: mov eax, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b971a: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b971e: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x1be, 32)) | 0; // 6b971f: add edx, 0x1be
        R.sub((R.eax >>> 0), 0x14, 32); // 6b9725: cmp eax, 0x14
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 6b9728: mov dword ptr [esp + 0x44], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6b972c: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x6b8dd1; continue; } // 6b9730: jl 0x6b8dd1
        pc = 0x6b9736; continue;
      case 0x6b9736:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b9736: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6b973a: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b973c: cmp al, 2
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b973e: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x6b8da4; continue; } // 6b9742: jl 0x6b8da4
        pc = 0x6b9748; continue;
      case 0x6b9748:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 6b9748: cmp byte ptr [ebx], 0
        if (!R.zf) { pc = 0x6b9787; continue; } // 6b974b: jne 0x6b9787
        pc = 0x6b974d; continue;
      case 0x6b974d:
        R.push(0x2); // 6b974d: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6b974f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b9754: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b9757: test eax, eax
        if (R.zf) { pc = 0x6b976b; continue; } // 6b9759: je 0x6b976b
        pc = 0x6b975b; continue;
      case 0x6b975b:
        R.m.w8(((R.ebx + 0x8eb6) | 0) >>> 0, 0x1); // 6b975b: mov byte ptr [ebx + 0x8eb6], 1
        R.m.w8(((R.ebx + 0x8eae) | 0) >>> 0, 0x0); // 6b9762: mov byte ptr [ebx + 0x8eae], 0
        pc = 0x6b9779; continue; // 6b9769: jmp 0x6b9779
      case 0x6b976b:
        R.m.w8(((R.ebx + 0x8eb6) | 0) >>> 0, 0x0); // 6b976b: mov byte ptr [ebx + 0x8eb6], 0
        R.m.w8(((R.ebx + 0x8eae) | 0) >>> 0, 0x1); // 6b9772: mov byte ptr [ebx + 0x8eae], 1
        pc = 0x6b9779; continue;
      case 0x6b9779:
        R.m.w8(((R.ebx + 0x8eb2) | 0) >>> 0, 0x8); // 6b9779: mov byte ptr [ebx + 0x8eb2], 8
        R.m.w8(((R.ebx + 0x1ca) | 0) >>> 0, 0x0); // 6b9780: mov byte ptr [ebx + 0x1ca], 0
        pc = 0x6b9787; continue;
      case 0x6b9787:
        R.ecx = (R.m.u32(((R.esp + 0x320) | 0) >>> 0)) | 0; // 6b9787: mov ecx, dword ptr [esp + 0x320]
        R.edi = (R.pop()) | 0; // 6b978e: pop edi
        R.esi = (R.pop()) | 0; // 6b978f: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6b9790: mov al, 1
        /* fs */ // 6b9792: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 6b9799: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 6b979a: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 6b979c: pop ebp
        return R.ret(4); // 6b979d: ret 0x10
      default: throw new Error(`f_6b7f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
