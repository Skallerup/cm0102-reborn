// 0x579b30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579b30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579b30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x579b30:
        R.push(0xffffffff); // 579b30: push -1
        R.push(0x9586eb); // 579b32: push 0x9586eb
        R.eax = (0) | 0; // 579b37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 579b3d: push eax
        /* fs */ // 579b3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 579b45: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 579b4b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 579b52: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 579b59: push ebx
        R.push((R.esi >>> 0)); // 579b5a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 579b5b: mov esi, ecx
        R.push((R.eax >>> 0)); // 579b5d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 579b5e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 579b65: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 579b6c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 579b6d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 579b74: push edx
        R.push((R.eax >>> 0)); // 579b75: push eax
        R.push((R.ecx >>> 0)); // 579b76: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 579b77: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 579b79: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 579b7d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 579b82: xor ebx, ebx
        R.push(0xc); // 579b84: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 579b86: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969f4c); // 579b8d: mov dword ptr [esi], 0x969f4c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 579b93: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 579b97: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 579b9c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 579b9f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 579ba1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x579c01; continue; } // 579ba4: jne 0x579c01
        pc = 0x579ba6; continue;
      case 0x579ba6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 579ba6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 579baa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 579bb1: push edx
        R.push((R.eax >>> 0)); // 579bb2: push eax
        R.push((R.ebx >>> 0)); // 579bb3: push ebx
        R.push((R.ebx >>> 0)); // 579bb4: push ebx
        R.push(0x9c4498); // 579bb5: push 0x9c4498
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 579bba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579bbf: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 579bc2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 579bc6: lea edx, [esp + 0x10c]
        R.push(0x4f); // 579bcd: push 0x4f
        R.push((R.ecx >>> 0)); // 579bcf: push ecx
        R.push((R.edx >>> 0)); // 579bd0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 579bd1: call 0x90d130
        R.push((R.eax >>> 0)); // 579bd6: push eax
        R.push(0x9870e8); // 579bd7: push 0x9870e8
        R.push(0xae24d0); // 579bdc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 579be1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 579be6: push ebx
        R.push(0xae24d0); // 579be7: push 0xae24d0
        R.push(0x9870e0); // 579bec: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 579bf1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 579bf6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 579bf9: mov dword ptr [0xb67a34], ebx
        pc = 0x579c32; continue; // 579bff: jmp 0x579c32
      case 0x579c01:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 579c01: mov cl, 2
        R.m.w8(((R.eax) | 0) >>> 0, 0x7); // 579c03: mov byte ptr [eax], 7
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 579c06: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x1); // 579c09: mov byte ptr [eax + 2], 1
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 579c0d: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 579c10: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 579c14: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 579c18: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 579c1b: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x7); // 579c1e: mov byte ptr [eax], 7
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 579c21: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x4); // 579c24: mov byte ptr [eax + 2], 4
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1a); // 579c28: mov byte ptr [eax + 3], 0x1a
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 579c2c: mov byte ptr [eax + 4], cl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 579c2f: mov byte ptr [eax + 5], bl
        pc = 0x579c32; continue;
      case 0x579c32:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 579c32: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 579c39: mov eax, esi
        R.esi = (R.pop()) | 0; // 579c3b: pop esi
        R.ebx = (R.pop()) | 0; // 579c3c: pop ebx
        /* fs */ // 579c3d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 579c44: add esp, 0x210
        return R.ret(5); // 579c4a: ret 0x14
      default: throw new Error(`f_579b30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
