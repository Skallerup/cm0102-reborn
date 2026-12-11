// 0x424c00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_424c00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x424c00;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x424c00:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 424c00: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 424c06: push ebx
        R.push((R.esi >>> 0)); // 424c07: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 424c08: mov esi, ecx
        R.push(0x24); // 424c0a: push 0x24
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x3); // 424c0c: mov byte ptr [esi + 8], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 424c10: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 424c15: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 424c17: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 424c1a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 424c1c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x424c83; continue; } // 424c1f: jne 0x424c83
        pc = 0x424c21; continue;
      case 0x424c21:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 424c21: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 424c25: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 424c2c: push eax
        R.push((R.ecx >>> 0)); // 424c2d: push ecx
        R.push((R.ebx >>> 0)); // 424c2e: push ebx
        R.push((R.ebx >>> 0)); // 424c2f: push ebx
        R.push(0x989e34); // 424c30: push 0x989e34
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 424c35: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 424c3a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 424c3d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 424c41: lea eax, [esp + 0x108]
        R.push(0x53); // 424c48: push 0x53
        R.push((R.edx >>> 0)); // 424c4a: push edx
        R.push((R.eax >>> 0)); // 424c4b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 424c4c: call 0x90d130
        R.push((R.eax >>> 0)); // 424c51: push eax
        R.push(0x9870e8); // 424c52: push 0x9870e8
        R.push(0xae24d0); // 424c57: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 424c5c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 424c61: push ebx
        R.push(0xae24d0); // 424c62: push 0xae24d0
        R.push(0x9870e0); // 424c67: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 424c6c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 424c71: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 424c74: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 424c7a: pop esi
        R.ebx = (R.pop()) | 0; // 424c7b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 424c7c: add esp, 0x200
        return R.ret(0); // 424c82: ret 
      case 0x424c83:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 424c83: or dl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 424c86: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 424c88: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 424c8b: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424c8e: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424c91: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 424c94: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424c98: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424c9b: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0x3); // 424c9e: mov byte ptr [eax + 6], 3
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 424ca2: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 424ca5: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424ca8: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1e); // 424cab: mov byte ptr [eax + 3], 0x1e
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 424caf: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 424cb3: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424cb6: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 424cb9: add eax, 0xc
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 424cbc: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424cbf: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424cc2: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424cc5: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 424cc8: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424ccc: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424ccf: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0x3); // 424cd2: mov byte ptr [eax + 0x12], 3
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 424cd6: add eax, 0x12
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424cd9: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424cdc: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 424cdf: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 424ce3: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 424ce7: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424cea: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 424ced: add eax, 0x18
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 424cf0: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 424cf3: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424cf7: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424cfa: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 424cfd: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 424d01: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 424d04: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x23) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 424d07: mov byte ptr [eax + 0x23], bl
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 424d0a: add eax, 0x1e
        R.esi = (R.pop()) | 0; // 424d0d: pop esi
        R.ebx = (R.pop()) | 0; // 424d0e: pop ebx
        R.m.w8(((R.eax) | 0) >>> 0, 0x3); // 424d0f: mov byte ptr [eax], 3
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 424d12: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 424d16: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 424d19: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x2); // 424d1d: mov byte ptr [eax + 4], 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 424d21: add esp, 0x200
        return R.ret(0); // 424d27: ret 
      default: throw new Error(`f_424c00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
