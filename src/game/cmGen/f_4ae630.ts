// 0x4ae630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ae630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ae630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4ae630:
        R.push((R.esi >>> 0)); // 4ae630: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4ae631: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ae633: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae635: test eax, eax
        if (R.zf) { pc = 0x4ae642; continue; } // 4ae637: je 0x4ae642
        pc = 0x4ae639; continue;
      case 0x4ae639:
        R.push((R.eax >>> 0)); // 4ae639: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ae63a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae63f: add esp, 4
        pc = 0x4ae642; continue;
      case 0x4ae642:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4ae642: mov esi, dword ptr [esi + 4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4ae645: test esi, esi
        if (R.zf) { pc = 0x4ae659; continue; } // 4ae647: je 0x4ae659
        pc = 0x4ae649; continue;
      case 0x4ae649:
        R.ecx = ((R.esi >>> 0)) | 0; // 4ae649: mov ecx, esi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 4ae64b: call 0x68d040
        R.push((R.esi >>> 0)); // 4ae650: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ae651: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae656: add esp, 4
        pc = 0x4ae659; continue;
      case 0x4ae659:
        R.esi = (R.pop()) | 0; // 4ae659: pop esi
        return R.ret(0); // 4ae65a: ret 
      default: throw new Error(`f_4ae630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
