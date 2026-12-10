// 0x77ac00 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8ae340=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_77ac00(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x77ac00;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x77ac00:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ac00: mov ax, word ptr [esp + 4]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 77ac05: test ax, ax
        if (R.cLE) { pc = 0x77ac21; continue; } // 77ac08: jle 0x77ac21
        pc = 0x77ac0a; continue;
      case 0x77ac0a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 77ac0a: cmp ax, 0x10
        if (!R.cLE) { pc = 0x77ac21; continue; } // 77ac0e: jg 0x77ac21
        pc = 0x77ac10; continue;
      case 0x77ac10:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 77ac10: movsx eax, ax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2 + 0x4b8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ac13: mov dx, word ptr [ecx + eax*2 + 0x4b8]
        R.push((R.edx >>> 0)); // 77ac1b: push edx
        R.call(0x8ae340, { n: 1, thisEcx: true, calleeClean: true }); // 77ac1c: call 0x8ae340
        pc = 0x77ac21; continue;
      case 0x77ac21:
        return R.ret(1); // 77ac21: ret 4
      default: throw new Error(`f_77ac00: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
