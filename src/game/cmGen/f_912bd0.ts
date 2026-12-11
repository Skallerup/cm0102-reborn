// 0x912bd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 912db0=1tc, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_912bd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x912bd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x912bd0:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 912bd0: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 912bd6: push ebx
        R.push((R.ebp >>> 0)); // 912bd7: push ebp
        R.push((R.esi >>> 0)); // 912bd8: push esi
        R.push((R.edi >>> 0)); // 912bd9: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 912bda: mov esi, ecx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 912bdc: mov byte ptr [esp + 0x20], 0
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x0); // 912be1: mov byte ptr [esp + 0x21], 0
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x0); // 912be6: mov byte ptr [esp + 0x22], 0
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x0); // 912beb: mov byte ptr [esp + 0x23], 0
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 912bf0: mov byte ptr [esp + 0x24], 0
        R.m.w8(((R.esp + 0x25) | 0) >>> 0, 0x0); // 912bf5: mov byte ptr [esp + 0x25], 0
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, 0x0); // 912bfa: mov byte ptr [esp + 0x26], 0
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 912bff: mov byte ptr [esp + 0x27], 0
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x0); // 912c04: mov byte ptr [esp + 0x28], 0
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0x0); // 912c09: mov byte ptr [esp + 0x29], 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 912c0e: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 912c13: mov byte ptr [esp + 0x15], 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x2); // 912c18: mov byte ptr [esp + 0x16], 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x3); // 912c1d: mov byte ptr [esp + 0x17], 3
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 912c22: mov byte ptr [esp + 0x18], 4
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x5); // 912c27: mov byte ptr [esp + 0x19], 5
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x6); // 912c2c: mov byte ptr [esp + 0x1a], 6
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x7); // 912c31: mov byte ptr [esp + 0x1b], 7
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x8); // 912c36: mov byte ptr [esp + 0x1c], 8
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x9); // 912c3b: mov byte ptr [esp + 0x1d], 9
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x0); // 912c40: mov byte ptr [esp + 0x11], 0
        R.edi = (0x14) | 0; // 912c45: mov edi, 0x14
        pc = 0x912c4a; continue;
      case 0x912c4a:
        R.push(0xa); // 912c4a: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 912c4c: call 0x90cfc0
        R.push(0xa); // 912c51: push 0xa
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 912c53: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 912c55: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912c5a: movsx eax, al
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912c5d: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912c60: mov bl, byte ptr [esp + eax + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912c64: mov dl, byte ptr [esp + ecx + 0x1c]
        R.eax = (((R.esp + R.eax + 0x1c) | 0)) | 0; // 912c68: lea eax, [esp + eax + 0x1c]
        R.ecx = (((R.esp + R.ecx + 0x1c) | 0)) | 0; // 912c6c: lea ecx, [esp + ecx + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 912c70: add esp, 8
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 912c73: dec edi
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912c74: mov byte ptr [ecx], bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 912c76: mov byte ptr [eax], dl
        if (!R.zf) { pc = 0x912c4a; continue; } // 912c78: jne 0x912c4a
        pc = 0x912c7a; continue;
      case 0x912c7a:
        R.push(0xa0); // 912c7a: push 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 912c7f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 912c84: add esp, 4
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.eax >>> 0)); // 912c87: mov dword ptr [esi + 0xf7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 912c8d: test eax, eax
        if (!R.zf) { pc = 0x912cfd; continue; } // 912c8f: jne 0x912cfd
        pc = 0x912c91; continue;
      case 0x912c91:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 912c91: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 912c95: lea edx, [esp + 0x130]
        R.push((R.ecx >>> 0)); // 912c9c: push ecx
        R.push((R.edx >>> 0)); // 912c9d: push edx
        R.push((R.eax >>> 0)); // 912c9e: push eax
        R.push((R.eax >>> 0)); // 912c9f: push eax
        R.push(0xad4680); // 912ca0: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 912ca5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 912caa: add esp, 0x14
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 912cad: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 912cb1: lea ecx, [esp + 0x130]
        R.push(0x340); // 912cb8: push 0x340
        R.push((R.eax >>> 0)); // 912cbd: push eax
        R.push((R.ecx >>> 0)); // 912cbe: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 912cbf: call 0x90d130
        R.push((R.eax >>> 0)); // 912cc4: push eax
        R.push(0x9870e8); // 912cc5: push 0x9870e8
        R.push(0xae24d0); // 912cca: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 912ccf: call 0x944c9f
        R.push(0x0); // 912cd4: push 0
        R.push(0xae24d0); // 912cd6: push 0xae24d0
        R.push(0x9870e0); // 912cdb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 912ce0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 912ce5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 912ce8: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 912cf2: pop edi
        R.esi = (R.pop()) | 0; // 912cf3: pop esi
        R.ebp = (R.pop()) | 0; // 912cf4: pop ebp
        R.ebx = (R.pop()) | 0; // 912cf5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 912cf6: add esp, 0x220
        return R.ret(0); // 912cfc: ret 
      case 0x912cfd:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 912cfd: mov byte ptr [esp + 0x12], 0
        pc = 0x912d02; continue;
      case 0x912d02:
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 912d02: movsx edx, byte ptr [esp + 0x11]
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0xf3) | 0) >>> 0), 32); // 912d07: cmp edx, dword ptr [esi + 0xf3]
        if (!R.cL) { pc = 0x912da1; continue; } // 912d0d: jge 0x912da1
        pc = 0x912d13; continue;
      case 0x912d13:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 912d13: xor cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 912d15: mov byte ptr [esp + 0x13], cl
        pc = 0x912d19; continue;
      case 0x912d19:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 912d19: movsx eax, byte ptr [esp + 0x11]
        R.edx = (R.m.u32(((R.esi + 0xf3) | 0) >>> 0)) | 0; // 912d1e: mov edx, dword ptr [esi + 0xf3]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 912d24: mov dword ptr [esp + 0x2c], eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 912d28: cmp eax, edx
        if (!R.cL) { pc = 0x912d8f; continue; } // 912d2a: jge 0x912d8f
        pc = 0x912d2c; continue;
      case 0x912d2c:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912d2c: movsx eax, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912d2f: mov al, byte ptr [esp + eax + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 912d33: cmp al, 0xa
        if (!R.cL) { pc = 0x912d80; continue; } // 912d35: jge 0x912d80
        pc = 0x912d37; continue;
      case 0x912d37:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912d37: movsx edi, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912d3a: mov bl, byte ptr [esp + edi + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 912d3e: dec al
        R.ebp = (((R.esp + R.edi + 0x20) | 0)) | 0; // 912d40: lea ebp, [esp + edi + 0x20]
        R.push((R.eax >>> 0)); // 912d44: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 912d45: mov ecx, esi
        R.call(0x912db0, { n: 1, thisEcx: true, calleeClean: true }); // 912d47: call 0x912db0
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 912d4c: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 912d50: cmp cx, ax
        if (!R.cL) { pc = 0x912d80; continue; } // 912d53: jge 0x912d80
        pc = 0x912d55; continue;
      case 0x912d55:
        R.edx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 912d55: mov edx, dword ptr [esi + 0xef]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 912d5b: movsx eax, bl
        R.ecx = (((R.eax + R.edi * 4) | 0)) | 0; // 912d5e: lea ecx, [eax + edi*4]
        R.edi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 912d61: mov edi, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 912d65: mov eax, dword ptr [esi + 0xf7]
        R.edx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 912d6b: mov edx, dword ptr [edx + edi*4]
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.edx >>> 0)); // 912d6e: mov dword ptr [eax + ecx*4], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912d71: mov cl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 912d75: inc cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 912d77: inc bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 912d79: mov byte ptr [esp + 0x11], cl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 912d7d: mov byte ptr [ebp], bl
        pc = 0x912d80; continue;
      case 0x912d80:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912d80: mov cl, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 912d84: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 912d86: cmp cl, 0xa
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 912d89: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x912d19; continue; } // 912d8d: jl 0x912d19
        pc = 0x912d8f; continue;
      case 0x912d8f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 912d8f: mov al, byte ptr [esp + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 912d93: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 912d95: cmp al, 4
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 912d97: mov byte ptr [esp + 0x12], al
        if (R.cL) { pc = 0x912d02; continue; } // 912d9b: jl 0x912d02
        pc = 0x912da1; continue;
      case 0x912da1:
        R.edi = (R.pop()) | 0; // 912da1: pop edi
        R.esi = (R.pop()) | 0; // 912da2: pop esi
        R.ebp = (R.pop()) | 0; // 912da3: pop ebp
        R.ebx = (R.pop()) | 0; // 912da4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 912da5: add esp, 0x220
        return R.ret(0); // 912dab: ret 
      default: throw new Error(`f_912bd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
