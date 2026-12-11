// 0x68b4d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68b6a0=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68b4d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68b4d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x68b4d0:
        R.push((R.esi >>> 0)); // 68b4d0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68b4d1: mov esi, ecx
        R.call(0x68b6a0, { n: 0, thisEcx: true, calleeClean: false }); // 68b4d3: call 0x68b6a0
        R.logic(R.m.u8(((R.esp + 0x8) | 0) >>> 0) & 0x1, 8); // 68b4d8: test byte ptr [esp + 8], 1
        if (R.zf) { pc = 0x68b4e8; continue; } // 68b4dd: je 0x68b4e8
        pc = 0x68b4df; continue;
      case 0x68b4df:
        R.push((R.esi >>> 0)); // 68b4df: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68b4e0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68b4e5: add esp, 4
        pc = 0x68b4e8; continue;
      case 0x68b4e8:
        R.eax = ((R.esi >>> 0)) | 0; // 68b4e8: mov eax, esi
        R.esi = (R.pop()) | 0; // 68b4ea: pop esi
        return R.ret(1); // 68b4eb: ret 4
      default: throw new Error(`f_68b4d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
