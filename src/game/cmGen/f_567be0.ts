// 0x567be0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567be0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567be0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567be0:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567be0: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567be3: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567be9: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567bea: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x1) | 0)) | 0; // 567bed: lea edx, [eax + 1]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567bf0: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567bf2: pop esi
        if (R.cBE) { pc = 0x567c61; continue; } // 567bf3: jbe 0x567c61
        pc = 0x567bf5; continue;
      case 0x567bf5:
        R.eax = (((R.esp) | 0)) | 0; // 567bf5: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567bf9: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567c00: push eax
        R.push((R.ecx >>> 0)); // 567c01: push ecx
        R.push(0x0); // 567c02: push 0
        R.push(0x0); // 567c04: push 0
        R.push(0x9c3734); // 567c06: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567c0b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567c10: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567c13: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567c17: lea eax, [esp + 0x100]
        R.push(0x8f); // 567c1e: push 0x8f
        R.push((R.edx >>> 0)); // 567c23: push edx
        R.push((R.eax >>> 0)); // 567c24: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567c25: call 0x90d130
        R.push((R.eax >>> 0)); // 567c2a: push eax
        R.push(0x9870e8); // 567c2b: push 0x9870e8
        R.push(0xae24d0); // 567c30: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567c35: call 0x944c9f
        R.push(0x0); // 567c3a: push 0
        R.push(0xae24d0); // 567c3c: push 0xae24d0
        R.push(0x9870e0); // 567c41: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567c46: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567c4b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567c4e: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567c58: add esp, 0x200
        return R.ret(1); // 567c5e: ret 4
      case 0x567c61:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567c61: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 567c63: mov al, byte ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567c66: mov edx, dword ptr [esp + 0x204]
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 567c6d: mov byte ptr [edx], al
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567c6f: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 567c72: inc eax
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567c73: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567c76: add esp, 0x200
        return R.ret(1); // 567c7c: ret 4
      default: throw new Error(`f_567be0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
