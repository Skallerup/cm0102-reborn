// 0x4a19f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448490=1tc, 4a2ec0=2cf, 4ad680=0t, 4ad7f0=0t, 4b0700=1, 5c6710=1tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a19f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a19f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a19f0:
        R.push((R.ebp >>> 0)); // 4a19f0: push ebp
        R.push((R.esi >>> 0)); // 4a19f1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a19f2: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a19f4: mov eax, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4a19fa: mov ecx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 4a19fd: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a19fe: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a1a04: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1a09: test eax, eax
        R.ebp = (0x1) | 0; // 4a1a0b: mov ebp, 1
        if (!R.zf) { pc = 0x4a1a2f; continue; } // 4a1a10: jne 0x4a1a2f
        pc = 0x4a1a12; continue;
      case 0x4a1a12:
        R.ecx = ((R.esi >>> 0)) | 0; // 4a1a12: mov ecx, esi
        R.call(0x4ad680, { n: 0, thisEcx: true, calleeClean: false }); // 4a1a14: call 0x4ad680
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1a19: test eax, eax
        if (R.zf) { pc = 0x4a1a2f; continue; } // 4a1a1b: je 0x4a1a2f
        pc = 0x4a1a1d; continue;
      case 0x4a1a1d:
        R.sub(R.m.u8(((R.esi + 0x26) | 0) >>> 0), 0x5, 8); // 4a1a1d: cmp byte ptr [esi + 0x26], 5
        if (R.cL) { pc = 0x4a1a2f; continue; } // 4a1a21: jl 0x4a1a2f
        pc = 0x4a1a23; continue;
      case 0x4a1a23:
        R.m.w32(((R.esi + 0x50a) | 0) >>> 0, (R.ebp >>> 0)); // 4a1a23: mov dword ptr [esi + 0x50a], ebp
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebp >>> 0)); // 4a1a29: mov dword ptr [esi + 0x562], ebp
        pc = 0x4a1a2f; continue;
      case 0x4a1a2f:
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1a2f: mov edx, dword ptr [esi + 0x502]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a1a35: mov ecx, dword ptr [0xae2c74]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 4a1a3b: mov eax, dword ptr [edx + 4]
        R.push((R.eax >>> 0)); // 4a1a3e: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a1a3f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1a44: test eax, eax
        if (!R.zf) { pc = 0x4a1b3d; continue; } // 4a1a46: jne 0x4a1b3d
        pc = 0x4a1a4c; continue;
      case 0x4a1a4c:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1a4c: mov ecx, dword ptr [esi + 0x502]
        R.sub(R.m.u8(((R.ecx + 0x42) | 0) >>> 0), 0x4, 8); // 4a1a52: cmp byte ptr [ecx + 0x42], 4
        if (R.zf) { pc = 0x4a1b3d; continue; } // 4a1a56: je 0x4a1b3d
        pc = 0x4a1a5c; continue;
      case 0x4a1a5c:
        R.sub(R.m.u32(((R.esi + 0x2fa) | 0) >>> 0), 0xffffffff, 32); // 4a1a5c: cmp dword ptr [esi + 0x2fa], -1
        if (!R.zf) { pc = 0x4a1abe; continue; } // 4a1a63: jne 0x4a1abe
        pc = 0x4a1a65; continue;
      case 0x4a1a65:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a1a65: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1a68: test eax, eax
        if (R.zf) { pc = 0x4a1abe; continue; } // 4a1a6a: je 0x4a1abe
        pc = 0x4a1a6c; continue;
      case 0x4a1a6c:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x2, 8); // 4a1a6c: cmp byte ptr [esi + 0x18], 2
        if (R.zf) { pc = 0x4a1a93; continue; } // 4a1a70: je 0x4a1a93
        pc = 0x4a1a72; continue;
      case 0x4a1a72:
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x2); // 4a1a72: mov byte ptr [esi + 0x18], 2
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4a1a76: mov dword ptr [0xadae10], esi
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a1a7c: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a1a7f: mov eax, dword ptr [esi + 0xc]
        R.push(0x4ad1a0); // 4a1a82: push 0x4ad1a0
        R.push(0x76); // 4a1a87: push 0x76
        R.push((R.edx >>> 0)); // 4a1a89: push edx
        R.push((R.eax >>> 0)); // 4a1a8a: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a1a8b: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a1a90: add esp, 0x10
        pc = 0x4a1a93; continue;
      case 0x4a1a93:
        R.push((R.edi >>> 0)); // 4a1a93: push edi
        R.edi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a1a94: mov edi, dword ptr [esi + 0xc]
        R.push(0x2); // 4a1a97: push 2
        R.push((R.edi >>> 0)); // 4a1a99: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 4a1a9a: mov ecx, esi
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a1a9c: call 0x4a2ec0
        R.ftol(); // 4a1aa1: call 0x945640
        R.m.w32(((R.esi + 0x2fa) | 0) >>> 0, (R.eax >>> 0)); // 4a1aa6: mov dword ptr [esi + 0x2fa], eax
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a1aac: mov ecx, dword ptr [edi]
        R.m.w32(((R.esi + 0x2fe) | 0) >>> 0, (R.ecx >>> 0)); // 4a1aae: mov dword ptr [esi + 0x2fe], ecx
        R.m.w16(((R.esi + 0x302) | 0) >>> 0, 0x0); // 4a1ab4: mov word ptr [esi + 0x302], 0
        R.edi = (R.pop()) | 0; // 4a1abd: pop edi
        pc = 0x4a1abe; continue;
      case 0x4a1abe:
        R.ecx = (R.m.u32(((R.esi + 0x2fa) | 0) >>> 0)) | 0; // 4a1abe: mov ecx, dword ptr [esi + 0x2fa]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4a1ac4: cmp ecx, -1
        if (R.cLE) { pc = 0x4a1b3d; continue; } // 4a1ac7: jle 0x4a1b3d
        pc = 0x4a1ac9; continue;
      case 0x4a1ac9:
        R.eax = (R.m.u32(((R.esi + 0x91) | 0) >>> 0)) | 0; // 4a1ac9: mov eax, dword ptr [esi + 0x91]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4a1acf: cmp eax, -1
        if (R.zf) { pc = 0x4a1ad8; continue; } // 4a1ad2: je 0x4a1ad8
        pc = 0x4a1ad4; continue;
      case 0x4a1ad4:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4a1ad4: cmp ecx, eax
        if (R.cLE) { pc = 0x4a1b3d; continue; } // 4a1ad6: jle 0x4a1b3d
        pc = 0x4a1ad8; continue;
      case 0x4a1ad8:
        R.edx = (R.m.u32(((R.esi + 0x2fa) | 0) >>> 0)) | 0; // 4a1ad8: mov edx, dword ptr [esi + 0x2fa]
        R.m.w32(((R.esi + 0x91) | 0) >>> 0, (R.edx >>> 0)); // 4a1ade: mov dword ptr [esi + 0x91], edx
        R.eax = (R.m.u32(((R.esi + 0x2fe) | 0) >>> 0)) | 0; // 4a1ae4: mov eax, dword ptr [esi + 0x2fe]
        R.m.w32(((R.esi + 0x95) | 0) >>> 0, (R.eax >>> 0)); // 4a1aea: mov dword ptr [esi + 0x95], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x302) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1af0: mov cx, word ptr [esi + 0x302]
        R.m.w16(((R.esi + 0x99) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a1af7: mov word ptr [esi + 0x99], cx
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1afe: mov edx, dword ptr [esi + 0x502]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1b04: mov ax, word ptr [edx + 0x40]
        R.m.w16(((R.esi + 0x99) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a1b08: mov word ptr [esi + 0x99], ax
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a1b0f: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a1b3d; continue; } // 4a1b17: jl 0x4a1b3d
        pc = 0x4a1b19; continue;
      case 0x4a1b19:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1b19: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a1b1f: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a1b22: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a1b24: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a1b25: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1b2a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1b2d: test eax, eax
        if (R.zf) { pc = 0x4a1b3d; continue; } // 4a1b2f: je 0x4a1b3d
        pc = 0x4a1b31; continue;
      case 0x4a1b31:
        R.m.w32(((R.esi + 0x526) | 0) >>> 0, (R.ebp >>> 0)); // 4a1b31: mov dword ptr [esi + 0x526], ebp
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebp >>> 0)); // 4a1b37: mov dword ptr [esi + 0x562], ebp
        pc = 0x4a1b3d; continue;
      case 0x4a1b3d:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1b3d: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a1b43: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 4a1b46: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 4a1b4c: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 4a1b4d: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1b52: test eax, eax
        if (!R.zf) { pc = 0x4a1c41; continue; } // 4a1b54: jne 0x4a1c41
        pc = 0x4a1b5a; continue;
      case 0x4a1b5a:
        R.fpush(R.f32(((R.esi + 0x418) | 0))); // 4a1b5a: fld dword ptr [esi + 0x418]
        R.fcom(R.st[0], -1.0); R.fpop(); // 4a1b60: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a1b66: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4a1b68: test ah, 0x40
        if (R.zf) { pc = 0x4a1b74; continue; } // 4a1b6b: je 0x4a1b74
        pc = 0x4a1b6d; continue;
      case 0x4a1b6d:
        R.ecx = ((R.esi >>> 0)) | 0; // 4a1b6d: mov ecx, esi
        R.call(0x4ad7f0, { n: 0, thisEcx: true, calleeClean: false }); // 4a1b6f: call 0x4ad7f0
        pc = 0x4a1b74; continue;
      case 0x4a1b74:
        R.fpush(R.f32(((R.esi + 0x418) | 0))); // 4a1b74: fld dword ptr [esi + 0x418]
        R.fcom(R.st[0], -1.0); R.fpop(); // 4a1b7a: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a1b80: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a1b82: test ah, 0x41
        if (!R.zf) { pc = 0x4a1c41; continue; } // 4a1b85: jne 0x4a1c41
        pc = 0x4a1b8b; continue;
      case 0x4a1b8b:
        R.fpush(R.f32(((R.esi + 0x1af) | 0))); // 4a1b8b: fld dword ptr [esi + 0x1af]
        R.fcom(R.st[0], -1.0); R.fpop(); // 4a1b91: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a1b97: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4a1b99: test ah, 0x40
        if (!R.zf) { pc = 0x4a1bb5; continue; } // 4a1b9c: jne 0x4a1bb5
        pc = 0x4a1b9e; continue;
      case 0x4a1b9e:
        R.fpush(R.f32(((R.esi + 0x418) | 0))); // 4a1b9e: fld dword ptr [esi + 0x418]
        R.fcom(R.st[0], R.f32(((R.esi + 0x1af) | 0))); R.fpop(); // 4a1ba4: fcomp dword ptr [esi + 0x1af]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a1baa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4a1bac: test ah, 0x41
        if (!R.zf) { pc = 0x4a1c41; continue; } // 4a1baf: jne 0x4a1c41
        pc = 0x4a1bb5; continue;
      case 0x4a1bb5:
        R.eax = (R.m.u32(((R.esi + 0x418) | 0) >>> 0)) | 0; // 4a1bb5: mov eax, dword ptr [esi + 0x418]
        R.ecx = (((R.esi + 0x41c) | 0)) | 0; // 4a1bbb: lea ecx, [esi + 0x41c]
        R.push((R.ecx >>> 0)); // 4a1bc1: push ecx
        R.ecx = (((R.esi + 0x1b3) | 0)) | 0; // 4a1bc2: lea ecx, [esi + 0x1b3]
        R.m.w32(((R.esi + 0x1af) | 0) >>> 0, (R.eax >>> 0)); // 4a1bc8: mov dword ptr [esi + 0x1af], eax
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 4a1bce: call 0x448490
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x434) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a1bd3: mov dl, byte ptr [esi + 0x434]
        R.m.w8(((R.esi + 0x1cb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a1bd9: mov byte ptr [esi + 0x1cb], dl
        R.eax = (R.m.u32(((R.esi + 0x435) | 0) >>> 0)) | 0; // 4a1bdf: mov eax, dword ptr [esi + 0x435]
        R.m.w32(((R.esi + 0x1cc) | 0) >>> 0, (R.eax >>> 0)); // 4a1be5: mov dword ptr [esi + 0x1cc], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x439) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1beb: mov cx, word ptr [esi + 0x439]
        R.m.w16(((R.esi + 0x1d0) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4a1bf2: mov word ptr [esi + 0x1d0], cx
        R.edx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1bf9: mov edx, dword ptr [esi + 0x502]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4a1bff: mov ax, word ptr [edx + 0x40]
        R.m.w16(((R.esi + 0x1d0) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4a1c03: mov word ptr [esi + 0x1d0], ax
        R.sub(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 0x3, 16); // 4a1c0a: cmp word ptr [esi + 0x500], 3
        if (R.cL) { pc = 0x4a1c41; continue; } // 4a1c12: jl 0x4a1c41
        pc = 0x4a1c14; continue;
      case 0x4a1c14:
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4a1c14: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4a1c1a: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a1c1d: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 4a1c1f: push eax
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 4a1c20: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a1c25: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a1c28: test eax, eax
        if (R.zf) { pc = 0x4a1c41; continue; } // 4a1c2a: je 0x4a1c41
        pc = 0x4a1c2c; continue;
      case 0x4a1c2c:
        R.sub(R.m.u8(((R.esi + 0x1cb) | 0) >>> 0), 0x3, 8); // 4a1c2c: cmp byte ptr [esi + 0x1cb], 3
        if (R.cLE) { pc = 0x4a1c41; continue; } // 4a1c33: jle 0x4a1c41
        pc = 0x4a1c35; continue;
      case 0x4a1c35:
        R.m.w32(((R.esi + 0x54e) | 0) >>> 0, (R.ebp >>> 0)); // 4a1c35: mov dword ptr [esi + 0x54e], ebp
        R.m.w32(((R.esi + 0x562) | 0) >>> 0, (R.ebp >>> 0)); // 4a1c3b: mov dword ptr [esi + 0x562], ebp
        pc = 0x4a1c41; continue;
      case 0x4a1c41:
        R.m.w16(((R.esi + 0x500) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x500) | 0) >>> 0), 1, 16)); // 4a1c41: inc word ptr [esi + 0x500]
        R.eax = ((R.ebp >>> 0)) | 0; // 4a1c48: mov eax, ebp
        R.esi = (R.pop()) | 0; // 4a1c4a: pop esi
        R.ebp = (R.pop()) | 0; // 4a1c4b: pop ebp
        return R.ret(0); // 4a1c4c: ret 
      default: throw new Error(`f_4a19f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
