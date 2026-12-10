// 0x90c120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9478d8=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90c120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90c120;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90c120:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 90c120: mov eax, dword ptr [esp + 4]
        R.push(0x0); // 90c124: push 0
        R.push((R.eax >>> 0)); // 90c126: push eax
        R.call(0x9478d8, { n: 2, thisEcx: false, calleeClean: false }); // 90c127: call 0x9478d8
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90c12c: add esp, 8
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 90c12f: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90c131: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90c133: inc eax
        return R.ret(0); // 90c134: ret 
      default: throw new Error(`f_90c120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
