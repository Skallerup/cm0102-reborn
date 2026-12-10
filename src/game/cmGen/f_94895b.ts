// 0x94895b – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94895b(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94895b;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94895b:
        R.eax = (R.m.u32(((0xde300c) | 0) >>> 0)) | 0; // 94895b: mov eax, dword ptr [0xde300c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 948960: test eax, eax
        if (R.zf) { pc = 0x948973; continue; } // 948962: je 0x948973
        pc = 0x948964; continue;
      case 0x948964:
        R.push(R.m.u32(((R.esp + 0x4) | 0) >>> 0)); // 948964: push dword ptr [esp + 4]
        R.callInd((R.eax >>> 0)); // 948968: call eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94896a: test eax, eax
        R.ecx = (R.pop()) | 0; // 94896c: pop ecx
        if (R.zf) { pc = 0x948973; continue; } // 94896d: je 0x948973
        pc = 0x94896f; continue;
      case 0x94896f:
        R.push(0x1); // 94896f: push 1
        R.eax = (R.pop()) | 0; // 948971: pop eax
        return R.ret(0); // 948972: ret 
      case 0x948973:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 948973: xor eax, eax
        return R.ret(0); // 948975: ret 
      default: throw new Error(`f_94895b: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
