// 0x450aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 43f460=1tc, 441c10=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_450aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x450aa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x450aa0:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 450aa0: mov eax, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 450aa4: push eax
        R.push((R.eax >>> 0)); // 450aa5: push eax
        R.call(0x43f460, { n: 1, thisEcx: true, calleeClean: true }); // 450aa6: call 0x43f460
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 450aab: mov ecx, dword ptr [esp + 8]
        R.push((R.edx >>> 0)); // 450aaf: push edx
        R.push((R.eax >>> 0)); // 450ab0: push eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 450ab1: mov eax, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 450ab5: push eax
        R.push((R.ecx >>> 0)); // 450ab6: push ecx
        R.call(0x441c10, { n: 5, thisEcx: false, calleeClean: false }); // 450ab7: call 0x441c10
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 450abc: add esp, 0x14
        return R.ret(3); // 450abf: ret 0xc
      default: throw new Error(`f_450aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
