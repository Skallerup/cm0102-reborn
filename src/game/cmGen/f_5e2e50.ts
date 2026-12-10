// 0x5e2e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2e50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e2e50:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e2e50: mov eax, dword ptr [0xaebe0c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2e55: test eax, eax
        if (!R.zf) { pc = 0x5e2e95; continue; } // 5e2e57: jne 0x5e2e95
        pc = 0x5e2e59; continue;
      case 0x5e2e59:
        R.eax = (R.m.u32(((0xae31a4) | 0) >>> 0)) | 0; // 5e2e59: mov eax, dword ptr [0xae31a4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2e5e: test eax, eax
        if (R.zf) { pc = 0x5e2e77; continue; } // 5e2e60: je 0x5e2e77
        pc = 0x5e2e62; continue;
      case 0x5e2e62:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2e62: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5e2e64: push eax
        R.callInd(R.m.u32(((R.ecx + 0x60) | 0) >>> 0)); // 5e2e65: call dword ptr [ecx + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2e68: test eax, eax
        if (R.zf) { pc = 0x5e2e77; continue; } // 5e2e6a: je 0x5e2e77
        pc = 0x5e2e6c; continue;
      case 0x5e2e6c:
        R.eax = (R.m.u32(((0xae31a4) | 0) >>> 0)) | 0; // 5e2e6c: mov eax, dword ptr [0xae31a4]
        R.push((R.eax >>> 0)); // 5e2e71: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2e72: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x6c) | 0) >>> 0)); // 5e2e74: call dword ptr [edx + 0x6c]
        pc = 0x5e2e77; continue;
      case 0x5e2e77:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e2e77: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2e7c: test eax, eax
        if (R.zf) { pc = 0x5e2e95; continue; } // 5e2e7e: je 0x5e2e95
        pc = 0x5e2e80; continue;
      case 0x5e2e80:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2e80: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5e2e82: push eax
        R.callInd(R.m.u32(((R.ecx + 0x60) | 0) >>> 0)); // 5e2e83: call dword ptr [ecx + 0x60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2e86: test eax, eax
        if (R.zf) { pc = 0x5e2e95; continue; } // 5e2e88: je 0x5e2e95
        pc = 0x5e2e8a; continue;
      case 0x5e2e8a:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e2e8a: mov eax, dword ptr [0xaebde4]
        R.push((R.eax >>> 0)); // 5e2e8f: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2e90: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x6c) | 0) >>> 0)); // 5e2e92: call dword ptr [edx + 0x6c]
        pc = 0x5e2e95; continue;
      case 0x5e2e95:
        return R.ret(0); // 5e2e95: ret 
      default: throw new Error(`f_5e2e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
