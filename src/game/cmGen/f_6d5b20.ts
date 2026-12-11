// 0x6d5b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b8dc0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d5b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d5b20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d5b20:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d5b20: mov al, byte ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d5b24: test al, al
        if (R.zf) { pc = 0x6d5b36; continue; } // 6d5b26: je 0x6d5b36
        pc = 0x6d5b28; continue;
      case 0x6d5b28:
        R.ecx = (R.add((R.ecx >>> 0), 0xaac5, 32)) | 0; // 6d5b28: add ecx, 0xaac5
        R.call(0x5b8dc0, { n: 0, thisEcx: true, calleeClean: false }); // 6d5b2e: call 0x5b8dc0
        return R.ret(1); // 6d5b33: ret 4
      case 0x6d5b36:
        R.ecx = (R.add((R.ecx >>> 0), 0x91e2, 32)) | 0; // 6d5b36: add ecx, 0x91e2
        R.call(0x5b8dc0, { n: 0, thisEcx: true, calleeClean: false }); // 6d5b3c: call 0x5b8dc0
        return R.ret(1); // 6d5b41: ret 4
      default: throw new Error(`f_6d5b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
