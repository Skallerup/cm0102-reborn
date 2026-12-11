// 0x53d940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53d940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53d940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53d940:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53d940: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0x9cf4d0) | 0) >>> 0)) | 0; // 53d944: mov ecx, dword ptr [0x9cf4d0]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53d94a: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53d94c: cmp eax, ecx
        if (R.zf) { pc = 0x53d973; continue; } // 53d94e: je 0x53d973
        pc = 0x53d950; continue;
      case 0x53d950:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf52c) | 0) >>> 0), 32); // 53d950: cmp eax, dword ptr [0x9cf52c]
        if (R.zf) { pc = 0x53d973; continue; } // 53d956: je 0x53d973
        pc = 0x53d958; continue;
      case 0x53d958:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4b4) | 0) >>> 0), 32); // 53d958: cmp eax, dword ptr [0x9cf4b4]
        if (R.zf) { pc = 0x53d973; continue; } // 53d95e: je 0x53d973
        pc = 0x53d960; continue;
      case 0x53d960:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2a4) | 0) >>> 0), 32); // 53d960: cmp eax, dword ptr [0x9cf2a4]
        if (R.zf) { pc = 0x53d973; continue; } // 53d966: je 0x53d973
        pc = 0x53d968; continue;
      case 0x53d968:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf514) | 0) >>> 0), 32); // 53d968: cmp eax, dword ptr [0x9cf514]
        if (R.zf) { pc = 0x53d973; continue; } // 53d96e: je 0x53d973
        pc = 0x53d970; continue;
      case 0x53d970:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53d970: xor eax, eax
        return R.ret(0); // 53d972: ret 
      case 0x53d973:
        R.eax = (0x1) | 0; // 53d973: mov eax, 1
        return R.ret(0); // 53d978: ret 
      default: throw new Error(`f_53d940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
