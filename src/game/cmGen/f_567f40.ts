// 0x567f40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567f40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567f40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567f40:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567f40: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567f43: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567f49: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567f4a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 567f4d: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567f50: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567f52: pop esi
        if (R.cBE) { pc = 0x567fc1; continue; } // 567f53: jbe 0x567fc1
        pc = 0x567f55; continue;
      case 0x567f55:
        R.eax = (((R.esp) | 0)) | 0; // 567f55: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567f59: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567f60: push eax
        R.push((R.ecx >>> 0)); // 567f61: push ecx
        R.push(0x0); // 567f62: push 0
        R.push(0x0); // 567f64: push 0
        R.push(0x9c3734); // 567f66: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567f6b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567f70: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567f73: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567f77: lea eax, [esp + 0x100]
        R.push(0x97); // 567f7e: push 0x97
        R.push((R.edx >>> 0)); // 567f83: push edx
        R.push((R.eax >>> 0)); // 567f84: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567f85: call 0x90d130
        R.push((R.eax >>> 0)); // 567f8a: push eax
        R.push(0x9870e8); // 567f8b: push 0x9870e8
        R.push(0xae24d0); // 567f90: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567f95: call 0x944c9f
        R.push(0x0); // 567f9a: push 0
        R.push(0xae24d0); // 567f9c: push 0xae24d0
        R.push(0x9870e0); // 567fa1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567fa6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567fab: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567fae: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567fb8: add esp, 0x200
        return R.ret(1); // 567fbe: ret 4
      case 0x567fc1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567fc1: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 567fc3: mov eax, dword ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567fc6: mov edx, dword ptr [esp + 0x204]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 567fcd: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567fcf: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 567fd2: add eax, 4
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567fd5: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567fd8: add esp, 0x200
        return R.ret(1); // 567fde: ret 4
      default: throw new Error(`f_567f40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
