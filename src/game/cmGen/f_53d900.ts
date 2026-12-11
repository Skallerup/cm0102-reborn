// 0x53d900 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53d900(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53d900;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53d900:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53d900: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0x9cf41c) | 0) >>> 0)) | 0; // 53d904: mov ecx, dword ptr [0x9cf41c]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53d90a: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53d90c: cmp eax, ecx
        if (R.zf) { pc = 0x53d933; continue; } // 53d90e: je 0x53d933
        pc = 0x53d910; continue;
      case 0x53d910:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf478) | 0) >>> 0), 32); // 53d910: cmp eax, dword ptr [0x9cf478]
        if (R.zf) { pc = 0x53d933; continue; } // 53d916: je 0x53d933
        pc = 0x53d918; continue;
      case 0x53d918:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf530) | 0) >>> 0), 32); // 53d918: cmp eax, dword ptr [0x9cf530]
        if (R.zf) { pc = 0x53d933; continue; } // 53d91e: je 0x53d933
        pc = 0x53d920; continue;
      case 0x53d920:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2f8) | 0) >>> 0), 32); // 53d920: cmp eax, dword ptr [0x9cf2f8]
        if (R.zf) { pc = 0x53d933; continue; } // 53d926: je 0x53d933
        pc = 0x53d928; continue;
      case 0x53d928:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf500) | 0) >>> 0), 32); // 53d928: cmp eax, dword ptr [0x9cf500]
        if (R.zf) { pc = 0x53d933; continue; } // 53d92e: je 0x53d933
        pc = 0x53d930; continue;
      case 0x53d930:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53d930: xor eax, eax
        return R.ret(0); // 53d932: ret 
      case 0x53d933:
        R.eax = (0x1) | 0; // 53d933: mov eax, 1
        return R.ret(0); // 53d938: ret 
      default: throw new Error(`f_53d900: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
