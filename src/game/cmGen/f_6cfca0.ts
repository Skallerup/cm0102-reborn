// 0x6cfca0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6e9540=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cfca0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cfca0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cfca0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6cfca0: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cfca4: mov edx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 6cfca8: push eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cfca9: mov eax, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 6cfcad: push edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6cfcae: mov edx, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 6cfcb2: push eax
        R.push((R.edx >>> 0)); // 6cfcb3: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0xf5b2, 32)) | 0; // 6cfcb4: add ecx, 0xf5b2
        R.call(0x6e9540, { n: 4, thisEcx: true, calleeClean: true }); // 6cfcba: call 0x6e9540
        return R.ret(4); // 6cfcbf: ret 0x10
      default: throw new Error(`f_6cfca0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
