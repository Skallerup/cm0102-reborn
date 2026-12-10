// 0x7fee80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fee80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fee80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7fee80:
        R.eax = (((R.m.u16(((R.ecx + 0x382a) | 0) >>> 0)) << 16 >> 16)) | 0; // 7fee80: movsx eax, word ptr [ecx + 0x382a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7fee87: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 7fee8a: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + R.ecx + 0x7e2) | 0) >>> 0)) | 0; // 7fee8d: mov ecx, dword ptr [eax + ecx + 0x7e2]
        R.eax = (0xad9c64) | 0; // 7fee94: mov eax, 0xad9c64
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fee99: test ecx, ecx
        if (R.zf) { pc = 0x7feea3; continue; } // 7fee9b: je 0x7feea3
        pc = 0x7fee9d; continue;
      case 0x7fee9d:
        R.eax = (((R.ecx + 0x1fc) | 0)) | 0; // 7fee9d: lea eax, [ecx + 0x1fc]
        pc = 0x7feea3; continue;
      case 0x7feea3:
        return R.ret(0); // 7feea3: ret 
      default: throw new Error(`f_7fee80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
