// 0x7002f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6d6f70=7tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7002f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7002f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7002f0:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7002f0: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7002f4: mov edx, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 7002f8: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7002f9: mov eax, dword ptr [esp + 0x10]
        R.push(0xffffffff); // 7002fd: push -1
        R.push(0xffffffff); // 7002ff: push -1
        R.push((R.edx >>> 0)); // 700301: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 700302: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 700306: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 700307: mov eax, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 70030b: push edx
        R.push((R.eax >>> 0)); // 70030c: push eax
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70030d: call 0x6d6f70
        return R.ret(5); // 700312: ret 0x14
      default: throw new Error(`f_7002f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
