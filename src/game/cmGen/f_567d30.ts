// 0x567d30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567d30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567d30:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567d30: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567d33: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567d39: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567d3a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 567d3d: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567d40: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567d42: pop esi
        if (R.cBE) { pc = 0x567db1; continue; } // 567d43: jbe 0x567db1
        pc = 0x567d45; continue;
      case 0x567d45:
        R.eax = (((R.esp) | 0)) | 0; // 567d45: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567d49: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567d50: push eax
        R.push((R.ecx >>> 0)); // 567d51: push ecx
        R.push(0x0); // 567d52: push 0
        R.push(0x0); // 567d54: push 0
        R.push(0x9c3734); // 567d56: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567d5b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567d60: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567d63: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567d67: lea eax, [esp + 0x100]
        R.push(0x92); // 567d6e: push 0x92
        R.push((R.edx >>> 0)); // 567d73: push edx
        R.push((R.eax >>> 0)); // 567d74: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567d75: call 0x90d130
        R.push((R.eax >>> 0)); // 567d7a: push eax
        R.push(0x9870e8); // 567d7b: push 0x9870e8
        R.push(0xae24d0); // 567d80: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567d85: call 0x944c9f
        R.push(0x0); // 567d8a: push 0
        R.push(0xae24d0); // 567d8c: push 0xae24d0
        R.push(0x9870e0); // 567d91: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567d96: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567d9b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567d9e: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567da8: add esp, 0x200
        return R.ret(1); // 567dae: ret 4
      case 0x567db1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567db1: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + R.edx) | 0) >>> 0)) | 0; // 567db3: mov eax, dword ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567db6: mov edx, dword ptr [esp + 0x204]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 567dbd: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567dbf: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 567dc2: add eax, 4
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567dc5: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567dc8: add esp, 0x200
        return R.ret(1); // 567dce: ret 4
      default: throw new Error(`f_567d30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
