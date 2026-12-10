// 0x85b7f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85b7f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85b7f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85b7f0:
        R.push((R.esi >>> 0)); // 85b7f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 85b7f1: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85b7f3: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b7f5: test eax, eax
        if (R.zf) { pc = 0x85b802; continue; } // 85b7f7: je 0x85b802
        pc = 0x85b7f9; continue;
      case 0x85b7f9:
        R.push((R.eax >>> 0)); // 85b7f9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 85b7fa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b7ff: add esp, 4
        pc = 0x85b802; continue;
      case 0x85b802:
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 85b802: mov esi, dword ptr [esi + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85b805: test esi, esi
        if (R.zf) { pc = 0x85b812; continue; } // 85b807: je 0x85b812
        pc = 0x85b809; continue;
      case 0x85b809:
        R.push((R.esi >>> 0)); // 85b809: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 85b80a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b80f: add esp, 4
        pc = 0x85b812; continue;
      case 0x85b812:
        R.esi = (R.pop()) | 0; // 85b812: pop esi
        return R.ret(0); // 85b813: ret 
      default: throw new Error(`f_85b7f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
