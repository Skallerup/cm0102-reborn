// 0x7fed30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fed30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fed30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7fed30:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fed30: movsx eax, word ptr [ecx + 0x382a]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7fed37: sub esp, 0x200
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fed3d: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fed40: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7fed43: mov ecx, dword ptr [eax + ecx + 0x7e2]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fed4a: test ecx, ecx
        if (!R.zf) { pc = 0x7fedc2; continue; } // 7fed4c: jne 0x7fedc2
        pc = 0x7fed4e; continue;
      case 0x7fed4e:
        R.ecx = (((R.esp) | 0)) | 0; // 7fed4e: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 7fed52: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 7fed59: push ecx
        R.push((R.edx >>> 0)); // 7fed5a: push edx
        R.push(0x0); // 7fed5b: push 0
        R.push(0x0); // 7fed5d: push 0
        R.push(0xa7ddbc); // 7fed5f: push 0xa7ddbc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7fed64: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7fed69: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 7fed6c: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7fed70: lea ecx, [esp + 0x100]
        R.push(0x5f5); // 7fed77: push 0x5f5
        R.push((R.eax >>> 0)); // 7fed7c: push eax
        R.push((R.ecx >>> 0)); // 7fed7d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7fed7e: call 0x90d130
        R.push((R.eax >>> 0)); // 7fed83: push eax
        R.push(0x9870e8); // 7fed84: push 0x9870e8
        R.push(0xae24d0); // 7fed89: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7fed8e: call 0x944c9f
        R.push(0x0); // 7fed93: push 0
        R.push(0xae24d0); // 7fed95: push 0xae24d0
        R.push(0x9870e0); // 7fed9a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7fed9f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7feda4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7feda7: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7fedb1: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7fedb6: call 0x5a8f60
        R.push(0xffffffff); // 7fedbb: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7fedbd: call 0x945934
        pc = 0x7fedc2; continue;
      case 0x7fedc2:
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 7fedc2: mov eax, dword ptr [ecx + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fedc5: add esp, 0x200
        return R.ret(0); // 7fedcb: ret 
      default: throw new Error(`f_7fed30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
