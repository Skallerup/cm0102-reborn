// 0x9227d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9227d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9227d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9227d0:
        R.push((R.esi >>> 0)); // 9227d0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9227d1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9227d3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9227d5: test eax, eax
        if (R.zf) { pc = 0x9227e8; continue; } // 9227d7: je 0x9227e8
        pc = 0x9227d9; continue;
      case 0x9227d9:
        R.push((R.eax >>> 0)); // 9227d9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9227da: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9227df: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 9227e2: mov dword ptr [esi], 0
        pc = 0x9227e8; continue;
      case 0x9227e8:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9227e8: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9227eb: test eax, eax
        if (R.zf) { pc = 0x9227ff; continue; } // 9227ed: je 0x9227ff
        pc = 0x9227ef; continue;
      case 0x9227ef:
        R.push((R.eax >>> 0)); // 9227ef: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 9227f0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9227f5: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 9227f8: mov dword ptr [esi + 4], 0
        pc = 0x9227ff; continue;
      case 0x9227ff:
        R.esi = (R.pop()) | 0; // 9227ff: pop esi
        return R.ret(0); // 922800: ret 
      default: throw new Error(`f_9227d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
