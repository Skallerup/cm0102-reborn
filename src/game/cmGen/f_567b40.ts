// 0x567b40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567b40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567b40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567b40:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567b40: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567b43: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567b49: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567b4a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 567b4d: lea edx, [eax + 4]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567b50: cmp edx, esi
        if (R.cBE) { pc = 0x567bc1; continue; } // 567b52: jbe 0x567bc1
        pc = 0x567b54; continue;
      case 0x567b54:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 567b54: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 567b58: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 567b5f: push eax
        R.push((R.ecx >>> 0)); // 567b60: push ecx
        R.push(0x0); // 567b61: push 0
        R.push(0x0); // 567b63: push 0
        R.push(0x9c3734); // 567b65: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567b6a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567b6f: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 567b72: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 567b76: lea eax, [esp + 0x104]
        R.push(0x89); // 567b7d: push 0x89
        R.push((R.edx >>> 0)); // 567b82: push edx
        R.push((R.eax >>> 0)); // 567b83: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567b84: call 0x90d130
        R.push((R.eax >>> 0)); // 567b89: push eax
        R.push(0x9870e8); // 567b8a: push 0x9870e8
        R.push(0xae24d0); // 567b8f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567b94: call 0x944c9f
        R.push(0x0); // 567b99: push 0
        R.push(0xae24d0); // 567b9b: push 0xae24d0
        R.push(0x9870e0); // 567ba0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567ba5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567baa: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567bad: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 567bb7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567bb8: add esp, 0x200
        return R.ret(1); // 567bbe: ret 4
      case 0x567bc1:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567bc1: mov edx, dword ptr [ecx]
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 567bc3: mov esi, dword ptr [esp + 0x208]
        R.m.w32(((R.eax + R.edx) | 0) >>> 0, (R.esi >>> 0)); // 567bca: mov dword ptr [eax + edx], esi
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567bcd: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 567bd0: add eax, 4
        R.esi = (R.pop()) | 0; // 567bd3: pop esi
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567bd4: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567bd7: add esp, 0x200
        return R.ret(1); // 567bdd: ret 4
      default: throw new Error(`f_567b40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
