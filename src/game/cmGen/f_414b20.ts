// 0x414b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_414b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x414b20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x414b20:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 414b20: mov eax, dword ptr [esp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b24: test eax, eax
        if (R.zf) { pc = 0x414b3d; continue; } // 414b26: je 0x414b3d
        pc = 0x414b28; continue;
      case 0x414b28:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 414b28: mov eax, dword ptr [eax + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b2b: test eax, eax
        if (R.zf) { pc = 0x414b3d; continue; } // 414b2d: je 0x414b3d
        pc = 0x414b2f; continue;
      case 0x414b2f:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x7d0, 16); // 414b2f: cmp word ptr [eax + 0xb], 0x7d0
        if (R.cLE) { pc = 0x414b3d; continue; } // 414b35: jle 0x414b3d
        pc = 0x414b37; continue;
      case 0x414b37:
        R.eax = (0x1) | 0; // 414b37: mov eax, 1
        return R.ret(0); // 414b3c: ret 
      case 0x414b3d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 414b3d: xor eax, eax
        return R.ret(0); // 414b3f: ret 
      default: throw new Error(`f_414b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
