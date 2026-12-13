// 0x549ea0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_549ea0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x549ea0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x549ea0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 549ea0: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 549ea4: test eax, eax
        if (R.zf) { pc = 0x549edf; continue; } // 549ea6: je 0x549edf
        pc = 0x549ea8; continue;
      case 0x549ea8:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 549ea8: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 549eaa: mov ecx, dword ptr [0x9cf2e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 549eb0: cmp eax, ecx
        if (R.zf) { pc = 0x549edc; continue; } // 549eb2: je 0x549edc
        pc = 0x549eb4; continue;
      case 0x549eb4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf300) | 0) >>> 0), 32); // 549eb4: cmp eax, dword ptr [0x9cf300]
        if (R.zf) { pc = 0x549edc; continue; } // 549eba: je 0x549edc
        pc = 0x549ebc; continue;
      case 0x549ebc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 549ebc: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x549edc; continue; } // 549ec2: je 0x549edc
        pc = 0x549ec4; continue;
      case 0x549ec4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 549ec4: cmp eax, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x549edc; continue; } // 549eca: je 0x549edc
        pc = 0x549ecc; continue;
      case 0x549ecc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 549ecc: cmp eax, dword ptr [0x9cf488]
        if (R.zf) { pc = 0x549edc; continue; } // 549ed2: je 0x549edc
        pc = 0x549ed4; continue;
      case 0x549ed4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf338) | 0) >>> 0), 32); // 549ed4: cmp eax, dword ptr [0x9cf338]
        if (!R.zf) { pc = 0x549edf; continue; } // 549eda: jne 0x549edf
        pc = 0x549edc; continue;
      case 0x549edc:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 549edc: mov al, 1
        return R.ret(0); // 549ede: ret 
      case 0x549edf:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 549edf: xor al, al
        return R.ret(0); // 549ee1: ret 
      default: throw new Error(`f_549ea0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
