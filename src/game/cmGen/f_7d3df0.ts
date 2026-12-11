// 0x7d3df0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7d3df0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7d3df0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7d3df0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7d3df0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7d3df6: push ebx
        R.push((R.esi >>> 0)); // 7d3df7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7d3df8: mov esi, ecx
        R.push(0x18); // 7d3dfa: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 7d3dfc: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7d3e00: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7d3e05: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7d3e07: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7d3e0a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7d3e0c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x7d3e73; continue; } // 7d3e0f: jne 0x7d3e73
        pc = 0x7d3e11; continue;
      case 0x7d3e11:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7d3e11: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 7d3e15: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 7d3e1c: push eax
        R.push((R.ecx >>> 0)); // 7d3e1d: push ecx
        R.push((R.ebx >>> 0)); // 7d3e1e: push ebx
        R.push((R.ebx >>> 0)); // 7d3e1f: push ebx
        R.push(0xa78844); // 7d3e20: push 0xa78844
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7d3e25: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7d3e2a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7d3e2d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 7d3e31: lea eax, [esp + 0x108]
        R.push(0x4f); // 7d3e38: push 0x4f
        R.push((R.edx >>> 0)); // 7d3e3a: push edx
        R.push((R.eax >>> 0)); // 7d3e3b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7d3e3c: call 0x90d130
        R.push((R.eax >>> 0)); // 7d3e41: push eax
        R.push(0x9870e8); // 7d3e42: push 0x9870e8
        R.push(0xae24d0); // 7d3e47: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7d3e4c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7d3e51: push ebx
        R.push(0xae24d0); // 7d3e52: push 0xae24d0
        R.push(0x9870e0); // 7d3e57: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7d3e5c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7d3e61: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7d3e64: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 7d3e6a: pop esi
        R.ebx = (R.pop()) | 0; // 7d3e6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7d3e6c: add esp, 0x200
        return R.ret(0); // 7d3e72: ret 
      case 0x7d3e73:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 7d3e73: or dl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7d3e76: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0x13); // 7d3e78: mov byte ptr [eax], 0x13
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d3e7b: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7d3e7e: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3e81: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 7d3e84: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3e88: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7d3e8b: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x13); // 7d3e8e: mov byte ptr [eax + 6], 0x13
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 7d3e92: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d3e95: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7d3e98: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3e9b: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x8); // 7d3e9e: mov byte ptr [eax + 4], 8
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d3ea2: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7d3ea5: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 7d3ea8: add eax, 0xc
        R.m.w8(((R.eax) | 0) >>> 0, 0x13); // 7d3eab: mov byte ptr [eax], 0x13
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3eae: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7d3eb1: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 7d3eb4: mov byte ptr [eax + 3], 0xf
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 7d3eb8: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3ebc: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7d3ebf: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d3ec2: mov byte ptr [eax + 0x16], bl
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 7d3ec5: add eax, 0x12
        R.esi = (R.pop()) | 0; // 7d3ec8: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7d3ec9: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0x13); // 7d3ecc: mov byte ptr [eax], 0x13
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7d3ecf: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7d3ed2: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xf); // 7d3ed5: mov byte ptr [eax + 3], 0xf
        R.ebx = (R.pop()) | 0; // 7d3ed9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7d3eda: add esp, 0x200
        return R.ret(0); // 7d3ee0: ret 
      default: throw new Error(`f_7d3df0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
