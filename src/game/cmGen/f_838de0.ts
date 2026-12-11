// 0x838de0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_838de0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x838de0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x838de0:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 838de0: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 838de7: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 838dea: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 838ded: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 838df3: test eax, eax
        if (R.zf) { pc = 0x838e03; continue; } // 838df5: je 0x838e03
        pc = 0x838df7; continue;
      case 0x838df7:
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), 0x5, 8); // 838df7: cmp byte ptr [eax + 0x5f], 5
        if (!R.zf) { pc = 0x838e03; continue; } // 838dfb: jne 0x838e03
        pc = 0x838dfd; continue;
      case 0x838dfd:
        R.eax = (0x1) | 0; // 838dfd: mov eax, 1
        return R.ret(0); // 838e02: ret 
      case 0x838e03:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 838e03: xor eax, eax
        return R.ret(0); // 838e05: ret 
      default: throw new Error(`f_838de0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
