// 0x63c210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_63c210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x63c210;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x63c210:
        R.push(0xffffffff); // 63c210: push -1
        R.push(0x95b7ab); // 63c212: push 0x95b7ab
        R.eax = (0) | 0; // 63c217: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 63c21d: push eax
        /* fs */ // 63c21e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 63c225: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 63c22b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 63c232: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 63c239: push ebx
        R.push((R.esi >>> 0)); // 63c23a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 63c23b: mov esi, ecx
        R.push((R.eax >>> 0)); // 63c23d: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 63c23e: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 63c245: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 63c24c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 63c24d: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 63c254: push edx
        R.push((R.eax >>> 0)); // 63c255: push eax
        R.push((R.ecx >>> 0)); // 63c256: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 63c257: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 63c259: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 63c25d: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63c262: xor ebx, ebx
        R.push(0xc); // 63c264: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 63c266: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96c190); // 63c26d: mov dword ptr [esi], 0x96c190
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 63c273: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 63c277: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 63c27c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 63c27f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 63c281: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x63c2e1; continue; } // 63c284: jne 0x63c2e1
        pc = 0x63c286; continue;
      case 0x63c286:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 63c286: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 63c28a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 63c291: push edx
        R.push((R.eax >>> 0)); // 63c292: push eax
        R.push((R.ebx >>> 0)); // 63c293: push ebx
        R.push((R.ebx >>> 0)); // 63c294: push ebx
        R.push(0x9ea12c); // 63c295: push 0x9ea12c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 63c29a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63c29f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 63c2a2: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 63c2a6: lea edx, [esp + 0x10c]
        R.push(0x4e); // 63c2ad: push 0x4e
        R.push((R.ecx >>> 0)); // 63c2af: push ecx
        R.push((R.edx >>> 0)); // 63c2b0: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 63c2b1: call 0x90d130
        R.push((R.eax >>> 0)); // 63c2b6: push eax
        R.push(0x9870e8); // 63c2b7: push 0x9870e8
        R.push(0xae24d0); // 63c2bc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 63c2c1: call 0x944c9f
        R.push((R.ebx >>> 0)); // 63c2c6: push ebx
        R.push(0xae24d0); // 63c2c7: push 0xae24d0
        R.push(0x9870e0); // 63c2cc: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 63c2d1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 63c2d6: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 63c2d9: mov dword ptr [0xb67a34], ebx
        pc = 0x63c312; continue; // 63c2df: jmp 0x63c312
      case 0x63c2e1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 63c2e1: or cl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0xd); // 63c2e4: mov byte ptr [eax], 0xd
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63c2e7: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 63c2ea: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xa); // 63c2ed: mov byte ptr [eax + 3], 0xa
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x4); // 63c2f1: mov byte ptr [eax + 4], 4
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 63c2f5: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 63c2f9: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 63c2fc: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0xd); // 63c2ff: mov byte ptr [eax], 0xd
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63c302: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 63c305: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 63c308: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63c30c: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63c30f: mov byte ptr [eax + 5], bl
        pc = 0x63c312; continue;
      case 0x63c312:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 63c312: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 63c319: mov eax, esi
        R.esi = (R.pop()) | 0; // 63c31b: pop esi
        R.ebx = (R.pop()) | 0; // 63c31c: pop ebx
        /* fs */ // 63c31d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 63c324: add esp, 0x210
        return R.ret(5); // 63c32a: ret 0x14
      default: throw new Error(`f_63c210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
