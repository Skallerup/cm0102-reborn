// 0x5e42b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e42b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e42b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e42b0:
        R.push((R.esi >>> 0)); // 5e42b0: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e42b1: mov esi, dword ptr [esp + 8]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e42b5: test esi, esi
        if (R.zf) { pc = 0x5e42d9; continue; } // 5e42b7: je 0x5e42d9
        pc = 0x5e42b9; continue;
      case 0x5e42b9:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5e42b9: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e42bc: test eax, eax
        if (R.zf) { pc = 0x5e42d0; continue; } // 5e42be: je 0x5e42d0
        pc = 0x5e42c0; continue;
      case 0x5e42c0:
        R.push((R.eax >>> 0)); // 5e42c0: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e42c1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e42c6: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 5e42c9: mov dword ptr [esi + 0xc], 0
        pc = 0x5e42d0; continue;
      case 0x5e42d0:
        R.push((R.esi >>> 0)); // 5e42d0: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e42d1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e42d6: add esp, 4
        pc = 0x5e42d9; continue;
      case 0x5e42d9:
        R.esi = (R.pop()) | 0; // 5e42d9: pop esi
        return R.ret(0); // 5e42da: ret 
      default: throw new Error(`f_5e42b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
