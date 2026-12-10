// 0x785d00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_785d00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x785d00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x785d00:
        R.push((R.esi >>> 0)); // 785d00: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 785d01: mov esi, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 785d03: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785d05: test eax, eax
        if (R.zf) { pc = 0x785d1f; continue; } // 785d07: je 0x785d1f
        pc = 0x785d09; continue;
      case 0x785d09:
        R.push((R.eax >>> 0)); // 785d09: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 785d0a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 785d0f: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 785d12: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 785d18: mov dword ptr [esi + 4], 0
        pc = 0x785d1f; continue;
      case 0x785d1f:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 785d1f: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785d22: test eax, eax
        if (R.zf) { pc = 0x785d3d; continue; } // 785d24: je 0x785d3d
        pc = 0x785d26; continue;
      case 0x785d26:
        R.push((R.eax >>> 0)); // 785d26: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 785d27: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 785d2c: add esp, 4
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x0); // 785d2f: mov dword ptr [esi + 8], 0
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x0); // 785d36: mov dword ptr [esi + 0xc], 0
        pc = 0x785d3d; continue;
      case 0x785d3d:
        R.esi = (R.pop()) | 0; // 785d3d: pop esi
        return R.ret(0); // 785d3e: ret 
      default: throw new Error(`f_785d00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
