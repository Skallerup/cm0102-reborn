// 0x90f080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90f080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90f080;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90f080:
        R.push(0xffffffff); // 90f080: push -1
        R.push(0x96564b); // 90f082: push 0x96564b
        R.eax = (0) | 0; // 90f087: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 90f08d: push eax
        /* fs */ // 90f08e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 90f095: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90f09b: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 90f0a2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 90f0a9: push ebx
        R.push((R.esi >>> 0)); // 90f0aa: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 90f0ab: mov esi, ecx
        R.push((R.eax >>> 0)); // 90f0ad: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 90f0ae: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90f0b5: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 90f0bc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90f0bd: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 90f0c4: push edx
        R.push((R.eax >>> 0)); // 90f0c5: push eax
        R.push((R.ecx >>> 0)); // 90f0c6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 90f0c7: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 90f0c9: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 90f0cd: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90f0d2: xor ebx, ebx
        R.push(0xc); // 90f0d4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 90f0d6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x970a9c); // 90f0dd: mov dword ptr [esi], 0x970a9c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 90f0e3: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90f0e7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90f0ec: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90f0ef: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 90f0f1: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x90f151; continue; } // 90f0f4: jne 0x90f151
        pc = 0x90f0f6; continue;
      case 0x90f0f6:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 90f0f6: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 90f0fa: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 90f101: push edx
        R.push((R.eax >>> 0)); // 90f102: push eax
        R.push((R.ebx >>> 0)); // 90f103: push ebx
        R.push((R.ebx >>> 0)); // 90f104: push ebx
        R.push(0xad4404); // 90f105: push 0xad4404
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f10a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f10f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 90f112: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 90f116: lea edx, [esp + 0x10c]
        R.push(0x4e); // 90f11d: push 0x4e
        R.push((R.ecx >>> 0)); // 90f11f: push ecx
        R.push((R.edx >>> 0)); // 90f120: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90f121: call 0x90d130
        R.push((R.eax >>> 0)); // 90f126: push eax
        R.push(0x9870e8); // 90f127: push 0x9870e8
        R.push(0xae24d0); // 90f12c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90f131: call 0x944c9f
        R.push((R.ebx >>> 0)); // 90f136: push ebx
        R.push(0xae24d0); // 90f137: push 0xae24d0
        R.push(0x9870e0); // 90f13c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90f141: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90f146: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 90f149: mov dword ptr [0xb67a34], ebx
        pc = 0x90f182; continue; // 90f14f: jmp 0x90f182
      case 0x90f151:
        R.m.w8(((R.eax) | 0) >>> 0, 0x1a); // 90f151: mov byte ptr [eax], 0x1a
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f154: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f157: mov byte ptr [eax + 2], bl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x7); // 90f15a: mov byte ptr [eax + 3], 7
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x4); // 90f15e: mov byte ptr [eax + 4], 4
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 90f162: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 90f166: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x1a); // 90f169: mov byte ptr [eax + 6], 0x1a
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 90f16d: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f170: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 90f173: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x14); // 90f177: mov byte ptr [eax + 3], 0x14
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 90f17b: mov byte ptr [eax + 4], 2
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90f17f: mov byte ptr [eax + 5], bl
        pc = 0x90f182; continue;
      case 0x90f182:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 90f182: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.esi >>> 0)) | 0; // 90f189: mov eax, esi
        R.esi = (R.pop()) | 0; // 90f18b: pop esi
        R.ebx = (R.pop()) | 0; // 90f18c: pop ebx
        /* fs */ // 90f18d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 90f194: add esp, 0x210
        return R.ret(5); // 90f19a: ret 0x14
      default: throw new Error(`f_90f080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
