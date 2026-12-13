// 0x631f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f110=2c, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_631f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x631f90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x631f90:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 631f90: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 631f94: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 631f9a: test eax, eax
        if (!R.zf) { pc = 0x632012; continue; } // 631f9c: jne 0x632012
        pc = 0x631f9e; continue;
      case 0x631f9e:
        R.eax = (((R.esp) | 0)) | 0; // 631f9e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 631fa2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 631fa9: push eax
        R.push((R.ecx >>> 0)); // 631faa: push ecx
        R.push(0x0); // 631fab: push 0
        R.push(0x0); // 631fad: push 0
        R.push(0x9e7f28); // 631faf: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 631fb4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 631fb9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 631fbc: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 631fc0: lea eax, [esp + 0x100]
        R.push(0x1479); // 631fc7: push 0x1479
        R.push((R.edx >>> 0)); // 631fcc: push edx
        R.push((R.eax >>> 0)); // 631fcd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 631fce: call 0x90d130
        R.push((R.eax >>> 0)); // 631fd3: push eax
        R.push(0x9870e8); // 631fd4: push 0x9870e8
        R.push(0xae24d0); // 631fd9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 631fde: call 0x944c9f
        R.push(0x0); // 631fe3: push 0
        R.push(0xae24d0); // 631fe5: push 0xae24d0
        R.push(0x9870e0); // 631fea: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 631fef: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 631ff4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 631ff7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 632001: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 632006: call 0x5a8f60
        R.push(0xffffffff); // 63200b: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 63200d: call 0x945934
        pc = 0x632012; continue;
      case 0x632012:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 632012: mov eax, dword ptr [eax]
        R.edx = ((R.eax >>> 0)) | 0; // 632014: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 632016: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 632019: sub edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 63201b: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 63201d: mov ecx, dword ptr [ecx + 0xc]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 632020: add eax, edx
        R.edx = (((R.eax + 0x18) | 0)) | 0; // 632022: lea edx, [eax + 0x18]
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 632025: add eax, 0x14
        R.push((R.edx >>> 0)); // 632028: push edx
        R.push((R.eax >>> 0)); // 632029: push eax
        R.call(0x58f110, { n: 2, thisEcx: false, calleeClean: true }); // 63202a: call 0x58f110
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 63202f: add esp, 0x200
        return R.ret(1); // 632035: ret 4
      default: throw new Error(`f_631f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
