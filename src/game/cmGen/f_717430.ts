// 0x717430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c3920=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_717430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x717430;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x717430:
        R.eax = ((R.ecx >>> 0)) | 0; // 717430: mov eax, ecx
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 717432: mov ecx, dword ptr [eax + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 717438: test ecx, ecx
        if (R.zf) { pc = 0x717443; continue; } // 71743a: je 0x717443
        pc = 0x71743c; continue;
      case 0x71743c:
        R.push((R.eax >>> 0)); // 71743c: push eax
        R.call(0x6c3920, { n: 1, thisEcx: true, calleeClean: true }); // 71743d: call 0x6c3920
        return R.ret(0); // 717442: ret 
      case 0x717443:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 717443: xor eax, eax
        return R.ret(0); // 717445: ret 
      default: throw new Error(`f_717430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
