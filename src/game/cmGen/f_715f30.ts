// 0x715f30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6c4130=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_715f30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x715f30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x715f30:
        R.eax = ((R.ecx >>> 0)) | 0; // 715f30: mov eax, ecx
        R.ecx = (R.m.u32(((R.eax + 0x19e) | 0) >>> 0)) | 0; // 715f32: mov ecx, dword ptr [eax + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 715f38: test ecx, ecx
        if (R.zf) { pc = 0x715f43; continue; } // 715f3a: je 0x715f43
        pc = 0x715f3c; continue;
      case 0x715f3c:
        R.push((R.eax >>> 0)); // 715f3c: push eax
        R.call(0x6c4130, { n: 1, thisEcx: true, calleeClean: true }); // 715f3d: call 0x6c4130
        return R.ret(0); // 715f42: ret 
      case 0x715f43:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 715f43: or al, 0xff
        return R.ret(0); // 715f45: ret 
      default: throw new Error(`f_715f30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
