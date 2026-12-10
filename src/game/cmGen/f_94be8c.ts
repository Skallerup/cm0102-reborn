// 0x94be8c – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9510df=0tf, 9510f1=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94be8c(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94be8c;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94be8c:
        R.push((R.ebp >>> 0)); // 94be8c: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94be8d: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94be8f: push ecx
        R.push((R.ecx >>> 0)); // 94be90: push ecx
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94be91: fld qword ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 94be94: push ecx
        R.push((R.ecx >>> 0)); // 94be95: push ecx
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 94be96: fstp qword ptr [esp]
        R.call(0x9510f1, { n: 0, thisEcx: false, calleeClean: false }); // 94be99: call 0x9510f1
        R.ecx = (R.pop()) | 0; // 94be9e: pop ecx
        R.logic(((R.eax >>> 0) & 0xff) & 0x90, 8); // 94be9f: test al, 0x90
        R.ecx = (R.pop()) | 0; // 94bea1: pop ecx
        if (!R.zf) { pc = 0x94beed; continue; } // 94bea2: jne 0x94beed
        pc = 0x94bea4; continue;
      case 0x94bea4:
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94bea4: fld qword ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 94bea7: push ecx
        R.push((R.ecx >>> 0)); // 94bea8: push ecx
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 94bea9: fstp qword ptr [esp]
        R.call(0x9510df, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 94beac: call 0x9510df
        R.m.wf64(((R.ebp + -0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 94beb1: fstp qword ptr [ebp - 8]
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 94beb4: fld qword ptr [ebp - 8]
        R.fcom(R.st[0], R.f64(((R.ebp + 0x8) | 0))); R.fpop(); // 94beb7: fcomp qword ptr [ebp + 8]
        R.ecx = (R.pop()) | 0; // 94beba: pop ecx
        R.ecx = (R.pop()) | 0; // 94bebb: pop ecx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bebc: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bebe: sahf 
        if (!R.zf) { pc = 0x94beed; continue; } // 94bebf: jne 0x94beed
        pc = 0x94bec1; continue;
      case 0x94bec1:
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94bec1: fld qword ptr [ebp + 8]
        R.st[0] = R.st[0] / 2.0; // 94bec4: fdiv qword ptr [0x968950]
        R.push((R.ecx >>> 0)); // 94beca: push ecx
        R.push((R.ecx >>> 0)); // 94becb: push ecx
        R.m.wf64(((R.ebp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 94becc: fstp qword ptr [ebp + 8]
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94becf: fld qword ptr [ebp + 8]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 94bed2: fstp qword ptr [esp]
        R.call(0x9510df, { n: 0, thisEcx: true, calleeClean: false, float: true }); // 94bed5: call 0x9510df
        R.fcom(R.st[0], R.f64(((R.ebp + 0x8) | 0))); R.fpop(); // 94beda: fcomp qword ptr [ebp + 8]
        R.ecx = (R.pop()) | 0; // 94bedd: pop ecx
        R.ecx = (R.pop()) | 0; // 94bede: pop ecx
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bedf: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bee1: sahf 
        if (!R.zf) { pc = 0x94bee8; continue; } // 94bee2: jne 0x94bee8
        pc = 0x94bee4; continue;
      case 0x94bee4:
        R.push(0x2); // 94bee4: push 2
        pc = 0x94beea; continue; // 94bee6: jmp 0x94beea
      case 0x94bee8:
        R.push(0x1); // 94bee8: push 1
        pc = 0x94beea; continue;
      case 0x94beea:
        R.eax = (R.pop()) | 0; // 94beea: pop eax
        R.esp = R.ebp; R.ebp = R.pop(); // 94beeb: leave 
        return R.ret(0); // 94beec: ret 
      case 0x94beed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94beed: xor eax, eax
        R.esp = R.ebp; R.ebp = R.pop(); // 94beef: leave 
        return R.ret(0); // 94bef0: ret 
      default: throw new Error(`f_94be8c: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
