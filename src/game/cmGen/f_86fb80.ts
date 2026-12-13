// 0x86fb80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f110=2c, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86fb80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86fb80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86fb80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 86fb80: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 86fb84: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86fb8a: test eax, eax
        if (!R.zf) { pc = 0x86fc02; continue; } // 86fb8c: jne 0x86fc02
        pc = 0x86fb8e; continue;
      case 0x86fb8e:
        R.eax = (((R.esp) | 0)) | 0; // 86fb8e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 86fb92: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 86fb99: push eax
        R.push((R.ecx >>> 0)); // 86fb9a: push ecx
        R.push(0x0); // 86fb9b: push 0
        R.push(0x0); // 86fb9d: push 0
        R.push(0xa83b78); // 86fb9f: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86fba4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86fba9: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 86fbac: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 86fbb0: lea eax, [esp + 0x100]
        R.push(0x10ab); // 86fbb7: push 0x10ab
        R.push((R.edx >>> 0)); // 86fbbc: push edx
        R.push((R.eax >>> 0)); // 86fbbd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86fbbe: call 0x90d130
        R.push((R.eax >>> 0)); // 86fbc3: push eax
        R.push(0x9870e8); // 86fbc4: push 0x9870e8
        R.push(0xae24d0); // 86fbc9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86fbce: call 0x944c9f
        R.push(0x0); // 86fbd3: push 0
        R.push(0xae24d0); // 86fbd5: push 0xae24d0
        R.push(0x9870e0); // 86fbda: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86fbdf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86fbe4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86fbe7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 86fbf1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 86fbf6: call 0x5a8f60
        R.push(0xffffffff); // 86fbfb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 86fbfd: call 0x945934
        pc = 0x86fc02; continue;
      case 0x86fc02:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86fc02: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 86fc04: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 86fc07: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86fc09: lea eax, [eax + edx*8]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86fc0c: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86fc0f: push edx
        R.push((R.eax >>> 0)); // 86fc10: push eax
        R.call(0x58f110, { n: 2, thisEcx: false, calleeClean: true }); // 86fc11: call 0x58f110
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 86fc16: add esp, 0x200
        return R.ret(1); // 86fc1c: ret 4
      default: throw new Error(`f_86fb80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
