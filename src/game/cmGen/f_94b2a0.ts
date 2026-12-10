// 0x94b2a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b2a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b2a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b2a0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94b2a0: mov ecx, dword ptr [esp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94b2a4: xor edx, edx
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.ecx >>> 0)); // 94b2a6: mov dword ptr [0xde2f90], ecx
        R.eax = (0xad8dc0) | 0; // 94b2ac: mov eax, 0xad8dc0
        pc = 0x94b2b1; continue;
      case 0x94b2b1:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 94b2b1: cmp ecx, dword ptr [eax]
        if (R.zf) { pc = 0x94b2d5; continue; } // 94b2b3: je 0x94b2d5
        pc = 0x94b2b5; continue;
      case 0x94b2b5:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 94b2b5: add eax, 8
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 94b2b8: inc edx
        R.sub((R.eax >>> 0), 0xad8f28, 32); // 94b2b9: cmp eax, 0xad8f28
        if (R.cL) { pc = 0x94b2b1; continue; } // 94b2be: jl 0x94b2b1
        pc = 0x94b2c0; continue;
      case 0x94b2c0:
        R.sub((R.ecx >>> 0), 0x13, 32); // 94b2c0: cmp ecx, 0x13
        if (R.cf) { pc = 0x94b2e2; continue; } // 94b2c3: jb 0x94b2e2
        pc = 0x94b2c5; continue;
      case 0x94b2c5:
        R.sub((R.ecx >>> 0), 0x24, 32); // 94b2c5: cmp ecx, 0x24
        if (!R.cBE) { pc = 0x94b2e2; continue; } // 94b2c8: ja 0x94b2e2
        pc = 0x94b2ca; continue;
      case 0x94b2ca:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0xd); // 94b2ca: mov dword ptr [0xde2f8c], 0xd
        return R.ret(0); // 94b2d4: ret 
      case 0x94b2d5:
        R.eax = (R.m.u32(((R.edx * 8 + 0xad8dc4) | 0) >>> 0)) | 0; // 94b2d5: mov eax, dword ptr [edx*8 + 0xad8dc4]
        R.m.w32(((0xde2f8c) | 0) >>> 0, (R.eax >>> 0)); // 94b2dc: mov dword ptr [0xde2f8c], eax
        return R.ret(0); // 94b2e1: ret 
      case 0x94b2e2:
        R.sub((R.ecx >>> 0), 0xbc, 32); // 94b2e2: cmp ecx, 0xbc
        if (R.cf) { pc = 0x94b2fc; continue; } // 94b2e8: jb 0x94b2fc
        pc = 0x94b2ea; continue;
      case 0x94b2ea:
        R.sub((R.ecx >>> 0), 0xca, 32); // 94b2ea: cmp ecx, 0xca
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x8); // 94b2f0: mov dword ptr [0xde2f8c], 8
        if (R.cBE) { pc = 0x94b306; continue; } // 94b2fa: jbe 0x94b306
        pc = 0x94b2fc; continue;
      case 0x94b2fc:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x16); // 94b2fc: mov dword ptr [0xde2f8c], 0x16
        pc = 0x94b306; continue;
      case 0x94b306:
        return R.ret(0); // 94b306: ret 
      default: throw new Error(`f_94b2a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
