// 0x6d5af0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b8960=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5af0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5af0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5af0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5af0: mov al, byte ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5af4: test al, al
        if (R.zf) { pc = 0x6d5b06; continue; } // 6d5af6: je 0x6d5b06
        pc = 0x6d5af8; continue;
      case 0x6d5af8:
        R.ecx = (R.add((R.ecx >>> 0), 0xaac5, 32)) | 0; // 6d5af8: add ecx, 0xaac5
        R.call(0x5b8960, { n: 0, thisEcx: true, calleeClean: false }); // 6d5afe: call 0x5b8960
        return R.ret(1); // 6d5b03: ret 4
      case 0x6d5b06:
        R.ecx = (R.add((R.ecx >>> 0), 0x91e2, 32)) | 0; // 6d5b06: add ecx, 0x91e2
        R.call(0x5b8960, { n: 0, thisEcx: true, calleeClean: false }); // 6d5b0c: call 0x5b8960
        return R.ret(1); // 6d5b11: ret 4
      default: throw new Error(`f_6d5af0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
