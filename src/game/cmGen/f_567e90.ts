// 0x567e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_567e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x567e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x567e90:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567e90: mov eax, dword ptr [ecx + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 567e93: sub esp, 0x200
        R.push((R.esi >>> 0)); // 567e99: push esi
        R.esi = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 567e9a: mov esi, dword ptr [ecx + 8]
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 567e9d: lea edx, [eax + 2]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 567ea0: cmp edx, esi
        R.esi = (R.pop()) | 0; // 567ea2: pop esi
        if (R.cBE) { pc = 0x567f11; continue; } // 567ea3: jbe 0x567f11
        pc = 0x567ea5; continue;
      case 0x567ea5:
        R.eax = (((R.esp) | 0)) | 0; // 567ea5: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 567ea9: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 567eb0: push eax
        R.push((R.ecx >>> 0)); // 567eb1: push ecx
        R.push(0x0); // 567eb2: push 0
        R.push(0x0); // 567eb4: push 0
        R.push(0x9c3734); // 567eb6: push 0x9c3734
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 567ebb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 567ec0: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 567ec3: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 567ec7: lea eax, [esp + 0x100]
        R.push(0x95); // 567ece: push 0x95
        R.push((R.edx >>> 0)); // 567ed3: push edx
        R.push((R.eax >>> 0)); // 567ed4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 567ed5: call 0x90d130
        R.push((R.eax >>> 0)); // 567eda: push eax
        R.push(0x9870e8); // 567edb: push 0x9870e8
        R.push(0xae24d0); // 567ee0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 567ee5: call 0x944c9f
        R.push(0x0); // 567eea: push 0
        R.push(0xae24d0); // 567eec: push 0xae24d0
        R.push(0x9870e0); // 567ef1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 567ef6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 567efb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 567efe: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567f08: add esp, 0x200
        return R.ret(1); // 567f0e: ret 4
      case 0x567f11:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 567f11: mov edx, dword ptr [ecx]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 567f13: mov ax, word ptr [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x204) | 0) >>> 0)) | 0; // 567f17: mov edx, dword ptr [esp + 0x204]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 567f1e: mov word ptr [edx], ax
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 567f21: mov eax, dword ptr [ecx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 567f24: add eax, 2
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 567f27: mov dword ptr [ecx + 4], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 567f2a: add esp, 0x200
        return R.ret(1); // 567f30: ret 4
      default: throw new Error(`f_567e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
