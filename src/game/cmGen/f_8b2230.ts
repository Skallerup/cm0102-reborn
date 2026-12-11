// 0x8b2230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8b50f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b2230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b2230;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b2230:
        R.push((R.esi >>> 0)); // 8b2230: push esi
        R.push((R.edi >>> 0)); // 8b2231: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8b2232: mov esi, ecx
        R.edi = (0xa7) | 0; // 8b2234: mov edi, 0xa7
        pc = 0x8b2239; continue;
      case 0x8b2239:
        R.ecx = ((R.esi >>> 0)) | 0; // 8b2239: mov ecx, esi
        R.call(0x8b50f0, { n: 0, thisEcx: true, calleeClean: false }); // 8b223b: call 0x8b50f0
        R.esi = (R.add((R.esi >>> 0), 0x9b, 32)) | 0; // 8b2240: add esi, 0x9b
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8b2246: dec edi
        if (!R.zf) { pc = 0x8b2239; continue; } // 8b2247: jne 0x8b2239
        pc = 0x8b2249; continue;
      case 0x8b2249:
        R.edi = (R.pop()) | 0; // 8b2249: pop edi
        R.esi = (R.pop()) | 0; // 8b224a: pop esi
        return R.ret(0); // 8b224b: ret 
      default: throw new Error(`f_8b2230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
