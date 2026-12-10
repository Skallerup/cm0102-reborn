// 0x944e58 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944e84=0, 94895b=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944e58(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944e58;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944e58:
        R.sub(R.m.u32(((R.esp + 0x4) | 0) >>> 0), 0xffffffe0, 32); // 944e58: cmp dword ptr [esp + 4], -0x20
        if (!R.cBE) { pc = 0x944e81; continue; } // 944e5d: ja 0x944e81
        pc = 0x944e5f; continue;
      case 0x944e5f:
        R.push(R.m.u32(((R.esp + 0x4) | 0) >>> 0)); // 944e5f: push dword ptr [esp + 4]
        R.call(0x944e84, { n: 0, thisEcx: false, calleeClean: false }); // 944e63: call 0x944e84
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944e68: test eax, eax
        R.ecx = (R.pop()) | 0; // 944e6a: pop ecx
        if (!R.zf) { pc = 0x944e83; continue; } // 944e6b: jne 0x944e83
        pc = 0x944e6d; continue;
      case 0x944e6d:
        R.sub(R.m.u32(((R.esp + 0x8) | 0) >>> 0), (R.eax >>> 0), 32); // 944e6d: cmp dword ptr [esp + 8], eax
        if (R.zf) { pc = 0x944e83; continue; } // 944e71: je 0x944e83
        pc = 0x944e73; continue;
      case 0x944e73:
        R.push(R.m.u32(((R.esp + 0x4) | 0) >>> 0)); // 944e73: push dword ptr [esp + 4]
        R.call(0x94895b, { n: 0, thisEcx: false, calleeClean: false }); // 944e77: call 0x94895b
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944e7c: test eax, eax
        R.ecx = (R.pop()) | 0; // 944e7e: pop ecx
        if (!R.zf) { pc = 0x944e5f; continue; } // 944e7f: jne 0x944e5f
        pc = 0x944e81; continue;
      case 0x944e81:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 944e81: xor eax, eax
        pc = 0x944e83; continue;
      case 0x944e83:
        return R.ret(0); // 944e83: ret 
      default: throw new Error(`f_944e58: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
