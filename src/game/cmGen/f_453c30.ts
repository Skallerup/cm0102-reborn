// 0x453c30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_453c30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x453c30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x453c30:
        R.push((R.esi >>> 0)); // 453c30: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 453c31: mov esi, ecx
        R.push(0x5a53c0); // 453c33: push 0x5a53c0
        R.push(0x453c50); // 453c38: push 0x453c50
        R.push(0x14); // 453c3d: push 0x14
        R.eax = (((R.esi + 0x71) | 0)) | 0; // 453c3f: lea eax, [esi + 0x71]
        R.push(0x49); // 453c42: push 0x49
        R.push((R.eax >>> 0)); // 453c44: push eax
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 453c45: call 0x9463af
        R.eax = ((R.esi >>> 0)) | 0; // 453c4a: mov eax, esi
        R.esi = (R.pop()) | 0; // 453c4c: pop esi
        return R.ret(0); // 453c4d: ret 
      default: throw new Error(`f_453c30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
