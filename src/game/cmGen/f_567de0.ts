// 0x567de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567de0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567de0:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567de0: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567de3: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567de9: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567dea: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 567ded: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567df0: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567df2: pop esi
        if (R.cBE) { pc = 0x567e61; continue; } // 567df3: jbe 0x567e61
        pc = 0x567df5; continue;
      case 0x567df5:
        R.eax = (((R.esp) | 0)) | 0; // 567df5: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567df9: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567e00: push eax
        R.push((R.ecx >>> 0)); // 567e01: push ecx
        R.push(0x0); // 567e02: push 0
        R.push(0x0); // 567e04: push 0
        R.push(0x9c3734); // 567e06: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567e0b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567e10: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567e13: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567e17: lea eax, [esp + 0x100]
        R.push(0x93); // 567e1e: push 0x93
        R.push((R.edx >>> 0)); // 567e23: push edx
        R.push((R.eax >>> 0)); // 567e24: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567e25: call 0x90d130
        R.push((R.eax >>> 0)); // 567e2a: push eax
        R.push(0x9870e8); // 567e2b: push 0x9870e8
        R.push(0xae24d0); // 567e30: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567e35: call 0x944c9f
        R.push(0x0); // 567e3a: push 0
        R.push(0xae24d0); // 567e3c: push 0xae24d0
        R.push(0x9870e0); // 567e41: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567e46: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567e4b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567e4e: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567e58: add esp, 0x200
        return R.ret(1); // 567e5e: ret 4
      case 0x567e61:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567e61: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 567e63: mov eax, dword ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567e66: mov edx, dword ptr [esp + 0x204]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 567e6d: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567e6f: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 567e72: add eax, 4
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567e75: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567e78: add esp, 0x200
        return R.ret(1); // 567e7e: ret 4
      default: throw new Error(`f_567de0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
