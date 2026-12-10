// 0x9452b2 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9452b2(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9452b2;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9452b2:
        R.push((R.ebx >>> 0)); // 9452b2: push ebx
        R.push((R.ecx >>> 0)); // 9452b3: push ecx
        R.ebx = (0xad6bfc) | 0; // 9452b4: mov ebx, 0xad6bfc
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9452b9: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 9452bc: mov dword ptr [ebx + 8], ecx
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9452bf: mov dword ptr [ebx + 4], eax
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 9452c2: mov dword ptr [ebx + 0xc], ebp
        R.ecx = (R.pop()) | 0; // 9452c5: pop ecx
        R.ebx = (R.pop()) | 0; // 9452c6: pop ebx
        return R.ret(1); // 9452c7: ret 4
      default: throw new Error(`f_9452b2: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
