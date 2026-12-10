// 0x549e50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_549e50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x549e50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x549e50:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 549e50: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 549e54: test eax, eax
        if (R.zf) { pc = 0x549e96; continue; } // 549e56: je 0x549e96
        pc = 0x549e58; continue;
      case 0x549e58:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 549e58: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 549e5b: test eax, eax
        if (R.zf) { pc = 0x549e96; continue; } // 549e5d: je 0x549e96
        pc = 0x549e5f; continue;
      case 0x549e5f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 549e5f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 549e61: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 549e67: cmp eax, ecx
        if (R.zf) { pc = 0x549e93; continue; } // 549e69: je 0x549e93
        pc = 0x549e6b; continue;
      case 0x549e6b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 549e6b: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x549e93; continue; } // 549e71: je 0x549e93
        pc = 0x549e73; continue;
      case 0x549e73:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 549e73: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x549e93; continue; } // 549e79: je 0x549e93
        pc = 0x549e7b; continue;
      case 0x549e7b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 549e7b: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x549e93; continue; } // 549e81: je 0x549e93
        pc = 0x549e83; continue;
      case 0x549e83:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 549e83: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x549e93; continue; } // 549e89: je 0x549e93
        pc = 0x549e8b; continue;
      case 0x549e8b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 549e8b: cmp eax, dword ptr [0x9cf338]
        if (!R.zf) { pc = 0x549e96; continue; } // 549e91: jne 0x549e96
        pc = 0x549e93; continue;
      case 0x549e93:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 549e93: mov al, 1
        return R.ret(0); // 549e95: ret 
      case 0x549e96:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 549e96: xor al, al
        return R.ret(0); // 549e98: ret 
      default: throw new Error(`f_549e50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
