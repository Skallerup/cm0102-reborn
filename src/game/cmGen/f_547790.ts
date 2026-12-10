// 0x547790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547790:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547790: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547794: test ecx, ecx
        if (R.zf) { pc = 0x5477be; continue; } // 547796: je 0x5477be
        pc = 0x547798; continue;
      case 0x547798:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547798: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54779c: test eax, eax
        if (R.zf) { pc = 0x5477be; continue; } // 54779e: je 0x5477be
        pc = 0x5477a0; continue;
      case 0x5477a0:
        R.sub(R.m.u32(((R.eax + 0x9b) | 0) >>> 0), (R.ecx >>> 0), 32); // 5477a0: cmp dword ptr [eax + 0x9b], ecx
        if (R.zf) { pc = 0x5477b8; continue; } // 5477a6: je 0x5477b8
        pc = 0x5477a8; continue;
      case 0x5477a8:
        R.sub(R.m.u32(((R.eax + 0x9f) | 0) >>> 0), (R.ecx >>> 0), 32); // 5477a8: cmp dword ptr [eax + 0x9f], ecx
        if (R.zf) { pc = 0x5477b8; continue; } // 5477ae: je 0x5477b8
        pc = 0x5477b0; continue;
      case 0x5477b0:
        R.sub(R.m.u32(((R.eax + 0xa3) | 0) >>> 0), (R.ecx >>> 0), 32); // 5477b0: cmp dword ptr [eax + 0xa3], ecx
        if (!R.zf) { pc = 0x5477be; continue; } // 5477b6: jne 0x5477be
        pc = 0x5477b8; continue;
      case 0x5477b8:
        R.eax = (0x1) | 0; // 5477b8: mov eax, 1
        return R.ret(0); // 5477bd: ret 
      case 0x5477be:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5477be: xor eax, eax
        return R.ret(0); // 5477c0: ret 
      default: throw new Error(`f_547790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
