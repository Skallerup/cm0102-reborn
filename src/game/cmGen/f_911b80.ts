// 0x911b80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2e10=2tcf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_911b80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x911b80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x911b80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 911b80: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 911b84: mov ecx, dword ptr [ecx + 8]
        R.push(0x12); // 911b87: push 0x12
        R.push((R.eax >>> 0)); // 911b89: push eax
        R.call(0x4a2e10, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 911b8a: call 0x4a2e10
        R.ftol(); // 911b8f: call 0x945640
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 911b94: dec al
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 911b96: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 911b98: sbb eax, eax
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 911b9a: add eax, -2
        return R.ret(1); // 911b9d: ret 4
      default: throw new Error(`f_911b80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
