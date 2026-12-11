// 0x768cf0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4dc0=4tc, 5481a0=1t, 5e8290=9, 90d130=0, 9302f0=2tc, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_768cf0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x768cf0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x768cf0:
        R.esp = (R.sub((R.esp >>> 0), 0x280, 32)) | 0; // 768cf0: sub esp, 0x280
        R.eax = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 768cf6: mov eax, dword ptr [esp + 0x284]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 768cfd: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebx >>> 0)); // 768d03: push ebx
        R.push((R.ebp >>> 0)); // 768d04: push ebp
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 768d05: mov eax, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.esp + 0x2a0) | 0) >>> 0)) | 0; // 768d08: mov ecx, dword ptr [esp + 0x2a0]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 768d0f: xor bl, bl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 768d11: xor ebp, ebp
        R.push((R.esi >>> 0)); // 768d13: push esi
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 768d14: cmp cl, 2
        R.push((R.edi >>> 0)); // 768d17: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3f28f5c3); // 768d18: mov dword ptr [esp + 0x10], 0x3f28f5c3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 768d20: mov dword ptr [esp + 0x18], ebp
        if (R.zf) { pc = 0x768d30; continue; } // 768d24: je 0x768d30
        pc = 0x768d26; continue;
      case 0x768d26:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 768d26: cmp cl, 3
        if (R.cLE) { pc = 0x768d38; continue; } // 768d29: jle 0x768d38
        pc = 0x768d2b; continue;
      case 0x768d2b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 768d2b: cmp cl, 5
        if (!R.cLE) { pc = 0x768d38; continue; } // 768d2e: jg 0x768d38
        pc = 0x768d30; continue;
      case 0x768d30:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3dcccccd); // 768d30: mov dword ptr [esp + 0x10], 0x3dcccccd
        pc = 0x768d38; continue;
      case 0x768d38:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768d38: cmp eax, ebp
        if (R.zf) { pc = 0x769049; continue; } // 768d3a: je 0x769049
        pc = 0x768d40; continue;
      case 0x768d40:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x1, 8); // 768d40: cmp byte ptr [eax + 0x43], 1
        if (R.zf) { pc = 0x769049; continue; } // 768d44: je 0x769049
        pc = 0x768d4a; continue;
      case 0x768d4a:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 768d4a: mov si, word ptr [eax + 0x3e]
        R.push(0xffffffff); // 768d4e: push -1
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 768d50: dec si
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 768d52: lea edx, [esp + 0x20]
        { const p = BigInt(((R.m.u16(((R.eax + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.esi >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = ((R.esi & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 768d56: imul si, word ptr [eax + 0x3c]
        R.push(0x64); // 768d5b: push 0x64
        R.push((R.edx >>> 0)); // 768d5d: push edx
        R.push((R.ecx >>> 0)); // 768d5e: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 768d5f: mov ecx, dword ptr [eax + 8]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 768d62: mov dword ptr [esp + 0x38], esi
        R.call(0x4a4dc0, { n: 4, thisEcx: true, calleeClean: true }); // 768d66: call 0x4a4dc0
        R.edi = ((R.eax >>> 0)) | 0; // 768d6b: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 768d6d: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768d71: cmp eax, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 768d73: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x7690ab; continue; } // 768d77: je 0x7690ab
        pc = 0x768d7d; continue;
      case 0x768d7d:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 768d7d: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 768d81: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 768d87: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 768d89: test ah, 0x41
        if (!R.zf) { pc = 0x768f41; continue; } // 768d8c: jne 0x768f41
        pc = 0x768d92; continue;
      case 0x768d92:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 768d92: movsx eax, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 768d95: mov dword ptr [esp + 0x14], eax
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 768d99: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 768d9d: fmul dword ptr [esp + 0x10]
        R.ftol(); // 768da1: call 0x945640
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 768da6: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 768daa: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768dae: cmp eax, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 768db0: mov dword ptr [esp + 0x14], ebp
        if (R.cLE) { pc = 0x768f2a; continue; } // 768db4: jle 0x768f2a
        pc = 0x768dba; continue;
      case 0x768dba:
        R.edi = (R.add((R.edi >>> 0), 0xd, 32)) | 0; // 768dba: add edi, 0xd
        pc = 0x768dbd; continue;
      case 0x768dbd:
        R.eax = (R.m.u32(((R.edi + -0x9) | 0) >>> 0)) | 0; // 768dbd: mov eax, dword ptr [edi - 9]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 768dc0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 768dc3: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 768dc6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 768dc9: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 768dce: lea esi, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 768dd1: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768dd5: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768dd7: je 0x768f0a
        pc = 0x768ddd; continue;
      case 0x768ddd:
        R.sub(R.m.u16(((R.esp + 0x2a4) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 768ddd: cmp word ptr [esp + 0x2a4], bp
        if (R.zf) { pc = 0x768e02; continue; } // 768de5: je 0x768e02
        pc = 0x768de7; continue;
      case 0x768de7:
        R.push((R.esi >>> 0)); // 768de7: push esi
        R.call(0x5481a0, { n: 1, thisEcx: true, calleeClean: false }); // 768de8: call 0x5481a0
        R.edx = (R.m.u32(((R.esp + 0x2a8) | 0) >>> 0)) | 0; // 768ded: mov edx, dword ptr [esp + 0x2a8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 768df4: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) & (R.edx >>> 0), 32)) | 0; // 768df7: and eax, edx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 768df9: test ax, ax
        if (R.zf) { pc = 0x768f0a; continue; } // 768dfc: je 0x768f0a
        pc = 0x768e02; continue;
      case 0x768e02:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 768e02: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 768e04: test bl, bl
        if (R.cLE) { pc = 0x768e1b; continue; } // 768e06: jle 0x768e1b
        pc = 0x768e08; continue;
      case 0x768e08:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 768e08: movsx ecx, al
        R.sub(R.m.u32(((R.esp + R.ecx * 4 + 0x38) | 0) >>> 0), (R.esi >>> 0), 32); // 768e0b: cmp dword ptr [esp + ecx*4 + 0x38], esi
        if (R.zf) { pc = 0x768f0a; continue; } // 768e0f: je 0x768f0a
        pc = 0x768e15; continue;
      case 0x768e15:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 768e15: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 768e17: cmp al, bl
        if (R.cL) { pc = 0x768e08; continue; } // 768e19: jl 0x768e08
        pc = 0x768e1b; continue;
      case 0x768e1b:
        R.ecx = (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) << 16 >> 16)) | 0; // 768e1b: movsx ecx, word ptr [esp + 0x24]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 768e20: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 768e22: xor eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768e24: mov dl, byte ptr [edi - 1]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768e27: mov al, byte ptr [edi]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 768e29: sub edx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 768e2b: cmp edx, ecx
        if (R.cL) { pc = 0x768f0a; continue; } // 768e2d: jl 0x768f0a
        pc = 0x768e33; continue;
      case 0x768e33:
        R.ecx = (R.m.u32(((R.esp + 0x2ac) | 0) >>> 0)) | 0; // 768e33: mov ecx, dword ptr [esp + 0x2ac]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 768e3a: cmp ecx, -1
        if (R.zf) { pc = 0x768e52; continue; } // 768e3d: je 0x768e52
        pc = 0x768e3f; continue;
      case 0x768e3f:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 768e3f: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768e42: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768e44: je 0x768f0a
        pc = 0x768e4a; continue;
      case 0x768e4a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 768e4a: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x768f0a; continue; } // 768e4c: jne 0x768f0a
        pc = 0x768e52; continue;
      case 0x768e52:
        R.ecx = (R.m.u32(((R.esp + 0x2b0) | 0) >>> 0)) | 0; // 768e52: mov ecx, dword ptr [esp + 0x2b0]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 768e59: cmp ecx, -1
        if (R.zf) { pc = 0x768e7c; continue; } // 768e5c: je 0x768e7c
        pc = 0x768e5e; continue;
      case 0x768e5e:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 768e5e: mov eax, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768e61: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768e63: je 0x768f0a
        pc = 0x768e69; continue;
      case 0x768e69:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 768e69: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768e6c: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768e6e: je 0x768f0a
        pc = 0x768e74; continue;
      case 0x768e74:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 768e74: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x768f0a; continue; } // 768e76: jne 0x768f0a
        pc = 0x768e7c; continue;
      case 0x768e7c:
        R.ecx = (R.m.u32(((R.esp + 0x2b4) | 0) >>> 0)) | 0; // 768e7c: mov ecx, dword ptr [esp + 0x2b4]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 768e83: cmp ecx, -1
        if (R.zf) { pc = 0x768e93; continue; } // 768e86: je 0x768e93
        pc = 0x768e88; continue;
      case 0x768e88:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 768e88: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768e8b: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768e8d: je 0x768f0a
        pc = 0x768e8f; continue;
      case 0x768e8f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 768e8f: cmp dword ptr [eax], ecx
        if (R.zf) { pc = 0x768f0a; continue; } // 768e91: je 0x768f0a
        pc = 0x768e93; continue;
      case 0x768e93:
        R.ecx = (R.m.u32(((R.esp + 0x2b8) | 0) >>> 0)) | 0; // 768e93: mov ecx, dword ptr [esp + 0x2b8]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 768e9a: cmp ecx, -1
        if (R.zf) { pc = 0x768ebc; continue; } // 768e9d: je 0x768ebc
        pc = 0x768e9f; continue;
      case 0x768e9f:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 768e9f: mov eax, dword ptr [esi + 0x39]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768ea2: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768ea4: je 0x768f0a
        pc = 0x768ea6; continue;
      case 0x768ea6:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 768ea6: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768ea9: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768eab: je 0x768f0a
        pc = 0x768ead; continue;
      case 0x768ead:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 768ead: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x768f0a; continue; } // 768eaf: jne 0x768f0a
        pc = 0x768eb1; continue;
      case 0x768eb1:
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 768eb1: mov eax, dword ptr [esi + 0x1a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 768eb4: cmp eax, ebp
        if (R.zf) { pc = 0x768f0a; continue; } // 768eb6: je 0x768f0a
        pc = 0x768eb8; continue;
      case 0x768eb8:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 768eb8: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x768f0a; continue; } // 768eba: jne 0x768f0a
        pc = 0x768ebc; continue;
      case 0x768ebc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2a0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768ebc: mov al, byte ptr [esp + 0x2a0]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 768ec3: cmp al, 0xff
        if (R.zf) { pc = 0x768ede; continue; } // 768ec5: je 0x768ede
        pc = 0x768ec7; continue;
      case 0x768ec7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768ec7: mov cl, byte ptr [esi + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 768eca: cmp cl, al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 768ecc: mov eax, dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x768ed9; continue; } // 768ed0: jle 0x768ed9
        pc = 0x768ed2; continue;
      case 0x768ed2:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 768ed2: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 768ed3: mov dword ptr [esp + 0x18], eax
        pc = 0x768f0a; continue; // 768ed7: jmp 0x768f0a
      case 0x768ed9:
        R.sub((R.eax >>> 0), 0x3, 32); // 768ed9: cmp eax, 3
        if (R.cL) { pc = 0x768f0a; continue; } // 768edc: jl 0x768f0a
        pc = 0x768ede; continue;
      case 0x768ede:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768ede: mov cl, byte ptr [esp + 0x2a8]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 768ee5: movsx eax, bl
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 768ee8: shl eax, 2
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 768eeb: cmp cl, 2
        R.m.w32(((R.esp + R.eax + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 768eee: mov dword ptr [esp + eax + 0x38], esi
        if (!R.zf) { pc = 0x768eff; continue; } // 768ef2: jne 0x768eff
        pc = 0x768ef4; continue;
      case 0x768ef4:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 768ef4: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768ef6: mov dl, byte ptr [edi + 1]
        R.m.w32(((R.esp + R.eax + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 768ef9: mov dword ptr [esp + eax + 0x2c], edx
        pc = 0x768f03; continue; // 768efd: jmp 0x768f03
      case 0x768eff:
        R.m.w32(((R.esp + R.eax + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 768eff: mov dword ptr [esp + eax + 0x2c], ebp
        pc = 0x768f03; continue;
      case 0x768f03:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 768f03: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 768f05: cmp bl, 3
        if (R.zf) { pc = 0x768f22; continue; } // 768f08: je 0x768f22
        pc = 0x768f0a; continue;
      case 0x768f0a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 768f0a: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 768f0e: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 768f12: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x2d, 32)) | 0; // 768f13: add edi, 0x2d
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 768f16: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 768f18: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x768dbd; continue; } // 768f1c: jl 0x768dbd
        pc = 0x768f22; continue;
      case 0x768f22:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 768f22: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 768f26: mov esi, dword ptr [esp + 0x28]
        pc = 0x768f2a; continue;
      case 0x768f2a:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 768f2a: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 0.1; // 768f2e: fsub qword ptr [0x967880]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 768f34: fstp dword ptr [esp + 0x10]
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 768f38: cmp bl, 3
        if (!R.zf) { pc = 0x768d7d; continue; } // 768f3b: jne 0x768d7d
        pc = 0x768f41; continue;
      case 0x768f41:
        R.push((R.edi >>> 0)); // 768f41: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 768f42: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 768f47: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 768f4a: cmp bl, 3
        if (!R.zf) { pc = 0x7690ab; continue; } // 768f4d: jne 0x7690ab
        pc = 0x768f53; continue;
      case 0x768f53:
        R.eax = (R.m.u32(((R.esp + 0x298) | 0) >>> 0)) | 0; // 768f53: mov eax, dword ptr [esp + 0x298]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 768f5a: xor ebx, ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 768f5c: mov cx, word ptr [eax + 2]
        R.m.w16(((R.esp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 768f60: mov word ptr [esp + 0x44], cx
        pc = 0x768f69; continue; // 768f65: jmp 0x768f69
      case 0x768f67:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 768f67: xor ebp, ebp
        pc = 0x768f69; continue;
      case 0x768f69:
        R.eax = (R.m.u32(((R.esp + R.ebx * 4 + 0x38) | 0) >>> 0)) | 0; // 768f69: mov eax, dword ptr [esp + ebx*4 + 0x38]
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 768f6d: or esi, 0xffffffff
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 768f70: mov ecx, dword ptr [eax + 4]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 768f73: cmp ecx, ebp
        if (R.zf) { pc = 0x768f7c; continue; } // 768f75: je 0x768f7c
        pc = 0x768f77; continue;
      case 0x768f77:
        R.edi = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768f77: mov edi, dword ptr [ecx + 0x33]
        pc = 0x768f7f; continue; // 768f7a: jmp 0x768f7f
      case 0x768f7c:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 768f7c: or edi, 0xffffffff
        pc = 0x768f7f; continue;
      case 0x768f7f:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 768f7f: mov ecx, dword ptr [eax + 8]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 768f82: cmp ecx, ebp
        if (R.zf) { pc = 0x768f8b; continue; } // 768f84: je 0x768f8b
        pc = 0x768f86; continue;
      case 0x768f86:
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768f86: mov edx, dword ptr [ecx + 0x33]
        pc = 0x768f8e; continue; // 768f89: jmp 0x768f8e
      case 0x768f8b:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 768f8b: or edx, 0xffffffff
        pc = 0x768f8e; continue;
      case 0x768f8e:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 768f8e: mov ecx, dword ptr [eax + 0xc]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 768f91: cmp ecx, ebp
        if (R.zf) { pc = 0x768f9a; continue; } // 768f93: je 0x768f9a
        pc = 0x768f95; continue;
      case 0x768f95:
        R.ecx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768f95: mov ecx, dword ptr [ecx + 0x33]
        pc = 0x768f9d; continue; // 768f98: jmp 0x768f9d
      case 0x768f9a:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 768f9a: or ecx, 0xffffffff
        pc = 0x768f9d; continue;
      case 0x768f9d:
        R.ebp = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 768f9d: mov ebp, dword ptr [eax + 0x39]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 768fa0: test ebp, ebp
        if (R.zf) { pc = 0x768fa7; continue; } // 768fa2: je 0x768fa7
        pc = 0x768fa4; continue;
      case 0x768fa4:
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 768fa4: mov esi, dword ptr [ebp]
        pc = 0x768fa7; continue;
      case 0x768fa7:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 768fa7: test ebx, ebx
        if (!R.zf) { pc = 0x768fcf; continue; } // 768fa9: jne 0x768fcf
        pc = 0x768fab; continue;
      case 0x768fab:
        R.m.w32(((R.esp + 0x4a) | 0) >>> 0, (R.edx >>> 0)); // 768fab: mov dword ptr [esp + 0x4a], edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 768faf: mov edx, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x46) | 0) >>> 0, (R.edi >>> 0)); // 768fb3: mov dword ptr [esp + 0x46], edi
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.ecx >>> 0)); // 768fb7: mov dword ptr [esp + 0x4e], ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 768fbb: mov ecx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x5a) | 0) >>> 0, (R.esi >>> 0)); // 768fbf: mov dword ptr [esp + 0x5a], esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 768fc3: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, (R.ecx >>> 0)); // 768fc5: mov dword ptr [esp + 0x56], ecx
        R.m.w32(((R.esp + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 768fc9: mov dword ptr [esp + 0x52], eax
        pc = 0x76901f; continue; // 768fcd: jmp 0x76901f
      case 0x768fcf:
        R.sub((R.ebx >>> 0), 0x1, 32); // 768fcf: cmp ebx, 1
        if (!R.zf) { pc = 0x768ff8; continue; } // 768fd2: jne 0x768ff8
        pc = 0x768fd4; continue;
      case 0x768fd4:
        R.m.w32(((R.esp + 0x62) | 0) >>> 0, (R.edx >>> 0)); // 768fd4: mov dword ptr [esp + 0x62], edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 768fd8: mov edx, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x5e) | 0) >>> 0, (R.edi >>> 0)); // 768fdc: mov dword ptr [esp + 0x5e], edi
        R.m.w32(((R.esp + 0x66) | 0) >>> 0, (R.ecx >>> 0)); // 768fe0: mov dword ptr [esp + 0x66], ecx
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 768fe4: mov ecx, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x72) | 0) >>> 0, (R.esi >>> 0)); // 768fe8: mov dword ptr [esp + 0x72], esi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 768fec: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x6e) | 0) >>> 0, (R.ecx >>> 0)); // 768fee: mov dword ptr [esp + 0x6e], ecx
        R.m.w32(((R.esp + 0x6a) | 0) >>> 0, (R.eax >>> 0)); // 768ff2: mov dword ptr [esp + 0x6a], eax
        pc = 0x76901f; continue; // 768ff6: jmp 0x76901f
      case 0x768ff8:
        R.m.w32(((R.esp + 0x76) | 0) >>> 0, (R.edi >>> 0)); // 768ff8: mov dword ptr [esp + 0x76], edi
        R.m.w32(((R.esp + 0x7a) | 0) >>> 0, (R.edx >>> 0)); // 768ffc: mov dword ptr [esp + 0x7a], edx
        R.m.w32(((R.esp + 0x7e) | 0) >>> 0, (R.ecx >>> 0)); // 769000: mov dword ptr [esp + 0x7e], ecx
        R.m.w32(((R.esp + 0x8a) | 0) >>> 0, (R.esi >>> 0)); // 769004: mov dword ptr [esp + 0x8a], esi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76900b: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + R.ebx * 4 + 0x2c) | 0) >>> 0)) | 0; // 76900d: mov eax, dword ptr [esp + ebx*4 + 0x2c]
        R.m.w32(((R.esp + 0x82) | 0) >>> 0, (R.edx >>> 0)); // 769011: mov dword ptr [esp + 0x82], edx
        R.m.w32(((R.esp + 0x86) | 0) >>> 0, (R.eax >>> 0)); // 769018: mov dword ptr [esp + 0x86], eax
        pc = 0x76901f; continue;
      case 0x76901f:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 76901f: inc ebx
        R.sub((R.ebx >>> 0), 0x3, 32); // 769020: cmp ebx, 3
        if (R.cL) { pc = 0x768f67; continue; } // 769023: jl 0x768f67
        pc = 0x769029; continue;
      case 0x769029:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 769029: lea ecx, [esp + 0x44]
        R.push(0x1); // 76902d: push 1
        R.push((R.ecx >>> 0)); // 76902f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2a4) | 0) >>> 0)) | 0; // 769030: mov ecx, dword ptr [esp + 0x2a4]
        R.call(0x9302f0, { n: 2, thisEcx: true, calleeClean: true }); // 769037: call 0x9302f0
        R.edi = (R.pop()) | 0; // 76903c: pop edi
        R.esi = (R.pop()) | 0; // 76903d: pop esi
        R.ebp = (R.pop()) | 0; // 76903e: pop ebp
        R.ebx = (R.pop()) | 0; // 76903f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 769040: add esp, 0x280
        return R.ret(10); // 769046: ret 0x28
      case 0x769049:
        R.edx = (((R.esp + 0x90) | 0)) | 0; // 769049: lea edx, [esp + 0x90]
        R.eax = (((R.esp + 0x190) | 0)) | 0; // 769050: lea eax, [esp + 0x190]
        R.push((R.edx >>> 0)); // 769057: push edx
        R.push((R.eax >>> 0)); // 769058: push eax
        R.push((R.ebp >>> 0)); // 769059: push ebp
        R.push((R.ebp >>> 0)); // 76905a: push ebp
        R.push(0xa5b26c); // 76905b: push 0xa5b26c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 769060: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 769065: add esp, 0x14
        R.ecx = (((R.esp + 0x90) | 0)) | 0; // 769068: lea ecx, [esp + 0x90]
        R.edx = (((R.esp + 0x190) | 0)) | 0; // 76906f: lea edx, [esp + 0x190]
        R.push(0x2e1); // 769076: push 0x2e1
        R.push((R.ecx >>> 0)); // 76907b: push ecx
        R.push((R.edx >>> 0)); // 76907c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 76907d: call 0x90d130
        R.push((R.eax >>> 0)); // 769082: push eax
        R.push(0x9870e8); // 769083: push 0x9870e8
        R.push(0xae24d0); // 769088: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 76908d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 769092: push ebp
        R.push(0xae24d0); // 769093: push 0xae24d0
        R.push(0x9870e0); // 769098: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 76909d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7690a2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7690a5: mov dword ptr [0xb67a34], ebp
        pc = 0x7690ab; continue;
      case 0x7690ab:
        R.edi = (R.pop()) | 0; // 7690ab: pop edi
        R.esi = (R.pop()) | 0; // 7690ac: pop esi
        R.ebp = (R.pop()) | 0; // 7690ad: pop ebp
        R.ebx = (R.pop()) | 0; // 7690ae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x280, 32)) | 0; // 7690af: add esp, 0x280
        return R.ret(10); // 7690b5: ret 0x28
      default: throw new Error(`f_768cf0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
