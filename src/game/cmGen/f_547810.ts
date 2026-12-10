// 0x547810 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547810(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547810;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547810:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547810: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547814: test ecx, ecx
        if (R.zf) { pc = 0x54783c; continue; } // 547816: je 0x54783c
        pc = 0x547818; continue;
      case 0x547818:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547818: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54781c: test eax, eax
        if (R.zf) { pc = 0x54783c; continue; } // 54781e: je 0x54783c
        pc = 0x547820; continue;
      case 0x547820:
        R.eax = (R.m.u32(((R.eax + 0x65) | 0) >>> 0)) | 0; // 547820: mov eax, dword ptr [eax + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547823: test eax, eax
        if (R.zf) { pc = 0x54783c; continue; } // 547825: je 0x54783c
        pc = 0x547827; continue;
      case 0x547827:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32); // 547827: cmp dword ptr [eax + 0x1c], ecx
        if (R.zf) { pc = 0x547836; continue; } // 54782a: je 0x547836
        pc = 0x54782c; continue;
      case 0x54782c:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.ecx >>> 0), 32); // 54782c: cmp dword ptr [eax + 0x20], ecx
        if (R.zf) { pc = 0x547836; continue; } // 54782f: je 0x547836
        pc = 0x547831; continue;
      case 0x547831:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ecx >>> 0), 32); // 547831: cmp dword ptr [eax + 0x24], ecx
        if (!R.zf) { pc = 0x54783c; continue; } // 547834: jne 0x54783c
        pc = 0x547836; continue;
      case 0x547836:
        R.eax = (0x1) | 0; // 547836: mov eax, 1
        return R.ret(0); // 54783b: ret 
      case 0x54783c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54783c: xor eax, eax
        return R.ret(0); // 54783e: ret 
      default: throw new Error(`f_547810: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
