// 0x7a3a10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 419840=3tc, 53b3d0=1, 545880=1t, 547e70=3, 549f70=4tc, 54a110=0t, 54cdb0=2tc, 556940=2tc, 5e8290=5, 62d250=8tc, 69f7c0=2tc, 7a3140=3, 7a32e0=1, 7a5090=2, 7a50f0=5, 7a8510=1tc, 8bf060=6tc, 8bf400=4tc, 90cba0=2, 944c9f=0, 945a60=2, 946fa0=3, 946fd8=8
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a3a10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a3a10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a3a10:
        R.push(0xffffffff); // 7a3a10: push -1
        R.push(0x95f134); // 7a3a12: push 0x95f134
        R.eax = (0) | 0; // 7a3a17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a3a1d: push eax
        /* fs */ // 7a3a1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c4, 32)) | 0; // 7a3a25: sub esp, 0x2c4
        R.eax = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 7a3a2b: mov eax, dword ptr [esp + 0x2d4]
        R.push((R.ebx >>> 0)); // 7a3a32: push ebx
        R.push((R.ebp >>> 0)); // 7a3a33: push ebp
        R.push((R.esi >>> 0)); // 7a3a34: push esi
        R.esi = (R.m.u32(((R.esp + 0x2e4) | 0) >>> 0)) | 0; // 7a3a35: mov esi, dword ptr [esp + 0x2e4]
        R.push((R.edi >>> 0)); // 7a3a3c: push edi
        R.push((R.esi >>> 0)); // 7a3a3d: push esi
        R.push((R.eax >>> 0)); // 7a3a3e: push eax
        R.m.w32(((R.esp + 0x5c) | 0) >>> 0, 0x0); // 7a3a3f: mov dword ptr [esp + 0x5c], 0
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 7a3a47: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a3a4c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3a4f: test eax, eax
        if (!R.zf) { pc = 0x7a3a5a; continue; } // 7a3a51: jne 0x7a3a5a
        pc = 0x7a3a53; continue;
      case 0x7a3a53:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a3a53: xor al, al
        pc = 0x7a506d; continue; // 7a3a55: jmp 0x7a506d
      case 0x7a3a5a:
        R.ecx = (((R.esp + 0x270) | 0)) | 0; // 7a3a5a: lea ecx, [esp + 0x270]
        R.push((R.ecx >>> 0)); // 7a3a61: push ecx
        R.push((R.esi >>> 0)); // 7a3a62: push esi
        R.call(0x7a5090, { n: 0, thisEcx: false, calleeClean: false }); // 7a3a63: call 0x7a5090
        R.edx = (((R.esp + 0x278) | 0)) | 0; // 7a3a68: lea edx, [esp + 0x278]
        R.edi = ((R.eax >>> 0)) | 0; // 7a3a6f: mov edi, eax
        R.push((R.edx >>> 0)); // 7a3a71: push edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 7a3a72: mov dword ptr [esp + 0x28], edi
        R.call(0x7a3140, { n: 3, thisEcx: false, calleeClean: false }); // 7a3a76: call 0x7a3140
        R.ebp = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 7a3a7b: mov ebp, dword ptr [esp + 0x2fc]
        R.esi = ((R.eax >>> 0)) | 0; // 7a3a82: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x2f8) | 0) >>> 0)) | 0; // 7a3a84: mov eax, dword ptr [esp + 0x2f8]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3a8b: add esp, 0xc
        R.logic((R.esi >>> 0) & (R.eax >>> 0), 32); // 7a3a8e: test esi, eax
        if (!R.zf) { pc = 0x7a3a9a; continue; } // 7a3a90: jne 0x7a3a9a
        pc = 0x7a3a92; continue;
      case 0x7a3a92:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3a92: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3a94: je 0x7a506b
        pc = 0x7a3a9a; continue;
      case 0x7a3a9a:
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 7a3a9a: lea eax, [esp + 0xd8]
        R.push((R.eax >>> 0)); // 7a3aa1: push eax
        R.push((R.edi >>> 0)); // 7a3aa2: push edi
        R.call(0x7a5090, { n: 0, thisEcx: false, calleeClean: false }); // 7a3aa3: call 0x7a5090
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a3aa8: lea ecx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a3aaf: push ecx
        R.push((R.eax >>> 0)); // 7a3ab0: push eax
        R.call(0x7a5090, { n: 0, thisEcx: false, calleeClean: false }); // 7a3ab1: call 0x7a5090
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 7a3ab6: lea edx, [esp + 0x84]
        R.push((R.edx >>> 0)); // 7a3abd: push edx
        R.push((R.eax >>> 0)); // 7a3abe: push eax
        R.call(0x7a5090, { n: 0, thisEcx: false, calleeClean: false }); // 7a3abf: call 0x7a5090
        R.ecx = (((R.esp + 0x1b8) | 0)) | 0; // 7a3ac4: lea ecx, [esp + 0x1b8]
        R.push((R.ecx >>> 0)); // 7a3acb: push ecx
        R.push((R.eax >>> 0)); // 7a3acc: push eax
        R.call(0x7a5090, { n: 8, thisEcx: false, calleeClean: false }); // 7a3acd: call 0x7a5090
        R.ebx = (0x40) | 0; // 7a3ad2: mov ebx, 0x40
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7a3ad7: add esp, 0x20
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7a3ada: cmp esi, ebx
        R.edi = ((R.eax >>> 0)) | 0; // 7a3adc: mov edi, eax
        if (!R.zf) { pc = 0x7a3bd2; continue; } // 7a3ade: jne 0x7a3bd2
        pc = 0x7a3ae4; continue;
      case 0x7a3ae4:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a3ae4: lea edx, [esp + 0x1a0]
        R.push(0x1); // 7a3aeb: push 1
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a3aed: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a3af1: push edx
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a3af2: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a3af9: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a3afa: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a3b01: push ecx
        R.push((R.edx >>> 0)); // 7a3b02: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3b03: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3b08: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3b0b: test eax, eax
        if (!R.zf) { pc = 0x7a3bb5; continue; } // 7a3b0d: jne 0x7a3bb5
        pc = 0x7a3b13; continue;
      case 0x7a3b13:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3b13: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3b15: je 0x7a506b
        pc = 0x7a3b1b; continue;
      case 0x7a3b1b:
        R.push(0x1); // 7a3b1b: push 1
        R.push((R.eax >>> 0)); // 7a3b1d: push eax
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 7a3b1e: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a3b22: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a3b29: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a3b2a: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a3b31: push ecx
        R.push((R.edx >>> 0)); // 7a3b32: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3b33: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3b38: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3b3b: test eax, eax
        if (R.zf) { pc = 0x7a3b6d; continue; } // 7a3b3d: je 0x7a3b6d
        pc = 0x7a3b3f; continue;
      case 0x7a3b3f:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a3b3f: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3b42: test eax, eax
        if (R.zf) { pc = 0x7a3b4b; continue; } // 7a3b44: je 0x7a3b4b
        pc = 0x7a3b46; continue;
      case 0x7a3b46:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a3b46: add eax, 4
        pc = 0x7a3b50; continue; // 7a3b49: jmp 0x7a3b50
      case 0x7a3b4b:
        R.eax = (0xa6bf94) | 0; // 7a3b4b: mov eax, 0xa6bf94
        pc = 0x7a3b50; continue;
      case 0x7a3b50:
        R.push((R.eax >>> 0)); // 7a3b50: push eax
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 7a3b51: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a3b58: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a3b5c: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a3b5d: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a3b64: push ecx
        R.push((R.edx >>> 0)); // 7a3b65: push edx
        R.push(0xa6bf54); // 7a3b66: push 0xa6bf54
        pc = 0x7a3b8f; continue; // 7a3b6b: jmp 0x7a3b8f
      case 0x7a3b6d:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a3b6d: lea eax, [esp + 0x1a0]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a3b74: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a3b7b: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a3b7c: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a3b80: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a3b81: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a3b88: push edx
        R.push((R.eax >>> 0)); // 7a3b89: push eax
        R.push(0xa6bf18); // 7a3b8a: push 0xa6bf18
        pc = 0x7a3b8f; continue;
      case 0x7a3b8f:
        R.push(0xde1f64); // 7a3b8f: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a3b94: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a3b99: add esp, 0x18
        R.push(0x0); // 7a3b9c: push 0
        R.push(0xde1f64); // 7a3b9e: push 0xde1f64
        R.push(0x9870e0); // 7a3ba3: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a3ba8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3bad: add esp, 0xc
        pc = 0x7a506b; continue; // 7a3bb0: jmp 0x7a506b
      case 0x7a3bb5:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 7a3bb5: mov ecx, dword ptr [0xad9c6c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a3bbb: test ecx, ecx
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3bbd: je 0x7a506b
        pc = 0x7a3bc3; continue;
      case 0x7a3bc3:
        R.push(0x0); // 7a3bc3: push 0
        R.push(0x0); // 7a3bc5: push 0
        R.push((R.eax >>> 0)); // 7a3bc7: push eax
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 7a3bc8: call 0x419840
        pc = 0x7a506b; continue; // 7a3bcd: jmp 0x7a506b
      case 0x7a3bd2:
        R.sub((R.esi >>> 0), 0x2000, 32); // 7a3bd2: cmp esi, 0x2000
        if (!R.zf) { pc = 0x7a3be6; continue; } // 7a3bd8: jne 0x7a3be6
        pc = 0x7a3bda; continue;
      case 0x7a3bda:
        R.m.w8(((0xb7434a) | 0) >>> 0, 0x1); // 7a3bda: mov byte ptr [0xb7434a], 1
        pc = 0x7a506b; continue; // 7a3be1: jmp 0x7a506b
      case 0x7a3be6:
        R.sub((R.esi >>> 0), 0x20, 32); // 7a3be6: cmp esi, 0x20
        if (!R.zf) { pc = 0x7a3c29; continue; } // 7a3be9: jne 0x7a3c29
        pc = 0x7a3beb; continue;
      case 0x7a3beb:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7a3beb: mov edx, dword ptr [0xae2d0c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7a3bf1: test edx, edx
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3bf3: je 0x7a506b
        pc = 0x7a3bf9; continue;
      case 0x7a3bf9:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a3bf9: mov eax, dword ptr [0xae2364]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a3bfe: xor ecx, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3c00: test eax, eax
        if (R.cLE) { pc = 0x7a506b; continue; } // 7a3c02: jle 0x7a506b
        pc = 0x7a3c08; continue;
      case 0x7a3c08:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a3c08: xor eax, eax
        pc = 0x7a3c12; continue; // 7a3c0a: jmp 0x7a3c12
      case 0x7a3c0c:
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7a3c0c: mov edx, dword ptr [0xae2d0c]
        pc = 0x7a3c12; continue;
      case 0x7a3c12:
        R.m.w8(((R.eax + R.edx + 0xb) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.edx + 0xb) | 0) >>> 0) | ((R.ebx >>> 0) & 0xff), 8)); // 7a3c12: or byte ptr [eax + edx + 0xb], bl
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a3c16: mov edx, dword ptr [0xae2364]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7a3c1c: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x4f, 32)) | 0; // 7a3c1d: add eax, 0x4f
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7a3c20: cmp ecx, edx
        if (R.cL) { pc = 0x7a3c0c; continue; } // 7a3c22: jl 0x7a3c0c
        pc = 0x7a3c24; continue;
      case 0x7a3c24:
        pc = 0x7a506b; continue; // 7a3c24: jmp 0x7a506b
      case 0x7a3c29:
        R.sub((R.esi >>> 0), 0x400, 32); // 7a3c29: cmp esi, 0x400
        if (!R.zf) { pc = 0x7a3c3d; continue; } // 7a3c2f: jne 0x7a3c3d
        pc = 0x7a3c31; continue;
      case 0x7a3c31:
        R.m.w8(((0xb74349) | 0) >>> 0, 0x1); // 7a3c31: mov byte ptr [0xb74349], 1
        pc = 0x7a506b; continue; // 7a3c38: jmp 0x7a506b
      case 0x7a3c3d:
        R.sub((R.esi >>> 0), 0x100, 32); // 7a3c3d: cmp esi, 0x100
        if (!R.zf) { pc = 0x7a3e57; continue; } // 7a3c43: jne 0x7a3e57
        pc = 0x7a3c49; continue;
      case 0x7a3c49:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a3c49: lea ecx, [esp + 0x1a0]
        R.push(0x1); // 7a3c50: push 1
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a3c52: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a3c56: push ecx
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a3c57: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a3c5e: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a3c5f: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a3c66: push eax
        R.push((R.ecx >>> 0)); // 7a3c67: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3c68: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a3c6d: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3c6f: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a3c72: test esi, esi
        if (!R.zf) { pc = 0x7a3cb9; continue; } // 7a3c74: jne 0x7a3cb9
        pc = 0x7a3c76; continue;
      case 0x7a3c76:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3c76: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3c78: je 0x7a506b
        pc = 0x7a3c7e; continue;
      case 0x7a3c7e:
        R.push(0x1); // 7a3c7e: push 1
        R.push((R.eax >>> 0)); // 7a3c80: push eax
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 7a3c81: lea edx, [esp + 0x7c]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a3c85: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a3c8c: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a3c8d: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a3c94: push eax
        R.push((R.ecx >>> 0)); // 7a3c95: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3c96: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3c9b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3c9e: test eax, eax
        if (R.zf) { pc = 0x7a43c2; continue; } // 7a3ca0: je 0x7a43c2
        pc = 0x7a3ca6; continue;
      case 0x7a3ca6:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a3ca6: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3ca9: test eax, eax
        if (R.zf) { pc = 0x7a43a0; continue; } // 7a3cab: je 0x7a43a0
        pc = 0x7a3cb1; continue;
      case 0x7a3cb1:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a3cb1: add eax, 4
        pc = 0x7a43a5; continue; // 7a3cb4: jmp 0x7a43a5
      case 0x7a3cb9:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a3cb9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7a3cbd: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a3cc1: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7a3cc2: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a3cc6: push ecx
        R.push((R.edx >>> 0)); // 7a3cc7: push edx
        R.push(0xa6bf0c); // 7a3cc8: push 0xa6bf0c
        R.push((R.edi >>> 0)); // 7a3ccd: push edi
        R.call(0x946fd8, { n: 5, thisEcx: false, calleeClean: false }); // 7a3cce: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3cd3: add esp, 0x14
        R.sub((R.eax >>> 0), 0x3, 32); // 7a3cd6: cmp eax, 3
        if (R.zf) { pc = 0x7a3cf2; continue; } // 7a3cd9: je 0x7a3cf2
        pc = 0x7a3cdb; continue;
      case 0x7a3cdb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3cdb: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3cdd: je 0x7a506b
        pc = 0x7a3ce3; continue;
      case 0x7a3ce3:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a3ce3: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a3ce7: push eax
        R.push(0xa6bed4); // 7a3ce8: push 0xa6bed4
        pc = 0x7a5028; continue; // 7a3ced: jmp 0x7a5028
      case 0x7a3cf2:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a3cf2: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a3cf6: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a3cfa: dec edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a3cfb: cmp ax, 0xa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a3cff: mov dword ptr [esp + 0x14], edx
        if (!R.cL) { pc = 0x7a3d0c; continue; } // 7a3d03: jge 0x7a3d0c
        pc = 0x7a3d05; continue;
      case 0x7a3d05:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a3d05: add eax, 0x7d0
        pc = 0x7a3d17; continue; // 7a3d0a: jmp 0x7a3d17
      case 0x7a3d0c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a3d0c: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a3d1b; continue; } // 7a3d10: jge 0x7a3d1b
        pc = 0x7a3d12; continue;
      case 0x7a3d12:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a3d12: add eax, 0x76c
        pc = 0x7a3d17; continue;
      case 0x7a3d17:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a3d17: mov dword ptr [esp + 0x10], eax
        pc = 0x7a3d1b; continue;
      case 0x7a3d1b:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a3d1b: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a3d28; continue; } // 7a3d1f: jge 0x7a3d28
        pc = 0x7a3d21; continue;
      case 0x7a3d21:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a3d21: add eax, 0x7d0
        pc = 0x7a3d33; continue; // 7a3d26: jmp 0x7a3d33
      case 0x7a3d28:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a3d28: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a3d37; continue; } // 7a3d2c: jge 0x7a3d37
        pc = 0x7a3d2e; continue;
      case 0x7a3d2e:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a3d2e: add eax, 0x76c
        pc = 0x7a3d33; continue;
      case 0x7a3d33:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a3d33: mov dword ptr [esp + 0x10], eax
        pc = 0x7a3d37; continue;
      case 0x7a3d37:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a3d37: mov ecx, dword ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7a3d3b: cmp cx, 1
        if (R.cL) { pc = 0x7a3e40; continue; } // 7a3d3f: jl 0x7a3e40
        pc = 0x7a3d45; continue;
      case 0x7a3d45:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f, 16); // 7a3d45: cmp cx, 0x1f
        if (!R.cLE) { pc = 0x7a3e40; continue; } // 7a3d49: jg 0x7a3e40
        pc = 0x7a3d4f; continue;
      case 0x7a3d4f:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 7a3d4f: test dx, dx
        if (R.cL) { pc = 0x7a3e40; continue; } // 7a3d52: jl 0x7a3e40
        pc = 0x7a3d58; continue;
      case 0x7a3d58:
        R.sub(((R.edx >>> 0) & 0xffff), 0xb, 16); // 7a3d58: cmp dx, 0xb
        if (!R.cLE) { pc = 0x7a3e40; continue; } // 7a3d5c: jg 0x7a3e40
        pc = 0x7a3d62; continue;
      case 0x7a3d62:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a3d62: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a3e40; continue; } // 7a3d66: jg 0x7a3e40
        pc = 0x7a3d6c; continue;
      case 0x7a3d6c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a3d6c: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a3d6e: mov cx, word ptr [0xae2c92]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a3d75: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a3d78: cmp edx, ecx
        if (R.cL) { pc = 0x7a3e40; continue; } // 7a3d7a: jl 0x7a3e40
        pc = 0x7a3d80; continue;
      case 0x7a3d80:
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a3d80: mov eax, dword ptr [0xae28f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3d85: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3d87: je 0x7a506b
        pc = 0x7a3d8d; continue;
      case 0x7a3d8d:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a3d8d: lea ecx, [esp + 0x28]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a3d91: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a3d96: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a3d9a: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a3d9e: mov edx, dword ptr [esp + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7a3da2: or ebx, 0xffffffff
        R.push((R.ebx >>> 0)); // 7a3da5: push ebx
        R.push((R.eax >>> 0)); // 7a3da6: push eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a3da7: xor edi, edi
        R.push((R.ecx >>> 0)); // 7a3da9: push ecx
        R.push((R.edx >>> 0)); // 7a3daa: push edx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 7a3dab: lea ecx, [esp + 0x50]
        R.m.w32(((R.esp + 0x2ec) | 0) >>> 0, (R.edi >>> 0)); // 7a3daf: mov dword ptr [esp + 0x2ec], edi
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a3db6: mov byte ptr [esp + 0x34], bl
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a3dba: call 0x549f70
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7a3dbf: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a3dc5: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 7a3dcb: push ecx
        R.push((R.edx >>> 0)); // 7a3dcc: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7a3dcd: mov ecx, eax
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x1); // 7a3dcf: mov byte ptr [esp + 0x2e4], 1
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7a3dd7: call 0x54cdb0
        R.m.w16(((R.esp + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a3ddc: mov word ptr [esp + 0x26], ax
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7a3de1: lea eax, [esp + 0x40]
        R.push(0xae2c90); // 7a3de5: push 0xae2c90
        R.push((R.eax >>> 0)); // 7a3dea: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a3deb: lea ecx, [esp + 0x30]
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x0); // 7a3def: mov byte ptr [esp + 0x2e4], 0
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0x0); // 7a3df7: mov byte ptr [esp + 0x2d], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a3dfc: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a3e01: mov al, byte ptr [esp + 0x37]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a3e05: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 7a3e07: or al, 2
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a3e09: lea ecx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 7a3e0d: or al, 4
        R.push((R.ecx >>> 0)); // 7a3e0f: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a3e10: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7a3e16: push edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x5); // 7a3e17: mov byte ptr [esp + 0x3c], 5
        R.m.w16(((R.esp + 0x3d) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7a3e1c: mov word ptr [esp + 0x3d], di
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a3e21: mov byte ptr [esp + 0x38], bl
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a3e25: mov byte ptr [esp + 0x39], bl
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a3e29: mov byte ptr [esp + 0x3a], bl
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x0); // 7a3e2d: mov byte ptr [esp + 0x3b], 0
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a3e32: mov byte ptr [esp + 0x3f], al
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7a3e36: call 0x556940
        pc = 0x7a506b; continue; // 7a3e3b: jmp 0x7a506b
      case 0x7a3e40:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3e40: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3e42: je 0x7a506b
        pc = 0x7a3e48; continue;
      case 0x7a3e48:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a3e48: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a3e4c: push eax
        R.push(0xa6bea4); // 7a3e4d: push 0xa6bea4
        pc = 0x7a5028; continue; // 7a3e52: jmp 0x7a5028
      case 0x7a3e57:
        R.sub((R.esi >>> 0), 0x1000, 32); // 7a3e57: cmp esi, 0x1000
        if (!R.zf) { pc = 0x7a40ad; continue; } // 7a3e5d: jne 0x7a40ad
        pc = 0x7a3e63; continue;
      case 0x7a3e63:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a3e63: lea ecx, [esp + 0x1a0]
        R.push(0x1); // 7a3e6a: push 1
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a3e6c: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a3e70: push ecx
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a3e71: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a3e78: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a3e79: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a3e80: push eax
        R.push((R.ecx >>> 0)); // 7a3e81: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3e82: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a3e87: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3e89: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a3e8c: test esi, esi
        if (!R.zf) { pc = 0x7a3f36; continue; } // 7a3e8e: jne 0x7a3f36
        pc = 0x7a3e94; continue;
      case 0x7a3e94:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3e94: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3e96: je 0x7a506b
        pc = 0x7a3e9c; continue;
      case 0x7a3e9c:
        R.push(0x1); // 7a3e9c: push 1
        R.push((R.eax >>> 0)); // 7a3e9e: push eax
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 7a3e9f: lea edx, [esp + 0x7c]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a3ea3: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a3eaa: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a3eab: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a3eb2: push eax
        R.push((R.ecx >>> 0)); // 7a3eb3: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a3eb4: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3eb9: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3ebc: test eax, eax
        if (R.zf) { pc = 0x7a3eee; continue; } // 7a3ebe: je 0x7a3eee
        pc = 0x7a3ec0; continue;
      case 0x7a3ec0:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a3ec0: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3ec3: test eax, eax
        if (R.zf) { pc = 0x7a3ecc; continue; } // 7a3ec5: je 0x7a3ecc
        pc = 0x7a3ec7; continue;
      case 0x7a3ec7:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a3ec7: add eax, 4
        pc = 0x7a3ed1; continue; // 7a3eca: jmp 0x7a3ed1
      case 0x7a3ecc:
        R.eax = (0xa6bf94) | 0; // 7a3ecc: mov eax, 0xa6bf94
        pc = 0x7a3ed1; continue;
      case 0x7a3ed1:
        R.push((R.eax >>> 0)); // 7a3ed1: push eax
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 7a3ed2: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a3ed9: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a3edd: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a3ede: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a3ee5: push eax
        R.push((R.ecx >>> 0)); // 7a3ee6: push ecx
        R.push(0xa6be60); // 7a3ee7: push 0xa6be60
        pc = 0x7a3f10; continue; // 7a3eec: jmp 0x7a3f10
      case 0x7a3eee:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a3eee: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 7a3ef5: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 7a3efc: push edx
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a3efd: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a3f01: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a3f02: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a3f09: push ecx
        R.push((R.edx >>> 0)); // 7a3f0a: push edx
        R.push(0xa6be20); // 7a3f0b: push 0xa6be20
        pc = 0x7a3f10; continue;
      case 0x7a3f10:
        R.push(0xde1f64); // 7a3f10: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a3f15: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a3f1a: add esp, 0x18
        R.push(0x0); // 7a3f1d: push 0
        R.push(0xde1f64); // 7a3f1f: push 0xde1f64
        R.push(0x9870e0); // 7a3f24: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a3f29: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3f2e: add esp, 0xc
        pc = 0x7a506b; continue; // 7a3f31: jmp 0x7a506b
      case 0x7a3f36:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a3f36: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7a3f3a: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a3f3e: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7a3f3f: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a3f43: push ecx
        R.push((R.edx >>> 0)); // 7a3f44: push edx
        R.push(0xa6bf0c); // 7a3f45: push 0xa6bf0c
        R.push((R.edi >>> 0)); // 7a3f4a: push edi
        R.call(0x946fd8, { n: 5, thisEcx: false, calleeClean: false }); // 7a3f4b: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a3f50: add esp, 0x14
        R.sub((R.eax >>> 0), 0x3, 32); // 7a3f53: cmp eax, 3
        if (R.zf) { pc = 0x7a3f6f; continue; } // 7a3f56: je 0x7a3f6f
        pc = 0x7a3f58; continue;
      case 0x7a3f58:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a3f58: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3f5a: je 0x7a506b
        pc = 0x7a3f60; continue;
      case 0x7a3f60:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a3f60: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a3f64: push eax
        R.push(0xa6bde8); // 7a3f65: push 0xa6bde8
        pc = 0x7a5028; continue; // 7a3f6a: jmp 0x7a5028
      case 0x7a3f6f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a3f6f: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a3f73: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a3f77: dec edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a3f78: cmp ax, 0xa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a3f7c: mov dword ptr [esp + 0x14], edx
        if (!R.cL) { pc = 0x7a3f89; continue; } // 7a3f80: jge 0x7a3f89
        pc = 0x7a3f82; continue;
      case 0x7a3f82:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a3f82: add eax, 0x7d0
        pc = 0x7a3f94; continue; // 7a3f87: jmp 0x7a3f94
      case 0x7a3f89:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a3f89: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a3f98; continue; } // 7a3f8d: jge 0x7a3f98
        pc = 0x7a3f8f; continue;
      case 0x7a3f8f:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a3f8f: add eax, 0x76c
        pc = 0x7a3f94; continue;
      case 0x7a3f94:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a3f94: mov dword ptr [esp + 0x10], eax
        pc = 0x7a3f98; continue;
      case 0x7a3f98:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a3f98: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a3fa5; continue; } // 7a3f9c: jge 0x7a3fa5
        pc = 0x7a3f9e; continue;
      case 0x7a3f9e:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a3f9e: add eax, 0x7d0
        pc = 0x7a3fb0; continue; // 7a3fa3: jmp 0x7a3fb0
      case 0x7a3fa5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a3fa5: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a3fb4; continue; } // 7a3fa9: jge 0x7a3fb4
        pc = 0x7a3fab; continue;
      case 0x7a3fab:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a3fab: add eax, 0x76c
        pc = 0x7a3fb0; continue;
      case 0x7a3fb0:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a3fb0: mov dword ptr [esp + 0x10], eax
        pc = 0x7a3fb4; continue;
      case 0x7a3fb4:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a3fb4: mov ecx, dword ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7a3fb8: cmp cx, 1
        if (R.cL) { pc = 0x7a3f58; continue; } // 7a3fbc: jl 0x7a3f58
        pc = 0x7a3fbe; continue;
      case 0x7a3fbe:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f, 16); // 7a3fbe: cmp cx, 0x1f
        if (!R.cLE) { pc = 0x7a3f58; continue; } // 7a3fc2: jg 0x7a3f58
        pc = 0x7a3fc4; continue;
      case 0x7a3fc4:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 7a3fc4: test dx, dx
        if (R.cL) { pc = 0x7a3f58; continue; } // 7a3fc7: jl 0x7a3f58
        pc = 0x7a3fc9; continue;
      case 0x7a3fc9:
        R.sub(((R.edx >>> 0) & 0xffff), 0xb, 16); // 7a3fc9: cmp dx, 0xb
        if (!R.cLE) { pc = 0x7a3f58; continue; } // 7a3fcd: jg 0x7a3f58
        pc = 0x7a3fcf; continue;
      case 0x7a3fcf:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a3fcf: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a3f58; continue; } // 7a3fd3: jg 0x7a3f58
        pc = 0x7a3fd5; continue;
      case 0x7a3fd5:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a3fd5: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a3fd7: mov cx, word ptr [0xae2c92]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a3fde: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a3fe1: cmp edx, ecx
        if (R.cL) { pc = 0x7a3f58; continue; } // 7a3fe3: jl 0x7a3f58
        pc = 0x7a3fe9; continue;
      case 0x7a3fe9:
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a3fe9: mov eax, dword ptr [0xae28f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3fee: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a3ff0: je 0x7a506b
        pc = 0x7a3ff6; continue;
      case 0x7a3ff6:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a3ff6: lea ecx, [esp + 0x28]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a3ffa: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a3fff: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a4003: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a4007: mov edx, dword ptr [esp + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7a400b: or ebx, 0xffffffff
        R.push((R.ebx >>> 0)); // 7a400e: push ebx
        R.push((R.eax >>> 0)); // 7a400f: push eax
        R.push((R.ecx >>> 0)); // 7a4010: push ecx
        R.push((R.edx >>> 0)); // 7a4011: push edx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 7a4012: lea ecx, [esp + 0x50]
        R.m.w32(((R.esp + 0x2ec) | 0) >>> 0, 0x2); // 7a4016: mov dword ptr [esp + 0x2ec], 2
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a4021: mov byte ptr [esp + 0x34], bl
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a4025: call 0x549f70
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7a402a: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a4030: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 7a4036: push ecx
        R.push((R.edx >>> 0)); // 7a4037: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7a4038: mov ecx, eax
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x3); // 7a403a: mov byte ptr [esp + 0x2e4], 3
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7a4042: call 0x54cdb0
        R.m.w16(((R.esp + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a4047: mov word ptr [esp + 0x26], ax
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7a404c: lea eax, [esp + 0x40]
        R.push(0xae2c90); // 7a4050: push 0xae2c90
        R.push((R.eax >>> 0)); // 7a4055: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a4056: lea ecx, [esp + 0x30]
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x2); // 7a405a: mov byte ptr [esp + 0x2e4], 2
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0x0); // 7a4062: mov byte ptr [esp + 0x2d], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a4067: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a406c: mov al, byte ptr [esp + 0x37]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a4070: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 7a4072: or al, 2
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a4074: lea ecx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 7a4078: or al, 4
        R.push((R.ecx >>> 0)); // 7a407a: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a407b: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7a4081: push edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x3); // 7a4082: mov byte ptr [esp + 0x3c], 3
        R.m.w16(((R.esp + 0x3d) | 0) >>> 0, 0x0); // 7a4087: mov word ptr [esp + 0x3d], 0
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a408e: mov byte ptr [esp + 0x38], bl
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a4092: mov byte ptr [esp + 0x39], bl
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a4096: mov byte ptr [esp + 0x3a], bl
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x0); // 7a409a: mov byte ptr [esp + 0x3b], 0
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a409f: mov byte ptr [esp + 0x3f], al
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7a40a3: call 0x556940
        pc = 0x7a506b; continue; // 7a40a8: jmp 0x7a506b
      case 0x7a40ad:
        R.sub((R.esi >>> 0), 0x800, 32); // 7a40ad: cmp esi, 0x800
        if (!R.zf) { pc = 0x7a431b; continue; } // 7a40b3: jne 0x7a431b
        pc = 0x7a40b9; continue;
      case 0x7a40b9:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a40b9: lea ecx, [esp + 0x1a0]
        R.push(0x1); // 7a40c0: push 1
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a40c2: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a40c6: push ecx
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a40c7: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a40ce: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a40cf: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a40d6: push eax
        R.push((R.ecx >>> 0)); // 7a40d7: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a40d8: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a40dd: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a40df: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a40e2: test esi, esi
        if (!R.zf) { pc = 0x7a418c; continue; } // 7a40e4: jne 0x7a418c
        pc = 0x7a40ea; continue;
      case 0x7a40ea:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a40ea: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a40ec: je 0x7a506b
        pc = 0x7a40f2; continue;
      case 0x7a40f2:
        R.push(0x1); // 7a40f2: push 1
        R.push((R.eax >>> 0)); // 7a40f4: push eax
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 7a40f5: lea edx, [esp + 0x7c]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a40f9: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a4100: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a4101: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a4108: push eax
        R.push((R.ecx >>> 0)); // 7a4109: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a410a: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a410f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4112: test eax, eax
        if (R.zf) { pc = 0x7a4144; continue; } // 7a4114: je 0x7a4144
        pc = 0x7a4116; continue;
      case 0x7a4116:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4116: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4119: test eax, eax
        if (R.zf) { pc = 0x7a4122; continue; } // 7a411b: je 0x7a4122
        pc = 0x7a411d; continue;
      case 0x7a411d:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a411d: add eax, 4
        pc = 0x7a4127; continue; // 7a4120: jmp 0x7a4127
      case 0x7a4122:
        R.eax = (0xa6bf94) | 0; // 7a4122: mov eax, 0xa6bf94
        pc = 0x7a4127; continue;
      case 0x7a4127:
        R.push((R.eax >>> 0)); // 7a4127: push eax
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 7a4128: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a412f: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a4133: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a4134: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a413b: push eax
        R.push((R.ecx >>> 0)); // 7a413c: push ecx
        R.push(0xa6bda0); // 7a413d: push 0xa6bda0
        pc = 0x7a4166; continue; // 7a4142: jmp 0x7a4166
      case 0x7a4144:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4144: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 7a414b: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 7a4152: push edx
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4153: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4157: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a4158: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a415f: push ecx
        R.push((R.edx >>> 0)); // 7a4160: push edx
        R.push(0xa6bd5c); // 7a4161: push 0xa6bd5c
        pc = 0x7a4166; continue;
      case 0x7a4166:
        R.push(0xde1f64); // 7a4166: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a416b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a4170: add esp, 0x18
        R.push(0x0); // 7a4173: push 0
        R.push(0xde1f64); // 7a4175: push 0xde1f64
        R.push(0x9870e0); // 7a417a: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a417f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4184: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4187: jmp 0x7a506b
      case 0x7a418c:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7a418c: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7a4190: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a4194: push eax
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7a4195: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a4199: push ecx
        R.push((R.edx >>> 0)); // 7a419a: push edx
        R.push(0xa6bf0c); // 7a419b: push 0xa6bf0c
        R.push((R.edi >>> 0)); // 7a41a0: push edi
        R.call(0x946fd8, { n: 5, thisEcx: false, calleeClean: false }); // 7a41a1: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a41a6: add esp, 0x14
        R.sub((R.eax >>> 0), 0x3, 32); // 7a41a9: cmp eax, 3
        if (!R.zf) { pc = 0x7a3cdb; continue; } // 7a41ac: jne 0x7a3cdb
        pc = 0x7a41b2; continue;
      case 0x7a41b2:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a41b2: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a41b6: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a41ba: dec edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a41bb: cmp ax, 0xa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a41bf: mov dword ptr [esp + 0x14], edx
        if (!R.cL) { pc = 0x7a41cc; continue; } // 7a41c3: jge 0x7a41cc
        pc = 0x7a41c5; continue;
      case 0x7a41c5:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a41c5: add eax, 0x7d0
        pc = 0x7a41d7; continue; // 7a41ca: jmp 0x7a41d7
      case 0x7a41cc:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a41cc: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a41db; continue; } // 7a41d0: jge 0x7a41db
        pc = 0x7a41d2; continue;
      case 0x7a41d2:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a41d2: add eax, 0x76c
        pc = 0x7a41d7; continue;
      case 0x7a41d7:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a41d7: mov dword ptr [esp + 0x10], eax
        pc = 0x7a41db; continue;
      case 0x7a41db:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a41db: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a41e8; continue; } // 7a41df: jge 0x7a41e8
        pc = 0x7a41e1; continue;
      case 0x7a41e1:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a41e1: add eax, 0x7d0
        pc = 0x7a41f3; continue; // 7a41e6: jmp 0x7a41f3
      case 0x7a41e8:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a41e8: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a41f7; continue; } // 7a41ec: jge 0x7a41f7
        pc = 0x7a41ee; continue;
      case 0x7a41ee:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a41ee: add eax, 0x76c
        pc = 0x7a41f3; continue;
      case 0x7a41f3:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a41f3: mov dword ptr [esp + 0x10], eax
        pc = 0x7a41f7; continue;
      case 0x7a41f7:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a41f7: mov ecx, dword ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7a41fb: cmp cx, 1
        if (R.cL) { pc = 0x7a4304; continue; } // 7a41ff: jl 0x7a4304
        pc = 0x7a4205; continue;
      case 0x7a4205:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f, 16); // 7a4205: cmp cx, 0x1f
        if (!R.cLE) { pc = 0x7a4304; continue; } // 7a4209: jg 0x7a4304
        pc = 0x7a420f; continue;
      case 0x7a420f:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 7a420f: test dx, dx
        if (R.cL) { pc = 0x7a4304; continue; } // 7a4212: jl 0x7a4304
        pc = 0x7a4218; continue;
      case 0x7a4218:
        R.sub(((R.edx >>> 0) & 0xffff), 0xb, 16); // 7a4218: cmp dx, 0xb
        if (!R.cLE) { pc = 0x7a4304; continue; } // 7a421c: jg 0x7a4304
        pc = 0x7a4222; continue;
      case 0x7a4222:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a4222: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a4304; continue; } // 7a4226: jg 0x7a4304
        pc = 0x7a422c; continue;
      case 0x7a422c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a422c: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a422e: mov cx, word ptr [0xae2c92]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7a4235: movsx edx, ax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a4238: cmp edx, ecx
        if (R.cL) { pc = 0x7a4304; continue; } // 7a423a: jl 0x7a4304
        pc = 0x7a4240; continue;
      case 0x7a4240:
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a4240: mov eax, dword ptr [0xae28f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4245: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4247: je 0x7a506b
        pc = 0x7a424d; continue;
      case 0x7a424d:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a424d: lea ecx, [esp + 0x28]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a4251: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a4256: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a425a: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a425e: mov edx, dword ptr [esp + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7a4262: or ebx, 0xffffffff
        R.push((R.ebx >>> 0)); // 7a4265: push ebx
        R.push((R.eax >>> 0)); // 7a4266: push eax
        R.push((R.ecx >>> 0)); // 7a4267: push ecx
        R.push((R.edx >>> 0)); // 7a4268: push edx
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 7a4269: lea ecx, [esp + 0x50]
        R.m.w32(((R.esp + 0x2ec) | 0) >>> 0, 0x4); // 7a426d: mov dword ptr [esp + 0x2ec], 4
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a4278: mov byte ptr [esp + 0x34], bl
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a427c: call 0x549f70
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7a4281: mov ecx, dword ptr [0xae2c94]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7a4287: mov edx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 7a428d: push ecx
        R.push((R.edx >>> 0)); // 7a428e: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7a428f: mov ecx, eax
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x5); // 7a4291: mov byte ptr [esp + 0x2e4], 5
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7a4299: call 0x54cdb0
        R.m.w16(((R.esp + 0x26) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a429e: mov word ptr [esp + 0x26], ax
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7a42a3: lea eax, [esp + 0x40]
        R.push(0xae2c90); // 7a42a7: push 0xae2c90
        R.push((R.eax >>> 0)); // 7a42ac: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a42ad: lea ecx, [esp + 0x30]
        R.m.w8(((R.esp + 0x2e4) | 0) >>> 0, 0x4); // 7a42b1: mov byte ptr [esp + 0x2e4], 4
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0x0); // 7a42b9: mov byte ptr [esp + 0x2d], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a42be: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a42c3: mov al, byte ptr [esp + 0x37]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a42c7: mov edx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 7a42c9: or al, 2
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a42cb: lea ecx, [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 7a42cf: or al, 4
        R.push((R.ecx >>> 0)); // 7a42d1: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7a42d2: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7a42d8: push edx
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x6); // 7a42d9: mov byte ptr [esp + 0x3c], 6
        R.m.w16(((R.esp + 0x3d) | 0) >>> 0, 0x0); // 7a42de: mov word ptr [esp + 0x3d], 0
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a42e5: mov byte ptr [esp + 0x38], bl
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a42e9: mov byte ptr [esp + 0x39], bl
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a42ed: mov byte ptr [esp + 0x3a], bl
        R.m.w8(((R.esp + 0x3b) | 0) >>> 0, 0x0); // 7a42f1: mov byte ptr [esp + 0x3b], 0
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a42f6: mov byte ptr [esp + 0x3f], al
        R.call(0x556940, { n: 2, thisEcx: true, calleeClean: true }); // 7a42fa: call 0x556940
        pc = 0x7a506b; continue; // 7a42ff: jmp 0x7a506b
      case 0x7a4304:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4304: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4306: je 0x7a506b
        pc = 0x7a430c; continue;
      case 0x7a430c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a430c: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a4310: push eax
        R.push(0xa6bd20); // 7a4311: push 0xa6bd20
        pc = 0x7a5028; continue; // 7a4316: jmp 0x7a5028
      case 0x7a431b:
        R.sub((R.esi >>> 0), 0x80, 32); // 7a431b: cmp esi, 0x80
        if (!R.zf) { pc = 0x7a432f; continue; } // 7a4321: jne 0x7a432f
        pc = 0x7a4323; continue;
      case 0x7a4323:
        R.m.w8(((0xb74348) | 0) >>> 0, 0x1); // 7a4323: mov byte ptr [0xb74348], 1
        pc = 0x7a506b; continue; // 7a432a: jmp 0x7a506b
      case 0x7a432f:
        R.sub((R.esi >>> 0), 0x1, 32); // 7a432f: cmp esi, 1
        if (!R.zf) { pc = 0x7a4504; continue; } // 7a4332: jne 0x7a4504
        pc = 0x7a4338; continue;
      case 0x7a4338:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4338: lea ecx, [esp + 0x1a0]
        R.push((R.esi >>> 0)); // 7a433f: push esi
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a4340: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a4344: push ecx
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a4345: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a434c: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a434d: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a4354: push eax
        R.push((R.ecx >>> 0)); // 7a4355: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4356: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a435b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a435d: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a4360: test esi, esi
        if (!R.zf) { pc = 0x7a440a; continue; } // 7a4362: jne 0x7a440a
        pc = 0x7a4368; continue;
      case 0x7a4368:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4368: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a436a: je 0x7a506b
        pc = 0x7a4370; continue;
      case 0x7a4370:
        R.push(0x1); // 7a4370: push 1
        R.push((R.eax >>> 0)); // 7a4372: push eax
        R.edx = (((R.esp + 0x7c) | 0)) | 0; // 7a4373: lea edx, [esp + 0x7c]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 7a4377: lea eax, [esp + 0x144]
        R.push((R.edx >>> 0)); // 7a437e: push edx
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 7a437f: lea ecx, [esp + 0xe4]
        R.push((R.eax >>> 0)); // 7a4386: push eax
        R.push((R.ecx >>> 0)); // 7a4387: push ecx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4388: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a438d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4390: test eax, eax
        if (R.zf) { pc = 0x7a43c2; continue; } // 7a4392: je 0x7a43c2
        pc = 0x7a4394; continue;
      case 0x7a4394:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4394: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4397: test eax, eax
        if (R.zf) { pc = 0x7a43a0; continue; } // 7a4399: je 0x7a43a0
        pc = 0x7a439b; continue;
      case 0x7a439b:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a439b: add eax, 4
        pc = 0x7a43a5; continue; // 7a439e: jmp 0x7a43a5
      case 0x7a43a0:
        R.eax = (0xa6bf94) | 0; // 7a43a0: mov eax, 0xa6bf94
        pc = 0x7a43a5; continue;
      case 0x7a43a5:
        R.push((R.eax >>> 0)); // 7a43a5: push eax
        R.edx = (((R.esp + 0x140) | 0)) | 0; // 7a43a6: lea edx, [esp + 0x140]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a43ad: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a43b1: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a43b2: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a43b9: push eax
        R.push((R.ecx >>> 0)); // 7a43ba: push ecx
        R.push(0xa6bf54); // 7a43bb: push 0xa6bf54
        pc = 0x7a43e4; continue; // 7a43c0: jmp 0x7a43e4
      case 0x7a43c2:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a43c2: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 7a43c9: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 7a43d0: push edx
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a43d1: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a43d5: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a43d6: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a43dd: push ecx
        R.push((R.edx >>> 0)); // 7a43de: push edx
        R.push(0xa6bf18); // 7a43df: push 0xa6bf18
        pc = 0x7a43e4; continue;
      case 0x7a43e4:
        R.push(0xde1f64); // 7a43e4: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a43e9: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a43ee: add esp, 0x18
        R.push(0x0); // 7a43f1: push 0
        R.push(0xde1f64); // 7a43f3: push 0xde1f64
        R.push(0x9870e0); // 7a43f8: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a43fd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4402: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4405: jmp 0x7a506b
      case 0x7a440a:
        R.eax = (((R.esp + 0x20c) | 0)) | 0; // 7a440a: lea eax, [esp + 0x20c]
        R.push((R.eax >>> 0)); // 7a4411: push eax
        R.push((R.edi >>> 0)); // 7a4412: push edi
        R.call(0x7a5090, { n: 2, thisEcx: false, calleeClean: false }); // 7a4413: call 0x7a5090
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a4418: add esp, 8
        R.edi = ((R.eax >>> 0)) | 0; // 7a441b: mov edi, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a441d: test ebp, ebp
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a441f: jne 0x7a506b
        pc = 0x7a4425; continue;
      case 0x7a4425:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7a4425: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4428: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a442a: je 0x7a506b
        pc = 0x7a4430; continue;
      case 0x7a4430:
        R.ecx = (((R.esp + 0x20c) | 0)) | 0; // 7a4430: lea ecx, [esp + 0x20c]
        R.push(0xa6bd14); // 7a4437: push 0xa6bd14
        R.push((R.ecx >>> 0)); // 7a443c: push ecx
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 7a443d: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a4442: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4445: test eax, eax
        if (R.zf) { pc = 0x7a44ce; continue; } // 7a4447: je 0x7a44ce
        pc = 0x7a444d; continue;
      case 0x7a444d:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7a444d: lea edx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 7a4451: push edx
        R.push(0x98806c); // 7a4452: push 0x98806c
        R.push((R.edi >>> 0)); // 7a4457: push edi
        R.call(0x946fd8, { n: 3, thisEcx: false, calleeClean: false }); // 7a4458: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a445d: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4460: test eax, eax
        if (R.zf) { pc = 0x7a44ce; continue; } // 7a4462: je 0x7a44ce
        pc = 0x7a4464; continue;
      case 0x7a4464:
        R.eax = (((R.esp + 0x20c) | 0)) | 0; // 7a4464: lea eax, [esp + 0x20c]
        R.push(0xa6bd00); // 7a446b: push 0xa6bd00
        R.push((R.eax >>> 0)); // 7a4470: push eax
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 7a4471: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a4476: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4479: test eax, eax
        if (R.zf) { pc = 0x7a4495; continue; } // 7a447b: je 0x7a4495
        pc = 0x7a447d; continue;
      case 0x7a447d:
        R.ecx = (((R.esp + 0x21d) | 0)) | 0; // 7a447d: lea ecx, [esp + 0x21d]
        R.push((R.ecx >>> 0)); // 7a4484: push ecx
        R.call(0x7a32e0, { n: 1, thisEcx: false, calleeClean: false }); // 7a4485: call 0x7a32e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a448a: add esp, 4
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a448d: mov byte ptr [esp + 0x10], al
        R.push(0x1); // 7a4491: push 1
        pc = 0x7a44ab; continue; // 7a4493: jmp 0x7a44ab
      case 0x7a4495:
        R.ecx = (((R.esp + 0x216) | 0)) | 0; // 7a4495: lea ecx, [esp + 0x216]
        R.push((R.ecx >>> 0)); // 7a449c: push ecx
        R.call(0x7a32e0, { n: 1, thisEcx: false, calleeClean: false }); // 7a449d: call 0x7a32e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a44a2: add esp, 4
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a44a5: mov byte ptr [esp + 0x10], al
        R.push(0x0); // 7a44a9: push 0
        pc = 0x7a44ab; continue;
      case 0x7a44ab:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a44ab: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a44af: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7a44b3: mov ecx, dword ptr [0xb63d28]
        R.push((R.edx >>> 0)); // 7a44b9: push edx
        R.push(0xffffffff); // 7a44ba: push -1
        R.push(0x1); // 7a44bc: push 1
        R.push(0x0); // 7a44be: push 0
        R.push((R.esi >>> 0)); // 7a44c0: push esi
        R.push(0x0); // 7a44c1: push 0
        R.push((R.eax >>> 0)); // 7a44c3: push eax
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 7a44c4: call 0x62d250
        pc = 0x7a506b; continue; // 7a44c9: jmp 0x7a506b
      case 0x7a44ce:
        R.ecx = (((R.esp + 0x20c) | 0)) | 0; // 7a44ce: lea ecx, [esp + 0x20c]
        R.push((R.ecx >>> 0)); // 7a44d5: push ecx
        R.call(0x7a32e0, { n: 1, thisEcx: false, calleeClean: false }); // 7a44d6: call 0x7a32e0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a44db: add esp, 4
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 7a44de: mov ecx, dword ptr [0xb63d28]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7a44e4: mov byte ptr [esp + 0x10], al
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a44e8: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 7a44ec: push 0
        R.push(0x0); // 7a44ee: push 0
        R.push(0xffffffff); // 7a44f0: push -1
        R.push(0x1); // 7a44f2: push 1
        R.push(0x0); // 7a44f4: push 0
        R.push((R.esi >>> 0)); // 7a44f6: push esi
        R.push(0x0); // 7a44f7: push 0
        R.push((R.edx >>> 0)); // 7a44f9: push edx
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 7a44fa: call 0x62d250
        pc = 0x7a506b; continue; // 7a44ff: jmp 0x7a506b
      case 0x7a4504:
        R.sub((R.esi >>> 0), 0x2, 32); // 7a4504: cmp esi, 2
        if (!R.zf) { pc = 0x7a46b0; continue; } // 7a4507: jne 0x7a46b0
        pc = 0x7a450d; continue;
      case 0x7a450d:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a450d: lea eax, [esp + 0x1a0]
        R.push(0x0); // 7a4514: push 0
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4516: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a451a: push eax
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a451b: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a4522: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a4523: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a452a: push edx
        R.push((R.eax >>> 0)); // 7a452b: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a452c: call 0x7a50f0
        R.ebx = ((R.eax >>> 0)) | 0; // 7a4531: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4533: add esp, 0x14
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7a4536: test ebx, ebx
        if (!R.zf) { pc = 0x7a45df; continue; } // 7a4538: jne 0x7a45df
        pc = 0x7a453e; continue;
      case 0x7a453e:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a453e: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4540: je 0x7a506b
        pc = 0x7a4546; continue;
      case 0x7a4546:
        R.push((R.eax >>> 0)); // 7a4546: push eax
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4547: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a454b: push eax
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a454c: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a4553: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a4554: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a455b: push edx
        R.push((R.eax >>> 0)); // 7a455c: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a455d: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4562: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4565: test eax, eax
        if (R.zf) { pc = 0x7a4597; continue; } // 7a4567: je 0x7a4597
        pc = 0x7a4569; continue;
      case 0x7a4569:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4569: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a456c: test eax, eax
        if (R.zf) { pc = 0x7a4575; continue; } // 7a456e: je 0x7a4575
        pc = 0x7a4570; continue;
      case 0x7a4570:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a4570: add eax, 4
        pc = 0x7a457a; continue; // 7a4573: jmp 0x7a457a
      case 0x7a4575:
        R.eax = (0xa6bf94) | 0; // 7a4575: mov eax, 0xa6bf94
        pc = 0x7a457a; continue;
      case 0x7a457a:
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a457a: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a4581: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a4582: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a4586: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a4587: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a458e: push edx
        R.push((R.eax >>> 0)); // 7a458f: push eax
        R.push(0xa6bcb8); // 7a4590: push 0xa6bcb8
        pc = 0x7a45b9; continue; // 7a4595: jmp 0x7a45b9
      case 0x7a4597:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4597: lea ecx, [esp + 0x1a0]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 7a459e: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 7a45a5: push ecx
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a45a6: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a45aa: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a45ab: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a45b2: push eax
        R.push((R.ecx >>> 0)); // 7a45b3: push ecx
        R.push(0xa6bc74); // 7a45b4: push 0xa6bc74
        pc = 0x7a45b9; continue;
      case 0x7a45b9:
        R.push(0xde1f64); // 7a45b9: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a45be: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a45c3: add esp, 0x18
        R.push(0x0); // 7a45c6: push 0
        R.push(0xde1f64); // 7a45c8: push 0xde1f64
        R.push(0x9870e0); // 7a45cd: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a45d2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a45d7: add esp, 0xc
        pc = 0x7a506b; continue; // 7a45da: jmp 0x7a506b
      case 0x7a45df:
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 7a45df: lea edx, [esp + 0x54]
        R.push((R.edx >>> 0)); // 7a45e3: push edx
        R.push(0xa6bc70); // 7a45e4: push 0xa6bc70
        R.push((R.edi >>> 0)); // 7a45e9: push edi
        R.call(0x946fd8, { n: 3, thisEcx: false, calleeClean: false }); // 7a45ea: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a45ef: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a45f2: test eax, eax
        if (!R.zf) { pc = 0x7a460d; continue; } // 7a45f4: jne 0x7a460d
        pc = 0x7a45f6; continue;
      case 0x7a45f6:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a45f6: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a45f8: je 0x7a506b
        pc = 0x7a45fe; continue;
      case 0x7a45fe:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a45fe: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a4602: push eax
        R.push(0xa6bc38); // 7a4603: push 0xa6bc38
        pc = 0x7a5028; continue; // 7a4608: jmp 0x7a5028
      case 0x7a460d:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a460d: mov eax, dword ptr [0xae235c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a4612: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4614: test eax, eax
        if (R.cLE) { pc = 0x7a466c; continue; } // 7a4616: jle 0x7a466c
        pc = 0x7a4618; continue;
      case 0x7a4618:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a4618: xor edi, edi
        pc = 0x7a461a; continue;
      case 0x7a461a:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a461a: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4620: lea ecx, [esp + 0x1a0]
        R.push(0x33); // 7a4627: push 0x33
        R.push((R.ecx >>> 0)); // 7a4629: push ecx
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 7a462a: lea eax, [edi + edx]
        R.push((R.eax >>> 0)); // 7a462d: push eax
        R.call(0x545880, { n: 1, thisEcx: true, calleeClean: false }); // 7a462e: call 0x545880
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a4633: add esp, 4
        R.push((R.eax >>> 0)); // 7a4636: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a4637: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a463c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a463f: test eax, eax
        if (R.zf) { pc = 0x7a4655; continue; } // 7a4641: je 0x7a4655
        pc = 0x7a4643; continue;
      case 0x7a4643:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a4643: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a4648: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 7a4649: add edi, 0x245
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7a464f: cmp esi, eax
        if (R.cL) { pc = 0x7a461a; continue; } // 7a4651: jl 0x7a461a
        pc = 0x7a4653; continue;
      case 0x7a4653:
        pc = 0x7a466c; continue; // 7a4653: jmp 0x7a466c
      case 0x7a4655:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a4655: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 7a465b: lea ecx, [esi + esi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a465e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4661: add ecx, esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4663: add edx, esi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7a4665: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4668: test eax, eax
        if (!R.zf) { pc = 0x7a4686; continue; } // 7a466a: jne 0x7a4686
        pc = 0x7a466c; continue;
      case 0x7a466c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a466c: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a466e: je 0x7a506b
        pc = 0x7a4674; continue;
      case 0x7a4674:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4674: lea eax, [esp + 0x1a0]
        R.push((R.eax >>> 0)); // 7a467b: push eax
        R.push(0xa6bc04); // 7a467c: push 0xa6bc04
        pc = 0x7a5028; continue; // 7a4681: jmp 0x7a5028
      case 0x7a4686:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4686: test ebp, ebp
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a4688: jne 0x7a506b
        pc = 0x7a468e; continue;
      case 0x7a468e:
        R.sub(R.m.u32(((R.eax + 0xcf) | 0) >>> 0), (R.ebx >>> 0), 32); // 7a468e: cmp dword ptr [eax + 0xcf], ebx
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a4694: jne 0x7a506b
        pc = 0x7a469a; continue;
      case 0x7a469a:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7a469a: mov ecx, dword ptr [esp + 0x54]
        R.push((R.ecx >>> 0)); // 7a469e: push ecx
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 7a469f: mov ecx, dword ptr [0xb67a44]
        R.push((R.eax >>> 0)); // 7a46a5: push eax
        R.call(0x69f7c0, { n: 2, thisEcx: true, calleeClean: true }); // 7a46a6: call 0x69f7c0
        pc = 0x7a506b; continue; // 7a46ab: jmp 0x7a506b
      case 0x7a46b0:
        R.sub((R.esi >>> 0), 0x200, 32); // 7a46b0: cmp esi, 0x200
        if (!R.zf) { pc = 0x7a493c; continue; } // 7a46b6: jne 0x7a493c
        pc = 0x7a46bc; continue;
      case 0x7a46bc:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a46bc: lea edx, [esp + 0x1a0]
        R.push(0x1); // 7a46c3: push 1
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a46c5: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a46c9: push edx
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a46ca: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a46d1: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a46d2: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a46d9: push ecx
        R.push((R.edx >>> 0)); // 7a46da: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a46db: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a46e0: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a46e2: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a46e5: test esi, esi
        if (!R.zf) { pc = 0x7a478f; continue; } // 7a46e7: jne 0x7a478f
        pc = 0x7a46ed; continue;
      case 0x7a46ed:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a46ed: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a46ef: je 0x7a506b
        pc = 0x7a46f5; continue;
      case 0x7a46f5:
        R.push(0x1); // 7a46f5: push 1
        R.push((R.eax >>> 0)); // 7a46f7: push eax
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 7a46f8: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a46fc: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a4703: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a4704: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a470b: push ecx
        R.push((R.edx >>> 0)); // 7a470c: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a470d: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4712: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4715: test eax, eax
        if (R.zf) { pc = 0x7a4747; continue; } // 7a4717: je 0x7a4747
        pc = 0x7a4719; continue;
      case 0x7a4719:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4719: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a471c: test eax, eax
        if (R.zf) { pc = 0x7a4725; continue; } // 7a471e: je 0x7a4725
        pc = 0x7a4720; continue;
      case 0x7a4720:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a4720: add eax, 4
        pc = 0x7a472a; continue; // 7a4723: jmp 0x7a472a
      case 0x7a4725:
        R.eax = (0xa6bf94) | 0; // 7a4725: mov eax, 0xa6bf94
        pc = 0x7a472a; continue;
      case 0x7a472a:
        R.push((R.eax >>> 0)); // 7a472a: push eax
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 7a472b: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4732: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4736: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a4737: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a473e: push ecx
        R.push((R.edx >>> 0)); // 7a473f: push edx
        R.push(0xa6bbc0); // 7a4740: push 0xa6bbc0
        pc = 0x7a4769; continue; // 7a4745: jmp 0x7a4769
      case 0x7a4747:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4747: lea eax, [esp + 0x1a0]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a474e: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a4755: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a4756: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a475a: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a475b: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a4762: push edx
        R.push((R.eax >>> 0)); // 7a4763: push eax
        R.push(0xa6bb80); // 7a4764: push 0xa6bb80
        pc = 0x7a4769; continue;
      case 0x7a4769:
        R.push(0xde1f64); // 7a4769: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a476e: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a4773: add esp, 0x18
        R.push(0x0); // 7a4776: push 0
        R.push(0xde1f64); // 7a4778: push 0xde1f64
        R.push(0x9870e0); // 7a477d: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a4782: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4787: add esp, 0xc
        pc = 0x7a506b; continue; // 7a478a: jmp 0x7a506b
      case 0x7a478f:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a478f: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7a4793: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 7a4797: push ecx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7a4798: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7a479c: push edx
        R.push((R.eax >>> 0)); // 7a479d: push eax
        R.push(0xa6bf0c); // 7a479e: push 0xa6bf0c
        R.push((R.edi >>> 0)); // 7a47a3: push edi
        R.call(0x946fd8, { n: 5, thisEcx: false, calleeClean: false }); // 7a47a4: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a47a9: add esp, 0x14
        R.sub((R.eax >>> 0), 0x3, 32); // 7a47ac: cmp eax, 3
        if (R.zf) { pc = 0x7a47c8; continue; } // 7a47af: je 0x7a47c8
        pc = 0x7a47b1; continue;
      case 0x7a47b1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a47b1: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a47b3: je 0x7a506b
        pc = 0x7a47b9; continue;
      case 0x7a47b9:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a47b9: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a47bd: push ecx
        R.push(0xa6bed4); // 7a47be: push 0xa6bed4
        pc = 0x7a5028; continue; // 7a47c3: jmp 0x7a5028
      case 0x7a47c8:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a47c8: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a47cc: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7a47d0: dec edx
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a47d1: cmp ax, 0xa
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a47d5: mov dword ptr [esp + 0x14], edx
        if (!R.cL) { pc = 0x7a47e2; continue; } // 7a47d9: jge 0x7a47e2
        pc = 0x7a47db; continue;
      case 0x7a47db:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a47db: add eax, 0x7d0
        pc = 0x7a47ed; continue; // 7a47e0: jmp 0x7a47ed
      case 0x7a47e2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a47e2: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a47f1; continue; } // 7a47e6: jge 0x7a47f1
        pc = 0x7a47e8; continue;
      case 0x7a47e8:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a47e8: add eax, 0x76c
        pc = 0x7a47ed; continue;
      case 0x7a47ed:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a47ed: mov dword ptr [esp + 0x10], eax
        pc = 0x7a47f1; continue;
      case 0x7a47f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a47f1: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a47fe; continue; } // 7a47f5: jge 0x7a47fe
        pc = 0x7a47f7; continue;
      case 0x7a47f7:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a47f7: add eax, 0x7d0
        pc = 0x7a4809; continue; // 7a47fc: jmp 0x7a4809
      case 0x7a47fe:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a47fe: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a480d; continue; } // 7a4802: jge 0x7a480d
        pc = 0x7a4804; continue;
      case 0x7a4804:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a4804: add eax, 0x76c
        pc = 0x7a4809; continue;
      case 0x7a4809:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7a4809: mov dword ptr [esp + 0x10], eax
        pc = 0x7a480d; continue;
      case 0x7a480d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a480d: mov ecx, dword ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7a4811: cmp cx, 1
        if (R.cL) { pc = 0x7a492a; continue; } // 7a4815: jl 0x7a492a
        pc = 0x7a481b; continue;
      case 0x7a481b:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f, 16); // 7a481b: cmp cx, 0x1f
        if (!R.cLE) { pc = 0x7a492a; continue; } // 7a481f: jg 0x7a492a
        pc = 0x7a4825; continue;
      case 0x7a4825:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 7a4825: test dx, dx
        if (R.cL) { pc = 0x7a492a; continue; } // 7a4828: jl 0x7a492a
        pc = 0x7a482e; continue;
      case 0x7a482e:
        R.sub(((R.edx >>> 0) & 0xffff), 0xb, 16); // 7a482e: cmp dx, 0xb
        if (!R.cLE) { pc = 0x7a492a; continue; } // 7a4832: jg 0x7a492a
        pc = 0x7a4838; continue;
      case 0x7a4838:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7bc, 16); // 7a4838: cmp ax, 0x7bc
        if (R.cL) { pc = 0x7a492a; continue; } // 7a483c: jl 0x7a492a
        pc = 0x7a4842; continue;
      case 0x7a4842:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a4842: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a492a; continue; } // 7a4846: jg 0x7a492a
        pc = 0x7a484c; continue;
      case 0x7a484c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a484c: test ebp, ebp
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a484e: jne 0x7a506b
        pc = 0x7a4854; continue;
      case 0x7a4854:
        R.eax = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 7a4854: mov eax, dword ptr [0xb7434c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4859: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a485b: je 0x7a506b
        pc = 0x7a4861; continue;
      case 0x7a4861:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7a4861: lea ecx, [esp + 0x2c]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a4865: call 0x54a110
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7a486a: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x2dc) | 0) >>> 0, 0x6); // 7a486e: mov dword ptr [esp + 0x2dc], 6
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a4879: call 0x54a110
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 7a487e: lea edx, [esp + 0x40]
        R.push(0xae2c90); // 7a4882: push 0xae2c90
        R.push((R.edx >>> 0)); // 7a4887: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 7a4888: lea ecx, [esp + 0x34]
        R.m.w32(((R.esp + 0x2e4) | 0) >>> 0, 0x7); // 7a488c: mov dword ptr [esp + 0x2e4], 7
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, 0x1); // 7a4897: mov byte ptr [esp + 0x45], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a489c: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a48a1: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a48a5: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a48a9: mov edx, dword ptr [esp + 0x18]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7a48ad: or ebx, 0xffffffff
        R.push((R.ebx >>> 0)); // 7a48b0: push ebx
        R.push((R.eax >>> 0)); // 7a48b1: push eax
        R.push((R.ecx >>> 0)); // 7a48b2: push ecx
        R.push((R.edx >>> 0)); // 7a48b3: push edx
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 7a48b4: lea ecx, [esp + 0x68]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a48b8: call 0x549f70
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7a48bd: mov eax, dword ptr [esi + 0x39]
        R.m.w8(((R.esp + 0x2dc) | 0) >>> 0, 0x8); // 7a48c0: mov byte ptr [esp + 0x2dc], 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a48c8: test eax, eax
        if (R.zf) { pc = 0x7a48d4; continue; } // 7a48ca: je 0x7a48d4
        pc = 0x7a48cc; continue;
      case 0x7a48cc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a48cc: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7a48ce: mov dword ptr [esp + 0x28], eax
        pc = 0x7a48d8; continue; // 7a48d2: jmp 0x7a48d8
      case 0x7a48d4:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 7a48d4: mov dword ptr [esp + 0x28], ebx
        pc = 0x7a48d8; continue;
      case 0x7a48d8:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a48d8: mov ecx, dword ptr [esi]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 7a48da: lea edx, [esp + 0x58]
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 7a48de: lea eax, [esp + 0x40]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 7a48e2: mov dword ptr [esp + 0x24], ecx
        R.push((R.edx >>> 0)); // 7a48e6: push edx
        R.push((R.eax >>> 0)); // 7a48e7: push eax
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 7a48e8: lea ecx, [esp + 0x3c]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, 0x20); // 7a48ec: mov byte ptr [esp + 0x44], 0x20
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a48f1: call 0x417c10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 7a48f6: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7a48fa: push ecx
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 7a48fb: mov ecx, dword ptr [0xb7434c]
        R.call(0x7a8510, { n: 1, thisEcx: true, calleeClean: true }); // 7a4901: call 0x7a8510
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a4906: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7a4908: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a490b: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7a490e: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7a4910: mov eax, dword ptr [0xae2d0c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a4915: mov cl, byte ptr [edx + eax + 0xb]
        R.eax = (((R.edx + R.eax + 0xb) | 0)) | 0; // 7a4919: lea eax, [edx + eax + 0xb]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xdf, 8)) & 0xff) << 0)) | 0; // 7a491d: and cl, 0xdf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 7a4920: or cl, 0x10
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a4923: mov byte ptr [eax], cl
        pc = 0x7a506b; continue; // 7a4925: jmp 0x7a506b
      case 0x7a492a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a492a: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a492c: je 0x7a506b
        pc = 0x7a4932; continue;
      case 0x7a4932:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a4932: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7a4936: push edx
        pc = 0x7a5023; continue; // 7a4937: jmp 0x7a5023
      case 0x7a493c:
        R.sub((R.esi >>> 0), 0x4, 32); // 7a493c: cmp esi, 4
        if (!R.zf) { pc = 0x7a4a3d; continue; } // 7a493f: jne 0x7a4a3d
        pc = 0x7a4945; continue;
      case 0x7a4945:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4945: lea eax, [esp + 0x1a0]
        R.push(0x1); // 7a494c: push 1
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a494e: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4952: push eax
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a4953: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a495a: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a495b: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a4962: push edx
        R.push((R.eax >>> 0)); // 7a4963: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4964: call 0x7a50f0
        R.esi = ((R.eax >>> 0)) | 0; // 7a4969: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a496b: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a496e: test esi, esi
        if (!R.zf) { pc = 0x7a4a18; continue; } // 7a4970: jne 0x7a4a18
        pc = 0x7a4976; continue;
      case 0x7a4976:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4976: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4978: je 0x7a506b
        pc = 0x7a497e; continue;
      case 0x7a497e:
        R.push(0x1); // 7a497e: push 1
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4980: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4984: push eax
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a4985: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a498c: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a498d: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a4994: push edx
        R.push((R.eax >>> 0)); // 7a4995: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4996: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a499b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a499e: test eax, eax
        if (R.zf) { pc = 0x7a49d0; continue; } // 7a49a0: je 0x7a49d0
        pc = 0x7a49a2; continue;
      case 0x7a49a2:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a49a2: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a49a5: test eax, eax
        if (R.zf) { pc = 0x7a49ae; continue; } // 7a49a7: je 0x7a49ae
        pc = 0x7a49a9; continue;
      case 0x7a49a9:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a49a9: add eax, 4
        pc = 0x7a49b3; continue; // 7a49ac: jmp 0x7a49b3
      case 0x7a49ae:
        R.eax = (0xa6bf94) | 0; // 7a49ae: mov eax, 0xa6bf94
        pc = 0x7a49b3; continue;
      case 0x7a49b3:
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a49b3: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a49ba: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a49bb: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a49bf: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a49c0: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a49c7: push edx
        R.push((R.eax >>> 0)); // 7a49c8: push eax
        R.push(0xa6bb38); // 7a49c9: push 0xa6bb38
        pc = 0x7a49f2; continue; // 7a49ce: jmp 0x7a49f2
      case 0x7a49d0:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a49d0: lea ecx, [esp + 0x1a0]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 7a49d7: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 7a49de: push ecx
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a49df: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a49e3: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a49e4: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a49eb: push eax
        R.push((R.ecx >>> 0)); // 7a49ec: push ecx
        R.push(0xa6baf4); // 7a49ed: push 0xa6baf4
        pc = 0x7a49f2; continue;
      case 0x7a49f2:
        R.push(0xde1f64); // 7a49f2: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a49f7: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a49fc: add esp, 0x18
        R.push(0x0); // 7a49ff: push 0
        R.push(0xde1f64); // 7a4a01: push 0xde1f64
        R.push(0x9870e0); // 7a4a06: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a4a0b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4a10: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4a13: jmp 0x7a506b
      case 0x7a4a18:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4a18: test ebp, ebp
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a4a1a: jne 0x7a506b
        pc = 0x7a4a20; continue;
      case 0x7a4a20:
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7a4a20: mov edx, dword ptr [esi + 0x1a]
        R.push(0x1); // 7a4a23: push 1
        R.push((R.edx >>> 0)); // 7a4a25: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 7a4a26: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a4a2b: add esp, 4
        R.push((R.eax >>> 0)); // 7a4a2e: push eax
        R.push((R.esi >>> 0)); // 7a4a2f: push esi
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 7a4a30: call 0x547e70
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4a35: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4a38: jmp 0x7a506b
      case 0x7a4a3d:
        R.sub((R.esi >>> 0), 0x8, 32); // 7a4a3d: cmp esi, 8
        if (!R.zf) { pc = 0x7a4d24; continue; } // 7a4a40: jne 0x7a4d24
        pc = 0x7a4a46; continue;
      case 0x7a4a46:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4a46: lea eax, [esp + 0x1a0]
        R.push(0x1); // 7a4a4d: push 1
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4a4f: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4a53: push eax
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a4a54: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a4a5b: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a4a5c: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a4a63: push edx
        R.push((R.eax >>> 0)); // 7a4a64: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4a65: call 0x7a50f0
        R.ebp = ((R.eax >>> 0)) | 0; // 7a4a6a: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4a6c: add esp, 0x14
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4a6f: test ebp, ebp
        if (!R.zf) { pc = 0x7a4b20; continue; } // 7a4a71: jne 0x7a4b20
        pc = 0x7a4a77; continue;
      case 0x7a4a77:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4a77: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4a7e: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4a80: je 0x7a506b
        pc = 0x7a4a86; continue;
      case 0x7a4a86:
        R.push(0x1); // 7a4a86: push 1
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4a88: lea ecx, [esp + 0x78]
        R.push((R.ebp >>> 0)); // 7a4a8c: push ebp
        R.edx = (((R.esp + 0x144) | 0)) | 0; // 7a4a8d: lea edx, [esp + 0x144]
        R.push((R.ecx >>> 0)); // 7a4a94: push ecx
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 7a4a95: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 7a4a9c: push edx
        R.push((R.eax >>> 0)); // 7a4a9d: push eax
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4a9e: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4aa3: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4aa6: test eax, eax
        if (R.zf) { pc = 0x7a4ad8; continue; } // 7a4aa8: je 0x7a4ad8
        pc = 0x7a4aaa; continue;
      case 0x7a4aaa:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4aaa: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4aad: test eax, eax
        if (R.zf) { pc = 0x7a4ab6; continue; } // 7a4aaf: je 0x7a4ab6
        pc = 0x7a4ab1; continue;
      case 0x7a4ab1:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a4ab1: add eax, 4
        pc = 0x7a4abb; continue; // 7a4ab4: jmp 0x7a4abb
      case 0x7a4ab6:
        R.eax = (0xa6bf94) | 0; // 7a4ab6: mov eax, 0xa6bf94
        pc = 0x7a4abb; continue;
      case 0x7a4abb:
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a4abb: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a4ac2: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a4ac3: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a4ac7: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a4ac8: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a4acf: push edx
        R.push((R.eax >>> 0)); // 7a4ad0: push eax
        R.push(0xa6baac); // 7a4ad1: push 0xa6baac
        pc = 0x7a4afa; continue; // 7a4ad6: jmp 0x7a4afa
      case 0x7a4ad8:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4ad8: lea ecx, [esp + 0x1a0]
        R.edx = (((R.esp + 0x13c) | 0)) | 0; // 7a4adf: lea edx, [esp + 0x13c]
        R.push((R.ecx >>> 0)); // 7a4ae6: push ecx
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a4ae7: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a4aeb: push edx
        R.ecx = (((R.esp + 0xe0) | 0)) | 0; // 7a4aec: lea ecx, [esp + 0xe0]
        R.push((R.eax >>> 0)); // 7a4af3: push eax
        R.push((R.ecx >>> 0)); // 7a4af4: push ecx
        R.push(0xa6ba68); // 7a4af5: push 0xa6ba68
        pc = 0x7a4afa; continue;
      case 0x7a4afa:
        R.push(0xde1f64); // 7a4afa: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a4aff: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a4b04: add esp, 0x18
        R.push(0x0); // 7a4b07: push 0
        R.push(0xde1f64); // 7a4b09: push 0xde1f64
        R.push(0x9870e0); // 7a4b0e: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a4b13: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4b18: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4b1b: jmp 0x7a506b
      case 0x7a4b20:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 7a4b20: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4b23: test eax, eax
        if (!R.zf) { pc = 0x7a4b7b; continue; } // 7a4b25: jne 0x7a4b7b
        pc = 0x7a4b27; continue;
      case 0x7a4b27:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4b27: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4b2e: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4b30: je 0x7a506b
        pc = 0x7a4b36; continue;
      case 0x7a4b36:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4b36: lea edx, [esp + 0x1a0]
        R.eax = (((R.esp + 0x13c) | 0)) | 0; // 7a4b3d: lea eax, [esp + 0x13c]
        R.push((R.edx >>> 0)); // 7a4b44: push edx
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4b45: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4b49: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a4b4a: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a4b51: push ecx
        R.push((R.edx >>> 0)); // 7a4b52: push edx
        R.push(0xa6ba1c); // 7a4b53: push 0xa6ba1c
        R.push(0xde1f64); // 7a4b58: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a4b5d: call 0x944c9f
        R.push(0x0); // 7a4b62: push 0
        R.push(0xde1f64); // 7a4b64: push 0xde1f64
        R.push(0x9870e0); // 7a4b69: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a4b6e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a4b73: add esp, 0x24
        pc = 0x7a506b; continue; // 7a4b76: jmp 0x7a506b
      case 0x7a4b7b:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4b7b: lea eax, [esp + 0x1a0]
        R.push((R.eax >>> 0)); // 7a4b82: push eax
        R.push((R.edi >>> 0)); // 7a4b83: push edi
        R.call(0x7a5090, { n: 2, thisEcx: false, calleeClean: false }); // 7a4b84: call 0x7a5090
        R.ebx = ((R.eax >>> 0)) | 0; // 7a4b89: mov ebx, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a4b8b: mov eax, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a4b90: add esp, 8
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a4b93: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4b95: test eax, eax
        if (R.cLE) { pc = 0x7a4bed; continue; } // 7a4b97: jle 0x7a4bed
        pc = 0x7a4b99; continue;
      case 0x7a4b99:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a4b99: xor edi, edi
        pc = 0x7a4b9b; continue;
      case 0x7a4b9b:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a4b9b: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4ba1: lea ecx, [esp + 0x1a0]
        R.push(0x33); // 7a4ba8: push 0x33
        R.push((R.ecx >>> 0)); // 7a4baa: push ecx
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 7a4bab: lea eax, [edi + edx]
        R.push((R.eax >>> 0)); // 7a4bae: push eax
        R.call(0x545880, { n: 1, thisEcx: true, calleeClean: false }); // 7a4baf: call 0x545880
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a4bb4: add esp, 4
        R.push((R.eax >>> 0)); // 7a4bb7: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a4bb8: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4bbd: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4bc0: test eax, eax
        if (R.zf) { pc = 0x7a4bd6; continue; } // 7a4bc2: je 0x7a4bd6
        pc = 0x7a4bc4; continue;
      case 0x7a4bc4:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a4bc4: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a4bc9: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 7a4bca: add edi, 0x245
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7a4bd0: cmp esi, eax
        if (R.cL) { pc = 0x7a4b9b; continue; } // 7a4bd2: jl 0x7a4b9b
        pc = 0x7a4bd4; continue;
      case 0x7a4bd4:
        pc = 0x7a4bed; continue; // 7a4bd4: jmp 0x7a4bed
      case 0x7a4bd6:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a4bd6: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 7a4bdc: lea ecx, [esi + esi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a4bdf: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4be2: add ecx, esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4be4: add edx, esi
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 7a4be6: lea esi, [edx + ecx*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7a4be9: test esi, esi
        if (!R.zf) { pc = 0x7a4c0e; continue; } // 7a4beb: jne 0x7a4c0e
        pc = 0x7a4bed; continue;
      case 0x7a4bed:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4bed: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4bf4: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4bf6: je 0x7a506b
        pc = 0x7a4bfc; continue;
      case 0x7a4bfc:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4bfc: lea eax, [esp + 0x1a0]
        R.push((R.eax >>> 0)); // 7a4c03: push eax
        R.push(0xa6b9e4); // 7a4c04: push 0xa6b9e4
        pc = 0x7a5028; continue; // 7a4c09: jmp 0x7a5028
      case 0x7a4c0e:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 7a4c0e: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 7a4c12: lea edx, [esp + 0x68]
        R.push((R.ecx >>> 0)); // 7a4c16: push ecx
        R.eax = (((R.esp + 0x5c) | 0)) | 0; // 7a4c17: lea eax, [esp + 0x5c]
        R.push((R.edx >>> 0)); // 7a4c1b: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7a4c1c: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a4c20: push eax
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7a4c21: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7a4c25: push ecx
        R.eax = (((R.esp + 0x80) | 0)) | 0; // 7a4c26: lea eax, [esp + 0x80]
        R.push((R.edx >>> 0)); // 7a4c2d: push edx
        R.push((R.eax >>> 0)); // 7a4c2e: push eax
        R.push(0xa6b9cc); // 7a4c2f: push 0xa6b9cc
        R.push((R.ebx >>> 0)); // 7a4c34: push ebx
        R.call(0x946fd8, { n: 8, thisEcx: false, calleeClean: false }); // 7a4c35: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7a4c3a: add esp, 0x20
        R.sub((R.eax >>> 0), 0x6, 32); // 7a4c3d: cmp eax, 6
        if (R.zf) { pc = 0x7a4c60; continue; } // 7a4c40: je 0x7a4c60
        pc = 0x7a4c42; continue;
      case 0x7a4c42:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4c42: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4c49: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4c4b: je 0x7a506b
        pc = 0x7a4c51; continue;
      case 0x7a4c51:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a4c51: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7a4c55: push ecx
        R.push(0xa6b990); // 7a4c56: push 0xa6b990
        pc = 0x7a5028; continue; // 7a4c5b: jmp 0x7a5028
      case 0x7a4c60:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a4c60: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 7a4c64: mov edx, dword ptr [esp + 0x70]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7a4c68: dec ecx
        R.sub(((R.edx >>> 0) & 0xffff), 0x1, 16); // 7a4c69: cmp dx, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7a4c6d: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x7a4c42; continue; } // 7a4c71: jl 0x7a4c42
        pc = 0x7a4c73; continue;
      case 0x7a4c73:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1f, 16); // 7a4c73: cmp dx, 0x1f
        if (!R.cLE) { pc = 0x7a4c42; continue; } // 7a4c77: jg 0x7a4c42
        pc = 0x7a4c79; continue;
      case 0x7a4c79:
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 7a4c79: test cx, cx
        if (R.cL) { pc = 0x7a4c42; continue; } // 7a4c7c: jl 0x7a4c42
        pc = 0x7a4c7e; continue;
      case 0x7a4c7e:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xb, 16); // 7a4c7e: cmp cx, 0xb
        if (!R.cLE) { pc = 0x7a4c42; continue; } // 7a4c82: jg 0x7a4c42
        pc = 0x7a4c84; continue;
      case 0x7a4c84:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xa, 16); // 7a4c84: cmp word ptr [esp + 0x10], 0xa
        if (!R.cLE) { pc = 0x7a4c42; continue; } // 7a4c8a: jg 0x7a4c42
        pc = 0x7a4c8c; continue;
      case 0x7a4c8c:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a4c8c: mov eax, dword ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a4c90: cmp ax, 0xa
        if (!R.cL) { pc = 0x7a4c9d; continue; } // 7a4c94: jge 0x7a4c9d
        pc = 0x7a4c96; continue;
      case 0x7a4c96:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a4c96: add eax, 0x7d0
        pc = 0x7a4ca8; continue; // 7a4c9b: jmp 0x7a4ca8
      case 0x7a4c9d:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a4c9d: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a4cac; continue; } // 7a4ca1: jge 0x7a4cac
        pc = 0x7a4ca3; continue;
      case 0x7a4ca3:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a4ca3: add eax, 0x76c
        pc = 0x7a4ca8; continue;
      case 0x7a4ca8:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7a4ca8: mov dword ptr [esp + 0x14], eax
        pc = 0x7a4cac; continue;
      case 0x7a4cac:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7bc, 16); // 7a4cac: cmp ax, 0x7bc
        if (R.cL) { pc = 0x7a4d06; continue; } // 7a4cb0: jl 0x7a4d06
        pc = 0x7a4cb2; continue;
      case 0x7a4cb2:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a4cb2: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a4d06; continue; } // 7a4cb6: jg 0x7a4d06
        pc = 0x7a4cb8; continue;
      case 0x7a4cb8:
        R.edi = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4cb8: mov edi, dword ptr [esp + 0x2f0]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7a4cbf: test edi, edi
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a4cc1: jne 0x7a506b
        pc = 0x7a4cc7; continue;
      case 0x7a4cc7:
        R.push(0xffffffff); // 7a4cc7: push -1
        R.push((R.eax >>> 0)); // 7a4cc9: push eax
        R.push((R.ecx >>> 0)); // 7a4cca: push ecx
        R.push((R.edx >>> 0)); // 7a4ccb: push edx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7a4ccc: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a4cd0: call 0x549f70
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7a4cd5: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 7a4cd9: mov eax, dword ptr [esp + 0x68]
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7a4cdd: mov ecx, dword ptr [esp + 0x58]
        R.push((R.edx >>> 0)); // 7a4ce1: push edx
        R.push((R.eax >>> 0)); // 7a4ce2: push eax
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7a4ce3: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7a4ce7: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7a4ce8: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 7a4cee: push edx
        R.push((R.esi >>> 0)); // 7a4cef: push esi
        R.push((R.ebp >>> 0)); // 7a4cf0: push ebp
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0x9); // 7a4cf1: mov dword ptr [esp + 0x2f4], 9
        R.call(0x8bf060, { n: 6, thisEcx: true, calleeClean: true }); // 7a4cfc: call 0x8bf060
        pc = 0x7a506b; continue; // 7a4d01: jmp 0x7a506b
      case 0x7a4d06:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4d06: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4d0d: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4d0f: je 0x7a506b
        pc = 0x7a4d15; continue;
      case 0x7a4d15:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a4d15: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a4d19: push eax
        R.push(0xa6b954); // 7a4d1a: push 0xa6b954
        pc = 0x7a5028; continue; // 7a4d1f: jmp 0x7a5028
      case 0x7a4d24:
        R.sub((R.esi >>> 0), 0x10, 32); // 7a4d24: cmp esi, 0x10
        if (!R.zf) { pc = 0x7a5048; continue; } // 7a4d27: jne 0x7a5048
        pc = 0x7a4d2d; continue;
      case 0x7a4d2d:
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4d2d: lea edx, [esp + 0x1a0]
        R.push(0x1); // 7a4d34: push 1
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 7a4d36: lea eax, [esp + 0x78]
        R.push((R.edx >>> 0)); // 7a4d3a: push edx
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a4d3b: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a4d42: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a4d43: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a4d4a: push ecx
        R.push((R.edx >>> 0)); // 7a4d4b: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4d4c: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4d51: add esp, 0x14
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 7a4d54: mov dword ptr [esp + 0x58], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4d58: test eax, eax
        if (!R.zf) { pc = 0x7a4e02; continue; } // 7a4d5a: jne 0x7a4e02
        pc = 0x7a4d60; continue;
      case 0x7a4d60:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4d60: test ebp, ebp
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4d62: je 0x7a506b
        pc = 0x7a4d68; continue;
      case 0x7a4d68:
        R.push(0x1); // 7a4d68: push 1
        R.push((R.eax >>> 0)); // 7a4d6a: push eax
        R.eax = (((R.esp + 0x7c) | 0)) | 0; // 7a4d6b: lea eax, [esp + 0x7c]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 7a4d6f: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 7a4d76: push eax
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 7a4d77: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 7a4d7e: push ecx
        R.push((R.edx >>> 0)); // 7a4d7f: push edx
        R.call(0x7a50f0, { n: 5, thisEcx: false, calleeClean: false }); // 7a4d80: call 0x7a50f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a4d85: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4d88: test eax, eax
        if (R.zf) { pc = 0x7a4dba; continue; } // 7a4d8a: je 0x7a4dba
        pc = 0x7a4d8c; continue;
      case 0x7a4d8c:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 7a4d8c: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4d8f: test eax, eax
        if (R.zf) { pc = 0x7a4d98; continue; } // 7a4d91: je 0x7a4d98
        pc = 0x7a4d93; continue;
      case 0x7a4d93:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 7a4d93: add eax, 4
        pc = 0x7a4d9d; continue; // 7a4d96: jmp 0x7a4d9d
      case 0x7a4d98:
        R.eax = (0xa6bf94) | 0; // 7a4d98: mov eax, 0xa6bf94
        pc = 0x7a4d9d; continue;
      case 0x7a4d9d:
        R.push((R.eax >>> 0)); // 7a4d9d: push eax
        R.eax = (((R.esp + 0x140) | 0)) | 0; // 7a4d9e: lea eax, [esp + 0x140]
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 7a4da5: lea ecx, [esp + 0x78]
        R.push((R.eax >>> 0)); // 7a4da9: push eax
        R.edx = (((R.esp + 0xe0) | 0)) | 0; // 7a4daa: lea edx, [esp + 0xe0]
        R.push((R.ecx >>> 0)); // 7a4db1: push ecx
        R.push((R.edx >>> 0)); // 7a4db2: push edx
        R.push(0xa6b914); // 7a4db3: push 0xa6b914
        pc = 0x7a4ddc; continue; // 7a4db8: jmp 0x7a4ddc
      case 0x7a4dba:
        R.eax = (((R.esp + 0x1a0) | 0)) | 0; // 7a4dba: lea eax, [esp + 0x1a0]
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 7a4dc1: lea ecx, [esp + 0x13c]
        R.push((R.eax >>> 0)); // 7a4dc8: push eax
        R.edx = (((R.esp + 0x78) | 0)) | 0; // 7a4dc9: lea edx, [esp + 0x78]
        R.push((R.ecx >>> 0)); // 7a4dcd: push ecx
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 7a4dce: lea eax, [esp + 0xe0]
        R.push((R.edx >>> 0)); // 7a4dd5: push edx
        R.push((R.eax >>> 0)); // 7a4dd6: push eax
        R.push(0xa6b8dc); // 7a4dd7: push 0xa6b8dc
        pc = 0x7a4ddc; continue;
      case 0x7a4ddc:
        R.push(0xde1f64); // 7a4ddc: push 0xde1f64
        R.call(0x944c9f, { n: 6, thisEcx: false, calleeClean: false }); // 7a4de1: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a4de6: add esp, 0x18
        R.push(0x0); // 7a4de9: push 0
        R.push(0xde1f64); // 7a4deb: push 0xde1f64
        R.push(0x9870e0); // 7a4df0: push 0x9870e0
        R.call(0x5e8290, { n: 3, thisEcx: false, calleeClean: false }); // 7a4df5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4dfa: add esp, 0xc
        pc = 0x7a506b; continue; // 7a4dfd: jmp 0x7a506b
      case 0x7a4e02:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4e02: lea ecx, [esp + 0x1a0]
        R.push((R.ecx >>> 0)); // 7a4e09: push ecx
        R.push((R.edi >>> 0)); // 7a4e0a: push edi
        R.call(0x7a5090, { n: 2, thisEcx: false, calleeClean: false }); // 7a4e0b: call 0x7a5090
        R.ebx = ((R.eax >>> 0)) | 0; // 7a4e10: mov ebx, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a4e12: mov eax, dword ptr [0xae235c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a4e17: add esp, 8
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a4e1a: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4e1c: test eax, eax
        if (R.cLE) { pc = 0x7a4e72; continue; } // 7a4e1e: jle 0x7a4e72
        pc = 0x7a4e20; continue;
      case 0x7a4e20:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a4e20: xor edi, edi
        pc = 0x7a4e22; continue;
      case 0x7a4e22:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a4e22: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4e27: lea edx, [esp + 0x1a0]
        R.push(0x33); // 7a4e2e: push 0x33
        R.push((R.edx >>> 0)); // 7a4e30: push edx
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 7a4e31: lea ecx, [edi + eax]
        R.push((R.ecx >>> 0)); // 7a4e34: push ecx
        R.call(0x545880, { n: 1, thisEcx: true, calleeClean: false }); // 7a4e35: call 0x545880
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a4e3a: add esp, 4
        R.push((R.eax >>> 0)); // 7a4e3d: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a4e3e: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a4e43: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4e46: test eax, eax
        if (R.zf) { pc = 0x7a4e5c; continue; } // 7a4e48: je 0x7a4e5c
        pc = 0x7a4e4a; continue;
      case 0x7a4e4a:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a4e4a: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a4e4f: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 7a4e50: add edi, 0x245
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7a4e56: cmp esi, eax
        if (R.cL) { pc = 0x7a4e22; continue; } // 7a4e58: jl 0x7a4e22
        pc = 0x7a4e5a; continue;
      case 0x7a4e5a:
        pc = 0x7a4e72; continue; // 7a4e5a: jmp 0x7a4e72
      case 0x7a4e5c:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a4e5c: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 7a4e61: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a4e64: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4e67: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7a4e69: add eax, esi
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 7a4e6b: lea ebp, [eax + edx*4]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7a4e6e: test ebp, ebp
        if (!R.zf) { pc = 0x7a4e93; continue; } // 7a4e70: jne 0x7a4e93
        pc = 0x7a4e72; continue;
      case 0x7a4e72:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4e72: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4e79: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4e7b: je 0x7a506b
        pc = 0x7a4e81; continue;
      case 0x7a4e81:
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 7a4e81: lea ecx, [esp + 0x1a0]
        R.push((R.ecx >>> 0)); // 7a4e88: push ecx
        R.push(0xa6b8b4); // 7a4e89: push 0xa6b8b4
        pc = 0x7a5028; continue; // 7a4e8e: jmp 0x7a5028
      case 0x7a4e93:
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 7a4e93: lea edx, [esp + 0x48]
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 7a4e97: lea eax, [esp + 0x4c]
        R.push((R.edx >>> 0)); // 7a4e9b: push edx
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 7a4e9c: lea ecx, [esp + 0x68]
        R.push((R.eax >>> 0)); // 7a4ea0: push eax
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 7a4ea1: lea edx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 7a4ea5: push ecx
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 7a4ea6: lea eax, [esp + 0x6c]
        R.push((R.edx >>> 0)); // 7a4eaa: push edx
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 7a4eab: lea ecx, [esp + 0x7c]
        R.push((R.eax >>> 0)); // 7a4eaf: push eax
        R.push((R.ecx >>> 0)); // 7a4eb0: push ecx
        R.push(0xa6b89c); // 7a4eb1: push 0xa6b89c
        R.push((R.ebx >>> 0)); // 7a4eb6: push ebx
        R.call(0x946fd8, { n: 8, thisEcx: false, calleeClean: false }); // 7a4eb7: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7a4ebc: add esp, 0x20
        R.sub((R.eax >>> 0), 0x6, 32); // 7a4ebf: cmp eax, 6
        if (R.zf) { pc = 0x7a4edd; continue; } // 7a4ec2: je 0x7a4edd
        pc = 0x7a4ec4; continue;
      case 0x7a4ec4:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4ec4: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a4ecb: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a4ecd: je 0x7a506b
        pc = 0x7a4ed3; continue;
      case 0x7a4ed3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a4ed3: mov edx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7a4ed7: push edx
        pc = 0x7a5023; continue; // 7a4ed8: jmp 0x7a5023
      case 0x7a4edd:
        R.edi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 7a4edd: mov edi, dword ptr [esp + 0x60]
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7a4ee1: mov ebx, dword ptr [esp + 0x4c]
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 7a4ee5: mov eax, dword ptr [esp + 0x50]
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7a4ee9: dec edi
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 7a4eea: dec ebx
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 7a4eeb: cmp ax, 0xa
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edi >>> 0)); // 7a4eef: mov dword ptr [esp + 0x60], edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 7a4ef3: mov dword ptr [esp + 0x4c], ebx
        if (!R.cL) { pc = 0x7a4f00; continue; } // 7a4ef7: jge 0x7a4f00
        pc = 0x7a4ef9; continue;
      case 0x7a4ef9:
        R.eax = (R.add((R.eax >>> 0), 0x7d0, 32)) | 0; // 7a4ef9: add eax, 0x7d0
        pc = 0x7a4f0b; continue; // 7a4efe: jmp 0x7a4f0b
      case 0x7a4f00:
        R.sub(((R.eax >>> 0) & 0xffff), 0x64, 16); // 7a4f00: cmp ax, 0x64
        if (!R.cL) { pc = 0x7a4f0f; continue; } // 7a4f04: jge 0x7a4f0f
        pc = 0x7a4f06; continue;
      case 0x7a4f06:
        R.eax = (R.add((R.eax >>> 0), 0x76c, 32)) | 0; // 7a4f06: add eax, 0x76c
        pc = 0x7a4f0b; continue;
      case 0x7a4f0b:
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 7a4f0b: mov dword ptr [esp + 0x50], eax
        pc = 0x7a4f0f; continue;
      case 0x7a4f0f:
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7a4f0f: mov edx, dword ptr [esp + 0x48]
        R.sub(((R.edx >>> 0) & 0xffff), 0xa, 16); // 7a4f13: cmp dx, 0xa
        if (!R.cL) { pc = 0x7a4f21; continue; } // 7a4f17: jge 0x7a4f21
        pc = 0x7a4f19; continue;
      case 0x7a4f19:
        R.edx = (R.add((R.edx >>> 0), 0x7d0, 32)) | 0; // 7a4f19: add edx, 0x7d0
        pc = 0x7a4f2d; continue; // 7a4f1f: jmp 0x7a4f2d
      case 0x7a4f21:
        R.sub(((R.edx >>> 0) & 0xffff), 0x64, 16); // 7a4f21: cmp dx, 0x64
        if (!R.cL) { pc = 0x7a4f31; continue; } // 7a4f25: jge 0x7a4f31
        pc = 0x7a4f27; continue;
      case 0x7a4f27:
        R.edx = (R.add((R.edx >>> 0), 0x76c, 32)) | 0; // 7a4f27: add edx, 0x76c
        pc = 0x7a4f2d; continue;
      case 0x7a4f2d:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 7a4f2d: mov dword ptr [esp + 0x48], edx
        pc = 0x7a4f31; continue;
      case 0x7a4f31:
        R.esi = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7a4f31: mov esi, dword ptr [esp + 0x6c]
        R.sub(((R.esi >>> 0) & 0xffff), 0x1, 16); // 7a4f35: cmp si, 1
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f39: jl 0x7a5013
        pc = 0x7a4f3f; continue;
      case 0x7a4f3f:
        R.sub(((R.esi >>> 0) & 0xffff), 0x1f, 16); // 7a4f3f: cmp si, 0x1f
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4f43: jg 0x7a5013
        pc = 0x7a4f49; continue;
      case 0x7a4f49:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 7a4f49: test di, di
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f4c: jl 0x7a5013
        pc = 0x7a4f52; continue;
      case 0x7a4f52:
        R.sub(((R.edi >>> 0) & 0xffff), 0xb, 16); // 7a4f52: cmp di, 0xb
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4f56: jg 0x7a5013
        pc = 0x7a4f5c; continue;
      case 0x7a4f5c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7bc, 16); // 7a4f5c: cmp ax, 0x7bc
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f60: jl 0x7a5013
        pc = 0x7a4f66; continue;
      case 0x7a4f66:
        R.sub(((R.eax >>> 0) & 0xffff), 0x7da, 16); // 7a4f66: cmp ax, 0x7da
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4f6a: jg 0x7a5013
        pc = 0x7a4f70; continue;
      case 0x7a4f70:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7a4f70: mov ecx, dword ptr [esp + 0x64]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7a4f74: cmp cx, 1
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f78: jl 0x7a5013
        pc = 0x7a4f7e; continue;
      case 0x7a4f7e:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1f, 16); // 7a4f7e: cmp cx, 0x1f
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4f82: jg 0x7a5013
        pc = 0x7a4f88; continue;
      case 0x7a4f88:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 7a4f88: test bx, bx
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f8b: jl 0x7a5013
        pc = 0x7a4f91; continue;
      case 0x7a4f91:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xb, 16); // 7a4f91: cmp bx, 0xb
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4f95: jg 0x7a5013
        pc = 0x7a4f97; continue;
      case 0x7a4f97:
        R.sub(((R.edx >>> 0) & 0xffff), 0x7bc, 16); // 7a4f97: cmp dx, 0x7bc
        if (R.cL) { pc = 0x7a5013; continue; } // 7a4f9c: jl 0x7a5013
        pc = 0x7a4f9e; continue;
      case 0x7a4f9e:
        R.sub(((R.edx >>> 0) & 0xffff), 0x7da, 16); // 7a4f9e: cmp dx, 0x7da
        if (!R.cLE) { pc = 0x7a5013; continue; } // 7a4fa3: jg 0x7a5013
        pc = 0x7a4fa5; continue;
      case 0x7a4fa5:
        R.ecx = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a4fa5: mov ecx, dword ptr [esp + 0x2f0]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a4fac: test ecx, ecx
        if (!R.zf) { pc = 0x7a506b; continue; } // 7a4fae: jne 0x7a506b
        pc = 0x7a4fb4; continue;
      case 0x7a4fb4:
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7a4fb4: or ebx, 0xffffffff
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7a4fb7: lea ecx, [esp + 0x40]
        R.push((R.ebx >>> 0)); // 7a4fbb: push ebx
        R.push((R.eax >>> 0)); // 7a4fbc: push eax
        R.push((R.edi >>> 0)); // 7a4fbd: push edi
        R.push((R.esi >>> 0)); // 7a4fbe: push esi
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a4fbf: call 0x549f70
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7a4fc4: mov eax, dword ptr [esp + 0x48]
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7a4fc8: mov ecx, dword ptr [esp + 0x4c]
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 7a4fcc: mov edx, dword ptr [esp + 0x64]
        R.push((R.ebx >>> 0)); // 7a4fd0: push ebx
        R.push((R.eax >>> 0)); // 7a4fd1: push eax
        R.push((R.ecx >>> 0)); // 7a4fd2: push ecx
        R.push((R.edx >>> 0)); // 7a4fd3: push edx
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 7a4fd4: lea ecx, [esp + 0x214]
        R.m.w32(((R.esp + 0x2ec) | 0) >>> 0, 0xa); // 7a4fdb: mov dword ptr [esp + 0x2ec], 0xa
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a4fe6: call 0x549f70
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 7a4feb: mov edx, dword ptr [esp + 0x58]
        R.eax = (((R.esp + 0x204) | 0)) | 0; // 7a4fef: lea eax, [esp + 0x204]
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7a4ff6: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 7a4ffa: push eax
        R.push((R.ecx >>> 0)); // 7a4ffb: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7a4ffc: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebp >>> 0)); // 7a5002: push ebp
        R.push((R.edx >>> 0)); // 7a5003: push edx
        R.m.w8(((R.esp + 0x2ec) | 0) >>> 0, 0xb); // 7a5004: mov byte ptr [esp + 0x2ec], 0xb
        R.call(0x8bf400, { n: 4, thisEcx: true, calleeClean: true }); // 7a500c: call 0x8bf400
        pc = 0x7a506b; continue; // 7a5011: jmp 0x7a506b
      case 0x7a5013:
        R.eax = (R.m.u32(((R.esp + 0x2f0) | 0) >>> 0)) | 0; // 7a5013: mov eax, dword ptr [esp + 0x2f0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a501a: test eax, eax
        if (R.zf) { pc = 0x7a506b; continue; } // 7a501c: je 0x7a506b
        pc = 0x7a501e; continue;
      case 0x7a501e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a501e: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7a5022: push eax
        pc = 0x7a5023; continue;
      case 0x7a5023:
        R.push(0xa6b868); // 7a5023: push 0xa6b868
        pc = 0x7a5028; continue;
      case 0x7a5028:
        R.push(0xde1f64); // 7a5028: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a502d: call 0x944c9f
        R.push(0x0); // 7a5032: push 0
        R.push(0xde1f64); // 7a5034: push 0xde1f64
        R.push(0x9870e0); // 7a5039: push 0x9870e0
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 7a503e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7a5043: add esp, 0x18
        pc = 0x7a506b; continue; // 7a5046: jmp 0x7a506b
      case 0x7a5048:
        R.push(0xa6b848); // 7a5048: push 0xa6b848
        R.push(0xde1f64); // 7a504d: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a5052: call 0x944c9f
        R.push(0x0); // 7a5057: push 0
        R.push(0xde1f64); // 7a5059: push 0xde1f64
        R.push(0x9870e0); // 7a505e: push 0x9870e0
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 7a5063: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a5068: add esp, 0x14
        pc = 0x7a506b; continue;
      case 0x7a506b:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a506b: mov al, 1
        pc = 0x7a506d; continue;
      case 0x7a506d:
        R.ecx = (R.m.u32(((R.esp + 0x2d4) | 0) >>> 0)) | 0; // 7a506d: mov ecx, dword ptr [esp + 0x2d4]
        R.edi = (R.pop()) | 0; // 7a5074: pop edi
        R.esi = (R.pop()) | 0; // 7a5075: pop esi
        R.ebp = (R.pop()) | 0; // 7a5076: pop ebp
        R.ebx = (R.pop()) | 0; // 7a5077: pop ebx
        /* fs */ // 7a5078: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2d0, 32)) | 0; // 7a507f: add esp, 0x2d0
        return R.ret(0); // 7a5085: ret 
      default: throw new Error(`f_7a3a10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
