// 0x5230c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 523300=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5230c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5230c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5230c0:
        R.push((R.esi >>> 0)); // 5230c0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5230c1: mov esi, ecx
        R.call(0x523300, { n: 0, thisEcx: true, calleeClean: false }); // 5230c3: call 0x523300
        R.logic(R.m.u8(((R.esp + 0x8) | 0) >>> 0) & 0x1, 8); // 5230c8: test byte ptr [esp + 8], 1
        if (R.zf) { pc = 0x5230d8; continue; } // 5230cd: je 0x5230d8
        pc = 0x5230cf; continue;
      case 0x5230cf:
        R.push((R.esi >>> 0)); // 5230cf: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5230d0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5230d5: add esp, 4
        pc = 0x5230d8; continue;
      case 0x5230d8:
        R.eax = ((R.esi >>> 0)) | 0; // 5230d8: mov eax, esi
        R.esi = (R.pop()) | 0; // 5230da: pop esi
        return R.ret(1); // 5230db: ret 4
      default: throw new Error(`f_5230c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
