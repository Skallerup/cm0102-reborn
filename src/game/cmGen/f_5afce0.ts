// 0x5afce0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b0260=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5afce0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5afce0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5afce0:
        R.push((R.esi >>> 0)); // 5afce0: push esi
        R.push((R.edi >>> 0)); // 5afce1: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 5afce2: mov esi, ecx
        R.edi = (0x10) | 0; // 5afce4: mov edi, 0x10
        pc = 0x5afce9; continue;
      case 0x5afce9:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5afce9: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5afceb: test ecx, ecx
        if (R.zf) { pc = 0x5afcf4; continue; } // 5afced: je 0x5afcf4
        pc = 0x5afcef; continue;
      case 0x5afcef:
        R.call(0x5b0260, { n: 0, thisEcx: true, calleeClean: false }); // 5afcef: call 0x5b0260
        pc = 0x5afcf4; continue;
      case 0x5afcf4:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5afcf4: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5afcf7: dec edi
        if (!R.zf) { pc = 0x5afce9; continue; } // 5afcf8: jne 0x5afce9
        pc = 0x5afcfa; continue;
      case 0x5afcfa:
        R.edi = (R.pop()) | 0; // 5afcfa: pop edi
        R.esi = (R.pop()) | 0; // 5afcfb: pop esi
        return R.ret(0); // 5afcfc: ret 
      default: throw new Error(`f_5afce0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
