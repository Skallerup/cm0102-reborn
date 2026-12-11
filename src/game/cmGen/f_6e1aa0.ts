// 0x6e1aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 5b57c0=1tc, 5fd210=1c, 5fea50=2c, 600a50=5, 6d6f70=7tc, 6e0230=4tc, 6e2000=15, 6eecb0=1tc, 717410=0t, 717450=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1aa0:
        R.esp = (R.sub((R.esp >>> 0), 0x104, 32)) | 0; // 6e1aa0: sub esp, 0x104
        R.edx = (0x14) | 0; // 6e1aa6: mov edx, 0x14
        R.push((R.ebx >>> 0)); // 6e1aab: push ebx
        R.push((R.ebp >>> 0)); // 6e1aac: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6e1aad: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6e1aaf: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1ab0: xor cl, cl
        R.push((R.edi >>> 0)); // 6e1ab2: push edi
        R.eax = (R.m.u32(((R.ebp + 0x23) | 0) >>> 0)) | 0; // 6e1ab3: mov eax, dword ptr [ebp + 0x23]
        R.eax = (R.add((R.eax >>> 0), 0x69, 32)) | 0; // 6e1ab6: add eax, 0x69
        pc = 0x6e1ab9; continue;
      case 0x6e1ab9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + -0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1ab9: mov bl, byte ptr [eax - 0x50]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e1abc: test bl, bl
        if (R.cL) { pc = 0x6e1acb; continue; } // 6e1abe: jl 0x6e1acb
        pc = 0x6e1ac0; continue;
      case 0x6e1ac0:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e1ac0: mov edi, dword ptr [eax]
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1ac2: movsx esi, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1ac5: inc cl
        R.m.w32(((R.esp + R.esi * 4 + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 6e1ac7: mov dword ptr [esp + esi*4 + 0x34], edi
        pc = 0x6e1acb; continue;
      case 0x6e1acb:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6e1acb: add eax, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6e1ad0: dec edx
        if (!R.zf) { pc = 0x6e1ab9; continue; } // 6e1ad1: jne 0x6e1ab9
        pc = 0x6e1ad3; continue;
      case 0x6e1ad3:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 6e1ad3: cmp cl, 0xb
        if (!R.zf) { pc = 0x6e1b11; continue; } // 6e1ad6: jne 0x6e1b11
        pc = 0x6e1ad8; continue;
      case 0x6e1ad8:
        R.push(0x2); // 6e1ad8: push 2
        R.push(0x8c1); // 6e1ada: push 0x8c1
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 6e1adf: lea eax, [esp + 0x3c]
        R.push(0xb); // 6e1ae3: push 0xb
        R.push((R.eax >>> 0)); // 6e1ae5: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6e1ae6: mov ecx, ebp
        R.call(0x6e0230, { n: 4, thisEcx: true, calleeClean: true }); // 6e1ae8: call 0x6e0230
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1aed: test al, al
        if (R.zf) { pc = 0x6e1b11; continue; } // 6e1aef: je 0x6e1b11
        pc = 0x6e1af1; continue;
      case 0x6e1af1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1af1: mov cl, byte ptr [ebp + 0x18]
        R.eax = (R.m.u32(((R.ebp + 0x12) | 0) >>> 0)) | 0; // 6e1af4: mov eax, dword ptr [ebp + 0x12]
        R.push(0x0); // 6e1af7: push 0
        R.push(0xffffffff); // 6e1af9: push -1
        R.push(0xffffffff); // 6e1afb: push -1
        R.push((R.ecx >>> 0)); // 6e1afd: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6e1afe: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6e1b04: push -1
        R.push((R.eax >>> 0)); // 6e1b06: push eax
        R.push(0x2007); // 6e1b07: push 0x2007
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6e1b0c: call 0x6d6f70
        pc = 0x6e1b11; continue;
      case 0x6e1b11:
        R.esi = (R.m.u32(((R.ebp + 0x23) | 0) >>> 0)) | 0; // 6e1b11: mov esi, dword ptr [ebp + 0x23]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6e1b14: mov byte ptr [esp + 0x10], 0
        R.ebx = (0x14) | 0; // 6e1b19: mov ebx, 0x14
        pc = 0x6e1b1e; continue;
      case 0x6e1b1e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1b1e: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1b21: test al, al
        if (R.cL) { pc = 0x6e1ba1; continue; } // 6e1b23: jl 0x6e1ba1
        pc = 0x6e1b25; continue;
      case 0x6e1b25:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e1b25: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e1b27: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e1b2c: cmp ax, 1
        if (R.zf) { pc = 0x6e1ba1; continue; } // 6e1b30: je 0x6e1ba1
        pc = 0x6e1b32; continue;
      case 0x6e1b32:
        R.edi = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e1b32: movsx edi, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1b37: mov dl, byte ptr [esi + 0x19]
        R.ecx = ((R.esi >>> 0)) | 0; // 6e1b3a: mov ecx, esi
        R.m.w8(((R.esp + R.edi + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e1b3c: mov byte ptr [esp + edi + 0x1c], dl
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e1b40: call 0x717410
        R.ecx = ((R.esi >>> 0)) | 0; // 6e1b45: mov ecx, esi
        R.m.w16(((R.esp + R.edi * 2 + 0x60) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6e1b47: mov word ptr [esp + edi*2 + 0x60], ax
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6e1b4c: call 0x717450
        R.m.w16(((R.esp + R.edi * 2 + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6e1b51: mov word ptr [esp + edi*2 + 0x78], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1b56: mov al, byte ptr [esi + 0x19]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1b59: mov byte ptr [esp + 0x14], al
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e1b5d: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 6e1b61: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6e1b62: mov ecx, dword ptr [ebp + 0x2b]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6e1b65: call 0x5b5270
        R.m.w32(((R.esp + R.edi * 8 + 0xbc) | 0) >>> 0, (R.eax >>> 0)); // 6e1b6a: mov dword ptr [esp + edi*8 + 0xbc], eax
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6e1b71: mov ecx, dword ptr [ebp + 0x2b]
        R.m.w32(((R.esp + R.edi * 8 + 0xc0) | 0) >>> 0, (R.edx >>> 0)); // 6e1b74: mov dword ptr [esp + edi*8 + 0xc0], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1b7b: mov dl, byte ptr [esi + 0x19]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e1b7e: mov byte ptr [esp + 0x18], dl
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e1b82: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6e1b86: push eax
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6e1b87: call 0x5b57c0
        R.m.w8(((R.esp + R.edi + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1b8c: mov byte ptr [esp + edi + 0x28], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1b90: mov al, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 6e1b94: mov ecx, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1b97: inc al
        R.m.w32(((R.esp + R.edi * 4 + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 6e1b99: mov dword ptr [esp + edi*4 + 0x34], ecx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1b9d: mov byte ptr [esp + 0x10], al
        pc = 0x6e1ba1; continue;
      case 0x6e1ba1:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6e1ba1: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6e1ba7: dec ebx
        if (!R.zf) { pc = 0x6e1b1e; continue; } // 6e1ba8: jne 0x6e1b1e
        pc = 0x6e1bae; continue;
      case 0x6e1bae:
        R.edx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6e1bae: mov edx, dword ptr [ebp + 0x2f]
        R.push(0x0); // 6e1bb1: push 0
        R.push(0x0); // 6e1bb3: push 0
        R.push(0x1); // 6e1bb5: push 1
        R.push(0x1); // 6e1bb7: push 1
        R.push((R.edx >>> 0)); // 6e1bb9: push edx
        R.esi = (0x8800) | 0; // 6e1bba: mov esi, 0x8800
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6e1bbf: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e1bc4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1bc7: test eax, eax
        if (R.zf) { pc = 0x6e1c0f; continue; } // 6e1bc9: je 0x6e1c0f
        pc = 0x6e1bcb; continue;
      case 0x6e1bcb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1bcb: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1bce: test al, al
        if (!R.zf) { pc = 0x6e1c0f; continue; } // 6e1bd0: jne 0x6e1c0f
        pc = 0x6e1bd2; continue;
      case 0x6e1bd2:
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6e1bd2: mov eax, dword ptr [ebp + 0x2f]
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6e1bd5: mov eax, dword ptr [eax + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1bdb: test eax, eax
        if (R.zf) { pc = 0x6e1c0f; continue; } // 6e1bdd: je 0x6e1c0f
        pc = 0x6e1bdf; continue;
      case 0x6e1bdf:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e1bdf: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6e1be5: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6e1be6: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1beb: test eax, eax
        if (R.zf) { pc = 0x6e1c0f; continue; } // 6e1bed: je 0x6e1c0f
        pc = 0x6e1bef; continue;
      case 0x6e1bef:
        R.ecx = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6e1bef: mov ecx, dword ptr [ebp + 0x2f]
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6e1bf2: mov edx, dword ptr [ecx + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e1bf8: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 6e1bfe: push edx
        R.push(0x3); // 6e1bff: push 3
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6e1c01: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1c06: test al, al
        if (R.zf) { pc = 0x6e1c0f; continue; } // 6e1c08: je 0x6e1c0f
        pc = 0x6e1c0a; continue;
      case 0x6e1c0a:
        R.esi = (0x408800) | 0; // 6e1c0a: mov esi, 0x408800
        pc = 0x6e1c0f; continue;
      case 0x6e1c0f:
        R.ecx = (R.m.u32(((R.ebp + 0x2b) | 0) >>> 0)) | 0; // 6e1c0f: mov ecx, dword ptr [ebp + 0x2b]
        R.eax = (((R.esp + 0x78) | 0)) | 0; // 6e1c12: lea eax, [esp + 0x78]
        R.push((R.eax >>> 0)); // 6e1c16: push eax
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 6e1c17: lea eax, [esp + 0x2c]
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 6e1c1b: mov edx, dword ptr [ecx + 0x584]
        R.ecx = (((R.esp + 0xc0) | 0)) | 0; // 6e1c21: lea ecx, [esp + 0xc0]
        R.push((R.edx >>> 0)); // 6e1c28: push edx
        R.edx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 6e1c29: mov edx, dword ptr [ebp + 0x1b]
        R.push((R.eax >>> 0)); // 6e1c2c: push eax
        R.eax = (R.m.u32(((R.ebp + 0x2f) | 0) >>> 0)) | 0; // 6e1c2d: mov eax, dword ptr [ebp + 0x2f]
        R.push((R.ecx >>> 0)); // 6e1c30: push ecx
        R.push(0x0); // 6e1c31: push 0
        R.push((R.edx >>> 0)); // 6e1c33: push edx
        R.push((R.ebp >>> 0)); // 6e1c34: push ebp
        R.push((R.eax >>> 0)); // 6e1c35: push eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6e1c36: mov eax, dword ptr [esp + 0x30]
        R.ecx = (((R.esp + 0xb0) | 0)) | 0; // 6e1c3a: lea ecx, [esp + 0xb0]
        R.push((R.esi >>> 0)); // 6e1c41: push esi
        R.push((R.ecx >>> 0)); // 6e1c42: push ecx
        R.push(0x0); // 6e1c43: push 0
        R.edx = (((R.esp + 0x8c) | 0)) | 0; // 6e1c45: lea edx, [esp + 0x8c]
        R.push((R.eax >>> 0)); // 6e1c4c: push eax
        R.push((R.edx >>> 0)); // 6e1c4d: push edx
        R.push((R.eax >>> 0)); // 6e1c4e: push eax
        R.eax = (((R.esp + 0x6c) | 0)) | 0; // 6e1c4f: lea eax, [esp + 0x6c]
        R.push((R.eax >>> 0)); // 6e1c53: push eax
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6e1c54: call 0x6e2000
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1c59: mov bl, byte ptr [esp + 0x4c]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e1c5d: add esp, 0x3c
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e1c60: test bl, bl
        if (R.cLE) { pc = 0x6e1cc1; continue; } // 6e1c62: jle 0x6e1cc1
        pc = 0x6e1c64; continue;
      case 0x6e1c64:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1c64: movsx ecx, bl
        R.edi = (((R.esp + 0x34) | 0)) | 0; // 6e1c67: lea edi, [esp + 0x34]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6e1c6b: mov dword ptr [esp + 0x10], ecx
        pc = 0x6e1c6f; continue;
      case 0x6e1c6f:
        R.ecx = (R.m.u32(((R.ebp + 0x23) | 0) >>> 0)) | 0; // 6e1c6f: mov ecx, dword ptr [ebp + 0x23]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6e1c72: mov edx, dword ptr [edi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1c74: xor al, al
        pc = 0x6e1c76; continue;
      case 0x6e1c76:
        R.sub(R.m.u32(((R.ecx + 0x69) | 0) >>> 0), (R.edx >>> 0), 32); // 6e1c76: cmp dword ptr [ecx + 0x69], edx
        if (R.zf) { pc = 0x6e1c89; continue; } // 6e1c79: je 0x6e1c89
        pc = 0x6e1c7b; continue;
      case 0x6e1c7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1c7b: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x1be, 32)) | 0; // 6e1c7d: add ecx, 0x1be
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6e1c83: cmp al, 0x14
        if (R.cL) { pc = 0x6e1c76; continue; } // 6e1c85: jl 0x6e1c76
        pc = 0x6e1c87; continue;
      case 0x6e1c87:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e1c87: xor ecx, ecx
        pc = 0x6e1c89; continue;
      case 0x6e1c89:
        R.esi = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6e1c89: mov esi, dword ptr [ecx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1c8c: xor al, al
        pc = 0x6e1c8e; continue;
      case 0x6e1c8e:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1c8e: movsx edx, al
        R.sub(R.m.u32(((R.esp + R.edx * 4 + 0x90) | 0) >>> 0), (R.esi >>> 0), 32); // 6e1c91: cmp dword ptr [esp + edx*4 + 0x90], esi
        if (R.zf) { pc = 0x6e1ca2; continue; } // 6e1c98: je 0x6e1ca2
        pc = 0x6e1c9a; continue;
      case 0x6e1c9a:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1c9a: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6e1c9c: cmp al, bl
        if (R.cL) { pc = 0x6e1c8e; continue; } // 6e1c9e: jl 0x6e1c8e
        pc = 0x6e1ca0; continue;
      case 0x6e1ca0:
        pc = 0x6e1cb3; continue; // 6e1ca0: jmp 0x6e1cb3
      case 0x6e1ca2:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1ca2: movsx eax, al
        R.push(0x0); // 6e1ca5: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1ca7: mov dl, byte ptr [esp + eax + 0x20]
        R.m.w8(((R.ecx + 0x19) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e1cab: mov byte ptr [ecx + 0x19], dl
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6e1cae: call 0x6eecb0
        pc = 0x6e1cb3; continue;
      case 0x6e1cb3:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6e1cb3: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 6e1cb7: add edi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e1cba: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6e1cbb: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x6e1c6f; continue; } // 6e1cbf: jne 0x6e1c6f
        pc = 0x6e1cc1; continue;
      case 0x6e1cc1:
        R.edi = (R.pop()) | 0; // 6e1cc1: pop edi
        R.esi = (R.pop()) | 0; // 6e1cc2: pop esi
        R.ebp = (R.pop()) | 0; // 6e1cc3: pop ebp
        R.ebx = (R.pop()) | 0; // 6e1cc4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x104, 32)) | 0; // 6e1cc5: add esp, 0x104
        return R.ret(0); // 6e1ccb: ret 
      default: throw new Error(`f_6e1aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
