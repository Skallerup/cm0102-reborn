// 0x5a9950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a9950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a9950;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5a9950:
        R.push(0xffffffff); // 5a9950: push -1
        R.push(0x95954b); // 5a9952: push 0x95954b
        R.eax = (0) | 0; // 5a9957: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a995d: push eax
        /* fs */ // 5a995e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5a9965: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5a996b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5a9972: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 5a9979: push ebx
        R.push((R.esi >>> 0)); // 5a997a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5a997b: mov esi, ecx
        R.push((R.eax >>> 0)); // 5a997d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 5a997e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5a9985: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 5a998c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5a998d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 5a9994: push edx
        R.push((R.eax >>> 0)); // 5a9995: push eax
        R.push((R.ecx >>> 0)); // 5a9996: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5a9997: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5a9999: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 5a999d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5a99a2: xor ebx, ebx
        R.push(0xc); // 5a99a4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 5a99a6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96a75c); // 5a99ad: mov dword ptr [esi], 0x96a75c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 5a99b3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5a99b7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a99bc: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5a99bf: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5a99c1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x5a9a21; continue; } // 5a99c4: jne 0x5a9a21
        pc = 0x5a99c6; continue;
      case 0x5a99c6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5a99c6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5a99ca: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 5a99d1: push edx
        R.push((R.eax >>> 0)); // 5a99d2: push eax
        R.push((R.ebx >>> 0)); // 5a99d3: push ebx
        R.push((R.ebx >>> 0)); // 5a99d4: push ebx
        R.push(0x9cc134); // 5a99d5: push 0x9cc134
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5a99da: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a99df: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5a99e2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5a99e6: lea edx, [esp + 0x10c]
        R.push(0x50); // 5a99ed: push 0x50
        R.push((R.ecx >>> 0)); // 5a99ef: push ecx
        R.push((R.edx >>> 0)); // 5a99f0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5a99f1: call 0x90d130
        R.push((R.eax >>> 0)); // 5a99f6: push eax
        R.push(0x9870e8); // 5a99f7: push 0x9870e8
        R.push(0xae24d0); // 5a99fc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5a9a01: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5a9a06: push ebx
        R.push(0xae24d0); // 5a9a07: push 0xae24d0
        R.push(0x9870e0); // 5a9a0c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5a9a11: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5a9a16: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5a9a19: mov dword ptr [0xb67a34], ebx
        pc = 0x5a9a53; continue; // 5a9a1f: jmp 0x5a9a53
      case 0x5a9a21:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 5a9a21: or cl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x8); // 5a9a24: mov byte ptr [eax], 8
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5a9a27: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a9a2a: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x10); // 5a9a2d: mov byte ptr [eax + 3], 0x10
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xa); // 5a9a31: mov byte ptr [eax + 4], 0xa
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 5a9a35: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5a9a39: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5a9a3c: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x8); // 5a9a3f: mov byte ptr [eax], 8
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5a9a42: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a9a45: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 5a9a48: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x7); // 5a9a4c: mov byte ptr [eax + 4], 7
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5a9a50: mov byte ptr [eax + 5], bl
        pc = 0x5a9a53; continue;
      case 0x5a9a53:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5a9a53: mov ecx, dword ptr [esp + 0x20c]
        R.m.w32(((R.esi + 0x15) | 0) >>> 0, 0x1); // 5a9a5a: mov dword ptr [esi + 0x15], 1
        R.eax = ((R.esi >>> 0)) | 0; // 5a9a61: mov eax, esi
        R.esi = (R.pop()) | 0; // 5a9a63: pop esi
        R.ebx = (R.pop()) | 0; // 5a9a64: pop ebx
        /* fs */ // 5a9a65: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5a9a6c: add esp, 0x210
        return R.ret(5); // 5a9a72: ret 0x14
      default: throw new Error(`f_5a9950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
