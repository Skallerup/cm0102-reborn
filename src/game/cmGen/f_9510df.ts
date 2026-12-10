// 0x9510df – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9510df(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9510df;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9510df:
        R.push((R.ebp >>> 0)); // 9510df: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9510e0: mov ebp, esp
        R.push((R.ecx >>> 0)); // 9510e2: push ecx
        R.push((R.ecx >>> 0)); // 9510e3: push ecx
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 9510e4: fld qword ptr [ebp + 8]
        R.st[0] = R.frndint(R.st[0]); // 9510e7: frndint 
        R.m.wf64(((R.ebp + -0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 9510e9: fstp qword ptr [ebp - 8]
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 9510ec: fld qword ptr [ebp - 8]
        R.esp = R.ebp; R.ebp = R.pop(); // 9510ef: leave 
        return R.ret(0); // 9510f0: ret 
      default: throw new Error(`f_9510df: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
