// 0x59a5a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c94=1, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_59a5a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x59a5a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x59a5a0:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 59a5a0: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59a5a2: test eax, eax
        if (R.zf) { pc = 0x59a5c8; continue; } // 59a5a4: je 0x59a5c8
        pc = 0x59a5a6; continue;
      case 0x59a5a6:
        R.ecx = (R.m.u32(((R.eax + -0x4) | 0) >>> 0)) | 0; // 59a5a6: mov ecx, dword ptr [eax - 4]
        R.push((R.esi >>> 0)); // 59a5a9: push esi
        R.esi = (((R.eax + -0x4) | 0)) | 0; // 59a5aa: lea esi, [eax - 4]
        R.push(0x5a8f60); // 59a5ad: push 0x5a8f60
        R.push((R.ecx >>> 0)); // 59a5b2: push ecx
        R.push(0x167); // 59a5b3: push 0x167
        R.push((R.eax >>> 0)); // 59a5b8: push eax
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 59a5b9: call 0x9462bb
        R.push((R.esi >>> 0)); // 59a5be: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 59a5bf: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 59a5c4: add esp, 4
        R.esi = (R.pop()) | 0; // 59a5c7: pop esi
        pc = 0x59a5c8; continue;
      case 0x59a5c8:
        return R.ret(0); // 59a5c8: ret 
      default: throw new Error(`f_59a5a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
