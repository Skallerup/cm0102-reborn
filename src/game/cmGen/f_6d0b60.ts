// 0x6d0b60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5fd210=1c, 5fd480=1c, 6bbb60=1tc, 6bbf60=0t, 6cdd50=2tc, 6ce110=1tc, 6d6f70=7tc, 6e1090=1tc, 6e1a40=0t, 6e1aa0=0t, 714d30=0t, 897590=3tc, 897760=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d0b60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d0b60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d0b60:
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 6d0b60: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 6d0b63: push ebx
        R.push((R.ebp >>> 0)); // 6d0b64: push ebp
        R.push((R.esi >>> 0)); // 6d0b65: push esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d0b66: xor al, al
        R.push((R.edi >>> 0)); // 6d0b68: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6d0b69: mov edi, ecx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0b6b: mov byte ptr [esp + 0x10], al
        pc = 0x6d0b6f; continue;
      case 0x6d0b6f:
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0b6f: movsx ebp, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d0b72: xor bl, bl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x14); // 6d0b74: mov dword ptr [esp + 0x14], 0x14
        R.eax = (((R.ebp * 8) | 0)) | 0; // 6d0b7c: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d0b83: sub eax, ebp
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6d0b85: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 6d0b88: sub eax, ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6d0b8a: lea eax, [eax + eax*4]
        R.esi = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6d0b8d: lea esi, [edi + eax*8 + 0x4796]
        pc = 0x6d0b94; continue;
      case 0x6d0b94:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0b94: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0b97: test al, al
        if (!R.cL) { pc = 0x6d0ba3; continue; } // 6d0b99: jge 0x6d0ba3
        pc = 0x6d0b9b; continue;
      case 0x6d0b9b:
        R.sub(((R.eax >>> 0) & 0xff), 0xfd, 8); // 6d0b9b: cmp al, 0xfd
        if (!R.zf) { pc = 0x6d0d78; continue; } // 6d0b9d: jne 0x6d0d78
        pc = 0x6d0ba3; continue;
      case 0x6d0ba3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0ba3: mov cl, byte ptr [esi + 0x1d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0ba6: test cl, cl
        if (R.zf) { pc = 0x6d0d78; continue; } // 6d0ba8: je 0x6d0d78
        pc = 0x6d0bae; continue;
      case 0x6d0bae:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0bae: mov cl, byte ptr [esi + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d0bb1: inc bl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0bb3: test cl, cl
        if (R.zf) { pc = 0x6d0cec; continue; } // 6d0bb5: je 0x6d0cec
        pc = 0x6d0bbb; continue;
      case 0x6d0bbb:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0bbb: test al, al
        if (R.cL) { pc = 0x6d0c21; continue; } // 6d0bbd: jl 0x6d0c21
        pc = 0x6d0bbf; continue;
      case 0x6d0bbf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0bbf: mov cl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d0bc2: mov byte ptr [esp + 0x1c], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0bc6: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d0bc8: call 0x714d30
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6d0bcd: mov ecx, dword ptr [edi + 0x8f7a]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0bd3: mov byte ptr [esp + 0x18], al
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d0bd7: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6d0bdb: mov eax, dword ptr [esp + 0x1c]
        R.push(0x0); // 6d0bdf: push 0
        R.push(0xffffffff); // 6d0be1: push -1
        R.push(0xffffffff); // 6d0be3: push -1
        R.push((R.edx >>> 0)); // 6d0be5: push edx
        R.push((R.eax >>> 0)); // 6d0be6: push eax
        R.push((R.edi >>> 0)); // 6d0be7: push edi
        R.push(0x1f56); // 6d0be8: push 0x1f56
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d0bed: call 0x6d6f70
        R.ecx = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6d0bf2: lea ecx, [ebp + ebp*2]
        R.edx = (((R.ebp + R.ecx * 4) | 0)) | 0; // 6d0bf6: lea edx, [ebp + ecx*4]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0bfa: mov ecx, edi
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6d0bfc: shl edx, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0x9049) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0bff: mov al, byte ptr [edx + edi + 0x9049]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0c06: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0c08: setne al
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 6d0c0b: add eax, -2
        R.push((R.eax >>> 0)); // 6d0c0e: push eax
        R.push((R.esi >>> 0)); // 6d0c0f: push esi
        R.call(0x6cdd50, { n: 2, thisEcx: true, calleeClean: true }); // 6d0c10: call 0x6cdd50
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0c15: mov cl, byte ptr [esi + 0x19]
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d0c18: mov byte ptr [esi + 0x1a], cl
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0xfe); // 6d0c1b: mov byte ptr [esi + 0x19], 0xfe
        pc = 0x6d0c5e; continue; // 6d0c1f: jmp 0x6d0c5e
      case 0x6d0c21:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0c21: mov dl, byte ptr [esi + 0x2e]
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0c24: mov ecx, esi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d0c26: mov byte ptr [esp + 0x24], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d0c2a: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6d0c2f: mov ecx, dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0c33: mov byte ptr [esp + 0x20], al
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6d0c37: mov eax, dword ptr [esp + 0x20]
        R.push(0x0); // 6d0c3b: push 0
        R.push(0xffffffff); // 6d0c3d: push -1
        R.push(0xffffffff); // 6d0c3f: push -1
        R.push((R.eax >>> 0)); // 6d0c41: push eax
        R.push((R.ecx >>> 0)); // 6d0c42: push ecx
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6d0c43: mov ecx, dword ptr [edi + 0x8f7a]
        R.push((R.edi >>> 0)); // 6d0c49: push edi
        R.push(0x1f57); // 6d0c4a: push 0x1f57
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d0c4f: call 0x6d6f70
        R.push(0x0); // 6d0c54: push 0
        R.push((R.esi >>> 0)); // 6d0c56: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0c57: mov ecx, edi
        R.call(0x6cdd50, { n: 2, thisEcx: true, calleeClean: true }); // 6d0c59: call 0x6cdd50
        pc = 0x6d0c5e; continue;
      case 0x6d0c5e:
        R.ecx = (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d0c5e: movsx ecx, word ptr [edi + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6d0c65: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6d0c6a: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6d0c6c: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6d0c6e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6d0c70: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d0c73: add edx, eax
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d0c75: mov byte ptr [esi + 0x22], dl
        R.eax = (((R.m.u16(((R.edi + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6d0c78: movsx eax, word ptr [edi + 0x8ed4]
        R.sub((R.eax >>> 0), 0x483, 32); // 6d0c7f: cmp eax, 0x483
        if (!R.cLE) { pc = 0x6d0cd3; continue; } // 6d0c84: jg 0x6d0cd3
        pc = 0x6d0c86; continue;
      case 0x6d0c86:
        if (R.zf) { pc = 0x6d0cc1; continue; } // 6d0c86: je 0x6d0cc1
        pc = 0x6d0c88; continue;
      case 0x6d0c88:
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6d0c88: cmp eax, 0x1ef
        if (R.zf) { pc = 0x6d0caf; continue; } // 6d0c8d: je 0x6d0caf
        pc = 0x6d0c8f; continue;
      case 0x6d0c8f:
        R.sub((R.eax >>> 0), 0x3de, 32); // 6d0c8f: cmp eax, 0x3de
        if (!R.zf) { pc = 0x6d0d34; continue; } // 6d0c94: jne 0x6d0d34
        pc = 0x6d0c9a; continue;
      case 0x6d0c9a:
        R.sub(((R.edx >>> 0) & 0xff), 0x5a, 8); // 6d0c9a: cmp dl, 0x5a
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0c9d: movsx eax, dl
        if (R.cL) { pc = 0x6d0ca7; continue; } // 6d0ca0: jl 0x6d0ca7
        pc = 0x6d0ca2; continue;
      case 0x6d0ca2:
        R.eax = (0x5a) | 0; // 6d0ca2: mov eax, 0x5a
        pc = 0x6d0ca7; continue;
      case 0x6d0ca7:
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0ca7: mov byte ptr [esi + 0x22], al
        pc = 0x6d0d34; continue; // 6d0caa: jmp 0x6d0d34
      case 0x6d0caf:
        R.sub(((R.edx >>> 0) & 0xff), 0x2d, 8); // 6d0caf: cmp dl, 0x2d
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0cb2: movsx eax, dl
        if (R.cL) { pc = 0x6d0cbc; continue; } // 6d0cb5: jl 0x6d0cbc
        pc = 0x6d0cb7; continue;
      case 0x6d0cb7:
        R.eax = (0x2d) | 0; // 6d0cb7: mov eax, 0x2d
        pc = 0x6d0cbc; continue;
      case 0x6d0cbc:
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0cbc: mov byte ptr [esi + 0x22], al
        pc = 0x6d0d34; continue; // 6d0cbf: jmp 0x6d0d34
      case 0x6d0cc1:
        R.sub(((R.edx >>> 0) & 0xff), 0x69, 8); // 6d0cc1: cmp dl, 0x69
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0cc4: movsx eax, dl
        if (R.cL) { pc = 0x6d0cce; continue; } // 6d0cc7: jl 0x6d0cce
        pc = 0x6d0cc9; continue;
      case 0x6d0cc9:
        R.eax = (0x69) | 0; // 6d0cc9: mov eax, 0x69
        pc = 0x6d0cce; continue;
      case 0x6d0cce:
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0cce: mov byte ptr [esi + 0x22], al
        pc = 0x6d0d34; continue; // 6d0cd1: jmp 0x6d0d34
      case 0x6d0cd3:
        R.sub((R.eax >>> 0), 0x528, 32); // 6d0cd3: cmp eax, 0x528
        if (!R.zf) { pc = 0x6d0d34; continue; } // 6d0cd8: jne 0x6d0d34
        pc = 0x6d0cda; continue;
      case 0x6d0cda:
        R.sub(((R.edx >>> 0) & 0xff), 0x78, 8); // 6d0cda: cmp dl, 0x78
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0cdd: movsx eax, dl
        if (R.cL) { pc = 0x6d0ce7; continue; } // 6d0ce0: jl 0x6d0ce7
        pc = 0x6d0ce2; continue;
      case 0x6d0ce2:
        R.eax = (0x78) | 0; // 6d0ce2: mov eax, 0x78
        pc = 0x6d0ce7; continue;
      case 0x6d0ce7:
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0ce7: mov byte ptr [esi + 0x22], al
        pc = 0x6d0d34; continue; // 6d0cea: jmp 0x6d0d34
      case 0x6d0cec:
        R.push(0x4); // 6d0cec: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d0cee: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d0cf3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0cf6: test eax, eax
        if (R.zf) { pc = 0x6d0d01; continue; } // 6d0cf8: je 0x6d0d01
        pc = 0x6d0cfa; continue;
      case 0x6d0cfa:
        R.eax = (R.m.u32(((R.esi + 0x55) | 0) >>> 0)) | 0; // 6d0cfa: mov eax, dword ptr [esi + 0x55]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0cfd: test eax, eax
        if (R.zf) { pc = 0x6d0d34; continue; } // 6d0cff: je 0x6d0d34
        pc = 0x6d0d01; continue;
      case 0x6d0d01:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0d01: mov cl, byte ptr [esi + 0x2e]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d0d04: mov byte ptr [esp + 0x2c], cl
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0d08: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d0d0a: call 0x714d30
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6d0d0f: mov ecx, dword ptr [edi + 0x8f7a]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0d15: mov byte ptr [esp + 0x28], al
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6d0d19: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6d0d1d: mov eax, dword ptr [esp + 0x2c]
        R.push(0x0); // 6d0d21: push 0
        R.push(0xffffffff); // 6d0d23: push -1
        R.push(0xffffffff); // 6d0d25: push -1
        R.push((R.edx >>> 0)); // 6d0d27: push edx
        R.push((R.eax >>> 0)); // 6d0d28: push eax
        R.push((R.edi >>> 0)); // 6d0d29: push edi
        R.push(0x1f58); // 6d0d2a: push 0x1f58
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d0d2f: call 0x6d6f70
        pc = 0x6d0d34; continue;
      case 0x6d0d34:
        R.ecx = (R.m.u32(((R.esi + 0x55) | 0) >>> 0)) | 0; // 6d0d34: mov ecx, dword ptr [esi + 0x55]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6d0d37: test ecx, ecx
        if (R.zf) { pc = 0x6d0d74; continue; } // 6d0d39: je 0x6d0d74
        pc = 0x6d0d3b; continue;
      case 0x6d0d3b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0d3b: mov dl, byte ptr [ecx + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0d3e: mov al, byte ptr [esi + 0x2e]
        R.push(0x0); // 6d0d41: push 0
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d0d43: mov byte ptr [esp + 0x34], dl
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0d47: mov byte ptr [esp + 0x38], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d0d4b: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6d0d50: mov ecx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 6d0d54: push eax
        R.push((R.ecx >>> 0)); // 6d0d55: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 6d0d56: mov ecx, esi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6d0d58: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6d0d5d: mov edx, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.edi + 0x8f7a) | 0) >>> 0)) | 0; // 6d0d61: mov ecx, dword ptr [edi + 0x8f7a]
        R.push((R.eax >>> 0)); // 6d0d67: push eax
        R.push((R.edx >>> 0)); // 6d0d68: push edx
        R.push((R.edi >>> 0)); // 6d0d69: push edi
        R.push(0x20f6); // 6d0d6a: push 0x20f6
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6d0d6f: call 0x6d6f70
        pc = 0x6d0d74; continue;
      case 0x6d0d74:
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 6d0d74: mov byte ptr [esi + 0x1d], 0
        pc = 0x6d0d78; continue;
      case 0x6d0d78:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d0d78: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6d0d7c: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6d0d82: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6d0d83: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6d0b94; continue; } // 6d0d87: jne 0x6d0b94
        pc = 0x6d0d8d; continue;
      case 0x6d0d8d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6d0d8d: test bl, bl
        if (R.zf) { pc = 0x6d0f59; continue; } // 6d0d8f: je 0x6d0f59
        pc = 0x6d0d95; continue;
      case 0x6d0d95:
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 6d0d95: lea eax, [ebp + ebp*2]
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 6d0d99: lea ecx, [ebp + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6d0d9d: shl ecx, 4
        R.eax = (R.m.u32(((R.ecx + R.edi + 0x904d) | 0) >>> 0)) | 0; // 6d0da0: mov eax, dword ptr [ecx + edi + 0x904d]
        R.esi = (((R.ecx + R.edi) | 0)) | 0; // 6d0da7: lea esi, [ecx + edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0daa: test eax, eax
        if (R.zf) { pc = 0x6d0e2d; continue; } // 6d0dac: je 0x6d0e2d
        pc = 0x6d0dae; continue;
      case 0x6d0dae:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6d0dae: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6d0db4: mov ecx, dword ptr [eax]
        R.ebx = (((R.edx + -0x10) | 0)) | 0; // 6d0db6: lea ebx, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 6d0db9: cmp ecx, ebx
        if (R.cL) { pc = 0x6d0e2d; continue; } // 6d0dbb: jl 0x6d0e2d
        pc = 0x6d0dbd; continue;
      case 0x6d0dbd:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6d0dbd: cmp ecx, edx
        if (!R.cL) { pc = 0x6d0e2d; continue; } // 6d0dbf: jge 0x6d0e2d
        pc = 0x6d0dc1; continue;
      case 0x6d0dc1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0dc1: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0dc4: test cl, cl
        if (R.zf) { pc = 0x6d0e2d; continue; } // 6d0dc6: je 0x6d0e2d
        pc = 0x6d0dc8; continue;
      case 0x6d0dc8:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6d0dc8: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6d0dce: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6d0dcf: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0dd4: test eax, eax
        if (!R.zf) { pc = 0x6d0e2d; continue; } // 6d0dd6: jne 0x6d0e2d
        pc = 0x6d0dd8; continue;
      case 0x6d0dd8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0dd8: mov al, byte ptr [esi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0dde: test al, al
        if (R.zf) { pc = 0x6d0f59; continue; } // 6d0de0: je 0x6d0f59
        pc = 0x6d0de6; continue;
      case 0x6d0de6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0de6: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0dea: test al, al
        if (!R.zf) { pc = 0x6d0df9; continue; } // 6d0dec: jne 0x6d0df9
        pc = 0x6d0dee; continue;
      case 0x6d0dee:
        R.edx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6d0dee: mov edx, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 6d0df4: mov eax, dword ptr [edx + 0x1c]
        pc = 0x6d0e02; continue; // 6d0df7: jmp 0x6d0e02
      case 0x6d0df9:
        R.eax = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6d0df9: mov eax, dword ptr [edi + 0x4792]
        R.eax = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 6d0dff: mov eax, dword ptr [eax + 0x20]
        pc = 0x6d0e02; continue;
      case 0x6d0e02:
        R.push((R.eax >>> 0)); // 6d0e02: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6d0e03: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d0e08: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0e0b: test eax, eax
        if (!R.zf) { pc = 0x6d0f59; continue; } // 6d0e0d: jne 0x6d0f59
        pc = 0x6d0e13; continue;
      case 0x6d0e13:
        R.eax = (R.m.u32(((R.esi + 0x904d) | 0) >>> 0)) | 0; // 6d0e13: mov eax, dword ptr [esi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6d0e19: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6d0e1f: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6d0e20: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d0e25: test eax, eax
        if (!R.zf) { pc = 0x6d0f59; continue; } // 6d0e27: jne 0x6d0f59
        pc = 0x6d0e2d; continue;
      case 0x6d0e2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x9049) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0e2d: mov al, byte ptr [esi + 0x9049]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0e33: test al, al
        if (R.zf) { pc = 0x6d0e58; continue; } // 6d0e35: je 0x6d0e58
        pc = 0x6d0e37; continue;
      case 0x6d0e37:
        R.push(0x0); // 6d0e37: push 0
        R.ecx = (((R.esi + 0x9032) | 0)) | 0; // 6d0e39: lea ecx, [esi + 0x9032]
        R.call(0x6e1090, { n: 1, thisEcx: true, calleeClean: true }); // 6d0e3f: call 0x6e1090
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0e44: mov cx, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.ebp * 2 + 0x8ecc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6d0e4b: mov word ptr [edi + ebp*2 + 0x8ecc], cx
        pc = 0x6d0f46; continue; // 6d0e53: jmp 0x6d0f46
      case 0x6d0e58:
        R.ebx = (((R.esi + 0x9032) | 0)) | 0; // 6d0e58: lea ebx, [esi + 0x9032]
        R.ecx = ((R.ebx >>> 0)) | 0; // 6d0e5e: mov ecx, ebx
        R.call(0x6e1aa0, { n: 0, thisEcx: true, calleeClean: false }); // 6d0e60: call 0x6e1aa0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0e65: mov al, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6d0e69: mov ecx, dword ptr [edi + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0e6f: test al, al
        if (R.zf) { pc = 0x6d0e82; continue; } // 6d0e71: je 0x6d0e82
        pc = 0x6d0e73; continue;
      case 0x6d0e73:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0e73: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d0e76: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d0e79: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d0e7b: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0e7d: sete al
        pc = 0x6d0e8f; continue; // 6d0e80: jmp 0x6d0e8f
      case 0x6d0e82:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0e82: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d0e85: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d0e88: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d0e8a: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0e8c: sete al
        pc = 0x6d0e8f; continue;
      case 0x6d0e8f:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0e8f: movsx edx, al
        R.push(0x0); // 6d0e92: push 0
        R.push((R.edx >>> 0)); // 6d0e94: push edx
        R.push((R.ecx >>> 0)); // 6d0e95: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6d0e96: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6d0e9c: call 0x897590
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0ea1: movsx eax, al
        R.ecx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 6d0ea4: lea ecx, [ebp + ebp*4]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 6d0ea8: lea eax, [eax + ecx*4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d0eab: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d0eb2: sub edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 6d0eb4: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d0eb7: sub edx, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.edx * 2 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0eb9: mov cl, byte ptr [edi + edx*2 + 0x47af]
        R.eax = (((R.edi + R.edx * 2 + 0x4796) | 0)) | 0; // 6d0ec0: lea eax, [edi + edx*2 + 0x4796]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d0ec7: test cl, cl
        if (!R.cL) { pc = 0x6d0f0d; continue; } // 6d0ec9: jge 0x6d0f0d
        pc = 0x6d0ecb; continue;
      case 0x6d0ecb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0ecb: mov al, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6d0ecf: mov ecx, dword ptr [edi + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0ed5: test al, al
        if (R.zf) { pc = 0x6d0ee8; continue; } // 6d0ed7: je 0x6d0ee8
        pc = 0x6d0ed9; continue;
      case 0x6d0ed9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0ed9: mov dl, byte ptr [ecx + 0x41]
        R.esi = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6d0edc: mov esi, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d0edf: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d0ee1: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0ee3: sete al
        pc = 0x6d0ef5; continue; // 6d0ee6: jmp 0x6d0ef5
      case 0x6d0ee8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0ee8: mov dl, byte ptr [ecx + 0x40]
        R.esi = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6d0eeb: mov esi, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6d0eee: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6d0ef0: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6d0ef2: sete al
        pc = 0x6d0ef5; continue;
      case 0x6d0ef5:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d0ef5: movsx eax, al
        R.push((R.eax >>> 0)); // 6d0ef8: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 6d0ef9: mov ecx, ebx
        R.call(0x6e1a40, { n: 0, thisEcx: true, calleeClean: false }); // 6d0efb: call 0x6e1a40
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6d0f00: mov ecx, dword ptr [0xde1d08]
        R.push((R.eax >>> 0)); // 6d0f06: push eax
        R.push((R.esi >>> 0)); // 6d0f07: push esi
        R.call(0x897760, { n: 3, thisEcx: true, calleeClean: true }); // 6d0f08: call 0x897760
        pc = 0x6d0f0d; continue;
      case 0x6d0f0d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0f0d: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d0f11: test al, al
        if (!R.zf) { pc = 0x6d0f21; continue; } // 6d0f13: jne 0x6d0f21
        pc = 0x6d0f15; continue;
      case 0x6d0f15:
        R.m.w32(((R.edi + 0xf59e) | 0) >>> 0, 0x0); // 6d0f15: mov dword ptr [edi + 0xf59e], 0
        pc = 0x6d0f2b; continue; // 6d0f1f: jmp 0x6d0f2b
      case 0x6d0f21:
        R.m.w32(((R.edi + 0xf5a2) | 0) >>> 0, 0x0); // 6d0f21: mov dword ptr [edi + 0xf5a2], 0
        pc = 0x6d0f2b; continue;
      case 0x6d0f2b:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d0f2b: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6d0f2f: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0f30: mov ecx, edi
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6d0f32: call 0x6ce110
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x8ed0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d0f37: mov dx, word ptr [edi + 0x8ed0]
        R.m.w16(((R.edi + R.ebp * 2 + 0x8ecc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6d0f3e: mov word ptr [edi + ebp*2 + 0x8ecc], dx
        pc = 0x6d0f46; continue;
      case 0x6d0f46:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d0f46: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0f4a: mov ecx, edi
        R.push((R.eax >>> 0)); // 6d0f4c: push eax
        R.call(0x6bbb60, { n: 1, thisEcx: true, calleeClean: true }); // 6d0f4d: call 0x6bbb60
        R.ecx = ((R.edi >>> 0)) | 0; // 6d0f52: mov ecx, edi
        R.call(0x6bbf60, { n: 0, thisEcx: true, calleeClean: false }); // 6d0f54: call 0x6bbf60
        pc = 0x6d0f59; continue;
      case 0x6d0f59:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d0f59: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6d0f5d: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6d0f5f: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d0f61: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6d0b6f; continue; } // 6d0f65: jl 0x6d0b6f
        pc = 0x6d0f6b; continue;
      case 0x6d0f6b:
        R.m.w8(((R.edi + 0x8eb5) | 0) >>> 0, 0x0); // 6d0f6b: mov byte ptr [edi + 0x8eb5], 0
        R.edi = (R.pop()) | 0; // 6d0f72: pop edi
        R.esi = (R.pop()) | 0; // 6d0f73: pop esi
        R.ebp = (R.pop()) | 0; // 6d0f74: pop ebp
        R.ebx = (R.pop()) | 0; // 6d0f75: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 6d0f76: add esp, 0x28
        return R.ret(0); // 6d0f79: ret 
      default: throw new Error(`f_6d0b60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
