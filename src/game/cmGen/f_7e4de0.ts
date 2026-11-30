// 0x7e4de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785790=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7e4de0, 0x7e4df6, 0x7e4e26, 0x7e4e31, 0x7e4e5f, 0x7e4e99]);
const CH = new Uint8Array([0, 0, 0, 0, 1, 2]);
function f_7e4de0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7e4de0
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7e4de0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7e4de6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7e4de7: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 7e4dee: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7e4def: xor esi, esi
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7e4df1: cmp ebx, esi
        R.push((R.edi >>> 0)); // 7e4df3: push edi
        if (!R.zf) { pc = 2; continue; } // 7e4df4: jne 0x7e4e26
        pc = 1; continue;
      case 1: // 7e4df6
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7e4df6: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e4dfa: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7e4e01: push eax
        R.push((R.ecx >>> 0)); // 7e4e02: push ecx
        R.push((R.esi >>> 0)); // 7e4e03: push esi
        R.push((R.esi >>> 0)); // 7e4e04: push esi
        R.push(0xa7a088); // 7e4e05: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4e0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4e0f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e4e12: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e4e16: lea eax, [esp + 0x10c]
        R.push(0x160); // 7e4e1d: push 0x160
        R.push((R.edx >>> 0)); // 7e4e22: push edx
        R.push((R.eax >>> 0)); // 7e4e23: push eax
        pc = 4; continue; // 7e4e24: jmp 0x7e4e5f
      case 2: // 7e4e26
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 7e4e26: mov edi, dword ptr [esp + 0x214]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7e4e2d: cmp edi, esi
        if (!R.zf) { pc = 5; continue; } // 7e4e2f: jne 0x7e4e99
        pc = 3; continue;
      case 3: // 7e4e31
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7e4e31: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7e4e38: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7e4e3c: push ecx
        R.push((R.edx >>> 0)); // 7e4e3d: push edx
        R.push((R.esi >>> 0)); // 7e4e3e: push esi
        R.push((R.esi >>> 0)); // 7e4e3f: push esi
        R.push(0xa7a088); // 7e4e40: push 0xa7a088
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e4e45: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e4e4a: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7e4e4d: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e4e54: lea ecx, [esp + 0xc]
        R.push(0x168); // 7e4e58: push 0x168
        R.push((R.eax >>> 0)); // 7e4e5d: push eax
        R.push((R.ecx >>> 0)); // 7e4e5e: push ecx
        pc = 4; continue;
      default: return pc;
    }
  }
}
function f_7e4de0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 4: // 7e4e5f
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e4e5f: call 0x90d130
        R.push((R.eax >>> 0)); // 7e4e64: push eax
        R.push(0x9870e8); // 7e4e65: push 0x9870e8
        R.push(0xae24d0); // 7e4e6a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e4e6f: call 0x944c9f
        R.push((R.esi >>> 0)); // 7e4e74: push esi
        R.push(0xae24d0); // 7e4e75: push 0xae24d0
        R.push(0x9870e0); // 7e4e7a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e4e7f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e4e84: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7e4e87: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e4e8d: xor eax, eax
        R.edi = (R.pop()) | 0; // 7e4e8f: pop edi
        R.esi = (R.pop()) | 0; // 7e4e90: pop esi
        R.ebx = (R.pop()) | 0; // 7e4e91: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4e92: add esp, 0x200
        R.rv = R.ret(0); return -1; // 7e4e98: ret 
      default: return pc;
    }
  }
}
function f_7e4de0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 5: // 7e4e99
        R.esi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7e4e99: mov esi, dword ptr [esp + 0x218]
        R.push((R.ebp >>> 0)); // 7e4ea0: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e4ea1: mov bp, word ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4ea4: mov al, byte ptr [esi]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e4ea6: movsx ecx, bp
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4ea9: mov dl, al
        R.push((R.ecx >>> 0)); // 7e4eab: push ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4eac: inc dl
        R.push((R.eax >>> 0)); // 7e4eae: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4eaf: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e4eb1: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4eb3: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e4eb8: mov ax, word ptr [ebx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4ebc: mov cl, byte ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 7e4ebe: and eax, 0xffff
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4ec3: mov dl, cl
        R.push((R.eax >>> 0)); // 7e4ec5: push eax
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4ec6: inc dl
        R.push((R.ecx >>> 0)); // 7e4ec8: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4ec9: mov ecx, edi
        R.m.w8(((R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7e4ecb: mov byte ptr [esi], dl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4ecd: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4ed2: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4ed4: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4ed6: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4ed8: mov byte ptr [esi], cl
        R.edx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 7e4eda: mov edx, dword ptr [ebx + 8]
        R.push((R.edx >>> 0)); // 7e4edd: push edx
        R.push((R.eax >>> 0)); // 7e4ede: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4edf: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4ee1: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4ee6: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4ee8: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4eea: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4eec: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4eee: mov ecx, edi
        R.edx = (((R.m.u16(((R.ebx + 0xc) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e4ef0: movsx edx, word ptr [ebx + 0xc]
        R.push((R.edx >>> 0)); // 7e4ef4: push edx
        R.push((R.eax >>> 0)); // 7e4ef5: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4ef6: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4efb: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4efd: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4eff: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f01: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f03: mov ecx, edi
        R.edx = (((R.m.u16(((R.ebx + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e4f05: movsx edx, word ptr [ebx + 0xe]
        R.push((R.edx >>> 0)); // 7e4f09: push edx
        R.push((R.eax >>> 0)); // 7e4f0a: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f0b: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f10: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f12: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f14: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f16: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f18: mov ecx, edi
        R.edx = (((R.m.u8(((R.ebx + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4f1a: movsx edx, byte ptr [ebx + 0x10]
        R.push((R.edx >>> 0)); // 7e4f1e: push edx
        R.push((R.eax >>> 0)); // 7e4f1f: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f20: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f25: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f27: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f29: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f2b: mov byte ptr [esi], cl
        R.edx = (R.m.u32(((R.ebx + 0x11) | 0) >>> 0)) | 0; // 7e4f2d: mov edx, dword ptr [ebx + 0x11]
        R.push((R.edx >>> 0)); // 7e4f30: push edx
        R.push((R.eax >>> 0)); // 7e4f31: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f32: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f34: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f39: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f3b: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f3d: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f3f: mov byte ptr [esi], cl
        R.edx = (R.m.u32(((R.ebx + 0x15) | 0) >>> 0)) | 0; // 7e4f41: mov edx, dword ptr [ebx + 0x15]
        R.push((R.edx >>> 0)); // 7e4f44: push edx
        R.push((R.eax >>> 0)); // 7e4f45: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f46: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f48: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f4d: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f4f: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f51: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f53: mov byte ptr [esi], cl
        R.edx = (((R.m.u8(((R.ebx + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4f55: movsx edx, byte ptr [ebx + 0x19]
        R.push((R.edx >>> 0)); // 7e4f59: push edx
        R.push((R.eax >>> 0)); // 7e4f5a: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f5b: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f5d: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f62: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f64: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f66: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f68: mov byte ptr [esi], cl
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f6a: mov ecx, edi
        R.edx = (((R.m.u8(((R.ebx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e4f6c: movsx edx, byte ptr [ebx + 0x1a]
        R.push((R.edx >>> 0)); // 7e4f70: push edx
        R.push((R.eax >>> 0)); // 7e4f71: push eax
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f72: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e4f77: mov al, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7e4f79: mov cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e4f7b: inc cl
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7e4f7d: mov byte ptr [esi], cl
        R.edx = (R.m.u32(((R.ebx + 0x1b) | 0) >>> 0)) | 0; // 7e4f7f: mov edx, dword ptr [ebx + 0x1b]
        R.push((R.edx >>> 0)); // 7e4f82: push edx
        R.push((R.eax >>> 0)); // 7e4f83: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 7e4f84: mov ecx, edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 7e4f86: call 0x785790
        R.ebp = (R.pop()) | 0; // 7e4f8b: pop ebp
        R.edi = (R.pop()) | 0; // 7e4f8c: pop edi
        R.esi = (R.pop()) | 0; // 7e4f8d: pop esi
        R.eax = (0x1) | 0; // 7e4f8e: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7e4f93: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7e4f94: add esp, 0x200
        R.rv = R.ret(0); return -1; // 7e4f9a: ret 
      default: return pc;
    }
  }
}
export function f_7e4de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 6) throw new Error(`f_7e4de0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7e4de0_0(R, pc); break;
      case 1: np = f_7e4de0_1(R, pc); break;
      case 2: np = f_7e4de0_2(R, pc); break;
      default: throw new Error(`f_7e4de0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7e4de0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7e4de0.shared = true;
