// 0x543f30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 543fd0=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_543f30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x543f30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x543f30:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 543f30: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 543f34: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 543f3a: test eax, eax
        if (R.zf) { pc = 0x543f64; continue; } // 543f3c: je 0x543f64
        pc = 0x543f3e; continue;
      case 0x543f3e:
        R.edx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 543f3e: mov edx, dword ptr [esp + 0x208]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 543f45: cmp dl, 1
        if (R.cL) { pc = 0x543f64; continue; } // 543f48: jl 0x543f64
        pc = 0x543f4a; continue;
      case 0x543f4a:
        R.sub(((R.edx >>> 0) & 0xff), 0xc, 8); // 543f4a: cmp dl, 0xc
        if (!R.cLE) { pc = 0x543f64; continue; } // 543f4d: jg 0x543f64
        pc = 0x543f4f; continue;
      case 0x543f4f:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 543f4f: mov ecx, dword ptr [eax + 0x69]
        R.push((R.edx >>> 0)); // 543f52: push edx
        R.push((R.ecx >>> 0)); // 543f53: push ecx
        R.push((R.eax >>> 0)); // 543f54: push eax
        R.call(0x543fd0, { n: 3, thisEcx: false, calleeClean: false }); // 543f55: call 0x543fd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 543f5a: add esp, 0xc
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 543f5d: add esp, 0x200
        return R.ret(0); // 543f63: ret 
      case 0x543f64:
        R.eax = (((R.esp) | 0)) | 0; // 543f64: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 543f68: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 543f6f: push eax
        R.push((R.ecx >>> 0)); // 543f70: push ecx
        R.push(0x0); // 543f71: push 0
        R.push(0x0); // 543f73: push 0
        R.push(0x9b5ac8); // 543f75: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 543f7a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 543f7f: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 543f82: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 543f86: lea eax, [esp + 0x100]
        R.push(0x4a69); // 543f8d: push 0x4a69
        R.push((R.edx >>> 0)); // 543f92: push edx
        R.push((R.eax >>> 0)); // 543f93: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 543f94: call 0x90d130
        R.push((R.eax >>> 0)); // 543f99: push eax
        R.push(0x9870e8); // 543f9a: push 0x9870e8
        R.push(0xae24d0); // 543f9f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 543fa4: call 0x944c9f
        R.push(0x0); // 543fa9: push 0
        R.push(0xae24d0); // 543fab: push 0xae24d0
        R.push(0x9870e0); // 543fb0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 543fb5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 543fba: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 543fbd: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 543fc7: or al, 0xff
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 543fc9: add esp, 0x200
        return R.ret(0); // 543fcf: ret 
      default: throw new Error(`f_543f30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
