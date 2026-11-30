// 0x4a2ec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4a2ec0, 0x4a2ecf, 0x4a2f04, 0x4a2f16, 0x4a2f1d, 0x4a2f34, 0x4a2f3f, 0x4a2f5a, 0x4a2f5e, 0x4a2f6b, 0x4a2f7d, 0x4a2f81, 0x4a2f8e, 0x4a2fa0, 0x4a2fa4, 0x4a2fb1, 0x4a2fc3, 0x4a2fd0, 0x4a2fdd, 0x4a2fea, 0x4a2ff7, 0x4a300e, 0x4a3025, 0x4a303c, 0x4a3053, 0x4a306a, 0x4a3081, 0x4a3098, 0x4a30af, 0x4a30c6, 0x4a30dd, 0x4a310d, 0x4a3140]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4]);
function f_4a2ec0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4a2ec0
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4a2ec0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 4a2ec4: sub esp, 0x204
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a2eca: test eax, eax
        R.push((R.esi >>> 0)); // 4a2ecc: push esi
        if (!R.zf) { pc = 2; continue; } // 4a2ecd: jne 0x4a2f04
        pc = 1; continue;
      case 1: // 4a2ecf
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4a2ecf: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4a2ed3: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 4a2eda: push eax
        R.push((R.ecx >>> 0)); // 4a2edb: push ecx
        R.push(0x0); // 4a2edc: push 0
        R.push(0x0); // 4a2ede: push 0
        R.push(0x99ca94); // 4a2ee0: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a2ee5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a2eea: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4a2eed: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 4a2ef1: lea eax, [esp + 0x108]
        R.push(0x901); // 4a2ef8: push 0x901
        R.push((R.edx >>> 0)); // 4a2efd: push edx
        R.push((R.eax >>> 0)); // 4a2efe: push eax
        pc = 31; continue; // 4a2eff: jmp 0x4a310d
      case 2: // 4a2f04
        R.ecx = (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a2f04: movsx ecx, byte ptr [esp + 0x210]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4a2f0c: dec ecx
        R.sub((R.ecx >>> 0), 0x12, 32); // 4a2f0d: cmp ecx, 0x12
        if (!R.cBE) { pc = 30; continue; } // 4a2f10: ja 0x4a30dd
        pc = 3; continue;
      case 3: // 4a2f16
        pc = [4, 5, 7, 10, 13, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29][R.ecx >>> 0] ?? -2; continue; // 4a2f16: jmp dword ptr [ecx*4 + 0x4a3150]
      case 4: // 4a2f1d
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a2f1d: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a2f1f: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2f20: mov cl, byte ptr [eax + 4]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a2f23: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a2f27: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2f2b: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2f31: ret 8
      case 5: // 4a2f34
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2f34: mov cl, byte ptr [eax + 5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 4a2f37: test cl, cl
        if (R.cBE) { pc = 32; continue; } // 4a2f39: jbe 0x4a3140
        pc = 6; continue;
      case 6: // 4a2f3f
        R.fpush(R.m.s32(((R.eax + 0x6) | 0) >>> 0)); // 4a2f3f: fild dword ptr [eax + 6]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 4a2f42: and ecx, 0xff
        R.esi = (R.pop()) | 0; // 4a2f48: pop esi
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a2f49: mov dword ptr [esp], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp) | 0) >>> 0); // 4a2f4d: fidiv dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2f51: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2f57: ret 8
      case 7: // 4a2f5a
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a2f5a: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a2f5c: xor ecx, ecx
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_4a2ec0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 4a2f5e
        R.esi = (((R.m.u8(((R.eax + R.ecx + 0xa) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a2f5e: movsx esi, byte ptr [eax + ecx + 0xa]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4a2f63: add edx, esi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a2f65: inc ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 4a2f66: cmp ecx, 5
        if (R.cL) { pc = 8; continue; } // 4a2f69: jl 0x4a2f5e
        pc = 9; continue;
      case 9: // 4a2f6b
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a2f6b: mov dword ptr [esp + 4], edx
        R.esi = (R.pop()) | 0; // 4a2f6f: pop esi
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a2f70: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2f74: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2f7a: ret 8
      case 10: // 4a2f7d
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a2f7d: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a2f7f: xor ecx, ecx
        pc = 11; continue;
      case 11: // 4a2f81
        R.esi = (((R.m.u8(((R.eax + R.ecx + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a2f81: movsx esi, byte ptr [eax + ecx + 0xf]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4a2f86: add edx, esi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a2f88: inc ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 4a2f89: cmp ecx, 5
        if (R.cL) { pc = 11; continue; } // 4a2f8c: jl 0x4a2f81
        pc = 12; continue;
      case 12: // 4a2f8e
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a2f8e: mov dword ptr [esp + 4], edx
        R.esi = (R.pop()) | 0; // 4a2f92: pop esi
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a2f93: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2f97: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2f9d: ret 8
      case 13: // 4a2fa0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a2fa0: xor edx, edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a2fa2: xor ecx, ecx
        pc = 14; continue;
      case 14: // 4a2fa4
        R.esi = (((R.m.u8(((R.eax + R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 4a2fa4: movsx esi, byte ptr [eax + ecx + 0x14]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4a2fa9: add edx, esi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a2fab: inc ecx
        R.sub((R.ecx >>> 0), 0x5, 32); // 4a2fac: cmp ecx, 5
        if (R.cL) { pc = 14; continue; } // 4a2faf: jl 0x4a2fa4
        pc = 15; continue;
      case 15: // 4a2fb1
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4a2fb1: mov dword ptr [esp + 4], edx
        R.esi = (R.pop()) | 0; // 4a2fb5: pop esi
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a2fb6: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2fba: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2fc0: ret 8
      case 16: // 4a2fc3
        R.fpush(R.m.s32(((R.eax + 0x19) | 0) >>> 0)); // 4a2fc3: fild dword ptr [eax + 0x19]
        R.esi = (R.pop()) | 0; // 4a2fc6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2fc7: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2fcd: ret 8
      case 17: // 4a2fd0
        R.fpush(R.m.s32(((R.eax + 0x2d) | 0) >>> 0)); // 4a2fd0: fild dword ptr [eax + 0x2d]
        R.esi = (R.pop()) | 0; // 4a2fd3: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2fd4: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2fda: ret 8
      default: return pc;
    }
  }
}
function f_4a2ec0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 18: // 4a2fdd
        R.fpush(R.m.s32(((R.eax + 0x41) | 0) >>> 0)); // 4a2fdd: fild dword ptr [eax + 0x41]
        R.esi = (R.pop()) | 0; // 4a2fe0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2fe1: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2fe7: ret 8
      case 19: // 4a2fea
        R.fpush(R.m.s32(((R.eax + 0x55) | 0) >>> 0)); // 4a2fea: fild dword ptr [eax + 0x55]
        R.esi = (R.pop()) | 0; // 4a2fed: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a2fee: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a2ff4: ret 8
      case 20: // 4a2ff7
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a2ff7: xor edx, edx
        R.esi = (R.pop()) | 0; // 4a2ff9: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a2ffa: mov dl, byte ptr [eax + 0x69]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 4a2ffd: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3001: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3005: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a300b: ret 8
      case 21: // 4a300e
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a300e: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a3010: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3011: mov cl, byte ptr [eax + 0x6a]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a3014: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3018: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a301c: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a3022: ret 8
      case 22: // 4a3025
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a3025: xor edx, edx
        R.esi = (R.pop()) | 0; // 4a3027: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3028: mov dl, byte ptr [eax + 0x6b]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 4a302b: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a302f: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3033: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a3039: ret 8
      case 23: // 4a303c
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a303c: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a303e: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a303f: mov cl, byte ptr [eax + 0x6d]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a3042: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3046: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a304a: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a3050: ret 8
      case 24: // 4a3053
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a3053: xor edx, edx
        R.esi = (R.pop()) | 0; // 4a3055: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3056: mov dl, byte ptr [eax + 0x6e]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 4a3059: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a305d: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3061: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a3067: ret 8
      case 25: // 4a306a
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a306a: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a306c: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a306d: mov cl, byte ptr [eax + 0x6f]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a3070: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a3074: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3078: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a307e: ret 8
      default: return pc;
    }
  }
}
function f_4a2ec0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 26: // 4a3081
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a3081: xor edx, edx
        R.esi = (R.pop()) | 0; // 4a3083: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a3084: mov dl, byte ptr [eax + 0x70]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 4a3087: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a308b: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a308f: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a3095: ret 8
      case 27: // 4a3098
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a3098: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a309a: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a309b: mov cl, byte ptr [eax + 0x71]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a309e: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a30a2: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a30a6: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a30ac: ret 8
      case 28: // 4a30af
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4a30af: xor edx, edx
        R.esi = (R.pop()) | 0; // 4a30b1: pop esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a30b2: mov dl, byte ptr [eax + 0x72]
        R.m.w32(((R.esp) | 0) >>> 0, (R.edx >>> 0)); // 4a30b5: mov dword ptr [esp], edx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a30b9: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a30bd: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a30c3: ret 8
      case 29: // 4a30c6
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4a30c6: xor ecx, ecx
        R.esi = (R.pop()) | 0; // 4a30c8: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a30c9: mov cl, byte ptr [eax + 0x73]
        R.m.w32(((R.esp) | 0) >>> 0, (R.ecx >>> 0)); // 4a30cc: mov dword ptr [esp], ecx
        R.fpush(R.m.s32(((R.esp) | 0) >>> 0)); // 4a30d0: fild dword ptr [esp]
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a30d4: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a30da: ret 8
      case 30: // 4a30dd
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 4a30dd: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4a30e4: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 4a30e8: push edx
        R.push((R.eax >>> 0)); // 4a30e9: push eax
        R.push(0x0); // 4a30ea: push 0
        R.push(0x0); // 4a30ec: push 0
        R.push(0x99ca94); // 4a30ee: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a30f3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a30f8: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4a30fb: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4a3102: lea edx, [esp + 8]
        R.push(0x9a1); // 4a3106: push 0x9a1
        R.push((R.ecx >>> 0)); // 4a310b: push ecx
        R.push((R.edx >>> 0)); // 4a310c: push edx
        pc = 31; continue;
      default: return pc;
    }
  }
}
function f_4a2ec0_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 31: // 4a310d
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a310d: call 0x90d130
        R.push((R.eax >>> 0)); // 4a3112: push eax
        R.push(0x9870e8); // 4a3113: push 0x9870e8
        R.push(0xae24d0); // 4a3118: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a311d: call 0x944c9f
        R.push(0x0); // 4a3122: push 0
        R.push(0xae24d0); // 4a3124: push 0xae24d0
        R.push(0x9870e0); // 4a3129: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a312e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a3133: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4a3136: mov dword ptr [0xb67a34], 0
        pc = 32; continue;
      case 32: // 4a3140
        R.fpush(0.0); // 4a3140: fld dword ptr [0x968970]
        R.esi = (R.pop()) | 0; // 4a3146: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 4a3147: add esp, 0x204
        R.rv = R.ret(2, true); return -1; // 4a314d: ret 8
      default: return pc;
    }
  }
}
export function f_4a2ec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 33) throw new Error(`f_4a2ec0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4a2ec0_0(R, pc); break;
      case 1: np = f_4a2ec0_1(R, pc); break;
      case 2: np = f_4a2ec0_2(R, pc); break;
      case 3: np = f_4a2ec0_3(R, pc); break;
      case 4: np = f_4a2ec0_4(R, pc); break;
      default: throw new Error(`f_4a2ec0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4a2ec0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4a2ec0.shared = true;
