// 0x666c40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_666c40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x666c40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x666c40:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 666c40: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 666c46: push ebx
        R.push((R.esi >>> 0)); // 666c47: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 666c48: mov esi, ecx
        R.push(0x18); // 666c4a: push 0x18
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x2); // 666c4c: mov byte ptr [esi + 8], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 666c50: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 666c55: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 666c57: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 666c5a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 666c5c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x666cc3; continue; } // 666c5f: jne 0x666cc3
        pc = 0x666c61; continue;
      case 0x666c61:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 666c61: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 666c65: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 666c6c: push eax
        R.push((R.ecx >>> 0)); // 666c6d: push ecx
        R.push((R.ebx >>> 0)); // 666c6e: push ebx
        R.push((R.ebx >>> 0)); // 666c6f: push ebx
        R.push(0x9eafbc); // 666c70: push 0x9eafbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 666c75: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 666c7a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 666c7d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 666c81: lea eax, [esp + 0x108]
        R.push(0x4d); // 666c88: push 0x4d
        R.push((R.edx >>> 0)); // 666c8a: push edx
        R.push((R.eax >>> 0)); // 666c8b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 666c8c: call 0x90d130
        R.push((R.eax >>> 0)); // 666c91: push eax
        R.push(0x9870e8); // 666c92: push 0x9870e8
        R.push(0xae24d0); // 666c97: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 666c9c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 666ca1: push ebx
        R.push(0xae24d0); // 666ca2: push 0xae24d0
        R.push(0x9870e0); // 666ca7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 666cac: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 666cb1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 666cb4: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 666cba: pop esi
        R.ebx = (R.pop()) | 0; // 666cbb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 666cbc: add esp, 0x200
        return R.ret(0); // 666cc2: ret 
      case 0x666cc3:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 666cc3: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0xf); // 666cc5: mov byte ptr [eax], 0xf
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 666cc8: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 666ccb: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0xc); // 666ccf: mov byte ptr [eax + 3], 0xc
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0xb); // 666cd3: mov byte ptr [eax + 4], 0xb
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 666cd7: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 666cda: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 666cdd: add eax, 6
        R.edx = ((R.edx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 666ce0: mov dl, 4
        R.m.w8(((R.eax) | 0) >>> 0, 0xf); // 666ce2: mov byte ptr [eax], 0xf
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 666ce5: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 666ce8: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 666cec: mov byte ptr [eax + 3], dl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 666cef: mov byte ptr [eax + 4], dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 666cf2: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 666cf5: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, 0xf); // 666cf8: mov byte ptr [eax + 0xc], 0xf
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 666cfc: add eax, 0xc
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 666cff: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x6); // 666d02: mov byte ptr [eax + 2], 6
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1e); // 666d06: mov byte ptr [eax + 3], 0x1e
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 666d0a: mov byte ptr [eax + 4], dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 666d0d: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 666d10: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 666d13: add eax, 0x12
        R.esi = (R.pop()) | 0; // 666d16: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 666d17: mov byte ptr [eax + 5], bl
        R.m.w8(((R.eax) | 0) >>> 0, 0xf); // 666d1a: mov byte ptr [eax], 0xf
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 666d1d: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0xff); // 666d20: mov byte ptr [eax + 2], 0xff
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1d); // 666d24: mov byte ptr [eax + 3], 0x1d
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x9); // 666d28: mov byte ptr [eax + 4], 9
        R.ebx = (R.pop()) | 0; // 666d2c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 666d2d: add esp, 0x200
        return R.ret(0); // 666d33: ret 
      default: throw new Error(`f_666c40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
