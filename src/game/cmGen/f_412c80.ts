// 0x412c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_412c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x412c80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x412c80:
        R.push(0xffffffff); // 412c80: push -1
        R.push(0x953b1b); // 412c82: push 0x953b1b
        R.eax = (0) | 0; // 412c87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 412c8d: push eax
        /* fs */ // 412c8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 412c95: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 412c9b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 412ca2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 412ca9: push ebx
        R.push((R.esi >>> 0)); // 412caa: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 412cab: mov esi, ecx
        R.push((R.eax >>> 0)); // 412cad: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 412cae: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 412cb5: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 412cbc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 412cbd: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 412cc4: push edx
        R.push((R.eax >>> 0)); // 412cc5: push eax
        R.push((R.ecx >>> 0)); // 412cc6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 412cc7: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 412cc9: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 412ccd: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 412cd2: xor ebx, ebx
        R.push(0xc); // 412cd4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 412cd6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x967830); // 412cdd: mov dword ptr [esi], 0x967830
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 412ce3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 412ce7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 412cec: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 412cef: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 412cf1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x412d55; continue; } // 412cf4: jne 0x412d55
        pc = 0x412cf6; continue;
      case 0x412cf6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 412cf6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 412cfa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 412d01: push edx
        R.push((R.eax >>> 0)); // 412d02: push eax
        R.push((R.ebx >>> 0)); // 412d03: push ebx
        R.push((R.ebx >>> 0)); // 412d04: push ebx
        R.push(0x987cfc); // 412d05: push 0x987cfc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 412d0a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 412d0f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 412d12: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 412d16: lea edx, [esp + 0x10c]
        R.push(0x51); // 412d1d: push 0x51
        R.push((R.ecx >>> 0)); // 412d1f: push ecx
        R.push((R.edx >>> 0)); // 412d20: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 412d21: call 0x90d130
        R.push((R.eax >>> 0)); // 412d26: push eax
        R.push(0x9870e8); // 412d27: push 0x9870e8
        R.push(0xae24d0); // 412d2c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 412d31: call 0x944c9f
        R.push((R.ebx >>> 0)); // 412d36: push ebx
        R.push(0xae24d0); // 412d37: push 0xae24d0
        R.push(0x9870e0); // 412d3c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 412d41: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 412d46: mov dword ptr [0xb67a34], ebx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 412d4c: add esp, 0x24
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x6); // 412d4f: mov byte ptr [esi + 0x13], 6
        pc = 0x412d8c; continue; // 412d53: jmp 0x412d8c
      case 0x412d55:
        R.ecx = (0x6) | 0; // 412d55: mov ecx, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 412d5a: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 412d5d: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 412d60: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xb); // 412d63: mov byte ptr [eax + 3], 0xb
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 412d67: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 412d6b: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 412d6f: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 412d72: add eax, ecx
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 412d74: mov byte ptr [eax], 2
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 412d77: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 412d7a: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x11); // 412d7e: mov byte ptr [eax + 3], 0x11
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x3); // 412d82: mov byte ptr [eax + 4], 3
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 412d86: mov byte ptr [eax + 5], bl
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 412d89: mov byte ptr [esi + 0x13], cl
        pc = 0x412d8c; continue;
      case 0x412d8c:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 412d8c: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 412d93: mov eax, esi
        R.esi = (R.pop()) | 0; // 412d95: pop esi
        R.ebx = (R.pop()) | 0; // 412d96: pop ebx
        /* fs */ // 412d97: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 412d9e: add esp, 0x210
        return R.ret(5); // 412da4: ret 0x14
      default: throw new Error(`f_412c80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
