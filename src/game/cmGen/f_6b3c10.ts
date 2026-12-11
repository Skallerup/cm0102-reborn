// 0x6b3c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dcd0=0t, 5aa680=2tc, 5ab510=1tc, 5ae6a0=3c, 5e8290=9, 68d020=0t, 68d1b0=0t, 6b5040=0t, 79c7b0=2tc, 7e6a70=0t, 90d130=0, 923630=1tc, 923cc0=2c, 944c9f=0, 944cf1=1, 944cff=5t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b3c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b3c10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b3c10:
        R.eax = (0) | 0; // 6b3c10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 6b3c16: push -1
        R.push(0x95d1ae); // 6b3c18: push 0x95d1ae
        R.push((R.eax >>> 0)); // 6b3c1d: push eax
        /* fs */ // 6b3c1e: mov dword ptr fs:[0], esp
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b3c25: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x464, 32)) | 0; // 6b3c29: sub esp, 0x464
        R.push((R.ebx >>> 0)); // 6b3c2f: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x47c) | 0) >>> 0)) | 0; // 6b3c30: mov ebx, dword ptr [esp + 0x47c]
        R.push((R.ebp >>> 0)); // 6b3c37: push ebp
        R.push((R.esi >>> 0)); // 6b3c38: push esi
        R.push((R.edi >>> 0)); // 6b3c39: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 6b3c3a: mov ebp, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b3c3c: xor edi, edi
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b3c3e: mov byte ptr [ebp], bl
        R.m.w32(((R.ebp + 0x1) | 0) >>> 0, (R.edi >>> 0)); // 6b3c41: mov dword ptr [ebp + 1], edi
        R.m.w32(((R.ebp + 0x5) | 0) >>> 0, (R.edi >>> 0)); // 6b3c44: mov dword ptr [ebp + 5], edi
        R.m.w32(((R.ebp + 0x9) | 0) >>> 0, (R.edi >>> 0)); // 6b3c47: mov dword ptr [ebp + 9], edi
        R.m.w32(((R.ebp + 0xd) | 0) >>> 0, (R.edi >>> 0)); // 6b3c4a: mov dword ptr [ebp + 0xd], edi
        R.m.w32(((R.ebp + 0x11) | 0) >>> 0, (R.edi >>> 0)); // 6b3c4d: mov dword ptr [ebp + 0x11], edi
        R.m.w32(((R.ebp + 0x15) | 0) >>> 0, (R.edi >>> 0)); // 6b3c50: mov dword ptr [ebp + 0x15], edi
        R.m.w32(((R.ebp + 0x19) | 0) >>> 0, (R.edi >>> 0)); // 6b3c53: mov dword ptr [ebp + 0x19], edi
        R.m.w32(((R.ebp + 0x1d) | 0) >>> 0, (R.edi >>> 0)); // 6b3c56: mov dword ptr [ebp + 0x1d], edi
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.edi >>> 0)); // 6b3c59: mov dword ptr [ebp + 0x21], edi
        R.m.w32(((R.ebp + 0x25) | 0) >>> 0, (R.edi >>> 0)); // 6b3c5c: mov dword ptr [ebp + 0x25], edi
        R.m.w8(((R.ebp + 0x29) | 0) >>> 0, 0x0); // 6b3c5f: mov byte ptr [ebp + 0x29], 0
        R.m.w8(((R.ebp + 0x2a) | 0) >>> 0, 0x0); // 6b3c63: mov byte ptr [ebp + 0x2a], 0
        R.m.w32(((R.ebp + 0x2b) | 0) >>> 0, (R.edi >>> 0)); // 6b3c67: mov dword ptr [ebp + 0x2b], edi
        R.m.w32(((R.ebp + 0x2f) | 0) >>> 0, 0xffffffff); // 6b3c6a: mov dword ptr [ebp + 0x2f], 0xffffffff
        R.m.w8(((R.ebp + 0x33) | 0) >>> 0, 0x1); // 6b3c71: mov byte ptr [ebp + 0x33], 1
        R.m.w32(((R.ebp + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 6b3c75: mov dword ptr [ebp + 0x34], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b3c78: cmp eax, edi
        R.m.w32(((0xb67dc8) | 0) >>> 0, (R.edi >>> 0)); // 6b3c7a: mov dword ptr [0xb67dc8], edi
        if (R.zf) { pc = 0x6b4115; continue; } // 6b3c80: je 0x6b4115
        pc = 0x6b3c86; continue;
      case 0x6b3c86:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6b3c86: test bl, bl
        if (R.zf) { pc = 0x6b3c98; continue; } // 6b3c88: je 0x6b3c98
        pc = 0x6b3c8a; continue;
      case 0x6b3c8a:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 6b3c8a: cmp bl, 1
        if (R.zf) { pc = 0x6b3c98; continue; } // 6b3c8d: je 0x6b3c98
        pc = 0x6b3c8f; continue;
      case 0x6b3c8f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6b3c8f: cmp bl, 2
        if (!R.zf) { pc = 0x6b4115; continue; } // 6b3c92: jne 0x6b4115
        pc = 0x6b3c98; continue;
      case 0x6b3c98:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 6b3c98: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6a70, { n: 0, thisEcx: true, calleeClean: false }); // 6b3c9e: call 0x7e6a70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b3ca3: mov al, byte ptr [0xb64738]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6b3ca8: xor esi, esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b3caa: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6b3cac: mov dword ptr [esp + 0x14], esi
        if (R.cLE) { pc = 0x6b3fe8; continue; } // 6b3cb0: jle 0x6b3fe8
        pc = 0x6b3cb6; continue;
      case 0x6b3cb6:
        R.eax = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6b3cb6: mov eax, dword ptr [esp + 0x484]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6b3cbd: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 6b3cc3: push esi
        R.push((R.ebx >>> 0)); // 6b3cc4: push ebx
        R.push((R.eax >>> 0)); // 6b3cc5: push eax
        R.call(0x5ae6a0, { n: 3, thisEcx: false, calleeClean: true }); // 6b3cc6: call 0x5ae6a0
        R.edi = ((R.eax >>> 0)) | 0; // 6b3ccb: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b3ccd: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 6b3ccf: mov dword ptr [esp + 0x18], edi
        if (R.zf) { pc = 0x6b3fd2; continue; } // 6b3cd3: je 0x6b3fd2
        pc = 0x6b3cd9; continue;
      case 0x6b3cd9:
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 6b3cd9: cmp word ptr [edi], 0
        if (R.cLE) { pc = 0x6b3fd2; continue; } // 6b3cdd: jle 0x6b3fd2
        pc = 0x6b3ce3; continue;
      case 0x6b3ce3:
        R.ecx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 6b3ce3: mov ecx, dword ptr [edi + 2]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b3ce6: xor ebx, ebx
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6b3ce8: mov dword ptr [edi + 0xa], ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6b3ceb: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6b3ced: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 6b3cf2: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6b3cf4: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 6b3cf6: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x6b3fc7; continue; } // 6b3cfa: je 0x6b3fc7
        pc = 0x6b3d00; continue;
      case 0x6b3d00:
        pc = 0x6b3d06; continue; // 6b3d00: jmp 0x6b3d06
      case 0x6b3d02:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b3d02: mov esi, dword ptr [esp + 0x10]
        pc = 0x6b3d06; continue;
      case 0x6b3d06:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b3d06: mov al, byte ptr [esi + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b3d09: cmp al, 0xff
        if (!R.cLE) { pc = 0x6b3e83; continue; } // 6b3d0b: jg 0x6b3e83
        pc = 0x6b3d11; continue;
      case 0x6b3d11:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 6b3d11: cmp al, 0xfe
        if (R.zf) { pc = 0x6b3e83; continue; } // 6b3d13: je 0x6b3e83
        pc = 0x6b3d19; continue;
      case 0x6b3d19:
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b3d19: mov ecx, dword ptr [0xde2f74]
        R.push((R.esi >>> 0)); // 6b3d1f: push esi
        R.call(0x923630, { n: 1, thisEcx: true, calleeClean: true }); // 6b3d20: call 0x923630
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6b3d25: test al, 1
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6b3d27: mov byte ptr [esp + 0x20], al
        if (R.zf) { pc = 0x6b3d7c; continue; } // 6b3d2b: je 0x6b3d7c
        pc = 0x6b3d2d; continue;
      case 0x6b3d2d:
        R.ecx = (0x13) | 0; // 6b3d2d: mov ecx, 0x13
        R.edi = (((R.esp + 0x24) | 0)) | 0; // 6b3d32: lea edi, [esp + 0x24]
        R.str('rep movsd'); // 6b3d36: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b3d38: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6b3d3c: mov edx, dword ptr [esp + 0x20]
        R.str('movsw'); // 6b3d40: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 6b3d42: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w8(((R.eax + 0x43) | 0) >>> 0, 0xfe); // 6b3d43: mov byte ptr [eax + 0x43], 0xfe
        R.ecx = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 6b3d47: mov ecx, dword ptr [0xde2f74]
        R.push((R.edx >>> 0)); // 6b3d4d: push edx
        R.push((R.eax >>> 0)); // 6b3d4e: push eax
        R.call(0x923cc0, { n: 2, thisEcx: false, calleeClean: true }); // 6b3d4f: call 0x923cc0
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6b3d54: mov ecx, dword ptr [0xae2a58]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 6b3d5a: lea eax, [esp + 0x24]
        R.push((R.eax >>> 0)); // 6b3d5e: push eax
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 6b3d5f: call 0x5ab510
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 6b3d64: lea ecx, [esp + 0x24]
        R.push(0x1); // 6b3d68: push 1
        R.push((R.ecx >>> 0)); // 6b3d6a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 6b3d6b: mov ecx, dword ptr [0xae2a58]
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 6b3d71: call 0x5aa680
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b3d76: mov esi, dword ptr [esp + 0x10]
        pc = 0x6b3d8c; continue; // 6b3d7a: jmp 0x6b3d8c
      case 0x6b3d7c:
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 6b3d7c: mov ecx, dword ptr [0xb74340]
        R.edx = (((R.esi + 0x2e) | 0)) | 0; // 6b3d82: lea edx, [esi + 0x2e]
        R.push((R.edx >>> 0)); // 6b3d85: push edx
        R.push((R.esi >>> 0)); // 6b3d86: push esi
        R.call(0x79c7b0, { n: 2, thisEcx: true, calleeClean: true }); // 6b3d87: call 0x79c7b0
        pc = 0x6b3d8c; continue;
      case 0x6b3d8c:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b3d8c: xor edi, edi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 6b3d8e: cmp ebx, edi
        if (!R.zf) { pc = 0x6b3df4; continue; } // 6b3d90: jne 0x6b3df4
        pc = 0x6b3d92; continue;
      case 0x6b3d92:
        R.eax = (R.m.u32(((R.ebp + 0x5) | 0) >>> 0)) | 0; // 6b3d92: mov eax, dword ptr [ebp + 5]
        R.ecx = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 6b3d95: mov ecx, dword ptr [ebp + 9]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b3d98: cmp ecx, eax
        if (!R.zf) { pc = 0x6b3dc0; continue; } // 6b3d9a: jne 0x6b3dc0
        pc = 0x6b3d9c; continue;
      case 0x6b3d9c:
        R.ecx = (R.m.u32(((R.ebp + 0x1) | 0) >>> 0)) | 0; // 6b3d9c: mov ecx, dword ptr [ebp + 1]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 6b3d9f: add eax, 5
        R.m.w32(((R.ebp + 0x5) | 0) >>> 0, (R.eax >>> 0)); // 6b3da2: mov dword ptr [ebp + 5], eax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3da5: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 6b3da8: shl eax, 3
        R.push((R.eax >>> 0)); // 6b3dab: push eax
        R.push((R.ecx >>> 0)); // 6b3dac: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 6b3dad: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b3db2: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b3db5: cmp eax, edi
        R.m.w32(((R.ebp + 0x1) | 0) >>> 0, (R.eax >>> 0)); // 6b3db7: mov dword ptr [ebp + 1], eax
        if (R.zf) { pc = 0x6b4062; continue; } // 6b3dba: je 0x6b4062
        pc = 0x6b3dc0; continue;
      case 0x6b3dc0:
        R.eax = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 6b3dc0: mov eax, dword ptr [ebp + 9]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b3dc3: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6b3dc7: push ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3dc8: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0x1) | 0) >>> 0)) | 0; // 6b3dcb: mov eax, dword ptr [ebp + 1]
        R.ebx = (((R.eax + R.edx * 8) | 0)) | 0; // 6b3dce: lea ebx, [eax + edx*8]
        R.call(0x48dcd0, { n: 0, thisEcx: true, calleeClean: false }); // 6b3dd1: call 0x48dcd0
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 6b3dd6: mov dword ptr [ebx], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6b3dd8: or eax, 0xffffffff
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6b3ddb: mov dword ptr [ebx + 4], eax
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6b3dde: mov dword ptr [ebx + 8], eax
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 6b3de1: mov dword ptr [ebx + 0xc], eax
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b3de4: mov dword ptr [ebx + 0x10], eax
        R.m.w32(((R.ebx + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6b3de7: mov dword ptr [ebx + 0x14], edi
        R.eax = (R.m.u32(((R.ebp + 0x9) | 0) >>> 0)) | 0; // 6b3dea: mov eax, dword ptr [ebp + 9]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b3ded: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b3df0: inc eax
        R.m.w32(((R.ebp + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6b3df1: mov dword ptr [ebp + 9], eax
        pc = 0x6b3df4; continue;
      case 0x6b3df4:
        R.ecx = (R.m.u32(((R.ebp + 0x1d) | 0) >>> 0)) | 0; // 6b3df4: mov ecx, dword ptr [ebp + 0x1d]
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b3df7: mov eax, dword ptr [ebp + 0x21]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b3dfa: cmp eax, ecx
        if (!R.zf) { pc = 0x6b3e2b; continue; } // 6b3dfc: jne 0x6b3e2b
        pc = 0x6b3dfe; continue;
      case 0x6b3dfe:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6b3dfe: add ecx, 5
        R.m.w32(((R.ebp + 0x1d) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e01: mov dword ptr [ebp + 0x1d], ecx
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b3e04: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3e0b: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3e0d: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b3e10: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b3e13: mov eax, dword ptr [ebp + 0x19]
        R.push((R.edx >>> 0)); // 6b3e16: push edx
        R.push((R.eax >>> 0)); // 6b3e17: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 6b3e18: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b3e1d: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b3e20: cmp eax, edi
        R.m.w32(((R.ebp + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 6b3e22: mov dword ptr [ebp + 0x19], eax
        if (R.zf) { pc = 0x6b4094; continue; } // 6b3e25: je 0x6b4094
        pc = 0x6b3e2b; continue;
      case 0x6b3e2b:
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b3e2b: mov ecx, dword ptr [ebp + 0x21]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b3e2e: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3e35: sub eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b3e37: mov ecx, dword ptr [ebp + 0x19]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3e3a: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b3e3d: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3e40: add eax, ecx
        R.ecx = (0x13) | 0; // 6b3e42: mov ecx, 0x13
        R.edi = (((R.eax + 0x4) | 0)) | 0; // 6b3e47: lea edi, [eax + 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 6b3e4a: mov dword ptr [eax], esi
        R.str('rep movsd'); // 6b3e4c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 6b3e4e: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b3e50: xor ecx, ecx
        R.str('movsb'); // 6b3e52: movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w32(((R.eax + 0x53) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e53: mov dword ptr [eax + 0x53], ecx
        R.m.w32(((R.eax + 0x57) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e56: mov dword ptr [eax + 0x57], ecx
        R.m.w32(((R.eax + 0x5b) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e59: mov dword ptr [eax + 0x5b], ecx
        R.m.w32(((R.eax + 0x5f) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e5c: mov dword ptr [eax + 0x5f], ecx
        R.m.w32(((R.eax + 0x63) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e5f: mov dword ptr [eax + 0x63], ecx
        R.m.w8(((R.eax + 0x67) | 0) >>> 0, 0xff); // 6b3e62: mov byte ptr [eax + 0x67], 0xff
        R.sub(R.m.u32(((R.ebx + 0xc) | 0) >>> 0), 0xffffffff, 32); // 6b3e66: cmp dword ptr [ebx + 0xc], -1
        if (!R.zf) { pc = 0x6b3e72; continue; } // 6b3e6a: jne 0x6b3e72
        pc = 0x6b3e6c; continue;
      case 0x6b3e6c:
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b3e6c: mov ecx, dword ptr [ebp + 0x21]
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6b3e6f: mov dword ptr [ebx + 0xc], ecx
        pc = 0x6b3e72; continue;
      case 0x6b3e72:
        R.edx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b3e72: mov edx, dword ptr [ebp + 0x21]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b3e75: mov edi, dword ptr [esp + 0x18]
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6b3e79: mov dword ptr [ebx + 0x10], edx
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 6b3e7c: mov eax, dword ptr [ebp + 0x21]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b3e7f: inc eax
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 6b3e80: mov dword ptr [ebp + 0x21], eax
        pc = 0x6b3e83; continue;
      case 0x6b3e83:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b3e83: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6b3e85: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b3e8a: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b3e8c: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x6b3d02; continue; } // 6b3e90: jne 0x6b3d02
        pc = 0x6b3e96; continue;
      case 0x6b3e96:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6b3e96: test ebx, ebx
        if (R.zf) { pc = 0x6b3fc7; continue; } // 6b3e98: je 0x6b3fc7
        pc = 0x6b3e9e; continue;
      case 0x6b3e9e:
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 6b3e9e: mov ecx, dword ptr [ebx + 0xc]
        R.eax = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 6b3ea1: mov eax, dword ptr [ebx + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3ea4: sub eax, ecx
        R.push(0x6b6510); // 6b3ea6: push 0x6b6510
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b3eab: inc eax
        R.push(0x69); // 6b3eac: push 0x69
        R.push((R.eax >>> 0)); // 6b3eae: push eax
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b3eaf: lea eax, [ecx*8]
        R.edi = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b3eb6: mov edi, dword ptr [ebp + 0x19]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3eb9: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3ebb: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b3ebe: lea ecx, [eax + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 6b3ec1: add ecx, edi
        R.push((R.ecx >>> 0)); // 6b3ec3: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 6b3ec4: call 0x945333
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 6b3ec9: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 6b3ecc: mov ecx, dword ptr [ebx + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b3ecf: add esp, 0x10
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 6b3ed2: or edi, 0xffffffff
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b3ed5: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b3ed7: mov dword ptr [esp + 0x10], eax
        if (!R.cLE) { pc = 0x6b3fc7; continue; } // 6b3edb: jg 0x6b3fc7
        pc = 0x6b3ee1; continue;
      case 0x6b3ee1:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6b3ee1: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6b3ee8: sub ecx, eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 6b3eea: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 6b3eed: lea ecx, [ecx + ecx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6b3ef0: mov dword ptr [esp + 0x18], ecx
        pc = 0x6b3ef4; continue;
      case 0x6b3ef4:
        R.edx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 6b3ef4: mov edx, dword ptr [ebp + 0x19]
        R.esi = ((R.ecx >>> 0)) | 0; // 6b3ef7: mov esi, ecx
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 6b3ef9: add esi, edx
        R.sub(R.m.u32(((R.esi + 0x4) | 0) >>> 0), (R.edi >>> 0), 32); // 6b3efb: cmp dword ptr [esi + 4], edi
        if (R.zf) { pc = 0x6b3f9c; continue; } // 6b3efe: je 0x6b3f9c
        pc = 0x6b3f04; continue;
      case 0x6b3f04:
        R.ecx = (R.m.u32(((R.ebp + 0x11) | 0) >>> 0)) | 0; // 6b3f04: mov ecx, dword ptr [ebp + 0x11]
        R.eax = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3f07: mov eax, dword ptr [ebp + 0x15]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b3f0a: cmp eax, ecx
        if (!R.zf) { pc = 0x6b3f3f; continue; } // 6b3f0c: jne 0x6b3f3f
        pc = 0x6b3f0e; continue;
      case 0x6b3f0e:
        R.ecx = (R.add((R.ecx >>> 0), 0x5, 32)) | 0; // 6b3f0e: add ecx, 5
        R.m.w32(((R.ebp + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 6b3f11: mov dword ptr [ebp + 0x11], ecx
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b3f14: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3f1b: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3f1d: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0xd) | 0) >>> 0)) | 0; // 6b3f20: mov eax, dword ptr [ebp + 0xd]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6b3f23: shl edx, 2
        R.push((R.edx >>> 0)); // 6b3f26: push edx
        R.push((R.eax >>> 0)); // 6b3f27: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 6b3f28: call 0x945667
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b3f2d: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b3f2f: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b3f32: cmp eax, edi
        R.m.w32(((R.ebp + 0xd) | 0) >>> 0, (R.eax >>> 0)); // 6b3f34: mov dword ptr [ebp + 0xd], eax
        if (R.zf) { pc = 0x6b40c4; continue; } // 6b3f37: je 0x6b40c4
        pc = 0x6b3f3d; continue;
      case 0x6b3f3d:
        pc = 0x6b3f41; continue; // 6b3f3d: jmp 0x6b3f41
      case 0x6b3f3f:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b3f3f: xor edi, edi
        pc = 0x6b3f41; continue;
      case 0x6b3f41:
        R.ecx = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3f41: mov ecx, dword ptr [ebp + 0x15]
        R.edx = (R.m.u32(((R.ebp + 0xd) | 0) >>> 0)) | 0; // 6b3f44: mov edx, dword ptr [ebp + 0xd]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 6b3f47: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b3f4e: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 6b3f50: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6b3f53: mov eax, dword ptr [esi + 4]
        R.edx = (((R.edx + R.ecx * 4) | 0)) | 0; // 6b3f56: lea edx, [edx + ecx*4]
        R.ecx = (0x10) | 0; // 6b3f59: mov ecx, 0x10
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6b3f5e: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 6b3f62: mov dword ptr [edx], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6b3f64: or eax, 0xffffffff
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6b3f67: mov dword ptr [edx + 4], eax
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6b3f6a: mov dword ptr [edx + 8], eax
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 6b3f6d: mov dword ptr [edx + 0xc], edi
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 6b3f70: mov dword ptr [edx + 0x10], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b3f73: xor eax, eax
        R.edi = (((R.edx + 0x14) | 0)) | 0; // 6b3f75: lea edi, [edx + 0x14]
        R.str('rep stosd'); // 6b3f78: rep stosd dword ptr es:[edi], eax
        R.sub(R.m.u32(((R.ebx + 0x4) | 0) >>> 0), 0xffffffff, 32); // 6b3f7a: cmp dword ptr [ebx + 4], -1
        if (!R.zf) { pc = 0x6b3f86; continue; } // 6b3f7e: jne 0x6b3f86
        pc = 0x6b3f80; continue;
      case 0x6b3f80:
        R.ecx = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3f80: mov ecx, dword ptr [ebp + 0x15]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 6b3f83: mov dword ptr [ebx + 4], ecx
        pc = 0x6b3f86; continue;
      case 0x6b3f86:
        R.eax = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3f86: mov eax, dword ptr [ebp + 0x15]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6b3f89: mov dword ptr [ebx + 8], eax
        R.eax = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3f8c: mov eax, dword ptr [ebp + 0x15]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b3f8f: inc eax
        R.m.w32(((R.ebp + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 6b3f90: mov dword ptr [ebp + 0x15], eax
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6b3f93: mov edi, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b3f96: mov eax, dword ptr [esp + 0x10]
        pc = 0x6b3fa0; continue; // 6b3f9a: jmp 0x6b3fa0
      case 0x6b3f9c:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6b3f9c: mov edx, dword ptr [esp + 0x1c]
        pc = 0x6b3fa0; continue;
      case 0x6b3fa0:
        R.sub(R.m.u32(((R.edx + 0x4) | 0) >>> 0), 0xffffffff, 32); // 6b3fa0: cmp dword ptr [edx + 4], -1
        if (!R.zf) { pc = 0x6b3fa9; continue; } // 6b3fa4: jne 0x6b3fa9
        pc = 0x6b3fa6; continue;
      case 0x6b3fa6:
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 6b3fa6: mov dword ptr [edx + 4], eax
        pc = 0x6b3fa9; continue;
      case 0x6b3fa9:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b3fa9: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6b3fad: mov dword ptr [edx + 8], eax
        R.edx = (R.m.u32(((R.ebx + 0x10) | 0) >>> 0)) | 0; // 6b3fb0: mov edx, dword ptr [ebx + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b3fb3: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x69, 32)) | 0; // 6b3fb4: add ecx, 0x69
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6b3fb7: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6b3fb9: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6b3fbd: mov dword ptr [esp + 0x18], ecx
        if (R.cLE) { pc = 0x6b3ef4; continue; } // 6b3fc1: jle 0x6b3ef4
        pc = 0x6b3fc7; continue;
      case 0x6b3fc7:
        R.ebx = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6b3fc7: mov ebx, dword ptr [esp + 0x488]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b3fce: mov esi, dword ptr [esp + 0x14]
        pc = 0x6b3fd2; continue;
      case 0x6b3fd2:
        R.ecx = (((R.m.u8(((0xb64738) | 0) >>> 0)) << 24 >> 24)) | 0; // 6b3fd2: movsx ecx, byte ptr [0xb64738]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6b3fd9: inc esi
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 6b3fda: cmp esi, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 6b3fdc: mov dword ptr [esp + 0x14], esi
        if (R.cL) { pc = 0x6b3cb6; continue; } // 6b3fe0: jl 0x6b3cb6
        pc = 0x6b3fe6; continue;
      case 0x6b3fe6:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6b3fe6: xor edi, edi
        pc = 0x6b3fe8; continue;
      case 0x6b3fe8:
        R.eax = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b3fe8: mov eax, dword ptr [ebp + 0x15]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6b3feb: mov dword ptr [esp + 0x14], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b3fef: cmp eax, edi
        if (R.cLE) { pc = 0x6b4039; continue; } // 6b3ff1: jle 0x6b4039
        pc = 0x6b3ff3; continue;
      case 0x6b3ff3:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b3ff3: xor ebx, ebx
        pc = 0x6b3ff5; continue;
      case 0x6b3ff5:
        R.ecx = (R.m.u32(((R.ebp + 0xd) | 0) >>> 0)) | 0; // 6b3ff5: mov ecx, dword ptr [ebp + 0xd]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 6b3ff8: add ecx, ebx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 6b3ffa: mov edx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6b3ffd: mov eax, dword ptr [ecx + 8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b4000: cmp edx, eax
        if (!R.cLE) { pc = 0x6b4026; continue; } // 6b4002: jg 0x6b4026
        pc = 0x6b4004; continue;
      case 0x6b4004:
        R.eax = (((R.edx * 8) | 0)) | 0; // 6b4004: lea eax, [edx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b400b: sub eax, edx
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 6b400d: lea esi, [eax + eax*2]
        R.esi = (((R.esi + R.esi * 4) | 0)) | 0; // 6b4010: lea esi, [esi + esi*4]
        pc = 0x6b4013; continue;
      case 0x6b4013:
        R.eax = ((R.esi >>> 0)) | 0; // 6b4013: mov eax, esi
        R.esi = (R.add((R.esi >>> 0), 0x69, 32)) | 0; // 6b4015: add esi, 0x69
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebp + 0x19) | 0) >>> 0), 32)) | 0; // 6b4018: add eax, dword ptr [ebp + 0x19]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6b401b: inc edx
        R.m.w32(((R.eax + 0x63) | 0) >>> 0, (R.ecx >>> 0)); // 6b401c: mov dword ptr [eax + 0x63], ecx
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 6b401f: mov eax, dword ptr [ecx + 8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b4022: cmp edx, eax
        if (R.cLE) { pc = 0x6b4013; continue; } // 6b4024: jle 0x6b4013
        pc = 0x6b4026; continue;
      case 0x6b4026:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b4026: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ebp + 0x15) | 0) >>> 0)) | 0; // 6b402a: mov ecx, dword ptr [ebp + 0x15]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b402d: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x54, 32)) | 0; // 6b402e: add ebx, 0x54
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b4031: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6b4033: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x6b3ff5; continue; } // 6b4037: jl 0x6b3ff5
        pc = 0x6b4039; continue;
      case 0x6b4039:
        R.push(0xe); // 6b4039: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6b403b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b4040: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6b4043: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6b4047: cmp eax, edi
        R.m.w32(((R.esp + 0x47c) | 0) >>> 0, (R.edi >>> 0)); // 6b4049: mov dword ptr [esp + 0x47c], edi
        if (R.zf) { pc = 0x6b40fa; continue; } // 6b4050: je 0x6b40fa
        pc = 0x6b4056; continue;
      case 0x6b4056:
        R.ecx = ((R.eax >>> 0)) | 0; // 6b4056: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 6b4058: call 0x68d020
        pc = 0x6b40fc; continue; // 6b405d: jmp 0x6b40fc
      case 0x6b4062:
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 6b4062: lea edx, [esp + 0x74]
        R.eax = (((R.esp + 0x174) | 0)) | 0; // 6b4066: lea eax, [esp + 0x174]
        R.push((R.edx >>> 0)); // 6b406d: push edx
        R.push((R.eax >>> 0)); // 6b406e: push eax
        R.push((R.edi >>> 0)); // 6b406f: push edi
        R.push((R.edi >>> 0)); // 6b4070: push edi
        R.push(0xa15708); // 6b4071: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4076: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b407b: add esp, 0x14
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 6b407e: lea ecx, [esp + 0x74]
        R.edx = (((R.esp + 0x174) | 0)) | 0; // 6b4082: lea edx, [esp + 0x174]
        R.push(0xd6); // 6b4089: push 0xd6
        R.push((R.ecx >>> 0)); // 6b408e: push ecx
        pc = 0x6b4142; continue; // 6b408f: jmp 0x6b4142
      case 0x6b4094:
        R.eax = (((R.esp + 0x174) | 0)) | 0; // 6b4094: lea eax, [esp + 0x174]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 6b409b: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 6b409f: push eax
        R.push((R.ecx >>> 0)); // 6b40a0: push ecx
        R.push((R.edi >>> 0)); // 6b40a1: push edi
        R.push((R.edi >>> 0)); // 6b40a2: push edi
        R.push(0xa15708); // 6b40a3: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b40a8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b40ad: add esp, 0x14
        R.edx = (((R.esp + 0x174) | 0)) | 0; // 6b40b0: lea edx, [esp + 0x174]
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 6b40b7: lea eax, [esp + 0x74]
        R.push(0xf4); // 6b40bb: push 0xf4
        R.push((R.edx >>> 0)); // 6b40c0: push edx
        R.push((R.eax >>> 0)); // 6b40c1: push eax
        pc = 0x6b4143; continue; // 6b40c2: jmp 0x6b4143
      case 0x6b40c4:
        R.ecx = (((R.esp + 0x274) | 0)) | 0; // 6b40c4: lea ecx, [esp + 0x274]
        R.edx = (((R.esp + 0x374) | 0)) | 0; // 6b40cb: lea edx, [esp + 0x374]
        R.push((R.ecx >>> 0)); // 6b40d2: push ecx
        R.push((R.edx >>> 0)); // 6b40d3: push edx
        R.push((R.edi >>> 0)); // 6b40d4: push edi
        R.push((R.edi >>> 0)); // 6b40d5: push edi
        R.push(0xa15708); // 6b40d6: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b40db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b40e0: add esp, 0x14
        R.eax = (((R.esp + 0x274) | 0)) | 0; // 6b40e3: lea eax, [esp + 0x274]
        R.ecx = (((R.esp + 0x374) | 0)) | 0; // 6b40ea: lea ecx, [esp + 0x374]
        R.push(0x140); // 6b40f1: push 0x140
        R.push((R.eax >>> 0)); // 6b40f6: push eax
        R.push((R.ecx >>> 0)); // 6b40f7: push ecx
        pc = 0x6b4143; continue; // 6b40f8: jmp 0x6b4143
      case 0x6b40fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b40fa: xor eax, eax
        pc = 0x6b40fc; continue;
      case 0x6b40fc:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6b40fc: mov ecx, ebp
        R.m.w32(((R.esp + 0x47c) | 0) >>> 0, 0xffffffff); // 6b40fe: mov dword ptr [esp + 0x47c], 0xffffffff
        R.m.w32(((0xb67dc8) | 0) >>> 0, (R.eax >>> 0)); // 6b4109: mov dword ptr [0xb67dc8], eax
        R.call(0x6b5040, { n: 0, thisEcx: true, calleeClean: false }); // 6b410e: call 0x6b5040
        pc = 0x6b4171; continue; // 6b4113: jmp 0x6b4171
      case 0x6b4115:
        R.edx = (((R.esp + 0x174) | 0)) | 0; // 6b4115: lea edx, [esp + 0x174]
        R.eax = (((R.esp + 0x74) | 0)) | 0; // 6b411c: lea eax, [esp + 0x74]
        R.push((R.edx >>> 0)); // 6b4120: push edx
        R.push((R.eax >>> 0)); // 6b4121: push eax
        R.push((R.edi >>> 0)); // 6b4122: push edi
        R.push((R.edi >>> 0)); // 6b4123: push edi
        R.push(0xa15708); // 6b4124: push 0xa15708
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6b4129: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b412e: add esp, 0x14
        R.ecx = (((R.esp + 0x174) | 0)) | 0; // 6b4131: lea ecx, [esp + 0x174]
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 6b4138: lea edx, [esp + 0x74]
        R.push(0x93); // 6b413c: push 0x93
        R.push((R.ecx >>> 0)); // 6b4141: push ecx
        pc = 0x6b4142; continue;
      case 0x6b4142:
        R.push((R.edx >>> 0)); // 6b4142: push edx
        pc = 0x6b4143; continue;
      case 0x6b4143:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6b4143: call 0x90d130
        R.push((R.eax >>> 0)); // 6b4148: push eax
        R.push(0x9870e8); // 6b4149: push 0x9870e8
        R.push(0xae24d0); // 6b414e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6b4153: call 0x944c9f
        R.push((R.edi >>> 0)); // 6b4158: push edi
        R.push(0xae24d0); // 6b4159: push 0xae24d0
        R.push(0x9870e0); // 6b415e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6b4163: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6b4168: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 6b416b: mov dword ptr [0xb67a34], edi
        pc = 0x6b4171; continue;
      case 0x6b4171:
        R.ecx = (R.m.u32(((R.esp + 0x474) | 0) >>> 0)) | 0; // 6b4171: mov ecx, dword ptr [esp + 0x474]
        R.edi = (R.pop()) | 0; // 6b4178: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 6b4179: mov eax, ebp
        R.esi = (R.pop()) | 0; // 6b417b: pop esi
        R.ebp = (R.pop()) | 0; // 6b417c: pop ebp
        R.ebx = (R.pop()) | 0; // 6b417d: pop ebx
        /* fs */ // 6b417e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x470, 32)) | 0; // 6b4185: add esp, 0x470
        return R.ret(2); // 6b418b: ret 8
      default: throw new Error(`f_6b3c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
