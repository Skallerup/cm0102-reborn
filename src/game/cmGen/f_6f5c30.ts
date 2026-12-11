// 0x6f5c30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6bb8d0=2tc, 6bb9a0=9tc, 6c38c0=1tc, 6cb650=1c, 6cb930=2c, 6cd770=7tc, 6cda20=2tc, 6ceb90=3tc, 6cfca0=4tc, 6cfd10=6tc, 6d6f70=7tc, 6eecb0=1tc, 6f0630=0t, 716e10=1tc, 7172d0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f5c30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f5c30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f5c30:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 6f5c30: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 6f5c36: push ebx
        R.push((R.ebp >>> 0)); // 6f5c37: push ebp
        R.push((R.esi >>> 0)); // 6f5c38: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f5c39: mov esi, ecx
        R.push((R.edi >>> 0)); // 6f5c3b: push edi
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5c3c: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u32(((R.eax + 0xf576) | 0) >>> 0), (R.esi >>> 0), 32); // 6f5c42: cmp dword ptr [eax + 0xf576], esi
        if (R.zf) { pc = 0x6f6bb6; continue; } // 6f5c48: je 0x6f6bb6
        pc = 0x6f5c4e; continue;
      case 0x6f5c4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c4e: mov al, byte ptr [eax + 0x8eae]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c54: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6f5c57: cmp al, cl
        if (R.zf) { pc = 0x6f5c97; continue; } // 6f5c59: je 0x6f5c97
        pc = 0x6f5c5b; continue;
      case 0x6f5c5b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c5b: mov bl, byte ptr [esi + 0x10d]
        R.push(0x6); // 6f5c61: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5c63: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f5c68: movsx ecx, bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6f5c6b: shl ecx, 1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5c6d: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6f5c70: cmp ecx, eax
        if (!R.cL) { pc = 0x6f5c97; continue; } // 6f5c72: jge 0x6f5c97
        pc = 0x6f5c74; continue;
      case 0x6f5c74:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c74: mov bl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c77: mov dl, byte ptr [esi + 0x103]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5c7d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f5c83: push edx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6f5c84: test bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f5c86: sete al
        R.push((R.eax >>> 0)); // 6f5c89: push eax
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 6f5c8a: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5c8f: test al, al
        if (R.zf) { pc = 0x6f6bb6; continue; } // 6f5c91: je 0x6f6bb6
        pc = 0x6f5c97; continue;
      case 0x6f5c97:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5c97: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f5c9d: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5c9e: call 0x6c38c0
        R.ebp = (0x1) | 0; // 6f5ca3: mov ebp, 1
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6f5ca8: cmp ax, bp
        if (!R.zf) { pc = 0x6f5cd0; continue; } // 6f5cab: jne 0x6f5cd0
        pc = 0x6f5cad; continue;
      case 0x6f5cad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5cad: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5cb0: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5cb2: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f5cfe; continue; } // 6f5cb8: jne 0x6f5cfe
        pc = 0x6f5cba; continue;
      case 0x6f5cba:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5cba: cmp al, 2
        if (R.cL) { pc = 0x6f5cd0; continue; } // 6f5cbc: jl 0x6f5cd0
        pc = 0x6f5cbe; continue;
      case 0x6f5cbe:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5cbe: cmp al, 6
        if (!R.cLE) { pc = 0x6f5cd0; continue; } // 6f5cc0: jg 0x6f5cd0
        pc = 0x6f5cc2; continue;
      case 0x6f5cc2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5cc2: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f5cc8: cmp al, 0xa
        if (R.cL) { pc = 0x6f5cd0; continue; } // 6f5cca: jl 0x6f5cd0
        pc = 0x6f5ccc; continue;
      case 0x6f5ccc:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f5ccc: cmp al, 0xb
        if (R.cLE) { pc = 0x6f5d14; continue; } // 6f5cce: jle 0x6f5d14
        pc = 0x6f5cd0; continue;
      case 0x6f5cd0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5cd0: mov bl, byte ptr [esp + 0x230]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f5cd7: movsx eax, bl
        R.sub((R.eax >>> 0), 0x5, 32); // 6f5cda: cmp eax, 5
        if (!R.cBE) { pc = 0x6f6b53; continue; } // 6f5cdd: ja 0x6f6b53
        pc = 0x6f5ce3; continue;
      case 0x6f5ce3:
        pc = [0x6f5cea, 0x6f5d38, 0x6f5d49, 0x6f5d5a, 0x6f5d6b, 0x6f5d7c][R.eax >>> 0]; continue; // 6f5ce3: jmp dword ptr [eax*4 + 0x6f6bc8]
      case 0x6f5cea:
        R.push(0x1f4); // 6f5cea: push 0x1f4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5cef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5cf4: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5cf7: mov edi, eax
        pc = 0x6f5da0; continue; // 6f5cf9: jmp 0x6f5da0
      case 0x6f5cfe:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5cfe: cmp al, 2
        if (R.cL) { pc = 0x6f5cd0; continue; } // 6f5d00: jl 0x6f5cd0
        pc = 0x6f5d02; continue;
      case 0x6f5d02:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5d02: cmp al, 6
        if (!R.cLE) { pc = 0x6f5cd0; continue; } // 6f5d04: jg 0x6f5cd0
        pc = 0x6f5d06; continue;
      case 0x6f5d06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5d06: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5d0c: test al, al
        if (R.cL) { pc = 0x6f5cd0; continue; } // 6f5d0e: jl 0x6f5cd0
        pc = 0x6f5d10; continue;
      case 0x6f5d10:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5d10: cmp al, 1
        if (!R.cLE) { pc = 0x6f5cd0; continue; } // 6f5d12: jg 0x6f5cd0
        pc = 0x6f5d14; continue;
      case 0x6f5d14:
        R.fpush(R.f32(((R.esi + 0xa5) | 0))); // 6f5d14: fld dword ptr [esi + 0xa5]
        R.st[0] = R.st[0] * 40.0; // 6f5d1a: fmul dword ptr [0x96d664]
        R.st[0] = 2000.0 - R.st[0]; // 6f5d20: fsubr dword ptr [0x96d404]
        R.ftol(); // 6f5d26: call 0x945640
        R.push((R.eax >>> 0)); // 6f5d2b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d2c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d31: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d34: mov edi, eax
        pc = 0x6f5d99; continue; // 6f5d36: jmp 0x6f5d99
      case 0x6f5d38:
        R.push(0x258); // 6f5d38: push 0x258
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d3d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d42: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d45: mov edi, eax
        pc = 0x6f5da0; continue; // 6f5d47: jmp 0x6f5da0
      case 0x6f5d49:
        R.push(0x2bc); // 6f5d49: push 0x2bc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d4e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d53: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d56: mov edi, eax
        pc = 0x6f5da0; continue; // 6f5d58: jmp 0x6f5da0
      case 0x6f5d5a:
        R.push(0x3e8); // 6f5d5a: push 0x3e8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d5f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d64: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d67: mov edi, eax
        pc = 0x6f5da0; continue; // 6f5d69: jmp 0x6f5da0
      case 0x6f5d6b:
        R.push(0x708); // 6f5d6b: push 0x708
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d70: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d75: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d78: mov edi, eax
        pc = 0x6f5da0; continue; // 6f5d7a: jmp 0x6f5da0
      case 0x6f5d7c:
        R.push(0x7a120); // 6f5d7c: push 0x7a120
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5d81: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 6f5d86: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5d88: add esp, 4
        R.edi = (R.add((R.edi >>> 0), 0xc8, 32)) | 0; // 6f5d8b: add edi, 0xc8
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x4); // 6f5d91: mov byte ptr [esp + 0x230], 4
        pc = 0x6f5d99; continue;
      case 0x6f5d99:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5d99: mov bl, byte ptr [esp + 0x230]
        pc = 0x6f5da0; continue;
      case 0x6f5da0:
        R.fpush(R.f32(((R.esp + 0x234) | 0))); // 6f5da0: fld dword ptr [esp + 0x234]
        R.fcom(R.st[0], 1.5); R.fpop(); // 6f5da7: fcomp qword ptr [0x968940]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5dad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f5daf: test ah, 1
        if (R.zf) { pc = 0x6f5dbd; continue; } // 6f5db2: je 0x6f5dbd
        pc = 0x6f5db4; continue;
      case 0x6f5db4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f5db4: cmp bl, 4
        if (!R.cL) { pc = 0x6f6bb6; continue; } // 6f5db7: jge 0x6f6bb6
        pc = 0x6f5dbd; continue;
      case 0x6f5dbd:
        R.fpush(R.f32(((R.esp + 0x234) | 0))); // 6f5dbd: fld dword ptr [esp + 0x234]
        R.st[0] = R.st[0] + 1.0; // 6f5dc4: fadd qword ptr [0x967890]
        R.fcom(R.st[0], 0.0); // 6f5dca: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f5dd0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f5dd2: test ah, 0x41
        if (!R.zf) { pc = 0x6f5e00; continue; } // 6f5dd5: jne 0x6f5e00
        pc = 0x6f5dd7; continue;
      case 0x6f5dd7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5dd7: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5ddd: movsx eax, di
        R.edx = (((R.m.u8(((R.ecx + 0x8eaa) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5de0: movsx edx, byte ptr [ecx + 0x8eaa]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6f5de7: inc edx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 6f5de8: imul edx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6f5deb: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6f5def: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] / R.st[1]; // 6f5df3: fdiv st(1)
        R.ftol(); // 6f5df5: call 0x945640
        R.fpop(); // 6f5dfa: fstp st(0)
        R.edi = ((R.eax >>> 0)) | 0; // 6f5dfc: mov edi, eax
        pc = 0x6f5e02; continue; // 6f5dfe: jmp 0x6f5e02
      case 0x6f5e00:
        R.fpop(); // 6f5e00: fstp st(0)
        pc = 0x6f5e02; continue;
      case 0x6f5e02:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5e02: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e08: mov al, byte ptr [esi + 0x27]
        R.sub(R.m.u8(((R.ecx + 0x8eab) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6f5e0b: cmp byte ptr [ecx + 0x8eab], al
        if (!R.zf) { pc = 0x6f5eb6; continue; } // 6f5e11: jne 0x6f5eb6
        pc = 0x6f5e17; continue;
      case 0x6f5e17:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5e17: movsx ecx, di
        R.ecx = (R.add((R.ecx >>> 0), 0x64, 32)) | 0; // 6f5e1a: add ecx, 0x64
        R.push((R.ecx >>> 0)); // 6f5e1d: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5e1e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5e23: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5e26: test eax, eax
        if (!R.zf) { pc = 0x6f6bb6; continue; } // 6f5e28: jne 0x6f6bb6
        pc = 0x6f5e2e; continue;
      case 0x6f5e2e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e2e: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e31: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5e34: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f5e3a: push 0
        R.push(0xffffffff); // 6f5e3c: push -1
        R.push(0xffffffff); // 6f5e3e: push -1
        R.push((R.edx >>> 0)); // 6f5e40: push edx
        R.push((R.ecx >>> 0)); // 6f5e41: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f5e42: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f5e48: push eax
        R.push(0x1f5e); // 6f5e49: push 0x1f5e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f5e4e: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5e53: mov eax, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f5e59: push esi
        R.push((R.ebp >>> 0)); // 6f5e5a: push ebp
        R.push(0x0); // 6f5e5b: push 0
        R.edx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f5e5d: mov edx, dword ptr [eax + 0x4782]
        R.edx = (R.add((R.edx >>> 0), 0xfffffed4, 32)) | 0; // 6f5e63: add edx, 0xfffffed4
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.edx >>> 0)); // 6f5e69: mov dword ptr [eax + 0x4782], edx
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5e6f: mov edx, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e75: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e78: mov al, byte ptr [edx + 0x8eaa]
        R.push((R.ecx >>> 0)); // 6f5e7e: push ecx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f5e7f: movsx edx, al
        R.push((R.edx >>> 0)); // 6f5e82: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5e83: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e88: mov cl, byte ptr [esi + 0x102]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5e8e: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f5e91: inc al
        R.push((R.eax >>> 0)); // 6f5e93: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5e94: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 6f5e9a: push eax
        R.push((R.ecx >>> 0)); // 6f5e9b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5e9c: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 6f5ea2: call 0x6cd770
        R.edi = (R.pop()) | 0; // 6f5ea7: pop edi
        R.esi = (R.pop()) | 0; // 6f5ea8: pop esi
        R.ebp = (R.pop()) | 0; // 6f5ea9: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f5eaa: mov al, 1
        R.ebx = (R.pop()) | 0; // 6f5eac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f5ead: add esp, 0x218
        return R.ret(4); // 6f5eb3: ret 0x10
      case 0x6f5eb6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5eb6: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5eb8: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f5ed8; continue; } // 6f5ebe: jne 0x6f5ed8
        pc = 0x6f5ec0; continue;
      case 0x6f5ec0:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5ec0: cmp al, 2
        if (R.cL) { pc = 0x6f5efd; continue; } // 6f5ec2: jl 0x6f5efd
        pc = 0x6f5ec4; continue;
      case 0x6f5ec4:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5ec4: cmp al, 6
        if (!R.cLE) { pc = 0x6f5efd; continue; } // 6f5ec6: jg 0x6f5efd
        pc = 0x6f5ec8; continue;
      case 0x6f5ec8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5ec8: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f5ece: cmp al, 0xa
        if (R.cL) { pc = 0x6f5efd; continue; } // 6f5ed0: jl 0x6f5efd
        pc = 0x6f5ed2; continue;
      case 0x6f5ed2:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f5ed2: cmp al, 0xb
        if (R.cLE) { pc = 0x6f5eee; continue; } // 6f5ed4: jle 0x6f5eee
        pc = 0x6f5ed6; continue;
      case 0x6f5ed6:
        pc = 0x6f5efd; continue; // 6f5ed6: jmp 0x6f5efd
      case 0x6f5ed8:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5ed8: cmp al, 2
        if (R.cL) { pc = 0x6f5efd; continue; } // 6f5eda: jl 0x6f5efd
        pc = 0x6f5edc; continue;
      case 0x6f5edc:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5edc: cmp al, 6
        if (!R.cLE) { pc = 0x6f5efd; continue; } // 6f5ede: jg 0x6f5efd
        pc = 0x6f5ee0; continue;
      case 0x6f5ee0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5ee0: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5ee6: test al, al
        if (R.cL) { pc = 0x6f5efd; continue; } // 6f5ee8: jl 0x6f5efd
        pc = 0x6f5eea; continue;
      case 0x6f5eea:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5eea: cmp al, 1
        if (!R.cLE) { pc = 0x6f5efd; continue; } // 6f5eec: jg 0x6f5efd
        pc = 0x6f5eee; continue;
      case 0x6f5eee:
        R.push((R.esi >>> 0)); // 6f5eee: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5eef: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6f5ef4: cmp ax, bp
        if (R.zf) { pc = 0x6f5f7e; continue; } // 6f5ef7: je 0x6f5f7e
        pc = 0x6f5efd; continue;
      case 0x6f5efd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5efd: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5f00: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5f02: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f5f24; continue; } // 6f5f08: jne 0x6f5f24
        pc = 0x6f5f0a; continue;
      case 0x6f5f0a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5f0a: cmp al, 2
        if (R.cL) { pc = 0x6f5f3e; continue; } // 6f5f0c: jl 0x6f5f3e
        pc = 0x6f5f0e; continue;
      case 0x6f5f0e:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5f0e: cmp al, 6
        if (!R.cLE) { pc = 0x6f5f3e; continue; } // 6f5f10: jg 0x6f5f3e
        pc = 0x6f5f12; continue;
      case 0x6f5f12:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5f12: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f5f18: cmp al, 0xa
        if (R.cL) { pc = 0x6f5f3e; continue; } // 6f5f1a: jl 0x6f5f3e
        pc = 0x6f5f1c; continue;
      case 0x6f5f1c:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f5f1c: cmp al, 0xb
        if (!R.cLE) { pc = 0x6f5f3e; continue; } // 6f5f1e: jg 0x6f5f3e
        pc = 0x6f5f20; continue;
      case 0x6f5f20:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f5f20: mov cl, 1
        pc = 0x6f5f40; continue; // 6f5f22: jmp 0x6f5f40
      case 0x6f5f24:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f5f24: cmp al, 2
        if (R.cL) { pc = 0x6f5f3e; continue; } // 6f5f26: jl 0x6f5f3e
        pc = 0x6f5f28; continue;
      case 0x6f5f28:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f5f28: cmp al, 6
        if (!R.cLE) { pc = 0x6f5f3e; continue; } // 6f5f2a: jg 0x6f5f3e
        pc = 0x6f5f2c; continue;
      case 0x6f5f2c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5f2c: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5f32: test al, al
        if (R.cL) { pc = 0x6f5f3e; continue; } // 6f5f34: jl 0x6f5f3e
        pc = 0x6f5f36; continue;
      case 0x6f5f36:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f5f36: cmp al, 1
        if (!R.cLE) { pc = 0x6f5f3e; continue; } // 6f5f38: jg 0x6f5f3e
        pc = 0x6f5f3a; continue;
      case 0x6f5f3a:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f5f3a: mov cl, 1
        pc = 0x6f5f40; continue; // 6f5f3c: jmp 0x6f5f40
      case 0x6f5f3e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f5f3e: xor cl, cl
        pc = 0x6f5f40; continue;
      case 0x6f5f40:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f5f40: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f5f43: movsx eax, byte ptr [edx + 0x5c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5f47: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5f4a: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f5f4d: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5f50: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5f53: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f5f56: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6f5f59: shl eax, 2
        R.ecx = (((R.eax + R.edx * 8 + 0x64) | 0)) | 0; // 6f5f5c: lea ecx, [eax + edx*8 + 0x64]
        R.push((R.ecx >>> 0)); // 6f5f60: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5f61: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5f66: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5f69: test eax, eax
        if (!R.zf) { pc = 0x6f5f7e; continue; } // 6f5f6b: jne 0x6f5f7e
        pc = 0x6f5f6d; continue;
      case 0x6f5f6d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5f6d: mov ax, word ptr [esi + 0x164]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x25); // 6f5f74: mov dword ptr [esp + 0x10], 0x25
        pc = 0x6f5fef; continue; // 6f5f7c: jmp 0x6f5fef
      case 0x6f5f7e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f5f7e: mov ecx, dword ptr [esi + 0x19e]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 6f5f84: cmp bl, 4
        R.push((R.esi >>> 0)); // 6f5f87: push esi
        if (!R.zf) { pc = 0x6f5fa5; continue; } // 6f5f88: jne 0x6f5fa5
        pc = 0x6f5f8a; continue;
      case 0x6f5f8a:
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5f8a: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6f5f8f: cmp ax, bp
        if (R.zf) { pc = 0x6f5fd3; continue; } // 6f5f92: je 0x6f5fd3
        pc = 0x6f5f94; continue;
      case 0x6f5f94:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x144) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5f94: mov ax, word ptr [esi + 0x144]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x15); // 6f5f9b: mov dword ptr [esp + 0x10], 0x15
        pc = 0x6f5fef; continue; // 6f5fa3: jmp 0x6f5fef
      case 0x6f5fa5:
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f5fa5: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6f5faa: cmp ax, bp
        if (R.zf) { pc = 0x6f5fc0; continue; } // 6f5fad: je 0x6f5fc0
        pc = 0x6f5faf; continue;
      case 0x6f5faf:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x162) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5faf: mov ax, word ptr [esi + 0x162]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x24); // 6f5fb6: mov dword ptr [esp + 0x10], 0x24
        pc = 0x6f5fef; continue; // 6f5fbe: jmp 0x6f5fef
      case 0x6f5fc0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 6f5fc0: cmp bl, 3
        if (!R.zf) { pc = 0x6f5fe0; continue; } // 6f5fc3: jne 0x6f5fe0
        pc = 0x6f5fc5; continue;
      case 0x6f5fc5:
        R.push(0x4); // 6f5fc5: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5fc7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5fcc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f5fcf: test eax, eax
        if (R.zf) { pc = 0x6f5fe0; continue; } // 6f5fd1: je 0x6f5fe0
        pc = 0x6f5fd3; continue;
      case 0x6f5fd3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x11c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5fd3: mov ax, word ptr [esi + 0x11c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 6f5fda: mov dword ptr [esp + 0x10], ebp
        pc = 0x6f5fef; continue; // 6f5fde: jmp 0x6f5fef
      case 0x6f5fe0:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x16c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f5fe0: mov ax, word ptr [esi + 0x16c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x29); // 6f5fe7: mov dword ptr [esp + 0x10], 0x29
        pc = 0x6f5fef; continue;
      case 0x6f5fef:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f5fef: movsx edx, ax
        R.push((R.edx >>> 0)); // 6f5ff2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f5ff3: call 0x90cfc0
        R.ebp = ((R.eax >>> 0)) | 0; // 6f5ff8: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f5ffa: add esp, 4
        R.eax = (((R.m.u16(((R.esp + 0x22c) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f5ffd: movsx eax, word ptr [esp + 0x22c]
        R.edx = R.eax < 0 ? -1 : 0; // 6f6005: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6f6006: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6f6008: sar eax, 1
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6f600a: sub ebp, eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 6f600c: sub ebp, edi
        R.sub(((R.ebp >>> 0) & 0xffff), 0xff9c, 16); // 6f600e: cmp bp, -0x64
        if (!R.cL) { pc = 0x6f6035; continue; } // 6f6012: jge 0x6f6035
        pc = 0x6f6014; continue;
      case 0x6f6014:
        R.push(0x2); // 6f6014: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6016: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f601b: mov cl, byte ptr [esi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f601e: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6021: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6023: xor al, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f6025: mov byte ptr [esi + 0x2b], cl
        R.edi = (R.pop()) | 0; // 6f6028: pop edi
        R.esi = (R.pop()) | 0; // 6f6029: pop esi
        R.ebp = (R.pop()) | 0; // 6f602a: pop ebp
        R.ebx = (R.pop()) | 0; // 6f602b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f602c: add esp, 0x218
        return R.ret(4); // 6f6032: ret 0x10
      case 0x6f6035:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x96, 16); // 6f6035: cmp bp, 0x96
        if (R.cL) { pc = 0x6f6bb6; continue; } // 6f603a: jl 0x6f6bb6
        pc = 0x6f6040; continue;
      case 0x6f6040:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6f6040: mov edi, dword ptr [esp + 0x10]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6f6044: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 6f6048: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 6f604c: push eax
        R.push((R.ecx >>> 0)); // 6f604d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f604e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edi >>> 0)); // 6f6054: push edi
        R.push((R.esi >>> 0)); // 6f6055: push esi
        R.call(0x6cfca0, { n: 4, thisEcx: true, calleeClean: true }); // 6f6056: call 0x6cfca0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f605b: test al, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f605d: mov byte ptr [esp + 0x18], al
        if (R.zf) { pc = 0x6f60a3; continue; } // 6f6061: je 0x6f60a3
        pc = 0x6f6063; continue;
      case 0x6f6063:
        R.push(0xa); // 6f6063: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6065: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f606a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f606d: test eax, eax
        if (!R.zf) { pc = 0x6f6195; continue; } // 6f606f: jne 0x6f6195
        pc = 0x6f6075; continue;
      case 0x6f6075:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f6075: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6f6079: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f607d: mov cl, byte ptr [esi + 0x103]
        R.push((R.edx >>> 0)); // 6f6083: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6084: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 6f608a: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6f608b: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 6f608f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6090: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f6096: push edx
        R.push((R.eax >>> 0)); // 6f6097: push eax
        R.push(0x0); // 6f6098: push 0
        R.push(0x0); // 6f609a: push 0
        R.push((R.esi >>> 0)); // 6f609c: push esi
        R.push((R.edi >>> 0)); // 6f609d: push edi
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 6f609e: call 0x6bb9a0
        pc = 0x6f60a3; continue;
      case 0x6f60a3:
        R.ebx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f60a3: mov ebx, dword ptr [esi + 0x19e]
        R.fpush(R.f32(((R.esp + 0x234) | 0))); // 6f60a9: fld dword ptr [esp + 0x234]
        R.edi = (((R.m.u8(((R.ebx + 0x8eaa) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f60b0: movsx edi, byte ptr [ebx + 0x8eaa]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x234) | 0)); // 6f60b7: fmul dword ptr [esp + 0x234]
        R.st[0] = R.st[0] * 100.0; // 6f60be: fmul dword ptr [0x968960]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 6f60c4: lea eax, [edi + edi*4]
        R.st[0] = 1500.0 - R.st[0]; // 6f60c7: fsubr dword ptr [0x96d3e4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6f60cd: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 6f60d0: shl eax, 2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6f60d3: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6f60d7: fiadd dword ptr [esp + 0x14]
        R.ftol(); // 6f60db: call 0x945640
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 6f60e0: cmp ax, 0xa0
        if (!R.cL) { pc = 0x6f60eb; continue; } // 6f60e4: jge 0x6f60eb
        pc = 0x6f60e6; continue;
      case 0x6f60e6:
        R.eax = (0xa0) | 0; // 6f60e6: mov eax, 0xa0
        pc = 0x6f60eb; continue;
      case 0x6f60eb:
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6f60eb: cmp bp, ax
        if (R.cL) { pc = 0x6f69bf; continue; } // 6f60ee: jl 0x6f69bf
        pc = 0x6f60f4; continue;
      case 0x6f60f4:
        R.fpush(R.f32(((R.esp + 0x234) | 0))); // 6f60f4: fld dword ptr [esp + 0x234]
        R.fcom(R.st[0], 1.0); R.fpop(); // 6f60fb: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f6101: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f6103: test ah, 1
        if (!R.zf) { pc = 0x6f69bf; continue; } // 6f6106: jne 0x6f69bf
        pc = 0x6f610c; continue;
      case 0x6f610c:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6f610c: inc edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6f610d: mov dword ptr [esp + 0x14], edi
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6f6111: fild dword ptr [esp + 0x14]
        R.fcom(R.st[0], R.f32(((R.esp + 0x234) | 0))); R.fpop(); // 6f6115: fcomp dword ptr [esp + 0x234]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f611c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6f611e: test ah, 1
        if (R.zf) { pc = 0x6f69bf; continue; } // 6f6121: je 0x6f69bf
        pc = 0x6f6127; continue;
      case 0x6f6127:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6127: mov al, byte ptr [esp + 0x238]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f612e: test al, al
        if (R.zf) { pc = 0x6f613f; continue; } // 6f6130: je 0x6f613f
        pc = 0x6f6132; continue;
      case 0x6f6132:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6132: mov cl, byte ptr [esi + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f6135: inc cl
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1c, 16)); // 6f6137: add word ptr [esi + 0x35], 0x1c
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f613c: mov byte ptr [esi + 0x12], cl
        pc = 0x6f613f; continue;
      case 0x6f613f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f613f: mov al, byte ptr [esi + 0x2b]
        R.push((R.esi >>> 0)); // 6f6142: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f6143: inc al
        R.ecx = ((R.ebx >>> 0)) | 0; // 6f6145: mov ecx, ebx
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f6147: mov byte ptr [esi + 0x2b], al
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f614a: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f614f: cmp ax, 1
        if (!R.zf) { pc = 0x6f67e1; continue; } // 6f6153: jne 0x6f67e1
        pc = 0x6f6159; continue;
      case 0x6f6159:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6159: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f615c: cmp cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f615e: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f67b2; continue; } // 6f6164: jne 0x6f67b2
        pc = 0x6f616a; continue;
      case 0x6f616a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f616a: cmp al, 2
        if (R.cL) { pc = 0x6f67e1; continue; } // 6f616c: jl 0x6f67e1
        pc = 0x6f6172; continue;
      case 0x6f6172:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6172: cmp al, 6
        if (!R.cLE) { pc = 0x6f67e1; continue; } // 6f6174: jg 0x6f67e1
        pc = 0x6f617a; continue;
      case 0x6f617a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f617a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6180: cmp al, 0xa
        if (R.cL) { pc = 0x6f67e1; continue; } // 6f6182: jl 0x6f67e1
        pc = 0x6f6188; continue;
      case 0x6f6188:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6188: cmp al, 0xb
        if (R.cLE) { pc = 0x6f67c8; continue; } // 6f618a: jle 0x6f67c8
        pc = 0x6f6190; continue;
      case 0x6f6190:
        pc = 0x6f67e1; continue; // 6f6190: jmp 0x6f67e1
      case 0x6f6195:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6195: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6199: test al, al
        if (R.zf) { pc = 0x6f60a3; continue; } // 6f619b: je 0x6f60a3
        pc = 0x6f61a1; continue;
      case 0x6f61a1:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6f61a1: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6f61a5: mov eax, dword ptr [esp + 0x20]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6f61a9: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 6f61ad: push ecx
        R.push(0x0); // 6f61ae: push 0
        R.push((R.edx >>> 0)); // 6f61b0: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6f61b1: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 6f61b5: push eax
        R.push((R.ecx >>> 0)); // 6f61b6: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f61b7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 6f61bd: push esi
        R.call(0x6cfd10, { n: 6, thisEcx: true, calleeClean: true }); // 6f61be: call 0x6cfd10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f61c3: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f61c6: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f61c9: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f61cf: push 0
        R.push(0xffffffff); // 6f61d1: push -1
        R.push(0xffffffff); // 6f61d3: push -1
        R.push((R.edx >>> 0)); // 6f61d5: push edx
        R.push((R.ecx >>> 0)); // 6f61d6: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f61d7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f61dd: push eax
        R.push(0x1fe8); // 6f61de: push 0x1fe8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f61e3: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f61e8: movsx eax, byte ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6f61ed: add eax, -2
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6f61f0: or edi, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 6f61f3: cmp eax, 4
        R.ebx = (0x7) | 0; // 6f61f6: mov ebx, 7
        if (!R.cBE) { pc = 0x6f6220; continue; } // 6f61fb: ja 0x6f6220
        pc = 0x6f61fd; continue;
      case 0x6f61fd:
        pc = [0x6f6212, 0x6f620b, 0x6f6219, 0x6f6220, 0x6f6204][R.eax >>> 0]; continue; // 6f61fd: jmp dword ptr [eax*4 + 0x6f6be0]
      case 0x6f6204:
        R.edi = (0x1ff5) | 0; // 6f6204: mov edi, 0x1ff5
        pc = 0x6f623a; continue; // 6f6209: jmp 0x6f623a
      case 0x6f620b:
        R.edi = (0x1ff7) | 0; // 6f620b: mov edi, 0x1ff7
        pc = 0x6f623a; continue; // 6f6210: jmp 0x6f623a
      case 0x6f6212:
        R.edi = (0x1ff9) | 0; // 6f6212: mov edi, 0x1ff9
        pc = 0x6f623a; continue; // 6f6217: jmp 0x6f623a
      case 0x6f6219:
        R.edi = (0x1ff8) | 0; // 6f6219: mov edi, 0x1ff8
        pc = 0x6f623a; continue; // 6f621e: jmp 0x6f623a
      case 0x6f6220:
        R.push((R.ebx >>> 0)); // 6f6220: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6221: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6226: movsx edx, byte ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 6f622b: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f622e: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6f6231: cmp edx, eax
        if (R.cLE) { pc = 0x6f623a; continue; } // 6f6233: jle 0x6f623a
        pc = 0x6f6235; continue;
      case 0x6f6235:
        R.edi = (0x210a) | 0; // 6f6235: mov edi, 0x210a
        pc = 0x6f623a; continue;
      case 0x6f623a:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f623a: cmp byte ptr [esp + 0x18], bl
        if (!R.zf) { pc = 0x6f6253; continue; } // 6f623e: jne 0x6f6253
        pc = 0x6f6240; continue;
      case 0x6f6240:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6240: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f6246: mov ebp, 0x1f79
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6f624b: mov byte ptr [eax + 0x8eb2], bl
        pc = 0x6f6290; continue; // 6f6251: jmp 0x6f6290
      case 0x6f6253:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6253: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6256: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6258: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f6361; continue; } // 6f625e: jne 0x6f6361
        pc = 0x6f6264; continue;
      case 0x6f6264:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6264: cmp al, 2
        if (R.cL) { pc = 0x6f627e; continue; } // 6f6266: jl 0x6f627e
        pc = 0x6f6268; continue;
      case 0x6f6268:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6268: cmp al, 6
        if (!R.cLE) { pc = 0x6f627e; continue; } // 6f626a: jg 0x6f627e
        pc = 0x6f626c; continue;
      case 0x6f626c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f626c: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6272: cmp al, 0xa
        if (R.cL) { pc = 0x6f627e; continue; } // 6f6274: jl 0x6f627e
        pc = 0x6f6276; continue;
      case 0x6f6276:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6276: cmp al, 0xb
        if (R.cLE) { pc = 0x6f6387; continue; } // 6f6278: jle 0x6f6387
        pc = 0x6f627e; continue;
      case 0x6f627e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f627e: mov ecx, dword ptr [esi + 0x19e]
        R.ebp = (0x1f79) | 0; // 6f6284: mov ebp, 0x1f79
        R.m.w8(((R.ecx + 0x8eb2) | 0) >>> 0, 0x6); // 6f6289: mov byte ptr [ecx + 0x8eb2], 6
        pc = 0x6f6290; continue;
      case 0x6f6290:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6290: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6296: mov al, byte ptr [esi + 0x102]
        R.m.w8(((R.edx + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f629c: mov byte ptr [edx + 0x8ea7], al
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f62a2: mov ecx, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f62a8: mov dl, byte ptr [esi + 0x103]
        R.m.w8(((R.ecx + 0x8ea8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f62ae: mov byte ptr [ecx + 0x8ea8], dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f62b4: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f62b7: test cl, cl
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f62b9: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f62bf: sete al
        R.m.w8(((R.ecx + 0x8eae) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f62c2: mov byte ptr [ecx + 0x8eae], al
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f62c8: mov edx, dword ptr [esi + 0x19e]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f62ce: cmp bp, 0x1f7a
        R.m.w32(((R.edx + 0xf582) | 0) >>> 0, 0x0); // 6f62d3: mov dword ptr [edx + 0xf582], 0
        if (!R.zf) { pc = 0x6f6307; continue; } // 6f62dd: jne 0x6f6307
        pc = 0x6f62df; continue;
      case 0x6f62df:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f62df: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f62e2: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f62e8: test cl, cl
        R.push(0x0); // 6f62ea: push 0
        R.push(0xffffffff); // 6f62ec: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f62ee: sete cl
        R.push(0xffffffff); // 6f62f1: push -1
        R.push((R.ecx >>> 0)); // 6f62f3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f62f4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f62fa: push -1
        R.push((R.eax >>> 0)); // 6f62fc: push eax
        R.push(0x1f7a); // 6f62fd: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6302: call 0x6d6f70
        pc = 0x6f6307; continue;
      case 0x6f6307:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6f6307: cmp di, -1
        if (R.cLE) { pc = 0x6f6503; continue; } // 6f630b: jle 0x6f6503
        pc = 0x6f6311; continue;
      case 0x6f6311:
        R.push(0x4); // 6f6311: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6313: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6318: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f631b: test eax, eax
        if (!R.zf) { pc = 0x6f64c0; continue; } // 6f631d: jne 0x6f64c0
        pc = 0x6f6323; continue;
      case 0x6f6323:
        R.edx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6323: movsx edx, byte ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 6f6328: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6329: call 0x90cfc0
        R.push(0x14); // 6f632e: push 0x14
        R.ebx = ((R.eax >>> 0)) | 0; // 6f6330: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6332: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f6337: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6f633a: cmp ebx, eax
        if (R.cLE) { pc = 0x6f6496; continue; } // 6f633c: jle 0x6f6496
        pc = 0x6f6342; continue;
      case 0x6f6342:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6342: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6348: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f634b: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f634d: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x6f6450; continue; } // 6f6353: jne 0x6f6450
        pc = 0x6f6359; continue;
      case 0x6f6359:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6f6359: mov edx, dword ptr [edx + 0x20]
        pc = 0x6f6453; continue; // 6f635c: jmp 0x6f6453
      case 0x6f6361:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6361: cmp al, 2
        if (R.cL) { pc = 0x6f627e; continue; } // 6f6363: jl 0x6f627e
        pc = 0x6f6369; continue;
      case 0x6f6369:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6369: cmp al, 6
        if (!R.cLE) { pc = 0x6f627e; continue; } // 6f636b: jg 0x6f627e
        pc = 0x6f6371; continue;
      case 0x6f6371:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6371: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6377: test al, al
        if (R.cL) { pc = 0x6f627e; continue; } // 6f6379: jl 0x6f627e
        pc = 0x6f637f; continue;
      case 0x6f637f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f637f: cmp al, 1
        if (!R.cLE) { pc = 0x6f627e; continue; } // 6f6381: jg 0x6f627e
        pc = 0x6f6387; continue;
      case 0x6f6387:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 6f6387: cmp di, -1
        if (!R.zf) { pc = 0x6f63e6; continue; } // 6f638b: jne 0x6f63e6
        pc = 0x6f638d; continue;
      case 0x6f638d:
        R.push(0x4); // 6f638d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f638f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6394: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 6f6397: sub eax, 0
        if (R.zf) { pc = 0x6f63be; continue; } // 6f639a: je 0x6f63be
        pc = 0x6f639c; continue;
      case 0x6f639c:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6f639c: dec eax
        if (!R.zf) { pc = 0x6f63e6; continue; } // 6f639d: jne 0x6f63e6
        pc = 0x6f639f; continue;
      case 0x6f639f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f639f: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f63a2: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f63a8: test cl, cl
        R.push(0x0); // 6f63aa: push 0
        R.push(0xffffffff); // 6f63ac: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f63ae: sete cl
        R.push(0xffffffff); // 6f63b1: push -1
        R.push((R.ecx >>> 0)); // 6f63b3: push ecx
        R.push(0xffffffff); // 6f63b4: push -1
        R.push((R.eax >>> 0)); // 6f63b6: push eax
        R.push(0x20ec); // 6f63b7: push 0x20ec
        pc = 0x6f63db; continue; // 6f63bc: jmp 0x6f63db
      case 0x6f63be:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f63be: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f63c1: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f63c7: test dl, dl
        R.push(0x0); // 6f63c9: push 0
        R.push(0xffffffff); // 6f63cb: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f63cd: sete dl
        R.push(0xffffffff); // 6f63d0: push -1
        R.push((R.edx >>> 0)); // 6f63d2: push edx
        R.push(0xffffffff); // 6f63d3: push -1
        R.push((R.eax >>> 0)); // 6f63d5: push eax
        R.push(0x20e9); // 6f63d6: push 0x20e9
        pc = 0x6f63db; continue;
      case 0x6f63db:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f63db: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f63e1: call 0x6d6f70
        pc = 0x6f63e6; continue;
      case 0x6f63e6:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f63e6: mov eax, dword ptr [esi + 0x19e]
        R.ebp = (0x1f7a) | 0; // 6f63ec: mov ebp, 0x1f7a
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 6f63f1: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f63f8: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, 0x0); // 6f63fe: mov dword ptr [ecx + 0x478a], 0
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6f6408: mov edx, dword ptr [esi + 0x69]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 6f640b: add word ptr [esi + 0x35], 0xfe0c
        R.eax = (((R.m.u8(((R.edx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f6411: movsx eax, byte ptr [edx + 0x5a]
        R.push((R.eax >>> 0)); // 6f6415: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6416: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f641b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f641e: test eax, eax
        if (!R.zf) { pc = 0x6f6290; continue; } // 6f6420: jne 0x6f6290
        pc = 0x6f6426; continue;
      case 0x6f6426:
        R.push(0xa); // 6f6426: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6428: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f642d: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 6f6430: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6432: neg al
        R.push((R.eax >>> 0)); // 6f6434: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 6f6435: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f643a: test al, al
        if (R.zf) { pc = 0x6f6290; continue; } // 6f643c: je 0x6f6290
        pc = 0x6f6442; continue;
      case 0x6f6442:
        R.push(0x0); // 6f6442: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f6444: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6f6446: call 0x6eecb0
        pc = 0x6f6290; continue; // 6f644b: jmp 0x6f6290
      case 0x6f6450:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f6450: mov edx, dword ptr [edx + 0x1c]
        pc = 0x6f6453; continue;
      case 0x6f6453:
        R.ebx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6f6453: mov ebx, dword ptr [edx + 0x53]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6f6456: test ebx, ebx
        if (R.zf) { pc = 0x6f6496; continue; } // 6f6458: je 0x6f6496
        pc = 0x6f645a; continue;
      case 0x6f645a:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f645a: test cl, cl
        if (!R.zf) { pc = 0x6f6469; continue; } // 6f645c: jne 0x6f6469
        pc = 0x6f645e; continue;
      case 0x6f645e:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f645e: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6f6464: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x6f6472; continue; // 6f6467: jmp 0x6f6472
      case 0x6f6469:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 6f6469: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6f646f: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x6f6472; continue;
      case 0x6f6472:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6f6472: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 6f6475: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x6f6496; continue; } // 6f6479: jne 0x6f6496
        pc = 0x6f647b; continue;
      case 0x6f647b:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f647b: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 6f6481: push 0
        R.push(0xffffffff); // 6f6483: push -1
        R.push(0xffffffff); // 6f6485: push -1
        R.push(0x0); // 6f6487: push 0
        R.push(0x0); // 6f6489: push 0
        R.push((R.eax >>> 0)); // 6f648b: push eax
        R.push(0x20f5); // 6f648c: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6491: call 0x6d6f70
        pc = 0x6f6496; continue;
      case 0x6f6496:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6496: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6499: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f649c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f64a2: push 0
        R.push(0xffffffff); // 6f64a4: push -1
        R.push(0xffffffff); // 6f64a6: push -1
        R.push((R.edx >>> 0)); // 6f64a8: push edx
        R.push((R.ecx >>> 0)); // 6f64a9: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f64aa: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f64b0: push eax
        R.push(0x2109); // 6f64b1: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f64b6: call 0x6d6f70
        R.ebx = (0x7) | 0; // 6f64bb: mov ebx, 7
        pc = 0x6f64c0; continue;
      case 0x6f64c0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f64c0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f64c3: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f64c6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f64cc: push 0
        R.push(0xffffffff); // 6f64ce: push -1
        R.push(0xffffffff); // 6f64d0: push -1
        R.push((R.edx >>> 0)); // 6f64d2: push edx
        R.push((R.ecx >>> 0)); // 6f64d3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f64d4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f64da: push eax
        R.push((R.edi >>> 0)); // 6f64db: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f64dc: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f64e1: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f64e5: cmp al, 6
        if (R.zf) { pc = 0x6f64f5; continue; } // 6f64e7: je 0x6f64f5
        pc = 0x6f64e9; continue;
      case 0x6f64e9:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f64e9: cmp al, 3
        if (R.zf) { pc = 0x6f64f5; continue; } // 6f64eb: je 0x6f64f5
        pc = 0x6f64ed; continue;
      case 0x6f64ed:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f64ed: cmp al, 4
        if (R.zf) { pc = 0x6f64f5; continue; } // 6f64ef: je 0x6f64f5
        pc = 0x6f64f1; continue;
      case 0x6f64f1:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f64f1: cmp al, 5
        if (!R.zf) { pc = 0x6f6503; continue; } // 6f64f3: jne 0x6f6503
        pc = 0x6f64f5; continue;
      case 0x6f64f5:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f64f5: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f64fb: push 0
        R.push((R.esi >>> 0)); // 6f64fd: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 6f64fe: call 0x6cda20
        pc = 0x6f6503; continue;
      case 0x6f6503:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f6503: cmp bp, 0x1f7a
        if (R.zf) { pc = 0x6f66bf; continue; } // 6f6508: je 0x6f66bf
        pc = 0x6f650e; continue;
      case 0x6f650e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f650e: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6514: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6516: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6f651c: mov byte ptr [esp + 0x18], dl
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6f6520: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6f6524: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6525: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6528: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f652a: sete dl
        R.push((R.edx >>> 0)); // 6f652d: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6f652e: call 0x6ceb90
        R.edi = ((R.eax >>> 0)) | 0; // 6f6533: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6f6535: test edi, edi
        if (!R.zf) { pc = 0x6f6556; continue; } // 6f6537: jne 0x6f6556
        pc = 0x6f6539; continue;
      case 0x6f6539:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6539: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f653c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f6542: test cl, cl
        R.push((R.edi >>> 0)); // 6f6544: push edi
        R.push(0xffffffff); // 6f6545: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f6547: sete cl
        R.push(0xffffffff); // 6f654a: push -1
        R.push((R.ecx >>> 0)); // 6f654c: push ecx
        R.push(0xffffffff); // 6f654d: push -1
        R.push((R.eax >>> 0)); // 6f654f: push eax
        R.push((R.ebp >>> 0)); // 6f6550: push ebp
        pc = 0x6f66b4; continue; // 6f6551: jmp 0x6f66b4
      case 0x6f6556:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6556: mov al, byte ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f655a: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 6f655d: push 0
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f655f: cmp al, bl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6561: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f6567: push -1
        R.push(0xffffffff); // 6f6569: push -1
        if (!R.zf) { pc = 0x6f657f; continue; } // 6f656b: jne 0x6f657f
        pc = 0x6f656d; continue;
      case 0x6f656d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f656d: mov cl, byte ptr [edi + 0x2e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f6570: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f6572: sete dl
        R.push((R.edx >>> 0)); // 6f6575: push edx
        R.push((R.ecx >>> 0)); // 6f6576: push ecx
        R.push((R.eax >>> 0)); // 6f6577: push eax
        R.push(0x21e2); // 6f6578: push 0x21e2
        pc = 0x6f6589; continue; // 6f657d: jmp 0x6f6589
      case 0x6f657f:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f657f: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f6581: sete dl
        R.push((R.edx >>> 0)); // 6f6584: push edx
        R.push(0xffffffff); // 6f6585: push -1
        R.push((R.eax >>> 0)); // 6f6587: push eax
        R.push((R.ebp >>> 0)); // 6f6588: push ebp
        pc = 0x6f6589; continue;
      case 0x6f6589:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6589: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f658f: call 0x6d6f70
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f79, 16); // 6f6594: cmp bp, 0x1f79
        if (!R.zf) { pc = 0x6f66bf; continue; } // 6f6599: jne 0x6f66bf
        pc = 0x6f659f; continue;
      case 0x6f659f:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f659f: cmp byte ptr [esp + 0x18], bl
        if (!R.zf) { pc = 0x6f662e; continue; } // 6f65a3: jne 0x6f662e
        pc = 0x6f65a9; continue;
      case 0x6f65a9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f65a9: mov cl, byte ptr [edi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6f65ac: cmp cl, 1
        if (!R.zf) { pc = 0x6f65bb; continue; } // 6f65af: jne 0x6f65bb
        pc = 0x6f65b1; continue;
      case 0x6f65b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f65b1: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f65b7: cmp al, 4
        if (R.cL) { pc = 0x6f65d1; continue; } // 6f65b9: jl 0x6f65d1
        pc = 0x6f65bb; continue;
      case 0x6f65bb:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f65bb: test cl, cl
        if (!R.zf) { pc = 0x6f66bf; continue; } // 6f65bd: jne 0x6f66bf
        pc = 0x6f65c3; continue;
      case 0x6f65c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f65c3: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6f65c9: cmp al, bl
        if (R.cLE) { pc = 0x6f66bf; continue; } // 6f65cb: jle 0x6f66bf
        pc = 0x6f65d1; continue;
      case 0x6f65d1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f65d1: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f65d4: mov cl, byte ptr [edi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f65da: cmp dl, 1
        if (!R.zf) { pc = 0x6f65f7; continue; } // 6f65dd: jne 0x6f65f7
        pc = 0x6f65df; continue;
      case 0x6f65df:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f65df: cmp cl, 2
        if (R.cL) { pc = 0x6f660d; continue; } // 6f65e2: jl 0x6f660d
        pc = 0x6f65e4; continue;
      case 0x6f65e4:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f65e4: cmp cl, 6
        if (!R.cLE) { pc = 0x6f660d; continue; } // 6f65e7: jg 0x6f660d
        pc = 0x6f65e9; continue;
      case 0x6f65e9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f65e9: cmp al, 0xa
        if (R.cL) { pc = 0x6f660d; continue; } // 6f65eb: jl 0x6f660d
        pc = 0x6f65ed; continue;
      case 0x6f65ed:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f65ed: cmp al, 0xb
        if (R.cLE) { pc = 0x6f66bf; continue; } // 6f65ef: jle 0x6f66bf
        pc = 0x6f65f5; continue;
      case 0x6f65f5:
        pc = 0x6f660d; continue; // 6f65f5: jmp 0x6f660d
      case 0x6f65f7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 6f65f7: cmp cl, 2
        if (R.cL) { pc = 0x6f660d; continue; } // 6f65fa: jl 0x6f660d
        pc = 0x6f65fc; continue;
      case 0x6f65fc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 6f65fc: cmp cl, 6
        if (!R.cLE) { pc = 0x6f660d; continue; } // 6f65ff: jg 0x6f660d
        pc = 0x6f6601; continue;
      case 0x6f6601:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6601: test al, al
        if (R.cL) { pc = 0x6f660d; continue; } // 6f6603: jl 0x6f660d
        pc = 0x6f6605; continue;
      case 0x6f6605:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6605: cmp al, 1
        if (R.cLE) { pc = 0x6f66bf; continue; } // 6f6607: jle 0x6f66bf
        pc = 0x6f660d; continue;
      case 0x6f660d:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f660d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6613: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f6615: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6617: mov dl, byte ptr [edi + 0x2e]
        R.push(0xffffffff); // 6f661a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f661c: sete cl
        R.push(0xffffffff); // 6f661f: push -1
        R.push((R.ecx >>> 0)); // 6f6621: push ecx
        R.push((R.edx >>> 0)); // 6f6622: push edx
        R.push((R.eax >>> 0)); // 6f6623: push eax
        R.push(0x21e1); // 6f6624: push 0x21e1
        pc = 0x6f66b4; continue; // 6f6629: jmp 0x6f66b4
      case 0x6f662e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f662e: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6634: cmp al, 2
        if (R.cL) { pc = 0x6f663c; continue; } // 6f6636: jl 0x6f663c
        pc = 0x6f6638; continue;
      case 0x6f6638:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6638: cmp al, 6
        if (R.cLE) { pc = 0x6f6679; continue; } // 6f663a: jle 0x6f6679
        pc = 0x6f663c; continue;
      case 0x6f663c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f663c: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f663f: cmp al, 1
        if (!R.zf) { pc = 0x6f664c; continue; } // 6f6641: jne 0x6f664c
        pc = 0x6f6643; continue;
      case 0x6f6643:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 6f6643: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x6f6658; continue; } // 6f664a: jl 0x6f6658
        pc = 0x6f664c; continue;
      case 0x6f664c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f664c: test al, al
        if (!R.zf) { pc = 0x6f6679; continue; } // 6f664e: jne 0x6f6679
        pc = 0x6f6650; continue;
      case 0x6f6650:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f6650: cmp byte ptr [edi + 0x103], bl
        if (R.cLE) { pc = 0x6f6679; continue; } // 6f6656: jle 0x6f6679
        pc = 0x6f6658; continue;
      case 0x6f6658:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6658: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f665b: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f665e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6664: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f6666: test cl, cl
        R.push(0xffffffff); // 6f6668: push -1
        R.push(0xffffffff); // 6f666a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f666c: sete cl
        R.push((R.ecx >>> 0)); // 6f666f: push ecx
        R.push((R.edx >>> 0)); // 6f6670: push edx
        R.push((R.eax >>> 0)); // 6f6671: push eax
        R.push(0x21df); // 6f6672: push 0x21df
        pc = 0x6f66b4; continue; // 6f6677: jmp 0x6f66b4
      case 0x6f6679:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6679: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f667c: cmp al, 1
        if (!R.zf) { pc = 0x6f6689; continue; } // 6f667e: jne 0x6f6689
        pc = 0x6f6680; continue;
      case 0x6f6680:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 6f6680: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x6f6695; continue; } // 6f6687: jl 0x6f6695
        pc = 0x6f6689; continue;
      case 0x6f6689:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6689: test al, al
        if (!R.zf) { pc = 0x6f66bf; continue; } // 6f668b: jne 0x6f66bf
        pc = 0x6f668d; continue;
      case 0x6f668d:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6f668d: cmp byte ptr [edi + 0x103], bl
        if (R.cLE) { pc = 0x6f66bf; continue; } // 6f6693: jle 0x6f66bf
        pc = 0x6f6695; continue;
      case 0x6f6695:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6695: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6698: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f669b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f66a1: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6f66a3: test cl, cl
        R.push(0xffffffff); // 6f66a5: push -1
        R.push(0xffffffff); // 6f66a7: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6f66a9: sete cl
        R.push((R.ecx >>> 0)); // 6f66ac: push ecx
        R.push((R.edx >>> 0)); // 6f66ad: push edx
        R.push((R.eax >>> 0)); // 6f66ae: push eax
        R.push(0x21e0); // 6f66af: push 0x21e0
        pc = 0x6f66b4; continue;
      case 0x6f66b4:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f66b4: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f66ba: call 0x6d6f70
        pc = 0x6f66bf; continue;
      case 0x6f66bf:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6f66bf: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f66c3: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 6f66c9: push eax
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 6f66ca: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f66cf: test al, al
        if (!R.zf) { pc = 0x6f67a3; continue; } // 6f66d1: jne 0x6f67a3
        pc = 0x6f66d7; continue;
      case 0x6f66d7:
        R.push(0x9); // 6f66d7: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f66d9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f66de: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f66e1: test eax, eax
        if (!R.zf) { pc = 0x6f6789; continue; } // 6f66e3: jne 0x6f6789
        pc = 0x6f66e9; continue;
      case 0x6f66e9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f66e9: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f66ec: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f66f2: push 0
        R.push(0xffffffff); // 6f66f4: push -1
        R.push(0xffffffff); // 6f66f6: push -1
        R.push((R.ecx >>> 0)); // 6f66f8: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f66f9: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f66ff: push -1
        R.push((R.eax >>> 0)); // 6f6701: push eax
        R.push(0x20df); // 6f6702: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6707: call 0x6d6f70
        R.push(0x3); // 6f670c: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f670e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6713: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f6716: test eax, eax
        if (!R.zf) { pc = 0x6f673d; continue; } // 6f6718: jne 0x6f673d
        pc = 0x6f671a; continue;
      case 0x6f671a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f671a: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f671d: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6723: push 0
        R.push(0xffffffff); // 6f6725: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6727: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f672d: push -1
        R.push((R.edx >>> 0)); // 6f672f: push edx
        R.push(0xffffffff); // 6f6730: push -1
        R.push((R.eax >>> 0)); // 6f6732: push eax
        R.push(0x20e0); // 6f6733: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6738: call 0x6d6f70
        pc = 0x6f673d; continue;
      case 0x6f673d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f673d: mov al, byte ptr [esp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6741: cmp al, 6
        if (R.zf) { pc = 0x6f6758; continue; } // 6f6743: je 0x6f6758
        pc = 0x6f6745; continue;
      case 0x6f6745:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6f6745: cmp al, 3
        if (R.zf) { pc = 0x6f6758; continue; } // 6f6747: je 0x6f6758
        pc = 0x6f6749; continue;
      case 0x6f6749:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6f6749: cmp al, 4
        if (R.zf) { pc = 0x6f6758; continue; } // 6f674b: je 0x6f6758
        pc = 0x6f674d; continue;
      case 0x6f674d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6f674d: cmp al, 5
        if (R.zf) { pc = 0x6f6758; continue; } // 6f674f: je 0x6f6758
        pc = 0x6f6751; continue;
      case 0x6f6751:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7a, 16); // 6f6751: cmp bp, 0x1f7a
        if (!R.zf) { pc = 0x6f6789; continue; } // 6f6756: jne 0x6f6789
        pc = 0x6f6758; continue;
      case 0x6f6758:
        R.push(0x2); // 6f6758: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f675a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f675f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f6762: test eax, eax
        if (!R.zf) { pc = 0x6f6789; continue; } // 6f6764: jne 0x6f6789
        pc = 0x6f6766; continue;
      case 0x6f6766:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6766: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6769: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f676f: push 0
        R.push(0xffffffff); // 6f6771: push -1
        R.push(0xffffffff); // 6f6773: push -1
        R.push((R.ecx >>> 0)); // 6f6775: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6776: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6f677c: push -1
        R.push((R.eax >>> 0)); // 6f677e: push eax
        R.push(0x20d9); // 6f677f: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6784: call 0x6d6f70
        pc = 0x6f6789; continue;
      case 0x6f6789:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6f6789: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f678d: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 6f6793: push edx
        R.push((R.esi >>> 0)); // 6f6794: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 6f6795: call 0x6bb8d0
        R.push(0x0); // 6f679a: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6f679c: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 6f679e: call 0x716e10
        pc = 0x6f67a3; continue;
      case 0x6f67a3:
        R.edi = (R.pop()) | 0; // 6f67a3: pop edi
        R.esi = (R.pop()) | 0; // 6f67a4: pop esi
        R.ebp = (R.pop()) | 0; // 6f67a5: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f67a6: mov al, 1
        R.ebx = (R.pop()) | 0; // 6f67a8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f67a9: add esp, 0x218
        return R.ret(4); // 6f67af: ret 0x10
      case 0x6f67b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f67b2: cmp al, 2
        if (R.cL) { pc = 0x6f67e1; continue; } // 6f67b4: jl 0x6f67e1
        pc = 0x6f67b6; continue;
      case 0x6f67b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f67b6: cmp al, 6
        if (!R.cLE) { pc = 0x6f67e1; continue; } // 6f67b8: jg 0x6f67e1
        pc = 0x6f67ba; continue;
      case 0x6f67ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f67ba: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f67c0: test al, al
        if (R.cL) { pc = 0x6f67e1; continue; } // 6f67c2: jl 0x6f67e1
        pc = 0x6f67c4; continue;
      case 0x6f67c4:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f67c4: cmp al, 1
        if (!R.cLE) { pc = 0x6f67e1; continue; } // 6f67c6: jg 0x6f67e1
        pc = 0x6f67c8; continue;
      case 0x6f67c8:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f67c8: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f67ce: push 0
        R.push(0xffffffff); // 6f67d0: push -1
        R.push(0xffffffff); // 6f67d2: push -1
        R.push((R.ecx >>> 0)); // 6f67d4: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f67d5: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f67d8: push ecx
        R.push((R.eax >>> 0)); // 6f67d9: push eax
        R.push(0x1fe2); // 6f67da: push 0x1fe2
        pc = 0x6f6804; continue; // 6f67df: jmp 0x6f6804
      case 0x6f67e1:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f67e1: mov eax, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x4, 8); // 6f67e7: cmp byte ptr [eax + 0x8ea9], 4
        if (!R.cL) { pc = 0x6f680f; continue; } // 6f67ee: jge 0x6f680f
        pc = 0x6f67f0; continue;
      case 0x6f67f0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f67f0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f67f3: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f67f6: push 0
        R.push(0xffffffff); // 6f67f8: push -1
        R.push(0xffffffff); // 6f67fa: push -1
        R.push((R.edx >>> 0)); // 6f67fc: push edx
        R.push((R.ecx >>> 0)); // 6f67fd: push ecx
        R.push((R.eax >>> 0)); // 6f67fe: push eax
        R.push(0x1f5f); // 6f67ff: push 0x1f5f
        pc = 0x6f6804; continue;
      case 0x6f6804:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6804: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f680a: call 0x6d6f70
        pc = 0x6f680f; continue;
      case 0x6f680f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6f680f: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6f6811: call 0x6f0630
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6f6816: mov edi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f681a: mov edx, dword ptr [esi + 0x19e]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 6f6820: mov word ptr [esi + 0x198], di
        R.eax = (0x2e8ba2e9) | 0; // 6f6827: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.edx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6f682c: movsx ecx, word ptr [edx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6f6833: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6f6835: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6f6837: mov eax, edx
        R.ebx = ((R.edx >>> 0)) | 0; // 6f6839: mov ebx, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6f683b: shr eax, 0x1f
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6f683e: add ebx, eax
        R.sub(((R.edi >>> 0) & 0xffff), 0x15, 16); // 6f6840: cmp di, 0x15
        if (!R.zf) { pc = 0x6f6908; continue; } // 6f6844: jne 0x6f6908
        pc = 0x6f684a; continue;
      case 0x6f684a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f684a: mov al, byte ptr [esi + 7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f684d: test al, al
        if (R.zf) { pc = 0x6f6871; continue; } // 6f684f: je 0x6f6871
        pc = 0x6f6851; continue;
      case 0x6f6851:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6f6851: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f6853: and eax, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6858: mov cl, byte ptr [esi + 8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6f685b: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6f685f: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6f6863: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6f6867: fidiv dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6f686b: fstp dword ptr [esp + 0x10]
        pc = 0x6f6879; continue; // 6f686f: jmp 0x6f6879
      case 0x6f6871:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6f6871: mov dword ptr [esp + 0x10], 0
        pc = 0x6f6879; continue;
      case 0x6f6879:
        R.push(0x14); // 6f6879: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f687b: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x37, 8)) & 0xff) << 0)) | 0; // 6f6880: add al, 0x37
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6882: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f6885: cmp bl, al
        if (R.cLE) { pc = 0x6f69b0; continue; } // 6f6887: jle 0x6f69b0
        pc = 0x6f688d; continue;
      case 0x6f688d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f688d: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6890: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f6896: test dl, dl
        if (R.zf) { pc = 0x6f68a2; continue; } // 6f6898: je 0x6f68a2
        pc = 0x6f689a; continue;
      case 0x6f689a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f689a: mov al, byte ptr [ecx + 0xf5bd]
        pc = 0x6f68a8; continue; // 6f68a0: jmp 0x6f68a8
      case 0x6f68a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f68a2: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f68a8; continue;
      case 0x6f68a8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f68a8: test al, al
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f68aa: jne 0x6f69b0
        pc = 0x6f68b0; continue;
      case 0x6f68b0:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6f68b0: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f68b4: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f68ba: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f68bc: test ah, 0x41
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f68bf: jne 0x6f69b0
        pc = 0x6f68c5; continue;
      case 0x6f68c5:
        R.sub(R.m.u8(((R.esi + 0x8) | 0) >>> 0), 0x3, 8); // 6f68c5: cmp byte ptr [esi + 8], 3
        if (R.cBE) { pc = 0x6f69b0; continue; } // 6f68c9: jbe 0x6f69b0
        pc = 0x6f68cf; continue;
      case 0x6f68cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f68cf: mov al, byte ptr [esi + 9]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f68d2: test al, al
        if (R.zf) { pc = 0x6f69b0; continue; } // 6f68d4: je 0x6f69b0
        pc = 0x6f68da; continue;
      case 0x6f68da:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f68da: cmp word ptr [esi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f69b0; continue; } // 6f68e0: jle 0x6f69b0
        pc = 0x6f68e6; continue;
      case 0x6f68e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f68e6: mov al, byte ptr [esi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f68ec: test al, al
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f68ee: jne 0x6f69b0
        pc = 0x6f68f4; continue;
      case 0x6f68f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f68f4: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f68f7: push 0
        R.push((R.edx >>> 0)); // 6f68f9: push edx
        R.push((R.eax >>> 0)); // 6f68fa: push eax
        R.push((R.edx >>> 0)); // 6f68fb: push edx
        R.push((R.eax >>> 0)); // 6f68fc: push eax
        R.push((R.ecx >>> 0)); // 6f68fd: push ecx
        R.push(0x21ce); // 6f68fe: push 0x21ce
        pc = 0x6f699e; continue; // 6f6903: jmp 0x6f699e
      case 0x6f6908:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6908: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f690b: test al, al
        if (R.zf) { pc = 0x6f692f; continue; } // 6f690d: je 0x6f692f
        pc = 0x6f690f; continue;
      case 0x6f690f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6f690f: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 6f6911: and eax, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6916: mov dl, byte ptr [esi + 5]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6f6919: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 6f691d: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6f6921: mov dword ptr [esp + 0x14], eax
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 6f6925: fidiv dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6f6929: fstp dword ptr [esp + 0x10]
        pc = 0x6f6937; continue; // 6f692d: jmp 0x6f6937
      case 0x6f692f:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6f692f: mov dword ptr [esp + 0x10], 0
        pc = 0x6f6937; continue;
      case 0x6f6937:
        R.push(0x14); // 6f6937: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6939: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x41, 8)) & 0xff) << 0)) | 0; // 6f693e: add al, 0x41
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6940: add esp, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f6943: cmp bl, al
        if (R.cLE) { pc = 0x6f69b0; continue; } // 6f6945: jle 0x6f69b0
        pc = 0x6f6947; continue;
      case 0x6f6947:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6947: mov dl, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f694a: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6f6950: test dl, dl
        if (R.zf) { pc = 0x6f695c; continue; } // 6f6952: je 0x6f695c
        pc = 0x6f6954; continue;
      case 0x6f6954:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6954: mov al, byte ptr [ecx + 0xf5bd]
        pc = 0x6f6962; continue; // 6f695a: jmp 0x6f6962
      case 0x6f695c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0xf5f3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f695c: mov al, byte ptr [ecx + 0xf5f3]
        pc = 0x6f6962; continue;
      case 0x6f6962:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6962: test al, al
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f6964: jne 0x6f69b0
        pc = 0x6f6966; continue;
      case 0x6f6966:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 6f6966: fld dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.725); R.fpop(); // 6f696a: fcomp qword ptr [0x96a6a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6f6970: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6f6972: test ah, 0x41
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f6975: jne 0x6f69b0
        pc = 0x6f6977; continue;
      case 0x6f6977:
        R.sub(R.m.u8(((R.esi + 0x6) | 0) >>> 0), 0x1, 8); // 6f6977: cmp byte ptr [esi + 6], 1
        if (R.cBE) { pc = 0x6f69b0; continue; } // 6f697b: jbe 0x6f69b0
        pc = 0x6f697d; continue;
      case 0x6f697d:
        R.sub(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1a5e, 16); // 6f697d: cmp word ptr [esi + 0x35], 0x1a5e
        if (R.cLE) { pc = 0x6f69b0; continue; } // 6f6983: jle 0x6f69b0
        pc = 0x6f6985; continue;
      case 0x6f6985:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xfd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6985: mov al, byte ptr [esi + 0xfd]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f698b: test al, al
        if (!R.zf) { pc = 0x6f69b0; continue; } // 6f698d: jne 0x6f69b0
        pc = 0x6f698f; continue;
      case 0x6f698f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f698f: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f6992: push 0
        R.push((R.edx >>> 0)); // 6f6994: push edx
        R.push((R.eax >>> 0)); // 6f6995: push eax
        R.push((R.edx >>> 0)); // 6f6996: push edx
        R.push((R.eax >>> 0)); // 6f6997: push eax
        R.push((R.ecx >>> 0)); // 6f6998: push ecx
        R.push(0x21cd); // 6f6999: push 0x21cd
        pc = 0x6f699e; continue;
      case 0x6f699e:
        R.ecx = (R.m.u32(((R.ecx + 0x8f7a) | 0) >>> 0)) | 0; // 6f699e: mov ecx, dword ptr [ecx + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f69a4: call 0x6d6f70
        R.m.w8(((R.esi + 0xfd) | 0) >>> 0, 0x1); // 6f69a9: mov byte ptr [esi + 0xfd], 1
        pc = 0x6f69b0; continue;
      case 0x6f69b0:
        R.edi = (R.pop()) | 0; // 6f69b0: pop edi
        R.esi = (R.pop()) | 0; // 6f69b1: pop esi
        R.ebp = (R.pop()) | 0; // 6f69b2: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f69b3: mov al, 1
        R.ebx = (R.pop()) | 0; // 6f69b5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f69b6: add esp, 0x218
        return R.ret(4); // 6f69bc: ret 0x10
      case 0x6f69bf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x238) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f69bf: mov al, byte ptr [esp + 0x238]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f69c6: test al, al
        if (R.zf) { pc = 0x6f69d7; continue; } // 6f69c8: je 0x6f69d7
        pc = 0x6f69ca; continue;
      case 0x6f69ca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f69ca: mov cl, byte ptr [esi + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f69cd: inc cl
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xa, 16)); // 6f69cf: add word ptr [esi + 0x35], 0xa
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f69d4: mov byte ptr [esi + 0x12], cl
        pc = 0x6f69d7; continue;
      case 0x6f69d7:
        R.push((R.esi >>> 0)); // 6f69d7: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6f69d8: mov ecx, ebx
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6f69da: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6f69df: cmp ax, 1
        if (!R.zf) { pc = 0x6f6a08; continue; } // 6f69e3: jne 0x6f6a08
        pc = 0x6f69e5; continue;
      case 0x6f69e5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f69e5: mov cl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6f69e8: cmp cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f69ea: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x6f6a36; continue; } // 6f69f0: jne 0x6f6a36
        pc = 0x6f69f2; continue;
      case 0x6f69f2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f69f2: cmp al, 2
        if (R.cL) { pc = 0x6f6a08; continue; } // 6f69f4: jl 0x6f6a08
        pc = 0x6f69f6; continue;
      case 0x6f69f6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f69f6: cmp al, 6
        if (!R.cLE) { pc = 0x6f6a08; continue; } // 6f69f8: jg 0x6f6a08
        pc = 0x6f69fa; continue;
      case 0x6f69fa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f69fa: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 6f6a00: cmp al, 0xa
        if (R.cL) { pc = 0x6f6a08; continue; } // 6f6a02: jl 0x6f6a08
        pc = 0x6f6a04; continue;
      case 0x6f6a04:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f6a04: cmp al, 0xb
        if (R.cLE) { pc = 0x6f6a4c; continue; } // 6f6a06: jle 0x6f6a4c
        pc = 0x6f6a08; continue;
      case 0x6f6a08:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a08: mov al, byte ptr [esp + 0x230]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a0f: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a12: mov cl, byte ptr [esi + 0x2e]
        R.push(0x0); // 6f6a15: push 0
        R.push(0xffffffff); // 6f6a17: push -1
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6a19: cmp al, 2
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6a1b: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 6f6a21: push -1
        R.push((R.edx >>> 0)); // 6f6a23: push edx
        R.push((R.ecx >>> 0)); // 6f6a24: push ecx
        R.push((R.eax >>> 0)); // 6f6a25: push eax
        if (R.cLE) { pc = 0x6f6ac1; continue; } // 6f6a26: jle 0x6f6ac1
        pc = 0x6f6a2c; continue;
      case 0x6f6a2c:
        R.push(0x1f71); // 6f6a2c: push 0x1f71
        pc = 0x6f6ac6; continue; // 6f6a31: jmp 0x6f6ac6
      case 0x6f6a36:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6f6a36: cmp al, 2
        if (R.cL) { pc = 0x6f6a08; continue; } // 6f6a38: jl 0x6f6a08
        pc = 0x6f6a3a; continue;
      case 0x6f6a3a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6f6a3a: cmp al, 6
        if (!R.cLE) { pc = 0x6f6a08; continue; } // 6f6a3c: jg 0x6f6a08
        pc = 0x6f6a3e; continue;
      case 0x6f6a3e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a3e: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f6a44: test al, al
        if (R.cL) { pc = 0x6f6a08; continue; } // 6f6a46: jl 0x6f6a08
        pc = 0x6f6a48; continue;
      case 0x6f6a48:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6f6a48: cmp al, 1
        if (!R.cLE) { pc = 0x6f6a08; continue; } // 6f6a4a: jg 0x6f6a08
        pc = 0x6f6a4c; continue;
      case 0x6f6a4c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6a4c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6a52: push 0
        R.push(0xffffffff); // 6f6a54: push -1
        R.push(0xffffffff); // 6f6a56: push -1
        R.push((R.ecx >>> 0)); // 6f6a58: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a59: mov cl, byte ptr [esi + 0x2e]
        R.push((R.ecx >>> 0)); // 6f6a5c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6a5d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 6f6a63: push eax
        R.push(0x20d4); // 6f6a64: push 0x20d4
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6a69: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6a6e: mov eax, dword ptr [esi + 0x19e]
        R.push(0xa); // 6f6a74: push 0xa
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), 0xfffffed4, 32)); // 6f6a76: add dword ptr [eax + 0x4782], 0xfffffed4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6a80: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6a85: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f6a88: test eax, eax
        if (R.zf) { pc = 0x6f6aa0; continue; } // 6f6a8a: je 0x6f6aa0
        pc = 0x6f6a8c; continue;
      case 0x6f6a8c:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6a8c: mov edx, dword ptr [esi + 0x19e]
        R.push(0x0); // 6f6a92: push 0
        R.push(0x1); // 6f6a94: push 1
        R.push(0x1); // 6f6a96: push 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6a98: mov al, byte ptr [edx + 0x8eaa]
        pc = 0x6f6afa; continue; // 6f6a9e: jmp 0x6f6afa
      case 0x6f6aa0:
        R.push(0xc8); // 6f6aa0: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6aa5: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6aaa: mov edx, dword ptr [esi + 0x19e]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6ab0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6f6ab3: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6ab5: mov al, byte ptr [edx + 0x8eaa]
        if (R.zf) { pc = 0x6f6af5; continue; } // 6f6abb: je 0x6f6af5
        pc = 0x6f6abd; continue;
      case 0x6f6abd:
        R.push(0x0); // 6f6abd: push 0
        pc = 0x6f6af6; continue; // 6f6abf: jmp 0x6f6af6
      case 0x6f6ac1:
        R.push(0x213e); // 6f6ac1: push 0x213e
        pc = 0x6f6ac6; continue;
      case 0x6f6ac6:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6f6ac6: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6f6acc: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6ad1: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 6f6ad7: mov ecx, dword ptr [eax + 0x4782]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffed4, 32)) | 0; // 6f6add: add ecx, 0xfffffed4
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ecx >>> 0)); // 6f6ae3: mov dword ptr [eax + 0x4782], ecx
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6ae9: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6aef: mov al, byte ptr [edx + 0x8eaa]
        pc = 0x6f6af5; continue;
      case 0x6f6af5:
        R.push((R.esi >>> 0)); // 6f6af5: push esi
        pc = 0x6f6af6; continue;
      case 0x6f6af6:
        R.push(0x1); // 6f6af6: push 1
        R.push(0x0); // 6f6af8: push 0
        pc = 0x6f6afa; continue;
      case 0x6f6afa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6afa: mov cl, byte ptr [esi + 0x27]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6f6afd: movsx edx, al
        R.push((R.ecx >>> 0)); // 6f6b00: push ecx
        R.push((R.edx >>> 0)); // 6f6b01: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6b02: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6b07: mov cl, byte ptr [esi + 0x102]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6b0d: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f6b10: inc al
        R.push((R.eax >>> 0)); // 6f6b12: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6b13: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 6f6b19: push eax
        R.push((R.ecx >>> 0)); // 6f6b1a: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 6f6b1b: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 6f6b21: call 0x6cd770
        R.push(0x2); // 6f6b26: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f6b28: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f6b2d: mov cl, byte ptr [esi + 0x2b]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6f6b30: mov dx, word ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6f6b35: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6b38: add cl, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6f6b3a: mov byte ptr [esi + 0x2b], cl
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6f6b3d: mov word ptr [esi + 0x198], dx
        R.edi = (R.pop()) | 0; // 6f6b44: pop edi
        R.esi = (R.pop()) | 0; // 6f6b45: pop esi
        R.ebp = (R.pop()) | 0; // 6f6b46: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6f6b47: mov al, 1
        R.ebx = (R.pop()) | 0; // 6f6b49: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f6b4a: add esp, 0x218
        return R.ret(4); // 6f6b50: ret 0x10
      case 0x6f6b53:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 6f6b53: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 6f6b57: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 6f6b5e: push eax
        R.push((R.ecx >>> 0)); // 6f6b5f: push ecx
        R.push(0x0); // 6f6b60: push 0
        R.push(0x0); // 6f6b62: push 0
        R.push(0xa16058); // 6f6b64: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6f6b69: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6f6b6e: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 6f6b71: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6f6b75: lea eax, [esp + 0x128]
        R.push(0x17e2); // 6f6b7c: push 0x17e2
        R.push((R.edx >>> 0)); // 6f6b81: push edx
        R.push((R.eax >>> 0)); // 6f6b82: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6f6b83: call 0x90d130
        R.push((R.eax >>> 0)); // 6f6b88: push eax
        R.push(0x9870e8); // 6f6b89: push 0x9870e8
        R.push(0xae24d0); // 6f6b8e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6f6b93: call 0x944c9f
        R.push(0x0); // 6f6b98: push 0
        R.push(0xae24d0); // 6f6b9a: push 0xae24d0
        R.push(0x9870e0); // 6f6b9f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6f6ba4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6f6ba9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6f6bac: mov dword ptr [0xb67a34], 0
        pc = 0x6f6bb6; continue;
      case 0x6f6bb6:
        R.edi = (R.pop()) | 0; // 6f6bb6: pop edi
        R.esi = (R.pop()) | 0; // 6f6bb7: pop esi
        R.ebp = (R.pop()) | 0; // 6f6bb8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6f6bb9: xor al, al
        R.ebx = (R.pop()) | 0; // 6f6bbb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 6f6bbc: add esp, 0x218
        return R.ret(4); // 6f6bc2: ret 0x10
      default: throw new Error(`f_6f5c30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
