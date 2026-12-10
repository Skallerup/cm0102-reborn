// 0x547c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_547c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x547c10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x547c10:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 547c10: mov eax, dword ptr [esp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 547c14: xor edx, edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547c16: cmp eax, edx
        if (R.zf) { pc = 0x547c43; continue; } // 547c18: je 0x547c43
        pc = 0x547c1a; continue;
      case 0x547c1a:
        R.eax = (R.m.u32(((R.eax + 0x65) | 0) >>> 0)) | 0; // 547c1a: mov eax, dword ptr [eax + 0x65]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 547c1d: cmp eax, edx
        if (R.zf) { pc = 0x547c43; continue; } // 547c1f: je 0x547c43
        pc = 0x547c21; continue;
      case 0x547c21:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547c21: mov ecx, dword ptr [esp + 8]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 547c25: cmp ecx, edx
        if (R.zf) { pc = 0x547c43; continue; } // 547c27: je 0x547c43
        pc = 0x547c29; continue;
      case 0x547c29:
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c29: cmp dword ptr [eax + 0x1c], ecx
        if (!R.zf) { pc = 0x547c32; continue; } // 547c2c: jne 0x547c32
        pc = 0x547c2e; continue;
      case 0x547c2e:
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 547c2e: mov dword ptr [eax + 0x1c], edx
        return R.ret(0); // 547c31: ret 
      case 0x547c32:
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c32: cmp dword ptr [eax + 0x20], ecx
        if (!R.zf) { pc = 0x547c3b; continue; } // 547c35: jne 0x547c3b
        pc = 0x547c37; continue;
      case 0x547c37:
        R.m.w32(((R.eax + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 547c37: mov dword ptr [eax + 0x20], edx
        return R.ret(0); // 547c3a: ret 
      case 0x547c3b:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.ecx >>> 0), 32); // 547c3b: cmp dword ptr [eax + 0x24], ecx
        if (!R.zf) { pc = 0x547c43; continue; } // 547c3e: jne 0x547c43
        pc = 0x547c40; continue;
      case 0x547c40:
        R.m.w32(((R.eax + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 547c40: mov dword ptr [eax + 0x24], edx
        pc = 0x547c43; continue;
      case 0x547c43:
        return R.ret(0); // 547c43: ret 
      default: throw new Error(`f_547c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
