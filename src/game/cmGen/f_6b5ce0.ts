// 0x6b5ce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6b97a0=0t, 6b98c0=1tc, 7293f0=2tc, 90d130=0, 90d6b0=1tc, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b5ce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b5ce0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b5ce0:
        R.eax = (0) | 0; // 6b5ce0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6b5ce6: push -1
        R.push(0x95d25e); // 6b5ce8: push 0x95d25e
        R.push((R.eax >>> 0)); // 6b5ced: push eax
        /* fs */ // 6b5cee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 6b5cf5: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 6b5cfb: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 6b5cfc: mov ebx, ecx
        R.ecx = (R.m.u32(((0xb67a54) | 0) >>> 0)) | 0; // 6b5cfe: mov ecx, dword ptr [0xb67a54]
        R.push((R.ebp >>> 0)); // 6b5d04: push ebp
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b5d05: inc ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b5d06: xor ebp, ebp
        R.push((R.esi >>> 0)); // 6b5d08: push esi
        R.sub((R.ecx >>> 0), 0x64, 32); // 6b5d09: cmp ecx, 0x64
        R.push((R.edi >>> 0)); // 6b5d0c: push edi
        R.m.w32(((0xb67a54) | 0) >>> 0, (R.ecx >>> 0)); // 6b5d0d: mov dword ptr [0xb67a54], ecx
        if (R.cLE) { pc = 0x6b5d1d; continue; } // 6b5d13: jle 0x6b5d1d
        pc = 0x6b5d15; continue;
      case 0x6b5d15:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b5d15: xor ecx, ecx
        R.m.w32(((0xb67a54) | 0) >>> 0, (R.ecx >>> 0)); // 6b5d17: mov dword ptr [0xb67a54], ecx
        pc = 0x6b5d1d; continue;
      case 0x6b5d1d:
        R.edi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 6b5d1d: mov edi, dword ptr [esp + 0x224]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6b5d24: cmp edi, ebp
        if (!R.zf) { pc = 0x6b5d6c; continue; } // 6b5d26: jne 0x6b5d6c
        pc = 0x6b5d28; continue;
      case 0x6b5d28:
        R.eax = (R.m.u32(((0xae3138) | 0) >>> 0)) | 0; // 6b5d28: mov eax, dword ptr [0xae3138]
        R.esi = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6b5d2d: mov esi, dword ptr [eax + 4]
        R.logic((R.esi >>> 0) & 0x40000, 32); // 6b5d30: test esi, 0x40000
        if (R.zf) { pc = 0x6b5d4f; continue; } // 6b5d36: je 0x6b5d4f
        pc = 0x6b5d38; continue;
      case 0x6b5d38:
        R.eax = ((R.ecx >>> 0)) | 0; // 6b5d38: mov eax, ecx
        R.ebp = (0x3) | 0; // 6b5d3a: mov ebp, 3
        R.edx = R.eax < 0 ? -1 : 0; // 6b5d3f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebp >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b5d40: idiv ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6b5d42: test edx, edx
        if (R.cLE) { pc = 0x6b5d4d; continue; } // 6b5d44: jle 0x6b5d4d
        pc = 0x6b5d46; continue;
      case 0x6b5d46:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5d46: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5d48: jmp 0x6b5ee4
      case 0x6b5d4d:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b5d4d: xor ebp, ebp
        pc = 0x6b5d4f; continue;
      case 0x6b5d4f:
        R.logic((R.esi >>> 0) & 0x80000, 32); // 6b5d4f: test esi, 0x80000
        if (R.zf) { pc = 0x6b5d6c; continue; } // 6b5d55: je 0x6b5d6c
        pc = 0x6b5d57; continue;
      case 0x6b5d57:
        R.eax = ((R.ecx >>> 0)) | 0; // 6b5d57: mov eax, ecx
        R.ecx = (0x6) | 0; // 6b5d59: mov ecx, 6
        R.edx = R.eax < 0 ? -1 : 0; // 6b5d5e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6b5d5f: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6b5d61: test edx, edx
        if (R.cLE) { pc = 0x6b5d6c; continue; } // 6b5d63: jle 0x6b5d6c
        pc = 0x6b5d65; continue;
      case 0x6b5d65:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5d65: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5d67: jmp 0x6b5ee4
      case 0x6b5d6c:
        R.ecx = (R.m.u32(((R.ebx + 0x2f) | 0) >>> 0)) | 0; // 6b5d6c: mov ecx, dword ptr [ebx + 0x2f]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6b5d6f: cmp ecx, ebp
        if (!R.cL) { pc = 0x6b5d7a; continue; } // 6b5d71: jge 0x6b5d7a
        pc = 0x6b5d73; continue;
      case 0x6b5d73:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5d73: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5d75: jmp 0x6b5ee4
      case 0x6b5d7a:
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b5d7a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b5d81: sub eax, ecx
        R.ecx = (R.m.u32(((R.ebx + 0x19) | 0) >>> 0)) | 0; // 6b5d83: mov ecx, dword ptr [ebx + 0x19]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b5d86: lea eax, [eax + eax*2]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 6b5d89: lea esi, [eax + eax*4]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b5d8c: add esi, ecx
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5d8e: mov ecx, dword ptr [esi + 0x57]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6b5d91: cmp ecx, ebp
        if (!R.zf) { pc = 0x6b5d9c; continue; } // 6b5d93: jne 0x6b5d9c
        pc = 0x6b5d95; continue;
      case 0x6b5d95:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5d95: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5d97: jmp 0x6b5ee4
      case 0x6b5d9c:
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6b5d9c: cmp edi, ebp
        if (R.zf) { pc = 0x6b5dcc; continue; } // 6b5d9e: je 0x6b5dcc
        pc = 0x6b5da0; continue;
      case 0x6b5da0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5da0: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b5da3: cmp al, 2
        if (R.zf) { pc = 0x6b5de1; continue; } // 6b5da5: je 0x6b5de1
        pc = 0x6b5da7; continue;
      case 0x6b5da7:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b5da7: cmp al, 8
        if (R.zf) { pc = 0x6b5de1; continue; } // 6b5da9: je 0x6b5de1
        pc = 0x6b5dab; continue;
      case 0x6b5dab:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5dab: mov ecx, dword ptr [esi + 0x57]
        R.push(0xffffffff); // 6b5dae: push -1
        R.call(0x6b98c0, { n: 1, thisEcx: true, calleeClean: true }); // 6b5db0: call 0x6b98c0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b5db5: cmp al, 2
        R.m.w8(((R.esi + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b5db7: mov byte ptr [esi + 0x67], al
        if (R.zf) { pc = 0x6b5dc0; continue; } // 6b5dba: je 0x6b5dc0
        pc = 0x6b5dbc; continue;
      case 0x6b5dbc:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b5dbc: cmp al, 8
        if (!R.zf) { pc = 0x6b5dc3; continue; } // 6b5dbe: jne 0x6b5dc3
        pc = 0x6b5dc0; continue;
      case 0x6b5dc0:
        R.m.w32(((R.ebx + 0x25) | 0) >>> 0, R.incdec(R.m.u32(((R.ebx + 0x25) | 0) >>> 0), 1, 32)); // 6b5dc0: inc dword ptr [ebx + 0x25]
        pc = 0x6b5dc3; continue;
      case 0x6b5dc3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5dc3: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b5dc6: cmp al, 2
        if (!R.zf) { pc = 0x6b5da7; continue; } // 6b5dc8: jne 0x6b5da7
        pc = 0x6b5dca; continue;
      case 0x6b5dca:
        pc = 0x6b5de1; continue; // 6b5dca: jmp 0x6b5de1
      case 0x6b5dcc:
        R.push(0x1); // 6b5dcc: push 1
        R.call(0x6b98c0, { n: 1, thisEcx: true, calleeClean: true }); // 6b5dce: call 0x6b98c0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b5dd3: cmp al, 2
        R.m.w8(((R.esi + 0x67) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b5dd5: mov byte ptr [esi + 0x67], al
        if (R.zf) { pc = 0x6b5dde; continue; } // 6b5dd8: je 0x6b5dde
        pc = 0x6b5dda; continue;
      case 0x6b5dda:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b5dda: cmp al, 8
        if (!R.zf) { pc = 0x6b5de1; continue; } // 6b5ddc: jne 0x6b5de1
        pc = 0x6b5dde; continue;
      case 0x6b5dde:
        R.m.w32(((R.ebx + 0x25) | 0) >>> 0, R.incdec(R.m.u32(((R.ebx + 0x25) | 0) >>> 0), 1, 32)); // 6b5dde: inc dword ptr [ebx + 0x25]
        pc = 0x6b5de1; continue;
      case 0x6b5de1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x67) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b5de1: mov al, byte ptr [esi + 0x67]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6b5de4: cmp al, 2
        if (R.zf) { pc = 0x6b5df3; continue; } // 6b5de6: je 0x6b5df3
        pc = 0x6b5de8; continue;
      case 0x6b5de8:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 6b5de8: cmp al, 8
        if (R.zf) { pc = 0x6b5df3; continue; } // 6b5dea: je 0x6b5df3
        pc = 0x6b5dec; continue;
      case 0x6b5dec:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5dec: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5dee: jmp 0x6b5ee4
      case 0x6b5df3:
        R.push(0xd7a); // 6b5df3: push 0xd7a
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b5df8: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 6b5dfd: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b5dff: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6b5e02: mov dword ptr [esp + 0x10], edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6b5e06: cmp edi, ebp
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebp >>> 0)); // 6b5e08: mov dword ptr [esp + 0x21c], ebp
        if (R.zf) { pc = 0x6b5e32; continue; } // 6b5e0f: je 0x6b5e32
        pc = 0x6b5e11; continue;
      case 0x6b5e11:
        R.push(0x453c10); // 6b5e11: push 0x453c10
        R.push(0x453c30); // 6b5e16: push 0x453c30
        R.push(0x2); // 6b5e1b: push 2
        R.edx = (((R.edi + 0x11f) | 0)) | 0; // 6b5e1d: lea edx, [edi + 0x11f]
        R.push(0x625); // 6b5e23: push 0x625
        R.push((R.edx >>> 0)); // 6b5e28: push edx
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 6b5e29: call 0x9463af
        R.eax = ((R.edi >>> 0)) | 0; // 6b5e2e: mov eax, edi
        pc = 0x6b5e34; continue; // 6b5e30: jmp 0x6b5e34
      case 0x6b5e32:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5e32: xor eax, eax
        pc = 0x6b5e34; continue;
      case 0x6b5e34:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6b5e34: cmp eax, ebp
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, 0xffffffff); // 6b5e36: mov dword ptr [esp + 0x21c], 0xffffffff
        R.m.w32(((R.esi + 0x5f) | 0) >>> 0, (R.eax >>> 0)); // 6b5e41: mov dword ptr [esi + 0x5f], eax
        if (!R.zf) { pc = 0x6b5ea6; continue; } // 6b5e44: jne 0x6b5ea6
        pc = 0x6b5e46; continue;
      case 0x6b5e46:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 6b5e46: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 6b5e4a: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 6b5e51: push eax
        R.push((R.ecx >>> 0)); // 6b5e52: push ecx
        R.push((R.ebp >>> 0)); // 6b5e53: push ebp
        R.push((R.ebp >>> 0)); // 6b5e54: push ebp
        R.push(0xa15708); // 6b5e55: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b5e5a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b5e5f: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 6b5e62: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 6b5e66: lea eax, [esp + 0x114]
        R.push(0x713); // 6b5e6d: push 0x713
        R.push((R.edx >>> 0)); // 6b5e72: push edx
        R.push((R.eax >>> 0)); // 6b5e73: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b5e74: call 0x90d130
        R.push((R.eax >>> 0)); // 6b5e79: push eax
        R.push(0x9870e8); // 6b5e7a: push 0x9870e8
        R.push(0xae24d0); // 6b5e7f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b5e84: call 0x944c9f
        R.push((R.ebp >>> 0)); // 6b5e89: push ebp
        R.push(0xae24d0); // 6b5e8a: push 0xae24d0
        R.push(0x9870e0); // 6b5e8f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b5e94: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b5e99: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 6b5e9c: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b5ea2: xor eax, eax
        pc = 0x6b5ee4; continue; // 6b5ea4: jmp 0x6b5ee4
      case 0x6b5ea6:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5ea6: mov ecx, dword ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 6b5ea9: push eax
        R.push((R.ecx >>> 0)); // 6b5eaa: push ecx
        R.ecx = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 6b5eab: mov ecx, dword ptr [0xb6b7c0]
        R.call(0x7293f0, { n: 2, thisEcx: true, calleeClean: true }); // 6b5eb1: call 0x7293f0
        R.edi = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 6b5eb6: mov edi, dword ptr [esi + 0x57]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 6b5eb9: cmp edi, ebp
        if (R.zf) { pc = 0x6b5ecd; continue; } // 6b5ebb: je 0x6b5ecd
        pc = 0x6b5ebd; continue;
      case 0x6b5ebd:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b5ebd: mov ecx, edi
        R.call(0x6b97a0, { n: 0, thisEcx: true, calleeClean: false }); // 6b5ebf: call 0x6b97a0
        R.push((R.edi >>> 0)); // 6b5ec4: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b5ec5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b5eca: add esp, 4
        pc = 0x6b5ecd; continue;
      case 0x6b5ecd:
        R.m.w32(((R.esi + 0x57) | 0) >>> 0, (R.ebp >>> 0)); // 6b5ecd: mov dword ptr [esi + 0x57], ebp
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 6b5ed0: mov ecx, dword ptr [0xde2f70]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 6b5ed6: add esi, 4
        R.push((R.esi >>> 0)); // 6b5ed9: push esi
        R.call(0x90d6b0, { n: 1, thisEcx: true, calleeClean: true }); // 6b5eda: call 0x90d6b0
        R.eax = (0x1) | 0; // 6b5edf: mov eax, 1
        pc = 0x6b5ee4; continue;
      case 0x6b5ee4:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 6b5ee4: mov ecx, dword ptr [esp + 0x214]
        R.edi = (R.pop()) | 0; // 6b5eeb: pop edi
        R.esi = (R.pop()) | 0; // 6b5eec: pop esi
        R.ebp = (R.pop()) | 0; // 6b5eed: pop ebp
        R.ebx = (R.pop()) | 0; // 6b5eee: pop ebx
        /* fs */ // 6b5eef: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 6b5ef6: add esp, 0x210
        return R.ret(1); // 6b5efc: ret 4
      default: throw new Error(`f_6b5ce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
